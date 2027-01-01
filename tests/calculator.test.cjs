const test = require('node:test');
const assert = require('node:assert/strict');
const calc = require('../calc-core.js');

test('grade point scale matches NU Honours 2025 grades', () => {
  assert.equal(calc.gradePoint('A+'), 4);
  assert.equal(calc.gradePoint('A−'), 3.5);
  assert.equal(calc.gradePoint('D'), 2);
  assert.equal(calc.gradePoint('F'), 0);
});

test('2025 regulation example exposes both denominator interpretations', () => {
  const courses = [
    {credit:4, grade:'A-'},
    {credit:4, grade:'B+'},
    {credit:4, grade:'B'},
    {credit:4, grade:'F'}
  ];
  const earned = calc.calculateCourses(courses, 'earned');
  const attempted = calc.calculateCourses(courses, 'attempted');
  assert.equal(earned.points, 39);
  assert.equal(earned.earnedCredits, 12);
  assert.equal(earned.gpa, 3.25);
  assert.equal(attempted.attemptedCredits, 16);
  assert.equal(attempted.gpa, 39/16);
  assert.equal(attempted.failed, 1);
});

test('AB and incomplete courses are not treated as passing grades', () => {
  const result = calc.calculateCourses([
    {credit:3, grade:'AB'},
    {credit:4, grade:''},
    {credit:4, grade:'D'}
  ], 'attempted');
  assert.equal(result.absent, 1);
  assert.equal(result.incomplete, 1);
  assert.equal(result.passed, 1);
  assert.equal(result.attemptedCredits, 7);
  assert.equal(result.gpa, 8/7);
});

test('improvement keeps the higher grade and caps an improved F at A-', () => {
  assert.equal(calc.effectiveResult({previousGrade:'C+',grade:'B'}).grade,'B');
  const capped = calc.effectiveResult({previousGrade:'F',grade:'A+'});
  assert.equal(capped.grade,'A-');
  assert.equal(capped.point,3.5);
  assert.equal(capped.capped,true);
});

test('CGPA includes previous CGPA weighted by its credits', () => {
  const stats = calc.calculateAll({1:[{credit:4,grade:'A'}],2:[],3:[],4:[]},{cgpa:'3',credits:'12'},'earned');
  assert.equal(stats.points,51);
  assert.equal(stats.denominator,16);
  assert.equal(stats.cgpa,51/16);
});

test('future GPA forecast identifies an impossible target', () => {
  const stats = calc.calculateAll({1:[{credit:4,grade:'B'}],2:[],3:[],4:[]},{},'earned');
  assert.equal(calc.forecast(stats,4,1).status,'impossible');
});

test('marks convert to the correct NU grade at boundary values', () => {
  assert.equal(calc.gradeFromMark(80).grade, 'A+');
  assert.equal(calc.gradeFromMark(79.99).grade, 'A');
  assert.equal(calc.gradeFromMark(75).grade, 'A');
  assert.equal(calc.gradeFromMark(40).grade, 'D');
  assert.equal(calc.gradeFromMark(39.99).grade, 'F');
  assert.equal(calc.gradeFromMark(100).point, 4);
  assert.equal(calc.gradeFromMark(-1), null);
  assert.equal(calc.gradeFromMark(''), null);
  assert.equal(calc.gradeFromMark(100.01), null);
});

test('an absent or pending improvement attempt retains the previous grade', () => {
  const absent = calc.effectiveResult({previousGrade:'B',grade:'AB'});
  assert.equal(absent.grade, 'B');
  assert.equal(absent.point, 3);
  assert.equal(absent.retainedPrevious, true);
  const aggregate = calc.calculateCourses([{credit:3,previousGrade:'B',grade:'AB'}], 'earned');
  assert.equal(aggregate.absent, 1);
  assert.equal(aggregate.passed, 1);
  assert.equal(aggregate.gpa, 3);
  const pending = calc.effectiveResult({previousGrade:'C',grade:''});
  assert.equal(pending.grade, 'C');
  assert.equal(pending.point, 2.25);
});


test('all grade boundaries map to the correct grade', () => {
  const cases = [
    [80, 'A+'], [75, 'A'], [70, 'A-'], [65, 'B+'],
    [60, 'B'], [55, 'B-'], [50, 'C+'], [45, 'C'], [40, 'D']
  ];
  for (const [mark, grade] of cases) {
    assert.equal(calc.gradeFromMark(mark).grade, grade);
  }
  assert.equal(calc.gradeFromMark(39.99).grade, 'F');
});

test('invalid course credits never enter the GPA denominator', () => {
  const result = calc.calculateCourses([
    {credit:0, grade:'A+'},
    {credit:-1, grade:'B'},
    {credit:10.5, grade:'A'},
    {credit:'not-a-number', grade:'C'}
  ], 'attempted');
  assert.equal(result.incomplete, 4);
  assert.equal(result.attemptedCredits, 0);
  assert.equal(result.gpa, null);
});

test('forecast returns the precise average needed for a reachable target', () => {
  const stats = calc.calculateAll({1:[{credit:4,grade:'B'}],2:[],3:[],4:[]},{},'earned');
  const result = calc.forecast(stats, 3.25, 4);
  assert.equal(result.status, 'possible');
  assert.equal(result.required, 3.5);
});


test('home screen uses a real NU subject selector with a custom subject fallback', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  assert.match(html, /<select id="homeSubject" name="subject" required/);
  assert.match(html, /<select id="homeYear" name="year"/);
  assert.match(html, /id="homeSubjectCustom"/);
  assert.match(app, /function renderSubjectOptions\(\)/);
  assert.match(app, /value==='__other'/);
  assert.match(app, /function setHomeSubject\(value\)/);
});

test('home form requires a subject and opens the selected year course editor', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  assert.match(html, /<form class="quick-form" id="homeForm">[\s\S]*?<button class="check-button" id="homeCheck" type="submit">/);
  assert.match(app, /\$\('homeForm'\)\.addEventListener\('submit'/);
  assert.match(app, /state\.year=Number\(\$\('homeYear'\)\.value\)\|\|1/);
  assert.match(app, /openWorkspace\('courses'\)/);
});

test('all literal app element references exist in the home and workspace markup', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'HTML ids must be unique');
  const known = new Set(ids);
  const refs = [...app.matchAll(/\$\('([^']+)'\)/g)].map(match => match[1]);
  const missing = [...new Set(refs.filter(id => !known.has(id)))];
  assert.deepEqual(missing, [], 'Every literal app.js element reference must exist in index.html');
});


test('custom subject field stays hidden until the user selects Other', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');
  assert.match(html, /id="customSubjectWrap" hidden/);
  assert.match(css, /\.custom-subject\[hidden\]\s*\{\s*display:\s*none\s*!important\s*\}/);
});


test('subject options are present in HTML before JavaScript runs', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const start = html.indexOf('<select id="homeSubject"');
  const end = html.indexOf('</select>', start);
  const select = start >= 0 && end >= 0 ? html.slice(start, end + 9) : '';
  assert.ok(select, 'subject selector exists');
  assert.match(select, /value="Accounting"/);
  assert.match(select, /value="English"/);
  assert.match(select, /value="Economics"/);
  assert.match(select, /value="Physics"/);
  assert.match(select, /value="__other"/);
  assert.doesNotMatch(select, /<optgroup/);
});

test('mobile subject picker uses flat native options, not dynamic optgroups', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');
  const render = app.slice(app.indexOf('function renderSubjectOptions'), app.indexOf('function setHomeSubject'));
  assert.doesNotMatch(render, /createElement\('optgroup'\)/);
  assert.match(render, /select\.options\.length<=1/);
  assert.match(css, /#homeSubject\{[^}]*pointer-events:auto/);
});


test('GPA classification matches the reference result class bands', () => {
  assert.equal(calc.classifyGpa(3.13).key, 'first');
  assert.equal(calc.classifyGpa(3.00).key, 'first');
  assert.equal(calc.classifyGpa(2.99).key, 'second');
  assert.equal(calc.classifyGpa(2.25).key, 'second');
  assert.equal(calc.classifyGpa(2.24).key, 'third');
  assert.equal(calc.classifyGpa(2.00).key, 'third');
  assert.equal(calc.classifyGpa(1.99).key, 'below');
  assert.equal(calc.classifyGpa(4.01), null);
});

test('course mark conversion is used in the course editor and marks survive backup cleaning', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  assert.match(app, /marks:String\(c&&c\.marks!==undefined\?c\.marks:''\)/);
  assert.match(app, /CORE\.gradeFromMark\(marks\.value\)/);
  assert.match(app, /course\.grade=converted\.grade/);
});

test('syllabus selection and result dialogs are available before the app starts', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  assert.match(html, /id="syllabusModal"/);
  assert.match(html, /id="oldSyllabusBtn"/);
  assert.match(html, /id="newSyllabusBtn"/);
  assert.match(html, /id="resultModal"/);
  assert.match(html, /id="resultShareBtn"/);
  assert.match(html, /id="resultSaveBtn"/);
  assert.match(app, /function chooseSyllabus\(kind\)/);
  assert.match(app, /function openResultModal\(\)/);
  assert.match(app, /function saveCurrentResult\(\)/);
});

test('saved results and syllabus selection are persisted and imported', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  assert.match(app, /state\.savedResults=Array\.isArray\(saved\.savedResults\)/);
  assert.match(app, /state\.syllabus=saved\.syllabus==='old'\?'old':'new'/);
  assert.match(app, /next\.savedResults=Array\.isArray\(data\.savedResults\)/);
});

test('course entry presents marks, credits and grades in the mobile-friendly layout', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');
  assert.match(html, /class="course-table-head"/);
  assert.match(app, /field\('course-marks',t\('courseMarks'\),marks\)/);
  assert.match(css, /\.course-fields \.course-marks\{grid-column:1\}/);
});


test('saved results archive is revealed when opened from the app menu', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  assert.match(app, /\$\('savedResultsPanel'\)\.hidden=destination!=='savedResultsPanel'/);
  assert.match(app, /openWorkspace\('savedResultsPanel'\)/);
});
