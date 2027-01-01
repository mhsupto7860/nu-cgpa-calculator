(function(root){
  'use strict';
  var GRADES=[
    {grade:'A+',point:4.00,range:'80–100%'},
    {grade:'A',point:3.75,range:'75–<80%'},
    {grade:'A-',point:3.50,range:'70–<75%'},
    {grade:'B+',point:3.25,range:'65–<70%'},
    {grade:'B',point:3.00,range:'60–<65%'},
    {grade:'B-',point:2.75,range:'55–<60%'},
    {grade:'C+',point:2.50,range:'50–<55%'},
    {grade:'C',point:2.25,range:'45–<50%'},
    {grade:'D',point:2.00,range:'40–<45%'},
    {grade:'F',point:0.00,range:'<40%'}
  ];
  function normaliseGrade(value){
    if(value===null||value===undefined)return '';
    var s=String(value).trim().toUpperCase().replace(/−/g,'-').replace(/\s+/g,'');
    return s==='AB'||s==='ABSENT'?'AB':s;
  }
  function gradePoint(value){
    var g=normaliseGrade(value);
    var item=GRADES.find(function(x){return x.grade===g;});
    return item?item.point:(g==='AB'?null:null);
  }
  function gradeFromMark(mark){
    if(mark===null||mark===undefined||String(mark).trim()==='')return null;
    var value=Number(mark);
    if(!Number.isFinite(value)||value<0||value>100)return null;
    var thresholds=[80,75,70,65,60,55,50,45,40];
    var item=null;
    for(var i=0;i<thresholds.length;i++){if(value>=thresholds[i]){item=GRADES[i];break;}}
    if(!item)item=GRADES[9];
    return {grade:item.grade,point:item.point,range:item.range,mark:value};
  }
  function effectiveResult(course){
    var current=normaliseGrade(course.grade);
    var previous=normaliseGrade(course.previousGrade);
    var currentPoint=gradePoint(current);
    var previousPoint=gradePoint(previous);
    if(currentPoint===null){
      if(previousPoint!==null)return {grade:previous,point:previousPoint,capped:false,retainedPrevious:true,absentAttempt:current==='AB'};
      return {grade:current,point:null,capped:false};
    }
    if(previousPoint===null)return {grade:current,point:currentPoint,capped:false};
    var result=currentPoint>=previousPoint?current:previous;
    var capped=false;
    if(previous==='F'&&current!=='F'&&currentPoint>3.5){
      result='A-';capped=true;
    }
    return {grade:result,point:gradePoint(result),capped:capped};
  }
  function calculateCourses(courses,mode){
    var points=0,earnedCredits=0,attemptedCredits=0,passed=0,failed=0,absent=0,incomplete=0,capped=0;
    (Array.isArray(courses)?courses:[]).forEach(function(course){
      var credit=Number(course.credit);
      if(!Number.isFinite(credit)||credit<=0||credit>10){incomplete++;return;}
      var result=effectiveResult(course);
      if(!result.grade){incomplete++;return;}
      if(result.absentAttempt)absent++;
      if(result.grade==='AB'){
        absent++;
        attemptedCredits+=credit;
        return;
      }
      if(result.point===null){incomplete++;return;}
      attemptedCredits+=credit;
      if(result.grade==='F'){
        failed++;
        return;
      }
      if(result.point>=2){
        passed++;
        earnedCredits+=credit;
        points+=result.point*credit;
        if(result.capped)capped++;
      }
    });
    var denominator=mode==='earned'?earnedCredits:attemptedCredits;
    return {
      points:points,earnedCredits:earnedCredits,attemptedCredits:attemptedCredits,
      denominator:denominator,gpa:denominator>0?points/denominator:null,
      passed:passed,failed:failed,absent:absent,incomplete:incomplete,capped:capped,
      totalCourses:Array.isArray(courses)?courses.length:0
    };
  }
  function calculateAll(coursesByYear,prior,mode){
    var years={},points=0,earnedCredits=0,attemptedCredits=0,passed=0,failed=0,absent=0,incomplete=0,capped=0,totalCourses=0;
    [1,2,3,4].forEach(function(year){
      var stats=calculateCourses(coursesByYear&&coursesByYear[year],mode);
      years[year]=stats;points+=stats.points;earnedCredits+=stats.earnedCredits;attemptedCredits+=stats.attemptedCredits;
      passed+=stats.passed;failed+=stats.failed;absent+=stats.absent;incomplete+=stats.incomplete;capped+=stats.capped;totalCourses+=stats.totalCourses;
    });
    var priorPoints=0,priorCredits=0,priorInvalid=false;
    var cgpaValue=prior&&prior.cgpa!==undefined?String(prior.cgpa):'';
    var priorCreditsValue=prior&&prior.credits!==undefined?String(prior.credits):'';
    if(cgpaValue!==''||priorCreditsValue!==''){
      var pc=Number(cgpaValue),cr=Number(priorCreditsValue);
      if(cgpaValue===''||priorCreditsValue===''||!Number.isFinite(pc)||pc<0||pc>4||!Number.isFinite(cr)||cr<=0||cr>300)priorInvalid=true;
      else{priorPoints=pc*cr;priorCredits=cr;}
    }
    points+=priorPoints;earnedCredits+=priorCredits;attemptedCredits+=priorCredits;
    var denominator=(mode==='earned'?earnedCredits:attemptedCredits);
    return {
      years:years,points:points,earnedCredits:earnedCredits,attemptedCredits:attemptedCredits,
      denominator:denominator,cgpa:!priorInvalid&&denominator>0?points/denominator:null,
      priorInvalid:priorInvalid,passed:passed,failed:failed,absent:absent,incomplete:incomplete,capped:capped,totalCourses:totalCourses
    };
  }
  function classifyGpa(value){
    var score=Number(value);
    if(!Number.isFinite(score)||score<0||score>4)return null;
    if(score>=3.00)return {key:'first',label:'1st Class'};
    if(score>=2.25)return {key:'second',label:'2nd Class'};
    if(score>=2.00)return {key:'third',label:'3rd Class'};
    return {key:'below',label:'Below class threshold'};
  }
  function forecast(stats,target,futureCredits){
    var t=Number(target),fc=Number(futureCredits);
    if(!stats||stats.cgpa===null||!Number.isFinite(t)||t<0||t>4||!Number.isFinite(fc)||fc<=0)
      return {valid:false,required:null,status:'invalid'};
    var needed=(t*(stats.denominator+fc)-stats.points)/fc;
    if(needed>4)return {valid:true,required:needed,status:'impossible'};
    if(needed<=0)return {valid:true,required:0,status:'achieved'};
    return {valid:true,required:needed,status:'possible'};
  }
  var api={GRADES:GRADES,normaliseGrade:normaliseGrade,gradePoint:gradePoint,gradeFromMark:gradeFromMark,effectiveResult:effectiveResult,calculateCourses:calculateCourses,calculateAll:calculateAll,forecast:forecast,classifyGpa:classifyGpa};
  root.NUCalc=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
