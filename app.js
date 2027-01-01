(function(){
'use strict';
var CORE=window.NUCalc;
if(!CORE){document.body.textContent='Calculator engine could not be loaded.';return;}
var KEY='nu-cgpa-calculator-v1';
var state={lang:'bn',theme:'light',year:1,resultScope:'year',syllabus:'new',savedResults:[],method:'attempted',priorCgpa:'',priorCredits:'',targetCgpa:'3.50',futureCredits:'24',profile:{},courses:{1:[],2:[],3:[],4:[]}};
var currentResultSnapshot=null;
var $=function(id){return document.getElementById(id);};
var toastTimer=null;
var SUBJECT_GROUPS=[
 {key:'ba',bn:'কলা ও মানবিক (BA)',en:'Arts & Humanities (BA)',items:[
  ['Bangla','বাংলা','Bangla'],['English','ইংরেজি','English'],['Arabic','আরবি','Arabic'],['Sanskrit','সংস্কৃত','Sanskrit'],
  ['History','ইতিহাস','History'],['Philosophy','দর্শন','Philosophy'],['Islamic Studies','ইসলামি শিক্ষা','Islamic Studies'],
  ['Islamic History and Culture','ইসলামের ইতিহাস ও সংস্কৃতি','Islamic History and Culture'],
  ['Library and Information Science','লাইব্রেরি ও তথ্যবিজ্ঞান','Library and Information Science'],
  ['Music','সংগীত','Music'],['Sports','বি-স্পোর্টস','B-Sports']
 ]},
 {key:'bss',bn:'সামাজিক বিজ্ঞান (BSS)',en:'Social Sciences (BSS)',items:[
  ['Economics','অর্থনীতি','Economics'],['Political Science','রাষ্ট্রবিজ্ঞান','Political Science'],
  ['Social Work','সমাজকর্ম','Social Work'],['Sociology','সমাজবিজ্ঞান','Sociology'],['Anthropology','নৃবিজ্ঞান','Anthropology']
 ]},
 {key:'bba',bn:'ব্যবসায় শিক্ষা (BBA)',en:'Business Studies (BBA)',items:[
  ['Management','ব্যবস্থাপনা','Management'],['Finance and Banking','ফিন্যান্স এন্ড ব্যাংকিং','Finance and Banking'],
  ['Marketing','মার্কেটিং','Marketing'],['Accounting','হিসাববিজ্ঞান','Accounting']
 ]},
 {key:'bsc',bn:'বিজ্ঞান (BSc)',en:'Science (BSc)',items:[
  ['Physics','পদার্থবিজ্ঞান','Physics'],['Chemistry','রসায়ন','Chemistry'],
  ['Biochemistry and Molecular Biology','প্রাণরসায়ন ও আণবিক জীববিজ্ঞান','Biochemistry and Molecular Biology'],
  ['Botany','উদ্ভিদবিজ্ঞান','Botany'],['Zoology','প্রাণিবিজ্ঞান','Zoology'],
  ['Geography and Environment','ভূগোল ও পরিবেশ','Geography and Environment'],['Soil Science','মৃত্তিকাবিজ্ঞান','Soil Science'],
  ['Psychology','মনোবিজ্ঞান','Psychology'],['Home Economics','গার্হস্থ্য অর্থনীতি','Home Economics'],
  ['Statistics','পরিসংখ্যান','Statistics'],['Mathematics','গণিত','Mathematics'],['Environmental Science','পরিবেশ বিজ্ঞান','Environmental Science']
 ]}
];
var TXT={
bn:{
 subtitle:'জাতীয় বিশ্ববিদ্যালয় • অনার্স',heroEyebrow:'তোমার একাডেমিক অগ্রগতি',heroTitle:'ফলাফল হিসাব করো, লক্ষ্য ঠিক করো।',heroText:'চার বছরের কোর্স, GPA ও CGPA এক জায়গায় গুছিয়ে রাখো।',offline:'অফলাইনেও ব্যবহারযোগ্য',private:'ডেটা এই ডিভাইসেই থাকে',cgpa:'বর্তমান CGPA (আনুমানিক)',basis:'নির্বাচিত হিসাব পদ্ধতি',statusReady:'হিসাব প্রস্তুত',statusF:'F গ্রেড আছে—অনার্স ডিগ্রির জন্য সব কোর্সে পাস করতে হবে।',statusIncomplete:'কিছু কোর্সের তথ্য অসম্পূর্ণ।',statusMin:'ন্যূনতম ২.০০ CGPA লক্ষ্য রাখো।',statusDist:'৩.৭৫ বা বেশি: Distinction সীমা।',statusGood:'হিসাব সম্পন্ন—অফিসিয়াল গ্রেডশিটের সঙ্গে মিলিয়ে নাও।',earned:'অর্জিত ক্রেডিট',points:'মোট অর্জিত পয়েন্ট',passed:'পাস করা কোর্স',failed:'F গ্রেড',profileEyebrow:'নিজের তথ্য',profileTitle:'শিক্ষার্থী প্রোফাইল',profileHint:'ঐচ্ছিক—রিপোর্টে পরিচিতি দেখানোর জন্য।',optional:'ঐচ্ছিক',name:'নাম',subject:'বিষয় / বিভাগ',college:'কলেজ',session:'শিক্ষাবর্ষ / সেশন',roll:'রোল',reg:'রেজিস্ট্রেশন',yearEyebrow:'চার বছরের অগ্রগতি',yearTitle:'বর্ষভিত্তিক GPA',yearHint:'যে বর্ষে কোর্স যোগ করা হয়েছে, সেটির সারাংশ এখানে দেখাবে।',courseEyebrow:'কোর্স ম্যানেজমেন্ট',courses:'কোর্স ও গ্রেড',coursesHint:'কোর্সের নাম, ক্রেডিট এবং গ্রেড যোগ করো।',yearNames:['১ম বর্ষ','২য় বর্ষ','৩য় বর্ষ','৪র্থ বর্ষ'],courseCount:'টি কোর্স',activeHint:'কোর্সগুলো সম্পাদনা, কপি বা মুছে ফেলতে পারো।',add:'＋ কোর্স যোগ',courseName:'কোর্সের নাম / কোড',credit:'ক্রেডিট',currentGrade:'প্রাপ্ত গ্রেড',previousGrade:'আগের গ্রেড (ইমপ্রুভমেন্ট)',none:'নির্বাচন করো',remove:'মুছুন',duplicate:'কপি',pointsEarned:'অর্জিত পয়েন্ট',previousRetained:'উন্নতির পরীক্ষায় অনুপস্থিত—আগের গ্রেড বহাল',notCounted:'ক্রেডিট যোগ হয়নি',capped:'F থেকে উন্নীত—সর্বোচ্চ A- সীমা',empty:'এই বর্ষে এখনো কোনো কোর্স নেই। “কোর্স যোগ” চাপ দিয়ে শুরু করো।',yearGpa:'বর্ষের GPA',yearCredits:'অর্জিত ক্রেডিট',yearFails:'F গ্রেড',absent:'অনুপস্থিত',incomplete:'অসম্পূর্ণ',exportJson:'↓ Backup Export',importJson:'↑ Backup Import',exportCsv:'▦ CSV Export',print:'⎙ Print Report',analysisEyebrow:'হিসাবের সেটিংস',analysisTitle:'CGPA বিশ্লেষণ',analysisHint:'হিসাবের পদ্ধতি এবং সম্ভাব্য লক্ষ্য দেখো।',methodTitle:'F গ্রেডের ক্রেডিট কীভাবে ধরবে?',methodHint:'২০২৫ রেগুলেশনের বর্ণনা ও উদাহরণে denominator নিয়ে অসঙ্গতি আছে।',attempted:'কোর্সের মোট ক্রেডিট (F-সহ)',earnedMethod:'শুধু অর্জিত ক্রেডিট (F বাদ)',methodNote:'নথির GPA ব্যাখ্যায় অর্জিত ক্রেডিট বলা হয়েছে, কিন্তু উদাহরণে ৩৯ ÷ ১৬ = ২.৪৪ দেখানো হয়েছে; সেখানে ১২ অর্জিত ক্রেডিটও লেখা। তাই দুই পদ্ধতিই রাখা হয়েছে। নিজের NU গ্রেডশিটের সঙ্গে মিলিয়ে পদ্ধতি বেছে নাও।',previous:'আগের ফলাফল',previousHint:'আগের বর্ষগুলো এই অ্যাপে না থাকলে গ্রেডশিটের CGPA ও অন্তর্ভুক্ত ক্রেডিট যোগ করো।',priorCgpa:'আগের CGPA',priorCredits:'ওই CGPA-তে অন্তর্ভুক্ত ক্রেডিট',forecast:'লক্ষ্য CGPA পরিকল্পনা',forecastHint:'আগামী কোর্সগুলোতে গড়ে কত GPA দরকার তা হিসাব করো।',target:'লক্ষ্য CGPA',future:'ভবিষ্যতে অর্জনযোগ্য ক্রেডিট',required:'প্রয়োজনীয় গড় GPA',forecastInvalid:'আগের ফলাফল ও বর্তমান ক্রেডিট যোগ করলে লক্ষ্য হিসাব করা যাবে।',forecastImpossible:'এই ক্রেডিটে লক্ষ্য অর্জন করতে ৪.০০-এর বেশি GPA লাগবে।',forecastAchieved:'বর্তমান ফলাফলেই লক্ষ্য পূরণ হয়েছে।',forecastPossible:'নির্ধারিত ভবিষ্যৎ ক্রেডিটে এই গড় GPA পেলে লক্ষ্য পূরণ হবে।',converterTitle:'নম্বর থেকে গ্রেড বের করো',converterHint:'০–১০০ শতাংশ নম্বর দিলে গ্রেড ও পয়েন্ট দেখাবে।',markInput:'প্রাপ্ত নম্বর (%)',markResult:'সম্ভাব্য গ্রেড',markInvalid:'০ থেকে ১০০-এর মধ্যে নম্বর দাও।',markEmpty:'নম্বর লিখলে গ্রেড দেখাবে।',gradeEyebrow:'রেফারেন্স',scale:'গ্রেড ও পয়েন্ট স্কেল',scaleHint:'জাতীয় বিশ্ববিদ্যালয়ের ২০২৫ সংশোধিত রেগুলেশনের গ্রেডিং টেবিল।',marks:'নম্বর',grade:'গ্রেড',point:'পয়েন্ট',source:'উৎস: NU Bachelor Degree (Honours) Revised Regulation 2025, ধারা ১১–১৩। নথির GPA উদাহরণে denominator নিয়ে অসঙ্গতি থাকায় দুই হিসাব পদ্ধতি দেওয়া হয়েছে। অফিসিয়াল গ্রেডশিটই চূড়ান্ত।',clearYear:'এই বর্ষের কোর্স মুছো',clearAll:'সব ডেটা Reset',privacy:'তোমার ফলাফল এই ডিভাইসের ব্রাউজারেই থাকে। কোনো সার্ভারে পাঠানো হয় না।',methodLabelAttempted:'মোট কোর্স ক্রেডিট ধরে',methodLabelEarned:'অর্জিত ক্রেডিট ধরে',invalidPrior:'আগের CGPA ও ক্রেডিট—দুটিই সঠিকভাবে পূরণ করো।',invalidCourse:'ক্রেডিট ০-এর বেশি ও সর্বোচ্চ ১০ হতে হবে।',confirmRemove:'এই কোর্সটি মুছে ফেলবে?',confirmYear:'এই বর্ষের সব কোর্স মুছে ফেলবে?',confirmAll:'সব কোর্স, প্রোফাইল ও সংরক্ষিত হিসাব মুছে ফেলবে?',removed:'কোর্স মুছে ফেলা হয়েছে।',saved:'ডেটা সংরক্ষিত হয়েছে।',exported:'Backup ফাইল তৈরি হয়েছে।',csvDone:'CSV ফাইল তৈরি হয়েছে।',importDone:'Backup সফলভাবে Import হয়েছে।',importError:'এই Backup ফাইলটি সঠিক নয় বা পড়া যাচ্ছে না।',noGrades:'সব কোর্সে গ্রেড যোগ করা হয়নি।',profileReport:'শিক্ষার্থী',overall:'সামগ্রিক',year:'বর্ষ',coursesShort:'কোর্স',failedWarn:'F থাকলে সব কোর্সে উত্তীর্ণ না হওয়া পর্যন্ত অনার্স ডিগ্রি পাওয়া যায় না।',noData:'এখনো হিসাবের জন্য যথেষ্ট তথ্য নেই।',lang:'EN',syllabusTitle:'সিলেবাস নির্বাচন করো',syllabusHint:'তোমার সেশনের সঙ্গে মিলিয়ে সিলেবাস বেছে নাও।',oldSyllabus:'পুরাতন সিলেবাস',oldSyllabusSub:'আগের সেশন',newSyllabus:'নতুন সিলেবাস',newSyllabusSub:'২০২৪–২০২৫ সেশন হতে',syllabusNote:'সিলেবাস নির্বাচনটি রিপোর্টে সংরক্ষিত হবে। কোর্সের নাম ও ক্রেডিট নিজের কলেজের অনুমোদিত সিলেবাস থেকে যোগ করবে।',cancel:'বাতিল',courseMarks:'নম্বর (%)',calculateResult:'রেজাল্ট দেখুন',finalResult:'Honours Final CGPA দেখুন',resultTitle:'তোমার ফলাফল',firstClass:'1st Class',secondClass:'2nd Class',thirdClass:'3rd Class',belowClass:'Class threshold পূরণ হয়নি',resultDisclaimer:'এটি আনুমানিক হিসাব। চূড়ান্ত ফলাফল তোমার অফিসিয়াল গ্রেডশিট অনুযায়ী হবে।',shareResult:'Share',saveResult:'Save',savedResult:'Saved',ok:'OK',noResult:'সঠিক ক্রেডিট ও গ্রেডসহ অন্তত একটি কোর্স যোগ করো।',classHint:'শ্রেণিবিভাগটি নির্দেশনামূলক; অফিসিয়াল ফলাফলই চূড়ান্ত।',resultYear:'বর্ষের GPA',resultFinal:'অনার্স Final CGPA',resultCredits:'অন্তর্ভুক্ত ক্রেডিট',resultCourses:'কোর্স',resultSyllabus:'সিলেবাস',shareCopied:'ফলাফলের লেখা কপি হয়েছে।',savedLocally:'ফলাফল এই ডিভাইসে সংরক্ষিত হয়েছে।',courseEntryNote:'নিজের অনুমোদিত সিলেবাস দেখে কোর্সের নাম, নম্বর ও ক্রেডিট যোগ করো.',savedResults:'সংরক্ষিত ফলাফল',savedResultsHint:'এই ডিভাইসে সেভ করা GPA ও CGPA।',openSaved:'দেখুন',deleteSaved:'মুছুন',noSaved:'এখনো কোনো ফলাফল সেভ করা হয়নি।'
},
en:{
 subtitle:'National University • Honours',heroEyebrow:'YOUR ACADEMIC PROGRESS',heroTitle:'Track your results. Plan your goal.',heroText:'Keep four years of courses, GPA and CGPA organised in one place.',offline:'Works offline',private:'Data stays on this device',cgpa:'Current CGPA (estimate)',basis:'Selected calculation method',statusReady:'Calculation ready',statusF:'F grade recorded — all courses must be passed for an Honours degree.',statusIncomplete:'Some course details are incomplete.',statusMin:'Aim for at least 2.00 CGPA.',statusDist:'3.75 or above: Distinction range.',statusGood:'Calculation complete — compare with your official grade sheet.',earned:'Earned credits',points:'Total points earned',passed:'Passed courses',failed:'F grades',profileEyebrow:'YOUR DETAILS',profileTitle:'Student profile',profileHint:'Optional — shown on your printed report.',optional:'OPTIONAL',name:'Name',subject:'Subject / Department',college:'College',session:'Academic session',roll:'Roll',reg:'Registration',yearEyebrow:'FOUR-YEAR PROGRESS',yearTitle:'Year-wise GPA',yearHint:'Summaries appear here as you add courses.',courseEyebrow:'COURSE MANAGER',courses:'Courses and grades',coursesHint:'Add course names, credits and grades.',yearNames:['1st Year','2nd Year','3rd Year','4th Year'],courseCount:' courses',activeHint:'Edit, duplicate or remove courses.',add:'＋ Add course',courseName:'Course name / code',credit:'Credits',currentGrade:'Awarded grade',previousGrade:'Previous grade (improvement)',none:'Select',remove:'Remove',duplicate:'Copy',pointsEarned:'Points earned',previousRetained:'Absent in improvement—previous grade retained',notCounted:'No earned credit',capped:'F improvement capped at A-',empty:'No courses in this year yet. Tap “Add course” to get started.',yearGpa:'Year GPA',yearCredits:'Earned credits',yearFails:'F grades',absent:'Absent',incomplete:'Incomplete',exportJson:'↓ Export backup',importJson:'↑ Import backup',exportCsv:'▦ Export CSV',print:'⎙ Print report',analysisEyebrow:'CALCULATION SETTINGS',analysisTitle:'CGPA analysis',analysisHint:'Review the calculation basis and plan a target.',methodTitle:'How should F-grade credits be treated?',methodHint:'The 2025 regulation text and worked example differ on the denominator.',attempted:'Total course credits (include F)',earnedMethod:'Earned credits only (exclude F)',methodNote:'The regulation text refers to earned credits, but its worked example shows 39 ÷ 16 = 2.44 while also listing 12 earned credits. Both methods are available. Compare with your NU grade sheet.',previous:'Previous result',previousHint:'If earlier years are not entered here, add the CGPA and included credits from your grade sheet.',priorCgpa:'Previous CGPA',priorCredits:'Credits included in that CGPA',forecast:'Target CGPA planner',forecastHint:'Calculate the average GPA needed in upcoming courses.',target:'Target CGPA',future:'Future credits to be earned',required:'Required average GPA',forecastInvalid:'Add valid previous results and current credits to calculate a target.',forecastImpossible:'You would need a GPA above 4.00 with these future credits.',forecastAchieved:'Your current result already meets this target.',forecastPossible:'Earn this average GPA across the future credits to meet the target.',converterTitle:'Convert marks to a grade',converterHint:'Enter a mark from 0 to 100 to see its letter grade and grade point.',markInput:'Marks obtained (%)',markResult:'Estimated grade',markInvalid:'Enter a mark from 0 to 100.',markEmpty:'Enter a mark to see the grade.',gradeEyebrow:'REFERENCE',scale:'Grade and point scale',scaleHint:'Grading table in the NU Honours Revised Regulation 2025.',marks:'Marks',grade:'Grade',point:'Points',source:'Source: NU Bachelor Degree (Honours) Revised Regulation 2025, sections 11–13. The worked GPA example has a denominator inconsistency; both methods are provided. Your official grade sheet is final.',clearYear:'Clear this year',clearAll:'Reset all data',privacy:'Your results stay in this browser on this device. Nothing is sent to a server.',methodLabelAttempted:'Using total course credits',methodLabelEarned:'Using earned credits only',invalidPrior:'Enter both a valid previous CGPA and its credits.',invalidCourse:'Credits must be greater than 0 and no more than 10.',confirmRemove:'Remove this course?',confirmYear:'Remove all courses in this year?',confirmAll:'Delete all courses, profile and saved calculations?',removed:'Course removed.',saved:'Data saved.',exported:'Backup file created.',csvDone:'CSV file created.',importDone:'Backup imported successfully.',importError:'This backup file is invalid or could not be read.',noGrades:'Some courses do not have grades yet.',profileReport:'Student',overall:'Overall',year:'Year',coursesShort:'Courses',failedWarn:'An F grade must be cleared before an Honours degree can be awarded.',noData:'There is not enough data to calculate yet.',lang:'বাংলা',syllabusTitle:'Choose your syllabus',syllabusHint:'Select the syllabus that matches your academic session.',oldSyllabus:'Previous syllabus',oldSyllabusSub:'Earlier sessions',newSyllabus:'New syllabus',newSyllabusSub:'From 2024–2025 session',syllabusNote:'Your selection is saved in the report. Add course names and credits from the approved syllabus used by your college.',cancel:'Cancel',courseMarks:'Marks (%)',calculateResult:'View result',finalResult:'View Honours Final CGPA',resultTitle:'Your result',firstClass:'1st Class',secondClass:'2nd Class',thirdClass:'3rd Class',belowClass:'Below class threshold',resultDisclaimer:'This is an estimate. Your official grade sheet is the final record.',shareResult:'Share',saveResult:'Save',savedResult:'Saved',ok:'OK',noResult:'Add at least one course with a valid credit and grade.',classHint:'Class band is indicative; the official result is final.',resultYear:'Year GPA',resultFinal:'Honours Final CGPA',resultCredits:'Included credits',resultCourses:'Courses',resultSyllabus:'Syllabus',shareCopied:'Result text copied.',savedLocally:'Result saved on this device.',courseEntryNote:'Enter course names, marks and credits from your approved syllabus.',savedResults:'Saved results',savedResultsHint:'GPA and CGPA results saved on this device.',openSaved:'Open',deleteSaved:'Delete',noSaved:'No results have been saved yet.'
}};
function t(key){return TXT[state.lang][key]||key;}
function n(v){var x=Number(v);return Number.isFinite(x)?x:0;}
function fmt(v,d){return new Intl.NumberFormat(state.lang==='bn'?'bn-BD':'en-US',{minimumFractionDigits:d===undefined?2:d,maximumFractionDigits:d===undefined?2:d}).format(v);}
function fmt0(v){return new Intl.NumberFormat(state.lang==='bn'?'bn-BD':'en-US',{maximumFractionDigits:1}).format(v);}
function clone(obj){return JSON.parse(JSON.stringify(obj));}
function cleanCourse(c){return {name:String(c&&c.name||'').slice(0,100),marks:String(c&&c.marks!==undefined?c.marks:'').slice(0,6),credit:String(c&&c.credit!==undefined?c.credit:'4'),grade:CORE.normaliseGrade(c&&c.grade),previousGrade:CORE.normaliseGrade(c&&c.previousGrade)};}
function defaultCourses(){return {1:[],2:[],3:[],4:[]};}
function load(){
 try{
  var saved=JSON.parse(localStorage.getItem(KEY)||'null');
  if(!saved||typeof saved!=='object')return;
  state.lang=saved.lang==='en'?'en':'bn';state.theme=saved.theme==='light'?'light':'dark';
  state.year=[1,2,3,4].indexOf(Number(saved.year))!==-1?Number(saved.year):1;
  state.method=saved.method==='earned'?'earned':'attempted';
  state.resultScope=saved.resultScope==='final'?'final':'year';state.syllabus=saved.syllabus==='old'?'old':'new';state.savedResults=Array.isArray(saved.savedResults)?saved.savedResults.slice(0,30):[];
  ['priorCgpa','priorCredits','targetCgpa','futureCredits'].forEach(function(k){if(saved[k]!==undefined)state[k]=String(saved[k]);});
  state.profile=saved.profile&&typeof saved.profile==='object'?saved.profile:{};
  [1,2,3,4].forEach(function(y){state.courses[y]=Array.isArray(saved.courses&&saved.courses[y])?saved.courses[y].map(cleanCourse):[];});
 }catch(e){showToast(t('importError'));}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){showToast(state.lang==='bn'?'স্টোরেজ পূর্ণ—Backup Export করো।':'Storage is full — export a backup.');}}
function showToast(message){
 var node=$('toast');node.textContent=message;node.classList.add('show');
 if(toastTimer)clearTimeout(toastTimer);
 toastTimer=setTimeout(function(){node.classList.remove('show');},2400);
}
function el(tag,cls,text){var node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;}
function applyTheme(){document.body.setAttribute('data-theme',state.theme);$('themeBtn').textContent=state.theme==='dark'?'☼':'☾';}
function setText(id,value){$(id).textContent=value;}
function renderStaticText(){
 document.documentElement.lang=state.lang;
 setText('subtitle',t('subtitle'));setText('drawerSubtitle',t('subtitle'));
 setText('landingKicker',t('subtitle'));
 setText('landingTitle',state.lang==='bn'?'তোমার CGPA, এক জায়গায়':'Your CGPA, all in one place');
 setText('landingDescription',state.lang==='bn'?'বিষয় ও বর্ষ বেছে নাও। তারপর কোর্সের গ্রেড যোগ করে সহজেই GPA হিসাব করো।':'Choose your subject and year, then add course grades to calculate your GPA.');
 setText('homeSubjectLabel',state.lang==='bn'?'বিষয় নির্বাচন করো':'Select subject');setText('homeYearLabel',state.lang==='bn'?'শিক্ষাবর্ষ':'Academic year');
 setText('syllabusModalTitle',t('syllabusTitle'));setText('syllabusModalHint',t('syllabusHint'));
 setText('oldSyllabusText',t('oldSyllabus'));setText('oldSyllabusSub',t('oldSyllabusSub'));
 setText('newSyllabusText',t('newSyllabus'));setText('newSyllabusSub',t('newSyllabusSub'));
 setText('syllabusModalNote',t('syllabusNote'));setText('cancelSyllabusBtn',t('cancel'));
 setText('resultModalTitle',t('resultTitle'));setText('resultDisclaimer',t('resultDisclaimer'));
 setText('resultShareBtn','↗ '+t('shareResult'));setText('resultCloseBtn',t('ok'));
 setText('courseEntryNote',t('courseEntryNote'));
 setText('savedResultsTitle',t('savedResults'));setText('savedResultsHint',t('savedResultsHint'));
 setText('calculateResultBtn',state.resultScope==='final'?t('finalResult'):t('calculateResult'));
 setText('customSubjectLabel',state.lang==='bn'?'নিজের বিষয়ের নাম':'Enter subject name');
 $('homeSubjectCustom').placeholder=state.lang==='bn'?'বিষয়ের নাম লিখো':'Type your subject';
 $('subjectHelp').textContent=state.lang==='bn'?'তালিকায় বিষয় না থাকলে “অন্যান্য” নির্বাচন করে লিখতে পারো।':'Choose “Other” and type your subject if it is not listed.';
 setText('homeCheck','CHECK');
 setText('quickHint',state.lang==='bn'?'বিষয় ও বর্ষ বেছে CHECK চাপো। এরপর নিজের কোর্স, ক্রেডিট ও গ্রেড যোগ করো।':'Choose a subject and year, then add your course names, credits and grades.');
 setText('homeCgpaCaption',state.lang==='bn'?'তোমার সংরক্ষিত CGPA':'Your saved CGPA');
 setText('homeSummaryNote',state.savedResults.length?(state.lang==='bn'?'সংরক্ষিত ফলাফল: ':'Saved results: ')+fmt0(state.savedResults.length):(state.lang==='bn'?'ফলাফল যোগ করলে এখানে দেখাবে':'Your result will appear here'));
 setText('quickCoursesText',state.lang==='bn'?'কোর্স ও গ্রেড':'Courses & grades');
 setText('quickAnalysisText',state.lang==='bn'?'CGPA পরিকল্পনা':'CGPA planner');
 setText('quickScaleText',state.lang==='bn'?'গ্রেড স্কেল':'Grade scale');
 setText('homePrivacy',state.lang==='bn'?'🔒 তোমার একাডেমিক তথ্য এই ডিভাইসেই সংরক্ষিত থাকে।':'🔒 Your academic data stays on this device.');
 setText('navHome',state.lang==='bn'?'⌂ হোম':'⌂ Home');
 setText('drawerMainLabel',state.lang==='bn'?'মূল মেনু':'MAIN MENU');
 setText('drawerHome',state.lang==='bn'?'হোম':'Home');
 setText('drawerCourses',state.lang==='bn'?'কোর্স ও GPA হিসাব':'Courses & GPA');
 setText('drawerAnalysis',state.lang==='bn'?'CGPA পরিকল্পনা':'CGPA planner');
 setText('drawerGrades',state.lang==='bn'?'গ্রেড স্কেল':'Grade scale');
 setText('drawerToolsLabel',state.lang==='bn'?'অন্যান্য সুবিধা':'MORE TOOLS');
 setText('drawerProfile',t('profileTitle'));
 setText('drawerBackupText',state.lang==='bn'?'Backup ও Export':'Backup & export');
 setText('drawerPrintText',state.lang==='bn'?'রিপোর্ট প্রিন্ট':'Print report');setText('drawerSavedText',t('savedResults'));
 setText('drawerFooter',state.lang==='bn'?'ব্যক্তিগত তথ্য শুধু এই ডিভাইসে থাকে':'Your data stays on this device');setText('heroEyebrow',t('heroEyebrow'));setText('heroTitle',t('heroTitle'));setText('heroText',t('heroText'));setText('offlineChip',t('offline'));setText('privateChip',t('private'));
 setText('cgpaLabel',t('cgpa'));setText('earnedLabel',t('earned'));setText('pointsLabel',t('points'));setText('passedLabel',t('passed'));setText('failedLabel',t('failed'));
 setText('profileEyebrow',t('profileEyebrow'));setText('profileTitle',t('profileTitle'));setText('profileHint',t('profileHint'));setText('optionalTag',t('optional'));setText('nameLabel',t('name'));setText('subjectLabel',t('subject'));setText('collegeLabel',t('college'));setText('sessionLabel',t('session'));setText('rollLabel',t('roll'));setText('regLabel',t('reg'));
 setText('yearOverviewEyebrow',t('yearEyebrow'));setText('yearOverviewTitle',t('yearTitle'));setText('yearOverviewHint',t('yearHint'));
 setText('navDashboard',state.lang==='bn'?'ড্যাশবোর্ড':'Dashboard');setText('navCourses',state.lang==='bn'?'কোর্স':'Courses');setText('navAnalysis',state.lang==='bn'?'বিশ্লেষণ':'Analysis');
 setText('courseEyebrow',t('courseEyebrow'));setText('coursesTitle',t('courses'));setText('coursesHint',t('coursesHint'));setText('addCourse',t('add'));
 setText('analysisEyebrow',t('analysisEyebrow'));setText('analysisTitle',t('analysisTitle'));setText('analysisHint',t('analysisHint'));setText('methodTitle',t('methodTitle'));setText('methodHint',t('methodHint'));setText('methodAttempted',t('attempted'));setText('methodEarned',t('earnedMethod'));setText('methodNote',t('methodNote'));
 setText('previousTitle',t('previous'));setText('previousHint',t('previousHint'));setText('previousOptional',t('optional'));setText('priorCgpaLabel',t('priorCgpa'));setText('priorCreditsLabel',t('priorCredits'));
 setText('forecastTitle',t('forecast'));setText('forecastHint',t('forecastHint'));setText('targetLabel',t('target'));setText('futureLabel',t('future'));setText('requiredLabel',t('required'));
 setText('converterTitle',t('converterTitle'));setText('converterHint',t('converterHint'));setText('markInputLabel',t('markInput'));setText('markResultLabel',t('markResult'));setText('gradeEyebrow',t('gradeEyebrow'));setText('scaleTitle',t('scale'));setText('scaleHint',t('scaleHint'));setText('sourceNote',t('source'));
 setText('exportJson',t('exportJson'));setText('importButton',t('importJson'));setText('exportCsv',t('exportCsv'));setText('printButton',t('print'));setText('clearYear',t('clearYear'));setText('clearAll',t('clearAll'));setText('privacyFooter',t('privacy'));setText('langBtn',t('lang'));
 setText('drawerSavedText',t('savedResults'));
 var namePlace=state.lang==='bn'?'তোমার নাম':'Your name';$('studentName').placeholder=namePlace;
 $('studentSubject').placeholder=state.lang==='bn'?'যেমন: হিসাববিজ্ঞান':'e.g. Accounting';
 $('studentCollege').placeholder=state.lang==='bn'?'কলেজের নাম':'College name';
 $('studentSession').placeholder=state.lang==='bn'?'যেমন: ২০২২–২৩':'e.g. 2022–23';
 $('priorCgpa').placeholder=state.lang==='bn'?'যেমন 3.25':'e.g. 3.25';$('priorCredits').placeholder=state.lang==='bn'?'যেমন ৬০':'e.g. 60';
}
function allStats(){return CORE.calculateAll(state.courses,{cgpa:state.priorCgpa,credits:state.priorCredits},state.method);}
function yearStats(y){return CORE.calculateCourses(state.courses[y],state.method);}
function renderSubjectOptions(){
 var select=$('homeSubject'),current=select.value;
 if(select.options.length<=1){
  select.innerHTML='';
  var first=el('option','',state.lang==='bn'?'বিষয় নির্বাচন করো':'Select a subject');
  first.value='';first.disabled=true;select.appendChild(first);
  SUBJECT_GROUPS.forEach(function(group){
   var heading=el('option','',state.lang==='bn'?'— '+group.bn+' —':'— '+group.en+' —');
   heading.value='';heading.disabled=true;select.appendChild(heading);
   group.items.forEach(function(item){
    var option=el('option','',state.lang==='bn'?item[1]+' ('+item[2]+')':item[2]);
    option.value=item[0];select.appendChild(option);
   });
  });
  var other=el('option','',state.lang==='bn'?'অন্যান্য / নিজের বিষয় লিখুন':'Other / enter your subject');
  other.value='__other';select.appendChild(other);
 }
 if(current&&Array.from(select.options).some(function(option){return option.value===current&&!option.disabled;}))select.value=current;
}
function setHomeSubject(value){
 var select=$('homeSubject');
 var known=Array.from(select.options).some(function(option){return option.value===value&&!option.disabled;});
 select.value=known?value:(value?'__other':'');
 var custom=select.value==='__other';
 $('customSubjectWrap').hidden=!custom;
 $('homeSubjectCustom').required=custom;
 $('homeSubjectCustom').value=custom?(value||''):'';
}
function renderProfile(){
 renderSubjectOptions();setHomeSubject(state.profile.subject||'');
 $('homeYear').value=state.resultScope==='final'?'final':String(state.year);
 var keys={studentName:'name',studentSubject:'subject',studentCollege:'college',studentSession:'session',studentRoll:'roll',studentReg:'reg'};
 Object.keys(keys).forEach(function(id){$(id).value=state.profile[keys[id]]||'';});
}
function renderGrades(){
 var grid=$('gradeGrid');grid.innerHTML='';
 CORE.GRADES.forEach(function(g){var chip=el('div','grade-chip'+(g.grade==='F'?' fail':''));chip.appendChild(el('strong','',g.grade));chip.appendChild(el('span','',g.range));chip.appendChild(el('span','',fmt(g.point)));grid.appendChild(chip);});
}
function renderYearOverview(){
 var host=$('yearOverview');host.innerHTML='';
 [1,2,3,4].forEach(function(y){
  var stats=yearStats(y),card=el('button','year-card'+(state.year===y?' selected':''));card.type='button';
  card.appendChild(el('span','',t('yearNames')[y-1]));
  card.appendChild(el('strong','',stats.gpa===null?'—':fmt(stats.gpa)));
  card.appendChild(el('small','',fmt0(stats.earnedCredits)+' '+t('earned')+' · '+fmt0(stats.failed)+' F'));
  card.addEventListener('click',function(){state.year=y;save();renderCourses();renderYearOverview();});
  host.appendChild(card);
 });
}
function makeGradeSelect(value,ariaLabel,allowAbsent){
 var select=el('select','');select.setAttribute('aria-label',ariaLabel);
 var first=el('option','',t('none'));first.value='';select.appendChild(first);
 CORE.GRADES.forEach(function(g){var opt=el('option','',g.grade+' · '+fmt(g.point));opt.value=g.grade;select.appendChild(opt);});
 if(allowAbsent){var absent=el('option','',state.lang==='bn'?'AB · অনুপস্থিত':'AB · Absent');absent.value='AB';select.appendChild(absent);}
 select.value=CORE.normaliseGrade(value);return select;
}
function renderCourses(){
 var host=$('courseList');host.innerHTML='';
 var courses=state.courses[state.year],stats=yearStats(state.year);
 setText('activeYearTitle',t('yearNames')[state.year-1]+' '+(state.lang==='bn'?'কোর্স':'courses'));
 setText('activeYearHint',t('activeHint')+' · '+t('resultSyllabus')+': '+(state.syllabus==='old'?t('oldSyllabus'):t('newSyllabus')));setText('courseCounter',fmt0(courses.length)+t('courseCount'));setText('calculateResultBtn',state.resultScope==='final'?t('finalResult'):t('calculateResult'));
 [1,2,3,4].forEach(function(y){$('yearName'+y).textContent=t('yearNames')[y-1];$('yearMeta'+y).textContent=fmt0(state.courses[y].length)+t('courseCount');});
 document.querySelectorAll('.year-tab').forEach(function(btn){btn.classList.toggle('active',Number(btn.dataset.year)===state.year);btn.setAttribute('aria-selected',Number(btn.dataset.year)===state.year?'true':'false');});
 if(!courses.length)host.appendChild(el('div','empty-state',t('empty')));
 courses.forEach(function(course,index){
  var row=el('article','course-row'),fields=el('div','course-fields');
  function field(className,labelText,node){
   var box=el('div',className),label=el('label','',labelText);box.appendChild(label);box.appendChild(node);return box;
  }
  var name=el('input','');name.type='text';name.maxLength=100;name.value=course.name||'';name.placeholder=state.lang==='bn'?'কোর্সের নাম / কোড':'Course name / code';
  name.addEventListener('input',function(){course.name=name.value;save();});
  fields.appendChild(field('course-name',t('courseName'),name));
  var marks=el('input','');marks.type='number';marks.min='0';marks.max='100';marks.step='0.01';marks.inputMode='decimal';marks.value=course.marks||'';marks.placeholder=state.lang==='bn'?'যেমন ৭৮':'78';
  marks.addEventListener('input',function(){
   course.marks=marks.value;
   var converted=CORE.gradeFromMark(marks.value);
   if(converted){course.grade=converted.grade;current.value=converted.grade;}
   save();updateSummary();
  });
  marks.addEventListener('change',function(){renderCourses();renderYearOverview();});
  fields.appendChild(field('course-marks',t('courseMarks'),marks));
  var credit=el('input','');credit.type='number';credit.min='0.5';credit.max='10';credit.step='0.5';credit.inputMode='decimal';credit.value=course.credit;
  credit.addEventListener('input',function(){course.credit=credit.value;save();updateSummary();});
  credit.addEventListener('change',function(){renderCourses();renderYearOverview();});
  fields.appendChild(field('course-credit',t('credit'),credit));
  var current=makeGradeSelect(course.grade,t('currentGrade'),true);
  current.addEventListener('change',function(){course.grade=current.value;course.marks='';save();renderCourses();renderYearOverview();});
  fields.appendChild(field('course-current',t('currentGrade'),current));
  var previous=makeGradeSelect(course.previousGrade,t('previousGrade'),false);
  previous.addEventListener('change',function(){course.previousGrade=previous.value;save();renderCourses();renderYearOverview();});
  fields.appendChild(field('course-previous',t('previousGrade'),previous));
  var actions=el('div','course-actions');
  var duplicate=el('button','mini-button','＋');duplicate.type='button';duplicate.title=t('duplicate');duplicate.setAttribute('aria-label',t('duplicate'));
  duplicate.addEventListener('click',function(){state.courses[state.year].splice(index+1,0,cleanCourse(course));save();renderCourses();renderYearOverview();});
  var remove=el('button','mini-button delete','×');remove.type='button';remove.title=t('remove');remove.setAttribute('aria-label',t('remove'));
  remove.addEventListener('click',function(){if(!confirm(t('confirmRemove')))return;state.courses[state.year].splice(index,1);save();renderCourses();renderYearOverview();showToast(t('removed'));});
  actions.appendChild(duplicate);actions.appendChild(remove);fields.appendChild(actions);row.appendChild(fields);
  var result=CORE.effectiveResult(course),creditValue=n(course.credit),hasGrade=!!result.grade,validCredit=creditValue>0&&creditValue<=10;
  var meta=el('div','course-meta');
  var amount=hasGrade&&validCredit&&result.point!==null?fmt(result.point*creditValue):'—';
  var desc=!validCredit?t('invalidCourse'):(hasGrade&&result.retainedPrevious?t('previousRetained'):(hasGrade&&result.grade==='AB'?t('absent'):(!hasGrade?t('incomplete'):(result.grade==='F'?t('notCounted'):t('pointsEarned')+': '+amount))));
  meta.appendChild(el('span',validCredit?'':'course-warning',desc+(result.capped?' · '+t('capped'):'')));
  meta.appendChild(el('strong',result.grade==='F'||result.grade==='AB'?'course-warning':'',hasGrade?(result.grade==='AB'?'AB':result.grade+' · '+(result.point===null?'—':fmt(result.point))):'—'));
  row.appendChild(meta);
  if(!validCredit)row.classList.add('invalid-course');
  host.appendChild(row);
 });
 var sum=$('courseSummary');sum.innerHTML='';
 [[stats.gpa===null?'—':fmt(stats.gpa),t('yearGpa')],[fmt0(stats.earnedCredits),t('yearCredits')],[fmt0(stats.failed),t('yearFails')],[fmt0(stats.absent),t('absent')]].forEach(function(item){var tile=el('div','summary-tile');tile.appendChild(el('strong','',item[0]));tile.appendChild(el('span','',item[1]));sum.appendChild(tile);});
 updateSummary();
}
function renderMarkConverter(){
 var raw=$('markInput').value;
 if(raw===''){setText('markGrade','—');setText('markPoint','—');setText('markMessage',t('markEmpty'));return;}
 var result=CORE.gradeFromMark(raw);
 if(!result){setText('markGrade','—');setText('markPoint','—');setText('markMessage',t('markInvalid'));return;}
 setText('markGrade',result.grade);setText('markPoint',fmt(result.point)+' '+(state.lang==='bn'?'পয়েন্ট':'points'));
 setText('markMessage',fmt(result.mark,2)+'% → '+result.range);
}
function updateSummary(){
 var stats=allStats(),active=yearStats(state.year);
 setText('cgpaValue',stats.cgpa===null?'—':fmt(stats.cgpa));
 setText('homeCgpaValue',stats.cgpa===null?'—':fmt(stats.cgpa));
 setText('earnedCredits',fmt0(stats.earnedCredits));setText('totalPoints',fmt(stats.points));setText('passedCourses',fmt0(stats.passed));setText('failedCourses',fmt0(stats.failed));
 var bar=stats.cgpa===null?0:Math.max(0,Math.min(100,stats.cgpa/4*100));$('scoreBar').style.width=bar+'%';
 setText('cgpaBasis',state.method==='earned'?t('methodLabelEarned'):t('methodLabelAttempted'));
 var status=t('noData');
 if(stats.priorInvalid)status=t('invalidPrior');
 else if(stats.failed>0)status=t('statusF');
 else if(stats.absent>0||stats.incomplete>0)status=t('statusIncomplete');
 else if(stats.cgpa!==null&&stats.cgpa>=3.75)status=t('statusDist');
 else if(stats.cgpa!==null&&stats.cgpa<2)status=t('statusMin');
 else if(stats.cgpa!==null)status=t('statusGood');
 setText('cgpaStatus',status);
 var forecast=CORE.forecast(stats,state.targetCgpa,state.futureCredits);
 setText('requiredGpa',forecast.valid?fmt(forecast.required):'—');
 var msg=!forecast.valid?t('forecastInvalid'):forecast.status==='impossible'?t('forecastImpossible'):forecast.status==='achieved'?t('forecastAchieved'):t('forecastPossible');
 setText('requiredMessage',msg);
 if(stats.failed>0&&stats.cgpa!==null)setText('cgpaStatus',t('statusF'));
}
function renderAll(){
 applyTheme();renderStaticText();renderProfile();renderGrades();renderMarkConverter();
 $('priorCgpa').value=state.priorCgpa;$('priorCredits').value=state.priorCredits;$('targetCgpa').value=state.targetCgpa;$('futureCredits').value=state.futureCredits;$('methodSelect').value=state.method;
 renderYearOverview();renderCourses();updateSummary();renderSavedResults();
}
function openDrawer(){
 var drawer=$('appDrawer'),shade=$('drawerShade');
 drawer.hidden=false;shade.hidden=false;
 drawer.setAttribute('aria-hidden','false');$('menuBtn').setAttribute('aria-expanded','true');
 requestAnimationFrame(function(){drawer.classList.add('open');shade.classList.add('visible');});
}
function closeDrawer(){
 var drawer=$('appDrawer'),shade=$('drawerShade');
 drawer.classList.remove('open');shade.classList.remove('visible');
 drawer.setAttribute('aria-hidden','true');$('menuBtn').setAttribute('aria-expanded','false');
 window.setTimeout(function(){drawer.hidden=true;shade.hidden=true;},180);
}
function openWorkspace(target){
 closeDrawer();$('landing').hidden=true;$('workspace').hidden=false;
 var destination=target||'dashboard';
 $('savedResultsPanel').hidden=destination!=='savedResultsPanel';
 var elTarget=$(destination);
 if(elTarget)window.setTimeout(function(){elTarget.scrollIntoView({behavior:'smooth',block:'start'});},40);
}
function goHome(){
 closeDrawer();$('workspace').hidden=true;$('landing').hidden=false;
 window.scrollTo({top:0,behavior:'smooth'});
}
function openSyllabusModal(){
 $('syllabusModal').hidden=false;document.body.classList.add('modal-open');
 window.setTimeout(function(){$('oldSyllabusBtn').focus();},40);
}
function closeSyllabusModal(){
 $('syllabusModal').hidden=true;document.body.classList.remove('modal-open');
}
function chooseSyllabus(kind){
 state.syllabus=kind==='old'?'old':'new';save();closeSyllabusModal();renderAll();
 openWorkspace('courses');
}
function resultScopeStats(){return state.resultScope==='final'?allStats():yearStats(state.year);}
function resultValue(stats){return state.resultScope==='final'?stats.cgpa:stats.gpa;}
function renderResultSnapshot(item){
 currentResultSnapshot=item;
 setText('resultModalEyebrow',String(item.subject||'NU CGPA RESULT').toUpperCase());
 setText('resultValue',fmt(item.value));setText('resultClassBadge',item.classLabel);
 setText('resultMeta',item.label+' · '+(item.subject||'')+' · '+t('resultCredits')+': '+fmt0(item.credits)+' · '+t('resultSyllabus')+': '+(item.syllabus==='old'?t('oldSyllabus'):t('newSyllabus')));
 var alreadySaved=state.savedResults.some(function(saved){return saved.signature===item.signature;});
 $('resultSaveBtn').disabled=alreadySaved;$('resultSaveBtn').textContent=alreadySaved?'✓ '+t('savedResult'):'▣ '+t('saveResult');
 $('resultModal').hidden=false;document.body.classList.add('modal-open');
 window.setTimeout(function(){$('resultCloseBtn').focus();},40);
}
function openResultModal(){
 var stats=resultScopeStats(),value=resultValue(stats);
 if(value===null||value===undefined||!Number.isFinite(Number(value))){showToast(t('noResult'));return;}
 var classification=CORE.classifyGpa(value);
 var label=state.resultScope==='final'?t('resultFinal'):t('yearNames')[state.year-1]+' '+t('resultYear');
 var credits=stats.denominator;
 var snapshot={
  signature:[state.profile.subject||'',state.resultScope,state.year,state.syllabus,Number(value).toFixed(2)].join('|'),
  subject:state.profile.subject||'',scope:state.resultScope,year:state.year,syllabus:state.syllabus,
  value:Number(value),classKey:classification?classification.key:'below',
  classLabel:classification?t(classification.key==='first'?'firstClass':classification.key==='second'?'secondClass':classification.key==='third'?'thirdClass':'belowClass'):t('belowClass'),
  credits:credits,courses:state.resultScope==='final'?clone(state.courses):clone({[state.year]:state.courses[state.year]}),
  totalCourses:stats.totalCourses||stats.passed+stats.failed+stats.incomplete,
  savedAt:new Date().toISOString(),label:label
 };
 renderResultSnapshot(snapshot);
}
function closeResultModal(){
 $('resultModal').hidden=true;document.body.classList.remove('modal-open');currentResultSnapshot=null;
}
function saveCurrentResult(){
 if(!currentResultSnapshot)return;
 var record=clone(currentResultSnapshot);record.savedAt=new Date().toISOString();
 state.savedResults=state.savedResults.filter(function(item){return item.signature!==record.signature;});
 state.savedResults.unshift(record);state.savedResults=state.savedResults.slice(0,30);
 save();renderSavedResults();$('resultSaveBtn').disabled=true;$('resultSaveBtn').textContent='✓ '+t('savedResult');
 setText('homeSummaryNote',(state.lang==='bn'?'সংরক্ষিত ফলাফল: ':'Saved results: ')+fmt0(state.savedResults.length));
 showToast(t('savedLocally'));
}
function shareCurrentResult(){
 if(!currentResultSnapshot)return;
 var item=currentResultSnapshot;
 var textContent='NU CGPA Calculator\n'+item.label+'\nSubject: '+item.subject+'\nSyllabus: '+item.syllabus+'\nGPA/CGPA: '+Number(item.value).toFixed(2)+' ('+item.classLabel+')\nCredits: '+item.credits;
 if(navigator.share){navigator.share({title:'NU CGPA Result',text:textContent}).catch(function(){});return;}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(textContent).then(function(){showToast(t('shareCopied'));}).catch(function(){showToast(textContent);});
 }else{showToast(textContent);}
}
function renderSavedResults(){
 var host=$('savedResultList');host.innerHTML='';
 if(!state.savedResults.length){host.appendChild(el('div','empty-state',t('noSaved')));return;}
 state.savedResults.forEach(function(item,index){
  var card=el('article','saved-result-card');
  var main=el('button','saved-result-main');
  main.type='button';main.appendChild(el('span','saved-result-type',item.label||t('resultYear')));
  main.appendChild(el('strong','saved-result-value',fmt(item.value)));
  main.appendChild(el('small','saved-result-sub',(item.subject||'')+' · '+(item.syllabus==='old'?t('oldSyllabus'):t('newSyllabus'))+' · '+item.classLabel));
  main.addEventListener('click',function(){renderResultSnapshot(item);});
  var del=el('button','mini-button delete','×');del.type='button';del.setAttribute('aria-label',t('deleteSaved'));
  del.addEventListener('click',function(){state.savedResults.splice(index,1);save();renderSavedResults();setText('homeSummaryNote',(state.lang==='bn'?'সংরক্ষিত ফলাফল: ':'Saved results: ')+fmt0(state.savedResults.length));});
  card.appendChild(main);card.appendChild(del);host.appendChild(card);
 });
}
function makeDownload(filename,content,mime){
 var blob=new Blob([content],{type:mime}),url=URL.createObjectURL(blob),a=el('a','');
 a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);
}
function exportJson(){
 var backup=clone(state);backup.backupVersion=2;backup.exportedAt=new Date().toISOString();
 makeDownload('nu-cgpa-backup.json',JSON.stringify(backup,null,2),'application/json;charset=utf-8');showToast(t('exported'));
}
function csvCell(v){var s=String(v===undefined||v===null?'':v);return '"'+s.replace(/"/g,'""')+'"';}
function exportCsv(){
 var rows=[['Year','Course','Credits','Previous grade','Current grade','Effective grade','Grade point','Earned points']];
 [1,2,3,4].forEach(function(y){state.courses[y].forEach(function(c){var r=CORE.effectiveResult(c);rows.push([y,c.name,c.credit,c.previousGrade,c.grade,r.grade,r.point===null?'':r.point,r.point!==null&&r.point>=2?n(c.credit)*r.point:0]);});});
 var csv='\ufeff'+rows.map(function(row){return row.map(csvCell).join(',');}).join('\r\n');
 makeDownload('nu-cgpa-courses.csv',csv,'text/csv;charset=utf-8');showToast(t('csvDone'));
}
function validateBackup(data){
 if(!data||typeof data!=='object'||!data.courses||typeof data.courses!=='object')return false;
 for(var y=1;y<=4;y++)if(data.courses[y]!==undefined&&!Array.isArray(data.courses[y]))return false;
 return true;
}
function importJsonFile(file){
 var reader=new FileReader();
 reader.onload=function(){
  try{
   var data=JSON.parse(String(reader.result||''));if(!validateBackup(data))throw new Error('Invalid backup');
   var next=clone(state);
   next.lang=data.lang==='en'?'en':'bn';next.theme=data.theme==='light'?'light':'dark';
   next.year=[1,2,3,4].indexOf(Number(data.year))!==-1?Number(data.year):1;
   next.method=data.method==='earned'?'earned':'attempted';
   next.resultScope=data.resultScope==='final'?'final':'year';next.syllabus=data.syllabus==='old'?'old':'new';next.savedResults=Array.isArray(data.savedResults)?data.savedResults.slice(0,30):[];
   ['priorCgpa','priorCredits','targetCgpa','futureCredits'].forEach(function(k){if(data[k]!==undefined)next[k]=String(data[k]);});
   next.profile=data.profile&&typeof data.profile==='object'?data.profile:{};
   [1,2,3,4].forEach(function(y){next.courses[y]=Array.isArray(data.courses[y])?data.courses[y].slice(0,100).map(cleanCourse):[];});
   state=next;save();renderAll();showToast(t('importDone'));
  }catch(e){showToast(t('importError'));}
 };
 reader.onerror=function(){showToast(t('importError'));};
 reader.readAsText(file);
}
function reportHeader(){
 var p=state.profile,details=[p.name,p.subject,p.session,p.college,p.roll,p.reg].filter(Boolean);
 return details.length?details.join(' • '):'';
}
document.querySelectorAll('.year-tab').forEach(function(btn){btn.addEventListener('click',function(){state.year=Number(btn.dataset.year);save();renderCourses();renderYearOverview();});});
$('addCourse').addEventListener('click',function(){state.courses[state.year].push({name:'',marks:'',credit:'4',grade:'',previousGrade:''});save();renderCourses();renderYearOverview();});
$('langBtn').addEventListener('click',function(){state.lang=state.lang==='bn'?'en':'bn';save();renderAll();});
$('themeBtn').addEventListener('click',function(){state.theme=state.theme==='dark'?'light':'dark';save();applyTheme();});
$('methodSelect').addEventListener('change',function(){state.method=this.value==='earned'?'earned':'attempted';save();updateSummary();renderYearOverview();renderCourses();});
$('priorCgpa').addEventListener('input',function(){state.priorCgpa=this.value;save();updateSummary();});
$('priorCredits').addEventListener('input',function(){state.priorCredits=this.value;save();updateSummary();});
$('targetCgpa').addEventListener('input',function(){state.targetCgpa=this.value;save();updateSummary();});
$('markInput').addEventListener('input',renderMarkConverter);
$('futureCredits').addEventListener('input',function(){state.futureCredits=this.value;save();updateSummary();});
var profileMap={studentName:'name',studentSubject:'subject',studentCollege:'college',studentSession:'session',studentRoll:'roll',studentReg:'reg'};
Object.keys(profileMap).forEach(function(id){$(id).addEventListener('input',function(){
 state.profile[profileMap[id]]=this.value;
 if(id==='studentSubject')setHomeSubject(this.value);
 save();
});});
$('homeSubject').addEventListener('change',function(){
 if(this.value==='__other'){
  $('customSubjectWrap').hidden=false;$('homeSubjectCustom').required=true;
  $('homeSubjectCustom').focus();
 }else{
  state.profile.subject=this.value;$('studentSubject').value=this.value;
  $('customSubjectWrap').hidden=true;$('homeSubjectCustom').required=false;$('homeSubjectCustom').value='';
 }
 save();
});
$('homeSubjectCustom').addEventListener('input',function(){
 state.profile.subject=this.value.trim();$('studentSubject').value=this.value;save();
});
$('homeYear').addEventListener('change',function(){
 if(this.value==='final'){state.resultScope='final';}
 else{state.resultScope='year';state.year=Number(this.value)||1;}
 save();setText('calculateResultBtn',state.resultScope==='final'?t('finalResult'):t('calculateResult'));
});
$('homeForm').addEventListener('submit',function(e){
 e.preventDefault();
 var subject=$('homeSubject').value==='__other'?$('homeSubjectCustom').value.trim():$('homeSubject').value;
 if(!subject){$('homeSubject').focus();return;}
 state.profile.subject=subject;$('studentSubject').value=subject;
 if($('homeYear').value==='final'){state.resultScope='final';}
 else{state.resultScope='year';state.year=Number($('homeYear').value)||1;}
 save();openSyllabusModal();
});
$('oldSyllabusBtn').addEventListener('click',function(){chooseSyllabus('old');});
$('newSyllabusBtn').addEventListener('click',function(){chooseSyllabus('new');});
$('cancelSyllabusBtn').addEventListener('click',closeSyllabusModal);
document.querySelectorAll('[data-close-syllabus]').forEach(function(btn){btn.addEventListener('click',closeSyllabusModal);});
$('calculateResultBtn').addEventListener('click',openResultModal);
$('resultCloseBtn').addEventListener('click',closeResultModal);
$('resultShareBtn').addEventListener('click',shareCurrentResult);
$('resultSaveBtn').addEventListener('click',saveCurrentResult);
document.querySelectorAll('[data-close-result]').forEach(function(btn){btn.addEventListener('click',closeResultModal);});
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){
  if(!$('resultModal').hidden)closeResultModal();
  else if(!$('syllabusModal').hidden)closeSyllabusModal();
 }
});

$('homeQuickCourses').addEventListener('click',function(){openWorkspace('courses');});
$('homeQuickAnalysis').addEventListener('click',function(){openWorkspace('analysis');});
$('homeQuickScale').addEventListener('click',function(){openWorkspace('gradeGrid');});
$('drawerSavedResults').addEventListener('click',function(){closeDrawer();openWorkspace('savedResultsPanel');});
$('navHome').addEventListener('click',function(e){e.preventDefault();goHome();});
$('homeBrand').addEventListener('click',function(e){e.preventDefault();goHome();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('appDrawer').hidden)closeDrawer();});
$('menuBtn').addEventListener('click',openDrawer);
$('drawerShade').addEventListener('click',closeDrawer);
document.querySelectorAll('[data-destination]').forEach(function(btn){btn.addEventListener('click',function(){var dest=btn.getAttribute('data-destination');if(dest==='home'){goHome();return;}openWorkspace(dest);});});
$('drawerBackup').addEventListener('click',function(){closeDrawer();openWorkspace('courses');$('exportJson').scrollIntoView({behavior:'smooth',block:'center'});});
$('drawerPrint').addEventListener('click',function(){closeDrawer();openWorkspace('courses');window.setTimeout(function(){$('printButton').click();},250);});

$('exportJson').addEventListener('click',exportJson);$('exportCsv').addEventListener('click',exportCsv);
$('importButton').addEventListener('click',function(){$('importFile').click();});
$('importFile').addEventListener('change',function(){if(this.files&&this.files[0])importJsonFile(this.files[0]);this.value='';});
$('printButton').addEventListener('click',function(){window.print();});
$('clearYear').addEventListener('click',function(){if(!confirm(t('confirmYear')))return;state.courses[state.year]=[];save();renderCourses();renderYearOverview();showToast(t('removed'));});
$('clearAll').addEventListener('click',function(){if(!confirm(t('confirmAll')))return;state= {lang:state.lang,theme:state.theme,year:1,resultScope:'year',syllabus:'new',savedResults:[],method:'attempted',priorCgpa:'',priorCredits:'',targetCgpa:'3.50',futureCredits:'24',profile:{},courses:defaultCourses()};save();renderAll();showToast(t('removed'));});
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.deferredInstallPrompt=e;});
load();renderAll();save();
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(){});});}
})();