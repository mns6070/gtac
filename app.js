/* GT Pathways Finder: how the page works. The facts are in data.js, the look is in site.css, the translations are in lang/.
   Rule for new code: anything that has to read the wording of a record (a grade, a subject, a label) uses enOf(d), the English
   record. The translated record is only for showing. */
if(typeof D==="undefined"||typeof LANG_PACKS==="undefined"){   /* data.js did not arrive: say so in place of an empty page */
  const n=document.createElement("p"),w=document.querySelector(".wrap");n.className="notice";n.setAttribute("role","alert");
  n.textContent="The school system details could not be loaded. Check your connection and reload the page.";if(w)w.prepend(n);document.documentElement.className="";
  throw new Error("data.js did not load");
}
const OWN=Object.prototype.hasOwnProperty;
function own(o,k){return typeof k==="string"&&o!==null&&typeof o==="object"&&OWN.call(o,k);}
function safeUrl(u){try{const x=new URL(String(u));return x.protocol==="https:"&&!x.username&&!x.password?x.href:"";}catch(e){return "";}}
function domainOf(u){try{return new URL(u).hostname.replace(/^www\./,"");}catch(e){return "";}}
/* Every outside link: a new tab, with no word to the other site about this page. text is markup that is already escaped. */
function extLink(url,text){return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+text+"</a>";}
const MAXLEN={school:120,name:80,letter:6000};
const GEN = {
  k2:[["ask","Early talent development","Maryland expects every school system to document early advanced learning behaviors in PreK to grade 2. Ask how your school does this."]],
  "35":[["ask","GT identification and services","Ask which GT services your child's school offers and how students are identified."]],
  "68":[["ask","Advanced or accelerated courses","Ask about advanced ELA and math placement and subject acceleration."]],
  "912":[["ask","Honors, AP, and dual enrollment","Ask which advanced courses and college credit options your child's high school offers."]]
};
const NOTLISTED="Not listed on the school system's public GT page. Ask the GT contact.";
const LEVEL={detailed:["detailed","Detailed public info"],partial:["partial","Partial public info"],limited:["limited","Limited public info"]};
const LEVEL_SOME="This school system publishes only some details online.";
const LEVEL_NOTE={partial:"This school system publishes only some details online. For items marked \"Ask about\", ask the school for the details.",
  limited:"This school system publishes little about GT services online. The items below are general questions every family can raise with the GT contact."};
const GRADE_LABEL={k2:"PreK to grade 2","35":"Grades 3 to 5","68":"Grades 6 to 8","912":"Grades 9 to 12"};
const BANDS=["k2","35","68","912"];
const BAND_GRADES={k2:[-1,0,1,2],"35":[3,4,5],"68":[6,7,8],"912":[9,10,11,12]};
const GRADE_LIST=["pk","k","1","2","3","4","5","6","7","8","9","10","11","12"];
const BAND_DEFAULT={k2:"1","35":"4","68":"7","912":"10"};
function gradeNum(v){return v==="pk"?-1:v==="k"?0:(+v||0);}   /* PreK is -1, so what is only for kindergarten is not shown to it */
const gradeKey=n=>n===-1?"pk":n===0?"k":String(n);
function bandOf(n){return n<=2?"k2":n<=5?"35":n<=8?"68":"912";}
function gradeLabel(v,lang){const l=lang||APP.lang;if(v==="pk")return trIn(l,"PreK");if(v==="k")return trIn(l,"Kindergarten");return trIn(l,"Grade {n}").split("{n}").join(v);}
const LEVEL_GRADES={R:["pk"],Y:["8","9","10","11","12"],X:["6","7","8","9","10","11","12"],W:["k","1","2","3","4","5","6","7","8","9","10","11","12"],E:["pk","k","1","2","3","4","5"],M:["6","7","8"],
  H:["9","10","11","12"],K:["pk","k","1","2","3","4","5","6","7","8"],F:["4","5","6","7","8"],G:["5","6","7","8"],P:["pk","k","1","2","3","4","5","6"],Q:["k","1","2","3","4","5","6","7","8"],S:["3","4",
  "5","6","7","8"],T:["1","2","3","4","5","6","7","8"],U:["1","2","3","4","5","6","7","8","9","10","11","12"],V:["pk","k","1","2","3","4","5","6","7","8","9","10","11","12"]};
const LV_CODE={Elementary:"E",Middle:"M",High:"H","PreK only":"R","Grades 6 to 12":"X","Grades 8 to 12":"Y","Kindergarten to 12":"W","PreK to 8":"K","Grades 4 to 8":"F","Grades 5 to 8":"G",
  "PreK to 6":"P","Kindergarten to 8":"Q","Grades 3 to 8":"S","Grades 1 to 8":"T","Grades 1 to 12":"U","PreK to 12":"V"};
/* The grades a school serves: its own grades when the list has them, or those of its level. PreK and kindergarten go together, because the
   state list is least reliable there, and a grade shown by mistake does less harm than one left out. */
function gradesOf(x){
  const m=/^(PK|K|\d+)(?:-(K|\d+))?$/.exec(x.gr||"");
  if(!m){const c=LV_CODE[x.level];return c?LEVEL_GRADES[c]:null;}
  const n=v=>v==="PK"?-1:v==="K"?0:+v, lo=Math.min(n(m[1]),n(m[1])<=0&&m[2]?-1:99), hi=m[2]?n(m[2]):lo;
  return GRADE_LIST.filter(v=>{const i=v==="pk"?-1:v==="k"?0:+v;return i>=lo&&i<=hi;});
}
function gradesText(x,lang){   /* "Grades 6 to 8"; "" when the list has no grades for the school */
  const l=lang||APP.lang, [f,t]=String(x.gr||"").split("-");
  if(!f) return "";
  if(!t) return trIn(l,"PreK only");
  if(t==="K") return trIn(l,"PreK and kindergarten");
  return trIn(l,f==="PK"?"PreK to grade {b}":f==="K"?"Kindergarten to grade {b}":"Grades {a} to {b}").split("{a}").join(f).split("{b}").join(t);
}
const schoolAddress=x=>x.st?x.st+", "+x.ct+(x.zp?", MD "+x.zp:", MD"):"";
function gradeLimit(){
  const pv=privPick();if(pv>=0) return gradesOf({gr:PRIVATE.schools[pv][2]});
  const sc=($("school").value||"").trim().toLowerCase(), d=D[$("district").value];
  if(!sc||!d||!d.schools) return null;
  const hit=d.schools.find(x=>x.name.toLowerCase()===sc);
  return hit?gradesOf(hit):null;
}
const CMP_OPTS={};
function syncCompare(){
  const cmp=$("compare"),cur=$("district").value,keep=cmp.value===cur?"":cmp.value;
  const none=cmp.querySelector("option[data-none]");
  while(cmp.firstChild) cmp.removeChild(cmp.firstChild);
  cmp.append(none);
  Object.keys(CMP_OPTS).forEach(k=>{if(k!==cur)cmp.append(CMP_OPTS[k]);});
  cmp.value=keep;
}
function buildGradeOptions(){
  const sel=$("grade"),cur=sel.value||"",lim=gradeLimit(),list=lim||GRADE_LIST;let snapped="";
  sel.replaceChildren();sel.setAttribute("aria-label",tr("Grade"));
  {const o0=document.createElement("option");o0.value="";o0.textContent=tr("Choose a grade");sel.append(o0);}
  list.forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=gradeLabel(v);sel.append(o);});
  if(cur==="") sel.value="";
  else if(list.includes(cur)) sel.value=cur;
  else{sel.value="";snapped=cur;}   /* the child's grade is never guessed: the family picks again, or changes the school */
  const note=$("grade-note");
  if(note) note.textContent=(lim?tr("Showing only the grades this school serves. Clear the school box to see every grade."):"")+(snapped?" "+
    trf("This school does not serve {from}. Choose a grade it serves, or change the school.",{from:gradeLabel(snapped)}):"");
}
function syncGradeLimit(){
  const lim=gradeLimit(),sel=$("grade");
  const sig=lim?lim.join(","):"";
  if(sig===(sel.dataset.lim||"")) return;
  sel.dataset.lim=sig; buildGradeOptions();
  /* Rebuilding the suggestion list while the browser is showing it keeps the popup on screen after a pick, so a chosen school leaves the list alone. */
  if(!lim) refreshSchools();
}
const TOOL_VERSION="2026.12.26";
const OFFICIAL_URL="https://gtac-info.pages.dev/";
const DATA_CHECKED="December 2026";
const ALL_CHECKED="November and December 2026";   /* the footer covers every system; each entry shows its own month */
/* Set this to the address that should receive correction reports. When empty, the button copies a ready made message instead. */
const CORRECTIONS_EMAIL="";
const ANALYTICS=true;   /* true when the hosted site counts visits with Cloudflare Web Analytics. The page text must say so. */
const ZIP_TO_KEY={};Object.keys(ZIPS).forEach(k=>ZIPS[k].forEach(z=>{ZIP_TO_KEY[z]=k;}));
const RESOURCES=[
  ["MSDE Gifted and Talented FAQ","https://msde.maryland.gov/media/20691","State answers on how students are identified and where to find your local contact. MSDE is updating its website, so some of its other pages have moved."],
  ["MCGATE, the Maryland gifted education organization","https://www.mdgifted.org/","Parent articles on gifted characteristics and identification, twice exceptional resources, and policy information."],
  ["NAGC, the National Association for Gifted Children","https://www.nagc.org/","Family tip sheets, a resource directory, and webinars."],
  ["Johns Hopkins Center for Talented Youth","https://cty.jhu.edu/","Day, summer, and online programs for advanced learners. These are separate from your school system and may have fees."],
  ["EGATE, the Excellence in Gifted and Talented Education Award","https://sites.google.com/view/mdgtacawards/egate","Recognizes Maryland schools with strong identification and services for gifted learners. From the MDGTAC Awards site, an independent advisory group."],
  ["COMAR 13A.04.07.02, the state identification rules","https://regs.maryland.gov/us/md/exec/comar/13A.04.07.02","The exact text of Maryland's identification requirements."]
];
/* All state that changes while the page is used lives here (the form itself holds the rest). */
const APP={lang:"en",aud:"parent",touched:false,letterDirty:false,letterFor:"",letterShown:"",drafts:{},errors:[],busy:{},sortKey:"name",sortDir:1,sys:"",again:false,tableStale:true,toastTimer:null};
const LANG_LIST=[["en","English","en","en-US"],["es","Español","es","es-US"],["fr","Français","fr","fr-FR"],["vi","Tiếng Việt","vi","vi-VN"],["zh","中文（简体）","zh-Hans","zh-CN"],["ko","한국어","ko","ko-KR"],["am","አማርኛ","am","am-ET"],["pt","Português","pt","pt-BR"],["ar","العربية","ar","ar-u-nu-latn"],["bn","বাংলা","bn","bn-BD-u-nu-latn"],["my","မြန်မာ","my","my-MM-u-nu-latn"],["zh-Hant","中文（繁體）","zh-Hant","zh-TW"],["prs","دری","fa-AF","fa-AF-u-ca-gregory-nu-latn"],["gu","ગુજરાતી","gu","gu-IN"],["ht","Kreyòl ayisyen","ht","ht-HT"],["he","עברית","he","he-IL"],["hi","हिन्दी","hi","hi-IN"],["ja","日本語","ja","ja-JP"],["ne","नेपाली","ne","ne-NP-u-nu-latn"],["ps","پښتو","ps","ps-AF-u-ca-gregory-nu-latn"],["pl","Polski","pl","pl-PL"],["ru","Русский","ru","ru-RU"],["tl","Tagalog","tl","fil-PH"],["tr","Türkçe","tr","tr-TR"],["ur","اردو","ur","ur-PK"],["yo","Yorùbá","yo","yo-NG"]];
const RTL_LANGS=new Set(["ar", "prs", "he", "ps", "ur"]);   /* languages written right to left */
const LANG_DATA={};   /* a language pack is {dict:{English text:translation},rich:{key:html}}.
   It is a separate file (lang/xx.HASH.json), fetched the first time that language is chosen
   and checked against its SHA-256 fingerprint in LANG_PACKS (data.js). */
const LANG_PENDING=new Set();   /* packs being fetched; the tests wait on these */
function langPack(l){return own(LANG_DATA,l)?LANG_DATA[l]:null;}
async function ensureLang(l){
  /* true when the language can be drawn now (English always can). Any failure leaves that language unavailable and the page in English. */
  if(l==="en") return true;
  if(own(LANG_DATA,l)) return !!LANG_DATA[l];
  if(!own(LANG_PACKS,l)) return false;
  const job=(async()=>{
    try{
      const [path,sha]=LANG_PACKS[l];
      const res=await fetch(path,{credentials:"omit",referrerPolicy:"no-referrer",cache:"force-cache"});
      if(!res.ok) throw new Error("language file status "+res.status);
      const buf=await res.arrayBuffer();
      const hex=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",buf)),b=>b.toString(16).padStart(2,"0")).join("");
      if(hex!==sha) throw new Error("language file does not match this version of the page");
      const p=JSON.parse(new TextDecoder().decode(buf));
      if(!p||typeof p!=="object"||!p.dict||typeof p.dict!=="object") throw new Error("language file has no dictionary");
      LANG_DATA[l]=p;
    }catch(e){LANG_DATA[l]=null;reportError("language "+l,e);}
  })();
  LANG_PENDING.add(job);
  try{await job;}finally{LANG_PENDING.delete(job);}
  return !!LANG_DATA[l];
}
function richOf(l,k){const p=langPack(l);return p&&p.rich?p.rich[k]:undefined;}
const langInfo=l=>LANG_LIST.find(x=>x[0]===l)||LANG_LIST[0];
const isLocal=()=>APP.lang!=="en";
function dictOf(l){const p=langPack(l);return p?p.dict:null;}
function trIn(l,s){if(l==="en")return s;const d=dictOf(l);return d&&own(d,s)?d[s]:s;}
const studentMode=()=>APP.aud==="student";

/* ---------- Spanish. Keys are the exact English strings. The district details are in data/lang/es.json. ---------- */
/* Student wording for static text (translated in each language file) */
const STU={
 "What this school system publishes for children outside its schools is for earlier grades. Ask the GT coordinator whether your child can still be considered, and how.":"What this school system publishes for students outside its schools is for earlier grades. Ask a parent or guardian to ask the GT coordinator whether you can still be considered, and how.",
"Choose your school system, your child's grade, and whether your child has been identified as GT. Then you will see:":"Choose your school system, your grade, and whether you have been identified as GT. Then you will see:",
"Find the right gifted and talented path for your child":"Find the right gifted and talented path for you",
"Has your child been identified as GT?":"Have you been identified as GT?",
"My child is bored or already knows the material":"I am bored or already know the material",
"Far ahead in one subject, like math or reading":"I am far ahead in one subject, like math or reading",
"Shows advanced ability but hasn't been identified":"I show advanced ability but haven't been identified",
"Current services don't match my child's needs":"My current classes and services don't match what I need",
"My child has an IEP or 504 plan":"I have an IEP or 504 plan",
"My child has a learning difference or disability but no IEP or 504 plan":"I have a learning difference or disability but no IEP or 504 plan",
"My child is an English learner":"I am an English learner",
"What kind of school does your child attend?":"What kind of school do you attend?",
"Not in school yet, or moving to Maryland? Choose the kind of school your child will attend.":"Moving to Maryland? Choose the kind of school you will attend.",
"My child was identified or served in another district or state":"I was identified or served in another district or state",
"My child moves up to a new school level next year":"I move up to a new school level next year",
"Your child's teacher or the school's GT contact":"Your teacher or the school's GT contact","Your name (optional)":"Parent or guardian's name (optional)","Your child's name (optional)":"Your name (optional)","Your phone or email (optional)":"Parent or guardian's phone or email (optional)","More help for families":"More help for students and families",
"Strengths (optional)":"Your strengths (optional)",
"Date of the decision letter or review meeting":"Date of the decision letter or review meeting (a parent or guardian may have it)"
};
const RICH={"en":{
 "proto":"Not an official MSDE or school system tool. Nothing you select is saved or sent.",
 "intro":"Answer a few questions to see what your school system offers at your child's grade, who to contact, and what to ask.",
 "intro_student":"Answer a few questions to see what your school system offers at your grade, who to contact, and what to ask a teacher or counselor.",
 "law":"<li>Identify gifted students as early as possible, and <b>no later than grade 3</b>, with more identification points in grades 3 to 5 and 6 to 9.</li><li>Use <b>multiple measures</b> from MSDE's approved list, and keep screening results in writing in your child's record.</li><li>Publish a written identification policy that <b>includes an appeals process</b>.</li><li>Use <b>universal screening</b> to identify a significant number of students in every school and <b>at least 10 percent</b> in each school system.</li><li>Provide a <b>continuum of services</b> beyond the regular program. The state model lists options from pull-out and cluster grouping to subject acceleration, grade skipping, and full-time classrooms.</li><li>Report its GT identification process, programs and services, and goals to MSDE every year in its <b>Local ESSA Consolidated Strategic Plan</b>. This is a public document, and you can ask your school system for its GT section.</li><li>The state model recommends that school systems <b>publish deadlines</b> for screening, extra testing, appeals, and parent notification. This is a recommendation, not a requirement.</li><li>A superintendent may <b>exempt a specific school</b> from identifying a significant number of students, but must give MSDE the reason.</li><li>MSDE says that once a student is identified as gifted and talented, <b>that identification cannot be taken away</b>.</li><li>MSDE best practice: <b>no single measure</b>, such as one test score or one teacher recommendation, should keep a student from being considered for GT programs or services.</li><li>MSDE best practice: each school system should review and publicly report its identification <b>timeline, tests, and criteria</b> every year, so you can ask to see them.</li>",
 "law_student":"<li>Identify gifted students as early as possible, and <b>no later than grade 3</b>, with more identification points in grades 3 to 5 and 6 to 9.</li><li>Use <b>multiple measures</b> from MSDE's approved list, and keep screening results in writing in your record.</li><li>Publish a written identification policy that <b>includes an appeals process</b>.</li><li>Use <b>universal screening</b> to identify a significant number of students in every school and <b>at least 10 percent</b> in each school system.</li><li>Provide a <b>continuum of services</b> beyond the regular program. The state model lists options from pull-out and cluster grouping to subject acceleration, grade skipping, and full-time classrooms.</li><li>Report its GT identification process, programs and services, and goals to MSDE every year in its <b>Local ESSA Consolidated Strategic Plan</b>. This is a public document, and you can ask your school system for its GT section.</li><li>The state model recommends that school systems <b>publish deadlines</b> for screening, extra testing, appeals, and parent notification. This is a recommendation, not a requirement.</li><li>A superintendent may <b>exempt a specific school</b> from identifying a significant number of students, but must give MSDE the reason.</li><li>MSDE says that once a student is identified as gifted and talented, <b>that identification cannot be taken away</b>.</li><li>MSDE best practice: <b>no single measure</b>, such as one test score or one teacher recommendation, should keep a student from being considered for GT programs or services.</li><li>MSDE best practice: each school system should review and publicly report its identification <b>timeline, tests, and criteria</b> every year, so you can ask to see them.</li>",
 "footer1":"District details were taken from each school system's public website and may be incomplete. District GT coordinators come from MSDE's list of local GT coordinators, as checked on December 25, 2026. School level contacts come from district websites. School systems have not reviewed these entries, so confirm anything important with your school system.",
 "footer2":"Sources: <a href=\"https://msde.maryland.gov/media/20698\" target=\"_blank\" rel=\"noopener noreferrer\" referrerpolicy=\"no-referrer\">Maryland Model</a> · <a href=\"https://regs.maryland.gov/us/md/exec/comar/13A.04.07.02\" target=\"_blank\" rel=\"noopener noreferrer\" referrerpolicy=\"no-referrer\">COMAR 13A.04.07.02</a> · each school system's GT page, linked in its results"
}};

if(ANALYTICS)RICH.en.proto+=" Visits are counted, without cookies.";


/* ---------- questions and steps: parent (p) and student (s) wording ---------- */
const Q={"base":{"p":["What GT services does my child receive right now, and how many minutes a week?","How are services reviewed from year to year?","Where can I read the plan that describes the district's gifted and talented program? It is the GT section of the district's newest Local Consolidated ESSA Program Application (ESSA Consolidated Strategic Plan)."],"s":["What GT services do I get right now, and how much time each week?","How will my services be reviewed from year to year?","Where can I read the plan that describes the district's GT program? It is the GT section of the district's newest Local Consolidated ESSA Program Application (ESSA Consolidated Strategic Plan)."]},"notid":{"p":["When was my child last screened, and can I see the results in writing?","How do I ask for my child to be considered for GT, and what happens next?"],"s":["When was I last screened, and can I see my results?","How do I ask to be considered for GT, and what happens next?"]},"young":{"p":["When is my child screened for GT, and when will I get the results in writing?","How do I ask for my child to be considered for GT, and what happens next?"],"s":["When am I screened for GT, and when can I see my results?","How do I ask to be considered for GT, and what happens next?"]},"late":{"p":["Can a student in this grade still be identified as GT, and how do I ask for that?"],"s":["Can a student in my grade still be identified as GT, and how do I ask for that?"]},"unsure":{"p":["Has my child ever been screened or identified as gifted and talented, and can I see any results in writing?","If my child was not identified, when is the next screening, and how do I ask for my child to be considered?"],"s":["Have I ever been screened or identified as gifted and talented?","If not, when is the next screening, and how can I ask to be considered?"]},"nonpublic":{"p":["My child is not enrolled in one of the district's public schools. Can my child be screened for GT services, who runs that process, and what is the deadline?"],"s":["I don't go to one of the district's public schools. Can I still be screened, and who do I ask?"]},"charter":{"p":["If my child attends a charter school, does the charter school or the district handle GT identification and services?"],"s":["If I go to a charter school, who handles GT: my school or the district?"]},"outwas":{"p":["My child has been identified as GT but does not attend one of the district's public schools. Does that identification still count, and which services, if any, are open to my child?"],"s":["I have been identified as GT but I don't go to one of the district's public schools. Does that still count, and which services, if any, can I use?"]},"back":{"p":["If my child enrolls in one of the district's public schools, will the identification still count, or will new screening be needed?"],"s":["If I enroll in one of the district's public schools, will my identification still count, or will I be screened again?"]},"scores":{"p":["Which measures and scores were used for the decision, and can I see them in writing?"],"s":["Which measures and scores were used for the decision, and can I see them?"]},"answer":{"p":["When will I get an answer to my appeal, and what can I do if I still disagree?"],"s":["When will we get an answer to the appeal, and what can we do if we still disagree?"]},"now":{"p":["What enrichment or advanced work can my child get now, before being identified as GT?"],"s":["What enrichment or advanced work can I get now, before being identified as GT?"]},"was":{"p":["My child was identified as GT before. Does that identification still count, and which records do you need?"],"s":["I was identified as GT before. Does that identification still count, and which records do you need?"]},"transfer":{"p":["My child was identified as GT in another district or state. Will that identification carry over, and which records do you need?","Who can review my child's records, so services can start without a gap?"],"s":["I was identified as GT somewhere else. Will that count here, and what records are needed?","Who can look at my records, so I don't lose time?"]},"transition":{"p":["What screening or placement decisions happen when my child moves to the next school level, and what is the deadline?"],"s":["What happens with screening or class placement when I move up to the next school, and when is the deadline?"]},"missed":{"p":["Where is the written identification policy, and how do I appeal a decision?"],"s":["Where is the written identification policy, and how do I ask for a second look?"]},"bored":{"p":["Could curriculum compacting be used, so my child isn't repeating material they already know?"],"s":["Could I skip work I already know and get harder work instead?"]},"subject":{"p":["Is subject acceleration available, and what evidence do you need to consider it?"],"s":["Can I move ahead in one subject, and what would I need to show?"]},"math":{"p":["Is math acceleration available, and what evidence do you need to consider it?"],"s":["Can I move ahead in math, and what would I need to show?"]},"ela":{"p":["Are there advanced reading and writing options, and how do students qualify?"],"s":["Are there advanced reading and writing classes, and how do I qualify?"]},"science":{"p":["Are there advanced science, engineering, or research options, and how do students qualify?"],"s":["Are there advanced science, engineering, or research options, and how do I qualify?"]},"arts":{"p":["Does the district offer gifted programming in visual or performing arts, and how are students identified for it?"],"s":["Is there gifted programming in visual or performing arts, and how do I get considered?"]},"leadership":{"p":["Does the district recognize leadership or creative talent, and how would my child be considered?"],"s":["Does the district recognize leadership or creative talent, and how would I be considered?"]},"mismatch":{"p":["What other services on the district's list could fit my child better?"],"s":["What other services on the district's list could fit me better?"]},"twoe":{"p":["Can GT services be written into my child's IEP or 504 plan?","Who coordinates between special education and GT staff?"],"s":["Can my GT services be written into my IEP or 504 plan?","Who works with both my special education and GT teachers?"]},"fulltime":{"p":["What is the most intensive GT service at this grade, and how are students chosen for it?"],"s":["What is the most challenging option for my grade, and how are students chosen for it?"]}};
const STEPS={
 notid:{p:"Ask the school for your child's screening results in writing.",s:"Ask your teacher or counselor for your screening results."},
 young:{p:"Ask when your child is screened for GT, and when you will get the results in writing.",s:"Ask your teacher or counselor when you are screened for GT, and when you will get the results."},
 unsure:{p:"Ask the school whether your child has ever been screened or identified as GT, and ask for the answer in writing.",s:"Ask your teacher or counselor whether you were ever screened or identified for GT."},
 missed:{p:"Request the written identification policy and appeals process.",s:"Ask for the written identification policy and how to ask for a second look."},
 examples:{p:"Write down two or three specific examples of what you are seeing at home and in school work.",s:"Write down two or three examples of work that felt too easy and things you would like to learn."},
 meeting:{p:"Request a meeting with the classroom teacher and the school's GT contact.",s:"Ask a parent or guardian to help you set up a meeting with your teacher and the school's GT contact."},
 letter:{p:"Use the letter template below to put your request in writing.",s:"Ask a parent or guardian to use the letter template below to put a request in writing."},
 twoe:{p:"Bring your child's IEP or 504 team into the conversation.",s:"Ask your IEP or 504 team to join the conversation."},
 evaluatealso:{p:"If you think your child may need an IEP or 504 plan, ask for an evaluation in writing. One of the letters below does that.",s:"If you think you may need an IEP or 504 plan, ask a parent or guardian to request an evaluation in writing. One of the letters below does that."},
 evaluate:{p:"If you think your child may need an IEP or 504 plan, ask for an evaluation in writing. The letter shown below does that. For GT, choose another letter from the list.",s:"If you think you may need an IEP or 504 plan, ask a parent or guardian to request an evaluation in writing. The letter shown below does that. For GT, choose another letter from the list."},
 nonpublic:{p:"Contact the district GT coordinator first, since screening for students outside a district public school may run through the district office.",
   s:"Ask a parent or guardian to contact the district GT coordinator first, since screening for students outside a district public school may run through the district office."},
 outwas:{p:"Ask the district GT coordinator whether your child's identification counts while your child is not enrolled in a district public school.",
   s:"Ask a parent or guardian to ask the district GT coordinator whether your identification counts while you are not enrolled in a district public school."},
 transfer:{p:"Gather records from the previous school, such as identification letters and test results, before you meet.",s:"Ask a parent or guardian to gather records from your last school, such as identification letters and test results."},
 appeal:{p:"If you disagree with a decision, see the appeals details above, then use the letter template below.",s:"If you disagree with a decision, ask a parent or guardian to read the appeals details above and use the letter template below."},
 appealnow:{p:"Start your appeal as soon as you can. \"Appealing a decision\" above says how.",s:"Ask a parent or guardian to start the appeal as soon as they can. \"Appealing a decision\" above says how."},
 appealgapnow:{p:"Write to the school right away to ask how to appeal and by when. The letter template below does that.",s:"Ask a parent or guardian to write to the school right away to ask how to appeal and by when. The letter template below does that."},
 appealgap:{p:"If you disagree with a decision, ask in writing how to appeal. The letter template below does that.",s:"If you disagree with a decision, ask a parent or guardian to ask in writing how to appeal. The letter template below does that."},
 ownrecords:{p:"Find your child's identification letter and test results, or ask the school system for copies.",s:"Ask a parent or guardian to find your identification letter and test results, or to ask the school system for copies."},
 language:{p:"If English is not your first language, ask for an interpreter or translated documents for any meeting or letter.",s:"If English is not your first language, ask for an interpreter or translated documents for any meeting or letter."},
 final:{p:"If the school can't help, contact the district GT coordinator listed below.",s:"If the school can't help, ask a parent or guardian to contact the district GT coordinator listed below."}
};
const STRENGTH_LABEL={math:"Math",ela:"Reading and writing",science:"Science and engineering",arts:"Visual or performing arts",leadership:"Leadership or creative thinking"};
const STRENGTH_RE={math:/math|algebra|geometry|calculus|project m\d|core subjects|ingenuity project/i,
  ela:/\bela\b|\benglish\b(?! (?:learner|accuplacer))|language arts|reading|literature|literary|literacy|writing|william and mary|novel|great books|core subjects/i,
  science:/science|\bstem\b|engineering|robotics|\bmesa\b|lego league|project lead the way|core subjects|ingenuity project/i,
  arts:/(?<!language )\barts\b|\bart\b|music|\bband\b|choir|jazz|drama|theat|performing/i,
  leadership:/leader|debate|creative|destination imagination/i};
const TWOE_ITEM=/^twice/i,TWOE_RE=/twice|2e\b|GT\/LD|\bIEP\b|\b504\b|special education|learning disab/i;

/* Advanced courses listed without their subjects: they can hold math, reading, and science, so the row says to ask which ones. */
const ADV_ITEM=/honors(?! society)|merit courses|advanced (placement|cours|academics classes)|\bAP\b|\bIB\b|baccalaureate/i, ADV_AREAS=["math","ela","science"];
/* Entries that are about being screened or referred, not a service: they go under "Getting identified", and a child who is already identified doesn't need them. */
const SCREEN_ITEM=/\bscreen|nominat|^formal identification|\breferral\b|^how identification|^reassess|^grade 7 review|^gt identification/i;
/* Entries that say how a child qualifies. A subject named only in their small print is a test score, not a service in that subject. */
const RULE_ITEM=/acceleration|placement|admission|early college|\breview\b/i;

const $=id=>document.getElementById(id);
/* ---------- the one place HTML is written ----------
   Every write of markup goes through setHTML (or el, which calls it). setHTML parses the markup in an inert
   template and keeps only the tags, attributes, and link types this page really uses, so a builder that forgets
   esc() still cannot add a script, image, form, style, or non https/mailto/tel link. build.py and the tests fail
   if any other code assigns innerHTML. Use H`...` to build markup: it escapes every value unless the value is
   itself H output or raw(). Anything the sanitizer removes is reported through warn(). */
class Safe{constructor(s){this.s=String(s)}toString(){return this.s}}
function raw(s){return new Safe(s)}
function H(strs,...vals){let o=strs[0];vals.forEach((v,i)=>{o+=(v instanceof Safe?v.s:Array.isArray(v)?v.map(x=>x instanceof Safe?x.s:esc(x)).join(""):esc(v))+strs[i+1];});return new Safe(o);}
const ALLOWED_HTML={A:["href","rel","target","referrerpolicy","title"],B:["class"],DD:[],DIV:["class"],DL:["class"],DT:[],H4:[],LI:[],P:["class"],SPAN:["class"]};
const ALLOWED_PROTOCOLS=["https:","mailto:","tel:"];
function setHTML(node,html){
  /*SINK-START*/
  const t=document.createElement("template"); t.innerHTML=String(html==null?"":html);
  /*SINK-END*/
  const bad=[];
  [...t.content.querySelectorAll("*")].forEach(n=>{
    const allow=ALLOWED_HTML[n.tagName];
    if(!allow){bad.push("<"+n.tagName.toLowerCase()+">");n.replaceWith(document.createTextNode(n.textContent));return;}
    [...n.attributes].forEach(at=>{if(!allow.includes(at.name)){bad.push(n.tagName.toLowerCase()+" "+at.name);n.removeAttribute(at.name);}});
    if(n.tagName==="A"&&n.hasAttribute("href")){
      const h=n.getAttribute("href").trim(); let ok=false; try{ok=ALLOWED_PROTOCOLS.includes(new URL(h,"https://x.invalid/").protocol)&&/^(https:|mailto:|tel:)/i.test(h);}catch(e){}
      if(!ok){bad.push("link "+h.slice(0,30));n.removeAttribute("href");}
      if(n.getAttribute("target")==="_blank"){n.setAttribute("rel","noopener noreferrer");n.setAttribute("referrerpolicy","no-referrer");n.setAttribute("aria-describedby","desc-newtab");}
    }
  });
  if(bad.length) warn("blocked markup: "+bad.slice(0,5).join(", "));
  node.replaceChildren(t.content);
  return node;
}
function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)setHTML(e,html);return e}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))}
function tr(s){
  if(isLocal()){
    /* a student sees the student wording of a sentence when the language has it, and the family wording when it does not */
    if(APP.aud==="student"&&own(STU,s)){const d=dictOf(APP.lang),t=STU[s];if(d&&own(d,t))return d[t];}
    return trIn(APP.lang,s);
  }if(APP.aud==="student"&&own(STU,s))return STU[s];return s;}
function trf(s,vars){let o=tr(s);if(typeof o!=="string")o=String(o==null?"":o);Object.keys(vars||{}).forEach(k=>{o=o.split("{"+k+"}").join(String(vars[k]==null?"":vars[k]));});return onePeriod(o);}
function onePeriod(s){return s.replace(/(^|[^.])\.\.(?=[\s)]|$)/g,"$1.");}   /* a value may end in its own period, as in "1 p.m." or the Russian "2026 г." */

/* ---------- contact linking: one pass over the raw text ---------- */
const EMAIL_RE="[A-Za-z0-9._%+&'-]+@[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)*\\.[A-Za-z]{2,}";
const PHONE_RE="(?<![\\w@.+-])(?:\\+\\d{1,3}(?:[\\s.-]{0,2}\\d{1,4}){2,5}|(?:1[\\s.-]{1,2})?(?:\\(\\d{3}\\)\\s?|\\d{3}[\\s.-]{0,2})?\\d{3}[\\s.-]{0,2}\\d{4})(?!\\w|-\\w)";
const EXT_RE="(?:[\\s,;]*(?:ext\\.?|extension|x)\\s*:?\\s*(?<ext>\\d{1,6})(?!\\w))?";
const CONTACT_RE=new RegExp("(?<email>"+EMAIL_RE+")|(?<phone>"+PHONE_RE+")"+EXT_RE,"gi");
const NON_VOICE_LABEL=/\b(fax|case|grant|award|policy|id)\b/i;
function telHref(phone,ext){
  const digits=phone.replace(/\D/g,"");
  let n;
  if(phone.trim().startsWith("+")) n="+"+digits;
  else if(digits.length===10) n="+1"+digits;
  else if(digits.length===11&&digits[0]==="1") n="+"+digits;
  else n=digits;
  return "tel:"+n+(ext?","+ext:"");
}
function linkifyContact(label,value){
  if(typeof value!=="string") return "";
  const text=value.replace(/[\s\u00a0]+/g," ").trim();
  if(!text) return "";
  const phonesOK=!NON_VOICE_LABEL.test(String(label==null?"":label));
  let out="",last=0,m;
  CONTACT_RE.lastIndex=0;
  while((m=CONTACT_RE.exec(text))!==null){
    if(m[0]===""){CONTACT_RE.lastIndex++;continue;}
    out+=esc(text.slice(last,m.index));
    const g=m.groups;
    if(g.email){
      out+='<a href="mailto:'+esc(g.email)+'">'+esc(m[0])+'</a>';
    }else if(phonesOK){
      const note=g.ext?' title="Dials the main line, then the extension after a short pause"':'';
      out+='<a href="'+esc(telHref(g.phone,g.ext))+'"'+note+'>'+esc(m[0])+'</a>';
    }else{
      out+=esc(m[0]);
    }
    last=m.index+m[0].length;
  }
  return out+esc(text.slice(last));
}
function contactPlain(v){
  if(Array.isArray(v)) return v.map(contactPlain).filter(Boolean).join("; ");
  if(v&&typeof v==="object") return [v.name,v.role,v.phone,v.email].filter(Boolean).join(", ");
  return typeof v==="string"?v.replace(/\s+/g," ").trim():"";
}
/* One person or office, the same everywhere on the page: the name, what they do, then each phone number and email on its own line. */
function personHTML(p,under){
  const list=v=>(Array.isArray(v)?v:[v]).filter(Boolean),parts=[];
  if(p.name) parts.push('<span class="line name"><b>'+esc(p.name)+'</b></span>');
  (under||[]).filter(Boolean).forEach(t=>parts.push('<span class="role">'+esc(t)+'</span>'));
  list(p.phone).forEach(x=>parts.push('<span class="line">'+linkifyContact("Phone",x)+'</span>'));
  list(p.email).forEach(x=>parts.push('<span class="line">'+linkifyContact("Email",x)+'</span>'));
  return parts.length?'<span class="person">'+parts.join("")+'</span>':"";
}
function contactHTML(label,v,labelEn){   /* labelEn: the English label, when label is translated */
  if(Array.isArray(v)) return v.map(x=>contactHTML(label,x,labelEn)).join("");
  if(v&&typeof v==="object"){
    return personHTML(v,v.role&&String(v.role).trim().toLowerCase()!==String(label==null?"":label).trim().toLowerCase()?[v.role]:[]);
  }
  if(isAddress(v)) return addressHTML(v);
  if(typeof v==="string"){const nr=nameRoleHTML(v);if(nr) return nr;}   /* "Name, Job title": name in bold, title under it, like every structured contact */
  return linkifyContact(labelEn||label,v);
}
function isAddress(v){return typeof v==="string"&&/\bMD \d{5}\b/.test(v)&&!v.includes("@");}
function addressHTML(v){return '<span class="ltr">'+esc(v)+"</span>";}   /* an English address keeps its order inside right to left text */
const ONE_NAME="(?:[A-Z][A-Za-z.'’-]*)(?:\\s+(?:(?:de|la|van|von|der|del|di|le|st\\.?)|[A-Z][A-Za-z.'’-]*)){1,4}";
const PERSON_NAME=new RegExp("^"+ONE_NAME+"(?:\\s+and\\s+"+ONE_NAME+")?$");   /* one person, or two joined by "and" */
function nameRoleHTML(v){   /* a plain "Name, Job title" string, shown the same way as a structured contact */
  if(typeof v!=="string"||v.includes("@")||/\d[\d\s().-]{5,}\d/.test(v)) return "";   /* not an address or a phone number (a digit inside a job title such as "K-8" is fine) */
  const m=/^([^,]{3,60}),\s+(.+)$/.exec(v.trim());
  if(!m||m[1].trim().split(/\s+/).length>10||!PERSON_NAME.test(m[1].trim())) return "";   /* only something that reads as a person's name, so ordinary sentences with a comma stay plain */
  return personHTML({name:m[1].trim()},[m[2]]);
}
function coordName(d){
  const c=d.contact[0]; if(!c) return "";
  const v=c[1];
  if(v&&typeof v==="object"&&!Array.isArray(v)) return v.name||"";
  return contactPlain(v).split(",")[0];
}

const LV={E:"Elementary",M:"Middle",H:"High",R:"PreK only",X:"Grades 6 to 12",Y:"Grades 8 to 12",W:"Kindergarten to 12",K:"PreK to 8",O:"Other",F:"Grades 4 to 8",G:"Grades 5 to 8",P:"PreK to 6",Q:"Kindergarten to 8",S:"Grades 3 to 8",T:"Grades 1 to 8",U:"Grades 1 to 12",V:"PreK to 12"};
const SM={d:null,l:null,n:-1,q:null,r:null};   /* the last school match: one render asks the same question several times */
const COLL=new Intl.Collator();   /* one shared collator: same ordering as localeCompare, without rebuilding it on every comparison */
function normSchool(n){return String(n).toLowerCase().replace(/&/g,"and").replace(/\b(school|the)\b/g,"").replace(/[^a-z0-9]/g,"");}
function mergeSchools(key,d){
  if(!own(SCHOOLS,key)) return; const src=SCHOOLS[key];
  const list=Array.isArray(d.schools)?d.schools:[]; const idx={};
  list.forEach(x=>{if(x&&typeof x.name==="string")idx[normSchool(x.name)]=x;});
  (Array.isArray(src.l)?src.l:[]).forEach(row=>{if(!Array.isArray(row)||typeof row[0]!=="string"){warn(key+": bad school list row");return;}const [n,c,gr,st,ct,zp,apart]=row;const k=normSchool(n);let o=idx[k];if(!o){o={name:n};list.push(o);idx[k]=o;}if(!o.level)o.level=LV[c];Object.assign(o,{gr:gr||"",st:st||"",ct:ct||"",zp:zp||"",apart:!!apart});});
  list.sort((a,b)=>COLL.compare(String(a.name),String(b.name)));
  SM.d=null; d.schools=list; d.schoolsSrc=src.s; d.reportCard=src.r; d.schoolsIncomplete=!!src.inc;
}

/* ---------- data validation: bad entries are repaired and reported, never fatal ---------- */
const DATA_WARNINGS=[];
function warn(m){DATA_WARNINGS.push(m);try{console.warn("GT data: "+m)}catch(e){}}
function isStr(x){return typeof x==="string"&&x.trim()!=="";}
function isMonthDay(x){
  if(typeof x!=="string"||!/^\d{2}-\d{2}$/.test(x)) return false;
  const [m,dd]=x.split("-").map(Number), t=new Date(2000,m-1,dd);   /* 2000 is a leap year, so 02-29 is allowed */
  return t.getMonth()===m-1&&t.getDate()===dd;
}
/* validateData() checks the data in three steps: the sources, then each school system's required fields, then its optional parts. A bad optional part is dropped with a warning; a school system that cannot be read at all is left out. */
function validateSources(){
  Object.keys(SOURCES).forEach(id=>{const c=SOURCES[id];if(!(c&&isStr(c.name)&&safeUrl(c.url)&&/^\d{4}-\d{2}-\d{2}$/.test(String(c.date))&&!isNaN(Date.parse(c.date)))){warn("source "+id+": needs a name, an https url, and a date as YYYY-MM-DD");delete SOURCES[id];}});
}
function validateCore(key,d){   /* returns false when the entry had to be dropped */
  if(!d||typeof d!=="object"){warn(key+": entry is not an object");delete D[key];return false;}
  /* screening is stored as a list of sentences (one translation each). The page reads it as one text, and keeps the list in screeningS for the language lookup. */
  if(Array.isArray(d.screening)&&d.screening.length&&d.screening.every(isStr)){d.screeningS=d.screening.slice();d.screening=d.screeningS.join(" ");}
  if(typeof d.name!=="string"||!d.name.trim()){warn(key+": missing name");d.name=key;}
  if(typeof d.short!=="string"||!d.short.trim()){warn(key+": missing short name");d.short=d.name;}
  ["screening","fulltime"].forEach(f=>{if(!isStr(d[f])){warn(key+": missing "+f);d[f]=NOTLISTED;}});
  if(!own(LEVEL,d.level)){warn(key+": unknown level "+d.level);d.level="limited";}
  if(!Array.isArray(d.contact)){warn(key+": contact is not a list");d.contact=[];}
  d.contact=d.contact.filter(c=>{const ok=Array.isArray(c)&&c.length>=2&&typeof c[0]==="string";if(!ok)warn(key+": bad contact row");return ok;});
  if(!d.grades||typeof d.grades!=="object"){warn(key+": missing grades");d.grades={};}
  Object.keys(d.grades).forEach(b=>{
    if(!BANDS.includes(b)||!Array.isArray(d.grades[b])){warn(key+": bad grade band "+b);delete d.grades[b];return;}
    d.grades[b]=d.grades[b].filter(it=>{const ok=Array.isArray(it)&&(it[0]==="yes"||it[0]==="ask")&&typeof it[1]==="string"&&it[1];if(!ok)warn(key+": bad service row in "+b);return ok;}).map(it=>[it[0],it[1],typeof it[2]==="string"?it[2]:""]);
  });
  ["url","essa","docUrl"].forEach(f=>{if(d[f]!=null&&!safeUrl(d[f])){warn(key+": "+f+" must be a valid https:// link");delete d[f];}});
  if(d.essaPage!=null&&!(Number.isInteger(d.essaPage)&&d.essaPage>0)){warn(key+": essaPage must be a whole number");delete d.essaPage;}
  if(!Array.isArray(d.dates)) d.dates=[];
  d.dates=d.dates.filter(x=>{const ok=x&&typeof x.label==="string"&&(x.start||x.end)&&(!x.start||!isNaN(Date.parse(x.start)))&&(!x.end||!isNaN(Date.parse(x.end)));if(!ok)warn(key+": bad date entry");return ok;});
  if(d.fullTimeStatus!=null&&!["yes","selective","no"].includes(d.fullTimeStatus)){warn(key+": fullTimeStatus must be yes, selective, or no");d.fullTimeStatus="no";}
  if(!d.fullTimeStatus) d.fullTimeStatus="no";
  return true;
}
/* "3-5" or "2,6" as a set of grades; "*" (or nothing) is every grade, returned as null. 0 is PreK and kindergarten, k only kindergarten, p only PreK */
function fitGrades(t){
  if(t==null||t==="*") return null;
  const set=new Set();
  String(t).split(",").forEach(x=>{const m=/^(\d+|k|p)(?:-(\d+))?$/.exec(x.trim());if(m){const lo=m[1]==="p"?-1:m[1]==="k"?0:+m[1];for(let i=lo;i<=(m[2]?+m[2]:lo);i++)set.add(i);if(m[1]==="0")set.add(-1);}});
  return set;
}
/* FIT (data.js) says which grades and families each entry is for. The rules are attached to the record here, so every view reads the same ones. */
function applyFit(key,d){
  const f=own(FIT,key)?FIT[key]:{},say=y=>y?{g:fitGrades(y.g),t:y.t||"",from:y.from||0}:null,rule=r=>({g:fitGrades(r.g),who:r.who||"",at:fitGrades(r.at),k:r.k||"",say:say(r.say)});
  d.fit={items:{},dates:[],screening:[],scr:f.scr?[...fitGrades(f.scr)]:d.scr?d.scr.g.slice():[],said:f.said?fitGrades(f.said):new Set(),route:f.route?fitGrades(f.route):new Set(),transfer:(f.transfer||[]).map(fitGrades),ft:fitGrades(f.ft),mag:fitGrades(f.mag||f.ft),how:say(f.how),out:{home:fitGrades((f.out||{}).home),private:fitGrades((f.out||{}).private)},contacts:{},twoe:f.twoe||"",lines:null,quote:f.quote||{},gone:f.gone||{},ctr:f.ctr||[],ctrIn:f.ctrIn||"",way:(f.way||[]).map(w=>({g:fitGrades(w.g),i:w.i||[],t:w.t||""})),first:f.first?{g:fitGrades(f.first.g),k:f.first.k}:null};
  (f.way||[]).forEach(w=>{if(!(w.t||w.i&&w.i.every(i=>(d.screeningS||[])[i]))) warn(key+": FIT way names no screening sentence");});
  if(f.first&&!d.contact.some(c=>c[0]===f.first.k)) warn(key+": FIT names no contact "+f.first.k);
  if(f.lines){d.fit.lines={};Object.keys(f.lines).forEach(x=>{const y=f.lines[x],o=typeof y==="string"?{g:y}:y;d.fit.lines[x]={g:fitGrades(o.g),until:o.until||"",then:o.then||"",past:o.past||""};});}
  {const all=new Set(),walk=x=>{if(typeof x==="string")splitSentences(x).forEach(y=>all.add(y));else if(x&&typeof x==="object")Object.values(x).forEach(walk);};walk([d.transfer,d.fulltime,d.ftd,d.twoe,d.el3e,d.appeal,d.grades,d.screeningS,d.nonpublic,d.homeschool,d.transferS,Object.values(f.lines||{}).map(y=>[y.then,y.past])]);const has=x=>all.has(x);
    [f.lines,f.quote].forEach(m=>Object.keys(m||{}).forEach(x=>{if(!has(x)) warn(key+": FIT names no sentence "+x);}));
    Object.keys(f.gone||{}).forEach(k=>{if(!d.contact.some(c=>c[0]===k)) warn(key+": FIT names no contact "+k);});}
  Object.keys(f.items||{}).forEach(k=>{const i=k.indexOf("|"),b=k.slice(0,i),t=k.slice(i+1);
    if(!(d.grades[b]||[]).some(x=>x[1]===t)){warn(key+": FIT names no service "+k);return;}d.fit.items[k]=rule(f.items[k]);});
  d.fit.dates=d.dates.map(x=>{const k=Object.keys(f.dates||{}).find(k=>x.label.startsWith(k));return k?rule(f.dates[k]):null;});
  Object.keys(f.dates||{}).forEach(k=>{if(!d.dates.some(x=>x.label.startsWith(k)))warn(key+": FIT names no date "+k);});
  Object.keys(f.contacts||{}).forEach(k=>{if(d.contact.some(c=>c[0]===k))d.fit.contacts[k]=fitGrades(f.contacts[k]);else warn(key+": FIT names no contact "+k);});
  const n=(d.screeningS||[]).length,l=f.screening||[];
  if(l.length!==n) warn(key+": FIT has "+l.length+" screening entries for "+n+" sentences");
  d.fit.screening=(d.screeningS||[]).map((x,i)=>{const m=/^(.*?)([iepI]?)$/.exec(l[i]||"*");return {g:fitGrades(m[1]),id:/i/i.test(m[2]),only:m[2]==="I",priv:m[2]==="p",pub:m[2]==="e",kind:(f.kind||"")[i]||"o"};});
  if(n&&(f.kind||"").length!==n) warn(key+": FIT kind does not match the screening text");
  if((d.transferS||[]).length!==d.fit.transfer.length) warn(key+": FIT transfer does not match the transfer text");
}
function validateExtras(key,d){
  if(Array.isArray(d.transfer)&&d.transfer.every(isStr)){d.transferS=d.transfer.slice();d.transfer=d.transferS.join(" ");}
  if(d.ftd!=null){
    if(typeof d.ftd!=="object"||Array.isArray(d.ftd)){warn(key+": ftd must be an object");delete d.ftd;}
    else ["who","where","how","transport"].forEach(f=>{if(d.ftd[f]!=null&&typeof d.ftd[f]!=="string"){warn(key+": ftd."+f+" must be text");delete d.ftd[f];}});
  }
  if(d.appeal!=null){
    const a=d.appeal;
    if(typeof a!=="object"||Array.isArray(a)){warn(key+": appeal must be an object");delete d.appeal;}
    else{
      if(a.days!=null&&!(Number.isInteger(a.days)&&a.days>0&&a.days<=3650)){warn(key+": appeal.days must be a whole number of days, 1 to 3650");delete a.days;}
      if(a.recurring!=null&&!(Array.isArray(a.recurring)&&a.recurring.every(isMonthDay))){warn(key+": appeal.recurring must be real MM-DD dates");delete a.recurring;}
      ["to","how","form","from","unit","include","next"].forEach(f=>{if(a[f]!=null&&typeof a[f]!=="string"){warn(key+": appeal."+f+" must be text");delete a[f];}});
      if(a.days&&!a.unit) a.unit="days";
      if(a.only!=null&&a.only!=="acceleration"){warn(key+": appeal.only can only be acceleration");delete a.only;}
      if(a.grades!=null&&!(Array.isArray(a.grades)&&a.grades.length&&a.grades.every(n=>Number.isInteger(n)&&n>=0&&n<=12))){warn(key+": appeal.grades must be grades 0 to 12");delete a.grades;}
    }
  }
  if(d.scr!=null){
    const s=d.scr;
    if(!(s&&typeof s==="object"&&Array.isArray(s.g)&&s.g.every(n=>Number.isInteger(n)&&n>=0&&n<=12)&&isStr(s.t))){warn(key+": scr needs g (grades 0 to 12) and t");delete d.scr;}
  }
  if(d.contactSource!=null&&!own(SOURCES,d.contactSource)){warn(key+": contactSource names an unknown source");delete d.contactSource;}
  mergeSchools(key,d);
  if(d.schools!=null){
    if(!Array.isArray(d.schools)){warn(key+": schools must be a list");delete d.schools;}
    else d.schools=d.schools.filter(x=>{const ok=x&&isStr(x.name);if(!ok)warn(key+": bad school entry");if(ok&&x.url!=null&&!safeUrl(x.url)){warn(key+": school url must start with https://");delete x.url;}return ok;});
  }
  if(d.identified!=null){
    const i=d.identified;
    if(typeof i!=="object"||typeof i.pct!=="number"||!(i.pct>=0&&i.pct<=100)){warn(key+": identified needs a pct between 0 and 100");delete d.identified;}
    else if((i.doc!=null||i.url!=null)&&!(isStr(i.doc)&&safeUrl(i.url))){warn(key+": identified.doc and identified.url go together, and url must be a valid https:// link");delete i.doc;delete i.url;}
  }
  ["twoe","el3e"].forEach(f=>{
    if(d[f]==null) return;
    const t=d[f];
    if(!(t&&typeof t==="object"&&!Array.isArray(t)&&isStr(t.note))){warn(key+": "+f+" needs a note");delete d[f];}
    else{
      if(t.url!=null&&!safeUrl(t.url)){warn(key+": "+f+".url must be a valid https:// link");delete t.url;}
      if(t.contact!=null&&!(isStr(t.contact)||(typeof t.contact==="object"&&(Array.isArray(t.contact)||isStr(t.contact.name))))){warn(key+": "+f+".contact must be text or a contact with a name");delete t.contact;}
    }
  });
  ["srcDocs","nonpublic","homeschool","transfer","essaNote","essaYear"].forEach(f=>{if(d[f]!=null&&typeof d[f]!=="string"){warn(key+": "+f+" must be text");delete d[f];}});
  if(d.verified!=null&&!(d.verified&&isStr(d.verified.by)&&isStr(d.verified.date))){warn(key+": verified needs by and date");delete d.verified;}
  if(d.msde!=null){   /* school year, superintendent and page from the MSDE school systems page */
    const m=d.msde,ymdOk=v=>/^\d{4}-\d{2}-\d{2}$/.test(v||"")&&!isNaN(Date.parse(v));
    if(!(m&&typeof m==="object"&&!Array.isArray(m)&&safeUrl(m.page)&&ymdOk(m.first)&&ymdOk(m.last))){warn(key+": msde needs page, first and last");delete d.msde;}
    else{if(m.supt!=null&&!(m.supt&&typeof m.supt==="object"&&isStr(m.supt.name))){warn(key+": msde.supt needs a name");delete m.supt;}
      ["addr","checked"].forEach(f=>{if(m[f]!=null&&typeof m[f]!=="string"){warn(key+": msde."+f+" must be text");delete m[f];}});}
  }
  if(!d.checked) d.checked=DATA_CHECKED;
}
function validateData(){
  validateSources();
  Object.keys(D).forEach(key=>{try{
    const d=D[key];
    if(validateCore(key,d)){validateExtras(key,d);applyFit(key,d);}
  }catch(e){warn(key+": could not be read ("+(e&&e.message)+"), so it was left out");delete D[key];}});
}
validateData();

/* ---------- district details in the chosen language ----------
   D_EN keeps the English records. For another language, every translatable string in a record is looked up in that
   language's dictionary (the English text is the key) and left in English when there is no entry. Names, links, emails,
   phone numbers and dates in the data are never looked up. Letters and the printed summary always read D_EN. */
const LOC_SKIP=new Set(["fullTimeStatus","page","first","last","addr","screening","url","docUrl","essa","email","phone","name","short","level","start","end","g","unit","es","id","only","fit","contactSource","kind","gr","st","ct","zp"]);
const EMAIL_ONE=/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const EMAIL_ANY=/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const MONTHS_EN=["January","February","March","April","May","June","July","August","September","October","November","December"];
const MONTH_YEAR=new RegExp("\\b("+MONTHS_EN.join("|")+") (\\d{4})\\b","g");
function monthYearText(m,y){if(APP.lang==="en")return m+" "+y;try{if(!Intl.DateTimeFormat.supportedLocalesOf(langInfo(APP.lang)[3]).length)return tr(m+" "+y);return new Date(Date.UTC(+y,MONTHS_EN.indexOf(m),1)).toLocaleDateString(langInfo(APP.lang)[3],{year:"numeric",month:"long",timeZone:"UTC"});}catch(e){return m+" "+y;}}
function locNote(s,look){
  const whole=look(s); if(whole!=null) return whole;
  return s.split(/(?<=[.!?])(\s+)(?=[A-Z])/).map(part=>{
    if(/^\s+$/.test(part)) return part;
    const em=[],md=[];
    const n=part.replace(EMAIL_ANY,m=>{em.push(m);return "{email}";}).replace(MONTH_YEAR,(m,mo,y)=>{md.push([mo,y]);return "{date}";});
    let out=look(n);
    if(out==null){const m=n.match(/^([^:]{2,70}): ([\s\S]+)$/);if(m){const lab=look(m[1]);if(lab!=null)out=lab+": "+m[2];}}
    if(out==null) out=n;
    return out.replace(/\{email\}/g,()=>em.shift()||"").replace(/\{date\}/g,()=>{const d=md.shift();return d?monthYearText(d[0],d[1]):"";});
  }).join("");
}
function locVal(v,key,look){
  if(typeof v==="string"){
    if(v==="yes"||v==="ask"||LOC_SKIP.has(key)||!/[A-Za-z]{2}/.test(v)||/^(?:https?:|mailto:|tel:)/.test(v)||EMAIL_ONE.test(v)||/^[\d\s().+\-]+(?:\s*(?:ext|x)\.?\s*\d+)?$/i.test(v)) return v;
    if(key==="note") return locNote(v,look);
    const my=v.match(new RegExp("^("+MONTHS_EN.join("|")+") (\\d{4})$"));
    if(my) return monthYearText(my[1],my[2]);
    const r=look(v); return r==null?v:r;
  }
  if(Array.isArray(v)) return v.map(x=>locVal(x,key,look));
  if(key==="fit") return v;   /* the rules hold grades, not wording */
  if(v&&typeof v==="object"){const o={};for(const k in v)o[k]=locVal(v[k],k,look);return o;}
  return v;
}
function locDistrict(d,look,sep){
  const o=locVal(d,"",look); o.en=d; o.sep=sep==null?" ":sep;
  if(o&&Array.isArray(o.screeningS)) o.screening=o.screeningS.join(sep==null?" ":sep);   /* the sentences were translated one by one; Chinese runs them together without spaces */
  if(o&&Array.isArray(o.transferS)) o.transfer=o.transferS.join(o.sep);
  return o;
}
/* Code that has to read the wording of a record (grades, subjects, labels) reads the English one. The translation is only for showing. */
function enOf(d){return d.en||d;}
function inEnglish(f){const l=APP.lang;APP.lang="en";try{return f();}finally{APP.lang=l;}}
let D_EN=null;const D_LOC={};
function applyDistrictLanguage(l){
  if(!D_EN){D_EN={};Object.keys(D).forEach(k=>{D_EN[k]=D[k];});}
  if(l==="en"){Object.keys(D_EN).forEach(k=>{D[k]=D_EN[k];});return;}
  const dct=dictOf(l);const look=s=>dct&&own(dct,s)?dct[s]:undefined;
  if(!D_LOC[l]){D_LOC[l]={};Object.keys(D_EN).forEach(k=>{D_LOC[l][k]=locDistrict(D_EN[k],look,l==="zh"?"":" ");});}
  Object.keys(D_EN).forEach(k=>{D[k]=D_LOC[l][k];});
}
const scrText=d=>d.scr?d.scr.t:"";

/* ---------- helpers ---------- */
function offers(d,g){const own=d.grades[g];return (own&&own.length)?{items:own,generic:false}:{items:GEN[g],generic:true};}
/* What a rule says about this child. here: already identified by this school system and enrolled in it.
   "no" = not for this child, "id" = only once the child is identified, "yes" = for this child. */
function fitsWho(r,gn,here){
  if(!r||!r.who||(r.at&&!r.at.has(gn))) return "yes";
  return r.who==="id"?(here?"yes":"id"):here?"no":"yes";   /* seek and not: for a child who is not identified */
}
/* The listed entries that fit this child, each with its rule applied: not one for grades already passed or not reached, and nothing about getting
   identified when the child already is. next: a grade below the band, to see what the next school level offers to someone who can apply now. */
const LATE_ENTRY="The placement process this school system describes starts in grade {g}. Ask the GT coordinator whether a student in a later grade can still be placed, and how.";
function sayText(y,local){return [y.t&&(local?tr(y.t):y.t),y.from&&(local?trf(LATE_ENTRY,{g:y.from}):LATE_ENTRY.replace("{g}",y.from))].filter(Boolean).join(" ");}
function offersFor(d,g,gn,here,next){
  const o=offers(d,g),en=offers(enOf(d),g).items;
  if(o.generic) return {items:o.items,en,who:o.items.map(()=>"yes"),seek:o.items.map(()=>false),generic:true};
  const rules=enOf(d).fit.items,lo=BAND_GRADES[g][0],ix=[],who=[],seek=[];
  o.items.forEach((x,i)=>{
    const r=own(rules,g+"|"+en[i][1])?rules[g+"|"+en[i][1]]:null,gs=r&&r.g?r.g:gradesIn(en[i][1]),sk=r&&r.who==="seek"||SCREEN_ITEM.test(en[i][1]);
    if(r&&r.g?!(r.g.has(gn)||next&&[...r.g].some(n=>n>=lo)):gs.size&&Math.max(...gs)<gn) return;
    const w=sk&&here?"no":fitsWho(r,gn,here);
    if(w!=="no"){ix.push(i);who.push(w);seek.push(sk);}
  });
  const say=(x,i,local)=>{const r=rules[g+"|"+en[i][1]],y=r&&r.say;return y&&y.g.has(gn)?[x[0],x[1],sayText(y,local)]:x;};   /* the details tell how to get in at a grade this child has passed */
  return {items:ix.map(i=>say(o.items[i],i,true)),en:ix.map(i=>say(en[i],i,false)),who,seek,generic:false};
}
const hereOf=st=>st.s==="yes";   /* identified by this school system */
const keptOf=st=>st.s==="yes"&&st.out;   /* identified by this school system, and now in a private school or homeschooled */
/* LINES in FIT: sentences that are for some grades only (g), or only until a day (until). A text that holds one is shown without it, or with "then" in
   its place. The record is read through forGrade everywhere it is shown, so results, saved plans, and letters agree. */
const VIEW=new WeakMap();
function lineText(en,loc,gn,L,sep){
  if(typeof en!=="string"||!en) return loc;
  const s=splitSentences(en),now=new Date();let same=true;const out=[];
  s.forEach(x=>{const r=own(L,x)?L[x]:null,mine=!r||!r.g||r.g.has(gn);
    if(!r||mine&&!(r.until&&now>new Date(r.until))){out.push(x);return;}
    const y=mine&&r.past||r.then;same=false;if(y) out.push(y);});
  return same?loc:out.map(x=>loc===en?x:trNote(x)).join(sep);
}
const movedOf=st=>st.was&&!keptOf(st);   /* identified by another school or school system */
/* first in FIT: the coordinator to start with at some grades, when the state lists one for each level. moved in an appeal: its rule for a child identified elsewhere. */
function forGrade(d,gn,moved){
  const en=enOf(d),L=en.fit&&en.fit.lines,F=en.fit&&en.fit.first,lead=!!F&&F.g.has(gn),mv=!!moved&&!!en.appeal&&!!en.appeal.moved;if(!L&&!lead&&!mv) return d;
  const day=new Date().toDateString(),k=gn+"|"+(mv?1:0)+day,c=VIEW.get(d);if(c&&c.k===k) return c.v;
  const cut=o=>{
    const sep=o===en?" ":o.sep==null?" ":o.sep,t=(e,l)=>lineText(e,l,gn,L,sep),v=Object.assign({},o),part=(f,ks)=>{if(o[f]){v[f]=Object.assign({},o[f]);ks.forEach(x=>{if(en[f][x]!=null)v[f][x]=t(en[f][x],o[f][x]);});}};
    ["fulltime","nonpublic","homeschool"].forEach(f=>{if(en[f]) v[f]=t(en[f],o[f]);});
    part("ftd",["who","where","how","transport"]);part("twoe",["note"]);part("el3e",["note"]);part("appeal",["how","include","next"]);
    v.grades={};Object.keys(o.grades).forEach(b=>{v.grades[b]=(o.grades[b]||[]).map((x,i)=>{const y=t(en.grades[b][i][2],x[2]);return y===x[2]?x:[x[0],x[1],y];});});
    if(en.screeningS) v.screeningS=(o.screeningS||en.screeningS).map((x,i)=>t(en.screeningS[i],x));
    if(mv) v.appeal=o.appeal.moved;
    if(lead){const i=en.contact.findIndex(c=>c[0]===F.k),c=o.contact.slice();c[0]=[o.contact[0][0],o.contact[i][1]];c[i]=[o.contact[i][0],o.contact[0][1]];v.contact=c;}
    return v;};
  const e=cut(en),v=o=>o===en?e:Object.assign(cut(o),{en:e});
  const out=v(d);VIEW.set(d,{k,v:out});return out;
}
function transferFor(d,gn){
  const f=enOf(d).fit.transfer;
  return d.transferS&&f.length===d.transferS.length?d.transferS.filter((x,i)=>!f[i]||f[i].has(gn)).join(d.sep||" "):d.transfer||"";
}
/* The appeal steps that hold for this child. null: none are published for a GT decision at this grade, and appealGapText says what is known. */
function appealOf(d,gn){const e=enOf(d).appeal;return !e||e.only||(e.grades&&!e.grades.includes(gn))?null:d.appeal;}
function appealGapText(d,gn){
  const en=enOf(d),e=en.appeal,acc=!e&&(en.screeningS||[]).some((x,i)=>/acceler/i.test(x)&&/\bappeal/i.test(x)&&(g=>!g||g.has(gn))((en.fit.screening[i]||{}).g));   /* acc: the only appeal it describes is in what it says about acceleration */
  if(acc||e&&e.only) return tr("The appeal steps this school system publishes are for acceleration decisions only. Ask the school or the GT coordinator for the appeals process in writing.");
  if(e&&e.grades) return trf("The appeal steps this school system publishes are for grades {a} to {b} only. Ask the school or the GT coordinator for the appeals process in writing.",{a:e.grades[0],b:e.grades[e.grades.length-1]});
  return tr(NO_APPEAL);
}
/* The contacts that fit the grade: advanced course coordinators from grade 7, and others by their rule. */
function contactsFor(d,gn){
  const en=enOf(d),f=en.fit.contacts;
  return d.contact.filter((c,i)=>{const k=en.contact[i][0];
    if(own(en.fit.gone,k)&&new Date()>new Date(en.fit.gone[k])) return false;   /* an office that has moved */
    if(own(f,k)) return !f[k]||f[k].has(gn);
    if(/^AP coordinators$/i.test(k)) return gn>=7;
    if(/^IB coordinators$/i.test(k)) return gn>=7||/PYP/.test(JSON.stringify(en.contact[i][1]));
    return true;});
}
/* The center, magnet, or full time text, when it is for this grade. */
function fullTimeText(d,gn){
  const g=enOf(d).fit.ft;
  if(!g||g.has(gn)) return d.fulltime||tr("No full-time GT program is listed for this grade.");
  return d.fullTimeStatus==="no"?tr("No full-time GT program is listed for this grade."):tr("The GT center or magnet program this school system describes is for earlier grades.");
}
function splitSentences(t){return String(t).split(/(?<=[.!?])(?<!\b(?:[A-Z]|Jr|Dr|St)\.)\s+(?=[A-Z(])/).filter(Boolean);}   /* not after an initial or a title, as in "Emma K. Doub" or "King Jr. Middle" */
function gradesIn(sentence){
  let s=sentence.replace(/\b(to|through)\s+grade\s+(\d+)/gi,"to $2");
  const set=new Set();
  const upTo12=n=>{for(let i=n;i<=12;i++)set.add(i);};
  const pk=s.match(/pre-?k\s+to\s+(\d+)/i);
  if(pk){for(let i=-1;i<=+pk[1];i++)set.add(i);}
  else{if(/pre-?k/i.test(s))set.add(-1);if(/(?<!pre-?)kindergart/i.test(s))set.add(0);}
  s=s.replace(/\bafter\s+grade\s+(\d+)/gi,(m,n)=>{upTo12(+n+1);return "";});
  s=s.replace(/\b(?:begins?|starting|starts?|from)\s+(?:in\s+)?(?:late\s+)?grade\s+(\d+)(?!\s*(?:to|through)\b)/gi,(m,n)=>{upTo12(+n);return "";});
  const re=/\bgrades?\s+((?:(?:\d{1,2}|K)\b(?:\s*(?:,?\s*(?:and|or)|,|to|through)\s*)?)+)/gi;
  let m;
  while((m=re.exec(s))){
    const toks=m[1].match(/\d{1,2}|K|\bto\b|\bthrough\b/gi)||[];
    let prev=null,range=false;
    toks.forEach(t=>{
      if(/^(to|through)$/i.test(t)){range=true;return;}
      const n=/^k$/i.test(t)?0:+t;
      if(range&&prev!=null){for(let i=Math.min(prev,n);i<=Math.max(prev,n);i++)set.add(i);}else set.add(n);
      prev=n;range=false;
    });
  }
  return set;
}
/* What a screening sentence is about (kind in FIT), in the order a family reads them: which grades and when, how, how to ask, results, after identification,
   the rest, moving in, acceleration. "p" is about a decision already made: it is shown with the appeal steps, not here. */
const SCREEN_ORDER="wharkomx";
const CONTINUES=/^(Also|This|These|Those|They|It|Its|Their|Such|Both|Schools must also)\b/;
/* The screening sentences of a record for one child, sorted by the grades in FIT: rel = for this grade, oth = for later grades. A sentence for grades
   the child has passed is left out, and so is one about appeals (appealExtra has those). here keeps only what still matters after identification. A translated record is sorted by its English sentences. */
function screenFor(d,gn,st){
  const en=enOf(d),e=en.screeningS||[],t=d.screeningS||e,sep=d.sep||" ",here=!!st&&hereOf(st),rel=[],oth=[],relList=[];let ahead="";
  e.forEach((x,i)=>{
    const r=en.fit.screening[i]||{g:null};
    if(!x) return;   /* nothing in it is for this grade */
    if(r.kind==="p"||r.priv&&!(st&&st.k==="private")||r.pub&&st&&st.out||here&&!r.id||r.only&&!here) return;
    if(r.g&&!r.g.has(gn)){const up=[...r.g].filter(n=>n>gn).sort((a,b)=>a-b);if(!here&&up[0]<=Math.max(gn,0)+4){const w=up.length<4&&[...gradesIn(x)].some(n=>n<=gn)?up.map(n=>gradeLabel(gradeKey(n))).join(LIST_COMMA[APP.lang]||", ")+": ":"";oth.push((w===ahead?"":w)+t[i]);if(w)ahead=w;}return;}   /* the sentence also names a grade this child has passed: say first which one is still ahead */
    if(rel.length&&CONTINUES.test(x))rel[rel.length-1].t+=sep+t[i];else rel.push({t:t[i],k:SCREEN_ORDER.indexOf(r.kind),own:!!r.g&&!r.id&&!r.g.has(0)});
  });
  rel.sort((a,b)=>a.k-b.k||b.own-a.own).forEach(o=>relList.push(o.t));   /* by subject, and within one what is about this grade in particular first */
  return {rel:relList.join(sep),oth:oth.join(sep),relList};
}
/* What the record adds about a decision already made, beyond the appeal steps themselves. */
function appealExtra(d,gn){
  const en=enOf(d),e=en.screeningS||[],t=d.screeningS||e;
  return t.filter((x,i)=>{const r=en.fit.screening[i];return !!x&&!!r&&r.kind==="p"&&(!r.g||r.g.has(gn));});
}
/* The screening line for one grade: which grades are still to be screened, how a child can be considered now, or that the regular screening has
   passed. ask is true when no way to be considered at this grade was found. */
function screenLine(d,gn){
  const f=enOf(d).fit;
  if(f.said.has(gn)) return null;   /* the sentences under it already say how screening works at this grade */
  if(!d.scr) return null;
  const left=f.scr.filter(n=>n>=gn||n<0&&gn===0).sort((a,b)=>a-b);
  if(!left.length) return {label:"",text:tr(f.route.has(gn)?"Regular GT screening happens in earlier grades, but your child can still be considered at this grade.":"This school system's regular GT screening happens in earlier grades."),passed:true,ask:!f.route.has(gn)};
  const run=left.length>2&&left[left.length-1]-left[0]===left.length-1;
  return {label:left.length===f.scr.length?"Grades screened:":"GT screening in this grade or later:",text:left.length===f.scr.length?scrText(d):run?trf("Grades {a} to {b}",{a:left[0],b:left[left.length-1]}):left.map(n=>gradeLabel(gradeKey(n))).join(LIST_COMMA[APP.lang]||", "),passed:false,ask:false};
}
const late=(d,st)=>(l=>!!l&&l.passed)(screenLine(d,st.gn));   /* the regular screening is over for this child's grade */
const ASK_LATE="Ask the school or the GT coordinator whether a student in this grade can still be considered, and how.";
function screenLineHTML(d,gn){
  const l=screenLine(d,gn); if(!l) return "";
  return '<p class="scr-grades">'+(l.label?"<b>"+esc(tr(l.label))+"</b> ":"")+esc(l.text+(l.ask?(APP.lang==="zh"?"":" ")+tr(ASK_LATE):""))+"</p>";
}
/* Sentences that only continue the one before them stay attached to it, so each bullet is one whole point. */
function bulletSentences(list){
  const out=[];
  list.forEach(x=>{if(out.length&&CONTINUES.test(x))out[out.length-1]+=" "+x;else out.push(x);});
  return out;
}
function screenBullets(list){
  const all=bulletSentences(list);
  if(all.length===1) return el("p","one",linkifyContact("",all[0]));   /* one point is a sentence, not a list */
  const ul=el("ul","sl");all.forEach(x=>ul.append(el("li","",linkifyContact("",x))));
  return ul;
}
const OUT_SVC="These services are for the school system's own students. Ask the GT coordinator which ones, if any, are open to a child who does not attend its schools.";
const OUT_WHO="Where this page names a principal, teacher, or counselor, it means one in the public schools, so ask the GT coordinator instead.";
const OUT_DATE1="Ask the GT coordinator whether this date applies to your child.";
const OUT_DATES="These dates are for the school system's own students. Ask the GT coordinator which ones apply to your child.";
const KEPT_DATES="This school system's dates are for its own students. Ask the GT coordinator which ones apply to your child.";
const OUT_NODATE="No dates are listed for a child who does not attend this school system's schools. Ask the GT coordinator.";
const KEPT_ASK="This public school system identified your child. Ask the GT coordinator whether that still counts while your child is not enrolled in its schools, and what happens if your child enrolls.";
function appealsGap(d){const e=enOf(d).appeal;return !e||!!e.only;}   /* no appeal steps for a GT decision: none was found on the pages reviewed */
/* Browsers have no Haitian Creole dates and would print an English one, so its months are kept here. */
const HT_MONTHS=["janvye","fevriye","mas","avril","me","jen","jiyè","out","septanm","oktòb","novanm","desanm"];
/* A day that comes every year, without a year. Taking the year out of a full date leaves words behind in some languages. */
function fmtMonthDay(dt){return APP.lang==="ht"?fmtDate(dt).replace(/ \d+$/,""):dt.toLocaleDateString(langInfo(APP.lang)[3],{month:"long",day:"numeric"});}
const LIST_SEMI={ar:"؛ ",prs:"؛ ",ps:"؛ ",ur:"؛ ",am:"፤ ",my:"၊ ",ja:"、",zh:"、","zh-Hant":"、"};   /* between names that hold an "and" of their own */
const LIST_COMMA={ar:"، ",prs:"، ",ps:"، ",ur:"، ",am:"፣ ",my:"၊ ",ja:"、",zh:"、","zh-Hant":"、"};
function fmtDate(dt){if(APP.lang==="ht")return (dt.getDate()===1?"1ye":dt.getDate())+" "+HT_MONTHS[dt.getMonth()]+" "+dt.getFullYear();return dt.toLocaleDateString(langInfo(APP.lang)[3],{year:"numeric",month:"long",day:"numeric"});}
function dateEntry(x,now){
  const s=x.start?new Date(x.start):null,e=x.end?new Date(x.end):null;
  const sT=x.startText||x.start,eT=x.endText||x.end,to=e&&!x.noEnd;   /* noEnd: the label says when it is due, because no exact day is published */
  if(x.news||x.due&&!to) return [now>e?"Closed":"Upcoming",onePeriod(x.label+".")];   /* news: something the school system sends home */
  if(x.due) return now>e?["Closed",trf("{label}: the deadline was {when}.",{label:x.label,when:eT})]:["Upcoming",trf("{label}: due {end}.",{label:x.label,end:eT})];   /* due: a reply or an appeal, not a window that opens */
  if(e&&now>e) return ["Closed",trf("{label}: closed {when}. Check the district page for the next cycle.",{label:x.label,when:eT})];
  if(s&&now<s) return ["Upcoming",trf("{label}: opens {start}{end}.",{label:x.label,start:sT,end:to&&eT!==sT?trf(" and closes {end}",{end:eT}):""})];
  return ["Open now",trf("{label}: open now{end}.",{label:x.label,end:to?trf(", closes {end}",{end:eT}):""})];
}
/* more on a date: t says what it is or what to do, u is where to apply. */
const moreName=x=>x.due?"Read this on the district website":"How to apply";   /* applications are over when only a reply is due */
const moreText=x=>x.more&&x.more.t||"",moreLink=x=>x.more&&safeUrl(x.more.u)?extLink(safeUrl(x.more.u),esc(tr(moreName(x)))):"";
const moreHTML=x=>[esc(moreText(x)),moreLink(x)].filter(Boolean).map(t=>"<p>"+t+"</p>").join("");
const morePlain=x=>[moreText(x),x.more&&safeUrl(x.more.u)?tr(moreName(x))+": "+safeUrl(x.more.u):""].filter(Boolean).map(t=>" "+t).join("");
/* This year's date for a grade the child reaches next year: when it is, not that it is open. */
const AHEAD_NOTE="These dates are for this school year. Look for new ones when your child reaches that grade.";
const PAST_DATES="The dates here are from the school year that has ended. Ask the school for the new ones.";
function aheadText(x,past){
  if(past||x.news||x.due) return dateEntry(x,new Date())[1];
  const s=x.start&&(x.startText||x.start),e=x.end&&!x.noEnd&&(x.endText||x.end),l=x.label;
  return s&&e&&s!==e?trf("{label}: this year, {start} to {end}.",{label:l,start:s,end:e}):e&&!s?trf("{label}: this year, until {end}.",{label:l,end:e}):s?trf("{label}: this year, {start}.",{label:l,start:s}):onePeriod(l+".");
}
/* Dates about moving up a grade or a subject, or starting school early: a family looking for GT may take one for the GT deadline. */
const ACCEL_DATE=/accelerat|entrance/i,EARLY_DATE=/entrance/i,NOMINATE_DATE=/nominat|referral/i;
const dateLabelEn=(d,x)=>((enOf(d).dates||[])[d.dates.indexOf(x)]||x).label;
/* The dates a family can act on now or soon, nearest first. A child identified elsewhere also gets the ones for identified children. */
function liveDates(d,st,now){
  const t0=v=>new Date(v).getTime();
  const l=d.dates.filter(x=>{const f=dateFor(d,x,st);return f.to==="mine"||f.idOnly&&!f.ahead&&movedOf(st);}).map(x=>({x,e:dateEntry(x,now),en:dateLabelEn(d,x)})).filter(o=>o.e[0]!=="Closed");
  return l.sort((a,b)=>(b.e[0]==="Open now")-(a.e[0]==="Open now")||(a.e[0]==="Open now"?(a.x.end?t0(a.x.end):1e15)-(b.x.end?t0(b.x.end):1e15):t0(a.x.start||a.x.end)-t0(b.x.start||b.x.end)));
}
/* The date within 45 days that belongs in the steps: a nomination, an application, or a test. */
const TEST_DATE=en=>SEEK_DATE.test(en)&&!NOMINATE_DATE.test(en);   /* a test the school gives, not something to apply for */
const outDate=(d,st,now)=>liveDates(d,st,now).find(o=>!ACCEL_DATE.test(o.en)&&!SEEK_DATE.test(o.en))||null;   /* a date an outside family may still be able to use */
function dateStep(d,st,now){
  const by=o=>new Date(o.e[0]==="Open now"?o.x.end||8.64e15:o.x.start||o.x.end);
  return liveDates(d,st,now).filter(o=>!o.x.news&&!ACCEL_DATE.test(o.en)&&!(st.out&&SEEK_DATE.test(o.en))&&daysBetween(startOfDay(now),startOfDay(by(o)))<=45).sort((a,b)=>(b.e[0]==="Open now")-(a.e[0]==="Open now")||by(a)-by(b))[0]||null;   /* what is due now comes before what starts soon */
}
/* The grades a date is for, read from its English label. An empty set means the label names none, so the date is for everyone. */
function dateGrades(label){
  const s=String(label).replace(/\bkindergarten to grade (\d+)/gi,"grades K to $1").replace(/\b(\d+)(?:st|nd|rd|th) grade\b/gi,"grade $1").replace(/\bearly entrance to first grade\b/gi,"kindergarten");
  const set=gradesIn(s.replace(/grades K to/gi,"grades 0 to"));
  if(!set.size&&/^elementary\b/i.test(s)) [-1,0,1,2,3,4,5].forEach(n=>set.add(n));
  return set;
}
/* Dates about being screened, tested, or nominated: not for a child who is already identified. */
const SEEK_DATE=/screen|nominat|cogat|nnat|olsat|characteristics scale/i;
/* Where a date goes for this child: "mine", "other" (the next grade, or only after identification; idOnly says which), or "no" (left out). */
function dateFor(d,x,st){
  const e=enOf(d),i=d.dates.indexOf(x),en=(e.dates||[])[i]||x,r=(e.fit.dates||[])[i],here=hereOf(st),g=r&&r.g?r.g:dateGrades(en.label);
  if(x.news&&(new Date()>new Date(x.end)||!g.has(st.gn))) return {to:"no"};   /* sent home already, or to another grade */
  if(r&&r.k&&r.k!==st.k) return {to:"no"};   /* k: the kind of school whose families can use it */
  if(here&&(r&&r.who==="seek"||!(r&&r.who)&&SEEK_DATE.test(en.label))) return {to:"no"};
  const w=fitsWho(r,st.gn,here);
  if(w==="no") return {to:"no"};
  if(g.size&&!g.has(st.gn)) return g.has(st.gn+1)?{to:"other",ahead:true,idOnly:!!(r&&r.who==="id"&&!here)}:{to:"no"};   /* next grade's dates are worth knowing; a passed grade's, or one years away, are left out */
  return w==="id"?{to:"other",idOnly:true}:{to:"mine"};
}
const dateFits=(d,x,st)=>dateFor(d,x,st).to==="mine";
/* Every date the results show for this child this year. idOnly: only for a child who is identified. The calendar and the saved plan use the same list. */
const datesShown=(d,st)=>d.dates.map(x=>({x,f:dateFor(d,x,st)})).filter(o=>o.f.to==="mine"||o.f.to==="other"&&!o.f.ahead);
const datesAhead=(d,st)=>d.dates.map(x=>({x,f:dateFor(d,x,st)})).filter(o=>o.f.to==="other"&&o.f.ahead);
const ifId=f=>f.idOnly?tr("If identified")+": ":"";
const yearOver=(d,now)=>!!d.msde&&now>new Date(d.msde.last+"T23:59:59");   /* the school year these dates are for has ended */
function daysBetween(a,b){return Math.round((b-a)/86400000);}
function startOfDay(d){return new Date(d.getFullYear(),d.getMonth(),d.getDate());}
function leftText(dt,now){
  const n=daysBetween(startOfDay(now),startOfDay(dt));
  if(n===1) return tr("That is tomorrow.");
  if(n===-1) return tr("That was yesterday. Ask right away whether the district will still accept an appeal.");
  if(n>0) return trf("{n} days left.",{n});
  if(n===0) return tr("That is today.");
  return trf("That was {n} days ago. Ask right away whether the district will still accept an appeal.",{n:-n});
}
/* A counted day on a weekend or a holiday every office keeps: the school system may be closed, so the appeal has to go before it. */
const OFF_DAY=dt=>!(dt.getDay()%6)||["1-1","7-4","11-11","12-25"].includes((dt.getMonth()+1)+"-"+dt.getDate());
const dayLeft=(dt,now)=>leftText(dt,now)+(OFF_DAY(dt)&&startOfDay(dt)>startOfDay(now)?" "+tr("That day is a weekend or a holiday, so send your appeal before then."):"");
const ODD_DATE="Check the year in the date you entered, because that day has not come yet.";
const oddDate=(v,now)=>/^\d{4}-\d{2}-\d{2}$/.test(v||"")&&!isNaN(Date.parse(v))&&new Date(v+"T00:00:00")>startOfDay(now);
const withOdd=(t,odd)=>odd?t+(/[。！？]$/.test(t)?"":" ")+tr(ODD_DATE):t;
function appealDeadline(a,dateStr,now,noForm){   /* noForm: the date question is hidden, so the text does not send the family to it */
  const today=startOfDay(now),odd=oddDate(dateStr,now);
  if(a.recurring&&a.recurring.length){
    const y=today.getFullYear(),all=[];
    [y,y+1].forEach(yy=>a.recurring.forEach(md=>{const [m,dd]=md.split("-").map(Number);all.push(new Date(yy,m-1,dd));}));
    all.sort((p,q)=>p-q);
    const next=all.find(x=>x>=today)||all[all.length-1];
    const n=daysBetween(today,next);
    const list=a.recurring.map(md=>{const [m,dd]=md.split("-").map(Number);return fmtMonthDay(new Date(2000,m-1,dd));}).join(LIST_COMMA[APP.lang]||", ");
    return {date:next,text:withOdd(trf("Next filing date: {date} ({left}). Dates each year: {list}.",{date:fmtDate(next),left:n===0?tr("today"):trf("in {n} days",{n}),list}),odd)};
  }
  if(a.days){
    if(odd) return {date:null,text:withOdd(trf("{n} {unit} from {from}.",{n:a.days,unit:tr(a.unit||"days"),from:a.from||tr("the decision")}),true)};
    const valid=/^\d{4}-\d{2}-\d{2}$/.test(dateStr||"")&&!isNaN(Date.parse(dateStr));
    if(valid){
      const dt=new Date(dateStr+"T00:00:00");
      if(/^(school|business|working) days$/.test(a.unit||"")){   /* weekdays only: the earliest day it can be, since days off do not count and we do not have the calendar */
        for(let n=a.days;n>0;){dt.setDate(dt.getDate()+1);if(dt.getDay()%6)n--;}
        return {date:dt,open:true,text:trf("{n} {unit} from {from}. Counting only weekdays, that is {date}. Holidays and other days off do not count, so the real deadline may be later. Confirm the date with the school system. {left}",{date:fmtDate(dt),n:a.days,unit:tr(a.unit),from:a.from||tr("the decision"),left:leftText(dt,now)})};
      }
      dt.setDate(dt.getDate()+a.days);
      if(a.meet) return {date:dt,open:true,text:trf("{n} {unit} from {from}. If the date you entered is the day of that meeting, that is {date}. {left}",{date:fmtDate(dt),n:a.days,unit:tr(a.unit||"days"),from:a.from,left:dayLeft(dt,now)})};
      return {date:dt,text:trf("{date} ({n} {unit} from {from}). {left}",{date:fmtDate(dt),n:a.days,unit:tr(a.unit||"days"),from:a.from||tr("the decision"),left:dayLeft(dt,now)})};
    }
    return {date:null,text:trf(noForm?"{n} {unit} from {from}.":"{n} {unit} from {from}. Enter the date in the form to see the deadline.",{n:a.days,unit:tr(a.unit||"days"),from:a.from||tr("the decision")})};
  }
  return {date:null,text:withOdd(tr(dateStr?"No deadline is published, so send your appeal as soon as you can, and ask for the deadline in writing.":"No deadline is published. Ask for it in writing."),odd)};
}
/* What a listed service's tag says, the same in the results, the side by side table, and the copies. en: its English details, which say when applications have closed. */
const CLOSED_ITEM=/\bapplications (?:for [\w ]+ )?(?:have )?closed\b|\bthe deadline was\b/i;
function itemTag(t,who,en,generic){
  return generic?["ask","General question"]:who==="id"?["info","If identified"]:CLOSED_ITEM.test(en||"")?["info","Applications closed"]:t==="yes"?["yes","Offered"]:["ask","Ask about"];
}
/* Something to ask the school, because nothing was found on it: always the amber "Ask about", with the subject as its title. */
function askRow(title,bodyHtml){return svcRow("ask",tr("Ask about"),"<b>"+esc(tr(title))+"</b>"+bodyHtml);}
/* Long details in short paragraphs, with phone numbers and emails linked. A paragraph ends after a whole sentence, in any language. */
const SENTENCE_END=/(?<=[.!?\u061F\u06D4])(?<!(?<![\p{L}\p{N}])(?:\p{Lu}|Jr|Dr|St|Mt|No)\.)\s+(?=[^\s\p{Ll}\p{N}])|(?<=\p{L}{3}[.!?])\s+(?=\p{N})|(?<=[\u3002\uFF01\uFF1F])|(?<=[\u0964\u1362\u104B])\s*/u;
function parasOf(text){
  const s=String(text==null?"":text).trim(),max=/^(zh|zh-Hant|ja|ko)$/.test(APP.lang)?120:230;
  if(s.length<=max*1.3) return s?[s]:[];
  const out=[];let cur="";
  s.split(SENTENCE_END).filter(x=>x&&x.trim()).forEach(x=>{const gap=/[\u3002\uFF01\uFF1F]$/.test(cur)?"":" ";if(cur&&(cur+gap+x).length>max){out.push(cur);cur=x.trim();}else cur=cur?cur+gap+x.trim():x.trim();});
  if(cur) out.push(cur);
  if(out.length>1&&out[out.length-1].length<max/5) {const l=out.pop();out[out.length-1]+=(/[\u3002\uFF01\uFF1F]$/.test(out[out.length-1])?"":" ")+l;}
  return out;
}
const parasHTML=t=>parasOf(t).map(x=>"<p>"+linkifyContact("",x)+"</p>").join("");
/* The day that matters, in bold: each of these date texts is marked where it stands in the message. */
function whenHTML(msg,dates){
  let h=linkifyContact("",msg);
  [...new Set((dates||[]).filter(Boolean))].forEach(t=>{const q=esc(t),i=h.lastIndexOf(q);if(i>=0&&!/<b class="when">[^<]*$/.test(h.slice(0,i))) h=h.slice(0,i)+'<b class="when">'+q+"</b>"+h.slice(i+q.length);});
  return h;
}
function dateHTML(x,now,pre){
  const e=dateEntry(x,now),s=x.startText||x.start,to=x.end?x.endText||x.end:"";   /* a date in the label itself is marked there */
  return '<p'+(e[0]==="Closed"?"":' class="due"')+'>'+whenHTML((pre||"")+e[1],e[0]==="Closed"?[]:e[0]==="Upcoming"?[s,to]:[to])+"</p>";
}
const deadlineHTML=dl=>whenHTML(dl.text,dl.date?[fmtDate(dl.date)]:[]);
function svcRow(tagClass,tagText,bodyHtml){const r=el("div","svc");r.append(el("span","tag "+tagClass,esc(tagText)));r.append(el("div","",bodyHtml));return r;}
function kv(pairs){return '<dl class="kv">'+pairs.filter(p=>p[1]).map(p=>'<dt>'+esc(tr(p[0]))+'</dt><dd>'+(p[2]||linkifyContact("",p[1]))+'</dd>').join("")+'</dl>';}
/* ---------- the kind of school: public (charter schools included), private, or homeschool ----------
   A private school or homeschool child is "not enrolled" in the school system, so the results put how to be screened first. */
function kindOf(){return (document.querySelector('input[name="kind"]:checked')||{}).value||"public";}
const PRIV_KEY=s=>String(s||"").normalize("NFD").toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]/g,"");
const PRIV_IDX={};PRIVATE.schools.forEach((x,i)=>{PRIV_IDX[PRIV_KEY(x[0])]=i;});
function privPick(){const k=PRIV_KEY($("priv").value);return kindOf()==="private"&&k&&own(PRIV_IDX,k)?PRIV_IDX[k]:-1;}
function privArea(i){const s=PRIVATE.schools[i],k=s?s[7]||ZIP_TO_KEY[s[1]]:"";return own(D,k)?k:"";}   /* the school system the private school stands in */
/* A new private school also picks the school system it stands in. "done" is true when the family has left the box: part of a name is then
   enough when only one school fits. Returns true when the choice changed. */
function privChanged(done){
  const none=$("priv-none");let i=privPick();const q=PRIV_KEY($("priv").value);
  if(i>=0) none.checked=false;   /* a school on the list was chosen, so "isn't listed" no longer holds */
  if(i<0&&!none.checked&&done&&q.length>=4){const m=PRIVATE.schools.filter(x=>PRIV_KEY(x[0]).includes(q));if(m.length===1){$("priv").value=m[0][0];i=privPick();}}
  APP.privMiss=i<0&&!none.checked&&!!q&&(done||q.length>=4&&!PRIVATE.schools.some(x=>PRIV_KEY(x[0]).includes(q)));
  const changed=i!==(APP.priv==null?-1:APP.priv);
  APP.priv=i;
  if(changed) syncGradeLimit();
  if(changed&&i>=0&&privArea(i)){$("district").value=privArea(i);districtChanged(false);}
  const nm=none.checked?$("priv").value.trim():"",renamed=nm!==(APP.privNm||"");APP.privNm=nm;   /* a name typed for a school that isn't listed goes into the letters */
  return changed||renamed;
}
/* "My school isn't listed" was marked or unmarked. A school already chosen from the list is cleared; a name we could not match is kept for the letters. */
function privNoneChanged(){if($("priv-none").checked&&privPick()>=0)$("priv").value="";privChanged(!$("priv-none").checked);}
function privAnswered(){return privPick()>=0||$("priv-none").checked;}
function kindChanged(){if(COMBO.priv)COMBO.priv.close();$("school").value="";$("priv").value="";$("priv-none").checked=false;APP.priv=-1;APP.privMiss=false;syncGradeLimit();refreshSchools();}
/* Shows the questions that go with the kind of school, numbers them, and returns the numbers of the ones that need an answer. */
function syncKind(){
  const k=kindOf(),i=privPick(),dk=$("district").value;
  $("fs-priv").hidden=k!=="private";$("fs-school").hidden=k!=="public";
  let n=0;const num={};
  $("f").querySelectorAll("fieldset").forEach(f=>{if(f.hidden)return;n++;f.querySelector(".n").textContent=n;["priv","district","grade","s-yes"].forEach(id=>{if(f.querySelector("#"+id))num[id]=n;});});
  $("priv-note").textContent=APP.privMiss?tr("No private school on our list matches that name. Check the spelling, or mark the box below."):"";
  $("s-yes-t").textContent=tr(k==="public"?"Yes, by this school system":"Yes, by this public school system");
  $("s-other-t").textContent=tr(k==="public"?"Yes, by a different school system or state":"Yes, by another school, school system, or state");
  $("appeal-fold").hidden=$("s-yes").checked;
  askAgain();
  const sn=$("sys-note");sn.hidden=k==="public";
  sn.textContent=k==="public"?"":i>=0&&dk&&dk===privArea(i)?trf("{s} is in the {d} area, so we chose that school system. If you live in another one, choose it here.",{s:PRIVATE.schools[i][0],d:D[dk].short}):tr("Choose the school system where you live.");
  return k==="private"?{a:num.priv,b:num.district,c:num.grade,d:num["s-yes"]}:{a:num.district,b:num.grade,c:num["s-yes"]};
}
/* "Yes, by this school system" is about one school system. When the family changes the system, the question is asked again. */
function askAgain(){
  const k=$("district").value;
  if(k&&APP.sys&&k!==APP.sys&&$("s-yes").checked){$("s-yes").checked=false;APP.again=true;}
  if(k) APP.sys=k;
  if(document.querySelector('input[name="status"]:checked')) APP.again=false;
  const n=$("status-note");n.textContent=APP.again?tr("You changed the school system, so please answer this again."):"";n.hidden=!APP.again;
}
/* The last grade of the chosen school, or null when no school from the lists is chosen. */
function lastGrade(k){
  let l=null;
  if(k==="private"){const i=privPick();if(i>=0)l=gradesOf({gr:PRIVATE.schools[i][2]});}
  else if(k==="public"&&own(D,$("district").value)){const h=schoolMatch(D[$("district").value],{school:$("school").value.trim()}).hit;if(h)l=gradesOf(h);}
  return l&&l.length?gradeNum(l[l.length-1]):null;
}
/* "Moves up to a new school level next year" only makes sense in a school's last grade, or in the grades where that is usual when no school is chosen. */
function movesUp(k,gn){
  if(k==="home"||gn<2||gn>8) return false;
  const last=lastGrade(k);
  return last!=null?gn===last:[4,5,6,8].includes(gn);
}
const nextBand=gn=>gn<=3?"35":gn<=7?"68":"912";   /* where a child who moves up after this grade goes */
function kindLabel(st){return st.k==="private"?(st.priv>=0?PRIVATE.schools[st.priv][0]:tr("Private school")):st.k==="home"?tr("Homeschool"):"";}
/* What the school system says about screening a child who is not enrolled, or that we did not find it. */
const OUT_LATE="What this school system publishes for children outside its schools is for earlier grades. Ask the GT coordinator whether your child can still be considered, and how.";
function outsideNote(d,st){
  const home=st.k==="home",t=home?d.homeschool:d.nonpublic,u=safeUrl(home?d.homeschoolUrl:d.nonpublicUrl);
  const o=enOf(d).fit.out[home?"home":"private"];
  if(t&&o&&!o.has(st.gn)) return {found:false,url:u,text:tr(OUT_LATE)};   /* what it publishes is for grades this child has passed */
  return {found:!!t,url:t?u:"",text:t||tr(home?"We did not find how this school system screens homeschooled students for GT. Ask the GT coordinator how your child can be screened and by when.":
    "We did not find how this school system screens private school students for GT. Ask the GT coordinator how your child can be screened and by when.")};
}
function isCharter(st){return st.k==="public"&&own(CHARTERS,st.d)&&(h=>!!h&&CHARTERS[st.d].includes(h.name))(schoolHit(D[st.d],st));}
function state(){
  const raw=(document.querySelector('input[name="status"]:checked')||{}).value||"no";
  const s=raw==="other"?"no":raw;
  const gr=$("grade").value||"4",gn=gradeNum(gr),g=bandOf(gn);
  let c=[...document.querySelectorAll('.checks input:checked')].filter(i=>!i.disabled).map(i=>i.value);
  const k=kindOf(),out=k!=="public",was=raw==="other"||(out&&raw==="yes");   /* was: identified, but not as a student of this school system now */
  if(raw==="other") c.push("transfer");
  if(out) c.push("nonpublic");
  if(s==="yes"||was) c=c.filter(x=>x!=="missed");
  if(raw==="no") c=c.filter(x=>x!=="mismatch");
  if(!movesUp(k,gn)) c=c.filter(x=>x!=="transition");
  let cmp=$("compare").value; if(cmp===$("district").value||!own(D,cmp)) cmp="";
  return {d:$("district").value,cmp,gr,gn,g,s,c,k,out,was,priv:privPick(),privName:k==="private"&&privPick()<0?$("priv").value.trim().slice(0,MAXLEN.school):"",school:out?"":($("school").value||"").trim().slice(0,MAXLEN.school),appealDate:s==="yes"?"":$("appeal-date").value||""};   /* a child identified by this system has no identification decision to appeal: the date question is hidden and a date typed earlier is not used */
}
/* How a family can ask for this child to be considered at this grade, in the school system's own words (way in FIT). "" when it publishes none. */
function wayText(d,gn){const w=enOf(d).fit.way.find(w=>!w.g||w.g.has(gn));return w?(w.t?tr(w.t):w.i.map(i=>(d.screeningS||[])[i]).join(d.sep==null?" ":d.sep)):"";}
function stepText(k){if(!own(STEPS,k))return "";return tr(STEPS[k][studentMode()?"s":"p"]);}
function qList(k){const g=own(Q,k)?Q[k]:{p:[],s:[]};return (studentMode()?g.s:g.p).map(tr);}
function build(st){
  const d=forGrade(D[st.d],st.gn,movedOf(st));
  /* a child who is not enrolled has no services or screening record here yet, so those questions and steps are left out */
  const scr=enOf(d).scr,young=!!(scr&&scr.g&&scr.g.length&&st.gn<=Math.min(...scr.g)),base=qList("base"),noWay=late(d,st)&&!enOf(d).fit.route.has(st.gn),lateQ=noWay||st.gn===12,qs=[];   /* young: the school system may not have screened this grade yet */
  if(st.out&&appealing(st)&&!st.was) ;   /* a decision was made: its questions are added below */
  else if(st.out) qs.push(...(keptOf(st)?qList("outwas").concat(qList("back")):st.was?qList("outwas").concat(qList("transfer").slice(1)):qList("nonpublic").concat(lateQ?qList("late"):qList(st.s==="unsure"?"unsure":"notid").slice(1))));
  else if(st.s==="yes") qs.push(...base.slice(0,-1));
  else if(st.was) qs.push(...qList("transfer"),base[1]);
  else if(appealing(st)) qs.push(...qList("now"));
  else qs.push(...(lateQ?qList(st.s==="unsure"?"unsure":"notid").slice(0,1).concat(qList("late")):qList(young?"young":st.s==="unsure"?"unsure":"notid")),...qList("now"));
  if(appealing(st)) qs.unshift(...(appealOf(d,st.gn)?[]:qList("missed")),...qList("scores"),...qList("answer"));   /* an appeal has a deadline, so its question comes first */
  /* A strength or a subject the page already lists a service for: one question about getting in, not whether it exists. */
  const listed=listedFor(st,d);
  st.c.forEach(k=>{ if(!own(Q,k)||k==="transfer"||k==="nonpublic"||listed.areas.has(k)||k==="bored"&&st.k==="home"||k==="math"&&st.c.includes("subject")||k==="missed"&&appealing(st)) return;
    qs.push(...(k==="twoe"&&d.twoe&&d.twoe.contact?qList(k).slice(0,1):qList(k))); });   /* the page names who coordinates it */
  if(listed.names.length) qs.push(trf("How do students qualify for {list}?",{list:listed.names.join(LIST_SEMI[APP.lang]||"; ")}));
  if(isCharter(st)) qs.push(...qList("charter"));
  qs.push(...base.slice(-1));   /* the ESSA plan is background reading, so it comes last */
  const steps=[];
  /* The order a family works in: what to ask for and gather first, who to bring, the meeting, the letter, the school system's office, the appeal.
     An appeal already under way comes first, because it has a deadline. The ESSA plan is background reading: it is in the sources and under Background. */
  /* With a decision in hand, the steps that ask for screening, results, or the policy are behind the family: only what helps the appeal is left. */
  const ap=appealing(st),gap=!appealOf(d,st.gn);
  if(ap) steps.push(stepText(gap?"appealgapnow":"appealnow"));
  if(st.out&&(!ap||st.was)) steps.push(stepText(st.was?"outwas":"nonpublic"));
  const soon=ap?null:dateStep(d,st,new Date()),nomD=!!soon&&NOMINATE_DATE.test(soon.en);
  if(!st.out&&!st.was&&st.s!=="yes"&&!ap){   /* asking to be considered comes before asking for old results, unless the family doesn't know yet where the child stands */
    const how=nomD?"":wayText(d,st.gn),way=how?[trf(studentMode()?"You and a parent or guardian can ask the school to consider you for GT. {how}":"You can ask the school to consider your child for GT. {how}",{how})]:[],own1=stepText(young?"young":st.s==="unsure"?"unsure":"notid");
    steps.push(...(young||st.s==="unsure"?[own1,...way]:[...way,own1]));
  }
  if(st.was) steps.push(stepText(keptOf(st)?"ownrecords":"transfer"));
  if(st.c.includes("missed")&&!ap) steps.push(stepText("missed"));
  steps.push(stepText("examples"));
  steps.push(stepText("language"));
  if(st.c.includes("twoe")) steps.push(stepText("twoe"));
  if(!st.out) steps.push(stepText("meeting"));
  const ev=letterFor(st)==="evaluation";
  if(!ev&&(!ap||!gap)) steps.push(stepText("letter"));   /* the letter shown for a family that may need a plan has a step of its own */
  if(!st.c.includes("twoe")&&mayNeedPlan(st)) steps.push(stepText(ev?"evaluate":"evaluatealso"));
  if(!st.out) steps.push(stepText("final"));
  if(!ap&&st.s!=="yes") steps.push(stepText(gap?"appealgap":"appeal"));
  const nom=nomD&&!st.was&&soon.e[0]==="Open now";
  if(soon) steps.splice(nom?0:1,0,trf(st.out?"Don't miss this date. {date} Ask the GT coordinator whether it applies to your child.":nom?'Don\'t miss this date. {date} To nominate your child, send the school the letter "{letter}" below.':TEST_DATE(soon.en)?"Don't miss this date. {date} Ask the school whether your child will be tested, and when you will get the results.":soon.x.more?"Don't miss this date. {date} {more}":"Don't miss this date. {date} Ask the school how to take part.",{date:soon.e[1],letter:tr("Ask for GT screening or referral"),more:[moreText(soon.x),soon.x.more&&soon.x.more.u&&!soon.x.due?tr("\"Dates to know\" above has the link to apply."):""].filter(Boolean).join(" ")}));
  return {d,qs:[...new Set(qs)],steps};
}
function sourceLine(d){
  let h=safeUrl(d.url)?tr("Source: ")+extLink(safeUrl(d.url),esc(trf("{d} GT page",{d:d.short}))):esc(tr("No public GT page found."));
  if(safeUrl(d.docUrl)) h+=' · '+extLink(safeUrl(d.docUrl),esc(trf("{d} advanced learning family handbook",{d:d.short})));
  if(d.essa){
    const bits=[d.essaYear?trf("{y} plan",{y:d.essaYear}):tr("check the plan's year when you open it")];
    if(d.essaPage) bits.push(trf("GT section starts at page {p}",{p:d.essaPage}));
    h+=' · '+extLink(safeUrl(d.essa)+(d.essaPage?"#page="+d.essaPage:""),esc(trf("{d} ESSA plan",{d:d.short})))+' ('+esc(bits.join("; "))+')';
  }else{
    h+=' · '+esc(tr("ESSA plan: ")+(d.essaNote||tr("we could not find a public link."))+" "+tr("Ask the district for its GT section."));
  }
  if(d.srcDocs) h+=' · '+esc(trf("Also drawn from {docs}.",{docs:d.srcDocs}));
  const cs=own(SOURCES,d.contactSource)?SOURCES[d.contactSource]:null;
  if(cs){const ymd=String(cs.date).split("-").map(Number);h+=' · '+esc(tr("Coordinator contacts: "))+extLink(cs.url,esc(trf("{name}, checked {date}",{name:tr(cs.name),date:fmtDate(new Date(ymd[0],ymd[1]-1,ymd[2]))})));}
  if(d.msde) h+=' · '+esc(tr("School year and superintendent: "))+extLink(safeUrl(d.msde.page),esc(trf("MSDE school systems page, checked {c}",{c:d.msde.checked||d.checked})));
  h+=' · '+esc(trf("Details checked {c}.",{c:d.checked}));
  if(d.verified) h+=' '+esc(trf("Confirmed by {b} on {dt}.",{b:d.verified.by,dt:d.verified.date}));
  if(d.identified){
    const i=d.identified;
    h+=' '+(i.url?esc(trf("Reported share identified: {pct} percent of {scope}.",{pct:i.pct,scope:i.scope||"students"}))+' '+extLink(safeUrl(i.url),esc(tr(i.doc))):esc(trf("Reported share identified: {pct} percent of {scope} ({year}).",{pct:i.pct,scope:i.scope||"students",year:i.year||"year not stated"})));
    if(i.pct<10) h+=' '+esc(tr("Maryland's rule calls for universal screening to identify at least 10 percent of students in each school system."));
  }
  return h.split(' · ').map(x=>'<span class="src-l">'+x+'</span>').join("");
}
function ftLabel(d){return d.fullTimeStatus==="yes"?tr("GT center or magnet program"):d.fullTimeStatus==="selective"?tr("Selective"):tr("None listed");}
function compareCol(d,g,gn,here){
  /* One entry per row of the side by side grid, so the two systems line up row by row. */
  const {items,en,generic,who}=offersFor(d,g,gn,here);
  const sp=screenFor(d,gn,null);
  const c0=d.contact[0]?(Array.isArray(d.contact[0][1])?d.contact[0][1][0]:d.contact[0][1]):null;
  const first=d.contact[0]?(nameRoleHTML(c0)||contactHTML(d.contact[0][0],d.contact[0][1])):"";
  const svc=generic?"<p>"+esc(tr("Nothing published for this grade band"))+"</p>"
    :items.map(([t,b],i)=>{const g=itemTag(t,who[i],en[i][2],false);return '<div class="ci"><span class="tag '+g[0]+'">'+esc(tr(g[1]))+"</span><b>"+esc(b)+"</b></div>";}).join("");
  const scr=(d.scr?'<p class="scr-grades"><b>'+esc(tr("Grades screened:"))+"</b> "+esc(scrText(d))+"</p>":"")
    +((l=>l&&l.passed?"<p>"+esc(l.text)+"</p>":"")(screenLine(d,gn)))
    +((sp.relList&&sp.relList.length)?'<div class="slot"></div>':"<p>"+esc(tr("No screening details for this grade band were published."))+"</p>");
  return [
    ["Public info",'<span class="pill">'+esc(tr(LEVEL[d.level][1]))+"</span>"],
    ["Services at this grade",svc],
    ["Screening",scr],
    ["Center, magnet, or selective","<p><b>"+esc(ftLabel(d))+"</b></p>"+(d.fulltime?"<p>"+esc(fullTimeText(d,gn))+"</p>":"")],
    ["Appeals process","<p>"+esc((enOf(d).appeal||{}).only?tr("Acceleration decisions only"):appealsGap(d)?tr("Not found on the pages reviewed"):tr("Described"))+"</p>"],
    ["GT contact","<p>"+(first||esc(tr("Not found")))+"</p>"]
  ];
}
function compareHTML(d1,d2,g,gn,here){
  const A=compareCol(d1,g,gn,here),B=compareCol(d2,g,gn,false);   /* identified by the first system says nothing about the second */
  let out='<div class="cmp-h"></div><h4>'+esc(d1.name)+'</h4><h4>'+esc(d2.name)+'</h4>';
  A.forEach((row,i)=>{
    out+='<div class="cmp-k">'+esc(tr(row[0]))+'</div>'
      +'<div class="cmp-c"><span class="who">'+esc(d1.short||d1.name)+'</span>'+row[1]+'</div>'
      +'<div class="cmp-c"><span class="who">'+esc(d2.short||d2.name)+'</span>'+B[i][1]+'</div>';
  });
  const box=document.createElement("div");setHTML(box,out);
  const slots=box.querySelectorAll(".slot");let si=0;
  [d1,d2].forEach(d=>{const sp=screenFor(d,gn,null);if(sp.relList&&sp.relList.length){const sl=slots[si++];if(sl)sl.replaceWith(screenBullets(sp.relList));}});
  return box;
}
/* The strengths a family marked, matched to the services listed: which services come first, the line each one gets, and the strengths no service names.
   General questions and entries about being screened are never a match. */
function strengthFits(st,o){
  const askOne=tr(st.out?"Ask the GT coordinator whether it is open to your child.":"Ask whether your child's school offers it."),askWhich=tr(st.out?"Ask the GT coordinator which ones are open to your child.":"Ask which ones your child's school offers.");
  const areas=st.c.filter(k=>STRENGTH_RE[k]),name=k=>tr(STRENGTH_LABEL[k]).toLocaleLowerCase(langInfo(APP.lang)[0]),found=new Set(),sureOf={},line=o.items.map(()=>"");
  if(areas.length&&!o.generic) o.items.forEach((x,i)=>{
    if(o.seek[i]||/^twice/i.test(o.en[i][1])) return;   /* services for a second need are not about a subject */
    const y=o.en[i],bare=[y[0],y[1].replace(/project lead the way/i,""),y[2]],hit=areas.filter(k=>matchList([y],STRENGTH_RE[k]).length),
      adv=ADV_ITEM.test(y[1])&&!ADV_AREAS.some(k=>matchList([bare],STRENGTH_RE[k]).length)?areas.filter(k=>ADV_AREAS.includes(k)&&!hit.includes(k)):[],sure=x[0]==="yes",
      say=(ks,ok)=>ks.length===1?trf(ok?"Fits your child's strength in {area}.":"Could fit your child's strength in {area}.",{area:name(ks[0])}):trf(ok?"Fits your child's strengths: {list}.":"Could fit your child's strengths: {list}.",{list:ks.map(name).join(LIST_SEMI[APP.lang]||"; ")});
    [...hit,...adv].forEach(k=>found.add(k));
    if(sure) hit.forEach(k=>(sureOf[k]=sureOf[k]||[]).push(i));
    line[i]=[...(hit.length?[say(hit,sure),...(sure?[]:[askOne])]:[]),...(adv.length?[say(adv,false),askWhich]:[])].join(" ").replace(/。 /g,"。");
  });
  const none=areas.filter(k=>!found.has(k));
  return {line,sure:sureOf,order:o.items.map((x,i)=>i).sort((a,b)=>!line[a]-!line[b]||a-b),   /* a service that fits comes first in its own group */
    none:none.length?trf("Nothing is listed for {area} at this grade band. Ask whether the district offers it.",{area:none.map(name).join(LIST_SEMI[APP.lang]||"; ")}):""};
}
function matchList(items,re,en){return items.filter((x,i)=>{const y=en&&en[i]||x;return re.test(y[1])||(!SCREEN_ITEM.test(y[1])&&!RULE_ITEM.test(y[1])&&re.test(y[2]||""));}).map(([t,b])=>b);}   /* en: the same list in English */
function reportCardLink(d){   /* the state's own school results: a link only, no ratings or scores */
  const u=safeUrl(d.reportCard); if(!u) return "";
  return extLink(u,esc(trf("{d} schools on the Maryland School Report Card",{d:d.short})))+" "+esc(tr("(overall school results, not GT services)"));
}
function schoolFacts(x){   /* grades and address, each only when the list has it */
  const g=gradesText(x), ad=schoolAddress(x);
  return g||ad?"<p>"+esc(g)+(g&&ad?"</p><p>":"")+(ad?'<span class="ltr">'+esc(ad)+"</span>":"")+"</p>":"";
}
const FACTS_NOTE="Grades and addresses come from Maryland's list of public schools and the school systems' own lists, checked December 2026. Confirm them with the school.";
const LOCATORS={};   /* each school system's "find your school" tool comes from its data (locator:{url,kind}); no school system is named in this code */
Object.keys(D).forEach(k=>{const l=D[k]&&D[k].locator;if(l===undefined)return;if(l&&typeof l==="object"&&safeUrl(l.url)&&["addr","page","list"].includes(l.kind))LOCATORS[k]=[l.url,l.kind];else{warn(k+": locator needs an https url and kind addr, page, or list");delete D[k].locator;}});
function renderLocator(key){
  const n=$("loc-note"); if(!n) return;
  const L=own(LOCATORS,key)?LOCATORS[key]:null, d=own(D,key)?D[key]:null;
  if(!d){n.textContent="";return;}
  const rc=reportCardLink(d), rcLine=raw(rc?'<span class="loc-why">'+rc+'</span>':"");
  if(!L){setHTML(n,H`${tr("This school system does not post an address lookup that we could find. Call the school system office to ask which school serves your address.")}${rcLine}`);return;}
  const lab={addr:"Find your school by address",page:"Find your school on the school system's site",list:"Find your school by street name"}[L[1]];
  if(!safeUrl(L[0])){n.textContent="";return;}
  setHTML(n,H`<span class="loc-link">${raw(extLink(safeUrl(L[0]),esc(tr(lab))))} <span class="lvl">${domainOf(L[0])}</span><span class="sr-only"> ${tr("(opens the school system's website in a new tab)")}</span></span><span class="loc-why">${tr("A ZIP code cannot identify a school, because zones follow streets.")}</span>${rcLine}`);
}
/* A typed school name matches exactly, or by a part of the name when the text is at least 3 letters and only one school fits.
   "More than one fits" is reported separately so the family is asked to pick, instead of being shown the wrong school's contact. */
function schoolMatch(d,st){
  if(!st.school) return {hit:null,many:false};
  const q=st.school.toLowerCase().trim(), list=d.schools||[];
  if(SM.d===d&&SM.l===list&&SM.n===list.length&&SM.q===q) return SM.r;
  let r;
  const exact=list.find(x=>x.name.toLowerCase()===q);
  if(exact) r={hit:exact,many:false};
  else if(q.length<3) r={hit:null,many:false};
  else{
    const part=list.filter(x=>{const n=x.name.toLowerCase();return n.includes(q)||q.includes(n);});
    r=part.length===1?{hit:part[0],many:false}:{hit:null,many:part.length>1};
  }
  SM.d=d;SM.l=list;SM.n=list.length;SM.q=q;SM.r=r;
  return r;
}
function schoolHit(d,st){return schoolMatch(d,st).hit;}
/* ---- a school's GT contact. The data keeps it as one sentence per fact ("GT teacher: Name, email. Also serves X. From the list, checked May 2026.");
   schoolContact() reads the English note into its parts, so the page can lead with the person and keep the source small. A note that names no one
   (a magnet program site, "no GT teacher is listed") comes back with people empty and its sentences in about. ---- */
const NOTE_SRC=/(?:^|\s)(From (?:the|a) [^.]*?, checked [A-Z][a-z]+ \d{4}\.)/;
const NOTE_PHONE=/\(?\d{3}\)?[ .-]\d{3}[.-]\d{4}(?: ext\. \d+)?/g;
const NOTE_LABEL=/^(?:(.*?[.])\s+)??([A-Z][A-Za-z ]{2,60}): (.+)$/;
const NOTE_EMAIL=/[A-Za-z0-9._%+'’-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
function trNote(t){return isLocal()?locNote(t,s=>{const x=trIn(APP.lang,s);return x===s?null:x;}):t;}
function notePeople(body){   /* "A & B, a@x & b@x", "A (grades 4-6), 410-555-0100": the people, each with their own emails */
  const emails=body.match(NOTE_EMAIL)||[],phones=body.match(NOTE_PHONE)||[],out=[];
  const at=body.search(/[A-Za-z0-9._%+'’-]+@|\(?\d{3}\)?[ .-]\d{3}[.-]\d{4}/),span=at<0?"":body.slice(at);
  let who=(at<0?body:body.slice(0,at)).replace(/[\s,.(]+$/,"").trim();
  who=who.replace(/^([A-Z][a-z]+), ([A-Z][a-z]+)$/,"$2 $1")   /* "Last, First" */
    .replace(/ \(([A-Z][\w'’-]+ [A-Z][\w'’-]+) & ([A-Z][\w'’-]+ [A-Z][\w'’-]+)\)$/," & $1 & $2");
  const names=who?who.split(/ & (?![^(]*\))/).map(x=>{const p=/^(.+?)\s*\((.+?)\)?$/.exec(x.trim());return p?{name:p[1],part:p[2]}:{name:x.trim()};}):[{name:""}];
  const byAnd=span.split(/ & /),byOr=span.split(/ or /).map(x=>x.split(/ & /));   /* one email each, or "a & b or c & d" when each person has two */
  const sets=names.length===1?[emails]
    :byAnd.length===names.length?byAnd.map(x=>x.match(NOTE_EMAIL)||[])
    :byOr.length>1&&byOr.every(x=>x.length===names.length)?names.map((n,i)=>byOr.map(x=>(x[i].match(NOTE_EMAIL)||[])[0]).filter(Boolean))
    :names.map((n,i)=>i===names.length-1?emails.slice(i):emails.slice(i,i+1));
  names.forEach((n,i)=>{n.email=sets[i];n.phone=i===0?phones:[];if(n.name||n.email.length||n.phone.length)out.push(n);});
  return out;
}
function noteParts(note){
  const o={role:"",people:[],about:[],after:[],src:"",also:false,office:""};   /* about: what the note says of the school. after: what it adds about the contact */
  const later=t=>{if(t)(t.length>160?o.about:o.after).push(t);};
  let s=String(note||"").replace(/\s+/g," ").trim(),rest="",m;
  if((m=NOTE_SRC.exec(s))){o.src=m[1];rest=s.slice(m.index+m[0].length).trim();s=s.slice(0,m.index).trim();}
  s=s.replace(/\s*Also serves (.+)\.$/,()=>{o.also=true;return "";}).replace(/\.? ?\bEmail as listed: /," ");
  m=NOTE_LABEL.exec(s);
  if(!m){if(s)o.about.push(s);later(rest);return o;}
  if(m[1]) o.about.push(m[1]);
  o.role=m[2];
  let body=m[3];
  const tail=/\.\s+((?:Grade|No email|Ask|School office)\b.*)$/.exec(body);   /* a sentence that follows the person */
  if(tail){body=body.slice(0,tail.index);if(/^School office: /.test(tail[1])) o.office=(tail[1].match(NOTE_PHONE)||[""])[0]; else later(tail[1]);}
  const named=/^([^,@]+), (named .+?)\.?$/.exec(body);
  if(named){body=named[1];o.after.unshift(named[2].charAt(0).toUpperCase()+named[2].slice(1)+".");}
  body.split(/\. Also: /).forEach(x=>o.people.push(...notePeople(x)));
  later(rest);
  return o;
}
const NOTE_PART={overall:"All grades",elem:"Elementary",sec:"Middle"};   /* how a list says which grades a person covers; the one school that says "sec" ends at grade 8 */
function partText(t){
  if(!t||/^(GT|Gifted and Talented)$/.test(t)) return "";   /* says no more than the role does */
  if(own(NOTE_PART,t)) return tr(NOTE_PART[t]);
  const g=/^(PK|\d+)-(\d+)$/.exec(t);
  return g?gradesText({gr:t}):tr(t);
}
function schoolContact(d,hit){
  if(!hit||!hit.note) return null;
  const E=enOf(d),i=d.schools.indexOf(hit),en=(E.schools||[])[i]||hit,o=noteParts(en.note);
  /* a contact the school's note names without an email may have one in the school system's own list of contacts */
  const listed=E.contact.flatMap(c=>Array.isArray(c[1])?c[1]:[c[1]]).filter(x=>x&&typeof x==="object"&&x.name);
  o.people.forEach(p=>{if(p.name&&!p.email.length&&!p.phone.length){const l=listed.find(x=>x.name===p.name);if(l){if(l.email)p.email=[l.email];if(l.phone)p.phone=[l.phone];}}});
  o.serves=[];
  if(o.also&&o.people[0]){const em=(o.people[0].email[0]||"").toLowerCase();
    if(em) o.serves=(E.schools||[]).filter((x,j)=>j!==i&&x.note&&x.note.toLowerCase().includes(em)).map(x=>x.name);}
  return o;
}
const listsNoOne=o=>!!(o&&o.about.some(t=>/ names no one for this school/.test(t)));   /* the list was read and has no name here, so "every school has a named lead" would contradict it */
function firstPerson(o,gn){   /* the one person to start with: the one whose grades fit the child, otherwise the first one listed */
  const fits=p=>{const m=/^(PK|K|\d+)-(\d+)$/.exec(p.part||"");return m?gn>=(m[1]==="PK"?-1:m[1]==="K"?0:+m[1])&&gn<=+m[2]:p.part==="elem"?gn<=5:p.part==="sec"?gn>=6:false;};
  return o.people.find(fits)||o.people[0];
}
function contactParts(o,school){   /* the people, then who else they serve. school: the school's name under each person, where the card doesn't already say it */
  let h=o.people.map(p=>{
    const role=o.role?tr(o.role):"",line=[role,partText(p.part)].filter(Boolean).join(LIST_COMMA[APP.lang]||", ");
    return p.name?personHTML(p,[line,school]):personHTML({name:line,phone:p.phone,email:p.email},[school]);
  }).join("");
  if(o.office) h+=personHTML({name:tr("School office"),phone:o.office});
  if(o.serves.length) h+='<p class="serves">'+esc(trf("Also serves {list}.",{list:o.serves.join(LIST_COMMA[APP.lang]||", ")}))+"</p>";
  return h+o.after.map(t=>'<p class="about">'+linkifyContact("",trNote(t))+"</p>").join("");
}
function noteAbout(o){return o.about.map(t=>'<p class="about">'+linkifyContact("",trNote(t))+"</p>").join("");}
function schoolContactHTML(d,hit){   /* the school's entry in All contacts, which starts with it */
  const o=schoolContact(d,hit); if(!o||!o.people.length) return "";
  return contactParts(o,hit.name)+(o.src?'<p class="fine">'+esc(trNote(o.src))+"</p>":"");
}
function schoolInfo(d,st){   /* the Your school group: name and facts, then who to contact there, then links, then where it all comes from */
  if(!st.school) return null;
  const hit=schoolHit(d,st),rc=reportCardLink(d),links=x=>x.filter(Boolean).map(l=>'<p class="lnk">'+l+"</p>").join("");
  const fine=t=>'<p class="fine">'+esc(t)+"</p>",listNote=tr("School list: Maryland State Report Card and district pages, checked September 2026.")+(d.schoolsIncomplete?" "+tr("This school list may be incomplete. Ask the school office if yours is missing."):"");
  if(hit){
    const o=schoolContact(d,hit),facts=schoolFacts(hit),en=((enOf(d).schools||[])[d.schools.indexOf(hit)]||hit).level||"";
    const lvl=hit.level&&!gradesText(hit)&&!hit.name.toLowerCase().includes(en.toLowerCase())?' <span class="lvl">('+esc(tr(hit.level))+")</span>":"";
    const at=!listsNoOne(o)&&(!o||!o.people.length)?enOf(d).contact.findIndex(c=>c[0]==="At your school"):-1;
    const who=o&&o.people.length?contactParts(o)+(o.src?fine(trNote(o.src)):""):"";
    return '<p class="sch-name"><b>'+esc(hit.name)+"</b>"+lvl+"</p>"+facts+(o?noteAbout(o):"")
      +(who?'<div class="who-box">'+who+"</div>":at>=0?'<p class="about">'+esc(contactPlain(d.contact[at][1]))+"</p>":"")
      +links([safeUrl(hit.url)?extLink(safeUrl(hit.url),esc(tr(hit.urlLabel||"Staff directory (GT teacher)"))):"",rc])
      +fine(facts?tr(FACTS_NOTE):listNote);
  }
  if(schoolMatch(d,st).many) return "<p>"+esc(trf("More than one school matches \"{s}\". Pick one from the list in the school box.",{s:st.school}))+"</p>"+links([rc])+fine(listNote);
  if(d.schools&&d.schools.length) return "<p>"+esc(trf("We do not have school level details for \"{s}\". Ask the school office for its GT contact.",{s:st.school}))+"</p>"+links([rc])+fine(listNote);
  return "<p>"+esc(tr("This school system's public pages do not list school level GT contacts. Ask the school office for its GT contact."))+"</p>";
}
const APPEAL_OUT="This school system's appeal steps are for its own students. Ask the GT coordinator where to send an appeal for a child who does not attend its schools.";
const NO_APPEAL="Maryland requires a written appeals process. We did not find one on the pages we reviewed for this school system. Ask the school or the GT coordinator for it in writing.";
const appealing=st=>!!st.appealDate;   /* the family entered the date of a decision */
function renderExtra(d,st,now,ex){
  const uc=t=>t?t.charAt(0).toUpperCase()+t.slice(1):t,block=(folded,title)=>{const s=el(folded?"details":"section","block");s.append(folded?el("summary","",esc(tr(title))):el("h3","",esc(tr(title))));return s;};
  const steps=(a,dl)=>kv([[a.meet?"Start with":"Send it to",(t=>st.out&&t?trf("For its own students: {to}",{to:t}):uc(t))(a.meet||(a.to?(a.to+(a.how?", "+a.how:"")):(a.how||"")))],["The form",a.form||""],["Deadline",dl.text,deadlineHTML(dl)],["Include",uc(a.include||"")],["What happens next",uc(a.next||"")]]);
  const a=appealOf(d,st.gn),acc=(enOf(d).appeal||{}).only==="acceleration",more=appealExtra(d,st.gn);
  if(a){   /* folded until the family enters the date of a decision */
    const sec=block(!appealing(st),"Appealing a decision");
    if(st.out) sec.append(el("p","note",esc(tr(APPEAL_OUT))));
    sec.append(el("div","",steps(a,appealDeadline(a,st.appealDate,now,st.s==="yes"))));
    if(more.length) sec.append(screenBullets(more));
    if(safeUrl(a.url)) sec.append(el("p","",extLink(safeUrl(a.url),esc(tr(a.form?"Open the page that has the form":"Read this on the district website")))));
    ex.append(sec);
  }else if(appealing(st)){   /* no steps published: a family that wants to appeal is told so here, and what to do about it */
    const sec=block(false,"Appealing a decision");sec.append(el("p","",esc([appealGapText(d,st.gn),...more].join(d.sep||" "))));ex.append(sec);
  }
  if(acc){const sec=block(true,"Appealing an acceleration decision");sec.append(el("div","",steps(d.appeal,appealDeadline(d.appeal,"",now,true))));ex.append(sec);}
  if(st.k==="private"){const sec=el("section","block");sec.append(el("h3","",esc(kindLabel(st))));sec.append(...privateFacts(st.priv,"h4").childNodes);ex.append(sec);}
}
function ymdLocal(v){const p=String(v).split("-").map(Number);return new Date(p[0],p[1]-1,p[2]);}
function msdeLink(d){return extLink(safeUrl(d.msde.page),esc(trf("{d} school system page on the MSDE website",{d:d.short})));}
function msdeYearHTML(d){
  const m=d.msde;
  return "<p>"+esc(trf("First day of school: {first}. Last day of school: {last}.",{first:fmtDate(ymdLocal(m.first)),last:fmtDate(ymdLocal(m.last))}))+(m.cal?" "+extLink(safeUrl(m.cal),esc(tr("The last day comes from the school system's own calendar, which calls it tentative."))):"")+"</p><p>"+
    esc(tr("School calendars can change. Check your school system's calendar for closings and breaks."))+" "+msdeLink(d)+"</p>";
}
const MSDE_2E="https://msde.maryland.gov/media/20702",MSDE_GT_FAQ="https://msde.maryland.gov/media/20691",MSDE_SPED_GUIDE="https://msde.maryland.gov/media/22800",
  MSDE_SPED="https://msde.maryland.gov/academics/special-education",MSDE_SPED_DIRECTORS="https://msde.maryland.gov/academics/special-education/school-system-special-education-directors";
function detailRow(tag,t,linkLabel){
  return svcRow("info",tr(tag),parasHTML(t.note)+(t.contact?'<div class="cx">'+contactHTML("",t.contact)+"</div>":"")+(safeUrl(t.url)?"<p>"+extLink(safeUrl(t.url),esc(tr(linkLabel)))+"</p>":""));
}
/* The center, magnet, or selective programs in one entry: what they are, where the details do not say it (ctr in FIT), then who, where, how, and transportation. "" when no details are for this grade. */
function centerHTML(d,gn){
  const en=enOf(d),f=d.ftd,hw=en.fit.how;if(!f||en.fit.mag&&!en.fit.mag.has(gn)) return "";
  const lead=splitSentences(en.fulltime||"").filter(x=>en.fit.ctr.some(y=>x.startsWith(y))).map(x=>d===en?x:tr(x)).join(d.sep==null?" ":d.sep);
  return parasHTML(lead)+kv([["Who",f.who||""],["Where",f.where||""],["How to apply",hw&&hw.g.has(gn)?sayText(hw,true):f.how||""],["Transportation",f.transport||""]]);
}
/* ---- the pieces render() assembles. Each builds into a detached element and touches nothing on the page. ---- */
function threeAnswered(){return !own(D,$("district").value)?0:1+($("grade").value?1:0)+(document.querySelector('input[name="status"]:checked')?1:0);}   /* school system, grade, identified */
function showEmptyState(){
  $("f").classList.remove("collapsed");$("answers-line").hidden=true;
  $("r-eyebrow").textContent="";
  const nums=syncKind(),pv=kindOf()==="private",pk=$("pick");$("see-results").hidden=true;
  if(pv&&!privAnswered()&&threeAnswered()===3){   /* everything else is answered, so name the one question that is holding the results */
    $("r-title").textContent=tr("One question left: your private school");
    pk.replaceChildren(el("p","",esc(trf("Choose it in question {a}, or mark the box there that says your school isn't listed.",nums))));return;
  }
  const ids=[["a",pv&&!privAnswered()],[pv?"b":"a",!own(D,$("district").value)],[pv?"c":"b",!$("grade").value],[pv?"d":"c",!document.querySelector('input[name="status"]:checked')]].filter(x=>x[1]).map(x=>nums[x[0]]);
  const started=threeAnswered()>0;
  $("r-title").textContent=started?trf(ids.length>1?"Still to answer: questions {list}":"Still to answer: question {list}",{list:ids.join(LIST_COMMA[APP.lang]||", ")}):trf(pv?"Start by answering questions {a}, {b}, {c}, and {d}":"Start by answering questions {a}, {b}, and {c}",nums);
  pk.replaceChildren(el("p","",esc(tr(pv?"Then you will see:":"Choose your school system, your child's grade, and whether your child has been identified as GT. Then you will see:"))));
  const pl=el("ul"); ["What your school system offers at that grade","Who to contact, with phone and email where published","Questions to ask and your next steps","A letter you can edit and send yourself"].forEach(t=>pl.append(el("li","",esc(tr(t))))); pk.append(pl);
  }
const GENERAL_NOTE="This school system's public pages do not describe services for this grade band. The items below are general questions every family can raise, not information from the district.";
const TRANSFER_ASK="This school system's public pages do not say whether identification from another district or state carries over. Ask what records to bring.";
const twoeAsk=m=>m.length?trf("Listed services that mention it: {list}.",{list:m.join("; ")}):tr("This school system's public pages do not describe services for twice exceptional students. Ask who coordinates between special education and GT staff.");
const elAsk=()=>tr("The district's public pages do not describe how English learner and GT services work together.")+" "+tr("Ask the GT contact and the English learner staff to work together on your child's services.");
function buildOffer(d,st,now){
  const off=document.createElement("div");
  /* The options are grouped by what the family is trying to do: svc = services the child can use, ident = getting identified or recognized, dts = dates, ahead = the next level. */
  const svc=document.createElement("div"),ident=document.createElement("div"),dts=document.createElement("div"),ahead=document.createElement("div");
  const here=hereOf(st),after=document.createElement("div"),{items,en:itemsEn,who,seek,generic}=offersFor(d,st.g,st.gn,here);
  if(generic) off.append(el("p","notice",esc(tr(GENERAL_NOTE))));
  const sch=schoolInfo(d,st),schBox=document.createElement("div"); if(sch) schBox.append(el("div","sch",sch));   /* the school's own facts and contact: a group of its own, not one of the services */
  const fits=strengthFits(st,{items,en:itemsEn,seek,generic});
  let one2e=-1;
  const plan=st.c.includes("twoe")||st.c.includes("ld"),guide="<p>"+extLink(MSDE_2E,esc(tr("Maryland State Department of Education guide to twice exceptional learners")))+"</p>";
  if(plan&&d.twoe){
    const r=detailRow("Twice exceptional",d.twoe,"Twice exceptional page on the district website"),x=el("div","",guide),i=itemsEn.findIndex(y=>TWOE_ITEM.test(y[1]));r.lastChild.append(...x.childNodes);svc.append(r);
    if(i>=0&&!generic){one2e=i;   /* the listed service and the district's page on it are one entry: the service's own line stays only when it adds something */
      if(enOf(d).fit.twoe==="own"||st.c.includes("el")) r.lastChild.prepend(...el("div","","<b>"+esc(items[i][1])+"</b>"+parasHTML(items[i][2])).childNodes);}
  } else if(plan){
    const m=generic?[]:matchList(items,TWOE_RE,itemsEn);
    svc.append(askRow("Twice exceptional","<p>"+esc(twoeAsk(m))+"</p>"+guide));
  }
  if(st.c.includes("el")){   /* an English learner who also has a disability or a plan is what schools call 3e */
    const el3=plan?"English learner (3e)":"English learner";
    if(d.el3e) svc.append(detailRow(el3,d.el3e,"English learner page on the district website"));
    else svc.append(askRow(el3,"<p>"+esc(elAsk())+"</p>"));
  }
  const later=[],top=[],rest=[],shut=[],ctr=st.c.includes("fulltime")?centerHTML(d,st.gn):"";let now1=0;
  fits.order.forEach(n=>{
    if(n===one2e||ctr&&enOf(d).fit.ctrIn&&itemsEn[n][1].startsWith(enOf(d).fit.ctrIn)){now1++;return;}   /* already in an entry that holds the details */
    const [t,b,p]=items[n],id=who[n]==="id",fit=fits.line[n],put=r=>{if(!generic&&seek[n])later.push(r);else if(id)after.append(r);else{(fit?top:g[1]==="Applications closed"?shut:rest).push(r);now1++;}},g=itemTag(t,who[n],itemsEn[n][2],generic);
    put(svcRow(g[0],tr(g[1]),"<b>"+esc(b)+"</b>"+(fit?'<p class="fit">'+esc(fit)+"</p>":"")+(generic?"<p>"+esc(tr("General question, not information from the district."))+"</p>":parasHTML(p))));
  });
  if(fits.none) top.push(askRow("Strengths","<p>"+esc(fits.none)+"</p>"));
  svc.prepend(...top);svc.append(...rest,...shut);   /* what can still be used comes before what has closed for the year */
  if(!now1&&!st.out) svc.append(svcRow("ask",tr("Ask about"),"<p>"+esc(qList(here?"base":"now")[0])+"</p>"));   /* nothing is listed that this child can use now */
  const sp=screenFor(d,st.gn,st),said=new Set(items.map(x=>x[2]).filter(Boolean)),tr0=st.c.includes("transfer")&&transferFor(d,st.gn)||"";sp.relList=sp.relList.filter(x=>!said.has(x)&&!tr0.includes(x));   /* not the same sentence twice */
  if(here){if(sp.relList.length)ident.append(svcRow("info",tr("After identification"),'<div class="slot"></div>'));}
  else ident.append((d.scr||sp.relList.length?b=>svcRow("info",tr("Screening"),b):b=>askRow("Screening",b))(screenLineHTML(d,st.gn)+(sp.relList.length?'<div class="slot"></div>':d.scr?"":"<p>"+
    esc(tr("No screening details for this grade band were published."))+"</p>")+(sp.oth?'<p class="other-grades scr-sub"><b>'+esc(tr("Future grades:"))+'</b></p>'+parasHTML(sp.oth):"")));
  {const slot=ident.querySelector(".slot");if(slot&&sp.relList.length)slot.replaceWith(screenBullets(sp.relList));}
  later.forEach(r=>ident.append(r));
  if(!appealOf(d,st.gn)&&!st.appealDate) ident.append(askRow("Appeals","<p>"+esc([appealGapText(d,st.gn),...appealExtra(d,st.gn)].join(d.sep||" "))+"</p>"));
  if(st.c.includes("fulltime")) svc.append(ctr?svcRow("info",tr("Center, magnet, or selective"),ctr):svcRow("info",tr("Center, magnet, or selective"),parasHTML(fullTimeText(d,st.gn))));
  else if(d.fullTimeStatus==="yes"&&(!enOf(d).fit.ft||enOf(d).fit.ft.has(st.gn))) svc.append(svcRow("info",tr("Center, magnet, or selective"),"<p>"+esc(tr("This school system lists a GT center or magnet program. Tick \"I want to learn about GT center, magnet, and selective programs\" for details."))+"</p>"));
  const counts=document.createElement("div"),tf=transferFor(d,st.gn);   /* counts: does an identification made before still hold? */
  if(st.out&&st.s==="yes") counts.append(svcRow("ask",tr("Ask about"),"<p>"+esc(tr(KEPT_ASK))+"</p>"));
  if(st.c.includes("transfer")) counts.prepend(tf?svcRow("info",tr("Transfer"),parasHTML(tf)):askRow("Transfer","<p>"+esc(tr(TRANSFER_ASK))+"</p>"));
  /* every date for this grade has its own state, and one that only an identified child can use says so: open, then upcoming, then closed. Next year's dates follow as one short list */
  const sorted=d.dates.map(x=>({x,f:dateFor(d,x,st)})),RANK={"Open now":0,"Upcoming":1,"Closed":2},ahd=sorted.filter(o=>o.f.to==="other"&&o.f.ahead);
  sorted.filter(o=>o.f.to==="mine"||o.f.to==="other"&&!o.f.ahead).map(o=>({...o,s:dateEntry(o.x,now)[0]})).sort((a,b)=>RANK[a.s]-RANK[b.s]).forEach(({x,f,s})=>dts.append(svcRow(s==="Closed"?"info":"now",tr(s),dateHTML(x,now,f.to==="other"?tr("If identified")+": ":"")+(s==="Closed"?"":moreHTML(x)))));
  if(ahd.length){const r=svcRow("info",tr("Future grades"),(yearOver(d,now)?"":"<p>"+esc(tr(AHEAD_NOTE))+"</p>")+'<div class="slot"></div>');r.querySelector(".slot").replaceWith(screenBullets(ahd.map(({x,f})=>(f.idOnly?tr("If identified")+": ":"")+aheadText(x,yearOver(d,now)))));dts.append(r);}
  if(dts.childNodes.length&&yearOver(d,now)) dts.prepend(svcRow("ask",tr("Ask about"),"<p>"+esc(tr(PAST_DATES))+"</p>"));
  if(d.msde) dts.append(svcRow("info",tr("School year"),msdeYearHTML(d)));
  if(st.c.includes("transition")){
    const nb=nextBand(st.gn), nxt=offersFor(d,nb,st.gn,here,true), seen=new Set(itemsEn.map(x=>x[1])),same=new Set(items.map(x=>x[1]+"|"+x[2]));
    const shutNext=document.createElement("div");
    nxt.items.forEach(([t,b,p],i)=>{if(nxt.seek[i]||nb===st.g&&seen.has(nxt.en[i][1])||p&&same.has(b+"|"+p)||one2e>=0&&TWOE_ITEM.test(nxt.en[i][1])&&enOf(d).fit.twoe!=="own")return;   /* already shown above */
      if(!ahead.childNodes.length) ahead.append(el("p","ahead-h",esc(tr("Next level: ")+tr(GRADE_LABEL[nb]))));
      const g=itemTag(t,nxt.who[i],nxt.en[i][2],nxt.generic);(g[1]==="Applications closed"?shutNext:ahead).append(svcRow(g[0],tr(g[1]),"<b>"+esc(b)+"</b>"+(nxt.generic?"<p>"+esc(tr("General question, not information from the district."))+"</p>":parasHTML(p))));});
    ahead.append(...shutNext.childNodes);
    const nsp=here?{rel:""}:screenFor(d,st.gn+1,st),now0=new Set(sp.relList),nl=(nsp.relList||[]).filter(x=>!now0.has(x)&&!tr0.includes(x));
    if(nl.length){const r=svcRow("info",tr("Screening then"),'<div class="slot"></div>');r.querySelector(".slot").replaceWith(screenBullets(nl));ahead.append(r);}
  }
  if(st.out){
    const o=outsideNote(d,st),row=(t,cls)=>cls==="ask"?askRow("Not enrolled",t):svcRow(cls,tr("Not enrolled"),t);
    if(!keptOf(st)&&!appealing(st)) ident.prepend(row(parasHTML(o.text)+(o.url?"<p>"+extLink(o.url,esc(tr("Read this on the district website")))+"</p>":""),o.found?"info":"ask"));
    svc.prepend(row("<p>"+esc(tr(OUT_SVC))+"</p><p>"+esc(tr(OUT_WHO))+"</p>","ask"));
    dts.prepend(row("<p>"+esc(tr(OUT_DATES))+"</p>","ask"));
  }
  const grp=(title,box)=>{ if(!box.childNodes.length) return; const g=el("section","grp"); g.append(el("h3","grp-h",esc(tr(title)))); g.append(...box.childNodes); off.append(g); };
  if(sp.relList.length||here) ident.append(el("p","note",esc(tr("Test names and other terms are explained under \"Words used on this page\", near the bottom."))));
  if(st.out){ grp("Your child's identification",counts); if(!keptOf(st)) grp(st.was?"If your child has to be screened again":"Getting identified",ident); grp("Services at this grade",svc); if(keptOf(st)) grp("Good to know",ident); grp("After identification",after); grp("Dates to know",dts); grp("Looking ahead",ahead); }   /* not enrolled: how to be screened comes first */
  else if(st.s==="yes"){ grp("Services at this grade",svc); grp("Your school",schBox); grp("Dates to know",dts); grp("Good to know",ident); grp("Looking ahead",ahead); }
  else if(st.was){ grp("Your child's identification",counts); grp("Services at this grade",svc); grp("If your child has to be screened again",ident); grp("After identification",after); grp("Your school",schBox); grp("Dates to know",dts); grp("Looking ahead",ahead); }
  else if(st.g==="912"){ grp("Services at this grade",svc); grp("Getting identified",ident); grp("After identification",after); grp("Your school",schBox); grp("Dates to know",dts); }   /* a high school family is choosing courses, so those come first */
  else { grp("Getting identified",ident); grp("Services while you wait",svc); grp("After identification",after); grp("Your school",schBox); grp("Dates to know",dts); grp("Looking ahead",ahead); }
  return off;
}
const PER_SCHOOL=/^(GT coaches by school|School GT (points of contact|leads))$/;   /* lists of one person a school: not needed once the family's own school is known */
function contactRows(d,st){   /* the school system's contacts this family needs, as [label, value, English label] */
  const o=schoolContact(d,schoolHit(d,st)),known=!!(o&&o.people.length);
  return contactsFor(d,st.gn).map(row=>[row[0],row[1],enOf(d).contact[d.contact.indexOf(row)][0]]).filter(([k,v,e])=>!((known||st.out||listsNoOne(o))&&e==="At your school")&&!(known&&PER_SCHOOL.test(e))).sort((a,b)=>(b[2]==="At your school")-(a[2]==="At your school"));   /* the nearest person first */
}
/* The superintendent's address is left out when it is the building already listed as the office address. */
const STREET=a=>{const m=/(?:^|\D)(\d+)-?[a-z]?\s+(?:(?:north|south|east|west|[nsew])\b\.?\s+)?([a-z]+)/i.exec(String(a||""));return m?m[1]+" "+m[2].toLowerCase():"";};
function officeAt(d,st,addr){return contactRows(d,st).some(([k,v,e])=>/^office address/i.test(e)&&typeof v==="string"&&STREET(v)!==""&&STREET(v)===STREET(addr));}
const ONE_LABEL=(k,v,e)=>/^(AP|IB) coordinators$/.test(e)&&(!Array.isArray(v)||v.length===1)?tr(e.slice(0,-1)):k;   /* "IB coordinator" over one name */
function buildContacts(d,st){
  const c=document.createElement("div");
  const sh=schoolContactHTML(d,schoolHit(d,st));
  if(sh){const w=el("div");w.append(el("div","k",esc(tr("At your school"))));w.append(el("div","v",sh));c.append(w);}   /* the nearest person first */
  const groups=[];
  contactRows(d,st).forEach(([k,v,e])=>{if(/^(phone|email|fax|website)$/i.test(e)&&groups.length){groups[groups.length-1].x.push([k,v,e]);return;}groups.push({k,v,e,x:[]});});
  const seenEm={},APIB=/^(AP|IB) coordinators$/i;
  groups.forEach(g=>{if(APIB.test(g.e))return;(JSON.stringify([g.v,g.x])||"").replace(EMAIL_ANY,m=>{seenEm[m.toLowerCase()]=1;});});
  groups.forEach(g=>{if(APIB.test(g.e)&&Array.isArray(g.v)){g.v=g.v.filter(x=>!(x&&typeof x==="object"&&x.email&&seenEm[String(x.email).toLowerCase()]));}});
  groups.forEach(g=>{const html=contactHTML(g.k,g.v,g.e);if(!html)return;const extra=g.x.map(([k2,v2,e2])=>{const h=contactHTML(k2,v2,e2);return h&&/^fax$/i.test(e2)?esc(k2)+': <span class="ltr">'+h+"</span>":h;}).filter(Boolean).map(h=>'<div class="cx">'+h+'</div>').join("");const w=el("div");w.append(el("div","k",esc(ONE_LABEL(g.k,g.v,g.e))));w.append(el("div","v",html+extra));c.append(w);});
  if(st.out&&(st.c.includes("twoe")||st.c.includes("ld"))){const w=el("div");w.append(el("div","k",esc(tr("Special education"))));w.append(el("div","v",extLink(MSDE_SPED_DIRECTORS,esc(tr("Special education director for each school system")))));c.append(w);}
  if(d.msde&&d.msde.supt){const lab=tr("Superintendent"),w=el("div");w.append(el("div","k",esc(lab)));
    w.append(el("div","v",contactHTML(lab,d.msde.supt)+(d.msde.addr&&!officeAt(d,st,d.msde.addr)?'<div class="cx">'+addressHTML(d.msde.addr)+"</div>":"")));c.append(w);}
  return c;
}
const SPED_OFFICE="Special Education Director or Child Find Office";
const SCHOOL_APPEAL=/^the principal|child's teacher|^the TAG coordinator|^your school's|^the school\b/i;   /* appeals that go to someone at the school, not to the district office */
function coordHTML(d){   /* the school system's first contact: its GT coordinator */
  const c0=d.contact[0]; if(!c0) return "";
  const role=c0[0],v0=Array.isArray(c0[1])?c0[1][0]:c0[1];
  if(v0&&typeof v0==="object") return personHTML(v0,[role,v0.role]);
  const ph=d.contact.find((c,i)=>/^phone$/i.test(enOf(d).contact[i][0])&&typeof c[1]==="string");
  return '<span class="role">'+esc(role)+"</span>"+contactHTML(role,v0)+(ph?personHTML({phone:ph[1]}):"");
}
function buildSummaries(d,st,now,steps){
  const sumC=document.createElement("div"),sumD=document.createElement("div"),sumS=document.createElement("div");
  const hit0=schoolHit(d,st),o0=schoolContact(d,hit0),ap0=appealing(st)?appealOf(d,st.gn):null,apE=ap0?enOf(d).appeal.first||enOf(d).appeal.to||"":"",
    atSchool=!st.out&&(ap0?SCHOOL_APPEAL.test(apE):!(o0&&o0.people.length));   /* the first person to talk to works at the school, and we have no name to give, or the appeal goes there */
  if(atSchool){
    const role=ap0?null:contactRows(d,st).find(x=>x[2]==="At your school"),pr=ap0?principalOf(st,d):null,who=ap0?(t=>t.charAt(0).toUpperCase()+t.slice(1))(ap0.first||ap0.to):tr("Your child's teacher or the school's GT contact");
    setHTML(sumC,personHTML({name:pr?pr.full:who,phone:o0&&o0.office},[pr?who:"",role&&typeof role[1]==="string"?role[1]:"",hit0?hit0.name:""])+'<p class="then">'+esc(tr("If the school can't help:"))+"</p>"+coordHTML(d));
  }
  else if(o0&&o0.people.length&&!ap0) setHTML(sumC,contactParts({...o0,people:[firstPerson(o0,st.gn)]},hit0.name));   /* the source and the staff list link stay in the Your school group below */
  else setHTML(sumC,coordHTML(d));
  const dd=d.dates.filter(x=>dateFits(d,x,st)),live=liveDates(d,st,now),nextD=live.find(o=>!ACCEL_DATE.test(o.en))||live[0],here=hereOf(st),
    sF=enOf(d).fit.scr,first1=!here&&sF.length&&st.gn<Math.min(...sF)?Math.min(...sF):null,when=!here&&!movedOf(st)&&!late(d,st)&&sF.includes(st.gn);   /* when: this grade is screened, and no date was found */
  const gone=!here&&dd.some(x=>dateEntry(x,now)[0]==="Closed"&&SEEK_DATE.test(dateLabelEn(d,x)))?"The GT dates for this grade have passed for this school year. Ask the school whether your child can still be considered now, and when.":"";
  const noDate=gone?tr(yearOver(d,now)?PAST_DATES:gone):when?trf('This school system screens children in this grade, but it lists no exact dates. Ask the school when, and see "{h}" below.',{h:tr(st.was?"If your child has to be screened again":"Getting identified")}):"";
  const entry=o=>"<b>"+esc(tr(o.e[0]))+"</b>"+dateHTML(o.x,now)+moreHTML(o.x);
  if(nextD&&ACCEL_DATE.test(nextD.en)) setHTML(sumD,(here?"":"<p>"+esc(noDate||tr("No regular GT screening is listed for this grade. Ask the school how your child can be considered now."))+"</p>")+entry(nextD)+"<p>"+
    esc(tr(EARLY_DATE.test(nextD.en)?"This date is for starting school early. It is not a GT screening date.":/^(Written requests for )?grade accel/i.test(nextD.en)?"This date is for moving up a whole grade early. It is not a GT screening date.":"This date is for moving up a grade or a subject early. It is not a GT screening date."))+"</p>");
  else if(nextD) setHTML(sumD,entry(nextD));
  else if(noDate) setHTML(sumD,"<p>"+esc(noDate)+"</p>");
  else setHTML(sumD,"<p>"+esc(tr(dd.length?"Nothing is open right now. Check the district page for the next cycle.":hereOf(st)&&st.gn<12?"No dates are listed for students who are already identified. Ask the school when classes and services for next year are decided.":!hereOf(st)&&d.dates.some(x=>{const f=dateFor(d,x,st);return f.to==="other"&&!f.ahead;})?"The dates listed for this grade are for children who are already identified. See Dates to know.":!(first1===0&&st.gn<0)&&d.dates.length||late(d,st)||hereOf(st)?"No dates are listed for this grade. Ask the school for its deadlines.":first1!=null?trf("First GT screening: {g}. Ask the school for the dates.",{g:gradeLabel(gradeKey(first1))}):"No dates are published. Ask the school when the next screening window is."))+"</p>");
  if(st.out){   /* the dates listed are for enrolled students. One to apply by may still be open to this child */
    const o=outDate(d,st,now),on=outsideNote(d,st);
    setHTML(sumD,"<p>"+(st.was&&!on.found?esc(tr(o?"This school system's dates are for its own students.":d.dates.some(x=>dateFor(d,x,st).to!=="no")?KEPT_DATES:OUT_NODATE)):linkifyContact("",on.text))+"</p>"+(o?entry(o)+"<p>"+esc(tr(OUT_DATE1))+"</p>":""));
  }
  setHTML(sumS,"<p>"+esc(steps[0]||"")+"</p>");
  if(appealing(st)){   /* a family with a decision in hand needs the deadline and where to send the appeal */
    const a=appealOf(d,st.gn),t=tr("Appealing a decision");
    if(a){const dl=appealDeadline(a,st.appealDate,now),to=[a.to,a.how].filter(Boolean).join(", ");
      setHTML(sumD,"<b>"+esc(t)+"</b><p"+(dl.date?' class="due"':"")+">"+deadlineHTML(dl)+"</p>");setHTML(sumS,"<p>"+esc(t)+"</p><p>"+linkifyContact("",st.out?tr(APPEAL_OUT):tr(a.meet?"Start with":"Send it to")+": "+(a.meet||to))+"</p>");}
    else{setHTML(sumS,"<p>"+esc(appealGapText(d,st.gn))+"</p>");setHTML(sumD,"<b>"+esc(t)+"</b><p>"+esc(withOdd(tr("No deadline is published, so write right away to ask how to appeal and by when."),oddDate(st.appealDate,now)))+"</p>");}
  }
  return {sumC,sumD,sumS};
}
function privIndex(v){const m=/^p:(\d{1,3})$/.exec(v||"");return m&&+m[1]<PRIVATE.schools.length?+m[1]:-1;}   /* a private school in a saved link */
const PRIVATE_ASK=["Does the school have a gifted or advanced program, and which grades does it cover?","How are students chosen for it, and which tests or other measures does the school use?","Does the school consider testing or identification done by the public school system?","Is there a deadline or an extra cost?"];
function privateAsk(box,hTag){   /* what holds for every private school, listed or not, and what to ask it */
  box.append(el("p","note",esc(tr("Maryland's gifted and talented rules cover public school systems only. A private school sets its own admissions and its own advanced programs, so ask each school what it offers and how it tests."))));
  box.append(el(hTag,hTag==="h4"?"grp-h":"",esc(tr("What to ask the school"))));
  const ol=el("ul","qs","");
  PRIVATE_ASK.forEach(q=>ol.append(el("li","",esc(tr(q)))));
  box.append(ol);return box;
}
function privateFacts(i,hTag){   /* a private school's facts and what to ask it */
  const s=PRIVATE.schools[i],box=document.createElement("div");
  if(!s) return privateAsk(box,hTag);   /* a school that isn't on our list: what holds for every private school */
  const kind=[s[3],s[4]].filter(Boolean).map(x=>tr(x)).join(", ");
  const bits=[esc(trf("Grades {g}",{g:s[2]}))].concat(kind?[esc(kind)]:[]);
  const u=safeUrl("https://"+s[6]);
  box.append(el("p","",bits.join(" · ")));
  if(s[5]||u) box.append(el("div","who-box",personHTML({name:tr("School office"),phone:s[5]})+(u?'<p class="lnk">'+extLink(u,esc(s[6].replace(/\/.*$/,"")))+"</p>":"")));
  box.append(el("p","note",esc(tr(s[8]==="c"?"This school is on MSDE's list of church exempt schools. We have not read its website, so ask the school directly about advanced work.":s[8]==="m"?"This school is on MSDE's list of approved nonpublic schools. We have not read its website, so ask the school directly about advanced work.":"We read each school's own website in December 2026. None of them describes a gifted and talented program under that name, so ask the school directly about advanced work."))));
  privateAsk(box,hTag);
  box.append(el("p","note",esc(trf(s[8]==="c"?"From MSDE's list of church exempt schools, {m}, with grades from MSDE's nonpublic school enrollment reports. Schools that offer only preschool or kindergarten are not listed.":s[8]==="m"?"From MSDE's list of approved nonpublic schools, {m}. Schools that offer only preschool or kindergarten are not listed.":"From the AIMS member directory and the schools' own websites, {m}.",{m:tr("December 2026")}))));
  return box;
}
function renderPrivateSchool(i,st){
  /* A private school is chosen and the grade or the identified question is still open: its facts and what to ask it, in the results area the empty state uses. */
  const s=PRIVATE.schools[i],dd=own(D,st.d)?D[st.d]:null;
  $("results").classList.add("empty");
  $("see-results").hidden=false;$("answers-text").textContent=s[0];$("answers-line").hidden=false;
  $("r-eyebrow").textContent=tr("Private school")+(dd&&st.d===privArea(i)?" · "+trf("{d} area",{d:dd.short}):"");
  $("r-title").textContent=s[0];
  const box=privateFacts(i,"h3");
  if(dd){const b=el("button","copy alt mt8",esc(trf("See what {d} offers its public school students",{d:dd.short})));b.type="button";
    b.addEventListener("click",()=>{$("f").classList.remove("collapsed");showResults();});box.insertBefore(b,box.lastChild);}
  $("pick").replaceChildren(...box.childNodes);$("pick").hidden=false;
  writeHash(st);
}
function render(){
  const st=state();
  const R=$("results"),empty=!own(D,st.d)||$("grade").value===""||!document.querySelector('input[name="status"]:checked')||(st.k==="private"&&!privAnswered());
  R.classList.toggle("empty",empty);$("pick").hidden=!empty;$("see-results").hidden=empty;
  if(empty){if(st.priv>=0) renderPrivateSchool(st.priv,st); else{showEmptyState();writeHash(st);}return;}
  const {d,qs,steps}=build(st);
  const now=new Date();
  const gl=gradeLabel(st.gr);
  /* Everything below builds into detached pieces. Nothing on the page changes until the commit block near the end,
     so if any step throws, the previous results are still whole (safeRender then clears them and says so). */
  const eyebrow=[d.name,gl,kindLabel(st)].filter(Boolean).join(" · ");
  const titleHtml=H`${tr("Your results")}${APP.touched?"":H`<span class="example">${tr("Example selection")}</span>`}`;
  const oTitle=trf("What {d} offers at this grade",{d:d.short});
  const lv=LEVEL[d.level], lvText=tr(lv[1]);
  const srcHtml=sourceLine(d);
  const off=buildOffer(d,st,now),asks=[...off.querySelectorAll(".tag")].some(t=>t.textContent===tr("Ask about"));
  const lnText=LEVEL_NOTE[d.level]?tr(d.level==="partial"&&!asks?LEVEL_SOME:LEVEL_NOTE[d.level]):null;   /* the note explains "Ask about" only when an entry is marked so */
  const ex=document.createElement("div"); renderExtra(d,st,now,ex);
  const cmpHtml=st.cmp?compareHTML(d,forGrade(D[st.cmp],st.gn),st.g,st.gn,hereOf(st)):null;
  const q=document.createElement("div"); qs.forEach(x=>q.append(el("li","",esc(x))));
  const s=document.createElement("div"); steps.forEach(x=>s.append(el("li","",esc(x))));   /* the full list starts at 1; the First step strip above repeats step 1 */
  const c=buildContacts(d,st);
  const {sumC,sumD,sumS}=buildSummaries(d,st,now,steps);
  /* commit: the only place render() changes the page */
  $("r-eyebrow").textContent=eyebrow; setHTML($("r-title"),titleHtml); $("o-title").textContent=oTitle;
  $("level").className="level "+lv[0]; $("level").textContent=lvText; $("level").parentElement.hidden=d.level==="detailed";   /* it rates the school system, not this child's grade, so it shows only with the note that explains it */
  const ln=$("level-note"); if(lnText!==null){ln.textContent=lnText;ln.hidden=false;}else{ln.hidden=true;}
  setHTML($("d-src"),srcHtml);
  $("offer").replaceChildren(...off.childNodes); $("extra").replaceChildren(...ex.childNodes);
  {const sec=$("offer").closest("section");if(appealing(st))sec.before($("extra"));else sec.after($("extra"));}   /* an appeal goes above the services */
  const cb=$("cmp-block"); if(cmpHtml!==null){cb.hidden=false;$("cmp").replaceChildren(...cmpHtml.childNodes);}else{cb.hidden=true;$("cmp").replaceChildren();}
  $("qs").replaceChildren(...q.childNodes); $("steps").replaceChildren(...s.childNodes); $("contact").replaceChildren(...c.childNodes);
  {const stt=document.querySelector('input[name="status"]:checked');$("answers-text").textContent=[kindLabel(st),d.short,gl,stt&&stt.nextElementSibling?stt.nextElementSibling.textContent:""].filter(Boolean).join(" · ");$("answers-line").hidden=false;}
  $("sum-contact").replaceChildren(...sumC.childNodes); $("sum-date").replaceChildren(...sumD.childNodes); $("sum-step").replaceChildren(...sumS.childNodes);
  if(APP.touched) $("status").textContent=trf("Results updated for {d}, {g}.",{d:d.name,g:gl});
  syncLetterTypes(st);   /* until the family picks or edits a letter, offer the one their answers call for */
  writeHash(st);
  renderLocator(st.d);
  studentizeDom();
  updateCounts();
  refreshLetter(false);
  showCuts();
}
function safeRender(){
  try{render();}
  catch(e){
    reportError("render",e);
    /* a failed render must not leave the previous school system's contacts or offers on screen under an error banner */
    ["offer","extra","qs","steps","cmp","contact","d-src","sum-contact","sum-date","sum-step"].forEach(id=>$(id).replaceChildren());
    $("cmp-block").hidden=true;
    $("r-title").textContent=tr("Something went wrong showing these results");
    $("offer").textContent=tr("Please reload the page. If this keeps happening, tell the GTAC Student/Family Subcommittee.");
  }
}
const STU_VERB={has:"have",is:"are",was:"were",does:"do",reaches:"reach",enrolls:"enroll",attends:"attend",needs:"need",moves:"move"};   /* "your child has" is "you have" for a student */
function stuWords(t){
  if(!(studentMode())) return t;
  return String(t).replace(/\b([Yy])our child (has|is|was|does|reaches|enrolls|attends|needs|moves)\b/g,(m,y,v)=>y+"ou "+STU_VERB[v]).replace(/\byour child's\b/g,"your").replace(/\bYour child's\b/g,"Your").replace(/\byour child\b/g,"you").replace(/\bYour child\b/g,"You").replace(/\ba child who does not attend\b/g,"a student who does not attend").replace(/\ba child who is not enrolled\b/g,"a student who is not enrolled");
}
function studentizeDom(){
  if(!(studentMode())) return;
  ["offer","extra","qs","steps","cmp","level-note","sum-contact","sum-date","sum-step"].forEach(id=>{
    const root=$(id); if(!root) return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
    while((n=w.nextNode())){const v=stuWords(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}
  });
}
/* The chosen school in the saved plan: its own GT contact, or a private school's facts and what to ask it. */
function schoolLines(d,st){
  const out=[];
  if(st.k==="private"){
    const s=PRIVATE.schools[st.priv],name=kindLabel(st)===tr("Private school")&&st.privName?st.privName:kindLabel(st);
    out.push(name+(s?": "+[trf("Grades {g}",{g:s[2]}),[s[3],s[4]].filter(Boolean).map(x=>tr(x)).join(", "),s[5],s[6]?"https://"+s[6]:""].filter(Boolean).join(", "):""));
    out.push(tr("Maryland's gifted and talented rules cover public school systems only. A private school sets its own admissions and its own advanced programs, so ask each school what it offers and how it tests."));
    PRIVATE_ASK.forEach(q=>out.push(tr(q)));
    return out;
  }
  const h=st.school?schoolHit(d,st):null; if(!h) return out;
  out.push([h.name,gradesText(h),schoolAddress(h)].filter(Boolean).join(", "));
  const o=schoolContact(d,h); if(o) out.push(...o.about.map(trNote),...(o.src?[trNote(o.src)]:[]));   /* the people themselves are under All contacts */
  if(safeUrl(h.url)) out.push(tr(h.urlLabel||"Staff directory (GT teacher)")+": "+h.url);
  return out;
}
/* What the page says about moving in, a second need, and English learners, for the saved plan. */
function planMore(d,st,o){
  const out=[],put=(k,t)=>out.push("- "+tr(k)+": "+t),plan=st.c.includes("twoe")||st.c.includes("ld"),of=t=>[t.note,onePeriod(contactPlain(t.contact)+"."),safeUrl(t.url)].filter(x=>x&&x!==".").join(" ");
  if(st.c.includes("transfer")) put("Transfer",transferFor(d,st.gn)||tr(TRANSFER_ASK));
  if(plan) put("Twice exceptional",(d.twoe?of(d.twoe):twoeAsk(o.generic?[]:matchList(o.items,TWOE_RE,o.en)))+" "+tr("Maryland State Department of Education guide to twice exceptional learners")+": "+MSDE_2E);
  if(st.c.includes("el")) put(plan?"English learner (3e)":"English learner",d.el3e?of(d.el3e):elAsk());
  return out;
}
/* The appeal steps in the saved plan: the same facts, in the same order, as the block on the page. */
function planAppeal(title,a,dl,st,more){
  const uc=t=>t?t.charAt(0).toUpperCase()+t.slice(1):t,to=a.meet||[a.to,a.how].filter(Boolean).join(", "),out=["- "+tr(title)+":"],put=(k,t)=>{if(t)out.push("  - "+tr(k)+": "+(/[.!?。।።။۔]$/.test(t)?t:t+"."));};
  if(st.out) out.push("  - "+tr(APPEAL_OUT));
  put(a.meet?"Start with":"Send it to",st.out&&to?trf("For its own students: {to}",{to}):uc(to));
  if(a.form||safeUrl(a.url)) out.push("  - "+(a.form?tr("The form")+": "+a.form+" ":tr("Read this on the district website")+": ")+(safeUrl(a.url)||""));
  put("Deadline",dl.text);put("Include",uc(a.include||""));put("What happens next",uc(a.next||""));
  more.forEach(t=>out.push("  - "+t));
  return out;
}
function planDates(d,st,now,pre){
  const ahead=datesAhead(d,st);
  return [...(yearOver(d,now)?["- "+tr(PAST_DATES)]:[]),...datesShown(d,st).map(({x,f})=>"- "+pre+ifId(f)+dateEntry(x,now)[1]+morePlain(x)),
    ...ahead.map(({x,f})=>"- "+tr("Future grades")+": "+ifId(f)+aheadText(x,yearOver(d,now))),...(ahead.length&&!yearOver(d,now)?["- "+tr(AHEAD_NOTE)]:[])];
}
/* The plan in another language, made only from words the page already has in that language. */
function summaryLocal(st){
  const {d,qs,steps}=build(st),o=offersFor(d,st.g,st.gn,hereOf(st)),{items,generic,who}=o,fits=strengthFits(st,o),ap=appealOf(d,st.gn),acc=(enOf(d).appeal||{}).only,scr=screenSummary(d,st),now=new Date(),h=t=>tr(t).trim()+":",L=["GT Pathways Finder",
    [d.name,gradeLabel(st.gr),st.school||kindLabel(st)].filter(Boolean).join(" · "),fmtDate(now)+" · "+trf("Details checked {c}.",{c:d.checked}),$("proto-text").textContent,$("mt-note").textContent,"",
    h("What Maryland requires of every school system"),...[...document.querySelectorAll("#law-list li")].map(x=>"- "+x.textContent.trim()),"",h("What Maryland recommends"),...[...document.querySelectorAll("#law-rec li")].map(x=>"- "+x.textContent.trim()),"",
    ...(st.out?["- "+tr("Not enrolled")+": "+(keptOf(st)?tr(KEPT_ASK):outsideNote(d,st).text),""]:[]),trf("What {d} offers at this grade",{d:d.short})+":",...(st.out?["- "+tr(OUT_SVC),"- "+tr(OUT_WHO)]:[]),...(generic?["- "+tr(GENERAL_NOTE)]:[]),...fits.order.map(i=>{const [t,b,p]=items[i];return "- "+(g=>g==="Offered"?"":g==="Ask about"?tr("Ask about: "):tr(g)+": ")(itemTag(t,who[i],o.en[i][2],generic)[1])+tr(b)+fitText(fits.line[i],p&&tr(p));}),...(fits.none?["- "+tr("Strengths")+": "+fits.none]:[]),...(scr?["- "+tr("Screening")+": "+scr]:[])];
  L.push(...planMore(d,st,o));
  if(ap) L.push(...planAppeal("Appealing a decision",ap,appealDeadline(ap,st.appealDate,now,st.s==="yes"),st,appealExtra(d,st.gn)));
  else L.push("- "+tr("Appeals")+": "+[appealGapText(d,st.gn),...appealExtra(d,st.gn)].join(d.sep||" "));
  if(acc) L.push(...planAppeal("Appealing an acceleration decision",d.appeal,appealDeadline(d.appeal,"",now,true),st,[]));
  if(st.out) L.push("- "+tr(OUT_DATES));
  L.push(...planDates(d,st,now,""));
  if(d.msde) L.push("- "+trf("First day of school: {first}. Last day of school: {last}.",{first:fmtDate(ymdLocal(d.msde.first)),last:fmtDate(ymdLocal(d.msde.last))})+" "+tr("School calendars can change. Check your school system's calendar for closings and breaks."));
  L.push("",h("Next steps"),...steps.map((x,i)=>(i+1)+". "+x),"",h("Questions to ask"),...qs.map(x=>"- "+x));
  const sl=schoolLines(d,st); if(sl.length) L.push("",h(st.k==="private"?"Private school":"Your school"),...sl.map(x=>"- "+x));
  L.push("",h("All contacts"));
  schoolContactLines(d,st).forEach(t=>L.push("- "+t));
  contactRows(d,st).forEach(([k,v,e])=>{const t=contactPlain(v);if(t)L.push("- "+ONE_LABEL(k,v,e)+": "+t);});
  if(d.msde&&d.msde.supt) L.push("- "+tr("Superintendent")+": "+[contactPlain(d.msde.supt),officeAt(d,st,d.msde.addr)?"":d.msde.addr].filter(Boolean).join(", "));
  L.push("");
  if(d.url) L.push("- "+trf("{d} GT page",{d:d.short})+": "+d.url);
  if(d.msde) L.push("- "+trf("{d} school system page on the MSDE website",{d:d.short})+": "+d.msde.page);
  if(d.essa) L.push("- "+trf("{d} ESSA plan",{d:d.short})+": "+d.essa+(d.essaPage?"#page="+d.essaPage:""));
  return L.join("\n");
}
/* The marked strengths that a listed service fits for sure, and up to three of those services by name, one for each strength first. */
function listedFor(st,d){
  const o=offersFor(d,st.g,st.gn,hereOf(st)),{sure}=strengthFits(st,o),areas=new Set(Object.keys(sure)),ix=[];
  areas.forEach(k=>{if(!sure[k].some(i=>ix.includes(i))) ix.push(sure[k][0]);});
  Object.values(sure).flat().forEach(i=>{if(ix.length<3&&!ix.includes(i)) ix.push(i);});
  return {areas,names:ix.map(i=>o.items[i][1])};
}
const fitText=(fit,p)=>fit||p?": "+[fit,p].filter(Boolean).join(" "):"";
/* The screening part of the saved plan, for this grade only. */
function screenSummary(d,st){
  const l=hereOf(st)?null:screenLine(d,st.gn),r=screenFor(d,st.gn,st).rel;
  return [l?(l.label?tr(l.label)+" ":"")+l.text+(/[.!?。።۔]$/.test(l.text)?"":".")+(l.ask?" "+tr(ASK_LATE):""):"",r].filter(Boolean).join(" ");
}
function schoolContactLines(d,st){   /* the school's own contact, one line a person */
  const hit=schoolHit(d,st),o=schoolContact(d,hit); if(!o) return [];
  return o.people.map(p=>hit.name+": "+[p.name,o.role&&tr(o.role),partText(p.part),...p.phone,...p.email].filter(Boolean).join(LIST_COMMA[APP.lang]||", "))
    .concat(o.office?[hit.name+": "+tr("School office")+", "+o.office]:[]);
}
function summary(){
  const st=state(); if(isLocal()) return summaryLocal(st);
  const {d,qs,steps}=build(st);
  const o=offersFor(d,st.g,st.gn,hereOf(st)),{items,generic,who}=o,fits=strengthFits(st,o),ap=appealOf(d,st.gn),scr=screenSummary(d,st),sl=schoolLines(d,st);
  const off=fits.order.map(i=>{const [t,b,p]=items[i];return "- "+(g=>g==="Offered"?"":g+": ")(itemTag(t,who[i],o.en[i][2],generic)[1])+b+fitText(fits.line[i],p);}).concat(fits.none?["- Strengths: "+fits.none]:[]);
  const lines=[
    "GT conversation notes",
    d.name+", "+gradeLabel(st.gr,"en")+(st.school||st.out?", "+(st.school||kindLabel(st)):""),
    "Prepared "+new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})+" with the GT Pathways Finder. District details checked "+d.checked+". Concept prototype, not an official MSDE or school system document.",
    "",
    "Maryland requires (COMAR 13A.04.07): identification by grade 3, multiple measures, results in writing, a written appeals process, universal screening that identifies at least 10 percent of students in each school system, a continuum of services, and annual public reporting of GT programs in the Local ESSA Consolidated Strategic Plan.",
    "",
    ...(st.out?["Not enrolled: "+(keptOf(st)?KEPT_ASK:outsideNote(d,st).text),""]:[]),"What the district lists:",...(st.out?["- "+OUT_SVC,"- "+OUT_WHO]:[]),...(generic?["- "+GENERAL_NOTE]:[]),...off,...(scr?["- Screening: "+scr]:[])
  ];
  lines.push(...planMore(d,st,o));
  if(ap) lines.push(...planAppeal("Appealing a decision",ap,appealDeadline(ap,st.appealDate,new Date(),st.s==="yes"),st,appealExtra(d,st.gn)));
  else lines.push("- Appeals: "+[appealGapText(d,st.gn),...appealExtra(d,st.gn)].join(" "));
  if((enOf(d).appeal||{}).only) lines.push(...planAppeal("Appealing an acceleration decision",d.appeal,appealDeadline(d.appeal,"",new Date(),true),st,[]));
  if(st.out) lines.push("- "+OUT_DATES);
  lines.push(...planDates(d,st,new Date(),"Date: "));
  const mE=((D_EN&&D_EN[st.d])||d).msde,enDay=v=>ymdLocal(v).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
  if(mE) lines.push("- School year (MSDE): first day "+enDay(mE.first)+", last day "+enDay(mE.last)+". Calendars can change, so check the school system's calendar.");
  lines.push("","Next steps:",...steps.map((x,i)=>(i+1)+". "+x),"","Questions:",...qs.map(x=>"- "+x));
  if(sl.length) lines.push("",st.k==="private"?"Private school:":"Your school:",...sl.map(x=>"- "+x));
  lines.push("","All contacts:");
  schoolContactLines(d,st).forEach(t=>lines.push("- "+t));
  contactRows(d,st).forEach(([k,v,e])=>{const t=contactPlain(v);if(t)lines.push("- "+ONE_LABEL(k,v,e)+": "+t);});
  if(mE&&mE.supt) lines.push("- Superintendent (MSDE): "+[contactPlain(mE.supt),officeAt(d,st,mE.addr)?"":mE.addr].filter(Boolean).join(", "));
  lines.push("","Links:");
  if(d.url) lines.push("- GT page: "+d.url);
  if(mE) lines.push("- MSDE school system page: "+mE.page);
  if(d.essa) lines.push("- ESSA plan"+(d.essaYear?" ("+d.essaYear+")":"")+": "+d.essa+(d.essaPage?"#page="+d.essaPage:""));
  return stuWords(lines.join("\n"));
}

/* ---------- letters ---------- */
function acceleratedSentence(d,gn){
  return splitSentences(fullTimeText(d,gn)+" "+screenFor(d,gn,null).rel).find(x=>{const g=gradesIn(x);return !/^(It|The pages we reviewed) /.test(x)&&/acceler/i.test(x.replace(/Accelerating Achievement|Accelerated Learning Programs/g,""))&&(!g.size||g.has(gn));})||"";   /* only a sentence about acceleration itself, not one about an office with the word in its name */
}
function schoolContactName(hit){
  if(!hit||!hit.note) return "";
  const m=hit.note.match(/^(?:[^:]*?\. )?(?:Accelerated and Enriched Instruction Support Teacher|GT teacher|GT lead|GAL lead|GT liaison|Learning Resource Teacher|GT contacts?|TAG coordinator|TAG contact|Advanced Academic Specialist|Advanced Academics facilitator|Advanced Academic Specialists?|Gifted and Talented coach|TAG teacher)s?:\s*((?:\b[A-Z]\.|\b(?:Dr|Jr|Sr|Mrs?|Ms)\.|[^,.(])+?)\s*(?:,|\.|\(|$)/i);
  return m&&/\s/.test(m[1].trim())?m[1].trim():"";   /* a last name alone is not enough to greet someone */
}
function openDateSentence(d,now,st){
  const x=(d.dates||[]).find(x=>dateFits(d,x,st)&&/nominat|referral|screening|identification/i.test(x.label)&&!/magnet/i.test(x.label)&&(!x.end||new Date(x.end)>=now));
  return x?dateEntry(x,now)[1]:"";
}
function fillLetterNames(t){
  const parent=($("l-parent")&&$("l-parent").value||"").trim().slice(0,MAXLEN.name),child=($("l-child")&&$("l-child").value||"").trim().slice(0,MAXLEN.name),contact=($("l-contact")&&$("l-contact").value||"").trim().slice(0,MAXLEN.name);
  if(child) t=t.split("[child's name]").join(child).split("[Child's name]").join(child);
  if(parent) t=t.split("[Your name]").join(parent);
  if(contact) t=t.split("[phone number or email]").join(contact);
  return t;
}
function possessive(n){return /s$/.test(n)?n+(/'s$/.test(n)?"":"'"):n+"'s";}   /* Prince George's stays as it is; Charles takes only the mark */
/* Who an appeal letter greets: the office or title alone, or a blank to fill in when the district names only itself or the school. */
function appealGreeting(to){
  const t=String(to||"").replace(/\s*[(,][\s\S]*$/,"").replace(/^(the|your (?:child|school)'s)\s+/i,"").trim();
  if(!t||/^(district|school)$/i.test(t)) return "[name]";
  return /^(school )?principal$/i.test(t)?"Principal":t;
}
/* The principal an appeal or an evaluation request is addressed to: only where the system sends appeals to the principal (the systems whose names
   we collected), the family named a school that matches one on our list, and that system's website names its principal. Otherwise null, and the letter keeps its general greeting.
   No Mr., Ms., or Dr.: "Dear Principal Lee" is right for everyone and guesses nothing. */
function principalOf(st,d){
  const plain=s=>s.toLowerCase().replace(/[.,'\u2019]/g,"").replace(/[-\/]/g," ").replace(/\bschool\b/g,"").replace(/\s+/g," ").trim();
  const q=plain(st.school||"");
  if(!q||!d.appeal||!/\bprincipal$/i.test(d.appeal.to||"")||!own(PRINCIPALS,st.d)) return null;
  const names=PRINCIPALS[st.d].names,k=Object.keys(names).find(n=>plain(n)===q);
  if(!k) return null;
  const [first,last]=names[k].split("|");
  return {full:first+" "+last,last:last.replace(/,? (Jr|Sr|II|III)\.?$/,"")};
}
/* A child with a learning difference or disability and no plan marked: the family may want an evaluation. */
function mayNeedPlan(st){return !st.c.includes("twoe")&&st.c.includes("ld");}
/* The letter the family's answers call for. */
function letterFor(st){return appealing(st)?"appeal":st.was&&!keptOf(st)?"records":st.c.includes("twoe")?"plan":mayNeedPlan(st)?"evaluation":st.s==="yes"?"services":"referral";}
/* The letters that make sense for what the family answered. Asking for screening is for a child this school system has not identified, services for one
   someone has, and records or a transfer for one identified somewhere else. */
function letterFits(type,st){return type==="referral"?!hereOf(st):type==="services"?st.s==="yes"||st.was:type==="records"?st.was&&!keptOf(st):type==="acceleration"?st.gn!==12:type==="plan"?!st.c.includes("ld"):true;}
let LETTER_OPTS=null;
/* Shows only the letters that fit. A letter the family edited is never taken away: its type stays in the list and the page says it no longer fits. */
function syncLetterTypes(st){
  const sel=$("letter-type"),now=sel.value;
  if(!LETTER_OPTS) LETTER_OPTS=[...sel.options];
  const keep=t=>letterFits(t,st)||own(APP.drafts,t)||APP.letterDirty&&t===APP.letterShown;
  const want=LETTER_OPTS.filter(o=>keep(o.value));
  if(want.length!==sel.options.length||want.some((o,i)=>o!==sel.options[i])) sel.replaceChildren(...want);
  if(!APP.letterDirty&&!keep(now)) APP.letterPicked=false;   /* the letter they picked no longer fits, and nothing they wrote is in it */
  sel.value=APP.letterPicked?now:letterFor(st);
}
const andList=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+", and "+a[a.length-1];
const PLAN_BLANK="[an IEP or a 504 plan]";
/* What the family marked under "Tell us more", in the letter's words. It only repeats what was marked and never replaces their own examples. */
const SEEING_TEXT={bored:"is bored or already knows the material",subject:"is far ahead in one subject",missed:"shows advanced ability"};
function seeingLines(st){
  const see=Object.keys(SEEING_TEXT).filter(k=>st.c.includes(k)).map(k=>SEEING_TEXT[k]),str=Object.keys(STRENGTH_LABEL).filter(k=>st.c.includes(k)).map(k=>STRENGTH_LABEL[k].toLowerCase());
  return [...(see.length?["[Child's name] "+andList(see)+"."]:[]),...(str.length?["Strengths: "+str.join("; ")+"."]:[])];
}
/* Questions a letter adds for what the family marked. */
function markedQuestions(st,keys,d){
  const T={transition:"[Child's name] moves up to a new school level next year. What screening or placement decisions come with that, and by what date?",
    fulltime:d&&d.fullTimeStatus!=="no"&&centerHTML(d,st.gn)?"How do families apply to the GT center, magnet, or selective programs at this grade, and by when?":"What is the most intensive GT service at this grade, and how are students chosen for it?",
    planTest:"[Child's name] has "+PLAN_BLANK+". Which of its accommodations will be used in testing?",
    planFit:"[Child's name] also has "+PLAN_BLANK+". How will that plan and GT services work together?",
    planKeep:"[Child's name] has "+PLAN_BLANK+". How will its supports continue?",
    el:"[Child's name] is an English learner. How will that be taken into account?"};
  return keys.filter(k=>st.c.includes(/^plan/.test(k)?"twoe":k)).map(k=>T[k]);
}
/* What the first step says to ask: whether the child was ever identified, or the results on file. A child whose grade has not been screened yet has none. */
function onFile(d,st){
  const s=enOf(d).scr;if(st.out||st.was||st.s==="yes"||s&&s.g&&s.g.length&&st.gn<=Math.min(...s.g)) return [];
  return [st.s==="unsure"?"Has [child's name] ever been screened or identified as gifted and talented? Please send me any results in writing.":"Which GT screening results do you have for [child's name], and can I see them in writing?"];
}
/* A date for a nomination that is open now, for a letter that is mostly about something else. */
function nominateNow(d,st,now){const o=st.out||hereOf(st)?null:liveDates(d,st,now).find(o=>o.e[0]==="Open now"&&NOMINATE_DATE.test(o.en));return o?["Your public dates say: "+o.e[1]+NOMINATE_ASK]:[];}
const NOMINATE_ASK=" Please accept this letter as my nomination of [child's name], and tell me if you need anything else.";
function outAsk(d,st,now){const o=st.out?dateStep(d,st,now):null;return o?["Your public dates say: "+o.e[1]+" Does this date apply to [child's name]?"]:[];}
/* Who at the school handles GT, where the school system names the job and not the person. */
const SCHOOL_ROLE={baltcity:"GAL lead",cecil:"GT coach",charles:"Learning Resource Teacher",dorchester:"GT liaison",princegeorges:"TAG coordinator"};
/* The school system's own words in a letter: the first sentences that fit in a few lines, and what the family wants to know about them. */
function quoteAsk(t,ask){const o=[];let n=0;for(const x of splitSentences(t)){if(o.length&&(n+x.length>300||o.length>=2)) break;o.push(x);n+=x.length;}return o.length&&o[0]?["","Your public materials say: "+o.join(" ")+" "+ask]:[];}
const numbered=a=>a.map((x,i)=>(i+1)+". "+x);
/* What the school system says about screening at this grade, for the letter that asks for it: not its appeal steps, and not that it has none. */
function letterScreening(d,st){
  const en=enOf(d),e=en.screeningS||[];
  return quoted(d,e.filter((x,i)=>{const r=en.fit.screening[i];return x&&!/appeal|policy index|accelerat|reconsider/i.test(x)&&!r.id&&!r.priv&&"wa".includes(r.kind)&&(!r.g||r.g.has(st.gn));})
    .map(x=>({x,k:SCREEN_ORDER.indexOf(en.fit.screening[e.indexOf(x)].kind)})).sort((a,b)=>b.k-a.k).map(o=>o.x).join(" "));
}
/* A letter quotes the school system, not us: "quote" in FIT holds what a sentence becomes there when our own remark is part of it. */
function quoted(d,t){const q=enOf(d).fit.quote;return splitSentences(t).map(x=>own(q,x)?q[x]:x).filter(Boolean).join(" ");}
function letterText(type,st,d){return fillLetterNames(letterDraft(type,st,d));}
function letterDraft(type,st,d){
  const now=new Date();
  const own1=st.priv>=0?PRIVATE.schools[st.priv][0]:st.privName||"[School name]";   /* only used for a private school child */
  const school=st.k==="private"?own1:st.school||"[School name]";
  const gl=gradeLabel(st.gr,"en"),home=st.k==="home";
  const now1=home?"homeschooled in "+gl:"in "+gl+(st.k==="private"?" at "+own1+", a private school":"");
  const now2=st.out?now1:"in "+gl+" at "+school;
  const who=coordName(d)||"[GT coordinator]";
  const sName=schoolContactName(schoolHit(d,st));
  const evalu=type==="evaluation",prin=type==="appeal"||evalu?principalOf(st,d):null,has=k=>st.c.includes(k);
  const ap=appealOf(d,st.gn),apE=d.appeal||{};
  const atSch=!st.out&&(type==="appeal"?!!ap&&SCHOOL_APPEAL.test(ap.to||""):true);   /* the letter goes to someone at the child's school, as Contact first says, and not to the school system's office */
  const offc=type==="appeal"&&!st.out&&ap&&!prin?appealGreeting(ap.to):"[name]";   /* the office an appeal goes to, when it names one */
  const appealTo=prin?prin.full:offc!=="[name]"?offc:"";
  const evalTo=st.out?SPED_OFFICE:"Principal";   /* MSDE's guide for parents: the principal or teacher at a public school, otherwise this director or office */
  const toName=evalu?(prin?prin.full:evalTo):type==="appeal"?(!prin&&atSch&&/^(teacher or principal|\[name\])$/i.test(offc)?(/^t/i.test(offc)?"[Teacher or principal's name]":"[Principal's name]"):appealTo.charAt(0).toUpperCase()+appealTo.slice(1)||coordName(d)||"[GT coordinator]"):sName||(st.out?coordName(d):"")||(own(SCHOOL_ROLE,st.d)&&contactRows(d,st).some(x=>x[2]==="At your school")?"["+SCHOOL_ROLE[st.d]+"'s name]":"[Principal or GT contact name]");
  const salut=sName||(st.out?coordName(d):"")||"[name]";
  const today=now.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
  const head=[(APP.aud==="student"?"[A parent or guardian should send this letter.]\n\n":"")+today,"",toName,...(atSch?[school]:[]),d.name,""];
  const close=["","You can reach me at [phone number or email].","","Thank you,","[Your name]"];
  let body=[];
  const contactLine="I would also like to know who at "+d.short+" I can contact with questions ("+who+" is listed as the district GT coordinator).",toCoord=toName===who;
  if(type==="services"){
    const its=offersFor(d,st.g,st.gn,true),lst=its.generic?[]:its.items.filter(x=>x[0]==="yes").map(x=>x[1]);
    const fit=!has("mismatch")?"Which other services could fit, and how are students placed in them?":(st.out?"[Child's name] needs more challenge than the current work gives.":"The current services do not match my child's needs.")+" Which other services could fit, and how are students placed in them?";
    if(keptOf(st)) body=["Subject: GT identification of [child's name], "+gl,"","Dear "+salut+",","",
      "[Child's name], currently "+now1+", was identified as gifted and talented by "+d.name+". I am writing to ask what that identification means while my child is not enrolled in your schools.",...seeingLines(st),"",
      "Please tell me:",...numbered(["Does the identification still count while [child's name] is not enrolled?","Which GT services, if any, are open to a child who is not enrolled in your schools?","If [child's name] enrolls, will the identification still count, or will new screening be needed?","How can I get copies of the identification letter and test results?",
        ...(has("mismatch")?["[Child's name] needs more challenge than the current work gives. What do you suggest?"]:[]),...outAsk(d,st,now),...markedQuestions(st,["transition","fulltime","planFit","el"],d)]),
      ...(toCoord?[]:["",contactLine])];
    else body=["Subject: GT services for [child's name], "+gl,"","Dear "+salut+",","",
      "[Child's name], currently "+now1+", has been identified as gifted and talented. I am writing to ask about services this year.",...seeingLines(st),"",
      "Please tell me:",...numbered([st.out?"Which GT services, if any, are open to a child who is not enrolled in your schools?":"Which GT services does [child's name] receive now, and how much time each week?",fit,"How and when are services reviewed, and how will I hear about progress?",
        ...markedQuestions(st,["transition","fulltime","planFit","el"],d)]),
      ...(lst.length&&!st.out?["","Your public materials list for this grade: "+lst.join("; ")+"."]:[]),
      ...(toCoord?[]:["",contactLine])];
  }else if(type==="plan"){
    const idd=st.s==="yes"?"[Child's name] has also been identified as gifted and talented.":st.was?"[Child's name] was also identified as gifted and talented at [previous school, district, or state].":st.s==="unsure"?"I am not sure whether [child's name] has been identified as gifted and talented.":"[Child's name] has not been identified as gifted and talented.";
    const who2="Who coordinates between GT staff and special education or 504 staff?";
    body=["Subject: GT services and the IEP or 504 plan for [child's name], "+gl,"","Dear "+salut+",","",
      "[Child's name], currently "+now1+", has "+PLAN_BLANK+". "+idd+" I am writing to ask how the plan and gifted and talented (GT) services can work together.",
      ...(st.out?[]:["","The Maryland State Department of Education says twice exceptional students, who qualify for GT and also have an IEP or 504 plan, \"are entitled to all G/T programs and services, as well as their mandated accommodations.\""]),"",
      "Please tell me:",...numbered([
        ...(st.out?[...(st.was?["Does the identification still count while [child's name] is not enrolled in your schools?"]:[]),"Which GT screening or services, if any, are open to a child who is not enrolled in your schools?","Which of the plan's accommodations would be used in any GT testing?",...outAsk(d,st,now)]
          :st.was?["Does that identification count here, and which records do you need?","Which of the plan's accommodations would be used in any new GT testing?","How will GT services and the plan's supports work together?"]
          :st.s==="yes"?["How do [child's name]'s GT services and the plan's supports work together now?","Can GT services be written into the plan?","Do the plan's accommodations apply in GT classes and in GT testing?"]
          :[...onFile(d,st),...nominateNow(d,st,now),"Which of the plan's accommodations will be used in GT screening and testing?","If [child's name] is identified, how will GT services and the plan's supports work together?"]),
        who2,...markedQuestions(st,["el"])]),
      ...(st.out?[]:["","Please share this letter with [child's name]'s IEP or 504 team."])];
  }else if(evalu){
    const again=has("twoe"),idd=st.s==="yes"?"[Child's name] has been identified as gifted and talented.":st.was?"[Child's name] was identified as gifted and talented at [previous school, district, or state].":"";
    body=["Subject: "+(again?"Request for a new evaluation of [child's name], ":st.out?"Request to evaluate [child's name] for special education, ":"Request to evaluate [child's name] for an IEP or 504 plan, ")+gl,"","Dear "+(prin?"Principal "+prin.last:st.out?"[name]":evalTo)+",","",
      again?"[Child's name], currently "+now1+", has "+PLAN_BLANK+". I am asking for a new evaluation to find out whether that plan still fits."
        :st.out?"I am asking the school system to evaluate [child's name], currently "+now1+", for special education. I am concerned that a disability may be affecting my child's learning."
        :"I am asking the school to evaluate [child's name], currently "+now1+", for an IEP or a 504 plan. I am concerned that a disability may be affecting my child's learning. If the two evaluations are separate, please treat this letter as my request for both.",
      ...(idd?[idd]:[]),(st.k==="home"?"I":"At home and in class I")+" am seeing: [two or three specific examples].",
      ...(again?[]:["","Maryland's guide to the special education process says school systems must look for, identify, and evaluate children who need special education, including "+(st.k==="home"?"children who are home schooled.":st.k==="private"?"children in private schools.":"children \"suspected of having a disability even though they are passing from grade to grade.\"")]),"",
      "Please tell me:",...numbered(["What are the next steps, and when can we meet?","Which consent forms do I need to sign, and when will testing be finished?","If you decide not to evaluate, what are the reasons? Please send them to me in writing.",
        ...(st.out&&!again?["Is a 504 plan or other support open to a child who is not enrolled in your schools?"]:[]),...markedQuestions(st,["el"])])];
  }else if(type==="referral"){
    const seen=seeingLines(st);
    body=["Subject: Request for GT screening or referral for [child's name], "+gl,"","Dear "+salut+",","",
      "I am writing to ask that [child's name], currently "+now2+", be considered for gifted and talented identification.",
      ...seen,(seen.length?"For example, "+(home?"I":"at home and in class I"):home?"I":"At home and in class I")+" am seeing: [two or three specific examples].","",
      (st.out?"":"Maryland's rules (COMAR 13A.04.07) call for identification using multiple measures and for results to be shared in writing. ")+"Please tell me:",
      ...numbered([...onFile(d,st),st.out?"Which screening or referral steps are open to a child who is not enrolled in your schools, and by what dates?":late(d,st)?"Can a student in this grade still be identified, and which steps and dates apply?":"Which screening or referral steps apply to my child, and by what dates?","Which measures will be used?","When can I expect the results in writing?",...outAsk(d,st,now),
        ...markedQuestions(st,["planTest","el","transition","fulltime"],d)]),
      ...(st.out&&outsideNote(d,st).found?quoteAsk(quoted(d,outsideNote(d,st).text),"What should I send, and by when?"):[]),
      ...(nominateNow(d,st,now).length?["",...nominateNow(d,st,now)]:!st.out&&openDateSentence(d,now,st)?["","Your public dates say: "+openDateSentence(d,now,st)+(NOMINATE_DATE.test(openDateSentence(d,now,st))?" How do I take part?":" Will [child's name] be tested, and when will I get the results?")]:[]),
      ...(!st.out?quoteAsk(letterScreening(d,st),"How does that apply to [child's name]?"):[]),
      "","If a parent referral form is needed, please send it to me."+(toCoord?"":" "+contactLine)];
  }else if(type==="appeal"){
    const a=ap||{}, dl=ap?appealDeadline(a,st.appealDate,now):null;
    body=["Subject: Appeal of "+(st.s==="yes"?"a GT decision":"the GT identification decision")+" for [child's name]","","Dear "+(prin?"Principal "+prin.last:/^\[/.test(toName)?"[name]":toName)+",","",
      "I am appealing a decision about [child's name], who is "+now2+". The decision is dated "+(/^\d{4}-\d{2}-\d{2}$/.test(st.appealDate||"")&&!oddDate(st.appealDate,now)?ymdLocal(st.appealDate).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}):"[date of decision letter or meeting]")+". I disagree because [your reason].",
      ...(ap&&st.out?["The appeal steps "+d.short+" publishes are for its own students. [Child's name] does not attend your schools, so please tell me where this appeal should go and by what date."]:ap&&a.meet&&a.days?["The school principal and team reviewed the decision and met with me on [date of the meeting]. Under "+possessive(d.short)+" process, I have "+a.days+" "+(a.unit||"days")+" from that meeting to appeal in writing to "+a.to+"."]:ap&&a.meet?["Under "+possessive(d.short)+" process, an appeal starts with an informal conference with the teacher or principal. When can we meet?"]:ap?["Under "+possessive(d.short)+" process, appeals go to "+(a.to||"the school").replace(/^your child's/,"the").replace(/^your school's/,"the school's")+(a.how?(/^an? /.test(a.how)?", starting with ":", ")+a.how:"")+"."+(dl&&dl.date&&a.days&&!dl.open?" I understand the deadline is "+fmtDate(dl.date)+
        ".":a.days?" I understand the deadline is "+a.days+" "+(a.unit||"days")+" from "+(a.from||"the decision").replace("your child's","the")+".":"")]:[(apE.only?"The appeal steps I found online are for acceleration decisions only":apE.grades?"The appeal steps I found online are for grades "+apE.grades[0]+" to "+apE.grades[apE.grades.length-1]+" only":"I could not find "+possessive(d.short)+
        " appeals steps online")+", so please tell me in writing how to appeal and by what date."]),
      ...(ap&&/\bform\b/i.test((a.to||"")+" "+(a.how||""))?["I know that the appeal also needs your form. Please tell me if anything in it is missing."]:[]),
      "I am including "+(a.include?a.include.replace(/, but not .*$/,"").replace(/^a reason and /,""):"[new information such as work samples or outside testing]")+".","",
      "Please also send me in writing:","1. The measures and scores that were used.","2. The reason for the decision.","3. The next step and its deadline."];
  }else if(type==="records"){
    const more=[...(has("mismatch")?[(st.out?"[Child's name] needs more challenge than the current work gives.":"The current services do not match my child's needs.")+" Which services could fit, and how are students placed in them?"]:[]),...markedQuestions(st,["transition","fulltime","el"],d)];
    body=["Subject: Transfer of GT identification for [child's name]","","Dear "+salut+",","",
      "[Child's name] was identified or served as gifted and talented at [previous school, district, or state] and is now "+now2+".",...seeingLines(st),
      "I am gathering the identification letter, test results, and service plans from there.","",
      "Please tell me:",...numbered([st.out?"Does that identification count while [child's name] is not enrolled in your schools?":"Does that identification count here, or will new screening be needed?","Which records do you need, and where should I send them?",
        st.out?"Which GT services, if any, are open to a child who is not enrolled in your schools?":"How can services start without a gap?",...outAsk(d,st,now),...more]),
      ...(has("twoe")?["","[Child's name] also has "+PLAN_BLANK+", so please tell me which records you need for that plan too."]:[]),
      ...(transferFor(d,st.gn)&&!st.out?quoteAsk(quoted(d,transferFor(d,st.gn)),"What do I still need to send or do?"):[])];
  }else{
    const ac=acceleratedSentence(d,st.gn);
    body=["Subject: Request for an acceleration review for [child's name]","","Dear "+salut+",","",
      "I am asking for a review of [subject or whole grade] acceleration for [child's name], currently "+now1+".",...seeingLines(st),
      "The evidence I can share includes [work samples, assessment results, teacher comments].","",
      "Please tell me:",...numbered(["What steps and forms are involved, and who decides?","What evidence is needed and by what date?","Whether there is a trial period, and how it is reviewed.",...markedQuestions(st,["planKeep"])]),
      ...(ac&&!st.out?quoteAsk(quoted(d,ac),"How does that apply to [child's name]?"):[])];
  }
  return [...head,...body,...close].join("\n");
}
/* What the letter on the page was written from: the draft before names are filled in, without today's date. An edited letter is never overwritten;
   the notice shows only when a new letter from the family's answers would really read differently. */
function letterSource(type,st,d){return type+"\n"+letterDraft(type,st,d).replace(/^(\[A parent[^\n]*\n\n)?[^\n]*\n/,"$1");}
function letterNotes(type,st,d){
  const prin=(type==="appeal"||type==="evaluation")&&!!principalOf(st,d),n=$("letter-src-note"),quoted=(type==="plan"&&!st.out)||(type==="evaluation"&&!st.c.includes("twoe"));
  $("letter-name-note").hidden=!prin;
  const p=[];
  if(type==="evaluation"){
    p.push(esc(tr("The state's guide says this request goes to the principal or teacher at a public school. For a child who isn't enrolled in one, it goes to the school system's special education director or Child Find office.")));
    if(st.k==="private") p.push(esc(tr("The state says families who plan to stay in a private school usually ask the school system where that school is located, and that the choice is always the family's.")));
  }
  if(quoted) p.push(esc(tr("This letter uses the state's words from:"))+" "+(type==="plan"?extLink(MSDE_GT_FAQ,esc(tr("MSDE Gifted and Talented FAQ"))):extLink(MSDE_SPED_GUIDE,esc(tr("Special Education Process, the state's guide for parents")))));
  if(type==="evaluation"){
    if(st.out) p.push(extLink(MSDE_SPED_DIRECTORS,esc(tr("Special education director for each school system"))));
    p.push(extLink(MSDE_SPED,esc(tr("MSDE special education page, with guides in other languages"))));
  }
  setHTML(n,p.map(x=>"<p>"+x+"</p>").join("")); n.hidden=!p.length;
}
/* A text box prints only the lines it shows, so print uses this copy of the whole letter. */
function syncPrintLetter(){$("letter-print").textContent=$("letter-text").value;}
function refreshLetter(force){
  const ta=$("letter-text"),st=state(),type=$("letter-type").value;
  if(!own(D,st.d)) return;   /* no school system chosen, or it was left out of the data: there is no letter to write yet */
  const d=forGrade(enOf(D[st.d]),st.gn,movedOf(st)),src=inEnglish(()=>letterSource(type,st,d));
  letterNotes(type,st,d);
  if(APP.letterDirty&&!force){$("letter-stale").hidden=src===APP.letterFor&&letterFits(type,st);return;}
  ta.value=inEnglish(()=>letterText(type,st,d));syncPrintLetter();
  APP.letterDirty=false; APP.letterFor=src; APP.letterShown=type; delete APP.drafts[type]; $("letter-stale").hidden=true;
}
/* The family picked another type of letter. A letter they edited is kept and comes back when they pick its type again. */
function letterTypeChanged(){
  const type=$("letter-type").value,was=APP.letterShown;
  APP.letterPicked=true;
  if(APP.letterDirty&&was) APP.drafts[was]={text:$("letter-text").value,src:APP.letterFor};
  const kept=own(APP.drafts,type)?APP.drafts[type]:null;
  if(!kept){APP.letterDirty=false;refreshLetter(true);return;}
  $("letter-text").value=fillLetterNames(kept.text);APP.letterFor=kept.src;APP.letterShown=type;APP.letterDirty=true;refreshLetter(false);
}
function nameFieldsChanged(){
  if(APP.letterDirty){$("letter-text").value=fillLetterNames($("letter-text").value);return;}
  refreshLetter(true);
}

/* ---------- copy, download, calendar, correction ---------- */
function motion(){return window.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth";}
/* after a school system is picked from elsewhere on the page, land on the next unanswered question, or on the results */
function showResults(){const st=document.querySelector('input[name="status"]:checked')||document.querySelector('input[name="status"]');
  const h=!$("grade").value?$("grade"):!st.checked?st:$("r-title");h.scrollIntoView({behavior:motion(),block:"center"});h.focus({preventScroll:true});}
function toast(msg,keep){const t=$("toast");t.textContent=msg;clearTimeout(APP.toastTimer);APP.toastTimer=setTimeout(()=>{t.textContent="";},keep||t.textContent.length>60?9000:3000);}
function showManual(text){const ta=$("manual-text");ta.value=text;$("manual").hidden=false;ta.focus();ta.select();}
function legacyCopy(t){
  const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.position="fixed";a.style.opacity="0";document.body.append(a);a.select();
  let ok=false;try{ok=document.execCommand("copy")===true;}catch(e){ok=false;}
  a.remove();return ok;
}
const PII_WARN="Copied. This includes names you typed. Other apps on this device may read the clipboard. Use Download or Print instead on a shared device.";
function hasNames(){return ["l-parent","l-child","l-contact"].some(id=>$(id)&&$(id).value.trim());}

/* ---------- errors: recorded and explained, never silent ----------
   reportError keeps a short list (messages only, no names or typed text) that "Copy diagnostics" puts on the clipboard.
   guard() wraps an event handler so a failure shows a clear message; exclusive() ignores a second click while the first is still working. */
function reportError(where,e){
  try{console.error(where,e);}catch(_){}
  const msg=String(e&&e.message?e.message:e).replace(/\s+/g," ").slice(0,160);
  APP.errors.push(where+": "+msg); if(APP.errors.length>20) APP.errors.shift();
  const b=document.getElementById("diag"); if(b) b.hidden=false;
}
function failedAction(where,e){reportError(where,e);toast(tr("That did not work. Reload the page and try again. If it keeps happening, use Copy diagnostics at the bottom of the page."),true);}
function guard(where,fn){return function(...args){try{const r=fn.apply(this,args);if(r&&typeof r.then==="function")return r.catch(e=>{failedAction(where,e);});return r;}catch(e){failedAction(where,e);}};}
function exclusive(key,fn){return async function(...args){if(APP.busy[key])return;APP.busy[key]=true;try{return await fn.apply(this,args);}finally{APP.busy[key]=false;}};}
function currentDistrict(){const k=$("district").value;return own(D,k)?D[k]:null;}
function chooseFirst(){toast(tr("Choose your school system first."));}
function diagnosticsText(){
  let st={};try{st=state();}catch(e){}
  return ["GT Pathways Finder diagnostics (no personal details)","Tool version: "+TOOL_VERSION,"Language: "+APP.lang+", audience: "+APP.aud,"School system: "+(st.d||"none")+
    ", grade: "+(st.gr||"none"),"Data warnings: "+DATA_WARNINGS.length,"Errors:"].concat(APP.errors.length?APP.errors:["none recorded"]).join("\n");
}
window.addEventListener("error",e=>{reportError("page",e.error||e.message);});
window.addEventListener("unhandledrejection",e=>{reportError("promise",e.reason);});
async function copyText(t,okMsg,noNamesWarning){
  if(hasNames()&&!noNamesWarning) okMsg=tr(PII_WARN);
  $("manual").hidden=true;
  try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(t);toast(okMsg||tr("Copied"));return true;}}catch(e){}
  if(legacyCopy(t)){toast(okMsg||tr("Copied"));return true;}
  toast(tr("Your browser blocked copying. The text is below."),true);showManual(t);return false;
}
function copySummary(){return copyText(summary());}
function startOver(){
  $("k-public").checked=true;kindChanged();
  $("zip").value="";$("school").value="";$("grade").value="";$("appeal-date").value="";$("compare").value="";
  document.querySelectorAll('input[name="status"]').forEach(r=>{r.checked=false;});
  document.querySelectorAll("#f .checks input").forEach(c=>{c.checked=false;});
  $("district").value="";APP.sys="";APP.again=false;
  ["l-parent","l-child","l-contact"].forEach(id=>{$(id).value="";});$("letter-text").value="";$("letter-stale").hidden=true;
  $("f").classList.remove("collapsed");APP.letterPicked=false;APP.letterDirty=false;APP.drafts={};
  $("district").dispatchEvent(new Event("change",{bubbles:true}));
  window.scrollTo(0,0);$("k-public").focus();
}
function slug(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
function saveFile(name,parts,type,textIfBlocked){
  try{
    const url=URL.createObjectURL(new Blob(parts,{type}));
    const a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    toast(tr("Downloaded"));return true;
  }catch(e){
    toast(tr("The download did not start. The text is below so you can copy it into a document yourself."),true);showManual(textIfBlocked);return false;
  }
}
/* ---------- minimal Word (.docx) writer: no libraries, plain paragraphs, stored zip ---------- */
const CRC_T=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
function crc32(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC_T[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
function zipStore(files){
  const enc=new TextEncoder(),parts=[],cd=[];let off=0;
  const u16=n=>[n&255,(n>>>8)&255],u32=n=>[n&255,(n>>>8)&255,(n>>>16)&255,(n>>>24)&255];
  files.forEach(([name,text])=>{
    const nb=enc.encode(name),db=enc.encode(text),crc=crc32(db);
    const lh=new Uint8Array([0x50,0x4b,3,4,20,0,0,8,0,0,0,0,0,0,...u32(crc),...u32(db.length),...u32(db.length),...u16(nb.length),0,0]);
    parts.push(lh,nb,db);
    cd.push(new Uint8Array([0x50,0x4b,1,2,20,0,20,0,0,8,0,0,0,0,0,0,...u32(crc),...u32(db.length),...u32(db.length),...u16(nb.length),0,0,0,0,0,0,0,0,0,0,0,0,...u32(off)]),nb);
    off+=lh.length+nb.length+db.length;
  });
  const cdSize=cd.reduce((a,x)=>a+x.length,0);
  const end=new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...u16(files.length),...u16(files.length),...u32(cdSize),...u32(off),0,0]);
  const all=parts.concat(cd,[end]),out=new Uint8Array(all.reduce((a,x)=>a+x.length,0));let p=0;
  all.forEach(x=>{out.set(x,p);p+=x.length;});
  return out;
}
function xmlEsc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"");}
function docxParagraph(line,first,plan){   /* plan: headings are any line that ends in a colon, and a right to left language runs right to left */
  const rtl=plan&&RTL_LANGS.has(APP.lang),bidi=rtl?"<w:bidi/>":"";
  const run=(t,b,sz)=>'<w:r><w:rPr>'+(b?'<w:b/>'+(rtl?'<w:bCs/>':''):'')+(sz?'<w:sz w:val="'+sz+'"/>'+(rtl?'<w:szCs w:val="'+sz+'"/>':''):'')+(rtl?'<w:rtl/>':'')+'</w:rPr><w:t xml:space="preserve">'+xmlEsc(t)+'</w:t></w:r>';
  if(!line.trim()) return '<w:p/>';
  if(first) return '<w:p><w:pPr>'+bidi+'<w:spacing w:after="120"/></w:pPr>'+run(line,true,32)+'</w:p>';
  const m=line.match(/^(- |\d+\. )(.*)$/);
  if(m){const label=m[1]==="- "?"•":m[1].trim();
    return '<w:p><w:pPr><w:tabs><w:tab w:val="left" w:pos="360"/></w:tabs>'+bidi+'<w:spacing w:after="60"/><w:ind w:left="360" w:hanging="360"/></w:pPr>'+run(label)+'<w:r><w:tab/></w:r>'+run(m[2])+'</w:p>';}
  if((plan?/^.{2,120}:$/:/^[A-Z][^.!?]{0,58}:$/).test(line.trim())) return '<w:p><w:pPr><w:keepNext/>'+bidi+'<w:spacing w:before="160" w:after="60"/></w:pPr>'+run(line,true)+'</w:p>';
  return '<w:p><w:pPr>'+bidi+'<w:spacing w:after="120"/></w:pPr>'+run(line)+'</w:p>';
}
function makeDocx(text,titled){
  const lines=String(text).replace(/\r\n?/g,"\n").split("\n");
  const body=lines.map((l,i)=>docxParagraph(l,titled&&i===0,titled)).join("");
  const ns='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const head='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  return zipStore([
    ["[Content_Types].xml",head+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
      '<Default Extension="xml" ContentType="application/xml"/>'+
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'+
      '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>'],
    ["_rels/.rels",head+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
    ["word/_rels/document.xml.rels",head+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ["word/styles.xml",head+'<w:styles '+ns+'><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/></w:rPr></w:rPrDefault>'+
      '<w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults></w:styles>'],
    ["word/document.xml",head+'<w:document '+ns+'><w:body>'+body+'<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>']
  ]);
}
function downloadDocx(name,text,titled){return saveFile(name,[makeDocx(text,titled)],"application/vnd.openxmlformats-officedocument.wordprocessingml.document",text);}
function foldLine(line){   /* a calendar line may hold 75 bytes; the rest continues on lines that start with a space */
  const enc=new TextEncoder();let out="",n=0;
  for(const ch of line){const b=enc.encode(ch).length;if(n+b>74){out+="\r\n ";n=1;}out+=ch;n+=b;}
  return out;
}
function icsEscape(s){return String(s).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n?|\n/g,"\\n");}
function ymd(dt){return dt.getFullYear()+String(dt.getMonth()+1).padStart(2,"0")+String(dt.getDate()).padStart(2,"0");}
function calendarEvents(st){
  const d=forGrade(D[st.d],st.gn,movedOf(st)),now=new Date(),ev=[],loc=isLocal();
  datesShown(d,st).forEach(({x,f})=>{
    const y=enOf(d).dates[d.dates.indexOf(x)]||x,t0=startOfDay(now),title=d.short+": "+ifId(f)+x.label,out=st.out?tr(OUT_DATES)+" ":"",whole=dateEntry(x,now)[1]+morePlain(x),
      vague=t=>!!t&&!/\d,/.test(t),   /* "April 2027": no exact day is published */
      add=(v,month,words,note)=>{const q=new Date(v);let day=q;if(month){const one=new Date(q.getFullYear(),q.getMonth(),1);day=one<t0?t0:one;}
        if(q>=now&&!ev.some(o=>o.x===x&&+startOfDay(o.date)===+startOfDay(day))) ev.push({x,date:day,title:title+(loc?"":words),note:out+(loc||x.due||x.news||x.noEnd?whole:note+(month?".":""))+(month&&!loc&&!x.noEnd?" No exact day is published, so ask the school.":"")});};
    if(x.end){const m=x.noEnd||vague(y.endText);add(x.end,m,x.noEnd||x.news?"":x.due?": due":m?" ("+(y.startText===y.endText?"":"closes in ")+x.endText+")":" closes",x.endText||"");}   /* the 1st, so there is time to ask */
    if(x.start&&!x.news&&new Date(x.start)>=now){const m=vague(y.startText);add(x.start,m,m?" (opens in "+x.startText+")":" opens",x.startText||"");}
  });
  const ap=appealOf(d,st.gn);   /* only for a family with a decision in hand */
  if(ap&&appealing(st)){const dl=appealDeadline(ap,st.appealDate,now);if(dl.date&&dl.date>=startOfDay(now))ev.push({date:dl.date,title:d.short+": "+(loc?tr("Appealing a decision"):"appeal deadline"),note:dl.text});}
  return ev;
}
function makeICS(events){
  const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
  const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//GTAC Student Family Subcommittee//GT Pathways Finder//EN","CALSCALE:GREGORIAN"];
  events.forEach((e,i)=>{
    const end=new Date(e.date.getFullYear(),e.date.getMonth(),e.date.getDate()+1);
    lines.push("BEGIN:VEVENT","UID:gt-pathways-"+ymd(e.date)+"-"+i+"@gtac.local","DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+ymd(e.date),"DTEND;VALUE=DATE:"+ymd(end),"SUMMARY:"+icsEscape(e.title),
      "DESCRIPTION:"+icsEscape(e.note+(isLocal()?"":" Check the district page to confirm.")),"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+icsEscape(e.title),"TRIGGER:-P7D","END:VALARM","END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n")+"\r\n";
}
function downloadCalendar(){
  const d=currentDistrict(); if(!d){chooseFirst();return;}
  const st=state(),ev=calendarEvents(st);
  if(!ev.length){toast(tr("There are no dates to add for this grade. Ask the school for its deadlines."));return;}
  const text=makeICS(ev);return saveFile("gt-dates-"+slug(d.short)+".ics",[text],"text/calendar",text);
}
function reportMessage(){
  const st=state(),d=currentDistrict();
  return {subject:"GT Pathways Finder correction"+(d?": "+d.name:""),body:["District: "+(d?d.name:"(not chosen yet)"),"Grade: "+gradeLabel(st.gr,"en"),"Tool version: "+TOOL_VERSION,
    "Details checked: "+(d?d.checked:ALL_CHECKED),"","What is wrong or missing:","[describe it]","","Where the correct information is (link):","[link]","",
    "Please do not include your child's name or other personal details."].join("\n")};
}
function reportCorrection(){
  const m=reportMessage();
  if(CORRECTIONS_EMAIL){
    location.href="mailto:"+CORRECTIONS_EMAIL+"?subject="+encodeURIComponent(m.subject)+"&body="+encodeURIComponent(m.body);
    return;
  }
  copyText(m.subject+"\n\n"+m.body,tr("Correction message copied. Paste it into an email to the GTAC Student/Family Subcommittee."));
}

/* ---------- all 24 at a glance ---------- */
function appealCell(d){
  const a=d.appeal,e=enOf(d).appeal||{};
  if(e.only) return tr("Acceleration decisions only");
  if(appealsGap(d)) return tr("Not found");
  let t;
  if(a&&a.days) t=trf("Yes, {n} {u}",{n:a.days,u:a.unit?tr(a.unit):tr("days")});
  else if(a&&a.recurring) t=tr("Yes, set dates each year");
  else t=tr("Yes, no deadline");
  return t+(e.grades?" ("+trf("Grades {a} to {b}",{a:e.grades[0],b:e.grades[e.grades.length-1]})+")":"");
}
function hasDeadline(d){const a=d.appeal;return !!(a&&(a.days||a.recurring)&&!appealsGap(d));}
function hasSchoolContacts(d){return (enOf(d).schools||[]).some(x=>x&&x.note&&/contact|lead|teacher|coordinator|facilitator|liaison/i.test(x.note));}
const LEVEL_RANK={detailed:0,partial:1,limited:2};
function rowInfo(k){
  const d=D[k];
  return {k,d,name:d.name,level:LEVEL_RANK[d.level],ft:{yes:0,selective:1,no:2}[d.fullTimeStatus],appeals:appealsGap(d)?1:0,essa:d.essa?0:1,ident:d.identified?d.identified.pct:-1,coord:coordName(d),
    screen:(d.scr&&d.scr.g.length)?Math.min.apply(null,d.scr.g):99,xfer:d.transfer?0:1,dts:-((d.dates||[]).length)};
}
function renderAllIfOpen(){if($("all-block").open)renderAll();else APP.tableStale=true;}   /* a closed section is rebuilt when it is opened */
function renderAll(){
  APP.tableStale=false;
  const t=$("all-table");const refocus=t.contains(document.activeElement)?document.activeElement.dataset.sort:null;t.replaceChildren();
  const cols=[["name","School system name","School system"],["ft","Center, magnet, or selective","Center, magnet, or selective"],["screen","Screening grades","Screening grades"],["appeals","Appeals published","Appeals published"],["xfer",
    "Transfer steps","Transfer steps"],["dts","Dates listed","Dates listed"],["essa","ESSA plan","ESSA plan"],["ident","Identified","Identified"],["coord","GT coordinator","GT coordinator"]];
  const head=el("tr");
    cols.forEach(([key,label])=>{const th=el("th");th.setAttribute("scope","col");const on=APP.sortKey===key;if(on)th.setAttribute("aria-sort",APP.sortDir>0?"ascending":"descending");
    const b=el("button");b.type="button";b.dataset.sort=key;b.textContent=tr(label);b.setAttribute("aria-describedby","desc-sort");
    if(on){const arrow=el("span");arrow.setAttribute("aria-hidden","true");arrow.textContent=APP.sortDir>0?" ▲":" ▼";b.append(arrow);}
    b.addEventListener("click",()=>{if(APP.sortKey===key)APP.sortDir=-APP.sortDir;else{APP.sortKey=key;APP.sortDir=1;}renderAll();});
    th.append(b);head.append(th);});
  const ss=$("f-sort");ss.replaceChildren();cols.forEach(([key,label])=>{const o=el("option");o.value=key;o.textContent=trf("Sort by {c}",{c:tr(label)});ss.append(o);});ss.value=APP.sortKey;ss.setAttribute("aria-label",trf("Sort by {c}",{c:tr((cols.find(c=>c[0]===APP.sortKey)||cols[0])[1])}));
  {const th=el("th","",'<span class="sr-only">'+esc(tr("Open"))+'</span>');th.setAttribute("scope","col");head.append(th);}
  const thead=el("thead");thead.append(head);t.append(thead);
  let rows=Object.keys(D).map(rowInfo);
  if($("f-ft").checked) rows=rows.filter(r=>r.d.fullTimeStatus!=="no");
  if($("f-appeal").checked) rows=rows.filter(r=>!r.appeals);
  if($("f-essa").checked) rows=rows.filter(r=>r.d.essa);
  if($("f-deadline").checked) rows=rows.filter(r=>hasDeadline(r.d));
  if($("f-xfer").checked) rows=rows.filter(r=>r.d.transfer);
  if($("f-dates").checked) rows=rows.filter(r=>(r.d.dates||[]).length>0);
  if($("f-school").checked) rows=rows.filter(r=>hasSchoolContacts(r.d));
  const sg=$("f-grade").value; if(sg!==""){const gn=Number(sg);rows=rows.filter(r=>r.d.scr&&r.d.scr.g.includes(gn));}
  rows.sort((a,b)=>{const x=a[APP.sortKey],y=b[APP.sortKey];return (typeof x==="string"?COLL.compare(x,y):x-y)*APP.sortDir||COLL.compare(a.name,b.name);});
  const tb=el("tbody");
  rows.forEach(r=>{
    const tr_=el("tr");
    const essa=safeUrl(r.d.essa);
    const cells=[r.d.name,ftLabel(r.d),r.d.scr?scrText(r.d):tr("Not found"),appealCell(r.d),r.d.transfer?tr("Yes"):tr("Not found"),(r.d.dates||[]).length?String((r.d.dates||[]).length):tr("Not found"),null,r.d.identified?r.d.identified.pct+"%":tr("Not found"),r.coord];
    cells.forEach((c,i)=>{
      const td=el(i===0?"th":"td");if(i===0)td.setAttribute("scope","row");td.setAttribute("data-l",tr(cols[i][1]));
      if(i===6&&essa) setHTML(td,extLink(essa,esc(tr("Link"))));
      else td.textContent=i===6?tr("Not found"):String(c==null?"":c);
      tr_.append(td);
    });
    const td=el("td");const b=el("button");b.textContent=tr("Open");b.type="button";b.className="open";b.setAttribute("aria-label",tr("Open")+" "+r.d.name);b.addEventListener("click",
      ()=>{if($("district").value!==r.k){$("district").value=r.k;districtChanged(false);}APP.touched=true;syncControls();refreshSchools();safeRender();showResults();});td.append(b);tr_.append(td);
    tb.append(tr_);
  });
  t.append(tb);
  $("all-count").textContent=trf("{n} of 24 school systems shown.",{n:rows.length});
  if(refocus){const b=t.querySelector('button[data-sort="'+refocus+'"]');if(b)b.focus();}
}

/* ---------- language, audience, static text ---------- */
const STATIC=[];
/* Regions the page rewrites itself carry data-dyn in the markup, so static text collection skips them. */
const DYN_SEL="[data-dyn],[data-nt],[data-rich],script,style,noscript,textarea";
function collectStatic(){
  const w=document.createTreeWalker(document.querySelector(".wrap"),NodeFilter.SHOW_TEXT);
  let n;
  while((n=w.nextNode())){
    const raw=n.nodeValue; if(!raw.trim()) continue;
    const p=n.parentElement; if(!p||p.closest(DYN_SEL)) continue;
    const m=raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    STATIC.push({n,pre:m[1],core:m[2],post:m[3]});
  }
  document.querySelectorAll("[aria-label]").forEach(e=>{if(!e.closest("[data-nt]"))e.dataset.al=e.getAttribute("aria-label");});
}
const LAW_REC=[6,9,10];   /* the points in "law" that Maryland recommends and does not require, in every language: they go under their own heading */
function applyStatic(){
  STATIC.forEach(o=>{o.n.nodeValue=o.pre+tr(o.core)+o.post;});
  document.querySelectorAll("[data-al]").forEach(e=>e.setAttribute("aria-label",tr(e.dataset.al)));
  document.querySelectorAll("[data-rich]").forEach(e=>{
    const k=e.dataset.rich,sk=k+"_student",stu=studentMode();
    setHTML(e,(stu&&(isLocal()?richOf(APP.lang,sk):RICH.en[sk]))||richOf(APP.lang,k)||RICH.en[k]);
  });
  $("law-rec").replaceChildren(...[...$("law-list").children].filter((x,i)=>LAW_REC.includes(i)));
  document.documentElement.lang=langInfo(APP.lang)[2];document.documentElement.dir=RTL_LANGS.has(APP.lang)?"rtl":"ltr";
  {const mt=$("mt-note");if(mt){mt.hidden=!isLocal();mt.textContent=isLocal()?tr("This translation was made by a machine and has not been reviewed by a person. If anything differs from the English page, rely on the English page."):"";}}
}
function renderResources(){
  setHTML($("resources-list"),RESOURCES.filter(r=>safeUrl(r[1])).map(([t,u,dsc])=>H`<li>${raw(extLink(safeUrl(u),esc(tr(t))))}<span>${tr(dsc)}</span></li>`).join(""));
}
async function switchLanguage(l){
  /* fetch the language's file if it is not loaded yet, then draw the page in it. If the file cannot be had the page stays in English and says so. */
  const ok=await ensureLang(l);
  if(!ok){APP.lang="en";$("lang").value="en";if(l!=="en") toast("This language could not be loaded, so the page is showing English. Reload to try again.");l="en";}
  else if($("lang").value!==l) return;   /* the person chose another language while this one loaded; that choice draws the page */
  setLanguage(l);
}
function setLanguage(l,keepAud){
  APP.lang=l;APP.applied=l;
  const a=$("audience");
  a.disabled=false;a.closest("label").hidden=false;if(!keepAud)APP.aud=a.value;
  applyDistrictLanguage(APP.lang);
  buildGradeOptions();applyStatic();syncDropdownLabels();renderResources();renderAllIfOpen();
  $("build").textContent=onePeriod(tr("District details checked")+" "+tr(ALL_CHECKED)+".")+" "+
    tr("This page does not save or send what you select or type; the web address may record only your school system, your private school if you choose one, and your language.")+" "+
    (ANALYTICS?tr("The site uses Cloudflare Web Analytics to count visits and measure page speed. Cloudflare says it sets no cookies and does not track individual visitors."):tr("It loads no outside fonts or scripts."))+
    " "+(OFFICIAL_URL?tr("Official copy:")+" "+OFFICIAL_URL:tr("Check with the GTAC subcommittee that you have the current version."));
  const dw=$("data-warn");if(dw){dw.hidden=!DATA_WARNINGS.length;dw.textContent=DATA_WARNINGS.length?tr("Some school system details could not be loaded correctly and were left out. Please check with your school system."):"";}
  refreshSchools();syncControls();zipNote();
  safeRender();
}

/* ---------- controls and URL state (district, grade, comparison, language only) ---------- */
function syncControls(){
  const locked=!own(D,$("district").value);
  syncKind();
  $("f").classList.toggle("locked",locked);renderNear();
  {const pg=$("progress");if(pg){const pv=kindOf()==="private",m=pv?4:3,n=threeAnswered()+(pv&&privAnswered()?1:0);pg.textContent=n&&n<m?trf("{n} of {m} questions answered",{n,m}):"";pg.hidden=!pg.textContent;}}
  $("f").querySelectorAll("input,select").forEach(i=>{if(i.id!=="district"&&i.id!=="zip"&&i.id!=="school"&&i.id!=="priv"&&i.id!=="priv-none"&&i.name!=="kind")i.disabled=locked;});
  $("compare").disabled=locked;
  if(!locked&&$("school").disabled){$("school").disabled=false;}
  if(locked) $("school").disabled=true;
  /* A box that would contradict the identified answer is hidden. A tick in it is not used (state() skips it) and comes back if the answer changes back. */
  const said=(document.querySelector('input[name="status"]:checked')||{}).value||"",fit=(id,no)=>{const m=$(id);m.disabled=no||locked;m.closest("label").hidden=no;};
  fit("c-missed",said==="yes"||said==="other");   /* already identified */
  fit("c-mismatch",said==="no");   /* not identified, so no GT services yet */
  fit("c-transition",!movesUp(kindOf(),gradeNum($("grade").value||"4")));   /* not the last grade of a school */
}
function writeHash(st){
  if(!APP.touched) return;
  try{const h=new URLSearchParams();if(st.priv>=0){h.set("d","p:"+st.priv);if(st.d&&st.d!==privArea(st.priv))h.set("s",st.d);}else if(st.d)h.set("d",st.d);if(APP.lang!=="en")h.set("l",APP.lang);const q=h.toString();history.replaceState(null,"",q?"#"+q:location.pathname+location.search);}catch(e){}
}
function readHash(){
  /* each parameter is read on its own, so one bad value never skips the rest, and a real failure is recorded */
  let h;
  try{h=new URLSearchParams(location.hash.replace(/^#/,""));}catch(e){reportError("hash",e);return;}
  const d=h.get("d"),g=h.get("g"),c=h.get("cmp"),l=h.get("l"),gr=h.get("gr");
  let any=false;
  const step=f=>{try{f();}catch(e){reportError("hash",e);}};
  step(()=>{const i=privIndex(d);
    if(i>=0){$("k-private").checked=true;$("priv").value=PRIVATE.schools[i][0];$("priv-none").checked=false;APP.priv=i;APP.privMiss=false;$("district").value=own(D,h.get("s"))?h.get("s"):privArea(i);any=true;}
    else if(own(D,d)){if($("priv").value){$("priv").value="";APP.priv=-1;}$("district").value=d;any=true;}});
  step(()=>{if(GRADE_LIST.includes(gr)){$("grade").value=gr;any=true;}else if(own(BAND_DEFAULT,g)){$("grade").value=BAND_DEFAULT[g];any=true;}});
  step(()=>{if(own(D,c)){$("compare").value=c;any=true;}});
  step(()=>{if(l&&l!=="en"&&LANG_LIST.some(x=>x[0]===l)){$("lang").value=l;APP.lang=l;}});
  if(any) APP.touched=true;
}
function servesGrade(x,gv){if(gv==="")return true;const l=gradesOf(x);return !l||l.includes(gv);}
/* ---------- public schools near a ZIP code ----------
   The chosen school system's schools, nearest first, measured between the middle points of the two ZIP codes. That is a rough order, not a
   school zone, and the note under the list says so. Schools a family does not reach by address (x.apart) are left out. */
const NEAR={first:5,most:20,miles:12};
function nearSchools(d,z,gv){
  const at=own(ZIP_AT,z)?ZIP_AT[z]:null; if(!at) return [];
  const far=p=>Math.hypot(p[0]-at[0],(p[1]-at[1])*.777)*69;   /* degrees to miles at Maryland's latitude */
  const top=x=>{const g=gradesOf(x);return g?gradeNum(g[g.length-1]):99;};
  return (d.schools||[]).filter(x=>x.zp&&!x.apart&&own(ZIP_AT,x.zp)&&servesGrade(x,gv)).map(x=>({x,m:x.zp===z?0:far(ZIP_AT[x.zp])}))
    .sort((p,q)=>p.m-q.m||top(p.x)-top(q.x)||COLL.compare(p.x.name,q.x.name)).filter((p,i)=>i<NEAR.first||(i<NEAR.most&&p.m<=NEAR.miles)).map(p=>p.x);
}
function renderNear(){
  const box=$("near"), z=$("zip").value, k=$("district").value, gv=$("grade").value, typed=$("school").value.trim().toLowerCase();
  const on=kindOf()==="public"&&z.length===5&&own(D,k)&&own(ZIP_TO_KEY,z), d=on?D[k]:null;
  const all=on?nearSchools(d,z,gv):[], shown=APP.nearAll===z||all.length===NEAR.first+1?all:all.slice(0,NEAR.first);
  const hit=typed&&own(D,k)&&kindOf()==="public"?(D[k].schools||[]).find(x=>x.name.toLowerCase()===typed)||null:null;
  const sn=$("school-note"), facts=hit&&!shown.includes(hit)?[gradesText(hit),schoolAddress(hit)].filter(Boolean):[];   /* a school in the list below already shows them */
  sn.replaceChildren();facts.forEach((t,i)=>{if(i)sn.append(document.createElement("br"));sn.append(el("span",i||!hit.gr?"ltr":"",esc(t)));});sn.hidden=!facts.length;
  box.hidden=!all.length;
  const ul=$("near-list"), sig=[APP.lang,k,z,gv,shown.length,all.length].join("|");
  if(ul.dataset.sig!==sig){   /* the same list is left in place, so the button in use keeps its focus */
    ul.dataset.sig=sig;ul.replaceChildren();
    $("near-h").textContent=trf("Public schools near ZIP {z}",{z})+(gv?" · "+gradeLabel(gv):"");
    shown.forEach(x=>{
      const li=el("li"),b=el("button","near-b");b.type="button";b.dataset.school=x.name;
      b.append(el("b","",esc(x.name)),el("span","",esc(gradesText(x)||tr(x.level||""))),el("span","",'<span class="ltr">'+esc(schoolAddress(x))+"</span>"));
      li.append(b);ul.append(li);
    });
    const more=$("near-more");more.hidden=shown.length>=all.length;more.textContent=trf("Show {n} more schools",{n:all.length-shown.length});
  }
  ul.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(!!hit&&b.dataset.school===hit.name)));
}
function refreshSchools(){
  SM.d=null;
  const has=own(D,$("district").value),sc=$("school");
  sc.disabled=!has; if(!has) sc.value="";
  sc.placeholder=tr(has?"School name":"Choose a school system first");
  if(COMBO.school) COMBO.school.close();
}
/* ---------- the school boxes: type to search, or tap to see the whole list ----------
   A browser's own suggestion list does not open on an empty box on an iPhone, so the page draws the list itself. It follows the standard combobox
   pattern: focus stays in the box, the arrow keys move through the list, Enter chooses, Escape closes. Choosing a school sends the same "change"
   event a typed name does, so everything that reads the box works as before. */
const COMBO={};
const NAME_KEY=s=>PRIV_KEY(String(s||"").replace(/\bsaint\b/gi,"st").replace(/\bmount\b/gi,"mt"));   /* capitals, accents, and punctuation don't matter; Saint is St., Mount is Mt. */
function schoolOptions(){
  const d=own(D,$("district").value)?D[$("district").value]:null,gv=$("grade").value;
  return ((d&&d.schools)||[]).filter(x=>servesGrade(x,gv)).map(x=>({name:x.name,sub:[gradesText(x)||(x.level?tr(x.level):""),x.ct].filter(Boolean).join(" · ")})).sort((a,b)=>COLL.compare(a.name,b.name));
}
function privOptions(){
  return PRIVATE.schools.map((x,i)=>({name:x[0],sub:[x[2]?trf("Grades {g}",{g:x[2]}):"",own(D,privArea(i))?D[privArea(i)].short:""].filter(Boolean).join(" · ")})).sort((a,b)=>COLL.compare(a.name,b.name));
}
function combo(id,listId,options,emptyText){
  const box=$(id),list=$(listId),wrap=box.parentNode;
  let all=[],now=-1,isOpen=false;
  const rows=()=>list.querySelectorAll('[role="option"]');
  const mark=i=>{const r=rows();if(now>=0&&r[now])r[now].classList.remove("on");now=i;
    if(i<0||!r[i]){now=-1;box.removeAttribute("aria-activedescendant");return;}
    r[i].classList.add("on");box.setAttribute("aria-activedescendant",r[i].id);
    const t=r[i].offsetTop,b=t+r[i].offsetHeight;if(t<list.scrollTop)list.scrollTop=t;else if(b>list.scrollTop+list.clientHeight)list.scrollTop=b-list.clientHeight;};
  const draw=q=>{   /* q: what was typed, "" for the whole list */
    const k=NAME_KEY(q),words=String(q).split(/\s+/).map(NAME_KEY).filter(Boolean),cur=box.value.trim().toLowerCase();
    const hits=k?all.filter(o=>o.key.includes(k)||words.every(w=>o.words.some(x=>x.startsWith(w)))):all;
    const f=document.createDocumentFragment();let sel=-1;
    hits.forEach((o,i)=>{const li=document.createElement("li"),n=document.createElement("span"),s=document.createElement("span");
      li.id=listId+"-"+i;li.setAttribute("role","option");li.dataset.name=o.name;const on=o.name.toLowerCase()===cur;li.setAttribute("aria-selected",String(on));if(on)sel=i;
      n.className="opt";n.textContent=o.name;s.className="sub";s.textContent=o.sub;li.append(n,s);f.append(li);});
    list.replaceChildren(f);now=-1;box.removeAttribute("aria-activedescendant");
    if(!hits.length){if(!emptyText){hide();return;}const li=document.createElement("li");li.className="none";li.setAttribute("role","presentation");li.textContent=tr(emptyText);list.append(li);}
    list.scrollTop=0;if(sel>=0&&!k){const r=rows()[sel];list.scrollTop=Math.max(0,r.offsetTop-r.offsetHeight);}
  };
  /* keep the whole list in the part of the screen that is left above a phone's keyboard */
  const room=()=>{const v=window.visualViewport,b=v?v.offsetTop+v.height:window.innerHeight;return b-box.getBoundingClientRect().bottom-12;};
  const fit=()=>{if(!isOpen)return;
    if(room()<260&&box.getBoundingClientRect().top>20)box.scrollIntoView({block:"start"});
    list.style.setProperty("max-height",Math.max(150,Math.min(420,room()))+"px");};
  const show=q=>{
    if(box.disabled)return;
    if(!isOpen){all=options().map(o=>({...o,key:NAME_KEY(o.name),words:o.name.split(/[^A-Za-z0-9'’.]+/).map(NAME_KEY)}));isOpen=true;list.hidden=false;wrap.classList.add("open");box.setAttribute("aria-expanded","true");}
    draw(q);fit();};
  const hide=()=>{if(!isOpen)return;isOpen=false;now=-1;list.hidden=true;list.replaceChildren();wrap.classList.remove("open");box.setAttribute("aria-expanded","false");box.removeAttribute("aria-activedescendant");};
  const typed=()=>{const v=box.value.trim(),k=v.toLowerCase();return !v||all.concat(isOpen?[]:options()).some(o=>o.name.toLowerCase()===k)?"":v;};   /* a school already chosen shows the whole list again, with that school marked */
  const pick=name=>{box.value=name;hide();box.dispatchEvent(new Event("change",{bubbles:true}));};
  box.addEventListener("click",()=>{if(!isOpen)show(typed());});
  box.addEventListener("input",()=>show(box.value));
  box.addEventListener("keydown",e=>{
    if(e.isComposing)return;
    const n=rows().length;
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!isOpen){show(typed());const s=[...rows()].findIndex(r=>r.getAttribute("aria-selected")==="true");mark(s>=0?s:e.key==="ArrowDown"?0:rows().length-1);return;}
      if(n)mark(e.key==="ArrowDown"?(now+1)%n:(now<=0?n:now)-1);}
    else if(e.key==="Enter"){if(isOpen){e.preventDefault();const r=rows();if(now>=0)pick(r[now].dataset.name);else if(r.length===1)pick(r[0].dataset.name);else if(r.length)mark(0);else hide();}}
    else if(e.key==="Tab")hide();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&isOpen){e.stopPropagation();hide();}});
  list.addEventListener("mousedown",e=>e.preventDefault());   /* the box keeps the focus while a school is tapped or the list is scrolled */
  list.addEventListener("click",e=>{const li=e.target.closest('[role="option"]');if(li)pick(li.dataset.name);});
  document.addEventListener("pointerdown",e=>{if(isOpen&&!wrap.contains(e.target))hide();});
  if(window.visualViewport)window.visualViewport.addEventListener("resize",fit);
  return {close:hide};
}
function updateCounts(){
  document.querySelectorAll("details.fold").forEach(f=>{
    const out=f.querySelector(".count"); if(!out) return;
    /* Only the checklists keep a count. A single date or dropdown already shows its own value, so a count of one adds nothing. */
    if(f.dataset.scope!=="checks"){out.textContent="";return;}
    const n=[...f.querySelectorAll(".checks input:checked")].filter(i=>!i.closest("label").hidden).length;
    out.textContent=n?" · "+trf("{n} selected",{n}):"";
  });
}
/* One sequence for "the school system changed", used by the dropdown and the ZIP lookup (a ZIP keeps what was typed in the ZIP box). */
function districtChanged(fromZip){
  if(!fromZip){$("zip").value="";$("zip-note").textContent="";}
  $("school").value="";
  syncGradeLimit();syncCompare();refreshSchools();syncControls();renderLocator($("district").value);
}
function zipLookup(){
  const z=$("zip").value.replace(/\D/g,"").slice(0,5);
  $("zip").value=z;
  const k=zipNote();
  if(!k) return;
  $("district").value=k; APP.touched=true; districtChanged(true);
  safeRender();
}
function zipNote(){   /* writes the line under the ZIP box and returns the school system it found; changes nothing else */
  const z=$("zip").value, note=$("zip-note");
  if(z.length<5){note.textContent="";return "";}
  const k=own(ZIP_TO_KEY,z)&&own(D,ZIP_TO_KEY[z])?ZIP_TO_KEY[z]:"";
  const more=k&&own(ZIP_ALSO,z)?ZIP_ALSO[z].filter(x=>own(D,x)).map(x=>D[x].name):[];
  note.textContent=more.length?trf("ZIP {z} is in {n}, but part of it is in {m}. Confirm which school system serves your address.",{z,n:D[k].name,m:more.join(LIST_COMMA[APP.lang]||", ")}):k?trf("ZIP {z} is in {n}. ZIP codes near county lines can belong to another school system, so confirm with your school system.",{z,n:D[k].name}):tr("That ZIP code is not in our Maryland list.");
  return k;
}
function syncDropdownLabels(){
  const ot=$("o-title");if(ot&&!$("district").value)ot.textContent=tr("What this school system offers");
  const d0=$("district").options[0];if(d0&&d0.value==="")d0.textContent=tr("Choose your school system");
  const c0=$("compare").options[0];if(c0&&c0.value==="")c0.textContent=tr("No comparison");}
const boxName=n=>n.replace(/ Public School(?:s| System)$/,"");   /* "Allegany County": the box is already named School system, and the short name fits a phone */
/* A drop-down shows its choice on one line. When that line is cut off, the whole choice is written under the box. */
function showCut(id){
  const s=$(id);let n=s.nextElementSibling;if(!(n&&n.classList.contains("sel-full"))){n=el("p","note sel-full");n.dataset.dyn="";n.setAttribute("aria-hidden","true");s.after(n);}   /* a screen reader already reads the whole choice */
  const t=s.selectedOptions[0]?s.selectedOptions[0].textContent:"";
  let cut=false;if(s.clientWidth){const cs=getComputedStyle(s),x=showCut.x||(showCut.x=document.createElement("canvas").getContext("2d"));x.font=cs.fontWeight+" "+cs.fontSize+" "+cs.fontFamily;cut=x.measureText(t).width>s.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-20;}
  n.textContent=cut?t:"";n.hidden=!cut;
}
function showCuts(){["district","letter-type","compare"].forEach(showCut);}
function populateControls(){
  const keys=Object.keys(D).sort((a,b)=>COLL.compare(D[a].name,D[b].name));
  const sel=$("district"),cmp=$("compare");
  const none=document.createElement("option");none.value="";none.textContent="No comparison";none.dataset.none="1";cmp.append(none);
  keys.forEach(k=>{
    const o=document.createElement("option");o.value=k;o.textContent=boxName(D[k].name);sel.append(o);
    const c=document.createElement("option");c.value=k;c.textContent=boxName(D[k].name);cmp.append(c);CMP_OPTS[k]=c;
  });
  COMBO.school=combo("school","school-list",schoolOptions,"No school on the list has that name.");
  COMBO.priv=combo("priv","priv-list",privOptions,"");   /* the line under the box already says when no name matches */
  syncDropdownLabels();
  sel.value="";
  buildGradeOptions();
  collectStatic();
  readHash();
  refreshSchools();
  syncCompare();
  syncControls();
}
function wireForm(){
  /* The school and ZIP boxes refresh the results on every keystroke, and the browser sends one more "change" when the box loses focus.
     Drawing the results again then would replace the link a family is pressing and lose that press, so a value already shown is skipped. */
  const shown={};
  $("f").addEventListener("change",guard("form",e=>{
    if(e.target&&e.target.id==="priv"){const c=privChanged(true);syncControls();if(c){APP.touched=true;safeRender();}return;}   /* nothing new: results stay as drawn */
    if(e.target&&e.target.id==="priv-none"){privNoneChanged();APP.touched=true;syncControls();safeRender();return;}
    if(e.target&&e.target.name==="kind")kindChanged();
    if(e.target&&e.target.checked&&e.target.id==="c-2e")$("c-ld").checked=false;   /* a plan, or no plan: one of the two */
    if(e.target&&e.target.checked&&e.target.id==="c-ld")$("c-2e").checked=false;
    if(e.target&&e.target.id==="school"&&own(D,$("district").value)){   /* part of a name that fits one school becomes that school's full name, so its grades apply too */
      const m=schoolMatch(D[$("district").value],{school:e.target.value.trim()}).hit;if(m&&m.name!==e.target.value)e.target.value=m.name;}
    if(e.target&&shown[e.target.id]===e.target.value) return;
    APP.touched=true;
    if(e.target&&e.target.id==="district") districtChanged(false);
    if(e.target&&e.target.id==="school")syncGradeLimit();
    if(e.target&&e.target.id==="grade")refreshSchools();
    syncControls();safeRender();
  }));
  $("compare").addEventListener("change",guard("compare",()=>{APP.touched=true;syncControls();safeRender();}));   /* the compare box lives with the background section, outside the form */
  $("f").addEventListener("input",guard("form",e=>{
    const id=e.target&&e.target.id;
    if(id==="zip") zipLookup();
    else if(id==="priv"){const c=privChanged(false);syncControls();if(c){APP.touched=true;safeRender();}}
    else if(id==="school"){APP.touched=true;syncGradeLimit();syncControls();safeRender();}
    else return;
    shown[id]=e.target.value;
  }));
  $("f").addEventListener("submit",e=>e.preventDefault());
  $("near-list").addEventListener("click",guard("near",e=>{
    const b=e.target.closest("button");if(!b)return;
    $("school").value=b.getAttribute("aria-pressed")==="true"?"":b.dataset.school;shown.school=$("school").value;
    APP.touched=true;syncGradeLimit();syncControls();safeRender();
  }));
  $("near-more").addEventListener("click",guard("near",()=>{
    APP.nearAll=$("zip").value;renderNear();const b=$("near-list").querySelectorAll("button")[NEAR.first];if(b)b.focus();
  }));
  /* the address bar can be edited by hand or with Back and Forward; the page follows it (replaceState in writeHash does not fire this) */
  window.addEventListener("hashchange",guard("hash",()=>{const was=$("district").value;readHash();districtChanged($("district").value===was);const after=()=>{buildGradeOptions();syncControls();safeRender();};if($("lang").value!==APP.lang||APP.applied!==APP.lang)return switchLanguage(APP.lang).then(after);after();}));
  $("lang").addEventListener("change",guard("language",()=>switchLanguage($("lang").value)));
}
function wireNavigation(){
  $("see-results").addEventListener("click",guard("nav",()=>{if(window.matchMedia("(max-width:860px)").matches)$("f").classList.add("collapsed");const h=$("r-title");
    h.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});h.focus({preventScroll:true});}));
  const expandForm=()=>{$("f").classList.remove("collapsed");};
  $("answers-change").addEventListener("click",guard("nav",()=>{expandForm();const f=document.querySelector('input[name="kind"]:checked');f.scrollIntoView({behavior:"auto",block:"center"});f.focus({preventScroll:true});}));
  $("edit-answers").addEventListener("click",guard("nav",()=>{expandForm();const f=document.querySelector('input[name="kind"]:checked');f.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"center"});f.focus({preventScroll:true});}));
}
function wireButtons(){
  $("all-block").addEventListener("toggle",guard("table",()=>{if($("all-block").open&&APP.tableStale)renderAll();}));
  $("audience").addEventListener("change",guard("audience",()=>{APP.aud=$("audience").value;setLanguage(APP.lang,true);}));
  $("copy").addEventListener("click",guard("copy",exclusive("copy",copySummary)));
  $("print").addEventListener("click",()=>window.print());
  $("copylink").addEventListener("click",guard("copy link",exclusive("copylink",()=>copyText(location.href,tr("Link copied"),true))));
  $("start-over").addEventListener("click",guard("start over",startOver));
  $("report-top").addEventListener("click",()=>$("report").click());
  {const menu=$("share-menu");
   menu.querySelectorAll(".menu-item").forEach(b=>b.addEventListener("click",()=>{menu.open=false;}));
   menu.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.open){menu.open=false;menu.querySelector("summary").focus();}});
   document.addEventListener("pointerdown",e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});}
  document.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();const t=$(a.dataset.go);if(!t)return;
    const f=t.tagName==="DETAILS"?(t.open=true,t.querySelector("summary")):t;
    t.scrollIntoView({behavior:motion(),block:"start"});if(f.matches("a[href],input,select,button,textarea,summary,[tabindex]"))f.focus({preventScroll:true});}));
  $("plan").addEventListener("click",guard("plan",exclusive("plan",()=>{const d=currentDistrict();if(!d){chooseFirst();return;}return downloadDocx("gt-plan-"+slug(d.short)+".docx",summary(),true);})));
  $("ics").addEventListener("click",guard("calendar",exclusive("ics",downloadCalendar)));
  $("report").addEventListener("click",guard("report",exclusive("report",reportCorrection)));
}
function wireLetter(){
  $("letter-type").addEventListener("change",guard("letter",()=>{letterTypeChanged();showCut("letter-type");}));
  $("letter-block").addEventListener("toggle",()=>showCut("letter-type"));window.addEventListener("resize",showCuts);
  ["l-parent","l-child","l-contact"].forEach(id=>$(id).addEventListener("input",guard("letter names",nameFieldsChanged)));
  $("letter-text").addEventListener("input",()=>{syncPrintLetter();APP.letterDirty=true;APP.letterPicked=true;});   /* editing a letter picks it, so its type no longer follows the answers */
  $("letter-regen").addEventListener("click",guard("letter",()=>{const st=state(),t=$("letter-type").value;if(!letterFits(t,st)){APP.letterDirty=false;APP.letterPicked=false;delete APP.drafts[t];syncLetterTypes(st);}refreshLetter(true);$("letter-text").focus();}));
  $("letter-copy").addEventListener("click",guard("letter copy",exclusive("lcopy",()=>copyText($("letter-text").value))));
  $("letter-download").addEventListener("click",guard("letter download",exclusive("ldl",()=>{const d=currentDistrict();if(!d){chooseFirst();return;}return downloadDocx("gt-letter-"+$("letter-type").value+"-"+slug(d.short)+".docx",$("letter-text").value,false);})));
}
function wireTable(){
  ["f-ft","f-appeal","f-essa","f-deadline","f-xfer","f-dates","f-school","f-grade"].forEach(id=>$(id).addEventListener("change",guard("table",renderAll)));
  $("f-sort").addEventListener("change",guard("table",()=>{APP.sortKey=$("f-sort").value;APP.sortDir=1;renderAll();}));
}
function wirePrint(){
  let printState=[];
  window.addEventListener("beforeprint",()=>{syncPrintLetter();printState=[...document.querySelectorAll("details")].map(d=>[d,d.open]);printState.forEach(([d])=>{d.open=true;});});
  window.addEventListener("afterprint",()=>{printState.forEach(([d,o])=>{d.open=o;});printState=[];});
}
function finishStartup(){
  const ready=()=>{updateCounts();document.querySelectorAll("details.fold").forEach(f=>{const c=f.querySelector(".count");if(c&&c.textContent)f.open=true;});document.documentElement.className="";};
  if(APP.lang==="en"){setLanguage("en");ready();}else switchLanguage(APP.lang).then(ready,e=>{reportError("start",e);ready();});   /* a language other than English waits (hidden, at most 3 seconds) for its file */
}
try{(function init(){
  populateControls();wireForm();wireNavigation();wireButtons();wireLetter();wireTable();wirePrint();finishStartup();
})();}catch(e){
  /* startup failed: say so in plain words instead of leaving a page that looks broken for no reason */
  reportError("start",e);
  const n=document.createElement("p");n.className="notice";n.setAttribute("role","alert");
  n.textContent="The tool could not start. Reload the page. If this keeps happening, tell the GTAC Student/Family Subcommittee and use Copy diagnostics at the bottom of the page.";
  const w=document.querySelector(".wrap"); if(w) w.prepend(n);
}
if(APP.lang==="en") document.documentElement.className="";
$("diag").addEventListener("click",guard("diagnostics",()=>{copyText(diagnosticsText(),tr("Diagnostics copied. Paste them into an email to the GTAC Student/Family Subcommittee."),true);}));

