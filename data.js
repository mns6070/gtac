/* GT Pathways Finder: the facts the page shows. No code here.
   D            one record per school system: services by grade band, screening, appeals, dates, contacts, links
   FIT          which grades and which families each entry of D is for. lines: a sentence for some grades only, or only until a day, with what replaces it.
                quote: what a sentence becomes in a letter, where our own remarks are left out ("" leaves the sentence out). gone: a contact that ends on a day.
   SCHOOLS      the school list of each system: [name, level code, grades, street, city, ZIP, 1]. Grades and addresses come from Maryland's list
                of active public schools (2026) and, where they publish one, the school system's own list (December 2026), which wins when the
                two differ. A part that could not be confirmed is "" or left out. The last 1 marks a school a family does not reach by address
                (special education, alternative, and career centers), so the ZIP list leaves it out. Recheck each summer.
   PRINCIPALS   the principal of each school, "first|last", only for the systems that send GT appeals to the principal. School names match
                SCHOOLS. Principals change, mostly in July and August: recheck each list at its source then, change the names, and change
                the month in "checked" and in the note under the letter (index.html and each file in lang/). Leave out a name you can't confirm.
   ZIPS         the ZIP codes of each system
   ZIP_AT       the middle point of each ZIP code, used only to put the nearest schools first
   CHARTERS     the charter schools in each list, from MSDE's 2025 charter school report (KIPP Ujima and Monarch Global from their own names or systems)
   PRIVATE      the private schools (AIMS members, then MSDE's approved list)
   SOURCES      where shared facts came from
   LANG_PACKS   the file and SHA-256 fingerprint of each language in lang/
   Every sentence here is also a key in the language files. After changing one, change that key in each file in lang/,
   rename the file to match its new fingerprint, and update LANG_PACKS. Without that, other languages show the new sentence in English. */
const SOURCES={"msde-coordinators":{"name":"MSDE list of local GT coordinators","url":"https://msde.maryland.gov/academics/gt-advanced-academics/gt-coordinators","date":"2026-12-25"}};
const D={
 "allegany":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/allegany-county",
   "first":"2026-08-25",
   "last":"2027-06-08",
   "supt":{"name":"Dr. Michael J. Martirano","role":"Superintendent","phone":"301-759-2038"},
   "addr":"P.O. Box 1724, Cumberland, MD 21502",
   "checked":"December 2026"
  },
  "scr":{"g":[0,1,2],"t":"PreK to grade 2 for all students; committee review in grades 3 to 8"},
  "name":"Allegany County Public Schools",
  "short":"Allegany",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Dr. Wendy Main","role":"Director of Special Education Student Services","email":"wendy.main@acpsmd.org"}
  },
  "level":"detailed",
  "appeal":{"days":10,"unit":"days","from":"the review meeting","to":"the Superintendent","how":"in writing","first":"the school principal","meet":"a review of the decision by the school principal and the educational management team"},
  "url":"https://acpsmd.org/academics/acceleration-enrichment/",
  "screening":[
   "Universal screening in PreK to grade 2 uses classroom records, the Omnibus work sampling system, and in kindergarten the Kindergarten Readiness Assessment, Star Early Literacy and Math, and the SAEBRS behavior screener.",
   "Grades 1 and 2 add the Gifted Learning Behavioral Checklist.",
   "In grades 3 to 5, an evaluation committee reviews self, peer, parent, and teacher nominations, test scores, performance, and attendance.",
   "In grades 6 to 8, placement uses advanced test scores, classroom performance, grades, and attendance, and can be adjusted as needs change.",
   "Results go to the county gifted and talented office.",
   "First, the school principal and the educational management team review the decision and invite you to a meeting about the results. You then have 10 days to appeal in writing to the Superintendent.",
   "We found no gifted and talented policy in the district's board policy index."
  ],
  "fulltime":"No full-time GT program is listed. Elementary enrichment is a weekly pull-out program.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"Jennifer Ramsey","role":"Coordinator of Acceleration & Enrichment, and Assistant Principal","phone":"301-463-6202","email":"jennifer.ramsey@acpsmd.org"}
   ],
   ["Office address","George’s Creek Elementary School, 15600 Lower George’s Creek Road SW, Lonaconing, MD 21539"],
   ["Also listed",{"name":"Jackie Boor","role":"Supervisor of Social Studies and Special Projects","email":"jackie.boor@acpsmd.org"}],
   ["Main office","301-759-2000"],
   ["Program office","301-759-2069"],
   ["AP coordinators",[{"name":"Stephen Thompson","email":"stephen.thompson@acpsmd.org"},{"name":"Jackie Boor","email":"jackie.boor@acpsmd.org"}]]
  ],
  "grades":{
   "35":[
    ["yes","Intermediate enrichment (weekly pull-out)","Uses the Schoolwide Enrichment Triad Model and interest investigation units, with student showcases."],
    ["yes","Differentiation, unit extensions, and independent projects",""],
    ["yes","Content and grade acceleration",""],
    ["yes","Academic competitions",""],
    ["ask","Parent nomination","Parents can nominate their child for identification."]
   ],
   "68":[
    ["yes","Flexible AE content periods","Accelerated periods in science, math, social studies, and English."],
    ["yes","Content and grade acceleration",""],
    ["yes","Academic competitions and county events",""]
   ],
   "912":[
    ["yes","Honors and Advanced Placement","Open enrollment, across six subject areas."],
    [
     "yes",
     "Maryland AP Option",
     "Earn the Maryland AP Option with 5 or more AP courses at a grade of C or higher, at least 2 courses in each of 2 content areas, and a score of 3 or higher on at least 3 AP exams. General, STEM, and Humanities pathways are available."
    ],
    [
     "yes",
     "Dual enrollment and Bobcat Academy",
     "Bobcat Academy lets eligible seniors take classes on the Frostburg State University campus as full time college students for high school and college credit. Students need a 3.0 college GPA and at least a C in each course, and families provide transportation."
    ],
    ["yes","Mentoring, internships, and online courses",""]
   ],
   "k2":[
    ["yes","Lessons matched to each child","All children in PreK to grade 2 get lessons that fit their needs, interests, and abilities. In grades 1 and 2, teachers record what they see on the Gifted Learning Behavioral Checklist, which stays in the permanent file for later enrichment."]
   ]
  },
  "contactSource":"msde-coordinators"
 },
 "annearundel":{
  "twoe":{
   "note":"Anne Arundel County identifies a student as twice exceptional (2e) when the district has identified the student as Gifted and Talented or Advanced and the student also has an IEP or 504 plan. The Advanced Learner Programs (ALPs) and Special Education offices work with the school team to choose supports. This page does not list a contact for twice exceptional services. Ask who coordinates between special education and GT staff. Details checked December 2026.",
   "url":"https://sites.google.com/aacps.org/advanced-learning-family-handb/section-ii-gt-identification-processes/how-are-2e-students-identified"
  },
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/anne-arundel-county",
   "first":"2026-08-24",
   "last":"2027-06-11",
   "supt":{"name":"Dr. Mark T. Bedell","role":"Superintendent","phone":"410-222-5000"},
   "addr":"2644 Riva Road, Annapolis, MD 21401",
   "checked":"December 2026"
  },
  "scr":{"g":[2,5,7],"t":"Grades 2, 5, and 7"},
  "name":"Anne Arundel County Public Schools",
  "short":"Anne Arundel",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.aacps.org/o/aacps/page/english-language-development-eld",
   "contact":[
    {"name":"Leanne Riordan","role":"Elementary Coordinator for English Language Development","email":"lriordan@aacps.org"},
    {"name":"Dr. Erin Sullivan","role":"Secondary Coordinator for English Language Development","email":"ecsullivan@aacps.org"}
   ]
  },
  "level":"detailed",
  "dates":[
   {
    "label":"Associate Pathway application for current 7th grade GT students (take the English Accuplacer by January 31 too)",
    "start":"2027-01-04T00:00:00",
    "startText":"January 4, 2027",
    "end":"2027-01-31T23:59:00",
    "endText":"January 31, 2027"
   },
   {
    "label":"Information sessions for the Associate Pathway for 7th grade GT students (October 13 or 14)",
    "start":"2026-10-13T00:00:00",
    "startText":"October 13, 2026",
    "end":"2026-10-14T23:59:00",
    "endText":"October 14, 2026"
   },
   {
    "label":"Magnet program applications for 2027 to 2028 (grades 5 and 8, lottery results by the end of February 2027)",
    "start":"2026-10-05T12:00:00",
    "startText":"October 5, 2026, at noon",
    "end":"2026-11-05T12:00:00",
    "endText":"November 5, 2026, at noon"
   },
   {"label":"CogAT screening (grades 2 and 5)","start":"2026-10-28T00:00:00","startText":"October 28, 2026","end":"2026-11-13T23:59:00","endText":"November 13, 2026"},
   {"label":"CogAT screening (grade 7)","start":"2026-11-04T00:00:00","startText":"November 4, 2026","end":"2026-11-11T23:59:00","endText":"November 11, 2026"}
  ],
  "appeal":{
   "days":60,
   "unit":"days",
   "from":"the date on the GT identification notice",
   "to":"the Advanced Learner Programs Office",
   "how":"using the online appeal form, after telling the principal",
   "next":"Late submissions are not accepted. A further appeal goes in writing to the Coordinator within 10 business days. To leave ALPs, start by talking with the teacher. The school and the ALPs Office review the request and try 4 to 6 weeks of supports, and an exit decision can be appealed the same way.",
   "url":"https://sites.google.com/aacps.org/advanced-learning-family-handb/section-ii-gt-identification-processes/can-i-appeal-my-childs-gt-identification",
   "moved":{
    "days":10,
    "unit":"business days",
    "from":"the decision on your child's transfer",
    "to":"the Coordinator of Advanced Learning",
    "how":"in writing",
    "next":"The office must have your appeal by the deadline. This rule is for a child who was identified elsewhere. A decision from the school system's own screening has a different deadline, 60 days from the notice.",
    "url":"https://sites.google.com/aacps.org/advanced-learning-family-handb/section-ii-gt-identification-processes/elementary-can-my-transfer-student-be-identified-gt"
   }
  },
  "url":"https://www.aacps.org/page/advanced-learning-gt-alpsadvanced-placement",
  "screening":[
   "Universal screening in grade 2 uses the Cognitive Abilities Test (CogAT), the i-Ready diagnostic, and the Primary Talent Development portfolio, and parents are notified in the spring.",
   "Universal screening in grade 5 uses the CogAT, i-Ready, and teacher rating scales (the Renzulli scales), and parents are notified in the winter.",
   "Universal screening in grade 7 uses the same three measures, and parents are notified in the summer after seventh grade.",
   "Students not yet identified as Gifted in both reading and math are screened again in grades 5 and 7, and students never lose a designation they already have.",
   "Typically, 10 percent of a grade level is identified as Gifted and 15 percent as Advanced, and both groups receive ALPs service.",
   "Results are emailed through PowerSchool.",
   "Identification in grade 2 is for ALPs instruction in grades 3 to 12.",
   "Students in PreK through grade 2 are not formally identified, and schools choose students for the advanced primary curriculum based on readiness.",
   "Parents who think a student is ready can contact the classroom teacher about a conditional placement, a trial of 9 to 18 weeks."
  ],
  "fulltime":"No full-time elementary GT program is listed. Advanced Learning Programs (ALPs) are delivered within schools.",
  "contact":[
   ["District GT coordinator",{"name":"Michele DiGiulian","role":"Coordinator of Advanced Learning in CCR","phone":"410-768-3925","email":"mdigiulian@aacps.org"}],
   ["Office address","115 Carroll Road, Glen Burnie, MD 21060"],
   ["Identification and transfer questions","aacps-alps@aacps.org"],
   ["Acceleration requests, K to 2",{"name":"Ainsley Conner","email":"apconner1@aacps.org"}],
   ["Acceleration requests, grades 3 to 8",{"name":"Virginia Allen","email":"vcallen@aacps.org"}],
   [
    "AP coordinators",
    [
     {"name":"Kelly A. O'Connell","email":"kaoconnell@aacps.org"},
     {"name":"Michele DiGiulian","email":"mdigiulian@aacps.org"},
     {"name":"Mary Austin","email":"maustin1@aacps.org"}
    ]
   ],
   ["IB coordinators",[{"name":"Mary Austin","email":"Maustin1@aacps.org","role":"PYP, MYP, DP, CP"}]]
  ],
  "grades":{
   "35":[
    ["yes","Intermediate ALPs","Language arts uses the ALPs curriculum with William and Mary literature units, and math uses compacted instruction followed by Mentoring Mathematical Minds (M3). Students also have a 30 minute Academic Enrichment block. Schools choose whether to group identified students in one class or in small groups across the grade. Gifted and Advanced students receive the same ALPs service."],
    ["yes","Accelerated mathematics","By invitation only, decided by the central office from required assessment scores. The pathway starts in grade 3 and runs through grade 7, when students take courses for high school credit. Classes are live and online, with a certified teacher. A child not chosen in grade 3 can still enter in a later grade."],
    ["yes","Conditional placement","A trial of 9 to 18 weeks for a student who is not identified but seems able to succeed. Parents can suggest it by contacting the classroom teacher. Success earns a School Referred Advanced designation in math or reading."],
    ["yes","Enrichment units","Triple E STEM (K to 5), William and Mary literature units (1 to 5), and Mentoring Mathematical Minds (3 to 5)."],
    ["ask","Grade acceleration","Parents can request it for kindergarten through grade 4 by contacting the school principal. The student needs to score at or above the 90th percentile on the TerraNova against students in the next grade, the Advanced Learner Programs Office reviews the data and testing, and the family gets a written report. Grade 5 students can seek full acceleration or content acceleration in reading or math."],
    ["yes","Twice exceptional and English learners","A student identified Gifted or Advanced who also has an IEP or 504 plan is twice exceptional (2e), and the ALPs and Special Education offices work with the school team. English learners identified Gifted or Advanced, or who exited English learner services within two years, are supported by the ALPs and English Language Development offices."]
   ],
   "68":[
    ["yes","Middle School ALPs","Advanced English Language Arts 6, 7, and 8 (grade 8 starts in 2025 to 2026) and accelerated math courses. Advanced ELA needs a GT or Advanced Reading designation, or a conditional placement for students who meet the data points."],
    ["yes","Accelerated mathematics","Math 6/7, Math 7/8, and Algebra I. Entry needs a Performance Level 3 or higher on MCAP, a district quarterly assessment average of at least 75 percent, an on grade level or above i-Ready result, and a Summer Bridge course passed at 75 percent to move up from on grade level."],
    ["yes","Conditional placement in Advanced ELA","A trial of at least one marking period (9 weeks) and no longer than one semester (18 weeks). Parents can suggest it by contacting the teacher. Success earns a School Referred Advanced designation."],
    ["yes","Associate Pathway for 7th grade GT students (new)","Current 7th graders identified Gifted (not Advanced) with a cumulative unweighted GPA of 3.0 or higher can start AACC courses the summer after grade 7 and work toward an associate degree alongside the diploma. The application is emailed to families on January 4 and closes on January 31, 2027. If you missed the October session, write to ecap@aacps.org. Students must meet AACC's under 16 criteria, including the English Accuplacer."],
    ["yes","Early College Access Program (ECAP)","Students in grades 8 to 10 who are identified Gifted and Talented, with a cumulative unweighted GPA of 3.0 or higher, can take Anne Arundel Community College classes with no tuition or fees. Students under 16 must also meet the college's under 16 admission criteria. After age 16, GT identification is no longer required. In grades 8 to 10, students take one college course per term, up to 2 per year, and the courses cannot replace AACPS courses or count for high school credit. Funding is not available for the winter term. Questions go to ecap@aacc.edu or 410-777-2246. A grade below C ends the funding, and you can appeal."],
    ["ask","Grade acceleration","Students in grades 6 and 7 can seek full grade acceleration, or content acceleration in reading (Advanced ELA) or math (Math 6/7, 7/8, or Algebra I). Families start by contacting the principal or counselor. The student needs to score at or above the 90th percentile against students in the next grade, and the office reviews data and testing and shares a written report."],
    ["yes","Twice exceptional and English learners","A student identified Gifted or Advanced who also has an IEP or 504 plan is twice exceptional (2e), and the ALPs and Special Education offices work with the school team. English learners identified Gifted or Advanced, or who exited English learner services within two years, are supported by the ALPs and English Language Development offices."]
   ],
   "912":[
    ["yes","Honors, AP, IB, and dual enrollment","Gifted and Advanced students are encouraged to take rigorous courses. Course offerings vary from school to school, and school counselors can explain the options."],
    ["yes","Early College Access Program (ECAP)","Students in grades 8 to 10 who are identified Gifted and Talented, with a cumulative unweighted GPA of 3.0 or higher, can take Anne Arundel Community College classes with no tuition or fees. Students under 16 must also meet the college's under 16 admission criteria. After age 16, GT identification is no longer required. In grades 8 to 10, students take one college course per term, up to 2 per year, and the courses cannot replace AACPS courses or count for high school credit. Funding is not available for the winter term. Questions go to ecap@aacc.edu or 410-777-2246. A grade below C ends the funding, and you can appeal."],
    ["yes","Early College Access Program (ECAP) in grades 11 and 12","Students who meet the college and career readiness standard can take up to four tuition free courses a year at Anne Arundel Community College. Others need a 3.0 unweighted GPA (one course a semester), or a 2.0 GPA and age 16 for Signature pathway courses. A grade below C ends the funding, and you can appeal. Questions go to ecap@aacc.edu or 410-777-2246."],
    ["yes","Twice exceptional and English learners","A student identified Gifted or Advanced who also has an IEP or 504 plan is twice exceptional (2e), and the ALPs and Special Education offices work with the school team. English learners identified Gifted or Advanced, or who exited English learner services within two years, are supported by the ALPs and English Language Development offices."]
   ],
   "k2":[
    [
     "yes",
     "Primary ALPs",
     "A talent development model. Reading uses Stepping Stones in kindergarten and William and Mary literature units in grades 1 and 2, math uses Advanced Math Centers, and the Maryland Primary Talent Development curriculum is taught by classroom teachers. Reading is taught in the Academic Enrichment Block."
    ],
    [
     "ask",
     "Grade acceleration",
     "Kindergarten and grade 1 follow Maryland age rules (age 5 by September 1 for kindergarten and age 6 for grade 1), with limited exceptions for students with records from another public school."
    ]
   ]
  },
  "docUrl":"https://sites.google.com/aacps.org/advanced-learning-family-handb/home",
  "srcDocs":"the Advanced Learning Family Handbook",
  "transfer":"Enroll in the neighborhood AACPS school first, then complete the online Transfer Student Seeking Gifted Services Form. The Advanced Learner Programs Office reviews the proof of prior identification, test scores, and transcripts, and tells the family and the principal. AACPS does not screen transfer students, so a student without a prior identification can submit transcripts, data, and a written reason for advanced placement. A decision can be appealed in writing within 10 business days to the Coordinator of Advanced Learning. Bring the test scores, because a GT letter alone is not accepted. If AACPS identified your child before, the identification comes back when your child enrolls again, so tell the school.",
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://aacps-transpo.maps.arcgis.com/apps/instant/lookup/index.html?appid=ae0e61779b23489a86f49a4699b78bb0","kind":"addr"}
 },
 "baltcity":{
  "checked":"November 2026",
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/baltimore-city",
   "first":"2026-08-24",
   "last":"2027-06-11",
   "supt":{"name":"Dr. Jermaine Dawson","role":"Chief Executive Officer","phone":"443-984-2000"},
   "addr":"200 E. North Avenue, Baltimore, MD 21202",
   "checked":"December 2026"
  },
  "scr":{"g":[0],"t":"Kindergarten, then when achievement data triggers it"},
  "name":"Baltimore City Public Schools",
  "short":"Baltimore City",
  "twoe":{
   "note":"Baltimore City Public Schools says it serves gifted and advanced learners who may also have learning challenges, also called twice exceptional learners. This page does not list a contact for twice exceptional services. Ask who coordinates between special education and GT staff. Details checked November 2026.",
   "url":"https://www.baltimorecityschools.org/page/gifted-and-advanced-learning"
  },
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.baltimorecityschools.org/page/multilingual-students-and-families",
   "contact":{"name":"Maria Reamore","role":"Director of Multilingual Learners","email":"mreamore@bcps.k12.md.us"}
  },
  "level":"detailed",
  "fullTimeStatus":"selective",
  "dates":[
   {
    "label":"Ingenuity Project applications (decisions at the end of February 2027)",
    "more":{"t":"This is a citywide advanced math and science program at certain middle schools and at Baltimore Polytechnic Institute. Families apply online.","u":"https://www.ingenuityproject.org/admissions"},
    "start":"2026-11-02T00:00:00",
    "startText":"November 2, 2026",
    "end":"2027-01-15T23:59:00",
    "endText":"January 15, 2027"
   }
  ],
  "identified":{"pct":11.9,"scope":"students","doc":"Baltimore City GT compliance report (January 2026; the 11.9 percent is on page 2)","url":"https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/3843/Bcps/e1c8e0e4-946e-4f06-9698-9a0d19893ccc/IHBB_Gifted-and-Advanced-Learning_Compliance-Report_-SY25-26.pdf?disposition=inline#page=2"},
  "ftd":{
   "who":"Students starting in grade 6 (Advanced Academics middle schools and the Ingenuity Project) and in high school (Baltimore Polytechnic Institute and Baltimore City College)",
   "where":"Advanced Academics middle schools, the Ingenuity Project, Baltimore Polytechnic Institute, and Baltimore City College",
   "how":"Selective, by application through the school choice process. Formal GAL identification is not required.",
   "transport":"Not stated on the pages we reviewed. Ask."
  },
  "schools":[
   {"name":"Baltimore Polytechnic Institute","note":"GAL lead: Shirley Ucol. Email as listed: SUcol@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Abbottston Elementary","note":"GAL lead: Sarah Beachy. Email as listed: SBBeachy@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Academy for College and Career Exploration","note":"GAL lead: Abby Weeks. Email as listed: aaweeks@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Achievement Academy at Harbor City High","note":"GAL lead: Kyle Gatchalian. Email as listed: KMGatchalian@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Arlington Elementary","note":"GAL lead: Amber Hopkins. Email as listed: amhopkins@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Armistead Gardens Elementary/Middle","note":"GAL lead: Gwen Gomez. Email as listed: GPost@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Arundel Elementary","note":"GAL lead: Meghan Scannell. Email as listed: mcscannell@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Augusta Fells Savage Institute of Visual Arts","note":"GAL lead: Harper Gambill. Email as listed: HWGambill@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Baltimore City College High","note":"International Baccalaureate. GAL lead: S. Jeanblanc. Email as listed: SEHeinrich@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Baltimore Design School","note":"GAL lead: Allyse Algarin. Email as listed: aalgarin@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Baltimore International Academy","note":"GAL lead: Henriette Sindjui & Fanmao Meng. Email as listed: HNSindjui@bcps.k12.md.us & fmeng@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Baltimore International Academy West","note":"GAL lead: Velma Taboada. Email as listed: VATaboada@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Baltimore Leadership School for Young Women","note":"GAL lead: Kevin Dixon. Email as listed: Kadixon@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Baltimore Montessori Public Charter School","note":"GAL lead: Blake Lyle & Eboni Zook. Email as listed: bplyle@bcps.k12.md.us & EZook@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Baltimore Revolutionary Academy for Virtual Education","note":"GAL lead: Matthew Lummel. Email as listed: mjlummel@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Baltimore School for the Arts","note":"GAL lead: Alicia Tatum. Email as listed: amtatum@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Barclay Elementary/Middle","note":"GAL lead: Danielle Bagonis. Email as listed: dbagonis@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Bard High School Early College","note":"GAL lead: Arnetta Young. Email as listed: AYoung04@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Bay-Brook Elementary/Middle","note":"GAL lead: April Mongan. Email as listed: admongan@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Beechfield Elementary/Middle","note":"GAL lead: Melissa Kline. Email as listed: MDKline@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Belmont Elementary","note":"GAL lead: Crystal Miles Ruffin & Davon Lilly. Email as listed: CMiles-Ruffin@bcps.k12.md.us & dlilly@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Benjamin Franklin High School at Masonville Cove","note":"GAL lead: Kristian Garrett. Email as listed: kkgarrett@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Billie Holiday Elementary","note":"GAL lead: Jenn Wendler. Email as listed: JLWendler@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Booker T. Washington Middle","note":"GAL lead: Timothy Arbuckle. Email as listed: TBArbuckle@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Callaway Elementary","note":"GAL lead: Regene White. Email as listed: rmwhite@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Calvin M. Rodwell Elementary/Middle","note":"GAL lead: Ellyn Berkowitz & Zabrina Harris. Email as listed: ECBerkowitz@bcps.k12.md.us & ZHarris@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Career Academy","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Carver Vocational-Technical High","note":"GAL lead: Jason Rose. Email as listed: JRose01@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Cecil Elementary","note":"GAL lead: Ryan Kiel. Email as listed: rkiel@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Charles Carroll Barrister Elementary","note":"GAL lead: Camille Greaney. Email as listed: CRGreaney@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"The Historic Cherry Hill Elementary/Middle","note":"GAL lead: Quanya Williams. Email as listed: qwilliams@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"City Neighbors Charter School","note":"GAL lead: Adia Cummings & Desmond Rudd. Email as listed: acummings@cityneighbors.org & drudd@cityneighbors.org. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"City Neighbors Hamilton","note":"GAL lead: Georgina Kramer. Email as listed: GMCreamer@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"City Neighbors High","note":"GAL lead: Brynn Toops. Email as listed: bstoops@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"City Springs Elementary/Middle","note":"GAL lead: Emily Abel. Email as listed: elgarrish@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Claremont School","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Clay Hill Public Charter School","note":"GAL lead: Jenna Adams. Email as listed: jradams@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Collington Square Elementary/Middle","note":"GAL lead: Monique Carr. Ask the school office for contact details. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Commodore John Rodgers Elementary/Middle","note":"GAL lead: Katie Wolf. Email as listed: KWolf@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"ConneXions: A Community Based Arts School","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Coppin Academy","note":"GAL lead: Marcia Grove. Email as listed: MMurray01@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Creative City Public Charter School","note":"GAL lead: Clare Gilmore. Email as listed: CLgilmore01@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Cross Country Elementary/Middle","note":"GAL lead: Katie Bishop. Email as listed: KAJenkins@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"The Crossroads School","note":"GAL lead: Ernest Jones. Email as listed: ERJones@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Curtis Bay Elementary","note":"GAL lead: Raina Somogyi & Kate Amberger. Email as listed: rsomogyi@bcps.k12.md.us & kbamberger@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Dallas F. Nicholas, Sr. Elementary","note":"GAL lead: Tyhera Watts. Email as listed: TWatts@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Dickey Hill Elementary/Middle","note":"GAL lead: Lia Vance. Email as listed: lvance@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Digital Harbor High School","note":"GAL lead: Charlie Roberts. Email as listed: CARoberts@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Dorothy I. Height Elementary","note":"GAL lead: Holly Hood-Mincey. Email as listed: hnhood@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Dr. Bernard Harris, Sr. Elementary","note":"GAL lead: Brandi Worley. Email as listed: BAWorley@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Dr. Nathan A. Pitts-Ashburton Elementary/Middle","note":"GAL lead: Dr. Tami James. Email as listed: thatcher-james@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Dream Academy","note":"GAL lead: Danielle Long. Email as listed: DLong01@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Eager Street Academy","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Edmondson-Westside High","note":"GAL lead: Aliza Zenilman. Email as listed: AHZenilman@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Elmer A. Henderson: A Johns Hopkins Partnership School","note":"GAL lead: Jessalyn Timson. Email as listed: sltimson@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Empowerment Academy","note":"GAL lead: Patricia Kelly. Email as listed: Pkelly@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Excel Academy at Francis M. Wood High","note":"GAL lead: Ashlee Faulcon. Email as listed: ALFaulcon@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Fallstaff Elementary/Middle","note":"GAL lead: Marilyn Nugent. Email as listed: MNugent@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Federal Hill Preparatory Academy","note":"GAL lead: Jessica Baker & Apryl Lannigan. Email as listed: jrbaker01@bcps.k12.md.us & ALannigan@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Forest Park High","note":"GAL lead: Andy Renteria. Email as listed: AERenteria@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Fort Worthington Elementary/Middle","note":"GAL lead: Denise Clark. Email as listed: DAGreen01@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Francis Scott Key Elementary/Middle","note":"GAL lead: Felicity Ross & Ashley Demski. Email as listed: fross@bcps.k12.md.us & andemski@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Franklin Square Elementary/Middle","note":"GAL lead: Taye Rucker. Email as listed: trucker@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Frederick Douglass High","note":"GAL lead: Daniel Parsons. Email as listed: DDParsons@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Frederick Elementary","note":"GAL lead: Jodi Jones. Email as listed: jodi.jones@wearefrederick.org. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Furley Elementary","note":"GAL lead: Margaret Benson. Email as listed: mwbenson@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Furman Templeton Preparatory Academy","note":"GAL lead: Kathy Benton. Email as listed: KLBenton@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Gardenville Elementary","note":"GAL lead: Tenille Garrison. Email as listed: Tgarrison@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Garrett Heights Elementary/Middle","note":"GAL lead: Christine Clark. Email as listed: CClark01@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"George Washington Elementary","note":"GAL lead: Maia Delogu. Email as listed: mjdelogu@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Glenmount Elementary/Middle","note":"GAL lead: Christina Pollack & Deonta Grice. Email as listed: choleczy@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Govans Elementary","note":"GAL lead: Rebecca Wheeler. Email as listed: RWheeler@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Graceland Park/O'Donnell Heights Elementary/Middle","note":"GAL lead: Lauren Andrews. Email as listed: LCAndrews@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"The Green School of Baltimore","note":"GAL lead: Jess Heley & Jose Hernandez. Email as listed: jess.heley@thegsb.org & Jose.hernandez@thegsb.org. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Green Street Academy","note":"GAL lead: Madeline Large. Email as listed: MALarge@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Gwynns Falls Elementary","note":"GAL lead: Ulrica Berry & Tanniece Chinn. Email as listed: UBerry@bcps.k12.md.us & TChinn01@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Hamilton Elementary/Middle","note":"GAL lead: Sandra Knutson. Email as listed: seknutson@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Hampden Elementary/Middle","note":"GAL lead: Meredith Kroger. Email as listed: MKroger@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Hampstead Hill Academy","note":"GAL lead: Amanda Kowalik. Email as listed: akowalik@hha47.org. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Harford Heights Elementary","note":"GAL lead: Hope Kimbrow. Email as listed: HAKimbrow@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Harlem Park Elementary/Middle","note":"GAL lead: Angela Franklin & Kimberly Felton & Sanora Dutton & Dr. Ashley Battle. Email as listed: ARFranklin01@bcps.k12.md.us & Kfelton@bcps.k12.md.us & SLDutton@bcps.k12.md.us & ABattle@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Hazelwood Elementary/Middle","note":"GAL lead: Erica Foote. Email as listed: EFoote@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Highlandtown Elementary/Middle #215","note":"GAL lead: Susan Moore. Email as listed: SAMoore@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Highlandtown Elementary/Middle #237","note":"GAL lead: Dr. Lisa Calicchia & Shaleshae March. Email as listed: lcalicchia@bcps.k12.md.us & SJMarch@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Hilton Elementary","note":"GAL lead: Larissa Bagley-Shaw. Email as listed: LBagley@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"The Historic Samuel Coleridge-Taylor Elementary","note":"GAL lead: Emily Cupps. Email as listed: ercupps@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Holabird Academy","note":"GAL lead: Samantha Sines Gergela. Email as listed: SRSines@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Home and Hospital Program","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"James McHenry Elementary/Middle","note":"GAL lead: Renee Samuel. Email as listed: RFSamuel@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"John Ruhrah Elementary/Middle","note":"GAL lead: Blakely Deutsch. Email as listed: BDGlotfelty@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Johnston Square Elementary","note":"GAL lead: Amber Seriki. Email as listed: acseriki@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Joseph C. Briscoe Academy","note":"GAL lead: Andrea Nish. Email as listed: ANNish@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Katherine Johnson Global Academy","note":"GAL lead: Alexus Applegate. Email as listed: AApplegate@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"KIPP Harmony Academy","note":"GAL lead: C. Wells & B. Nornhold & T. Crossdale. Email as listed: cwells@kippbaltimore.org & bnornhold@kippbaltimore.org & tcrossdale@kippbaltimore.org. From the BCPS GAL leads list for 2026 to 2027, checked December 2026. KIPP Baltimore's gifted page (updated October 30, 2025) says KIPP Harmony Academy serves PreK to grade 5 and KIPP Ujima Village Academy serves grades 6 to 8. All kindergarteners take the NNAT3 by the end of December, gifted students in grades 1 to 5 are grouped in GAL cluster homerooms, and middle school students can take honors courses, the Advanced Math Program (Algebra I in grade 8), and Advanced Reading Comprehension (English I in grade 9). General contact: info@kippbaltimore.org or 443-642-2027.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"KIPP Ujima Village Academy","note":"KIPP Baltimore's gifted page (updated October 30, 2025) says KIPP Harmony Academy serves PreK to grade 5 and KIPP Ujima Village Academy serves grades 6 to 8. All kindergarteners take the NNAT3 by the end of December, gifted students in grades 1 to 5 are grouped in GAL cluster homerooms, and middle school students can take honors courses, the Advanced Math Program (Algebra I in grade 8), and Advanced Reading Comprehension (English I in grade 9). General contact: info@kippbaltimore.org or 443-642-2027.","url":"https://kippbaltimore.org/gifted-advanced-academics/","urlLabel":"KIPP Baltimore gifted page"},
   {"name":"Lakeland Elementary/Middle","note":"GAL lead: Eileen Merriman. Email as listed: emerriman@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Lakewood Elementary","note":"GAL lead: Shawn McKay. Email as listed: smckay01@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Leith Walk Elementary/Middle","note":"GAL lead: Nicole Hall. Email as listed: NHall@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Liberty Elementary","note":"GAL lead: Candace James & Manisha Sapkota. Email as listed: Cajames01@bcps.k12.md.us & MSapkota@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Lillie May Carroll Jackson School","note":"GAL lead: Nikia Reynolds. Email as listed: nsreynolds@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Lois T. Murray Elementary/Middle","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Maree Garnett Farring Elementary/Middle","note":"GAL lead: Chasity Nicoli. Email as listed: cnicoli@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Margaret Brent Elementary/Middle","note":"GAL lead: Amber Wood. Email as listed: ARWood@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Mary Ann Winterling Elementary at Bentalou","note":"GAL lead: Brianna Punte. Email as listed: BFPunte@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Mary E. Rodman Elementary","note":"GAL lead: Lisa Harrison. Email as listed: ldharrison@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Matthew A. Henson Elementary","note":"GAL lead: Megan Prutzer. Email as listed: MLPrutzer@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Medfield Heights Elementary","note":"GAL lead: Megan Waller. Email as listed: mepingel@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Mergenthaler Vocational-Technical High","note":"GAL lead: Jessica Stith. Email as listed: JStith@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Middle Alternative Program","note":"GAL lead: L. Wilson. Email as listed: LWilson04@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Midtown Academy","note":"GAL lead: Donna Dean. Email as listed: DJDean@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Montebello Elementary/Middle","note":"GAL lead: Tara Singleton-Welch. Email as listed: tssingletonwelch@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Moravia Park Elementary","note":"GAL lead: Jeanine Disviscour. Email as listed: JADisviscour@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Morrell Park Elementary/Middle","note":"GAL lead: Kimberly Spears. Email as listed: KHSpears@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Mount Royal Elementary/Middle","note":"GAL lead: Erica Dunston. Email as listed: esdunston@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"The Mount Washington School","note":"GAL lead: Lee Homesley. Email as listed: LWHomesley@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"National Academy Foundation","note":"GAL lead: Latonya Donaldson. Email as listed: LADonaldson@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"North Bend Elementary/Middle","note":"GAL lead: Abbie Johnson. Email as listed: aljohnson@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Northwood Elementary","note":"GAL lead: Amber Kilcoyne. Email as listed: Akilcoyne@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Park Heights Academy","note":"GAL lead: Ebony Allen. Email as listed: EOwens@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Patterson High","note":"GAL lead: Hannah Scouten. Email as listed: HGScouten@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Patterson Park Public Charter School","note":"GAL lead: Janet Pinkett. Email as listed: Janet.Pinkett@bluebirdnet.org. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Paul Laurence Dunbar High","note":"GAL lead: Meredith Maddox. Email as listed: MSMaddox@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Pimlico Elementary/Middle","note":"GAL lead: Thomas Judd. Email as listed: twjudd@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"P-TECH at Carver Vocational-Technical High School","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"P-TECH at Digital","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"P-TECH at Paul Laurence Dunbar High School","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"The Reach! Partnership School","note":"GAL lead: Anita Snyder. Email as listed: amontes@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Reginald F. Lewis High","note":"GAL lead: Gracie Murray. Email as listed: CGShewell@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Renaissance Academy","note":"GAL lead: LaCrystal Wiggins. Email as listed: LCForeman@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Robert W. Coleman Elementary","note":"GAL lead: Lakia Wilson. Email as listed: LColter@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Roland Park Elementary/Middle","note":"GAL lead: Kristen McGinness. Email as listed: KBMcGinness@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Rosemont Elementary/Middle","note":"GAL lead: DaMariah Jones. Email as listed: drjones@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Sandtown-Winchester Achievement Academy","note":"GAL lead: Esme Bentil. Email as listed: EBentilDawson@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Sharp-Leadenhall Elementary/Middle","note":"GAL lead: Michelle Hiegel. Email as listed: mbrennan@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Sinclair Lane Elementary","note":"GAL lead: Tiffany Friend. Email as listed: TBurton@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Southwest Baltimore Community School","note":"GAL lead: Caitlin Smith. Email as listed: csmith05@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Stadium School","note":"GAL lead: Bahiya Augustin. Email as listed: baugustin@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Success Academy (East & West)","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Tench Tilghman Elementary/Middle","note":"GAL lead: Melinda Bowersox. Email as listed: MBowersox@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"The Belair-Edison School","note":"GAL lead: Lindsay Fitzpatrick. Email as listed: LEFitzpatrick@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Thomas Johnson Elementary/Middle","note":"GAL lead: Lindsay Labar. Email as listed: lmlabar@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Tunbridge Public Charter School","note":"GAL lead: Karen Golimowska. Email as listed: kaporter@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Vanguard Collegiate Middle","note":"GAL lead: Chandra Perkins. Email as listed: CRPerkins@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Violetville Elementary/Middle","note":"GAL lead: Misha Johnson. Email as listed: MOBazemore@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Vivien T. Thomas Medical Arts Academy","note":"GAL lead: Trish Singleterry & Virgilio Alcayde. Email as listed: TNSingleterry@bcps.k12.md.us & VAlcayde@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Walter P. Carter Elementary/Middle","note":"GAL lead: Shanell Bryant. Email as listed: SLBryant@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Waverly Elementary/Middle","note":"GAL lead: John Glatz. Email as listed: jjglatz@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Western High","note":"GAL lead: Brittany Horne. Email as listed: bjhorne@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Westport Academy","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Wildwood Elementary/Middle","note":"GAL lead: Trevea Lambirth & Gillian DiMuzio. Email as listed: TNPaschall@bcps.k12.md.us & GDiMuzio@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"William Paca Elementary","note":"GAL lead: Abeni Amidu. Email as listed: AFAmidu@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"William S. Baer School","note":"GAL lead: Zulema Sockwell-Moore. Email as listed: ZSockwell@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Windsor Hills Elementary/Middle","note":"GAL lead: Ben Blackburn. Email as listed: blblackburn@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Wolfe Street Academy","note":"GAL lead: Ashley Green. Email as listed: ATGreen@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Woodhome Elementary/Middle","note":"GAL lead: Nicole Butler. Email as listed: Nabutler@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Yorkwood Elementary","note":"GAL lead: Ruanne Bongon. Email as listed: Rbongon@bcps.k12.md.us. From the BCPS GAL leads list for 2026 to 2027, checked December 2026.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"},
   {"name":"Youth Opportunity","note":"The BCPS GAL leads list for 2026 to 2027 names no one for this school. Ask the school office who handles GT.","url":"https://cityschools2013-my.sharepoint.com/:x:/g/personal/aclough_bcps_k12_md_us/IQDQ7i4r5qXKT7aorvET4Nm2AWnyKea3FdmicJ6rRowpHIY","urlLabel":"BCPS GAL leads list"}
  ],
  "appeal":{
   "days":15,
   "unit":"calendar days",
   "from":"the results",
   "to":"the district, under Regulation IHBB-RA",
   "next":"The district answers within 15 working days. A further appeal to the Board is due within 30 days.",
   "how":"with the online appeals form on the Gifted and Advanced Learning page"
  },
  "srcDocs":"Regulation IHBB-RA",
  "url":"https://www.baltimorecityschools.org/page/gifted-and-advanced-learning",
  "transfer":[
   "Students who enroll after kindergarten can take the ability screener once they are placed in a school.",
   "This school system's pages do not say whether an identification from elsewhere carries over."
  ],
  "screening":[
   "Every kindergartner is screened in the first semester with the NNAT3.",
   "After kindergarten, achievement data can trigger screening.",
   "Three tiers: Talent Development (NNAT3 75th to 99th percentile), Advanced (80th to 89th on ability and achievement), and Gifted (90th to 99th on both).",
   "When a score falls just below a cutoff, the district can consider homelessness, special education, trauma, poverty, or learning English.",
   "Parents, students, or teachers can request identification with the online form at any grade.",
   "Once a child is identified, the level is not taken away, and it can move up."
  ],
  "fulltime":"No full-time GT classroom. Advanced Academics middle schools and the Ingenuity Project are selective programs through the school choice process, starting in grade 6; formal GAL identification is not required.",
  "contact":[
   ["District GT coordinator",{"name":"Alex Clough","role":"Educational Specialist for Gifted and Advanced Learning","email":"aclough@bcps.k12.md.us"}],
   ["Office address","200 East North Avenue, Baltimore, MD 21202"],
   ["At your school","Every school has a named GAL lead."],
   ["AP coordinators",[{"name":"Sean Keatley","email":"spkeatley@bcps.k12.md.us"},{"name":"Alex Clough","email":"aclough@bcps.k12.md.us"}]],
   ["IB coordinators",[{"name":"John Neubauer","email":"JJNeubauer@bcps.k12.md.us","role":"PYP, MYP, DP"}]]
  ],
  "grades":{
   "35":[
    ["ask","SENG parent group and monthly office hours","Live Baltimore reported on May 16, 2025 that the Gifted and Advanced Learning office facilitates a Supporting the Emotional Needs of the Gifted (SENG) parent group, holds virtual office hours for GAL families on the third Tuesday of every month, and hosts Get to Know Gifted events during the school year. City Schools' own pages don't list these, so ask the GAL office for current dates."],
    ["yes","Individualized Learning Plan (ILP)","Written with the GAL lead, teachers, parents, and the student within three months of identification, reviewed each year, with progress updates each quarter. The plan covers academic, social, and emotional support."],
    ["yes","Cluster grouping with enrichment","Jacob's Ladder, Project M2 and M3, William and Mary units, and Renzulli Learning."],
    ["yes","Talent Mentoring Program (grade 3)","University of Maryland School of Medicine mentors work with students for about an hour a week over the school year, and each school has a program liaison. Only some schools take part, so ask the GAL lead about yours."],
    ["ask","Advanced Academics and Ingenuity Project","Grade 5 students apply through middle school choice."],
    ["ask","Whole grade or subject acceleration","Whole grade requests go to the Teaching and Learning Office. Subject acceleration needs its approval before placement. Use the online forms on the GAL page (English, French, Spanish)."]
   ],
   "68":[
    ["ask","SENG parent group and monthly office hours","Live Baltimore reported on May 16, 2025 that the Gifted and Advanced Learning office facilitates a Supporting the Emotional Needs of the Gifted (SENG) parent group, holds virtual office hours for GAL families on the third Tuesday of every month, and hosts Get to Know Gifted events during the school year. City Schools' own pages don't list these, so ask the GAL office for current dates."],
    ["yes","Individualized Learning Plan (ILP)","Written with the GAL lead, teachers, parents, and the student within three months of identification, reviewed each year, with progress updates each quarter. The plan covers academic, social, and emotional support."],
    ["yes","Honors in all core subjects","Identified Gifted and Advanced students must be invited. Other students can qualify with a test score above grade level, a final grade of 85 or higher, or 85 or higher on an end of course assessment, plus an interest survey and consultation."],
    ["yes","Advanced Academics schools and the Ingenuity Project","Selective, by application through school choice."],
    ["ask","Subject acceleration or credit by exam","Request through the GAL page."]
   ],
   "912":[
    ["ask","SENG parent group and monthly office hours","Live Baltimore reported on May 16, 2025 that the Gifted and Advanced Learning office facilitates a Supporting the Emotional Needs of the Gifted (SENG) parent group, holds virtual office hours for GAL families on the third Tuesday of every month, and hosts Get to Know Gifted events during the school year. City Schools' own pages don't list these, so ask the GAL office for current dates."],
    ["yes","Individualized Learning Plan (ILP)","Written with the GAL lead, teachers, parents, and the student within three months of identification, reviewed each year, with progress updates each quarter. The plan covers academic, social, and emotional support."],
    ["yes","Honors and AP at all high schools","Every high school must offer honors and AP or IB. Students not identified can qualify with an 85 or higher, MCAP level 5, or a PSAT or SAT score of 560 or higher."],
    ["yes","Ingenuity Project at Baltimore Polytechnic Institute",""],
    ["yes","International Baccalaureate at Baltimore City College",""],
    ["yes","Dual enrollment and mentorships",""]
   ],
   "k2":[["ask", "SENG parent group and monthly office hours", "Live Baltimore reported on May 16, 2025 that the Gifted and Advanced Learning office facilitates a Supporting the Emotional Needs of the Gifted (SENG) parent group, holds virtual office hours for GAL families on the third Tuesday of every month, and hosts Get to Know Gifted events during the school year. City Schools' own pages don't list these, so ask the GAL office for current dates."],
    [
     "yes",
     "Individualized Learning Plan (ILP)",
     "Written with the GAL lead, teachers, parents, and the student within three months of identification, reviewed each year, with progress updates each quarter. The plan covers academic, social, and emotional support."
    ]
   ]
  },
  "contactSource":"msde-coordinators"
 },
 "baltcounty":{
  "checked":"November 2026",
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/baltimore-county",
   "first":"2026-08-31",
   "last":"2027-06-17",
   "supt":{"name":"Dr. William Heiser","role":"Superintendent","phone":"443-809-4554"},
   "addr":"6901 N. Charles St, Towson, MD 21204",
   "checked":"December 2026"
  },
  "scr":{"g":[2,5],"t":"Grades 2 and 5"},
  "name":"Baltimore County Public Schools",
  "short":"Baltimore County",
  "twoe":{
   "note":"Baltimore County defines twice exceptional students as students with a disability who are also gifted, and offers a handout, a parent presentation, and links to national resources. The page does not describe specific 2e services, a program name, or how to request them, so ask your child's school or the contact listed here. Details checked November 2026.",
   "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/twice-_exceptionality__2e_",
   "contact":{"name":"BCPS central office","role":"Main office","phone":"443-809-4554"}
  },
  "el3e":{
   "note":"Baltimore County's ESOL Welcome Center helps families who are new to the district and speak a language other than English. To get an ESOL screening, enroll your child at the zoned school first, and if the school decides your child should be screened, call the Welcome Center to make an appointment. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.bcps.org/curriculum/programsandoptions/multilingual_achievement/welcome_center",
   "contact":{"name":"BCPS ESOL Welcome Center","role":"Main office","phone":"443-809-6752"}
  },
  "level":"detailed",
  "schools":[
   {
    "name":"Arbutus Elementary",
    "note":"Advanced Academics facilitator: Monica Macander, mmacander@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Arbutus Middle",
    "note":"Advanced Academics facilitator: Taylor Edwards, tedwards2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Baltimore Highlands Elementary",
    "note":"Advanced Academics facilitator: Jessica Nanney, jnanney@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Battle Grove Elementary",
    "note":"Advanced Academics facilitator: Susan Vohrer, svohrer@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Bear Creek Elementary",
    "note":"Advanced Academics facilitator: Christine Rider, crider@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Bedford Elementary",
    "note":"Advanced Academics facilitator: Tonia Roberts, troberts2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Berkshire Elementary",
    "note":"Advanced Academics facilitator: James Matamoros, jmatamoros@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Carney Elementary",
    "note":"Advanced Academics facilitator: Heather Oettel, hoettel@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Carroll Manor Elementary",
    "note":"Advanced Academics facilitator: Sheri Metzbower, smetzbower@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Catonsville Center for Alternative Studies",
    "note":"Advanced Academics facilitator: Shannon Taylor, staylor11@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Catonsville Elementary",
    "note":"Advanced Academics facilitator: Erin Ledford, eledford@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Catonsville High",
    "note":"Advanced Academics facilitator: Jo-Ellen O'Dell, jodell@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Catonsville Middle",
    "note":"Advanced Academics facilitator: Jason Eisenberg & Brittany Jakubowski, jeisenberg@bcps.org, bjakubowski@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Cedarmere Elementary",
    "note":"Advanced Academics facilitator: Keith Peters, kpeters2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Chadwick Elementary",
    "note":"Advanced Academics facilitator: Alison Benkovic, abenkovic@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Chapel Hill Elementary",
    "note":"Advanced Academics facilitator: Kim Reynolds, kreynolds@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Charlesmont Elementary",
    "note":"Advanced Academics facilitator: Heather Young, hmeushaw@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Chase Elementary",
    "note":"Advanced Academics facilitator: Megan Akers, makers@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Chatsworth School",
    "note":"Advanced Academics facilitator: Jade Johnson, jjohnson7@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Chesapeake High",
    "note":"Advanced Academics facilitator: Michael Homishak, mhomishak@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Chesapeake Terrace Elementary",
    "note":"Advanced Academics facilitator: Jaclyn Charles & Amanda Amrhine, jcharles2@bcps.org, aamrhine@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Church Lane Elementary",
    "note":"Advanced Academics facilitator: Arianna Maine, amaine@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Cockeysville Middle",
    "note":"Advanced Academics facilitator: Maureen Trentzsch, mtrentzsch@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Colgate Elementary",
    "note":"Advanced Academics facilitator: Christine Heckert, checkert@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Cromwell Valley Elementary Regional Magnet",
    "note":"Advanced Academics facilitator: Carrie Keeney, ckeeney@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Deep Creek Elementary",
    "note":"Advanced Academics facilitator: Leah Thompson, lthompson6@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Deer Park Elementary",
    "note":"Advanced Academics facilitator: Laura Lloyd, llloyd@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Deer Park Middle Magnet School",
    "note":"Advanced Academics facilitator: Mallory English, menglish2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Dogwood Elementary",
    "note":"Advanced Academics facilitator: Charday Sutton & Anna Voystock, csutton@bcps.org, avoystock@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Dulaney High",
    "note":"Advanced Academics facilitator: John Komosa, jkomosa@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Dumbarton Middle",
    "note":"Advanced Academics facilitator: Jenelle Mathis, jmathis@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Dundalk Elementary",
    "note":"Advanced Academics facilitator: Nathaniel Whiteley, nwhiteley@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Dundalk High",
    "note":"Advanced Academics facilitator: Emily Dewlin, edewlin2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Dundalk Middle",
    "note":"Advanced Academics facilitator: June McClelland, jmcclelland@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Eastern Technical High School",
    "note":"Advanced Academics facilitator: Stacey Kalwa, skalwa@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Edgemere Elementary",
    "note":"Advanced Academics facilitator: Amanda Katrinak, akatrinak@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Edmondson Heights Elementary",
    "note":"Advanced Academics facilitator: Kristin Weston, kweston@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Elmwood Elementary",
    "note":"Advanced Academics facilitator: Florence Conway, fconway@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Essex Elementary",
    "note":"Advanced Academics facilitator: Jennifer Karolkowski, jkarolkowski2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Featherbed Lane Elementary",
    "note":"Advanced Academics facilitator: Mike Gifford & Leigh Stanfield, mgifford@bcps.org, lstanfield@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Fifth District Elementary",
    "note":"Advanced Academics facilitator: Mark DiPaula, mdipaula2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Fort Garrison Elementary",
    "note":"Advanced Academics facilitator: Stacy Siegel, ssiegel@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Franklin Elementary",
    "note":"Advanced Academics facilitator: Yardley Young, yyoung@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Franklin High",
    "note":"Advanced Academics facilitator: Abbie Stiffler, mstiffler@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Franklin Middle",
    "note":"Advanced Academics facilitator: Lawrence Zuckerman, lzuckerman@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Fullerton Elementary",
    "note":"Advanced Academics facilitator: Lori Tagliaferro, ltagliaferro2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"General John Stricker Middle",
    "note":"Advanced Academics facilitator: Rachel Jennings, rjennings@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"George Washington Carver Center for Arts and Technology",
    "note":"Advanced Academics facilitator: Debbie Glassman, dglassman@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Glenmar Elementary",
    "note":"Advanced Academics facilitator: Maria Polikandriotis, mpolikandriotis@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Glyndon Elementary",
    "note":"Advanced Academics facilitator: Jessica Conway, jconway2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Grange Elementary",
    "note":"Advanced Academics facilitator: Richard York, ryork@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Gunpowder Elementary",
    "note":"Advanced Academics facilitator: Joanna Churchill, jchurchill@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Halethorpe Elementary",
    "note":"Advanced Academics facilitator: Jennifer Givens, jcaplan@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Halstead Academy",
    "note":"Advanced Academics facilitator: Melanie Anderson, manderson13@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Hampton Elementary",
    "note":"Advanced Academics facilitator: Diana Williams, dwilliams25@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Harford Hills Elementary",
    "note":"Advanced Academics facilitator: Alexandra Lugenbeel, alugenbeel@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Hawthorne Elementary",
    "note":"Advanced Academics facilitator: Darla Taylor, dtaylor2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Hebbville Elementary",
    "note":"Advanced Academics facilitator: Eunique Gray, egray2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Hereford High",
    "note":"Advanced Academics facilitator: Michelle Stachura & Barbara Plunkert, mstachura@bcps.org, bplunkert@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Hereford Middle",
    "note":"Advanced Academics facilitator: Ashley Mullinax, amullinax@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Hernwood Elementary",
    "note":"Advanced Academics facilitator: Shavit Poland, spoland@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Hillcrest Elementary",
    "note":"Advanced Academics facilitator: Bridget Quinn & Mike Cooney, mquinn@bcps.org, mcooney@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Holabird Middle",
    "note":"Advanced Academics facilitator: Meghan Staley, mstaley@bcps.org. Also: Nikolas Kight, nkight@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Honeygo Elementary",
    "note":"Advanced Academics facilitator: Jessica Nies & Tricia Sokolowski, jnies@bcps.org, tsokolowski@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Jacksonville Elementary",
    "note":"Advanced Academics facilitator: Kelly Stewart, kstewart7@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Johnnycake Elementary",
    "note":"Advanced Academics facilitator: Neserene El-Fayoumy, nelfayoumy@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Joppa View Elementary",
    "note":"Advanced Academics facilitator: Dianne Libercci, dlibercci@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Kenwood High",
    "note":"Advanced Academics facilitator: Sarah Texel, stexel@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Kingsville Elementary",
    "note":"Advanced Academics facilitator: Elizabeth Yeagy, eyeagy@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Lansdowne Elementary",
    "note":"Advanced Academics facilitator: Rachel Budny, rbudny@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Lansdowne High",
    "note":"Advanced Academics facilitator: Greg Grabowski, ggrabowski@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Lansdowne Middle",
    "note":"Advanced Academics facilitator: Bill Scheurer, wscheurer@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Loch Raven Technical Academy",
    "note":"Advanced Academics facilitator: Elizabeth Kreutzer & Jim Pettitt, ekreutzer@bcps.org, jpettitt@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Logan Elementary",
    "note":"Advanced Academics facilitator: Dana Jackson, djackson13@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Lutherville Laboratory Elementary",
    "note":"Advanced Academics facilitator: Jamie Nicholson, jnicholson@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Lyons Mill Elementary",
    "note":"Advanced Academics facilitator: Michael Poissant & Kara Hammersla, mpoissant@bcps.org, khammersla@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Mars Estates Elementary",
    "note":"Advanced Academics facilitator: Jenifer Crisp, jcrisp@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Martin Boulevard Elementary",
    "note":"Advanced Academics facilitator: Dawn Sollenberger, dsollenberger@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Mays Chapel Elementary",
    "note":"Advanced Academics facilitator: Stephanie Stefanik, sstefanik@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"McCormick Elementary",
    "note":"Advanced Academics facilitator: Monica Lewis, mlewis10@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Middle River Middle",
    "note":"Advanced Academics facilitator: Maria King, mking9@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Middleborough Elementary",
    "note":"Advanced Academics facilitator: Laura Tinker, ltinker@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Middlesex Elementary",
    "note":"Advanced Academics facilitator: Cathy Konkle, ckonkle@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Milbrook Elementary",
    "note":"Advanced Academics facilitator: Amy Levitt, alevitt@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Milford Mill Academy",
    "note":"Advanced Academics facilitator: Robert Childs & Ken Berlett, rchilds@bcps.org, kberlett@bcps.org. From the BCPS facilitator list, checked December 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"New Town Elementary",
    "note":"Advanced Academics facilitator: Christine Cave, ccave@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"New Town High",
    "note":"Advanced Academics facilitator: Chanell Owens, cowens2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Northwest Academy of Health Sciences",
    "note":"Advanced Academics facilitator: Keisha Solomon, ksolomon3@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Norwood Elementary",
    "note":"Advanced Academics facilitator: Katharine O'Hare, kohare@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Oakleigh Elementary",
    "note":"Advanced Academics facilitator: Kim Bley, kbley@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Oliver Beach Elementary",
    "note":"Advanced Academics facilitator: Tracy Tegeler, ttegeler@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Orems Elementary",
    "note":"Advanced Academics facilitator: Meghan Kovacs, mkovacs@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Overlea High",
    "note":"Advanced Academics facilitator: Katina Harris, kharris5@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Owings Mills Elementary",
    "note":"Advanced Academics facilitator: Lisa Fletcher, lfletcher@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Owings Mills High",
    "note":"Advanced Academics facilitator: Emily Blumenauer, eblumenauer@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Padonia International Elementary",
    "note":"Advanced Academics facilitator: Rebecca Moreau, rmoreau@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Parkville High",
    "note":"Advanced Academics facilitator: Matthew Hebert, mhebert@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Parkville Middle",
    "note":"Advanced Academics facilitator: Philip O'Brocki, pobrocki@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Patapsco High and Center for Arts",
    "note":"Advanced Academics facilitator: Julie Cutlip, jcutlip@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Perry Hall Elementary",
    "note":"Advanced Academics facilitator: Lauren Backert, lbackert@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Perry Hall High",
    "note":"Advanced Academics facilitator: Matthew Ferenschak, mferenschak@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Perry Hall Middle",
    "note":"Advanced Academics facilitator: Carly Farkas, cfarkas@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Pikesville High",
    "note":"Advanced Academics facilitator: Greg Hrinda, ghrinda@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Pikesville Middle",
    "note":"Advanced Academics facilitator: Traci Grogin, tgrogin@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Pine Grove Elementary",
    "note":"Advanced Academics facilitator: Valerie Berkey, vberkey@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Pine Grove Middle",
    "note":"Advanced Academics facilitator: Betsy Cummings & Stacey Coffman, ecummings@bcps.org, scoffman@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Pinewood Elementary",
    "note":"Advanced Academics facilitator: Tyne Hake, thake@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Pleasant Plains Elementary",
    "note":"Advanced Academics facilitator: Stephanie Hales & Stephanie Miszczuk, shales@bcps.org, smiszczuk@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Pot Spring Elementary",
    "note":"Advanced Academics facilitator: K. LeeAnne Barnett, kbarnett@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Powhatan Elementary",
    "note":"Advanced Academics facilitator: Ann Custis, acustis@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Prettyboy Elementary",
    "note":"Advanced Academics facilitator: Sherilyn Hale, shale2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Randallstown Elementary",
    "note":"Advanced Academics facilitator: Melissa Dierdorff, mdierdorff@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Randallstown High",
    "note":"Advanced Academics facilitator: Natalie Griffin, ngriffin@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Red House Run Elementary",
    "note":"Advanced Academics facilitator: Christine Leppert, cleppert@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Reisterstown Elementary",
    "note":"Advanced Academics facilitator: Andrea Lauber & Julia Cicero, alauber@bcps.org, jcicero@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Relay Elementary",
    "note":"Advanced Academics facilitator: Esther Park, epark2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Riderwood Elementary",
    "note":"Advanced Academics facilitator: Mary Lord, mlord@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Ridgely Middle",
    "note":"Advanced Academics facilitator: John Ayres, jayres@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Riverview Elementary",
    "note":"Advanced Academics facilitator: Ashley Battersby, abattersby@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Rodgers Forge Elementary",
    "note":"Advanced Academics facilitator: Jessica Rossi, jrossi@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Sandalwood Elementary",
    "note":"Advanced Academics facilitator: Tabitha Nielsen, tnielsen@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Sandy Plains Elementary",
    "note":"Advanced Academics facilitator: Lisa Stewart, lstewart@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Scotts Branch Elementary",
    "note":"Advanced Academics facilitator: Lara Ward, lward5@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Seneca Elementary",
    "note":"Advanced Academics facilitator: Amy Romecki, aromecki@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Seven Oaks Elementary",
    "note":"Advanced Academics facilitator: Alexander Traut, atraut@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Seventh District Elementary",
    "note":"Advanced Academics facilitator: Ashley Lippenholz, alippenholz@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Shady Spring Elementary",
    "note":"Advanced Academics facilitator: Jena Conway, jthornton6@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Southwest Academy",
    "note":"Advanced Academics facilitator: Tina Dixon, tdixon@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Sparks Elementary",
    "note":"Advanced Academics facilitator: Coralea Tarlton, ctarlton@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Sparrows Point High",
    "note":"Advanced Academics facilitator: Melissa Hummel, mhummel2@bcps.org. From the BCPS facilitator list, checked December 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Sparrows Point Middle",
    "note":"Advanced Academics facilitator: Jessica Stamoulis, jstamoulis@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Stemmers Run Middle",
    "note":"Advanced Academics facilitator: Katherine Rice, krice3@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Stoneleigh Elementary",
    "note":"Advanced Academics facilitator: Tracy Valentine, tvalentine@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Sudbrook Magnet Middle",
    "note":"Advanced Academics facilitator: Jodie Virago, jvirago@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Summit Park Elementary",
    "note":"Advanced Academics facilitator: Laina Marks, lmarks@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Sussex Elementary",
    "note":"Advanced Academics facilitator: Sarah Schlenoff, sschlenoff@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Timber Grove Elementary",
    "note":"Advanced Academics facilitator: Okemeteri Okoto, oesiekpe@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Timonium Elementary",
    "note":"Advanced Academics facilitator: Molly Wilson, mwilson16@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Towson High",
    "note":"Advanced Academics facilitator: Simon Briggs, sbriggs@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Victory Villa Elementary",
    "note":"Advanced Academics facilitator: Melissa Ross, mross3@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Villa Cresta Elementary",
    "note":"Advanced Academics facilitator: Michelle McGraw, mmcgraw@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Vincent Farm Elementary",
    "note":"Advanced Academics facilitator: Anne Marie Burdette, aburdette@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Warren Elementary",
    "note":"Advanced Academics facilitator: Erin Hays, ehays@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Watershed Public Charter",
    "note":"Advanced Academics facilitator: Laura Guelcher, lguelcher@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Wellwood International School",
    "note":"Advanced Academics facilitator: Caitlyn Goff & Elizabeth Watts, cgoff@bcps.org, ewatts@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"West Towson Elementary",
    "note":"Advanced Academics facilitator: Melissa Wachs, mwachs@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Westchester Elementary",
    "note":"Advanced Academics facilitator: Stephanie Miele, smiele@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Western School of Technology",
    "note":"Advanced Academics facilitator: Jeremy Carlino, jcarlino@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Westowne Elementary",
    "note":"Advanced Academics facilitator: Dawn Ingle, dingle2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Winand Elementary",
    "note":"Advanced Academics facilitator: Mary McMullen, mmcmullen@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Windsor Mill Middle",
    "note":"Advanced Academics facilitator: Shannon Taylor, staylor11@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Winfield Elementary",
    "note":"Advanced Academics facilitator: Norma Jacobs, njacobs@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Woodbridge Elementary",
    "note":"Advanced Academics facilitator: Michelle Schweiger, mschweiger@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Woodholme Elementary",
    "note":"Advanced Academics facilitator: Amanda Snyder, asnyder5@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Woodlawn High",
    "note":"Advanced Academics facilitator: Shannon O'Brocki-Kreft, sobrocki2@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Woodlawn Middle",
    "note":"Advanced Academics facilitator: Kim Dupre & Dana Whelchel, kdupre@bcps.org, dwhelchel@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/secondary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   },
   {
    "name":"Woodmoor Elementary",
    "note":"Advanced Academics facilitator: Erin McHugh, emchugh@bcps.org. From the BCPS facilitator list, checked September 2026.",
    "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/contact_your_school/elementary_advanced_academics_facilitators",
    "urlLabel":"Advanced Academics facilitator list"
   }
  ],
  "fullTimeStatus":"selective",
  "ftd":{
   "who":"Students who apply to magnet programs at elementary, middle, and high schools. These are not GT classrooms.",
   "where":"Ask the magnet office at 443-809-4127 for the list of schools.",
   "how":"Central application. High school programs include assessments.",
   "transport":"Only inside each program's transportation zone, from pickup points at schools."
  },
  "dates":[
   {"label":"Magnet applications for 2027 to 2028 (decisions come January 8, 2027, for elementary and middle, February 19, 2027, for high school)","start":"2026-09-15T12:00:00","startText":"September 15, 2026, at noon","end":"2026-10-20T13:00:00","endText":"October 20, 2026, at 1 p.m."},
   {"label":"Academic acceleration requests","end":"2027-05-15T23:59:00","endText":"May 15, 2027"}
  ],
  "essa":"https://www.bcps.org/UserFiles/Servers/Server_2744/File/2022%20Local%20Every%20Student%20Succeeds%20Act%20(ESSA)%20Consolidated%20Strategic%20Plan.pdf",
  "essaYear":"2022",
  "essaPage":13,
  "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt",
  "appeal":{
   "form":"On the district's Request for Review/Appeals page, linked below, in several languages.",
   "url":"https://www.bcps.org/curriculum/programsandoptions/educational_opportunities_and_services/advanced_academics_gt/request_for_review__appeals",
   "days":15,
   "unit":"school days",
   "from":"the Review and Referral Team decision",
   "to":"the Office of Advanced Academics",
   "how":"with the Request for Advanced Academic Instruction Appeal form",
   "next":"Talk to school staff first. For a placement that starts in August, the office must also have your appeal before May 15, even if 15 school days have not passed. A further appeal goes to the Office of the Superintendent, and placement does not change until the appeal is done."
  },
  "transfer":"From another BCPS school, the receiving school follows the sending school's Review and Referral Team recommendation. From outside BCPS (public, private, or homeschool, grades 3 to 12), BCPS honors documented identification, and the school asks for records of past assessments. If records are incomplete, the student may get a Diagnostic Placement in a GT or Advanced Academics class while the school's Review and Referral Team gathers evidence and recommends placement (Procedures for Transfer Students).",
  "screening":[
   "Universal screening at the end of grades 2 and 5, with families of grade 2 and grade 5 students told of recommended placements by May 1.",
   "In grades 3 and 4, a school Review and Referral Team considers additional students.",
   "Students who need to be exited from math should be exited by the end of grade 3 quarter 2, and schools send letters to families about any change in identification.",
   "Middle school GT teams continue reviewing students in grades 6 to 8.",
   "There are no published cutoffs.",
   "Teams weigh CogAT, STAR reading and math, grades, curriculum assessments, and teacher and parent surveys, and grade 5 adds MCAP.",
   "For grades 3 and 4, a STAR percentile above 95 is very strong evidence, 90 to 94 strong, 80 to 89 moderate, and 79 or below no evidence unless scores are rising.",
   "Screening is finished by mid April, and grade 2 and grade 5 recommendations are entered by May 1.",
   "A Diagnostic Placement lets a student with conflicting data try a GT or Advanced Academics course for one marking period.",
   "A missing parent survey does not count against a student.",
   "In grades 6 to 12, a teacher, parent, administrator, counselor, or the student can ask for a review at any time. The review uses teacher surveys, work samples, parent surveys, STAR and MCAP data, and a conversation with the student. High school students can also self select advanced courses.",
   "The parent request form says the school team answers within 30 business days."
  ],
  "fulltime":"No full-time GT classroom is listed. Magnet programs at elementary, middle, and high schools use a central application.",
  "contact":[
   ["District GT coordinator",{"name":"Robin Hawley Brillante","role":"Advanced Academics Specialist","phone":"443-809-4330","email":"rbrillante@bcps.org"}],
   ["Also listed",{"name":"Jennifer Meehan","role":"Advanced Academics Specialist","phone":"443-809-4330","email":"jmeehan@bcps.org"}],
   ["Office address","2034 Greenspring Dr., Timonium, MD 21093"],
   ["Magnet programs","443-809-4127"],
   ["AP coordinators",[{"name":"LeeAnn Schubert","email":"lschubert2@bcps.org"},{"name":"Robin Hawley-Brillante","email":"rbrillante@bcps.org"}]],
   ["IB coordinators",[{"name":"LeeAnn Schubert","email":"lschubert2@bcps.org","role":"PYP, MYP, DP"}]]
  ],
  "grades":{
   "35":[
    ["yes","Advanced ELA","Advanced, differentiated learning for identified students."],
    ["yes","Advanced Mathematics (grades 3 to 5)","Grade 3 extends into grade 4 standards; grade 5 covers grade 6 and half of grade 7."],
    ["ask","Review and Referral Team (grades 3 and 4)","Ask how to have your child considered."],
    ["ask","Math or grade acceleration","A parent, student, or teacher can ask the school's Review and Referral Team. For a fall placement, the district office must have the request by May 15. An IEP or 504 plan does not rule a child out."],
    ["ask","Magnet programs","Central application. Applications for 2027 to 2028 closed October 20, 2026. Check the district page for the next cycle."]
   ],
   "68":[
    ["yes","GT/Advanced Academics classes","ELA, math, social studies, science, and visual arts."],
    ["ask","Placement","Based on the elementary Review and Referral Team's recommendation, with ongoing review by the middle school GT team."],
    ["ask","Magnet programs","Central application. Applications for 2027 to 2028 closed October 20, 2026. Check the district page for the next cycle."],
    ["ask","Math or grade acceleration","A parent, student, or teacher can ask the school's Review and Referral Team. For a fall placement, the district office must have the request by May 15. An IEP or 504 plan does not rule a child out."]
   ],
   "912":[
    ["yes","GT/Advanced Academics classes",""],
    ["yes","Advanced Placement",""],
    ["yes","Dual credit","With the Community College of Baltimore County."],
    ["ask","Self-selecting advanced courses","Students can choose advanced courses at registration; some have prerequisites."],
    ["ask","Magnet programs","Central application with assessments for high school. Applications for 2027 to 2028 closed October 20, 2026. Check the district page for the next cycle."]
   ],
   "k2":[
    ["yes","Advanced ELA and math opportunities","Novel studies, small-group lessons, research, and enrichment tasks based on each student's readiness."],
    ["ask","Early kindergarten entrance","For children who turn 5 between September 2 and October 14. Send the request to the principal of your home school. The last window was January 15 to May 1, 2026, so ask for this year's dates."],
    ["ask","Math or grade acceleration","A parent, student, or teacher can ask the school's Review and Referral Team. For a fall placement, the district office must have the request by May 15. An IEP or 504 plan does not rule a child out."]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://experience.arcgis.com/experience/7e5dc3b13cba402fb357c68a551f65fd","kind":"addr"}
 },
 "calvert":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/calvert-county",
   "first":"2026-08-25",
   "last":"2027-06-10",
   "supt":{"name":"Dr. Marcus J. Newsome","role":"Superintendent","phone":"443-550-8009"},
   "addr":"1305 Dares Beach Road, Prince Frederick, MD 20678",
   "checked":"December 2026"
  },
  "scr":{"g":[2,7],"t":"Grades 2 and 7"},
  "name":"Calvert County Public Schools",
  "short":"Calvert",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Kelly Smith","role":"Supervisor of Multilingual Learners, ESOL, and World Languages","email":"smithk@calvertnet.k12.md.us"}
  },
  "level":"detailed",
  "appeal":{"to":"the Director of System and Instructional Performance, then the Superintendent","how":"in writing"},
  "identified":{"pct":26,"scope":"grade 3 students","year":"2022 ESSA plan"},
  "srcDocs":"Procedure 2350.1 (December 2026), the 2022 ESSA plan, and the Dual Enrollment Programs page",
  "essa":"https://resources.finalsite.net/images/v1692815046/calvertnetk12mdus/dmsphzt2umtwhv6jwgmk/ESSA-Strategic-Plan-Calvert-County-2022.pdf",
  "essaYear":"2022",
  "dates":[
   {"label":"CogAT screening (grades 2 and 7)","start":"2026-10-01T00:00:00","startText":"October 2026","end":"2026-11-30T23:59:00","endText":"November 2026"},
   {"label":"STEM DAZE trip to the National Air and Space Museum for grades 6 to 8, January 9, 2027","news":true,"end":"2027-01-09T23:59:00","endText":"January 9, 2027","more":{"t":"There are 55 seats. Sign up through the GT newsletter on the district's GT page."}},
   {"label":"FIRST LEGO League robotics competition at Barstow Elementary School, March 18, 2027","news":true,"end":"2027-03-18T23:59:00","endText":"March 18, 2027"}
  ],
  "url":"https://www.calvertnet.k12.md.us/departments/instruction/programs/gate-stem",
  "screening":[
   "Formal identification happens in grades 2 and 7 using multiple measures such as CogAT, i-Ready, MSTAR, Woodcock-Johnson, interviews, portfolios, and nominations, and all students are screened for potential, aptitude, and achievement (Procedure 2350.1).",
   "The 2022 ESSA plan also names NWEA MAP and MCAP for identification. Ask which tests are used now.",
   "Procedure 2350.1 says identified students are served from PreK to grade 12, while the 2022 ESSA plan says services begin in grade 3.",
   "The 2022 ESSA plan reported 26 percent of grade 3 students identified as gifted and talented, a share that fell in later grades."
  ],
  "fulltime":"No full-time or magnet GT program is listed. Whole grade acceleration is an option: parents request it in writing to the principal, the Student Success Team documents academic and developmental factors, other options are tried first, a review conference is held if concerns persist, the Student Services Review Team gives recommendations, and the principal decides for grades 1 to 8 (Procedure 2350.1).",
  "contact":[
   [
    "District GT coordinator",
    {
     "name":"Dr. Crystal Ricks",
     "role":"Supervisor of Gifted & Talented, Articulation, STEM, MESA, and Advanced Learning",
     "phone":"443-550-8047",
     "email":"ricksc@calvertnet.k12.md.us"
    }
   ],
   ["Also listed",{"name":"Jessica Minnich","role":"Gifted and Talented STEAM Specialist","email":"minnichj@calvertnet.k12.md.us"}],
   ["Also listed",{"name":"Nicole Staudinger","role":"Gifted and Talented STEAM Specialist","email":"staudingern@calvertnet.k12.md.us"}],
   ["Office address","1305 Dares Beach Road, Prince Frederick, MD 20678"],
   ["AP coordinators",[{"name":"Joe Sutton","email":"suttonj@calvertnet.k12.md.us"},{"name":"Jackie Jacobs","email":"jacobsj@calvertnet.k12.md.us"}]]
  ],
  "grades":{
   "35":[
    ["yes","Gifted and Advanced Learning Services","Cluster grouping in grades 4 and 5, curriculum compacting, Junior Great Books, Awesome Math, and Renzulli Learning."],
    ["yes","STEM DAZE","Districtwide STEM enrichment."],
    ["yes","MESA","Mathematics, Engineering, Science Achievement. This after school program is for grades 3 to 12. Sign up through your child's teacher or Dr. Crystal Ricks."],
    ["yes","GT Liaison afterschool enrichment",""],
    ["ask","Acceleration","Math, subject, or whole grade acceleration. Parents request grade acceleration in writing to the principal."]
   ],
   "68":[
    ["yes","Gifted and Advanced Learning Services","Including advanced course placement."],
    ["yes","MESA","Mathematics, Engineering, Science Achievement. This after school program is for grades 3 to 12. Sign up through your child's teacher or Dr. Crystal Ricks."],
    ["ask","Subject acceleration",""]
   ],
   "912":[
    ["yes","Honors and Advanced Placement",""],
    ["yes","Dual enrollment","Through the College of Southern Maryland. CCPS pays tuition and fees for its Dual In-School and Dual Enrollment programs, and the High School Educational Planning Guide lists the requirements. CCPS does not pay for concurrent enrollment courses, which do not count toward graduation. Ask your school counselor."],
    ["yes","Early College","Tuition free, for eligible juniors and seniors, with the College of Southern Maryland. Students work toward an associate's degree in Business Administration or a General Studies Transfer Certificate."],
    ["yes","Career and Technical Education pathways",""],
    ["yes","MESA","Mathematics, Engineering, Science Achievement. This after school program is for grades 3 to 12. Sign up through your child's teacher or Dr. Crystal Ricks."]
   ],
   "k2":[
    ["yes","Early Talent Development","Science-based lessons in critical and creative thinking."],
    ["ask","Early admission",""]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://calvert.mybusplanner.com/Default","kind":"addr"}
 },
 "caroline":{
  "checked":"November 2026",
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/caroline-county",
   "first":"2026-08-26",
   "last":"2027-06-11",
   "supt":{"name":"Dr. Derek L. Simmons","role":"Superintendent","phone":"410-479-1460"},
   "addr":"204 Franklin Street, Denton, MD 21629",
   "checked":"December 2026"
  },
  "scr":{"g":[2],"t":"Grade 2"},
  "name":"Caroline County Public Schools",
  "short":"Caroline",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Christal Harkowa","role":"Supervisor of Instruction","email":"harkowa.christal@ccpsstaff.org"}
  },
  "level":"detailed",
  "schools":[{"name":"Preston Elementary","note":"Offers jazz band and choir"},{"name":"Denton Elementary","note":"Co-teaches in ELA and math"}],
  "dates":[
   {"label":"Written requests for grade acceleration (kindergarten to grade 8)","end":"2027-07-01T23:59:00","endText":"July 1, 2027"}
  ],
  "url":"https://www.carolineschools.org/page/gifted-talented/",
  "screening":[
   "Universal screening in the spring of grade 2.",
   "The district lists these measures: cognitive assessments, classroom performance and work samples, district and state assessment data, teacher observation checklists, creativity and problem solving indicators, and parent and student input.",
   "Teachers, parents, and staff can nominate students each spring.",
   "An identification committee reviews students in spring and fall and sends parents an eligibility letter, and students can be reconsidered each year or when a parent or teacher asks.",
   "The district page covers elementary schools only and lists no tests, cutoffs, or transfer steps.",
   "Grade acceleration for grades K to 8 (Policy and Regulation III.32.10) starts with a written request and rationale to the principal by July 1, a review team decides by August 15, and parents can appeal in writing to the Superintendent within 10 days."
  ],
  "fulltime":"No full-time GT program is listed. Every elementary school uses pull-out enrichment and classroom differentiation.",
  "contact":[
   [
    "District GT coordinator",
    {
     "name":"Christal Harkowa",
     "role":"Supervisor of Instruction (English Learners, Gifted & Talented, and 504)",
     "phone":"410-479-1460",
     "email":"harkowa.christal@ccpsstaff.org"
    }
   ],
   ["Office address","204 Franklin Street, Denton, MD 21629"],
   ["AP coordinators",[{"name":"Lindsey McCormick","email":"mccormick.lindsey@ccpsstaff.org"},{"name":"Christal Harkowa","email":"harkowa.christal@ccpsstaff.org"}]]
  ],
  "grades":{
   "35":[
    ["yes","Small group enrichment with the G/T resource teacher","Pull-out sessions and project-based learning."],
    ["yes","William and Mary curriculum units","Gifted units in science, social studies, and ELA for grades 3, 4, and 5."],
    ["yes","Curriculum compacting and independent study",""],
    ["yes","School extras","Preston ES offers jazz band and choir; Denton ES co-teaches in ELA and math."]
   ],
   "68":[["ask","Middle school services","The district's GT page covers elementary only. Ask about advanced ELA and math placement and acceleration."]],
   "912":[
    ["yes","16 Advanced Placement classes at North Caroline High School",""],
    ["yes","Dual enrollment with Chesapeake College","The district pays tuition and fees for up to two courses each semester for students who meet the college and career readiness standard."],
    ["yes","Project Lead the Way","Biomedical science, computer science, and engineering."],
    ["ask","High school services","The district's GT page covers elementary only. Ask how GT identification carries forward."]
   ],
   "k2":[
    ["yes","Early talent development","Enrichment in the classroom, with push-in and pull-out sessions as schedules allow."]
   ]
  },
  "contactSource":"msde-coordinators"
 },
 "carroll":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/carroll-county",
   "first":"2026-08-31",
   "last":"2027-06-11",
   "supt":{"name":"Cynthia McCabe","role":"Superintendent","phone":"410-751-3138"},
   "addr":"125 North Court Street, Westminster, MD 21157",
   "checked":"December 2026"
  },
  "scr":{"g":[2,6],"t":"Grades 2 and 6"},
  "name":"Carroll County Public Schools",
  "short":"Carroll",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Pam Mesta","role":"Supervisor of ESOL","email":"pamesta@carrollk12.org"}
  },
  "level":"detailed",
  "schools":[
   {
    "name":"Mt. Airy Elementary School",
    "note":"Advanced Academic Specialist: Jenna Blum, jrblum@carrollk12.org. Also serves Parr's Ridge. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Parr's Ridge Elementary School",
    "note":"Advanced Academic Specialist: Jenna Blum, jrblum@carrollk12.org. Also serves Mt. Airy. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Winfield Elementary School",
    "note":"Advanced Academic Specialist: Kerrie Butler, kabutle@carrollk12.org. Also serves Freedom. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Friendship Valley Elementary School",
    "note":"Advanced Academic Specialist: Lisa Dolan, ladolan@carrollk12.org. Also serves Spring Garden. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Spring Garden Elementary School",
    "note":"Advanced Academic Specialist: Lisa Dolan, ladolan@carrollk12.org. Also serves Friendship Valley. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Hampstead Elementary School",
    "note":"Advanced Academic Specialist: Traci Forwood, tmforwo@carrollk12.org. Also serves William Winchester. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"William Winchester Elementary School",
    "note":"Advanced Academic Specialist: Traci Forwood, tmforwo@carrollk12.org. Also serves Hampstead. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Ebb Valley Elementary School",
    "note":"Advanced Academic Specialist: Jim Keegan, jekeega@carrollk12.org. Also serves Manchester. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Manchester Elementary School",
    "note":"Advanced Academic Specialist: Jim Keegan, jekeega@carrollk12.org. Also serves Ebb Valley. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Sandymount Elementary School",
    "note":"Advanced Academic Specialist: Jenni Killingsworth, jlkilli@carrollk12.org. Also serves Westminster. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Westminster Elementary School",
    "note":"Advanced Academic Specialist: Jenni Killingsworth, jlkilli@carrollk12.org. Also serves Sandymount. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Cranberry Station Elementary School",
    "note":"Advanced Academic Specialist: Melanie Kreitzer, mskreit@carrollk12.org. Also serves Mechanicsville. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Mechanicsville Elementary School",
    "note":"Advanced Academic Specialist: Melanie Kreitzer, mskreit@carrollk12.org. Also serves Cranberry Station. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Robert Moton Elementary School",
    "note":"Advanced Academic Specialist: Heather Miller, hmmille@carrollk12.org. Also serves Elmer Wolfe. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Eldersburg Elementary School",
    "note":"Advanced Academic Specialist: Amey Sanders, aesande@carrollk12.org. Also serves Linton Springs. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Linton Springs Elementary School",
    "note":"Advanced Academic Specialist: Amey Sanders, aesande@carrollk12.org. Also serves Eldersburg. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Runnymede Elementary School",
    "note":"Advanced Academic Specialist: Carey Sneska, cbsnesk@carrollk12.org. Also serves Taneytown. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Taneytown Elementary School",
    "note":"Advanced Academic Specialist: Carey Sneska, cbsnesk@carrollk12.org. Also serves Runnymede. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Carrolltowne Elementary School",
    "note":"Advanced Academic Specialist: Karen Stump, kestump@carrollk12.org. Also serves Piney Ridge. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Piney Ridge Elementary School",
    "note":"Advanced Academic Specialist: Karen Stump, kestump@carrollk12.org. Also serves Carrolltowne. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Oklahoma Road Middle School",
    "note":"Advanced Academic Specialist: Carrie Smith, cesmit3@carrollk12.org. Also serves Sykesville. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Sykesville Middle School",
    "note":"Advanced Academic Specialist: Carrie Smith, cesmit3@carrollk12.org. Also serves Oklahoma Road. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"East Middle School",
    "note":"Advanced Academic Specialist: Denise Kresslein, dmkress@carrollk12.org. Also serves North Carroll. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"North Carroll Middle School",
    "note":"Advanced Academic Specialist: Denise Kresslein, dmkress@carrollk12.org. Also serves East. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Northwest Middle School",
    "note":"Advanced Academic Specialist: Bethanie Leader, brleade@carrollk12.org. Also serves Mount Airy. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Shiloh Middle School",
    "note":"Advanced Academic Specialist: Kate Flint, kvflint@carrollk12.org. Also serves West. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"West Middle School",
    "note":"Advanced Academic Specialist: Kate Flint, kvflint@carrollk12.org. Also serves Shiloh. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Freedom District Elementary School",
    "note":"Advanced Academic Specialist: Kerrie Butler, kabutle@carrollk12.org. Also serves Winfield. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Elmer A. Wolfe Elementary School",
    "note":"Advanced Academic Specialist: Heather Miller, hmmille@carrollk12.org. Also serves Robert Moton. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   },
   {
    "name":"Mt. Airy Middle School",
    "note":"Advanced Academic Specialist: Bethanie Leader, brleade@carrollk12.org. Also serves Northwest. From the school system's list, checked September 2026.",
    "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
    "urlLabel":"Advanced academic specialist list"
   }
  ],
  "appeal":{
   "days":30,
   "unit":"days",
   "from":"notification",
   "to":"the Supervisor of GT",
   "include":"new evidence such as outside testing or work samples",
   "next":"A denial can be appealed further to the school director within 10 days."
  },
  "transfer":"A student identified as gifted and talented in math or English language arts by a previous school, in or out of state, keeps that identification if the records transfer with them.",
  "dates":[
   {"label":"CogAT screening (grades 2 and 6)","start":"2027-02-01T00:00:00","startText":"February 2027","end":"2027-03-31T23:59:00","endText":"March 2027"}
  ],
  "url":"https://www.carrollk12.org/academics/gtadvanced-academic-programs",
  "screening":[
   "Universal CogAT screening in grades 2 and 6 (February and March, with scores valid for 3 years).",
   "A CogAT stanine of 8 or 9 identifies a student in reading (verbal score) or math (quantitative score).",
   "A verbal or quantitative stanine of 7, or a nonverbal stanine of 8 or 9, leads to a review of other data, such as class tests, work samples, and behavior checklists.",
   "Students who score a 4 on the state test (MCAP) are reviewed for possible GT identification.",
   "For grade 6, Carroll's page says students who score a 5 on the state test (MCAP) are reviewed, but the highest level on that test is now 4. Ask the school which score it uses.",
   "In high school there is no formal process, but parents can ask or appeal.",
   "Committee decisions on appeals are sent by July 31.",
   "Acceptable appeal evidence includes a parent checklist, up to 5 work samples, outside testing from a licensed psychologist within 24 months, above level talent search scores, and up to 5 awards or activities.",
   "In grades without universal screening, a school based Referral and Review Team uses ability, academic, and affective measures.",
   "Parents can also request reconsideration during the year through the school's advanced academic specialist.",
   "A student identified as gifted and talented in math or English language arts by a previous school, in or out of state, keeps that identification in Carroll County if the records transfer with them.",
   "If a new student was not identified before but may be gifted, tell an administrator at the new school. The advanced academic specialist then follows the student's progress for the first quarter or semester and can include the student in advanced work if it fits. The school can also give an ability test to a new student who missed the CogAT.",
   "Families of identified students get a letter from the school's advanced academic specialist with the fourth quarter report card.",
   "Families of identified students get a letter from the school's advanced academic specialist at the start of the fourth quarter.",
   "Once identified, a student stays identified unless a parent asks to change it."
  ],
  "fulltime":"No full-time or magnet GT program is listed.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"Sharon Lilly","role":"Supervisor of Gifted & Talented, Advanced Academics, and Virtual Learning","phone":"443-293-5009","email":"sdlilly@carrollk12.org"}
   ],
   ["Office address","125 North Court Street, Westminster, MD 21157"],
   ["AP coordinators",[{"name":"Sharon Lilly","email":"sdlilly@carrollk12.org"}]]
  ],
  "grades":{
   "35":[
    ["yes","Cluster grouping","Students with advanced needs are grouped together within their class."],
    ["yes","Curricular extensions in ELA and math","The advanced academic specialist is at each elementary school two and a half days a week and works with small groups, in the classroom or outside it. Extensions should take the place of grade level assignments, so ask the teacher if your child has to make up missed work."],
    ["ask","Referral and Review Team","Request reconsideration before the annual meeting."],
    ["ask","Advanced Academic Parent Nights and Parent Committee","Carroll's page names both but gives no dates, so ask the GT coordinator."]
   ],
   "68":[
    ["yes","Honors ELA, math, and science",""],
    ["yes","Math path to Algebra I in grade 8","Honors math in grade 6 covers grades 6 and 7, honors Pre-Algebra comes in grade 7, and honors Algebra I in grade 8 earns high school credit."],
    ["yes","Spanish I for high school credit","Offered in grade 8, or split over grades 7 and 8, depending on the school. Space can be limited."],
    ["yes","National History Day and robotics","Carroll encourages students identified in reading to enter National History Day, with a county contest usually in late February or early March, and students identified in math to join the robotics program. Ask the school's advanced academic specialist."],
    ["yes","G&T Schoology groups","Optional virtual enrichment."],
    ["yes","Visual Arts Advanced Enrichment Program",""],
    ["yes","Social and emotional support","Advanced academic specialists meet with students as needed, and families can contact the school counselor at any time."],
    ["ask","Gifted and Talented Program at Carroll Community College","For students under 16 who have finished grade 7. The college, not the school system, decides who gets in. Carroll County Public Schools students need proof of GT identification, a 90th percentile score on a test such as the CogAT, or an SAT score of 1200 or higher, plus transcripts, an advising session with a parent or guardian, and placement tests."],
    ["ask","Advanced Academic Parent Nights and Parent Committee","Carroll's page names both but gives no dates, so ask the GT coordinator."]
   ],
   "912":[
    ["yes","Honors courses","Carroll encourages students to take the most demanding courses in their areas of strength, whether honors, AP, or dual enrollment."],
    ["yes","AP and AP Capstone",""],
    ["yes","Dual enrollment","Students can take Carroll Community College courses at their high school or on the college's campus."],
    ["yes","Advanced career completers and internships",""],
    ["ask","Gifted and Talented Program at Carroll Community College","For students under 16 who have finished grade 7. The college, not the school system, decides who gets in. Carroll County Public Schools students need proof of GT identification, a 90th percentile score on a test such as the CogAT, or an SAT score of 1200 or higher, plus transcripts, an advising session with a parent or guardian, and placement tests."],
    ["ask","Advanced Academic Parent Nights and Parent Committee","Carroll's page names both but gives no dates, so ask the GT coordinator."]
   ],
   "k2":[["yes","Primary Thinking Skills (PTS) lessons","For all students in PreK to grade 2."],["ask","Advanced Academic Parent Nights and Parent Committee","Carroll's page names both but gives no dates, so ask the GT coordinator."]]
  },
  "essa":"https://www.carrollk12.org/fs/resource-manager/view/e18099f2-e48d-459c-9f4c-012bf60e01ce",
  "essaYear":"2022 to 2023",
  "essaPage":13,
  "identified":{"pct":12.9,"scope":"students","year":"end of the 2021 to 2022 school year, from the ESSA plan"},
  "srcDocs":"the Gifted and Talented Program page of Carroll Community College",
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://www.carrollk12.org/about/school-boundary-maps","kind":"addr"}
 },
 "cecil":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/cecil-county",
   "first":"2026-08-31",
   "last":"2027-06-11",
   "supt":{"name":"Dr. Jeffrey A. Lawson","role":"Superintendent","phone":"410-996-5499"},
   "addr":"201 Booth Street, Elkton, MD 21921",
   "checked":"December 2026"
  },
  "scr":{"g":[3],"t":"PreK and up, with formal identification from grade 3"},
  "name":"Cecil County Public Schools",
  "short":"Cecil",
  "srcDocs":"the 2026 to 2027 Student Education Planning Guide",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.ccps.org/instruction/multilingual-education/english-language-development",
   "contact":{"name":"Tammy Zino-Seergae","role":"Program Coordinator for Multilingual Education and Gifted and Talented","email":"tzino-seergae@ccps.org"}
  },
  "level":"detailed",
  "schools":[
   {
    "name":"Charlestown Elementary",
    "note":"Gifted and Talented coach: Rosalind Battee', rbattee@ccps.org. Also serves North East and Perryville. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"North East Elementary",
    "note":"Gifted and Talented coach: Rosalind Battee', rbattee@ccps.org. Also serves Charlestown and Perryville. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Perryville Elementary",
    "note":"Gifted and Talented coach: Rosalind Battee', rbattee@ccps.org. Also serves Charlestown and North East. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Cecil Manor Elementary",
    "note":"Gifted and Talented coach: Jennifer Brady, jbrady@ccps.org. Also serves Elk Neck and Leeds and Thomson Estates. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Elk Neck Elementary",
    "note":"Gifted and Talented coach: Jennifer Brady, jbrady@ccps.org. Also serves Cecil Manor and Leeds and Thomson Estates. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Leeds Elementary",
    "note":"Gifted and Talented coach: Jennifer Brady, jbrady@ccps.org. Also serves Cecil Manor and Elk Neck and Thomson Estates. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Thomson Estates Elementary",
    "note":"Gifted and Talented coach: Jennifer Brady, jbrady@ccps.org. Also serves Cecil Manor and Elk Neck and Leeds. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Cecilton Elementary",
    "note":"Gifted and Talented coach: Melissa Keys, mlkeys@ccps.org. Also serves Chesapeake City and Gilpin Manor and Holly Hall. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Chesapeake City Elementary",
    "note":"Gifted and Talented coach: Melissa Keys, mlkeys@ccps.org. Also serves Cecilton and Gilpin Manor and Holly Hall. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Gilpin Manor Elementary",
    "note":"Gifted and Talented coach: Melissa Keys, mlkeys@ccps.org. Also serves Cecilton and Chesapeake City and Holly Hall. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Holly Hall Elementary",
    "note":"Gifted and Talented coach: Melissa Keys, mlkeys@ccps.org. Also serves Cecilton and Chesapeake City and Gilpin Manor. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Bainbridge Elementary",
    "note":"Gifted and Talented coach: Katherine Lively, klively@ccps.org. Also serves Calvert and Rising Sun. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Calvert Elementary",
    "note":"Gifted and Talented coach: Katherine Lively, klively@ccps.org. Also serves Bainbridge and Rising Sun. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Rising Sun Elementary",
    "note":"Gifted and Talented coach: Katherine Lively, klively@ccps.org. Also serves Bainbridge and Calvert. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Bay View Elementary",
    "note":"Gifted and Talented coach: Tammy Robson, trobson@ccps.org. Also serves Conowingo and Kenmore. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Conowingo Elementary",
    "note":"Gifted and Talented coach: Tammy Robson, trobson@ccps.org. Also serves Bay View and Kenmore. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   },
   {
    "name":"Kenmore Elementary",
    "note":"Gifted and Talented coach: Tammy Robson, trobson@ccps.org. Also serves Bay View and Conowingo. From the school system's list, checked September 2026.",
    "url":"https://www.ccps.org/instruction/gifted-and-talented/contacts",
    "urlLabel":"Gifted and talented contacts"
   }
  ],
  "essa":"https://www.ccps.org/about-us/essa-consolidated-strategic-plan",
  "dates":[
   {"label":"CogAT screening (grade 2)","start":"2027-02-01T00:00:00","startText":"February 1, 2027","end":"2027-02-11T23:59:00","endText":"February 11, 2027"}
  ],
  "url":"https://www.ccps.org/instruction/gifted-and-talented/home",
  "screening":[
   "Screening starts in PreK, and formal identification begins in grade 3.",
   "Identification uses multiple measures: CogAT, NWEA MAP, the Kingore Observation Inventory, product and performance ratings, and teacher, parent, self, and peer nominations.",
   "School teams select students for identification or for monitoring.",
   "Identification is rolling and can happen at any time, and teams record it in PowerSchool.",
   "Families of identified students receive an identification letter.",
   "Families of identified students get a GT services report each quarter.",
   "Whole grade acceleration (kindergarten to grade 8) follows policy IGBB-RD. A team of the principal, a central office supervisor, a counselor or psychologist, and teachers looks for two things. The first is a score two standard deviations above the mean. The second is second semester level work in reading and math for the grade the student would enter."
  ],
  "fulltime":"No full-time GT program is listed. Grade acceleration and subject acceleration go through a formal team review that includes the school psychologist.",
  "contact":[
   [
    "District GT coordinator",
    {
     "name":"Tammy Zino-Seergae",
     "role":"Program Coordinator for Multilingual Learners/Title III, World Languages, and Gifted and Talented Education",
     "phone":"410-996-5401",
     "email":"tzino-seergae@ccps.org"
    }
   ],
   ["Office address","201 Booth Street, Elkton, MD 21921"],
   ["At your school","Every elementary school has an assigned GT coach."],
   [
    "GT coaches by school",
    [
     {"name":"Rosalind Battee","email":"rbattee@ccps.org","role":"Charlestown, North East, Perryville"},
     {"name":"Jennifer Brady","email":"jbrady@ccps.org","role":"Cecil Manor, Elk Neck, Leeds, Thomson Estates"},
     {"name":"Melissa Keys","email":"mlkeys@ccps.org","role":"Cecilton, Chesapeake City, Gilpin Manor, Holly Hall"},
     {"name":"Katherine Lively","email":"klively@ccps.org","role":"Bainbridge, Calvert, Rising Sun"},
     {"name":"Tammy Robson","email":"trobson@ccps.org","role":"Bay View, Conowingo, Kenmore"}
    ]
   ],
   ["AP coordinators",[{"name":"David Foye","email":"dbfoye@ccps.org"},{"name":"Shawn Johnson","email":"sjohnson@ccps.org"}]]
  ],
  "grades":{
   "35":[
    ["yes","GT coach services","A GT coach works with identified students and their classroom teachers."],
    ["yes","Cluster grouping, enrichment groups, and independent study",""],
    ["yes","Curriculum compacting and Depth and Complexity",""],
    ["yes","Chess, Destination Imagination, and LEGO League","Outside-the-classroom programs."],
    ["ask","Whole grade acceleration","Available in K to 8. For whole grade acceleration, start with a letter to the principal. A conference, your permission for testing, a team meeting, and a meeting with you follow."]
   ],
   "68":[
    ["yes","Accelerated math and English",""],
    ["yes","Destination Imagination and LEGO League",""],
    ["ask","Subject or whole grade acceleration","For whole grade acceleration, start with a letter to the principal. A conference, your permission for testing, a team meeting, and a meeting with you follow."]
   ],
   "912":[["yes","Honors and Advanced Placement","AP courses vary by high school, and AP Seminar and AP Research count toward the Maryland AP Option. Honors and AP courses can add weight to the GPA."],["yes","Dual enrollment","Open to students who meet Maryland's College and Career Readiness standard by the end of grade 10. College courses count in the high school GPA. Ask your school counselor."],["yes","Early College Academy at Elkton and Perryville High Schools","A four year high school program with Cecil College. Eighth graders who have finished Algebra I can apply, and students who complete it earn an associate's degree in General Studies from Cecil College."],["ask","Subject acceleration",""]],
   "k2":[
    ["ask","Early admission to kindergarten","Defined in the GT handbook. Ask the school or the GT coordinator how to apply."],
    ["ask","Whole grade acceleration","Available in K to 8. For whole grade acceleration, start with a letter to the principal. A conference, your permission for testing, a team meeting, and a meeting with you follow."]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://www.ccps.org/administration/administrative-services/transportation/school-locator","kind":"addr"}
 },
 "charles":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/charles-county",
   "first":"2026-08-24",
   "last":"2027-06-09",
   "supt":{"name":"Dr. Maria V. Navarro","role":"Superintendent","phone":"301-932-6610"},
   "addr":"5980 Radio Station Road, La Plata, MD 20646",
   "checked":"December 2026"
  },
  "scr":{"g":[2,3,4,5,6,7,8],"t":"Grades 2 to 8"},
  "name":"Charles County Public Schools",
  "short":"Charles",
  "srcDocs":"the Post College and Career Readiness Pathways page",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.ccboe.com/page/english-language-development-eld/",
   "contact":{"name":"Autumn Hoffman","role":"ESOL and World Languages Coordinator","email":"ahoffman@ccboe.com"}
  },
  "level":"detailed",
  "appeal":{
   "to":"the school principal",
   "how":"in a written letter",
   "include":"a reason and new evidence such as work samples or letters from teachers or professionals",
   "next":"The principal and Learning Resource Teacher hold a review meeting. Further appeals go to the Chief of Teaching and Learning or the Board of Education."
  },
  "transfer":"Students identified elsewhere should contact the school's Learning Resource Teacher.",
  "dates":[
   {"label":"Referrals to be screened this school year","end":"2026-12-01T23:59:00","endText":"December 1, 2026"},
   {"label":"End of year acceleration requests","end":"2027-05-01T23:59:00","endText":"May 1, 2027"}
  ],
  "schools":[
   {"name":"C. Paul Barnhart Elementary School","note":"Learning Resource Teacher: Shannon Baldwin, 301-645-9053. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Berry Elementary School","note":"Learning Resource Teacher: Jennifer Fenton, 301-638-2330. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Billingsley Elementary School","note":"Learning Resource Teacher: Joe Rubilotta, 301-753-2088. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Dr. Gustavus Brown Elementary School","note":"Learning Resource Teacher: Carollyn Correll, 301-645-1330. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Dr. James Craik Elementary School","note":"Learning Resource Teacher: Joni Rooney, 301-934-4270. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"William A. Diggs Elementary School","note":"Learning Resource Teacher: Sabrina McCabe, 301-638-7202. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Gale-Bailey Elementary School","note":"Learning Resource Teacher: Amy Tascione Hoffman, 301-743-5491. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Dr. Thomas L. Higdon Elementary School","note":"Learning Resource Teacher: Sara Raby, 301-934-4091. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Indian Head Elementary School","note":"Learning Resource Teacher: Joyce Greco-Foster, 301-743-5454. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Daniel of St. Thomas Jenifer Elementary School","note":"Learning Resource Teacher: Kyana Carter-Moore, 301-932-9603. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Malcolm Elementary School","note":"Learning Resource Teacher: Beth Berkowitz, 301-645-2691. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"T.C. Martin Elementary School","note":"Learning Resource Teacher: Gemma Phillips, 301-274-3182. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Mary H. Matula Elementary School","note":"Learning Resource Teacher: Tina Caron, 301-934-5412. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Arthur Middleton Elementary School","note":"Learning Resource Teacher: Celeste Blakeney, 301-645-3338. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Walter J. Mitchell Elementary School","note":"Learning Resource Teacher: Holly Smigal, 301-934-4687. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Mt. Hope/Nanjemoy Elementary School","note":"Learning Resource Teacher: Kara Safford, 301-246-4383. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Dr. Samuel A. Mudd Elementary School","note":"Learning Resource Teacher: Kristin Crowley, 301-645-3686. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Mary B. Neal Elementary School","note":"Learning Resource Teacher: Kelly Craft, 301-638-2617. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"J.C. Parks Elementary School","note":"Learning Resource Teacher: Maria Gardner, 301-375-7444. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"J.P. Ryon Elementary School","note":"Learning Resource Teacher: Joseph Coscia, 301-645-3090. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Margaret J. Thornton Elementary School","note":"Learning Resource Teacher: Nicholas Gardiner, 301-753-2083. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Eva Turner Elementary School","note":"Learning Resource Teacher: Ryan Thompson, 301-645-4828. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"William B. Wade Elementary School","note":"Learning Resource Teacher: Brandi Brown, 301-932-4304. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Theodore G. Davis Middle School","note":"Learning Resource Teacher: Brett Gerhart, 301-638-0858. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Glymont Middle School","note":"Learning Resource Teacher: Carla Joyner, 301-743-5422. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"John Hanson Middle School","note":"Learning Resource Teacher: Mollie Crisp-Rugila, 301-645-4520. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Matthew Henson Middle School","note":"Learning Resource Teacher: Alex Bumb, 301-375-8550. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Mattawoman Middle School","note":"Learning Resource Teacher: Doug Cunningham, 301-645-7708. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Piccowaxen Middle School","note":"Learning Resource Teacher: Melissa Scott, 301-934-1977. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Milton M. Somers Middle School","note":"Learning Resource Teacher: Kathryn Neiles, 301-934-4663. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Benjamin Stoddert Middle School","note":"Learning Resource Teacher: Linden Coscia, 301-645-1334. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Henry E. Lackey High School","note":"Counseling department: 301-743-5431. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"La Plata High School","note":"Counseling department: 301-934-1100. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Maurice J. McDonough High School","note":"Counseling department: 301-932-2944. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"North Point High School","note":"Counseling department: 301-753-1759. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"St. Charles High School","note":"Counseling department: 301-753-2090. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Thomas Stone High School","note":"Counseling department: 301-645-2601. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"},
   {"name":"Westlake High School","note":"Counseling department: 301-645-8857. From the school system's GT page, checked December 2026.","url":"https://www.ccboe.com/page/gifted-and-talented-education-services","urlLabel":"Gifted and talented contacts"}
  ],
  "url":"https://www.ccboe.com/page/gifted-and-talented-education-services",
  "screening":[
   "Schools screen grades 2 to 8 for Gifted and Talented Services or Talent Development Services in reading and math.",
   "All grade 2 students take the CogAT.",
   "Newly enrolled students in grades 3 to 8 who have not taken the CogAT take it too.",
   "A school screening committee reviews CogAT, i-Ready, MCAP, WIDA ACCESS growth, grades, teacher and parent inventories, and work samples as a body of evidence, with no published cutoff scores.",
   "Parents, teachers, staff, or the student can refer a child year round, and referrals turned in to the school Learning Resource Teacher by December 1 are screened that school year.",
   "The referral form comes in English and Spanish.",
   "Students identified elsewhere should contact the school's Learning Resource Teacher.",
   "Acceleration requests are accepted year round, and end of year requests are due May 1.",
   "The process takes about 8 weeks.",
   "Families are notified at the end of the school year.",
   "An appeal received after the school year ends is reviewed in August or September."
  ],
  "fulltime":"No full-time GT program is listed. Subject and grade acceleration are available for highly gifted learners.",
  "contact":[
   ["District GT coordinator",{"name":"Kristen Modes","role":"Content Specialist for Gifted & Differentiated Services","phone":"301-934-7227","email":"kmodes@ccboe.com"}],
   ["Also listed",{"name":"Chrissy Trest","role":"Instructional Specialist for Gifted Education","phone":"301-392-7566","email":"ctrest@ccboe.com"}],
   ["Office address","5980 Radio Station Road, La Plata, MD 20646"],
   ["At your school","Learning Resource Teacher (LRT)"],
   ["AP coordinators",[{"name":"Kristen Modes","email":"kmodes@ccboe.com"},{"name":"Theresa Peck","email":"tpeck@ccboe.com"}]]
  ],
  "grades":{
   "35":[
    ["yes","Gifted reading","Cluster grouped, with shared inquiry discussion, Socratic dialogue, advanced vocabulary, and novel study."],
    ["yes","Advanced Math (Tier II)","At least three times a week."],
    ["yes","Summer enrichment programs",""],
    ["ask","Subject or grade acceleration","For highly gifted learners. For grade acceleration, write to the principal. The child must have been enrolled for at least 30 days."],
    ["ask","Enrichment and competitions","The district lists chess tournaments, Destination Imagination, MathCounts, and, for high school students, It's Academic. Ask your school what it offers."]
   ],
   "68":[
    ["yes","Honors ELA, science, and social studies","For identified students or those meeting honors criteria."],
    ["yes","Accelerated math, Algebra I, and Geometry Honors","Up to five high school credits in middle school."],
    ["yes","Scholars Course of Study","Recognizes a 3.2 or higher GPA in five of seven advanced courses in grade 8."],
    ["yes","Learning Resource Teacher at each middle school",""],
    ["ask","Subject or grade acceleration","For highly gifted learners. For grade acceleration, write to the principal. The child must have been enrolled for at least 30 days."],
    ["ask","Enrichment and competitions","The district lists chess tournaments, Destination Imagination, MathCounts, and, for high school students, It's Academic. Ask your school what it offers."]
   ],
   "912":[
    ["yes","AP, dual enrollment, and Early College with the College of Southern Maryland","Qualified juniors and seniors can take college classes free of charge on the College of Southern Maryland's La Plata campus while meeting high school graduation requirements. Qualifying AP exam scores can earn college credit, placement, or both."],
    ["ask","Enrichment and competitions","The district lists chess tournaments, Destination Imagination, MathCounts, and, for high school students, It's Academic. Ask your school what it offers."]
   ],
   "k2":[
    ["yes","Learning Resource Teacher (LRT)","Every elementary school has one to support advanced learners."],
    ["yes","Talent Development Reading and Enrichment Math in grades 1 and 2",""],
    ["ask","Early kindergarten entrance","For children who turn 5 between September 2 and October 15. Apply by June 15, or by July 31 if you are new to the county. A child who is admitted has a 30 day trial. You can appeal in writing within 10 days. Questions go to earlychildhood@ccboe.com or 301-934-7376."],
    ["ask","Subject or grade acceleration","For highly gifted learners. For grade acceleration, write to the principal. The child must have been enrolled for at least 30 days."]
   ]
  },
  "contactSource":"msde-coordinators"
 },
 "dorchester":{
  "checked":"November 2026",
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/dorchester-county",
   "first":"2026-08-24",
   "last":"2027-06-04",
   "supt":{"name":"Dr. Jymil Thompson","role":"Superintendent","phone":"410-228-4747"},
   "checked":"December 2026"
  },
  "scr":{"g":[3],"t":"Grade 3 (winter)"},
  "name":"Dorchester County Public Schools",
  "short":"Dorchester",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Renee Warfield","role":"Coordinator of Multilingual Learners and Family Support","email":"warfieldr@dcpsmd.org"}
  },
  "level":"detailed",
  "url":"https://www.dcps.k12.md.us/page/parents",
  "srcDocs":"GT Handbook (revised October 2024) and Chesapeake College's dual enrollment page",
  "transfer":["Students identified as gifted in another school system are grandfathered in.", "Students moving up to middle school in grade 6 may be assessed after the transition."],
  "screening":[
   "Universal screening with the CogAT happens in the winter of grade 3.",
   "Students in grades 4 to 8 are screened if they have not been tested.",
   "A student qualifies automatically with a Standard Age Score of 120 or higher, or a stanine of 7 to 9, on any CogAT subtest, plus at least 3 other data sources such as MCAP, iReady math, Lexia, DIBELS, grades, and PSAT or SAT scores.",
   "Other students can be considered through parent nominations, parent and student interviews, Naglieri ability testing, and Primary Talent Development checklists.",
   "A 97th percentile or a CogAT of 130 or higher marks exceptional talent.",
   "Families get a written notice and a meeting to review the data, complete a survey before the meeting, and can attend family information nights.",
   "The handbook includes a template letter for asking the principal to review a child for GT identification and supports. It is titled Acceleration Request Letter Template, and it says the family will hear back within 30 days.",
   "The handbook does not describe exit criteria.",
   "Students with fewer than 3 data sources wait on a list until more data exists (GT Handbook, revised October 2024).",
   "Students identified in another district are grandfathered in.",
   "New transfers may be assessed for screening in grade 6."
  ],
  "fulltime":"No full-time GT classroom is described. Grade acceleration for grades 2 to 8 starts with a written request from a parent to the principal by April. The MTSS Tier 3 team meets with the family and reviews intellectual, academic, social and emotional, and physical readiness, and approval is on a six week trial.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"Erin Fitzgerald","role":"Supervisor of Accountability, Assessments, and Gifted & Talented","phone":"410-228-4747 ext. 1037","email":"fitzgeralde@dcpsmd.org"}
   ],
   ["Office address (until January 4, 2027)","700 Glasgow Street, Cambridge, MD 21613"],
   ["Office address (from January 4, 2027)","828A Airpax Road, Unit 500, Cambridge, MD 21613"],
   ["At your school","Each school has a GT liaison. Ask the school office for the name."],
   [
    "AP coordinators",
    [{"name":"Donald Boyd","email":"boydd@dcpsmd.org"},{"name":"Jodi Colman","email":"colmanj@dcpsmd.org"},{"name":"Erin Fitzgerald","email":"fitzgeralde@dcpsmd.org"}]
   ]
  ],
  "grades":{
   "35":[
    ["yes","Cluster grouping and curriculum compacting",""],
    ["yes","Subject or grade acceleration",""],
    ["yes","After-school enrichment clubs",""],
    ["yes","School embedded enrichment","Includes Math 24, Maryland History Day, STEM, and AVID, and independent study."]
   ],
   "68":[
    ["yes","Differentiation, acceleration, and independent study",""],
    ["yes","School embedded enrichment",""],
    [
     "ask",
     "Grade acceleration",
     "Written request to the principal by April. The handbook asks for a score two standard deviations above the mean, second semester level work in reading and math, and no serious adjustment problems."
    ]
   ],
   "912":[["yes","AP, dual enrollment, internships, and apprenticeships","Chesapeake College says Dorchester public high schools pay dual enrollment tuition for rising juniors and seniors with a cumulative GPA of 2.5 or higher, with approval from the school counselor and a parent. Classes are online or in person, including at the college's Cambridge Center."],["yes","Summer centers",""]],
   "k2":[
    ["yes","Primary Talent Development","Classroom lessons for all students."],
    ["ask","Early kindergarten entrance","For children who turn 5 between September 2 and October 15. Send a written request to the Supervisor of Early Childhood or your home school. The last window was May 1 to July 1, 2026, so ask for this year's dates."]
   ]
  },
  "dates":[
   {"label":"Grade acceleration requests for grades 2 to 8, due by April 2027 (ask the school for the exact day)","noEnd":true,"end":"2027-04-30T23:59:00","endText":"April 2027"}
  ],
  "contactSource":"msde-coordinators"
 },
 "frederick":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/frederick-county",
   "first":"2026-08-19",
   "last":"2027-06-04",
   "supt":{"name":"Dr. Cheryl L. Dyson","role":"Superintendent","phone":"240-586-8902"},
   "addr":"191 South East Street, Frederick, MD 21701",
   "checked":"December 2026"
  },
  "scr":{"g":[2,5],"t":"Grades 2 and 5"},
  "name":"Frederick County Public Schools",
  "homeschool":"Homeschooled students can take the CogAT only in grades 2 and 5, during the district testing window. Submit the homeschool contract in advance, and contact the public school that serves your address at least two weeks before testing.",
  "homeschoolUrl":"https://www.fcps.org/advanced/homeschooled-students",
  "short":"Frederick",
  "twoe":{
   "note":"Frederick County says students with an IEP or 504 plan can also be identified as gifted and talented, and that these twice exceptional students receive services that address their needs. This page does not list a contact for twice exceptional services. Ask who coordinates between special education and GT staff. Details checked November 2026.",
   "url":"https://www.fcps.org/academics/advanced_academics/elementary_advanced"
  },
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Dr. Kaitlin Moore","role":"Supervisor of Multilingual Education and International Office","email":"kaitlin.moore@fcps.org"}
  },
  "level":"detailed",
  "dates":[
   {
    "label":"Grade 2 GT Learner Characteristics Scale (not confirmed by the district, ask your school)",
    "start":"2027-02-01T00:00:00",
    "startText":"February 1, 2027",
    "end":"2027-02-26T23:59:00",
    "endText":"February 26, 2027"
   },
   {"label":"Early kindergarten entrance applications","end":"2027-05-15T23:59:00","endText":"May 15, 2027"}
  ],
  "srcDocs":"the Advanced Academics web pages, a board presentation (May 2025), Regulation 400-88, and an FCPS news release on dual enrollment (October 2022)",
  "transfer":["New students should contact the Office of Advanced Academics, which reviews records from the previous school (they can be faxed, with a signed release). Ability scores such as CogAT, Naglieri, OLSAT, WISC-V, or Stanford-Binet can be reviewed, along with achievement scores.", "Homeschooled students can take the CogAT only in grades 2 and 5, during the district testing window, and the homeschool contract must be submitted in advance.", "Students are not retested outside the screening windows."],
  "essa":"https://www.fcps.org/UserFiles/Servers/Server_74633369/File/About/Publications/LocalConsolidatedESSAPlan_2024.pdf",
  "essaYear":"2024 to 2025",
  "essaPage":278,
  "identified":{"pct":17,"scope":"students","year":"2024 to 2025 ESSA plan"},
  "appeal":{
   "to":"the school principal",
   "how":"in writing",
   "next":"If you disagree, appeal next to the Supervisor of Advanced Academics, then to the Executive Director of Accelerating Achievement and Equity."
  },
  "schools":[
   {"name":"Lewistown Elementary School","note":"GT contact: Teresa King (Advanced Academics). School office: 227-203-1620. From the school staff page, checked December 2026.","url":"https://les.sites.fcps.org/about_les/staff_directory","urlLabel":"School staff page"},
   {"name":"Linganore Creek Elementary School","level":"Elementary","note":"GT contact: Sarah Wilson (G&T Liaison), sarah.wilson@fcps.org. From the school staff page, checked December 2026.","url":"https://lces.sites.fcps.org/about_lces/staff_directory","urlLabel":"School staff page"},
   {"name":"Brunswick Middle School","note":"GT contact: Christine Brown (Advanced Academics). School office: 227-203-2200. From the school staff page, checked December 2026.","url":"https://bms.sites.fcps.org/about_bms/staff_directory","urlLabel":"School staff page"}
  ],
  "url":"https://www.fcps.org/academics/advanced_academics/elementary_advanced",
  "screening":[
   "Universal CogAT screening in grades 2 and 5, plus grades 3 and 4 for students who have no ability score, during a testing window set each year (students are not retested outside it).",
   "Rising grade 6 students are screened again for middle school, with identification based on multiple measures of ability, performance, and potential.",
   "Formal GT services begin in grade 3.",
   "Regulation 400-88 says more students are identified in grades 3 to 5 and 6 to 9.",
   "Identified students who struggle are monitored, not removed from services.",
   "Screening uses multiple measures of ability, achievement, and gifted learner characteristics with local norms, and a student can receive GT services alongside an IEP, 504 plan, or English learner services."
  ],
  "fulltime":"No full-time GT program is listed. Every elementary school uses GT cluster grouping.",
  "contact":[
   ["District GT coordinator",{"name":"Dr. Jessica J. Reinhard","role":"Supervisor of Advanced Academics","phone":"301-696-6884","email":"jessica.reinhard@fcps.org"}],
   ["Office address","191 South East Street, Frederick, MD 21701"],
   ["Office email","AdvancedAcademics@fcps.org"],
   [
    "Advanced Academics teacher specialists",
    [
     {"name":"Jera Aurand","phone":"240-586-7841"},
     {"name":"Debra McClanahan","role":"Special populations","phone":"240-586-7840"},
     {"name":"Kelli Smith","phone":"240-586-7794"},
     {"name":"Justin Ridenour","phone":"240-586-7839"}
    ]
   ],
   ["AP and dual enrollment",{"name":"Laurie Atwell","phone":"240-586-7777"}],
   ["AP coordinators",[{"name":"Jessica Reinhard","email":"jessica.reinhard@fcps.org"}]],
   ["IB coordinators",[{"name":"Jessica McBroom","email":"Jessica.McBroom@fcps.org","role":"DP at Urbana High"}]]
  ],
  "grades":{
   "35":[
    [
     "yes",
     "GT cluster grouping",
     "At every elementary school, starting in grade 3. Groups are set by strength area, English language arts or math, and other students with advanced need can use the same resources."
    ],
    ["yes","Advanced academics specialists","Shared across schools by a central team."],
    [
     "ask",
     "Young Scholars",
     "About 10 rising grade 2 students at each participating school join a cohort that follows them through high school. It serves students underrepresented in advanced programs. Elementary schools include Butterfly Ridge, Hillcrest, Lincoln, and Monocacy."
    ]
   ],
   "68":[
    ["yes","Honors courses",""],
    ["yes","Accelerated math pathways",""],
    ["yes","Advanced academics specialists","Assigned to middle schools."],
    ["yes","Highly Able Learner (HAL) cluster groups","Groups of about 3 to 10 students in Honors English, higher level math, and select science and social studies classes at every middle school. Rising grade 6 students are screened."],
    ["ask","Subject or full grade acceleration","Subject acceleration follows a HAL Plan. Full grade acceleration follows Regulation 416-01 (Academic Advancement): a written request to the principal with a rationale, and a 45 instructional day trial."],
    ["ask","Young Scholars","It serves students underrepresented in advanced programs. The group continues at Monocacy and West Frederick middle schools and at Frederick and Governor Thomas Johnson high schools."]
   ],
   "912":[
    ["yes","Honors and Advanced Placement",""],
    ["yes","International Baccalaureate",""],
    ["yes","Dual enrollment and early college","With Frederick Community College. Since spring 2023, FCPS students do not pay tuition for dual enrollment, but they pay college fees and textbooks except in high school based programs."],
    ["ask","Young Scholars","It serves students underrepresented in advanced programs. The group continues at Monocacy and West Frederick middle schools and at Frederick and Governor Thomas Johnson high schools."]
   ],
   "k2":[
    ["yes","GEAARS early talent development","Growing Elementary Advanced Academics Readiness in Students, for all students in PreK to grade 2."],
    [
     "ask",
     "Early admission to PreK, kindergarten, or grade 1",
     "Allowed under Maryland law and FCPS Board Policy 430. Under Regulation 416-01, children who turn 5 between September 2 and October 16 can be assessed for early kindergarten entrance, with applications due May 15. A denial can be appealed in writing within 10 calendar days."
    ],
    [
     "ask",
     "Young Scholars",
     "About 10 rising grade 2 students at each participating school join a cohort that follows them through high school. It serves students underrepresented in advanced programs. Elementary schools include Butterfly Ridge, Hillcrest, Lincoln, and Monocacy."
    ]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://www.fcps.org/schools/find_your_school_feeder_area","kind":"addr"}
 },
 "garrett":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/garrett-county",
   "first":"2026-08-31",
   "last":"2027-06-04",
   "supt":{"name":"Dr. Nicole Miller","role":"Superintendent","phone":"301-334-8901"},
   "addr":"770 Dennett Road, Oakland, MD 21550",
   "checked":"December 2026"
  },
  "scr":{"g":[2,6],"t":"Grades 2 and 6"},
  "name":"Garrett County Public Schools",
  "short":"Garrett",
  "el3e":{
   "note":"The state's contact list for this district has a name that does not match its email, so call the main office and ask for the English learner contact. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.gcps.net/page/multilingual-learners-ml-in-gcps/",
   "contact":{"name":"Garrett County Public Schools","role":"Main office","phone":"301-334-8900"}
  },
  "level":"detailed",
  "srcDocs":"Board Policy IHBB, the GT Handbook (August 2026), and Garrett College's dual enrollment page",
  "appeal":{
   "to":"the school principal",
   "how":"in writing",
   "next":"If the principal's answer is not satisfactory, appeal to the supervising GT administrator, and then to the Chief Academic Officer. No deadline is published. Board Policy IHBB words this as an appeal of the decision to identify a student."
  },
  "dates":[
   {"label":"GT nominations","start":"2027-02-01T00:00:00","startText":"February 2027","end":"2027-04-30T23:59:00","endText":"April 2027"}
  ],
  "schools":[
   {"name":"Accident Elementary","note":"GT contact: Cameron Hook. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Broad Ford Elementary","note":"GT contact: Dr. Suzanne Wilburn. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Crellin Elementary","note":"GT contact: Carrie Hordubay. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Friendsville Elementary","note":"GT contact: Jamie Friend. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Grantsville Elementary","note":"GT contact: Shana Rhoten. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Route 40 Elementary","note":"GT contact: Debra Nicklin. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Swan Meadow School","note":"GT contact: Connie Uphold. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Yough Glades Elementary","note":"GT contact: Ashley Bennett. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Northern Middle School","note":"GT contact: Ali Schilpp. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Northern Garrett High School","note":"GT contact: Samantha Roller. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"},
   {"name":"Southern Garrett High School","note":"GT contact: John Coffman. From the school system's GT page, checked December 2026.","url":"https://www.gcps.net/page/gifted-and-talented","urlLabel":"Gifted and talented contacts"}
  ],
  "url":"https://www.gcps.net/page/gifted-and-talented",
  "screening":[
   "Every student takes the CogAT in grade 2 (spring) and grade 6 (fall).",
   "Students qualify with a CogAT composite stanine of 8 or higher and local percentile of 89 or higher, or through an alternate pathway such as Level 4 MCAP, high i-Ready Lexile or Quantile scores, or WIDA 5.5 or higher.",
   "Parent, teacher, and student nominations are collected each spring, and school GT committees decide at year end.",
   "Nominations open in February and are collected in April, and school GT committees meet to decide.",
   "Schools send an eligibility letter with a consent section.",
   "Newly identified students are notified in May or June.",
   "Students identified in grade 6 start services in the second semester.",
   "The August 2026 handbook also asks teams to consider a 90 percent class average, a completed nomination form, and a distinguished state test score, and says behavior and attendance data cannot be used to exclude a student."
  ],
  "fulltime":"No full-time GT program is listed. Services beyond the classroom happen at least once a week.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"James Friend","role":"Elementary, GT, Media, and Fine Arts Supervisor","phone":"301-334-7656","email":"james.friend@garrettcountyschools.org"}
   ],
   ["Office address","40 South Second Street, Oakland, MD 21550"],
   [
    "School GT points of contact",
    [
     {"name":"Cameron Hook","role":"Accident Elementary"},
     {"name":"Dr. Suzanne Wilburn","role":"Broad Ford Elementary"},
     {"name":"Carrie Hordubay","role":"Crellin Elementary"},
     {"name":"Jamie Friend","role":"Friendsville Elementary"},
     {"name":"Shana Rhoten","role":"Grantsville Elementary"},
     {"name":"Debra Nicklin","role":"Route Forty Elementary"},
     {"name":"Connie Uphold","role":"Swan Meadow School"},
     {"name":"Ashley Bennett","role":"Yough Glades Elementary"},
     {"name":"Ali Schilpp","role":"Northern Middle"},
     {"name":"Samantha Roller","role":"Northern Garrett High"},
     {"name":"John Coffman","role":"Southern Garrett High"}
    ]
   ],
   ["AP coordinators",[{"name":"Amy Warnick","email":"amy.warnick@garrettcountyschools.org"},{"name":"Paul Edwards","email":"paul.edwards@garrettcountyschools.org"}]]
  ],
  "grades":{
   "35":[
    ["yes","GT services","Differentiation in class, small groups, and pull-out groups at least once a week, often during the intervention period."],
    ["yes","GT mentors","Assigned to students as needed."],
    ["yes","Quarterly progress reports","Emailed to parents each quarter."]
   ],
   "68":[
    ["yes","Honors courses","Accelerated, above-level work in math, science, social studies, and ELA for identified students."],
    ["yes","Enrichment during PAWS/RAMS","The school-day intervention period."],
    ["ask","Subject acceleration","Case by case."]
   ],
   "912":[["yes","Honors, AP, and dual enrollment","Students can take Garrett College courses starting in grade 9, at their high school, on campus, or online. The college waives half the tuition and the County Scholarship Program pays the rest, but students pay a $25 registration fee each semester and buy their textbooks. Ask your school counselor."],["yes","Fine arts, honor society, and community apprenticeships",""]],
   "k2":[
    ["yes","Primary Talent Development (PTD)","Lessons for all students in PreK to grade 2; the data feed identification."]
   ]
  },
  "contactSource":"msde-coordinators"
 },
 "harford":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/harford-county",
   "first":"2026-08-31",
   "last":"2027-06-17",
   "supt":{"name":"Dr. Dyann R. Mack","role":"Superintendent","phone":"410-588-7300"},
   "addr":"102 South Hickory Avenue, Bel Air, MD 21014",
   "checked":"December 2026"
  },
  "scr":{"g":[2,6],"t":"Grades 2 and 6"},
  "name":"Harford County Public Schools",
  "short":"Harford",
  "twoe":{
   "note":"Harford County's gifted page links resources for gifted children with special needs, and says a few students with exceptional education needs may receive extra subject acceleration in middle school, case by case. This page does not list a contact for twice exceptional services. Ask who coordinates between special education and GT staff. Details checked November 2026.",
   "url":"https://www.hcps.org/departments/InstructionalSupport/GiftedEducation.aspx"
  },
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Dr. Chandra Krantz","role":"Supervisor of World Languages and EL Programs","email":"chandra.krantz@hcps.org"}
  },
  "level":"detailed",
  "dates":[
   {
    "label":"Window for grade and content acceleration requests, 2026 to 2027 school year",
    "start":"2026-10-01T00:00:00",
    "startText":"October 1, 2026",
    "end":"2027-04-01T23:59:00",
    "endText":"April 1, 2027"
   }
  ],
  "srcDocs":"the district Gifted Education Program page",
  "appeal":{
   "to":"the school principal",
   "how":"with the GT Appeals Form on the district GT page",
   "include":"new information, such as outside test scores, a parent checklist, and student work samples",
   "next":"A school committee reviews it. A county appeal goes next to the Coordinator of Accelerated Learning Programs, and county appeals are reviewed monthly."
  },
  "transfer":"Students who arrive with documented GT services from another district or state are placed in a similar service until the school gets test data and records. The school GT committee then reviews the records and decides eligibility. There is no guarantee that a student identified elsewhere will meet Harford's criteria.",
  "schools":[
   {
    "name":"Abingdon Elementary",
    "note":"GT teacher: Donna Kasnic, 410-638-3910. From the school staff directory, checked September 2026.",
    "url":"https://abes.hcpsschools.org/staff?filter_ids=632203"
   },
   {
    "name":"Bakerfield Elementary",
    "note":"GT teacher: Cynthia Burkhardt, 410-273-5518. From the school staff directory, checked September 2026.",
    "url":"https://bfes.hcpsschools.org/staff?filter_ids=632254"
   },
   {
    "name":"Bel Air Elementary",
    "note":"GT teacher: Kristen Deford, 410-638-4160. From the school staff directory, checked September 2026.",
    "url":"https://baes.hcpsschools.org/staff?filter_ids=632279"
   },
   {
    "name":"Church Creek Elementary",
    "note":"GT teacher: Lolita Blackwell, 410-273-5524. From the school staff directory, checked September 2026.",
    "url":"https://cces.hcpsschools.org/staff?filter_ids=633366"
   },
   {
    "name":"Churchville Elementary",
    "note":"GT teacher: Gail Weidner, 410-638-3800. From the school staff directory, checked September 2026.",
    "url":"https://cves.hcpsschools.org/staff?filter_ids=632304"
   },
   {
    "name":"Darlington Elementary",
    "note":"No GT teacher is listed on this school's staff directory page. Ask the school office who serves as the GT teacher.",
    "url":"https://daes.hcpsschools.org/staff"
   },
   {
    "name":"Deerfield Elementary",
    "note":"GT teacher: Molly Joyner, 410-612-1535. From the school staff directory, checked September 2026.",
    "url":"https://dfes.hcpsschools.org/staff?filter_ids=632343"
   },
   {
    "name":"Edgewood Elementary",
    "note":"GT teacher: Holly Schwartz, 410-638-4252. From the school staff directory, checked September 2026.",
    "url":"https://edes.hcpsschools.org/staff?filter_ids=632392"
   },
   {
    "name":"Emmorton Elementary",
    "note":"GT teacher: Tara Recor, 410-638-3817. From the school staff directory, checked September 2026.",
    "url":"https://emes.hcpsschools.org/staff?filter_ids=632417"
   },
   {
    "name":"Forest Hill Elementary",
    "note":"GT teacher: Wendy Dail, 410-638-4166. From the school staff directory, checked September 2026.",
    "url":"https://fhes.hcpsschools.org/staff?filter_ids=632441"
   },
   {
    "name":"Forest Lakes Elementary",
    "note":"GT teacher: Kristen Deford, 410-638-4160. From the school staff directory, checked September 2026.",
    "url":"https://fles.hcpsschools.org/staff?filter_ids=632462"
   },
   {
    "name":"Fountain Green Elementary",
    "note":"GT teacher: Wendy Dail, 410-638-4166. From the school staff directory, checked September 2026.",
    "url":"https://fges.hcpsschools.org/staff?filter_ids=632482"
   },
   {
    "name":"George D. Lisby Elementary at Hillsdale",
    "note":"GT teacher: Verna Hiser, 410-638-4175. From the school staff directory, checked September 2026.",
    "url":"https://gles.hcpsschools.org/staff?filter_ids=632506"
   },
   {
    "name":"Hall's Cross Roads Elementary",
    "note":"GT teacher: Lolita Blackwell, 410-273-5524. From the school staff directory, checked September 2026.",
    "url":"https://hxes.hcpsschools.org/staff?filter_ids=632530"
   },
   {
    "name":"Havre de Grace Elementary",
    "note":"GT teacher: Brett Tourscher, 410-939-6616. From the school staff directory, checked September 2026.",
    "url":"https://hdes.hcpsschools.org/staff?filter_ids=632571"
   },
   {
    "name":"Hickory Elementary",
    "note":"GT teacher: Gail Weidner, 410-638-3800. From the school staff directory, checked September 2026.",
    "url":"https://hies.hcpsschools.org/staff?filter_ids=632593"
   },
   {
    "name":"Homestead-Wakefield Elementary",
    "note":"GT teacher: Verna Hiser, 410-638-4175. From the school staff directory, checked September 2026.",
    "url":"https://hwes.hcpsschools.org/staff?filter_ids=632619"
   },
   {
    "name":"Joppatowne Elementary",
    "note":"GT teacher: Cynthia Burkhardt, 410-273-5518. From the school staff directory, checked September 2026.",
    "url":"https://joes.hcpsschools.org/staff?filter_ids=632664"
   },
   {
    "name":"Jarrettsville Elementary",
    "note":"GT teacher: Alisa Janiski, 410-273-5550. From the school staff directory, checked September 2026.",
    "url":"https://jves.hcpsschools.org/staff?filter_ids=632642"
   },
   {
    "name":"Magnolia Elementary",
    "note":"GT teacher: Krystal O'Leary, 410-612-2033. From the school staff directory, checked September 2026.",
    "url":"https://maes.hcpsschools.org/staff?filter_ids=632688"
   },
   {
    "name":"Meadowvale Elementary",
    "note":"GT teacher: Brett Tourscher, 410-939-6616. From the school staff directory, checked September 2026.",
    "url":"https://mves.hcpsschools.org/staff?filter_ids=632714"
   },
   {
    "name":"North Bend Elementary",
    "note":"GT teacher: Kathleen Thompson, 410-638-4186. From the school staff directory, checked September 2026.",
    "url":"https://nbes.hcpsschools.org/staff?filter_ids=632756"
   },
   {
    "name":"North Harford Elementary",
    "note":"GT teacher: Donna Kasnic, 410-638-3910. From the school staff directory, checked September 2026.",
    "url":"https://nhes.hcpsschools.org/staff?filter_ids=632779"
   },
   {
    "name":"Old Post Road Elementary",
    "note":"GT teacher: Krystal O'Leary, 410-612-2033. From the school staff directory, checked September 2026.",
    "url":"https://opes.hcpsschools.org/staff?filter_ids=632802"
   },
   {
    "name":"Prospect Mill Elementary",
    "note":"GT teacher: Tara Recor, 410-638-3817. From the school staff directory, checked September 2026.",
    "url":"https://pmes.hcpsschools.org/staff?filter_ids=632827"
   },
   {
    "name":"Red Pump Elementary",
    "note":"GT teacher: Holly Schwartz, 410-638-4252. From the school staff directory, checked September 2026.",
    "url":"https://rpes.hcpsschools.org/staff?filter_ids=632852"
   },
   {
    "name":"Ring Factory Elementary",
    "note":"GT teacher: Kathleen Thompson, 410-638-4186. From the school staff directory, checked September 2026.",
    "url":"https://rfes.hcpsschools.org/staff?filter_ids=632874"
   },
   {
    "name":"Riverside Elementary",
    "note":"GT teacher: Connie Charitonuk, 410-638-4190. From the school staff directory, checked September 2026.",
    "url":"https://ries.hcpsschools.org/staff?filter_ids=632896"
   },
   {
    "name":"Youth's Benefit Elementary",
    "note":"GT teacher: Connie Charitonuk, 410-638-4190. From the school staff directory, checked September 2026.",
    "url":"https://ybes.hcpsschools.org/staff?filter_ids=632964"
   },
   {
    "name":"Dublin Elementary",
    "note":"No GT teacher is listed on this school's staff directory page. Ask the school office who serves as the GT teacher.",
    "url":"https://dues.hcpsschools.org/staff"
   },
   {
    "name":"Norrisville Elementary",
    "note":"No GT teacher is listed on this school's staff directory page. Ask the school office who serves as the GT teacher.",
    "url":"https://noes.hcpsschools.org/staff"
   },
   {
    "name":"Roye-Williams Elementary",
    "note":"No GT teacher is listed on this school's staff directory page. Ask the school office who serves as the GT teacher.",
    "url":"https://rwes.hcpsschools.org/staff"
   },
   {
    "name":"William S. James Elementary",
    "note":"No GT teacher is listed on this school's staff directory page. Ask the school office who serves as the GT teacher.",
    "url":"https://wjes.hcpsschools.org/staff"
   }
  ],
  "essa":"https://www.hcps.org/BOE/masterplan.aspx",
  "url":"https://www.hcps.org/departments/InstructionalSupport/GiftedEducation.aspx",
  "screening":[
   "All students are screened in grades 2 and 6 with the CogAT, together with i-Ready, MCAP, reading and math inventories, and classroom observations from Primary Talent Development lessons.",
   "Each elementary school's GT committee, led by the GT teacher and an administrator, reviews the data in the spring and uses local norms, meaning students are compared with others in the same school.",
   "The committee can ask parents for permission to give extra tests such as the TOMAGS-2 and SAGES-3.",
   "After grade 2, parents, teachers, peers, and students can refer a child with the referral form.",
   "Forms come from the school GT or classroom teacher. A parent screening checklist and a referral form are on the district GT page.",
   "The referral form goes to the school's GT teacher, with no attachments, and the school then sends home a parent checklist.",
   "Families are notified of services.",
   "The district does not test again for an appeal. It accepts qualifying scores from approved tests given by a licensed psychologist in the last 24 months, at the family's cost, and the appeal portfolio is limited to 10 pages.",
   "Services are reviewed every year and can change.",
   "Students identified elsewhere are reviewed by the school GT committee."
  ],
  "fulltime":"No full-time elementary GT program is listed. High school magnet programs are the most intensive option listed.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"Dr. Martha Barwick","role":"Supervisor, Instructional Technology and Gifted & Talented","phone":"410-838-7300","email":"martha.barwick@hcps.org"}
   ],
   ["Also listed",{"name":"Molly Joyner","role":"Gifted and Talented Specialist","phone":"410-612-1535","email":"Molly.Joyner@hcps.org"}],
   ["Office address","102 South Hickory Avenue, Bel Air, MD 21014"],
   ["AP coordinators",[{"name":"Martha Barwick","email":"martha.barwick@hcps.org"},{"name":"Michael Griffith","email":"michael.griffith@hcps.org"}]],
   ["IB coordinators",[{"name":"Laura Childs","email":"jamie.childs1@hcps.org","role":"DP (from the MSDE list)"}]]
  ],
  "grades":{
   "35":[
    ["yes","Math, reading, and problem-based learning services","For identified students in grades 3 to 5."],
    ["yes","Delivery models","Co-teaching, pull-out instruction, and teacher consultation with daily differentiation."]
   ],
   "68":[
    ["yes","Advanced math and English Language Arts","Placement based on readiness for students identified in elementary school."],
    [
     "ask",
     "Acceleration",
     "Requests go to the school Student Support Team and must be made between October 1 and April 1. The team uses the Iowa Acceleration Scale. Students typically perform four or more years above grade level. Algebra I in grade 7 and Geometry in grade 8 are available for strong math students."
    ]
   ],
   "912":[
    ["yes","AP, IB, honors, and advanced arts courses","Identified students are encouraged to take the most rigorous courses."],
    ["yes","Magnet programs","Science and Math Academy, Natural Resources and Agricultural Sciences, International Baccalaureate, Harford Technical High, P-TECH at Joppatowne High, Oracle Academy at Havre de Grace High, and the Teacher Academy at Edgewood and North Harford high schools."],
    ["yes","Dual enrollment","Juniors and seniors with 16 credits can take up to four Harford Community College courses a year, with tuition and books covered. They need a 3.0 GPA with an A, B, C, or proficient score in Algebra I. Proficient scores on both the English 10 and Algebra I state tests also count. Apply about March to May."]
   ],
   "k2":[
    [
     "yes",
     "Early entrance or acceleration in kindergarten and grade 1",
     "Offered to eligible students. K to 2 students also get critical thinking lessons and classroom differentiation."
    ]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://www.hcps.org/schools/schoolbuslocator.aspx","kind":"addr"}
 },
 "howard":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/howard-county",
   "first":"2026-08-24",
   "last":"2027-06-08",
   "supt":{"name":"William J. Barnes","role":"Superintendent","phone":"410-313-6674"},
   "addr":"10910 Clarksville Pike, Ellicott City, MD 21042",
   "checked":"December 2026"
  },
  "scr":{"g":[3],"t":"From grade 3"},
  "name":"Howard County Public School System",
  "short":"Howard",
  "twoe":{
   "note":"Howard County says twice exceptional students can access advanced programming at their local school, with supports matched to their learning differences. Teachers may help with planning and organization, change learning materials or the environment, allow flexible deadlines, or offer other ways to show learning. Families and students help decide the best supports for each learner. The page does not describe how to request these services, so ask your child's school or the contact listed here. Details checked November 2026.",
   "url":"https://www.hcpss.org/academics/advanced/twice-exceptional-learners/",
   "contact":{"name":"Howard County Public School System","role":"Main office","phone":"410-313-6600"}
  },
  "el3e":{
   "note":"Howard County's English Language Development (ELD) Office identifies eligible students from kindergarten through Grade 12 whose home language is not English, using the Maryland Home Language Survey at registration and the WIDA Screener. Parents are notified every year and can accept or waive direct ELD services. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.hcpss.org/academics/esol/",
   "contact":{"name":"Deb Puhak","role":"Coordinator, English Language Development","email":"deborah_puhak@hcpss.org"}
  },
  "level":"detailed",
  "dates":[
   {
    "label":"Grade 3 universal screening (CogAT, online)",
    "start":"2026-11-30T00:00:00",
    "startText":"November 30, 2026",
    "end":"2026-12-18T23:59:00",
    "endText":"December 18, 2026"
   }
  ],
  "schools":[
   {
    "name":"Atholton Elementary",
    "note":"GT contact: Benjamin Weiskind (Advanced Academic Programs), benjamin_weiskind@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://aes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Bellows Spring Elementary",
    "note":"GT contact: John Skrynecki (Advanced Academic Program teacher), john_skrynecki@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://bses.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Bollman Bridge Elementary",
    "note":"GT contact: Carrie Freiert (GT resource teacher), Carolyn_Freiert@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://bbes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Bryant Woods Elementary",
    "note":"GT contact: Steven Gangloff (GT math), Steven_Gangloff@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://bwes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Bushy Park Elementary",
    "note":"GT contact: Katie Murphy (Advanced Academic Programs), katherine_murphy@hcpss.org. From the school staff page, checked December 2026.",
    "url":"https://bpes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Centennial Lane Elementary",
    "note":"GT contact: Eric Pellegrino (Advanced Academic Programs teacher), eric_pellegrino@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://cles.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Clarksville Elementary",
    "note":"GT contact: Kimberly Hairfield (Advanced Academic Programs teacher), kimberly_hairfield@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://ces.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Clemens Crossing Elementary",
    "note":"GT contact: Christal Cutwright (Advanced Academic Programs resource teacher), christal_cutwright@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://cces.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Cradlerock Elementary",
    "note":"GT contact: Sherri Schmitt (Advanced Academics teacher), sherri_schmitt@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://cres.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Dayton Oaks Elementary",
    "note":"GT contact: Joy Mangiulli (Gifted and Talented), joy_mangiulli@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://does.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Ducketts Lane Elementary",
    "note":"GT contact: Gavin West (Advanced Academic Programs), gavin_west@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://dles.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Elkridge Elementary",
    "note":"GT contact: Kathy Shilling (Advanced Academic Program teacher), Kathy_Shilling@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://ees.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Forest Ridge Elementary",
    "note":"GT contact: Angel O'Connell (Advanced Academic Programs resource teacher), Angel_DaCosta_O'Connell@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://fres.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Fulton Elementary",
    "note":"GT contact: Rebecca Otte (Gifted and Talented teacher), Rebecca_Otte@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://fes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Gorman Crossing Elementary",
    "note":"GT contact: Rachael Wood (Advanced Academic Programs teacher), rachael_wood@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://gces.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Guilford Elementary",
    "note":"GT contact: Sydney Barksdale (Advanced Academic Programs), sydney_barksdale@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://ges.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Hammond Elementary",
    "note":"GT contact: Sharon Meyer (Gifted and Talented teacher), sharon_meyer@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://hes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Hanover Hills Elementary",
    "note":"GT contact: Nena Hupp (Advanced Academic Programs resource teacher), nena_hupp@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://hhes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Hollifield Station Elementary",
    "note":"GT contact: Kelley Hatcher (Advanced Academic Programs), Kelley_Hatcher@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://hses.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Ilchester Elementary",
    "note":"GT contact: Julie Bartel-McKinley (Advanced Academic Programs teacher), julie_bartel@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://ies.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Jeffers Hill Elementary",
    "note":"GT contact: Wendy Strawhorn (Advanced Academic Programs teacher), Wendy_Strawhorn@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://jhes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Lisbon Elementary",
    "note":"GT contact: Laura Register (Advanced Academic Programs resource teacher), laura_register@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://les.hcpss.org/2026-2027-school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Laurel Woods Elementary",
    "note":"GT contact: Jenna Mitchell (Advanced Academic Program teacher), Jenna_Mitchell@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://lwes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Longfellow Elementary",
    "note":"GT contact: Amy Veid (Gifted and Talented), Amy_Veid@hcpss.org. From the school staff page, checked December 2026.",
    "url":"https://loes.hcpss.org/longfellow-elementary-school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Manor Woods Elementary",
    "note":"GT contact: Amy Parker (Advanced Academics), amy_parker@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://mwes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Northfield Elementary",
    "note":"GT contact: Joanna Epstein (Advanced Academic Program teacher), Joanna_Epstein@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://nes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Phelps Luck Elementary",
    "note":"GT contact: Catherine McNamara (Advanced Academic Programs), catherine_mcnamara@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://ples.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Pointers Run Elementary",
    "note":"GT contact: Ashleigh Cooney (Advanced Academic Programs teacher), ashleigh_cooney@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://pres.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Rockburn Elementary",
    "note":"GT contact: Kim Dean (Accelerated Academics teacher), kimberly_dean@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://res.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Running Brook Elementary",
    "note":"GT contact: Beth Rosas (Gifted and Talented), Beth_Rosas@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://rbes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Swansfield Elementary",
    "note":"GT contact: Tara DiVenti (Advanced Academics Program teacher), tara_diventi@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://ses.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Talbott Springs Elementary",
    "note":"GT contact: Lora Hobbs (Advanced Academic Programs), lora_hobbs@hcpss.org. From the school staff page, checked December 2026.",
    "url":"https://tses.hcpss.org/talbott-springs-elementary-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Thunder Hill Elementary",
    "note":"GT contact: Paula Parsons (Advanced Academic teacher), paula_parsons@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://thes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Triadelphia Ridge Elementary",
    "note":"GT contact: Brett Lebowitz (Advanced Academic Programs teacher), brett_lebowitz@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://tres.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Veterans Elementary",
    "note":"GT contact: Kathy Lane (Advanced Academic Programs resource teacher), kathy_lane@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://ves.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Waterloo Elementary",
    "note":"GT contact: Patrick Croushler (Advanced Academics teacher), patrick_croushler@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://wates.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Waverly Elementary",
    "note":"GT contact: Anjan Nath (Advanced Academics), anjan_nath@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://waves.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"West Friendship Elementary",
    "note":"GT contact: Nathan Haskins (Advanced Academics Program teacher), nathan_haskins@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://wfes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Worthington Elementary",
    "note":"GT contact: Mark Welsh (GT teacher), mark_welsh@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://wes.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Bonnie Branch Middle",
    "note":"GT contact: Kara Nanni (Advanced Academics Program teacher), kara_nanni@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://bbms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Burleigh Manor Middle",
    "note":"GT contact: Robyn Page (Advanced Academic Programs resource teacher), robyn_page@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://bmms.hcpss.org/staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Clarksville Middle",
    "note":"GT contact: Catherine Mairs (Advanced Academics teacher), Catherine_Mairs@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://cms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Dunloggin Middle",
    "note":"GT contact: Holly Greer (Advanced Academic Programs), holly_greer@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://dms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Elkridge Landing Middle",
    "note":"GT contact: Pattie Holy-Ilenda (GT resource teacher), patricia_ilenda@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://elms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Folly Quarter Middle",
    "note":"GT contact: Vincente D'Antuono (Advanced Academic Program teacher), Vincente_D'Antuono@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://fqms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Glenwood Middle",
    "note":"GT contact: Kelly Storr (Advanced Academic Programs resource teacher), kelly_storr@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://gms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Harpers Choice Middle",
    "note":"GT contact: Celeste Hidey (Advanced Academics teacher), celeste_hidey@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://hcms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Hammond Middle",
    "note":"GT contact: David Ebbe (Advanced Academic Program teacher), david_ebbe@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://hms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Lime Kiln Middle",
    "note":"GT contact: Tracy Spillman (GT resource teacher), Tracy_Spillman@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://lkms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Mayfield Woods Middle",
    "note":"GT contact: Jeannette Bonomo-Thomas (GT), Jeannette_Bonomo-Thomas@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://mwms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Mount View Middle",
    "note":"GT contact: Susan Mako (Advanced Academic Programs), susan_mako@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://mvms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Murray Hill Middle",
    "note":"GT contact: Mark Dunbar (GT resource), mark_dunbar@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://mhms.hcpss.org/mhms-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Oakland Mills Middle",
    "note":"GT contact: Meghan Walker (Advanced Academics Program teacher), meghan_walker@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://omms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Patapsco Middle",
    "note":"GT contact: Grace Ruly (GT resource specialist), Grace_Ruly@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://pms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Patuxent Valley Middle",
    "note":"GT contact: Monica Chelidona (Gifted and Talented resource teacher), Monica_Chelidona@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://pvms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Thomas Viaduct Middle",
    "note":"GT contact: LeAnn Rice (Gifted and Talented), LeAnn_Rice@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://tvms.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Wilde Lake Middle",
    "note":"GT contact: Emilie Fredrick (GT resource teacher), Emilie_Fredrick@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://wlms.hcpss.org/wilde-lake-middle-school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Centennial High",
    "note":"GT contact: Toni Ireland (Advanced Academic Programs), toni_ireland@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://chs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Glenelg High",
    "note":"GT contact: Leila Chawkat (GT research teacher), leila_chawkat@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://ghs.hcpss.org/our-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Guilford Park High",
    "note":"GT contact: Allison Miller (Advanced Research Program), Allison_Miller@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://gphs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Hammond High",
    "note":"GT contact: Alec Livieratos (Gifted and Talented, Advanced Research), alec_livieratos@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://hahs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Howard High",
    "note":"GT contact: Matthew Stump (Advanced Academic Program), Matthew_Stump@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://hohs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Long Reach High",
    "note":"GT contact: Beth Dungey (Advanced Academic Programs), Beth_Dungey@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://lrhs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Marriotts Ridge High",
    "note":"GT contact: Jennifer Majewski (Advanced Academic Program), jennifer_majewski@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://mrhs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Mount Hebron High",
    "note":"GT contact: Melissa Kiehl (Advanced Academic Programs), melissa_kiehl@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://mhhs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Oakland Mills High",
    "note":"GT contact: Erin Smart (Advanced Academic Programs), Erin_Smart@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://omhs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"Reservoir High",
    "note":"GT contact: Janine Kucik (Gifted and Talented Education), Janine_Kucik@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://rhs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   },
   {
    "name":"River Hill High",
    "note":"GT contact: Janine Sharbaugh (Advanced Academic Programs), Janine_Sharbaugh@hcpss.org. From the school staff page, checked September 2026.",
    "url":"https://rhhs.hcpss.org/school-staff",
    "urlLabel":"School staff page"
   }
  ],
  "essa":"https://go.boarddocs.com/mabe/hcpssmd/Board.nsf/files/CLWQPZ60E704/$file/12%2015%202022%20Local%20Every%20Student%20Succeeds%20Acts%20(ESSA)%20BR.pdf",
  "essaYear":"2022",
  "essaPage":23,
  "url":"https://www.hcpss.org/academics/advanced/es/",
  "appeal":{
   "to":"your school's Advanced Academic Programs resource teacher",
   "how":"by asking for a Course Placement Review"
  },
  "screening":[
   "Universal CogAT screening starts in grade 3.",
   "Data is reviewed every year in grades 4 to 12, and new students are tested too.",
   "In grades 4 and 5, Advanced Math is recommended when at least 2 of 3 measures reach the 90th percentile: CogAT quantitative and nonverbal, fall MAP Math, and winter MAP Math.",
   "Middle school advanced classes are recommended when at least 3 of 4 are met: CogAT at the 90th percentile, fall MAP at the 90th, winter MAP at the 90th, and MCAP Level 4.",
   "Each advanced class uses its own CogAT score: quantitative and nonverbal for math, verbal for English, verbal and nonverbal for social studies, and all three for science.",
   "The school placement committee can also recommend students."
  ],
  "fulltime":"No full-time GT program is listed. Services are part of a continuum at each school.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"Mike Babe","role":"Coordinator, Advanced Academic Programs","phone":"410-313-6800 / 410-313-6670 (Direct)","email":"michael_babe@hcpss.org"}
   ],
   ["Office address","5451 Beaverkill Road, Columbia, MD 21044"],
   [
    "AP coordinators",
    [{"name":"M. Dee Lake","email":"dee_lake@hcpss.org"},{"name":"Jenny Novak","email":"jenny_novak@hcpss.org"},{"name":"Mike Babe","email":"michael_babe@hcpss.org"}]
   ]
  ],
  "grades":{
   "35":[
    ["yes","Instructional Seminars","Interest-based enrichment open to all students."],
    ["yes","Advanced Coursework","Accelerated and enriched units for students who show readiness."],
    ["ask","Parent Academy and advisory committee","The advisory committee for Advanced Academic Programs includes parents, and the Parent Academy runs workshops for families. Ask the office for dates."]
   ],
   "68":[
    ["ask","Course requests in HCPSS Connect","In middle school you can submit a course request in HCPSS Connect, which enrolls your child in the class you request."],
    ["yes","Instructional Seminars","Continue through grade 8."],
    ["yes","Advanced Coursework","Accelerated and enriched courses."],
    ["yes","Algebra I in grade 6","Students who reach the district's CogAT, MAP, and state math score levels are considered automatically."],
    ["yes","Research experiences","Begin in grade 6."],
    ["ask","Parent Academy and advisory committee","The advisory committee for Advanced Academic Programs includes parents, and the Parent Academy runs workshops for families. Ask the office for dates."]
   ],
   "912":[
    ["yes","Advanced Coursework","Every high school offers Advanced and AP courses."],
    ["yes","Research and internship experiences","Independent Research is open in grades 9 to 12. Intern/Mentor is open in grades 11 and 12, with applications available in December and due in January."],
    ["yes","Dual enrollment (JumpStart)","Students with a 2.0 unweighted GPA can take approved Howard Community College classes at no cost. In grades 9 and 10, the district pays for one course a semester. Register in January or February with the school counselor. Final details for 2027 to 2028 come in spring 2027. Questions go to jumpstart@hcpss.org."],
    ["ask","Parent Academy and advisory committee","The advisory committee for Advanced Academic Programs includes parents, and the Parent Academy runs workshops for families. Ask the office for dates."]
   ],
   "k2":[
    ["yes","Primary Talent Development","All students in PreK to grade 2 build critical and creative thinking skills. Supports early identification."],
    ["ask","Parent Academy and advisory committee","The advisory committee for Advanced Academic Programs includes parents, and the Parent Academy runs workshops for families. Ask the office for dates."]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://www.hcpss.org/schools/","kind":"page"}
 },
 "kent":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/kent-county",
   "first":"2026-08-31",
   "last":"2027-06-11",
   "supt":{"name":"Dr. Mary Boswell-McComas","role":"Superintendent","phone":"410-778-7113"},
   "addr":"5608 Boundary Avenue, Rock Hall, MD 21661",
   "checked":"December 2026"
  },
  "scr":{"g":[2],"t":"Grade 2 (spring)"},
  "name":"Kent County Public Schools",
  "short":"Kent",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Cassandra Swayze","role":"Instructional Specialist","email":"cswayze@kent.k12.md.us"}
  },
  "level":"partial",
  "schools":[
   {"name":"Galena Elementary","role":"Elementary","note":"GT lead: Christopher Stecklair"},
   {"name":"H.H. Garnet Elementary","role":"Elementary","note":"GT lead: Jenny Maloney"},
   {"name":"Rock Hall Elementary","role":"Elementary","note":"GT lead: Emmie Nickerson"},
   {"name":"Kent County Middle","role":"Middle","note":"GT lead: Katie Hughes"},
   {"name":"Kent County High","role":"High","note":"GT lead: Tim Kelleman"}
  ],
  "essaNote":"Kent's Title I page says its Local ESSA Consolidated Strategic Plan (also called the KCPS Master Plan) exists, but it does not link to it.",
  "url":"https://www.kent.k12.md.us/GiftedTalented.aspx",
  "screening":[
   "Kent describes its approach as inclusive rather than exclusive, with gifted and talented services in grades K to 12.",
   "All students in PreK to grade 2 have Primary Talent Development lessons.",
   "School-based teams review academic achievement, test scores, and student products or performances to identify students in grades K to 12.",
   "The team tells parents how the school will meet identified needs.",
   "The local assessments page lists the CogAT for grade 2 each spring.",
   "No parent referral process is published.",
   "The only GT policy on the board site is IHBB, Talent Development (last revised 2002)."
  ],
  "fulltime":"No full-time GT program is listed. Enrichment and acceleration happen through flexible grouping at each school.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"Amelia Markosian","role":"Coordinator of Accountability and Instruction","phone":"410-778-2596","email":"amarkosian@kent.k12.md.us"}
   ],
   ["Office address","5608 Boundary Avenue, Rock Hall, MD 21661"],
   [
    "School GT leads",
    [
     {"name":"Christopher Stecklair","email":"cstecklair@kent.k12.md.us","role":"Galena ES"},
     {"name":"Jenny Maloney","email":"jmaloney@kent.k12.md.us","role":"H.H. Garnet ES"},
     {"name":"Emmie Nickerson","email":"menickerson@kent.k12.md.us","role":"Rock Hall ES"},
     {"name":"Katie Hughes","email":"khughes@kent.k12.md.us","role":"Kent County MS"},
     {"name":"Tim Kelleman","email":"tkelleman@kent.k12.md.us","role":"Kent County HS"}
    ]
   ],
   ["AP coordinators",[{"name":"Amelia Markosian","email":"amarkosian@kent.k12.md.us"},{"name":"Thomas Porter","email":"tporter@kent.k12.md.us"}]]
  ],
  "grades":{
   "35":[
    ["yes","Differentiated curricula","In language arts, math, science, and social studies."],
    ["yes","Enrichment and acceleration through flexible grouping",""]
   ],
   "68":[["yes","STEM course sequence","A sequence of rigorous courses."],["ask","Advanced coursework and acceleration","Available at the local school."]],
   "912":[["yes","STEM course sequence",""],["yes","AP and dual enrollment","At Kent County High School."]],
   "k2":[["yes","Primary Talent Development (PTD)","Taught by the classroom teacher in every elementary school, with hands-on explorations."]]
  },
  "contactSource":"msde-coordinators"
 },
 "montgomery":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/montgomery-county",
   "first":"2026-08-25",
   "last":"2027-06-11",
   "supt":{"name":"Dr. Thomas W. Taylor","role":"Superintendent","phone":"240-740-3020"},
   "addr":"15 West Gude Drive, Suite 400, Rockville, MD 20850",
   "checked":"December 2026"
  },
  "scr":{"g":[2],"t":"Grade 2, plus new students in grades 4 and 7"},
  "name":"Montgomery County Public Schools",
  "nonpublic":"Montgomery County residents who attend private school or are homeschooled can submit documents for review in grade 3 for the Centers for Enriched Studies and in grade 5 for the middle school magnet programs. The grade 5 deadline for this school year was December 2, 2026. MCPS says the grade 3 details will be posted by January 2027.",
  "nonpublicUrl":"https://www.montgomeryschoolsmd.org/curriculum/specialprograms/admissions/applications/",
  "homeschool":"Montgomery County residents who attend private school or are homeschooled can submit documents for review in grade 3 for the Centers for Enriched Studies and in grade 5 for the middle school magnet programs. The grade 5 deadline for this school year was December 2, 2026. MCPS says the grade 3 details will be posted by January 2027.",
  "homeschoolUrl":"https://www.montgomeryschoolsmd.org/curriculum/specialprograms/admissions/applications/",
  "short":"Montgomery",
  "twoe":{
   "note":"Montgomery County offers twice exceptional (2e) services through Special Education from kindergarten through Grade 12, for students with strong ability in at least one area who often struggle with written expression or other production tasks. Services range from supports at the local school to magnet or choice programs and special education services. The services page lists program locations at Barnsley Elementary School, Roberto Clemente, North Bethesda, and Odessa Shannon Middle Schools, and Walter Johnson, Watkins Mill, and Northwood High Schools (Northwood serves Grades 9 and 10 only). The district's gifted and talented guidance describes students who are intellectually gifted, with a standard score of 120 or above on a cognitive test such as the WISC, and who have an educational disability affecting reading, writing, or math. A consultation with the district's twice exceptional specialist is not required before placement, and parents can suggest that the team request one. An IEP team placement can override an invitation to a magnet or choice program. Intensive behavioral or emotional supports are not part of this service model. To start, a parent can ask the school team to schedule a meeting to consider an IEP or 504 plan. Details checked November 2026.",
   "url":"https://www.montgomeryschoolsmd.org/curriculum/enriched/gtld/faq",
   "contact":{"name":"Sarah P. Jackson","role":"Twice exceptional instructional specialist","phone":"240-740-3110","email":"Sarah_P_Jackson@mcpsmd.org"}
  },
  "el3e":{
   "note":"Montgomery County may give students whose home language is not English the state English proficiency assessment, and the results decide eligibility and placement in its English Language Development (ELD) program. Its parent outreach team offers multilingual help with questions about a child's program, and its counselors help students adjust to school. The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.montgomeryschoolsmd.org/curriculum/eld/",
   "contact":{"name":"Katheryne Morales","role":"Associate Superintendent of the Division of Multilingual Education","email":"Katheryne_Morales@mcpsmd.org"}
  },
  "level":"detailed",
  "dates":[
   {"label":"Grade 2 CogAT screening","start":"2026-12-14T00:00:00","startText":"December 14, 2026","end":"2026-12-17T23:59:00","endText":"December 17, 2026"},
   {
    "label":"Grade 4 CogAT screening (students not already identified)",
    "start":"2026-12-07T00:00:00",
    "startText":"December 7, 2026",
    "end":"2026-12-10T23:59:00",
    "endText":"December 10, 2026"
   },
   {"label":"Early College applications (grade 10)","more":{"u":"https://www.montgomerycollege.edu/high-school-students/dual-enrollment/degree-and-pathway-programs/early-college-program/index.html"},"start":"2026-12-07T00:00:00","startText":"December 7, 2026","end":"2027-01-15T23:59:00","endText":"January 15, 2027"},
   {
    "label":"Round 2 applications for high school programs, grades 9 to 11 (results in mid March 2027)",
    "more":{"u":"https://www.montgomeryschoolsmd.org/curriculum/specialprograms/high/"},
    "start":"2026-12-07T00:00:00",
    "startText":"December 7, 2026",
    "end":"2027-02-12T23:59:00",
    "endText":"February 12, 2027"
   },
   {
    "label":"Grade 8 high school program applications, including Poolesville and Blair magnets",
    "start":"2026-10-09T00:00:00",
    "startText":"October 9, 2026",
    "end":"2026-11-13T23:59:00",
    "endText":"November 13, 2026"
   },
   {
    "label":"Grade 8 high school program invitations and Level I appeals (criteria based programs)",
    "due":true,
    "end":"2027-02-12T23:59:00",
    "endText":"February 12, 2027",
    "more":{"t":"This is for families who applied by November 13, 2026. Results come the last week of January 2027. Accept an invitation or send an appeal by this day.","u":"https://www.montgomeryschoolsmd.org/curriculum/specialprograms/high/"}
   }
  ],
  "fullTimeStatus":"yes",
  "ftd":{
   "who":"Students in grades 4 and 5",
   "where":"Centers for Enriched Studies: nine regional centers and four local centers",
   "how":"Every January MCPS reviews all grade 3 students automatically, using grades, reading level, and winter MAP-R. Students who meet the criteria join a candidate pool, and invitations are by lottery. GT designation is not required. Current MCPS students do not apply.",
   "transport":"MCPS runs buses from central stops."
  },
  "schools":[
   {"name":"Arcola Elementary","note":"GT liaison: Sarah Dembroski, Sarah_L_Dembroski@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Ashburton Elementary","note":"GT liaison: Anita Elaraj, Anita_M_Elaraj@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Bannockburn Elementary","note":"GT liaison: Dana Mayberg, Dana_R_Mayberg@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Lucy V. Barnsley Elementary","note":"Twice exceptional (GT and learning disability) services are offered here. GT liaison: Diane Vincent, Diane_K_Vincent@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Beall Elementary","note":"GT liaison: Aaron Barnette, Aaron_B_Barnett@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Bel Pre Elementary","note":"GT liaison: Christine Miller, Christine_E_Miller@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Bells Mill Elementary","note":"GT liaison: Mark Fenton, Mark_C_Fenton@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Belmont Elementary","note":"GT liaison: Jennifer Kelly, Jennifer_S_Kelly@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Bethesda Elementary","note":"GT liaison: Risa Shine, Risa_B_Shine@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Beverly Farms Elementary","note":"GT liaison: Jennifer Lewington & Shira Margol, Jennifer_C_Lewington@mcpsmd.org & Shira_Margol@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Bradley Hills Elementary","note":"GT liaison: Jordana Paul, Jordana_Paul1@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Brooke Grove Elementary","note":"GT liaison: Eugene Bonelli, Eugene_Bonelli@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Brookhaven Elementary","note":"GT liaison: Kristen Cornelius, Kristen_D_Cornelius@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Brown Station Elementary","note":"GT liaison: Kelly Benitez, Kelly_R_Benitez@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Burning Tree Elementary","note":"GT liaison: Jenna Boule, Jenna_M_Boule@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Burnt Mills Elementary","note":"GT liaison: Kerry Bulcavage, Kerry_L_Bulcavage@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Burtonsville Elementary","note":"GT liaison: Davonna Holmes, Davonna_T_Holmes@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Cabin Branch Elementary","note":"GT liaison: Matthew Freiman, Matthew_Freiman@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Candlewood Elementary","note":"GT liaison: Katherine Hardy, Katherine_D_Hardy@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Cannon Road Elementary","note":"GT liaison: Esther Lim, Esther_S_Lim@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Carderock Springs Elementary","note":"GT liaison: Mary Pat Veihmeyer, MaryPat_P_Veihmeyer@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Rachel Carson Elementary","note":"GT liaison: Krista DeAngelo, Krista_L_Deangelo@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Cashell Elementary","note":"GT liaison: Ashley LeFave, Ashley_N_Lefave@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Cedar Grove Elementary","note":"GT liaison: Katie Kelly, Katie_R_Kelly@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Chevy Chase Elementary","note":"GT liaison: Summer Blount, Summer_N_Blount@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Clarksburg Elementary","note":"GT liaison: Sarah Heitzler, Sarah_B_Heitzler@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Clearspring Elementary","note":"GT liaison: Rebecca Moore, Rebecca_M_Moore@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Clopper Mill Elementary","note":"GT liaison: Lindsey Makrides, Lindsey_C_Makrides@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Cloverly Elementary","note":"GT liaison: Jennifer Grey, Jennifer_A_Grey@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Cold Spring Elementary","note":"GT liaison: Cynthia Galusha, Cynthia_G_Galusha@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"College Gardens Elementary","note":"GT liaison: Rachel Johns, Rachel_L_Johns@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Cresthaven Elementary","note":"GT liaison: Ilise Helfman. Ask the school office for contact details. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Captain James E. Daly Elementary","note":"GT liaison: Kimberly Shea, Kimberly_A_Shea@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Damascus Elementary","note":"GT liaison: Lara Chirichella, Lara_Chirichella@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Darnestown Elementary","note":"GT liaison: Karen Traub, Karen_C_Traub@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Diamond Elementary","note":"GT liaison: Amy Nacelli, Amy_R_Nacelli@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"DuFief Elementary","note":"GT liaison: Nadya Chacon, Nadya_L_Chacon@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"East Silver Spring Elementary","note":"GT liaison: Dawn Moffitt, Dawn_K_Moffitt@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Fairland Elementary","note":"GT liaison: Natasha Miller, Natasha_Miller@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Fallsmead Elementary","note":"GT liaison: Veronica Garbic, Veronica_G_Garbic@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Farmland Elementary","note":"GT liaison: Ashley Thornton, Ashley_Thornton@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Fields Road Elementary","note":"GT liaison: Katherine Frederick, Katherine_K_Frederick@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Flower Hill Elementary","note":"GT liaison: Rory Dower, Rory_G_Dower@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Flower Valley Elementary","note":"GT liaison: Leslie Brew, Leslie_J_Brew@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Forest Knolls Elementary","note":"GT liaison: Marie Mabe, Marie_E_Mabe@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Fox Chapel Elementary","note":"GT liaison: Frances Avila-Miller, Frances_E_Avila-miller@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Gaithersburg Elementary","note":"GT liaison: Jennifer Levine, Jennifer_A_Levine@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Galway Elementary","note":"GT liaison: Sherri Stevens, Sherri_Stevens@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Garrett Park Elementary","note":"GT liaison: Lauren Deshler, Lauren_M_Deshler@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Georgian Forest Elementary","note":"GT liaison: Donna Beddingfield, Donna_S_Beddingfield@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Germantown Elementary","note":"GT liaison: Kristin Pierce, Kristin_B_Pierce@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"William B. Gibbs Jr. Elementary","note":"GT liaison: Angela Sessions-Key. Ask the school office for contact details. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Glen Haven Elementary","note":"GT liaison: Allison Reymann, Allison_L_Reymann@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Glenallan Elementary","note":"GT liaison: Susan Higgins, Susan_J_Higgins@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Goshen Elementary","note":"GT liaison: Karen Jarczynski. Ask the school office for contact details. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Great Seneca Creek Elementary","note":"GT liaison: Sarah Chung, Sarah_S_Chung@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Greencastle Elementary","note":"GT liaison: Karen Davis, Karen_L_Davis@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Greenwood Elementary","note":"GT liaison: Jennifer Myers, Jennifer_M_Myers@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Harmony Hills Elementary","note":"GT liaison: Kayela Shortall, Kayela_R_Shortall@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Jackson Road Elementary","note":"GT liaison: Elizabeth Pappano, Elizabeth_A_Pappano@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Jones Lane Elementary","note":"GT liaison: Brittany Kimmel, Brittany_L_Kimmel@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Kemp Mill Elementary","note":"GT liaison: Edwin Amaya, Edwin_Amaya1@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Kensington Parkwood Elementary","note":"GT liaison: Joanne Zeidman, Joanne_R_Zeidman@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Lake Seneca Elementary","note":"GT liaison: Julie Kelly, Julie_K_Kelly@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Lakewood Elementary","note":"GT liaison: Carolyn Skrodzki, Carolyn_A_Skrodzki@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Laytonsville Elementary","note":"GT liaison: Jean Kiernan, Jean_C_Kiernan1@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Little Bennett Elementary","note":"GT liaison: Deborah White, Deborah_C_White@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Luxmanor Elementary","note":"GT liaison: Melissa Segal, Melissa_A_Segal@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Thurgood Marshall Elementary","note":"GT liaison: Corey McClellan, Corey_H_McClellan@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Maryvale Elementary","note":"GT liaison: Cecilia Dickson, Cecilia_Dickson@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Spark M. Matsunaga Elementary","note":"GT liaison: Shannon Smith, Shannon_R_Smith@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"S. Christa McAuliffe Elementary","note":"GT liaison: Ashley Garrett, Ashley_E_Garrett@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Meadow Hall Elementary","note":"GT liaison: Jennifer Ainsworth, Jennifer_Ainsworth@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Mill Creek Towne Elementary","note":"GT liaison: Amy Hall, Amy_L_Hall@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Monocacy Elementary","note":"GT liaison: Noah Drill, Noah_N_Drill@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Montgomery Knolls Elementary","note":"GT liaison: Elmira Young, Elmira_A_Young@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"New Hampshire Estates Elementary","note":"GT liaison: Amy Pegram, Tory_Pegram@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Roscoe R Nix Elementary","note":"GT liaison: Nicole Diggs, Nicole_Diggs@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"North Chevy Chase Elementary","note":"GT liaison: Kimberly Sexton-Malet, Kimberly_A_Sexton-Malet@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Oak View Elementary","note":"GT liaison: LaCondria Beckwith, LaCondria_Beckwith@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Oakland Terrace Elementary","note":"GT liaison: Genevieve Dorsainvil, Genevieve_E_Dorsainvil@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Olney Elementary","note":"GT liaison: Michael Tinney, Michael_J_Tinney@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"William Tyler Page Elementary","note":"GT liaison: Caryn Maxwell, Caryn_E_Maxwell@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Pine Crest Elementary","note":"GT liaison: Gloria Diaz Chavez, Gloria_W_Lo@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Piney Branch Elementary","note":"GT liaison: Java Robinson, Java_M_Robinson@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Poolesville Elementary","note":"GT liaison: Nancy Smith, Nancy_D_Smith@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Potomac Elementary","note":"GT liaison: Blake Giliotti, Blake_M_Giliotti@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Judith A. Resnik Elementary","note":"GT liaison: Allison Kiarie, Allison_Kiarie@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Dr. Sally K. Ride Elementary","note":"GT liaison: Linda James, Linda_M_James@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Ritchie Park Elementary","note":"GT liaison: Siobhan Alexander, Siobhan_M_Alexander@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Rock Creek Forest Elementary","note":"GT liaison: Caroline Wilson, Caroline_M_Wilson@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Rock Creek Valley Elementary","note":"GT liaison: Bridget Cooke, Bridget_C_Cooke@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Rock View Elementary","note":"GT liaison: Stacie Marks, Stacie_D_Marks@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Lois P. Rockwell Elementary","note":"GT liaison: Jennifer Hinkelman, Jennifer_L_Hinkelman@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Rolling Terrace Elementary","note":"GT liaison: Elaine McElhennon, Elaine_N_McElhennon@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Rosemary Hills Elementary","note":"GT liaison: Cassandra Scott, Cassandra_Scott@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Rosemont Elementary","note":"GT liaison: Nastassja Vargas, Nastassja_D_Vargas@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Bayard Rustin Elementary","note":"GT liaison: Candice Nero, Candice_M_Nero@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Sequoyah Elementary","note":"GT liaison: Brooke Cecil, Brooke_M_Cecil@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Seven Locks Elementary","note":"GT liaison: Alexia Snyder, Alexia_G_Snyder@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Sherwood Elementary","note":"GT liaison: Matthew Vaughn-Smith, Matthew_D_Vaughn-smith@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Sargent Shriver Elementary","note":"GT liaison: Amanda Wilkerson, Amanda_K_Wilkerson@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Sligo Creek Elementary","note":"GT liaison: Stacy Miller, Stacy_K_Miller@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Snowden Farm Elementary","note":"GT liaison: Kayla Brameyer & Emily Pinegar, Kayla_M_Brameyer@mcpsmd.org & Emily_Pinegar@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Somerset Elementary","note":"GT liaison: Danielle Ellis, Danielle_B_Ellis@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"South Lake Elementary","note":"GT liaison: Crystal Warren, Crystal_D_Warren@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Stedwick Elementary","note":"GT liaison: Aline Logbo, Aline_Logbo@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Stone Mill Elementary","note":"GT liaison: Christopher Lyons, Christopher_Lyons@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Stonegate Elementary","note":"GT liaison: Michelle Bozel, Michelle_T_Bozel@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Strathmore Elementary","note":"GT liaison: Felice Erdheim, Felice_W_Erdheim@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Strawberry Knoll Elementary","note":"GT liaison: Jennifer Forman, Jennifer_D_Forman@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Summit Hall Elementary","note":"GT liaison: Ashley Page, Ashley_C_Page@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Takoma Park Elementary","note":"GT liaison: Toya Wade, Toya_T_Wade@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Travilah Elementary","note":"GT liaison: Erica Kessler, Erica_B_Kessler@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Harriet R. Tubman Elementary","note":"GT liaison: Erica Fields, Erica_C_Fields@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Twinbrook Elementary","note":"GT liaison: Amy Corbman, Amy_Corbman@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Viers Mill Elementary","note":"GT liaison: Hannah Hager, Hannah_P_Hager@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Washington Grove Elementary","note":"GT liaison: Michael Schnabel, Michael_G_Schnabel@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Waters Landing Elementary","note":"GT liaison: L. Orinda Nelson, L.Orinda_Nelson@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Watkins Mill Elementary","note":"GT liaison: Abigail Barcenas, Abigail_M_Barcenas@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Wayside Elementary","note":"GT liaison: Aaron King, Aaron_M_King@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Weller Road Elementary","note":"GT liaison: Madelyne Vigus, Madelyne_R_Vigus@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Westbrook Elementary","note":"GT liaison: Kimberly Modderno & Rachel Dance, Kimberly_Modderno@mcpsmd.org & Rachel_A_Dance@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Westover Elementary","note":"GT liaison: Carol Cave, Carol_E_Cave@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Wheaton Woods Elementary","note":"GT liaison: Jacqueline Cody, jacqueline_S_Cody@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Whetstone Elementary","note":"GT liaison: Jason Snyder & Angela Albertson, Jason_L_Snyder@mcpsmd.org & Angela_Albertson@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Wilson Wims Elementary","note":"GT liaison: Sara Ajisafe, Sara_E_Ajisafe@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Wood Acres Elementary","note":"GT liaison: Eleni Xereas, Eleni_M_Xereas@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Woodfield Elementary","note":"GT liaison: Laurie Gibbons & Christina Jenkins, Laurie_L_Gibbons@mcpsmd.org & Christina_Jenkins@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Woodlin Elementary","note":"GT liaison: Theresa Holm, Theresa_A_Holm@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Wyngate Elementary","note":"GT liaison: Phil D'Agnese & Allyson Taylor & Laura Oldroyd, Philip_A_D'agnese@mcpsmd.org & Allyson_J_Taylor@mcpsmd.org & Laura_K_Oldroyd@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Dr. Charles R. Drew Elementary","note":"GT liaison: Jacquelyn Skandalis, Jacquelyn_H_Skandalis@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Highland","note":"GT liaison: Kelley Clayton, Kelley_M_Clayton@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Highland View","note":"GT liaison: Raeanne Lightfoot, Raeanne_Lightfoot@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"JoAnn Leleck at Broad Acres Elementary","note":"GT liaison: Briana Abdelsalam, Briana_M_Abdelsalam@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Dr. Ronald E. McNair Elementary","note":"GT liaison: Katrina Harrigan, Katrina_K_Harrigan@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"Flora M. Singer Elementary","note":"GT liaison: Angela Martin, Angela_L_Martin@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1CkIciEeIyxSJ9X5wlw75N6hPkqhYBKXvOWqpiSfwfpI","urlLabel":"MCPS contact list"},
   {"name":"A. Mario Loiederman Middle","note":"Accelerated and Enriched Instruction Support Teacher: Kayleigh Yankie, Kayleigh_H_Yankie@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Argyle Middle","note":"Accelerated and Enriched Instruction Support Teacher: Gwen Rosero, Gwendolyn_RoseroWilliams@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Benjamin Banneker Middle","note":"Accelerated and Enriched Instruction Support Teacher: Shanee Satchell, Shanee_D_Satchell@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Briggs Chaney Middle","note":"Accelerated and Enriched Instruction Support Teacher: Sarah Garner, Sarah_A_Garner@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Cabin John Middle","note":"Accelerated and Enriched Instruction Support Teacher: Laura McCutcheon & Laura Shrader. Ask the school office for contact details. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Martin Luther King Jr. Middle","note":"Accelerated and Enriched Instruction Support Teacher: Erica Norcini, Erica_Norcini@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Earle B. Wood Middle","note":"Accelerated and Enriched Instruction Support Teacher: Cheryl Nixon Williams, Edna_C_Nixon-Williams@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Eastern Middle","note":"Accelerated and Enriched Instruction Support Teacher: Dominique Cooper, Dominique_Y_Cooper@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Forest Oak Middle","note":"Accelerated and Enriched Instruction Support Teacher: Meaghan Castro, Meaghan_Castro@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Francis Scott Key Middle","note":"Accelerated and Enriched Instruction Support Teacher: Jyllian Adzovic & Stephanie Mbella, Jyllian_C_Adzovic@mcpsmd.org & Stephanie_Mbella@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Gaithersburg Middle","note":"Accelerated and Enriched Instruction Support Teacher: Amanda Daniels & Jamal Jeter, Amanda_E_Daniels@mcpsmd.org & Jamal_B_Jeter@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Hallie Wells Middle","note":"Accelerated and Enriched Instruction Support Teacher: Christopher Thornett, christopher_d_thornett@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Herbert Hoover Middle","note":"Accelerated and Enriched Instruction Support Teacher: Karen Megary, Karen_H_Megary@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"John Poole Middle","note":"Accelerated and Enriched Instruction Support Teacher: Kristen Michela, kristen_e_michela@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"John T. Baker Middle","note":"Accelerated and Enriched Instruction Support Teacher: Benae Eakins, Benae_E_Eakins@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Julius West Middle","note":"Accelerated and Enriched Instruction Support Teacher: Alyssa Schaefer, Alyssa_Schaefer@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Kingsview Middle","note":"Accelerated and Enriched Instruction Support Teacher: Takiyah Thumma, Takiyah_S_Thumma@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Lakelands Park Middle","note":"Accelerated and Enriched Instruction Support Teacher: Kathleen Jacobs, Kathleen_M_Jacobs@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Montgomery Village Middle","note":"Accelerated and Enriched Instruction Support Teacher: Wendy Farmer, Wendy_M_Farmer@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Neelsville Middle","note":"Accelerated and Enriched Instruction Support Teacher: Raquel Quiroz, Raquel_E_Quiroz@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Newport Mill Middle","note":"Accelerated and Enriched Instruction Support Teacher: Francesca Motayne, Francesca_Motayne@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"North Bethesda Middle","note":"Accelerated and Enriched Instruction Support Teacher: Amy Watkins & Matthew Ghaman, Amy_Watkins@mcpsmd.org & Matthew_S_Ghaman@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Odessa Shannon Middle","note":"Accelerated and Enriched Instruction Support Teacher: Lauren Mcshane, Lauren_R_Mcshane@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Parkland Middle","note":"Accelerated and Enriched Instruction Support Teacher: Tessa Floyd, Catherine_T_Floyd@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Redland Middle","note":"Accelerated and Enriched Instruction Support Teacher: Kelly Bozman, Kelly_A_Bozman@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Ridgeview Middle","note":"Accelerated and Enriched Instruction Support Teacher: Kunal Arora, kunal_Arora@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Robert Frost Middle","note":"Accelerated and Enriched Instruction Support Teacher: Kathryn Freedenberg, Kathryn_D_Freedenberg@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Roberto W. Clemente Middle","note":"Accelerated and Enriched Instruction Support Teacher: Eupil Muhn, Eupil_K_Muhn@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Rocky Hill Middle","note":"Accelerated and Enriched Instruction Support Teacher: Karen Murphy, Karen_S_Murphy@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Rosa M. Parks Middle","note":"Accelerated and Enriched Instruction Support Teacher: Adrienne Heon, Adrienne_R_Heon@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Shady Grove Middle","note":"Accelerated and Enriched Instruction Support Teacher: Tanya Campbell, Tanya_Campbell@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Silver Creek Middle","note":"Accelerated and Enriched Instruction Support Teacher: Nadine Shrager, Nadine_R_Shrager@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Silver Spring International Middle","note":"Accelerated and Enriched Instruction Support Teacher: Jaime Goldman & Lisa Klein, Jaime_R_Goldman@mcpsmd.org & Lisa_M_Klein@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Sligo Middle","note":"Accelerated and Enriched Instruction Support Teacher: Tiffany Jackson, Tiffany_S_Jackson@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Takoma Park Middle","note":"Accelerated and Enriched Instruction Support Teacher: Olisa McKenzie, Olisa_R_Mckenzie@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Thomas W. Pyle Middle","note":"Accelerated and Enriched Instruction Support Teacher: Kristen Tessier & Rachel Rabin, Kristen_L_Tessier@mcpsmd.org & rachel_b_rabin@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Tilden Middle","note":"Accelerated and Enriched Instruction Support Teacher: Kelly Miller & Stephen Michel, Kelly_M_Miller@mcpsmd.org & Stephen_Michel@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"Westland Middle","note":"Accelerated and Enriched Instruction Support Teacher: Alison Lepard, Alison_J_Lepard@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"White Oak Middle","note":"Accelerated and Enriched Instruction Support Teacher: Omar Sharief, Omar_R_Sharief@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"},
   {"name":"William H. Farquhar Middle","note":"Accelerated and Enriched Instruction Support Teacher: Roy Lynn & Daniel Miller, Roy_M_Lynn@mcpsmd.org & daniel_miller@mcpsmd.org. From the MCPS contact list for 2026 to 2027, checked December 2026.","url":"https://docs.google.com/spreadsheets/d/1P0WiNm55iVMtILj7nVrawNssHVzoEIuxwOZ85NaC4UQ","urlLabel":"MCPS contact list"}
  ],
  "url":"https://www.montgomeryschoolsmd.org/curriculum/enriched/programs/elementary/",
  "srcDocs":"Regulation IOA-RA, the MCPS Accelerated and Enriched Instruction pages, and the Dual Enrollment and Early College pages",
  "docUrl":"https://ww2.montgomeryschoolsmd.org/departments/policy/pdf/ioara.pdf",
  "transfer":["MCPS accepts a gifted and talented designation from another school system if the parent completes the Prior GT Identification Form and sends the eligibility letter and official testing report to the school GT contact (2026 to 2027 identification guide).", "Students new to MCPS in grades 4 and 7 are also screened."],
  "appeal":{
   "to":"your child's teacher or principal",
   "how":"an informal conference",
   "meet":"an informal conference with your child's teacher or principal",
   "next":"If that does not settle it, contact the Office of School Administration or the Division of Enriched and Innovative Instruction, and then other administrative remedies (Regulation IOA-RA)."
  },
  "screening":[
   "Screening covers all students in grade 2.",
   "Students in grades 4 and 7 are screened if they are new to MCPS or did not meet the criteria in earlier years.",
   "Regulation IOA-RA requires several measures, including standardized tests, teacher observations, portfolios, checklists, open ended tests, and student products.",
   "Teachers identify informally in PreK to grade 2.",
   "Schools must also find twice exceptional students and students from underrepresented groups.",
   "Families can find an identification guide in several languages on the MCPS Policy and Processes page.",
   "The 2026 to 2027 identification guide names the CogAT plus DIBELS, MAP, and MCAP, with parent and teacher checklists.",
   "In grade 2 there are four routes. The first is a CogAT composite at the 90th percentile or higher. The second is the 85th to 89th percentile plus academic measures in both literacy and math. The third is the 85th to 89th percentile plus one academic measure and a behavior checklist. The fourth is CogAT verbal and quantitative subscores at the 85th or higher plus academic and behavior data.",
   "Grades 4 and 7 use similar routes, and grade 7 has two routes that use MAP and MCAP results (four academic measures at the 85th percentile or higher, or three plus a behavior checklist) and no CogAT.",
   "Behavior checklists are a parent input form, a teacher survey, or an optional staff advocacy survey.",
   "The parent input form counts in grades 2, 4, and 7, and late forms are not accepted, so send it by the deadline.",
   "Parents are told the results by letter in May.",
   "Families with an outside assessment complete the 2026 to 2027 Parent/Guardian Request for GT Designation and send it with their documentation to the school GT contact for review."
  ],
  "fulltime":"Centers for Enriched Studies serve grades 4 and 5 at nine regional and four local centers, with centralized selection.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"Kristie L. Clark","role":"Supervisor of Accelerated and Enriched Instruction","phone":"240-740-3110","email":"kristie_l_clark@mcpsmd.org"}
   ],
   ["Office address","850 Hungerford Drive, Room 259, Rockville, MD 20850"],
   ["Office email","AEIquestions@mcpsmd.org"],
   ["AskMCPS (English, Spanish)","240-740-3000 · 240-740-2845"],
   ["AP coordinators",[{"name":"Jennifer Scavullo","email":"jennifer_j_scavullo@mcpsmd.org"},{"name":"Kristie Clark","email":"kristie_l_clark@mcpsmd.org"}]],
   [
    "IB coordinators",
    [
     {"name":"Kristie Clark","email":"Kristie_L_Clark@mcpsmd.org","role":"PYP, MYP, DP, CP"},
     {"name":"Jennifer Scavullo","email":"jennifer_j_scavullo@mcpsmd.org","role":"PYP, MYP, DP, CP"}
    ]
   ]
  ],
  "grades":{
   "35":[
    ["yes","Accelerated and enriched instruction","At every elementary school for identified students."],
    ["yes","Literacy and math enrichment","Reading enrichment overlays in the English Language Arts block and math extension tasks are built into everyday lessons. Ask your school's Gifted and Talented liaison about enrichment and acceleration."],
    ["yes","Centers for Enriched Studies (grades 4 and 5)","Nine regional and four local centers. All grade 3 students are reviewed automatically each January and invitations are by lottery. GT designation is not required. Last year, grade 3 families got a letter in early January and results in mid to late March, and could appeal until April 17, 2026."],
    ["yes","Regional centers by high school cluster","Each center serves the high school clusters in parentheses: Lucy V. Barnsley (Richard Montgomery, Rockville, Wheaton), Chevy Chase (Bethesda-Chevy Chase, Walter Johnson, Whitman), Clearspring (Clarksburg, Damascus, Seneca Valley), Cold Spring (Churchill, Wootton), Dr. Charles R. Drew (Blake, Paint Branch, Sherwood, Springbrook), Fox Chapel (Clarksburg, Northwest, Poolesville, Quince Orchard, Seneca Valley), Mill Creek Towne (Gaithersburg, Magruder, Watkins Mill), Oak View / Pine Crest (Blair, Einstein, Kennedy, Northwood). Clarksburg and Seneca Valley are split between two centers, so check the district's page. The centers at Rachel Carson, Piney Branch, Spark M. Matsunaga, and Stonegate take only their own students."],
    ["yes","Twice-exceptional (GT/LD) services","At the local school or at Barnsley Elementary School. Students are gifted and also have an IEP or 504 plan."],
    ["ask","Enrichment Feedback Council","Parents can apply to join this group, which advises the district. It meets January 27, April 7, and June 2, 2027, from 4:30 to 6:00 PM."]
   ],
   "68":[
    ["yes","Enriched and accelerated classes at every middle school","Math options include Pre-Algebra in grade 6 and accelerated math in grades 6 and 7, and both lead to Algebra 1 before high school. Humanities options are Global Humanities in grades 6 and 7 and American Studies in grade 8."],
    ["yes","Magnet programs","Humanities and Communication (Eastern and Martin Luther King Jr. Middle) and Math, Science, Computer Science (Roberto Clemente and Takoma Park Middle). Current MCPS grade 5 students do not apply: data is reviewed in December and lottery notices come in mid January 2027. Students new to MCPS send documents by December 2, 2026."],
    ["yes","Twice-exceptional (GT/LD) services","At Roberto Clemente, Odessa Shannon, and North Bethesda Middle Schools, or at your local school. Admission to magnets is separate from the IEP process."],
    ["ask","WINGS mentor program","Mentoring for gifted students with learning disabilities who struggle in class. The district has a WINGS page, but its main GT/LD page no longer lists the program, so ask whether it is available."],
    ["ask","Enrichment Feedback Council","Parents can apply to join this group, which advises the district. It meets January 27, April 7, and June 2, 2027, from 4:30 to 6:00 PM."]
   ],
   "912":[
    ["yes","Dual enrollment with Montgomery College","JumpStart to College lets students in grades 11 and 12 take up to two approved college classes a semester. Students need a GPA of 2.75 before senior year or 2.5 in grade 12 and must assess as college ready. MCPS pays tuition, fees, and required books for eligible students. Applications for 2027 to 2028 closed November 6, 2026. Your school's Dual Enrollment Program Assistant can help."],
    ["yes","Early College","Students in grade 10 with an unweighted GPA of 2.75 or higher who passed the state math and English assessments can apply to finish grades 11 and 12 while earning an associate degree at a Montgomery College campus, at no cost. Applications open December 7, 2026 and close January 15, 2027, and a lottery may be held."],
    ["yes","Magnet and choice programs","Grade 8 applications closed on November 13, 2026. Results come the last week of January 2027, and acceptance and Level I appeals (criteria based programs) are due February 12, 2027."],
    ["yes","Magnet and choice programs, round 2","Round 2, for grades 9 to 11, is open until February 12, 2027."],
    ["yes","Twice-exceptional (GT/LD) services","At your home school, or at Walter Johnson, Northwood, or Watkins Mill High Schools."],
    ["ask","Enrichment Feedback Council","Parents can apply to join this group, which advises the district. It meets January 27, April 7, and June 2, 2027, from 4:30 to 6:00 PM."]
   ],
   "k2":[
    ["yes","Enrichment in the core curriculum","Literacy enrichment is built into everyday classroom instruction and Focused Instructional Time, and math enrichment activities are part of everyday lessons."],
    ["ask","Early kindergarten entrance","For children who turn 5 between September 2 and October 15. The last window was February 17 to June 30, 2026, so ask for this year's dates."],
    ["ask","Enrichment Feedback Council","Parents can apply to join this group, which advises the district. It meets January 27, April 7, and June 2, 2027, from 4:30 to 6:00 PM."]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://gis.mcpsmd.org/SchoolAssignmentTool2/AddressInput.xhtml","kind":"addr"}
 },
 "princegeorges":{
  "srcDocs":"Administrative Procedure 6142.2, the High School Specialty Programs chart, the Dual Enrollment page, and the 3D Scholars page",
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/prince-georges-county",
   "first":"2026-08-25",
   "last":"2027-06-15",
   "supt":{"name":"Dr. Shawn Joseph","role":"Superintendent","phone":"301-952-6008"},
   "addr":"14201 School Lane, Upper Marlboro, MD 20772",
   "checked":"December 2026"
  },
  "scr":{"g":[1,4],"t":"Grades 1 and 4"},
  "name":"Prince George's County Public Schools",
  "nonpublic":"Students in grades 1 to 7 who live in Prince George's County and attend a private school or are homeschooled can apply for TAG screening. Applications for this school year closed December 11, 2026, and testing is on February 6, 2027. Late applications are not accepted, so ask the TAG Office when the next applications open.",
  "nonpublicUrl":"https://www.pgcps.org/offices/talented-and-gifted/privatehome-school-tag-testing-application",
  "homeschool":"Students in grades 1 to 7 who live in Prince George's County and attend a private school or are homeschooled can apply for TAG screening. Applications for this school year closed December 11, 2026, and testing is on February 6, 2027. Late applications are not accepted, so ask the TAG Office when the next applications open.",
  "homeschoolUrl":"https://www.pgcps.org/offices/talented-and-gifted/privatehome-school-tag-testing-application",
  "short":"Prince George's",
  "twoe":{
   "note":"Prince George's County offers Talented and Gifted (TAG) services to twice exceptional students through TAG pull out, TAG instruction in the regular classroom, or an elementary TAG Center program. Elementary TAG Centers hold forums every two weeks with extra academic and social emotional support, including help not written into an IEP. For students eligible for special education, the IEP team decides on special education services, related services, and accommodations. Middle and high school students with IEPs can enroll in TAG courses and Academic Resource Honors courses. The district's TAG questions page says to contact the TAG coordinator in elementary school or the counselor in middle school, who asks for a twice exceptional review. Details checked November 2026.",
   "url":"https://www.pgcps.org/offices/special-education/special-education-k-122/special-education-programs/twice-exceptional",
   "contact":{"name":"Debra Perhach","role":"Twice Exceptional/Autism Resource Teacher","email":"dperhach@pgcps.org"}
  },
  "el3e":{
   "note":"Prince George's County's English Language Development (ELD) program provides English instruction for multilingual learners from kindergarten through Grade 12. New international students register through the International Student Admissions and Enrollment Office. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.pgcps.org/eld",
   "contact":{"name":"Melissa Kanney","role":"English Language Development Supervisor","email":"melissa.kanney@pgcps.org"}
  },
  "level":"detailed",
  "fullTimeStatus":"yes",
  "ftd":{
   "who":"Students identified as TAG, in grades 2 to 8",
   "where":"Elementary TAG Centers: Accokeek Academy, Capitol Heights, Glenarden Woods, Heather Hills, Longfields, Mattaponi, and Valley View. Middle school TAG Centers: Accokeek Academy, Benjamin Tasker, Greenbelt, Kenmoor, and Walker Mill.",
   "how":"Placement is by lottery. Apply during the application window under Dates to know.",
   "transport":"Not stated on the pages we reviewed. Ask."
  },
  "schools":[
   {"name":"Accokeek Academy","note":"TAG Center, lottery placement. TAG coordinator: Vitalia Forbes, Vitalia.Forbes@pgcps.org, 301-203-3200. From the PGCPS TAG program models page, checked September 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Capitol Heights Elementary","note":"TAG Center, lottery placement. TAG coordinator: Wendy Walton, Wendy.Walton@pgcps.org, 301-817-0494. From the PGCPS TAG program models page, checked September 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Glenarden Woods Elementary","note":"TAG Center, lottery placement. TAG coordinator: Amanda Soto, Amanda.Soto@pgcps.org, 301-925-1300. From the PGCPS TAG program models page, checked September 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Heather Hills Elementary","note":"TAG Center, lottery placement. TAG coordinator: Tracey Thisse, Tracey.Thisse@pgcps.org, 301-805-2730. From the school faculty directory, checked September 2026. The district lists this job as vacant, so confirm with the school.","url":"https://www.pgcps.org/schools/heather-hills-elementary/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"Longfields Elementary","note":"TAG Center, lottery placement. TAG coordinator: Erica Bair, erica.rogers@pgcps.org in the school directory (the TAG models page lists Erica.Bair@pgcps.org). Grade level TAG teachers are listed in the directory. From the school faculty directory, checked September 2026.","url":"https://www.pgcps.org/schools/longfields-elementary/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"Mattaponi Elementary","note":"TAG Center, lottery placement. TAG coordinator: Amanda Meyer, amanda.meyer@pgcps.org, 301-599-2442. From the school faculty directory, checked September 2026.","url":"https://www.pgcps.org/schools/mattaponi-elementary/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"Valley View Elementary","note":"TAG Center, lottery placement. TAG coordinator: JaCara Stewart, jacara.rhodes@pgcps.org. Grade 2 to 5 TAG teachers are listed in the directory. From the school faculty directory, checked September 2026.","url":"https://www.pgcps.org/schools/valley-view-elementary/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"Benjamin Tasker Middle","note":"TAG Center, lottery placement. TAG coordinator: Patrice Pollack, Patrice.Pollack@pgcps.org, 301-805-2660. From the PGCPS TAG program models page, checked September 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Greenbelt Middle","note":"TAG Center, lottery placement. TAG coordinator: Tioga Bazemore, tioga.bazemore@pgcps.org. From the school faculty directory, checked September 2026.","url":"https://www.pgcps.org/schools/greenbelt-middle/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"Kenmoor Middle","note":"TAG Center, lottery placement. TAG coordinator: Carol Carter, Carol.Carter@pgcps.org, 301-925-2300. From the PGCPS TAG program models page, checked September 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Walker Mill Middle","note":"TAG Center, lottery placement. TAG coordinator: Nadine Gaujean, Nadine.Gaujean@pgcps.org, 301-808-4055. From the PGCPS TAG program models page, checked September 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Hyattsville Elementary","note":"TAG coordinator: Nicholas Schmitz, Nicholas.Schmitz@pgcps.org, 301-209-5800. From the school faculty directory, checked September 2026.","url":"https://www.pgcps.org/schools/hyattsville-elementary/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"Pointer Ridge Elementary","note":"TAG coordinator: Kristy Tull, kristy.tull@pgcps.org, 301-390-0220. From the school faculty directory, checked September 2026.","url":"https://www.pgcps.org/schools/pointer-ridge-elementary/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"Waldon Woods Elementary","note":"TAG contact: Quiana Gibson, quiana.gibson@pgcps.org, 301-599-2540. From the school faculty directory, checked September 2026.","url":"https://www.pgcps.org/schools/waldon-woods-elementary/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"William Paca Elementary","note":"TAG coordinator: Vanessa Lofton, vanessa.lofton@pgcps.org, 301-925-1330. From the school faculty directory, checked September 2026.","url":"https://www.pgcps.org/schools/william-paca-elementary/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"Woodmore Elementary","note":"TAG coordinator: Danielle Killian, danielle.ladue@pgcps.org. From the school faculty directory, checked September 2026.","url":"https://www.pgcps.org/schools/woodmore-elementary/faculty-directory-page","urlLabel":"School faculty directory"},
   {"name":"Adelphi Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Telethia Bazemore. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Allenwood Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Angela Phipps. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Andrew Jackson Academy","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Maria Saluria. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Apple Grove Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Johnetha Davis & Nicole Worrell. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Ardmore Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Joycelyn Easter-Staley. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Arrowhead Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Abimael Falcon-Villagas. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Avalon Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Edna Racana. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Baden Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Principal Huff. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Barack Obama Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Betty Tinnin. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Barnaby Manor Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Lou Darcera. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Beacon Heights Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jamala Young. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Beltsville Academy","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Maya Lars. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Berwyn Heights Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Chele Sachs. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Bladensburg Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Vivian Cruz. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Bond Mill Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Christina Moran. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Bradbury Heights Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Sarah Laslow. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Brandywine Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Tia Collins. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Calverton Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Shannell Baynard. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Carmody Hills Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Kathryn Greene. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Carole Highlands","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Elizabeth Carter. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Carrollton Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Trasee Bradley. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Catherine T. Reed Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Bela Tayal. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Cherokee Lane Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Cama Kalee Wilson. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Chillum Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Idika Agwu. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Clinton Grove Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Sharon Berry. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Columbia Park Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jeannine Butler. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Cool Spring Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Arifkhan Pathan. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Cooper Lane Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Lanee Sheffield. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Cora L. Rice Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Trina Brown. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Deerfield Run Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Glynda Brown. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"District Heights Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Shirlene Baucum. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Dodge Park Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Evelyn Fabito. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Dora Kennedy French Immersion","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Peter Mills. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Edward M. Felegy Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Patricia Twitty. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Flintstone Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Principal Stinson. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Forest Heights Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Krystyn Cornish. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Fort Foote Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Kim Warley. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Fort Washington Forest Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Assata Ellis. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Francis Scott Key Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Shanelle Lucas. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Francis T. Evans Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Natasha Torres. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Gaywood Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Taunja Winkler. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Gladys Noon Spellman Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Aisha Wilson. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Glassmanor Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Florida Underwood. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Glenn Dale Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Karen Streeter. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Greenbelt Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Mackenzie Peter. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Highland Park","note":"TAG coordinator: Nikea White. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Hillcrest Heights Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Sarah Thornborough. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Hollywood Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Marissa Razier. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Indian Queen Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Tiffany Matthews. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"J. Frank Dent Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jannie Cobb. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"James H. Harrison Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Debbie Boyd. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"James McHenry Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Mary Harris. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"James Ryder Randall Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Gina Weaver. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"John H. Bayne Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Grace Jefferson. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"John Hanson Montessori","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Bria Pleasant. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Kenilworth Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Robert Watson. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Kettering Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Ashley Bordanaro. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Kingsford Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Mary Mullennix. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Lake Arbor Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Sharon Holley. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Lamont Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Charlene Cooper Langley. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Langley Park-McCormick Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Zandra Brown. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Laurel Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Savannah Jackson. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Lewisdale Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Janell Lewis. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Magnolia Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Adrienne Johnson. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Marlton Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jennifer Santini. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Mary Harris \"Mother\" Jones Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Kyara Aliciea. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Maya Angelou French Immersion","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Rachelle Jones. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Melwood Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Glenda Hinton. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Montpelier Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Stacy Schwink. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"North Forestville Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Principal Falecia McMillian. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Northview Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jennifer Badum & Hannah Hirschfeld. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Oaklands Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Alxandria Pearsall. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Oxon Hill Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jannie Cobb. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Paint Branch Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Mark Magauay. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Panorama Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Sarah Barias. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Patuxent Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Wendy Mixon. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Perrywood Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Jondrea Logan (Assistant principal). Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Port Towns Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Christine Stratton. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Princeton Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Cecelia Thomas. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Ridgecrest Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Marcia Mincy. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Riverdale Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jennifer Gerber. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Robert Frost Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Paddy Gordon. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Robert Goddard Montessori","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Karuna Skariah. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Rockledge Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jean Lowd. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Rogers Heights Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Principal Duane Edwards. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Rosa L. Parks Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Karen Matthews. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Rosaryville Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Kelsie Proulx. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Samuel Chase Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jennifer Bell. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Scotchtown Hills Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Nicole Dorn-Pekins. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Seabrook Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Kimberly Long. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Seat Pleasant Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Deanna Tyler. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Springhill Lake Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Tamara Wood. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Suitland Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Ceci Aikens. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Tayac Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Janese Hemby. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Templeton Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Mary Dominic Lorena. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Thomas S. Stone Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Anthony Clark. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Tulip Grove Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Tina Holmes. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"University Park Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Alison Hamer. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Vansville Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Donna Howard. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Whitehall Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Jill Piazza & Jennifer Monath. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"William Beanes Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Heather Mackall. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"William W. Hall Academy","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Candyce Yates. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Woodridge Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Maria Guerrero. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Yorktown Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Rebecca White. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Benjamin D. Foulois Academy","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Deborah Haw. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Cesar Chavez Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Elizabeth Tapia. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Chesapeake Math and IT South Public Charter","note":"TAG coordinator: Ayana Matthews. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Chesapeake Math and IT Public Charter","note":"TAG coordinator: Quiana Brooks-Curry. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Colin L Powell Academy","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Melissa Johnson. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Doswell E. Brooks Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Cindy Watson. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"High Bridge","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Michelle Webber. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Imagine Foundations at Leeland PCS","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Laquanecia Dunn. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Imagine Andrews Public Charter","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Crystal McCann. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Imagine Lincoln PCS","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Janet Krisko. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Imagine Foundations at Morningside PCS","note":"This school offers the TAG Pull-Out Program. TAG coordinator: LaSonya King. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Judge Sylvania W. Woods Sr. Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Olivia Castillo. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Judith P. Hoyer Montessori","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Brandi Cole. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Mt Rainier Elementary","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Stephen Horoff. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Overlook Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Joy Moreland. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Phyllis E. Williams Elementary","note":"This school offers TAG in Regular Classrooms (TRC). TAG coordinator: Ana Espinet. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Robert R. Gray","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Donna Spriggs Missouri. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Samuel P. Massie Academy","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jenifer Burgoon. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"},
   {"name":"Thomas G. Pullen","note":"This school offers the TAG Pull-Out Program. TAG coordinator: Jessie Vitale. Ask the school office to confirm, because the district's list has no date. From the PGCPS TAG program models page, checked December 2026.","url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models","urlLabel":"TAG program models"}
  ],
  "dates":[
   {"label":"Parent nominations for TAG screening","start":"2026-08-26T00:00:00","startText":"August 26, 2026","end":"2027-01-15T23:59:00","endText":"January 15, 2027"},
   {
    "label":"Grade 6 and 7 teacher and staff nominations for TAG screening",
    "start":"2026-08-26T00:00:00",
    "startText":"August 26, 2026",
    "end":"2026-12-01T23:59:00",
    "endText":"December 1, 2026"
   },
   {
    "label":"Early entrance to first grade (test request and teacher observation window)",
    "start":"2026-08-26T00:00:00",
    "startText":"August 26, 2026",
    "end":"2026-10-02T23:59:00",
    "endText":"October 2, 2026"
   },
   {
    "label":"Grade 1 TAG screening (OLSAT, all students)",
    "start":"2026-10-19T00:00:00",
    "startText":"October 19, 2026",
    "end":"2026-11-10T23:59:00",
    "endText":"November 10, 2026"
   },
   {
    "label":"Grade 2 TAG screening (OLSAT, new registrants and students without cognitive test results)",
    "start":"2026-10-05T00:00:00",
    "startText":"October 5, 2026",
    "end":"2026-10-15T23:59:00",
    "endText":"October 15, 2026"
   },
   {
    "label":"Grade 4 TAG screening (CogAT, all students not already identified)",
    "start":"2026-11-16T00:00:00",
    "startText":"November 16, 2026",
    "end":"2026-12-15T23:59:00",
    "endText":"December 15, 2026"
   },
   {
    "label":"Grade 3 and grade 5 TAG screening (CogAT, new registrants)",
    "start":"2026-11-16T00:00:00",
    "startText":"November 16, 2026",
    "end":"2026-12-15T23:59:00",
    "endText":"December 15, 2026"
   },
   {"label":"TAG Center lottery applications","start":"2026-11-02T00:00:00","startText":"November 2, 2026","end":"2027-03-12T23:59:00","endText":"March 12, 2027"}
  ],
  "essa":"https://www.pgcps.org/offices/accountability/strategic-planning-and-resource-management/essa-strategic-plan",
  "url":"https://www.pgcps.org/offices/talented-and-gifted/tag-program-models",
  "screening":[
   "Universal screening in grade 1 uses the Otis-Lennon School Ability Test, from mid October.",
   "Universal screening in grade 4 uses the CogAT, from mid November.",
   "New students in grades 2, 3, and 5 are tested too.",
   "Students at the 81st percentile or higher on the screening are reviewed.",
   "Parents can nominate a child in writing to the TAG coordinator or professional school counselor from August 26 to January 15.",
   "Teachers and staff can nominate students in grades 6 and 7 from August 26 to December 1.",
   "Students are screened with existing test data when it is still valid, and test data stays valid for 2 years.",
   "Identification uses test scores, achievement, a teacher checklist, and report card grades.",
   "Parents are told before the lottery deadline in March.",
   "A child identified this year starts TAG services next school year.",
   "The school system's Administrative Procedure 6142.2 (March 2023) says a student with three or more Ds or Es gets a nine week plan, and a student who does not take part for two school years loses the TAG identification and must be screened again. The state's GT FAQ says an identification cannot be revoked. Before you opt out, ask the TAG Office which one applies."
  ],
  "appeal":{"to":"the TAG coordinator","next":"Then the TAG Office supervisor, and then the Office of Appeals."},
  "transfer":"Students identified elsewhere have their data reviewed by the TAG Office for comparability with PGCPS criteria.",
  "fulltime":"TAG Centers serve TAG-identified students in grades 2 to 8. Seats are filled by lottery.",
  "contact":[
   ["District GT coordinator",{"name":"Janet Viana Clarke","role":"Talented and Gifted Instructional Specialist","phone":"301-808-3790","email":"Janet.clarke@pgcps.org"}],
   ["Also listed",{"name":"Shawanda Spivey","role":"Talented and Gifted Instructional Specialist","phone":"301-808-3790","email":"Shawanda.spivey@pgcps.org"}],
   ["Office address","TAG Office: 1601 McCormick Drive, Upper Marlboro, MD 20774"],
   ["TAG Center waitlist number",{"name":"Pupil Accounting office","phone":"301-952-6300"}],
   ["Specialty programs",{"name":"Lorrie Armfield","role":"Coordinating Supervisor for Specialty Programs","phone":"301-808-8256","email":"lorrie.armfield@pgcps.org"}],
   ["Dual enrollment",[{"name":"Dr. Olivia Pearson","role":"Supervisor","email":"olivia.pearson@pgcps.org"},{"name":"Dual Enrollment office","phone":"301-499-9222","email":"Dual.Enrollment@pgcps.org"}]],
   ["At your school","School TAG coordinator (first contact for screening questions)"],
   [
    "AP coordinators",
    [
     {"name":"Desann Manzano-Lee","email":"desann.manzanolee@pgcps.org"},
     {"name":"Edrika Hall","email":"edrika.hall@pgcps.org"},
     {"name":"Lorrie Armfield","email":"lorrie.armfield@pgcps.org"}
    ]
   ],
   [
    "IB coordinators",
    [{"name":"Edrika Hall","email":"edrika.hall@pgcps.org","role":"PYP, MYP, DP"},{"name":"Lorrie Armfield","email":"lorrie.armfield@pgcps.org","role":"PYP, MYP, DP"}]
   ]
  ],
  "grades":{
   "912":[
    ["yes", "Honors and AP courses", "The TAG procedure lists Advanced Placement courses among the advanced options for TAG identified high school students. Counselors share these course options with families."],
    ["yes", "International Baccalaureate", "Offered at several high schools for students entering grade 9 or 10, by application and essay. Students continuing from a TAG Center do not need to apply. Applications for 2027 to 2028 closed November 11, 2026."],
    ["yes", "Science and Technology program", "At Charles H. Flowers, Eleanor Roosevelt, and Oxon Hill high schools, for students entering grade 9 or 10. PGCPS 8th graders are considered automatically, and private school and homeschool students apply. Applications for 2027 to 2028 closed October 9, 2026."],
    ["yes", "Academy of Health Sciences at Prince George's Community College", "A high school program held at Prince George's Community College, for students entering grade 9, by application and essay. Applications for 2027 to 2028 closed November 11, 2026."],
    ["yes", "3D Scholars at Charles H. Flowers High School", "For incoming 9th graders, with 50 seats. Students start college courses at the beginning of grade 11 and earn credits toward an associate's degree while in high school. They then receive a scholarship to University of Maryland Global Campus to earn a bachelor's degree, which the program says can cost less than $10,000 in total. Courses of study are Business Administration, Criminal Justice, and Computer Networks and Cybersecurity. Applications are screened, and final selections are made by lottery. Applications for 2027 to 2028 have closed. Questions go to 3Dscholars@pgcps.org."],
    ["yes", "Dual enrollment", "College courses for students in grades 11 and 12, or the summer before grade 11, with at least a 2.6 unweighted GPA, mainly at Prince George's Community College. PGCPS pays tuition, fees, and textbooks. Apply through your high school counselor."]
   ],
   "35":[
    ["yes","TAG in Regular Classrooms (TRC)","Differentiated instruction in the regular classroom."],
    ["yes","TAG Pull-Out Program","At least two hours a week."],
    ["yes","TAG Centers","Accokeek Academy, Capitol Heights, Glenarden Woods, Heather Hills, Longfields, Mattaponi, and Valley View."],
    ["ask","Subject or grade acceleration","A parent, a teacher, or the student can ask. A parent's written permission comes before any testing. You can appeal an acceleration decision in writing to the Associate Superintendent within 15 calendar days."]
   ],
   "68":[
    ["yes","Attendance area TAG services","At your assigned middle school."],
    ["yes","TAG Centers","Accokeek Academy, Benjamin Tasker, Greenbelt, Kenmoor, and Walker Mill middle schools."],
    ["ask","Subject or grade acceleration","A parent, a teacher, or the student can ask. A parent's written permission comes before any testing. You can appeal an acceleration decision in writing to the Associate Superintendent within 15 calendar days."]
   ],
   "k2":[
    ["ask","TAG Centers begin in grade 2","Lottery placement for TAG-identified students."],
    ["ask","Subject or grade acceleration","A parent, a teacher, or the student can ask. A parent's written permission comes before any testing. You can appeal an acceleration decision in writing to the Associate Superintendent within 15 calendar days."]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://gis.pgcps.org/schoolfinder/findschool2.asp","kind":"addr"}
 },
 "queenannes":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/queen-annes-county",
   "first":"2026-08-24",
   "last":"2027-06-09",
   "supt":{"name":"Dr. Matthew Kibler","role":"Superintendent","phone":"410-758-2403"},
   "addr":"115 Vincit Street, Centreville, MD 21617",
   "checked":"December 2026"
  },
  "scr":{"g":[3,5],"t":"Grades 3 and 5"},
  "name":"Queen Anne's County Public Schools",
  "short":"Queen Anne's",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Darren Guido","role":"Supervisor of Instruction","email":"darren.guido@qacps.org"}
  },
  "level":"detailed",
  "appeal":{"to":"the school, using the appeal form in the GT Handbook","include":"new information"},
  "srcDocs":"GT Handbook (January 2023), the 2026 to 2027 Program of Study, and Chesapeake College's dual enrollment page",
  "essa":"https://www.qacps.org/wp-content/uploads/2022/02/ESSA-Consolidated-Strategic-Plan.pdf",
  "essaYear":"2022",
  "essaPage":247,
  "dates":[
   {"label":"CogAT screening (grades 3 and 5)","start":"2026-10-12T00:00:00","startText":"October 12, 2026","end":"2026-11-13T23:59:00","endText":"November 13, 2026"},
   {"label":"Grade acceleration requests for grades 2 to 8, due by April 2027 (ask the school for the exact day)","noEnd":true,"end":"2027-04-30T23:59:00","endText":"April 2027"}
  ],
  "url":"https://www.qacps.org/general-resources/",
  "screening":[
   "A portfolio approach: teacher, parent, self, and peer nominations, Primary Talent Development checklists, product ratings, and test scores.",
   "The 2026 to 2027 testing calendar lists the CogAT for grades 3 and 5.",
   "Scores at the 97th percentile or a CogAT of 130 or above mark a student as Gifted.",
   "Other nominated students join a talent pool for services.",
   "Parents receive a letter and can decline services.",
   "Parents or principals can appeal with Form A-3 if there is new information, testing was affected by circumstances, or other testing or documents show advanced ability.",
   "Accelerated and early admitted students get an Individualized Learning Plan (GT Handbook, January 2023)."
  ],
  "fulltime":"No full-time GT program. Grade acceleration in grades 2 to 8 goes through a team review with a six-week trial; requests are due by April.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"Dr. Angie Holocker","role":"Supervisor of Mathematics and Gifted & Talented Education","phone":"410-758-2403 ext. 124","email":"Angela.Holocker@qacps.org"}
   ],
   ["Office address","115 Vincit Street, Centreville, MD 21617"],
   ["AP coordinators",[{"name":"Becky Berberich","email":"rebecca.berberich@qacps.org"},{"name":"Angie Holocker","email":"Angela.Holocker@qacps.org"}]]
  ],
  "grades":{
   "35":[
    ["yes","Cluster grouping","Five or six gifted students placed together in one classroom."],
    ["yes","Enrichment groups","Pull-out groups led by specialists."],
    ["yes","Differentiation and independent study",""],
    ["yes","After-school enrichment clubs","Voluntary; no transportation provided."],
    [
     "ask",
     "Grade acceleration",
     "Team review and a six-week trial. Request by April. The handbook asks for a score two standard deviations above the mean, second semester level work in reading and math, no serious adjustment problems, and both parent and child agreement."
    ]
   ],
   "68":[
    ["yes","Cluster grouping, enrichment groups, and independent study",""],
    ["yes","After-school enrichment clubs",""],
    ["ask","Grade acceleration","Available through grade 8."]
   ],
   "912":[["yes","Honors and Advanced Placement","AP courses earn a weighted grade for an A, B, or C. AP exams cost about $100 each, and help may be available for families who qualify."],["yes","Dual enrollment","With Chesapeake College or Washington College, for students 16 or older (or with a waiver), with a GPA of 2.5 or higher for Chesapeake College. Chesapeake College says the high schools pay tuition for juniors and seniors. Grades go on the high school transcript, and college credits count toward graduation."],["yes","High school internships",""]],
   "k2":[
    ["yes","Primary Talent Development","Challenging lessons for all students; portfolios follow students through grade 2 and feed identification."],
    [
     "ask",
     "Parent, teacher, or self nomination",
     "Use the nomination forms in the GT Handbook (A-1 for parents and teachers, A-2 for self nomination). Peers can nominate too."
    ]
   ]
  },
  "contactSource":"msde-coordinators"
 },
 "stmarys":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/st-marys-county",
   "first":"2026-08-26",
   "last":"2027-06-16",
   "supt":{"name":"Dr. J. Scott Smith","role":"Superintendent","phone":"301-475-5511 ext. 32178"},
   "addr":"23160 Moakley Street, Suite 109, Leonardtown, MD 20650",
   "checked":"December 2026"
  },
  "scr":{"g":[3],"t":"Grade 3, plus new students in grades 4 and 5"},
  "name":"St. Mary's County Public Schools",
  "short":"St. Mary's",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Wendy Tarr","role":"Supervisor of World Languages and ESOL","email":"wmtarr@smcps.org"}
  },
  "level":"detailed",
  "appeal":{
   "to":"the principal",
   "include":"new information such as additional assessments, outside evaluations, or mitigating factors",
   "next":"You can ask for a data review meeting first. The district allows one appeal per school year."
  },
  "essa":"https://resources.finalsite.net/images/v1769642431/smcpsorg/eymzqucsezg1hm5mnrft/SMCPSFY26LocalConsolidatedESSAApplicationSigned.pdf",
  "essaYear":"2025 to 2026",
  "essaPage":312,
  "dates":[
   {"label":"Grade 3 screening","start":"2026-10-01T00:00:00","startText":"October 2026","end":"2026-12-31T23:59:00","endText":"December 2026"},
   {"label":"Grade 3 GT identification letters, sent home in January 2027 to students who are identified","news":true,"end":"2027-01-31T23:59:00","endText":"January 2027","noEnd":true,"more":{"t":"If no letter comes, ask the school for your child's results in writing."}},
   {"label":"Screening for new students in grades 4 and 5","start":"2026-09-01T00:00:00","startText":"September 2026","end":"2026-10-31T23:59:00","endText":"October 2026"}
  ],
  "url":"https://www.smcps.org/o/stmcps/page/gifted-talented",
  "screening":[
   "All grade 3 students are screened with the Naglieri Nonverbal Ability Test.",
   "New students in grades 4 and 5 are screened with the Naglieri Nonverbal Ability Test.",
   "In grade 3 the NNAT is given from October to December and letters go out in January.",
   "In middle school, parents, teachers, or students can request screening once every three years, using the InView test, Gates MacGinitie Reading, and MCAP."
  ],
  "fulltime":"No full-time elementary GT program. High school academies are the most intensive option listed.",
  "contact":[
   ["District GT coordinator",{"name":"Jessica Cotugno","role":"Supervisor of Instruction","phone":"301-475-5511 ext. 32115","email":"jwcotugno@smcps.org"}],
   ["Also listed",{"name":"Colleen Gill","role":"Supervisor of Instructional Programs and Gifted Programs","phone":"301-475-5511 ext. 32190","email":"cmgill@smcps.org"}],
   ["Office address","23160 Moakley Street, Leonardtown, MD 20650"],
   ["AP coordinators",[{"name":"Colleen Gill","email":"cmgill@smcps.org"}]]
  ],
  "grades":{
   "35":[
    ["yes","GT math and reading services","Flexible grouping, small groups, or pull-out."],
    ["yes","Highly Able Programs",""]
   ],
   "68":[
    ["yes","Accelerated English Language Arts","A 90-minute block."],
    ["yes","Accelerated mathematics","Leads to Algebra I in grade 8."],
    ["yes","STEM Academy","It starts in grade 6 at Spring Ridge Middle and continues at Great Mills High. Applications for the STEM and Visual and Performing Arts academies for 2027 to 2028 open in April 2027. Questions go to AcademyPrograms@smcps.org."]
   ],
   "912":[
    ["yes","Pre-AP, honors, and AP",""],
    ["yes","Academies","Global and International Studies, National Academy of Finance, Visual and Performing Arts, and STEM."],
    ["yes","STEM and arts academy applications","Applications for the STEM and Visual and Performing Arts academies for 2027 to 2028 open in April 2027. Arts auditions are in the first two weeks of May at Chopticon High. Students entering grades 10 to 12 can't join either academy. Questions go to AcademyPrograms@smcps.org."],
    ["yes","Dual enrollment","Juniors and seniors with a 2.75 unweighted GPA can take College of Southern Maryland classes. The district pays for up to four a year, two each semester, for students who meet the college and career readiness standard or get free or reduced price meals. Forms are due July 1."]
   ],
   "k2":[
    ["ask","Early kindergarten entrance","For children who turn 5 after September 1 and by November 1. The last window was May 4 to July 18, 2026, so ask for this year's dates."]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://www.smcps.org/offices/capital-planning/find-a-school-by-your-address","kind":"list"}
 },
 "somerset":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/somerset-county",
   "first":"2026-08-31",
   "last":"2027-06-16",
    "cal":"https://www.somerset.k12.md.us/article/2807150",
   "supt":{"name":"W. David Bromwell","role":"Superintendent","phone":"410-651-1616"},
   "addr":"7982A Tawes Campus Dr., Westover, MD 21871",
   "checked":"December 2026"
  },
  "scr":{"g":[2,3,4,5],"t":"Grades 2 to 5"},
  "name":"Somerset County Public Schools",
  "short":"Somerset",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Lily Welch","role":"Supervisor of ELA, ESOL, and World Languages","email":"lwelch@somerset.k12.md.us"}
  },
  "level":"detailed",
  "appeal":{"to":"the Coordinator of GT Programs","how":"by letter","next":"The county committee meets within 10 days."},
  "srcDocs":"GT Handbook (January 2023) and the Secondary Education page",
  "essa":"https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/3497/Scps/b5b7ccf3-fc7b-470e-b7ac-eadf88b65c4b/NOVEMBER_submission_Somerset.pdf?disposition=inline",
  "essaYear":"2021",
  "essaPage":145,
  "url":"https://www.somerset.k12.md.us/page/gifted-and-talented",
  "screening":[
   "A screening tool is completed for every student at the end of grades 2 through 5.",
   "School GT teams use multiple criteria, including teacher, parent, and community nominations, behavior checklists, work samples, and test data; no single criterion can include or exclude a student.",
   "Each school has a GT committee, chaired by the principal or a designee, that gathers the results.",
   "A county committee then reviews them for consistency and sends the parent letter.",
   "If the appeal is granted, your child is admitted on a trial basis with a six week evaluation.",
   "A denial can be appealed to the Board of Education, whose decision is final (GT Handbook, January 2023)."
  ],
  "fulltime":"No full-time GT program is listed. Grade acceleration for grades 2 to 7 uses a written request, testing, and a six-week review.",
  "contact":[
   [
    "District GT coordinator",
    {
     "name":"Jill Holland",
     "role":"Supervisor of Secondary Social Studies, Secondary Science, Secondary GT, Dual Enrollment, and Service Learning",
     "phone":"410-651-1616",
     "email":"jholland@somerset.k12.md.us"
    }
   ],
   [
    "Also listed",
    {"name":"Logan Webster","role":"Supervisor of Elementary Social Studies, Science, and GT","phone":"410-651-1616","email":"jlwebster@somerset.k12.md.us"}
   ],
   ["Office address","7982-A Tawes Campus Drive, Westover, MD 21871"],
   ["AP coordinators",[{"name":"Tina Greenwood","email":"tgreenwood@somerset.k12.md.us"},{"name":"Jill Holland","email":"jholland@somerset.k12.md.us"}]]
  ],
  "grades":{
   "35":[
    ["yes","Cluster grouping","Five or six gifted students placed together in one classroom."],
    ["yes","Enrichment groups","During or after school, led by an enrichment teacher."],
    ["yes","Differentiation and independent study",""],
    ["yes","Summer centers","MSDE and Wor-Wic Community College programs; families pay fees and transportation."],
    [
     "ask",
     "Subject or grade acceleration",
     "Submit a Request for Acceleration form to the principal or GT coordinator. For grade acceleration, the handbook asks for a cognitive score at least one standard deviation above the mean and reading and math scores at the 90th percentile on grade level tests, or the 50th percentile on tests above grade level."
    ]
   ],
   "68":[["yes","Cluster grouping, enrichment groups, and independent study",""],["ask","Subject or grade acceleration","Grade acceleration is available through grade 7."]],
   "912":[["yes","Honors and Advanced Placement",""],["yes","Dual enrollment","The district links to Wor-Wic Community College's dual enrollment application. Ask your school counselor about eligibility and cost."],["yes","High school internships",""]],
   "k2":[
    ["ask","Parent or community nomination","Return the handbook's nomination form to your child's homeroom teacher. Teachers and community members can nominate too."],
    ["ask","Early admission to kindergarten or grade 1","Follows Policy 600-18."]
   ]
  },
  "contactSource":"msde-coordinators"
 },
 "talbot":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/talbot-county",
   "first":"2026-08-24",
   "last":"2027-06-14",
   "supt":{"name":"Dr. Sharon M. Pepukayi","role":"Superintendent","phone":"410-822-0330"},
   "addr":"12 Magnolia Street, Easton, MD 21601",
   "checked":"December 2026"
  },
  "scr":{"g":[0,2,3,5],"t":"Kindergarten, grade 2 or 3, and grade 5"},
  "name":"Talbot County Public Schools",
  "short":"Talbot",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Dr. Christine Davis","role":"Curriculum Supervisor for ESOL, Title III, and World Languages","email":"cdavis@talbotschools.org"}
  },
  "level":"detailed",
  "appeal":{
   "grades":[1,2,3,4,5,6,7],
   "recurring":["06-15","10-15","01-15","03-15"],
   "to":"the Supervisor of GT, Daisy Bradwell (parents or principals can appeal for grades 1 to 7)",
   "how":"with the Appeal Request form, by mail to P.O. Box 1029, Easton, MD 21601 or by email",
   "form":"On the last page of the district's Appeals Process document, linked below.",
   "url":"https://docs.google.com/document/d/1owolvDqMn6zahQ5zqXl3n16zJd0JLp7m8-tFG-jGVBc/edit",
   "include":"work samples, writing, drawings, or math applications, but not report cards, awards, or workbook pages"
  },
  "dates":[
   {
    "label":"Grade 5 CogAT screener (month listed in the TCPS testing calendar; exact days are not published)",
    "start":"2027-01-01T00:00:00",
    "startText":"January 2027",
    "end":"2027-01-31T23:59:00",
    "endText":"January 2027"
   },
   {
    "label":"Kindergarten NNAT-3 and grade 2 CogAT (months listed in the TCPS testing calendar; exact days are not published)",
    "start":"2027-05-01T00:00:00",
    "startText":"May 2027",
    "end":"2027-06-30T23:59:00",
    "endText":"June 2027"
   }
  ],
  "transfer":["Students identified as GT in another school district are transferred into services, and an appeal is not necessary.", "New students in grades 1 to 8 are screened when they enter."],
  "schools":[
   {"name":"St. Michaels Elementary","note":"GT contact: Kimberly Beers (Teacher, Gifted & Talented), kbeers@talbotschools.org. From the school staff page, checked December 2026.","url":"https://www.talbotschools.org/o/sme/staff","urlLabel":"School staff page"},
   {"name":"Easton Elementary","note":"GT contact: Christina King (Teacher, Gifted & Talented), cking@talbotschools.org. From the school staff page, checked December 2026.","url":"https://www.talbotschools.org/o/ees/staff?page_no=4","urlLabel":"School staff page"},
   {"name":"Easton Middle","note":"GT contact: Kelly Hager (Teacher, Gifted & Talented), khager@talbotschools.org. From the school staff page, checked December 2026.","url":"https://www.talbotschools.org/o/ems/staff?page_no=3","urlLabel":"School staff page"}
  ],
  "url":"https://www.talbotschools.org/o/tcps/page/gifted-and-talented",
  "screening":[
   "All kindergartners take the NNAT-3 (by the end of May on the testing calendar, May and June in the appeal document), and all students take the CogAT in grade 2 or 3 (district documents differ on the grade).",
   "Grade 5 students take a CogAT screener before middle school.",
   "Grade 9 students take the PSAT.",
   "Superior scores qualify automatically, and students with superior scores in their own racial or ethnic subgroup (top tenth percentile on the CogAT) are also invited, to reflect COMAR's equity intent.",
   "An alternate pathway uses superior scores in two of behavior, aptitude, and MCAP.",
   "In grade 5, students at the 90th percentile on a screener take the full CogAT.",
   "In middle school, the top 5 percent on district norms on two of three MCAP tests qualify.",
   "In high school, the top 5 percent on the grade 9 PSAT qualify.",
   "Appeals are not accepted before screening is finished, and evidence of a learning disability must be verified by a physician or psychologist.",
   "English learners may take the NNAT-3 instead of the CogAT at the ELL teacher's discretion, and students with a valid score are not retested.",
   "The testing calendar puts the grade 5 CogAT screener in January (the appeal document says February to March).",
   "New students in grades 1 to 8 are screened by the end of October, by the end of January, and by the beginning of June (the appeal document says September)."
  ],
  "fulltime":"No full-time GT program is listed. Elementary services are pull-out, and grades 6 and 7 have a dedicated GT course.",
  "contact":[
   [
    "District GT coordinator",
    {
     "name":"Daisy Bradwell",
     "role":"Curriculum Supervisor, Mathematics K-8 and Gifted & Talented",
     "phone":"410-822-0330 ext. 451",
     "email":"daisy.bradwell@talbotschools.org"
    }
   ],
   ["Office address","12 Magnolia Street, Easton, MD 21601"],
   [
    "AP coordinators",
    [
     {"name":"Jackie Valcik","email":"jvalcik@talbotschools.org"},
     {"name":"Lee Neild","email":"lneild@talbotschools.org"},
     {"name":"Daisy Bradwell","email":"daisy.bradwell@talbotschools.org"}
    ]
   ]
  ],
  "grades":{
   "35":[
    ["yes","GT pull-out (Gifted and Talented Intervention)","William and Mary interdisciplinary units in grades 3 to 5."]
   ],
   "68":[
    ["yes","GT course (grades 6 and 7)","Advanced math, applied science, research, and engineering, with problem-based units."],
    ["yes","Project Lead the Way","Recommended for NNAT-identified students; open to all in grades 6 to 8."],
    ["yes","Accelerated math in grade 7","Leads to pre-algebra and algebra."],
    ["yes","Algebra I and Spanish I in grade 8","For high school credit."]
   ],
   "912":[
    ["yes","19 Advanced Placement courses","Grades 10 to 12."],
    ["yes","Dual enrollment","GT students in grades 9 and 10 can take one or two college courses a year with a 2.5 GPA and the district's GT dual enrollment application. Juniors and seniors can take one to four a semester with a 2.5 GPA or college and career readiness. Classes are free, with Chesapeake College."],
    ["yes","Career and technical education and apprenticeships",""]
   ],
   "k2":[
    ["yes","Primary Talent Development","Lessons for all PreK to grade 2 students, taught by the GT teacher."],
    ["yes","Pull-out for NNAT-identified students","Grades 1 and 2, building spatial reasoning. Units: Budding Botanist (grade 1) and Weather Reporter (grade 2)."]
   ]
  },
  "contactSource":"msde-coordinators"
 },
 "washington":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/washington-county",
   "first":"2026-08-25",
   "last":"2027-06-08",
   "supt":{"name":"Dr. Gary W. Willow","role":"Superintendent","phone":"301-766-2815"},
   "addr":"10435 Downsville Pike, Hagerstown, MD 21740",
   "checked":"December 2026"
  },
  "scr":{"g":[1],"t":"From grade 1"},
  "name":"Washington County Public Schools",
  "homeschool":"Homeschooled elementary students who live in the county may be able to take the CogAT. Contact the Office of Advanced Programs first, then email academic records and test results to advancedprograms@wcps.k12.md.us.",
  "homeschoolUrl":"https://www.wcpsmd.com/departments/advanced-programs/elementary-school-advanced-programs",
  "short":"Washington",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "url":"https://www.wcpsmd.com/curriculum/multilingual-learners-ml",
   "contact":{"name":"Paula Moore","role":"Multilingual Learner and World Language Supervisor","email":"moorepau@wcps.k12.md.us"}
  },
  "level":"detailed",
  "fullTimeStatus":"yes",
  "ftd":{
   "who":"Elementary students in the Elementary Magnet Program, and high school students at Barbara Ingram School for the Arts",
   "where":"Boonsboro, Emma K. Doub, Fountaindale, and Williamsport elementary schools. Barbara Ingram School for the Arts is a magnet high school.",
   "how":"Eligible students are invited to apply in grade 1. Selection uses ability scores, performance data, a task with an interview, and a Gifted Behavior Survey from teachers. Report card grades are not considered. Elementary and middle magnets have several placement rounds.",
   "transport":"WCPS does not provide transportation to a magnet school outside the student's home attendance area."
  },
  "schools":[
   {"name":"Boonsboro Elementary","note":"Elementary Magnet Program site"},
   {"name":"Emma K. Doub Elementary","note":"Elementary Magnet Program site"},
   {"name":"Fountaindale Elementary","note":"Elementary Magnet Program site"},
   {"name":"Williamsport Elementary","note":"Elementary Magnet Program site"},
   {"name":"Barbara Ingram School for the Arts","note":"Magnet high school"},
   {"name":"Western Heights Middle","note":"Performing and creative arts magnet"}
  ],
  "essa":"https://www.wcpsmd.com/fs/resource-manager/view/38be3404-2af8-4b05-80a4-42e65bf8f60b",
  "essaYear":"2025 to 2026",
  "essaPage":162,
  "dates":[
   {"label":"Elementary Magnet Program applications for 2027 to 2028, by invitation, due in January 2027 (ask for the exact day)","noEnd":true,
    "more":{"t":"Invitations were mailed in December. If you did not get one and think your child should have, contact the Office of Advanced Programs right away."},
    "end":"2027-01-31T23:59:00","endText":"January 2027"},
   {"label":"Elementary Magnet Program tasks and interviews for 2027 to 2028","start":"2027-01-01T00:00:00","startText":"January 2027","end":"2027-02-28T23:59:00","endText":"February 2027"},
   {"label":"Elementary Magnet Program placement letters for 2027 to 2028","start":"2027-02-01T00:00:00","startText":"February 2027","end":"2027-04-30T23:59:00","endText":"April 2027"},
   {"label":"Barbara Ingram School for the Arts acceptance, due in late February 2027 (ask for the exact day)","due":true,"end":"2027-02-28T23:59:00","endText":"February 2027","noEnd":true,"more":{"t":"This is for families who applied by December 5, 2026. Notices arrive in mid February."}}
  ],
  "url":"https://www.wcpsmd.com/departments/advanced-programs",
  "srcDocs":"the Advanced Programs web pages",
  "screening":[
   "All students are screened for GATE services starting in grade 1, and ability scores are required for identification.",
   "Other measures are performance data, a Gifted Behavior Survey completed by GATE and classroom teachers, and a task with an interview.",
   "Report card grades are not considered.",
   "Families are told by U.S. Mail.",
   "First round placement letters for the Elementary Magnet Program usually arrive in mid February.",
   "Every grade 5 student is reviewed automatically for middle school Merit courses.",
   "Testing windows are for grades 1, 4, and 5.",
   "The pages we reviewed do not describe acceleration rules."
  ],
  "fulltime":"The Elementary Magnet Program (grades 2 to 5) runs at four elementary schools, five middle schools have magnet programs, and Barbara Ingram School for the Arts is a magnet high school. Magnets are highly competitive and placement is not guaranteed. The district does not provide transportation to a magnet outside your home attendance area.",
  "contact":[
   ["District GT coordinator",{"name":"Drista Bowser","role":"Supervisor of PreK-12 Advanced Programs","phone":"301-766-2992","email":"bowsedri@wcps.k12.md.us"}],
   ["Office address","10435 Downsville Pike, Hagerstown, MD 21740"],
   ["Office email","advancedprograms@wcps.k12.md.us"],
   [
    "Magnet coordinators",
    [
     {"name":"Sandy Lord","role":"Boonsboro Elementary","email":"LordSan@wcps.k12.md.us"},
     {"name":"Erica Kozlowski","role":"Fountaindale Elementary","email":"KozloEri@wcps.k12.md.us"},
     {"name":"Stephanie Twigg","role":"Williamsport Elementary","email":"twiggste@wcps.k12.md.us"},
     {"name":"Tara Peck","role":"Boonsboro Middle","email":"PeckTar@wcps.k12.md.us"},
     {"name":"Katie Harris","role":"E. Russell Hicks Middle","email":"harrikat@wcps.k12.md.us"},
     {"name":"Kristine Hill","role":"Northern Middle","email":"hillkri@wcps.k12.md.us"},
     {"name":"Sandra Miller","role":"Northern Middle","email":"MillSand@wcps.k12.md.us"},
     {"name":"Heather Barr","role":"Springfield Middle","email":"BarrHea@wcps.k12.md.us"},
     {"name":"William Von Alt","role":"Springfield Middle","email":"VonAlWil@wcps.k12.md.us"},
     {"name":"Hannah Jack","role":"Western Heights Avenue A","email":"JackHan@wcps.k12.md.us"},
     {"name":"Amy Hilliard","role":"Western Heights Avenue B","email":"HilliAmy@wcps.k12.md.us"}
    ]
   ],
   ["High school program contacts",[{"name":"Chris Downs","role":"IB, North Hagerstown High","phone":"301-766-8238","email":"downschr@wcps.k12.md.us"},{"name":"Megan Marshall","role":"Academic Leadership Academy, South Hagerstown High","email":"MarshMeg@wcps.k12.md.us"},{"name":"Amy Kelly","role":"AP Capstone, Clear Spring High","phone":"301-766-8082","email":"KellyAmy@wcps.k12.md.us"}]],
   ["Administrative assistant",{"name":"Kimberly Swope","phone":"301-766-8797","email":"swopekim@wcps.k12.md.us"}],
   ["Teacher specialist",{"name":"Jennifer Clinger","role":"Advanced Programs teacher specialist","phone":"301-766-8721","email":"clingjen@wcps.k12.md.us"}],
   ["AP coordinators",[{"name":"Drista Bowser","email":"bowsedri@wcps.k12.md.us"}]],
   ["IB coordinators",[{"name":"Drista Bowser","email":"bowsedri@wcps.k12.md.us","role":"DP"}]]
  ],
  "grades":{
   "35":[
    ["yes","GATE Services","Available at every elementary school for students with strong ability scores."],
    [
     "yes",
     "Elementary Magnet Program",
     "Accelerated and enriched classes for identified students in grades 2 to 5 at Boonsboro, Emma K. Doub, Fountaindale, and Williamsport elementary schools. Themes: Boonsboro Global Citizenship, Doub Integrated Arts and Technology, Fountaindale Arts and Academic Excellence, and Williamsport STEM. Applying to more than one school means a separate task and interview at each. A request for a sibling to attend the same school is due May 15, and approval is not guaranteed."
    ]
   ],
   "68":[
    [
     "yes",
     "Merit courses",
     "At every middle school. Every grade 5 student is reviewed automatically, and the middle school makes the final placement. No application is needed."
    ],
    [
     "yes",
     "Middle school magnet programs",
     "Boonsboro, E. Russell Hicks, Northern, Springfield, and Western Heights Middle. Students take at least two magnet classes, taught about 1 to 2 years above grade level. Themes: Boonsboro Global Citizenship, E. Russell Hicks Humanities, Northern IB Middle Years Programme, Springfield STEM, and Western Heights arts. Applications for 2027 to 2028 closed in October 2026, after invitations in mid September. Placements run from December 2026 through January 2027. Placement letters go out December 3 and 21, 2026, and in early January 2027."
    ],
    ["yes","Western Heights Avenue B","Creative and performing arts magnet. Any grade 5 student can apply, GATE or not, with an audition or portfolio review."]
   ],
   "912":[
    ["yes","High school magnet applications","One application covers IB, the Academic Leadership Academy, AP Capstone, and Barbara Ingram. The deadline for 2027 to 2028 was December 5, 2026, and letters go out in mid February 2027."],
    ["yes","Honors, AP, AP Capstone, and IB","It also offers the AP International Diploma and the Maryland AP Option. Grades are weighted: an A is 4.0 in regular courses, 4.72 in accelerated courses, and 5.0 in AP, IB, and 200 level dual credit courses (Program of Studies, Class of 2030). AP Capstone is at Clear Spring and South Hagerstown High, and IB is at North Hagerstown High."],
    ["yes","Barbara Ingram School for the Arts","An arts audition school with no academic criteria. Apply by December 5, 2026, with auditions and interviews in January and February. Notices arrive mid February and the acceptance deadline is late February (2027 to 2028 dates)."],
    ["yes","Academic Leadership Academy",""],
    ["yes","AVID and Upward Bound","AVID is a four year college readiness program. Upward Bound partners with Hagerstown Community College."],
    ["yes","Early College Program with Hagerstown Community College","There are three options: concurrent enrollment (college credit only), dual enrollment (high school and college credit), and HCC Early College (a diploma and an associate degree). Ask your school counselor."]
   ],
   "k2":[
    ["yes","Early Talent Development","Offered to every PreK to grade 2 student. No identification needed."],
    [
     "ask",
     "Elementary Magnet invitation in grade 1",
     "Eligible students are invited by mail in December, with information nights and the application deadline in January. Tasks and interviews follow in January and February, and first round letters arrive in mid February. Dates listed are for the 2027 to 2028 school year. Later rounds: about early March (Round 2), mid March (Round 3), and early April (Round 4 if needed), with non placement notices about mid April."
    ]
   ]
  },
  "contactSource":"msde-coordinators",
  "locator":{"url":"https://maps.washco-md.net/schoollocator/","kind":"addr"},
  "transfer":"Families of new or homeschooled students contact the Office of Advanced Programs and send academic records and test results to advancedprograms@wcps.k12.md.us.",
  "appeal":{"to":"the Office of Advanced Programs","how":"by email to advancedprograms@wcps.k12.md.us","next":"The decision uses the data available at that time."}
 },
 "wicomico":{
  "checked":"November 2026",
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/wicomico-county",
   "first":"2026-09-01",
   "last":"2027-06-11",
   "supt":{"name":"Dr. Micah Stauffer","role":"Superintendent","phone":"410-677-4400"},
   "addr":"2424 Northgate Drive, Suite 100, Salisbury, MD 21801",
   "checked":"December 2026"
  },
  "scr":{"g":[2],"t":"Grade 2"},
  "name":"Wicomico County Public Schools",
  "short":"Wicomico",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Ellen Harlan","role":"Supervisor of ESOL and Title III","email":"eharlan@mywcps.org"}
  },
  "level":"partial",
  "fullTimeStatus":"yes",
  "ftd":{
   "who":"High achieving students in grades 3 to 5 from any WCPS elementary school",
   "where":"North Salisbury Elementary School",
   "how":"Eligibility uses the CogAT and other criteria. Ask for the current criteria and dates.",
   "transport":"County transportation is provided. The school day runs 8:15 a.m. to 2:15 p.m."
  },
  "schools":[
   {"name":"North Salisbury Elementary","note":"Magnet Program, grades 3 to 5"},
   {"name":"Salisbury Middle","note":"NexGen STEM Signature Program"},
   {"name":"Bennett Middle","note":"Broadcasting Media Studies Signature Program"},
   {"name":"Wicomico Middle","note":"Young Business Leaders Signature Program"}
  ],
  "dates":[
   {"label":"Academic acceleration requests","end":"2027-04-15T23:59:00","endText":"April 15, 2027"}
  ],
  "appeal":{
   "days":10,
   "unit":"days",
   "from":"the acceleration decision",
   "to":"the Supervisor of Gifted and Talented programs, for acceleration decisions",
   "how":"in writing, with evidence such as certificates, awards, and commendation letters",
   "only":"acceleration",
   "next":"A five member appeals team decides within 30 days, and parents are told within 10 business days after that. The decision is final for the school year, and the student can be nominated again at the next countywide screening. No appeal process for Magnet or T.A.D. placement is published."
  },
  "transfer":"This school system's pages do not say whether an identification from elsewhere carries over. Ask which records to bring. For acceleration, a family that moved after April 15 can send a letter to request it, and only WCPS tests count (Acceleration Procedures).",
  "srcDocs":"the Advanced Learning Guide and the Acceleration Procedures",
  "nonpublic":"Private school students in grades 2 to 4 can register for CogAT testing each spring. The last posted test date was April 8, 2025, so ask for the 2027 date.",
  "url":"https://www.wicomicoschools.org/o/wcps/page/accelerated-learning",
  "screening":[
   "Universal screening in grade 2 uses the CogAT, i-Ready (reading), and MAP (math), and no cutoff percentiles are published.",
   "For grades 3 to 8, the Thinking and Doing (T.A.D.) program uses GPA and CogAT results.",
   "i-Ready, MAP, and GPA are reviewed at the end of grades 3 and 4. A student with straight As for four terms is tested with the CogAT the next fall.",
   "Parents and administrators can ask for the CogAT at the start of a school year.",
   "Middle school Signature Programs review i-Ready, MAP, and GPA in grade 5 and may use a lottery if interest is higher than the seats.",
   "CogAT, i-Ready, and MAP results feed Magnet and T.A.D. eligibility.",
   "Private school students in grades 2 to 4 can register for CogAT testing each spring.",
   "Only WCPS tests count for acceleration; outside or private evaluations are not considered (Advanced Learning Guide and Acceleration Procedures)."
  ],
  "fulltime":"The Magnet Program for high-achieving students serves grades 3 to 5 at North Salisbury Elementary School and is open to students from every WCPS elementary school. Transportation is provided; the school day runs 8:15 a.m. to 2:15 p.m.",
  "contact":[
   [
    "District GT coordinator",
    {"name":"Dave Hudson","role":"Supervisor of GT and Elementary Science/Social Studies","phone":"410-677-5262","email":"davhudson@mywcps.org"}
   ],
   ["Office address","2424 Northgate Dr. P.O. Box 1538, Salisbury, MD 21802-1538"],
   ["AP coordinators",[{"name":"David Hudson","email":"davhudson@mywcps.org"}]]
  ],
  "grades":{
   "35":[
    ["yes","Magnet Program (grades 3 to 5)","At North Salisbury Elementary. Project-based learning across all subjects, with county transportation."],
    ["yes","Thinking and Doing (T.A.D.)","Differentiated program for academically gifted students in grades 3 to 8."],
    ["ask","Magnet eligibility","Ask what CogAT and other criteria are used and when."],
    [
     "ask",
     "Academic acceleration (single subject or whole grade)",
     "Request to the school principal by April 15 on the Request for Academic Acceleration form. A conference comes within 10 business days and testing within 45 business days. The student must keep a 3.0 GPA, and the first six weeks are monitored."
    ]
   ],
   "68":[
    ["yes","Thinking and Doing (T.A.D.)","Continues through grade 8."],
    ["yes","Middle school Signature Programs","NexGen STEM (Salisbury MS), Broadcasting Media Studies (Bennett MS), and Young Business Leaders (Wicomico MS)."],
    [
     "ask",
     "Signature Program admission",
     "i-Ready, MAP, and GPA are reviewed in grade 5, and a lottery may be used if interest is high. Families of eligible grade 5 students get a letter from the Board of Education. Young Business Leaders filled its 50 seats by lottery in 2025 (invitations mailed April 17, 2025), and Bennett's program requires specific MCAP and MAP scores in math and reading. Ask about 2027 application dates."
    ],
    ["ask","Academic acceleration","Request to the principal by April 15 on the Request for Academic Acceleration form."]
   ],
   "912":[
    ["yes","Honors and AP","Offered in grades 9 to 12."],
    ["yes","Dual enrollment","Meet with the school counselor. Students need a 2.75 unweighted GPA, at least 16 credits, and the district's certification form. Classes are at Wor-Wic Community College or Salisbury University."],
    ["ask","Academic acceleration","Request to the principal by April 15 on the Request for Academic Acceleration form."]
   ],
   "k2":[
    ["yes","Primary Talent Development (PTD)","For all students in PreK to grade 2."],
    [
     "ask",
     "Academic acceleration",
     "Parents, staff, or the student can request single subject or whole grade acceleration from the principal by April 15. Ask for the Request for Academic Acceleration form."
    ]
   ]
  },
  "contactSource":"msde-coordinators"
 },
 "worcester":{
  "msde":{
   "page":"https://msde.maryland.gov/school-systems/worcester-county",
   "first":"2026-08-31",
   "last":"2027-06-11",
   "supt":{"name":"Dr. Annette Wallace","role":"Superintendent","phone":"410-632-5021"},
   "addr":"6270 Worcester Highway, Newark, MD 21841",
   "checked":"December 2026"
  },
  "scr":{"g":[3],"t":"Grade 3 (spring)"},
  "name":"Worcester County Public Schools",
  "short":"Worcester",
  "el3e":{
   "note":"The Maryland State Department of Education lists this person as the district's English learner contact for 2026 to 2027. Ask the GT contact and the English learner staff to work together on your child's services. Details checked November 2026.",
   "contact":{"name":"Angela Paris","role":"Coordinator of Instruction","email":"arparis@worcesterk12.org"}
  },
  "level":"partial",
  "srcDocs":"the 2025 to 2026 ESSA plan",
  "essa":"https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/3615/Wcps/3ecf84e7-71fc-4da8-8429-f5fa98d8acbe/FY26---ESSA-Consolidated-Plan.pdf?disposition=inline",
  "essaYear":"2025 to 2026",
  "essaPage":274,
  "url":"https://www.worcesterk12.org/page/gifted-talented",
  "screening":[
   "The district formally identifies students in the spring of grade 3.",
   "In PreK through grade 3 it uses the Primary Talent Development and Kingore Gifted Potential programs to look for gifted characteristics.",
   "The district describes its GT program as differentiated curriculum, enrichment, and student centered discovery learning for advanced problem solvers and creative thinkers.",
   "All grade 3 students take the CogAT, and each spring teachers review four measures: the Primary Talent Development portfolio, i-Ready, benchmark, or MCAP results, CogAT scores, and teacher surveys.",
   "Students can be recommended to start GT services in grade 4.",
   "In grades 4 to 9, parents can ask for a reassessment, and the student can take or retake the CogAT.",
   "All grade 7 students are reviewed again, using MCAP reading and math scores.",
   "In high school, students chosen for All-State or All-Shore choir or band, or who earn a 5 on an AP Art and Design portfolio, are identified as gifted in the arts.",
   "No cutoff scores or transfer steps are listed."
  ],
  "fulltime":"No full time or selective GT program is listed on the district page.",
  "contact":[
   ["District GT coordinator",{"name":"Diane Shorts","role":"GT Coordinator","email":"dmshorts@worcesterk12.org"}],
   ["Office address","6270 Worcester Highway, Newark, MD 21841"],
   ["Main office","410-632-5000"],
   ["Fax","410-632-0364"],
   ["AP coordinators",[{"name":"Matthew Record","email":"MXRecord@worcesterk12.org"},{"name":"Diane Shorts","email":"DMShorts@worcesterk12.org"}]]
  ],
  "schools":[
   {
    "name":"Snow Hill Middle",
    "level":"Grades 4 to 8",
    "note":"GT teacher and media specialist: Beau Williams, named in a district news article about his 2023 to 2024 state GT teacher award. No email is published. Ask the school office whether this is still current.",
    "url":"https://www.worcesterk12.org/article/1405273",
    "urlLabel":"District news article"
   }
  ],
  "grades":{
   "35":[
    ["yes","GT pull-out groups in grades 4 and 5","William and Mary units and research projects, such as robotics and podcasting."],
    ["yes","Differentiated GT instruction","Modified content, process, product, and environment, with enrichment and discovery learning."]
   ],
   "68":[
    ["yes","GT pull-out groups","William and Mary units and research projects, such as robotics and podcasting."],
    ["yes","Accelerated math through Algebra I and Geometry",""],
    ["yes","Summer STATT Camp for grade 8","Skilled trades, agriculture, technology, and tourism at Worcester Technical High School, with enrichment and internships."]
   ],
   "912":[
    ["yes","Advanced Placement, dual enrollment, and Project Lead the Way","Dual enrollment is with local colleges and universities."],
    ["yes","Acceleration in the visual arts",""],
    ["ask","GT identification in the arts","In high school, students chosen for All-State or All-Shore choir or band, or who earn a 5 on an AP Art and Design portfolio, are identified as gifted in the arts."]
   ],
   "k2":[
    [
     "yes",
     "Primary Talent Development and Kingore Gifted Potential",
     "Used from PreK through grade 3 to build gifted characteristics and to help with later identification."
    ]
   ]
  },
  "contactSource":"msde-coordinators"
 }
};
/* FIT: which grades and which families an entry above is for. The page uses it to leave out what a child has passed or can't use.
   grades      "3-5" or "2,6" (0 is PreK and kindergarten, k only kindergarten as in "k-8", p only PreK); "*" is every grade
   items       "band|title": g = the grades that can still use or apply for it, who = "id" (only for students already identified by the
               school system), "seek" (about getting identified), "not" (a service for students who are not identified),
               at = the grades the "who" holds for, when it isn't all of them
   dates       the start of the label: the same, and k:"private" for private school students
   screening   one entry for each screening sentence, in order; an "i" at the end keeps the sentence for a child already identified, a "p" is
               for private school students
   said        the grades where the sentences themselves say how screening works, so no list of grades is shown above them
   scr         the grades that are screened, when "scr" in the record leaves some out
   route       the grades with a published way to be considered after the regular screening has passed
   transfer    one entry for each part of a transfer text written as a list
   ft          the grades the center, magnet, or full time text is for
   contacts    label: the grades that contact is for
   After changing an entry above, check it here too: the page warns in the console when a title, label, or count no longer matches.
   items   also take "say": {g, t, from}: in those grades the entry reads t in place of its details, because the details tell how to get in
           at a grade the child has passed. "from" is the grade where the published process starts, and adds a line on asking about later grades.
   how     the same, for "How to apply" under the GT center or magnet program (no t: only the line on asking)
   mag     the grades that see that block, when they are fewer than the grades of ft
   out     the last grades the notes for private school and homeschool children are for: {"home":"0-5","private":"0-4"}
   Every t needs a translation in lang/, like any other sentence. */
const FIT={
 "allegany":{"way":[{"g":"3-5","i":[2]}],"lines":{"Elementary enrichment is a weekly pull-out program.":"0-5"},"screening":["0-2","1-2","3-5","6-8","0-8","*","*"],"kind":"whhhrpo","scr":"0-2","said":"3-8"},
 "annearundel":{"way":[{"g":"3-8","i":[8]}],"lines":{"No full-time elementary GT program is listed.":"0-5","The application is emailed to families on January 4 and closes on January 31, 2027.":{"until":"2027-01-31T23:59:59","then":"Applications for this school year closed January 31, 2027."}},"items":{"k2|Grade acceleration":{"g":"0"},"35|Grade acceleration":{"say":{"g":"5","t":"Grade 5 students can seek full acceleration or content acceleration in reading or math."}},"68|Grade acceleration":{"g":"6-7"},"35|Intermediate ALPs":{"who":"id"},"35|Conditional placement":{"who":"not"},"68|Conditional placement in Advanced ELA":{"who":"not"},"68|Associate Pathway for 7th grade GT students (new)":{"g":"7","who":"id"},"68|Early College Access Program (ECAP)":{"g":"8","who":"id"},"912|Early College Access Program (ECAP)":{"g":"8-10","who":"id"},"912|Early College Access Program (ECAP) in grades 11 and 12":{"g":"10-12"}},"dates":{"Associate Pathway application":{"g":"7","who":"id"},"Information sessions for the Associate Pathway":{"g":"7","who":"id"}},"screening":["2","5","7","3-7i","2-7","2-7","2","0-2","3-8"],"kind":"wwwwrrrwa","route":"8","contacts":{"Acceleration requests, K to 2":"0-2","Acceleration requests, grades 3 to 8":"3-8"}},
 "baltcity":{"way":[{"g":"0-12","i":[4]}],"ctr":["No full-time GT classroom."],"lines":{"Advanced Academics middle schools and the Ingenuity Project are selective programs through the school choice process, starting in grade 6; formal GAL identification is not required.":"0-8"},"items":{"k2|Individualized Learning Plan (ILP)":{"who":"id"},"912|Ingenuity Project at Baltimore Polytechnic Institute":{"g":"8-9"},"35|Individualized Learning Plan (ILP)":{"who":"id"},"68|Individualized Learning Plan (ILP)":{"who":"id"},"912|Individualized Learning Plan (ILP)":{"who":"id"}},"dates":{"Ingenuity Project applications":{"g":"5,6,8,9"}},"screening":["k","1-12","*","*","*","*I"],"kind":"wwhhak","said":"1-12","route":"1-12","transfer":["1-12","*"],"quote":{"This school system's pages do not say whether an identification from elsewhere carries over.":""}},
 "baltcounty":{"way":[{"g":"3-12","t":"Send the Parent Request for Advanced Academics Review. The form is on the district's Request for Review/Appeals page."}],"ctrIn":"Magnet programs","ctr":["No full-time GT classroom is listed."],"lines":{"High school programs include assessments.":"8-12","High school students can also self select advanced courses.":"8-12"},"quote":{"There are no published cutoffs.":"","From another BCPS school, the receiving school follows the sending school's Review and Referral Team recommendation.":""},"items":{"k2|Early kindergarten entrance":{"g":"p"},"35|Advanced ELA":{"who":"id"},"912|Magnet programs":{"g":"8-11"},"k2|Math or grade acceleration":{"g":"k-2"}},"dates":{"Magnet applications":{"g":"0-11"},"Academic acceleration requests":{"g":"0-11"}},"screening":["2,5","3-4","3i","6-8","*","2-5","3-4","2,5","*","*","6-12","3-12"],"kind":"wwkwhhhrrhaa","said":"6-12","route":"3-12"},
 "calvert":{"quote":{"Ask which tests are used now.":""},"items":{"k2|Early admission":{"g":"0"}},"screening":["2,7","2,7","*i","0-3"],"kind":"whko","ft":"0-8","dates":{"STEM DAZE trip":{"g":"6-8"}}},
 "caroline":{"way":[{"g":"0-5","i":[2]}],"lines":{"Every elementary school uses pull-out enrichment and classroom differentiation.":"0-5"},"quote":{"The district lists these measures: cognitive assessments, classroom performance and work samples, district and state assessment data, teacher observation checklists, creativity and problem solving indicators, and parent and student input.":"Measures include cognitive assessments, classroom performance and work samples, district and state assessment data, teacher observation checklists, creativity and problem solving indicators, and parent and student input."},"screening":["2","2-5","0-5","2-5","*","k-8i"],"kind":"wharox","route":"3-5"},
 "carroll":{"way":[{"g":"3-8","i":[9]},{"g":"9-12","i":[5]}],"items":{"68|Gifted and Talented Program at Carroll Community College":{"g":"7-8"},"912|Gifted and Talented Program at Carroll Community College":{"g":"9-10"}},"screening":["2,6","2,6","2,6","3-5,7-8","6","9-12","*","*","3-5,7-8","*","*","0-8","2-5","6-8","*I"],"kind":"whhhhwpphpmmrrk","route":"3-12"},
 "cecil":{"way":[{"g":"3-12","i":[3]}],"lines":{"Open to students who meet Maryland's College and Career Readiness standard by the end of grade 10.":{"g":"0-10","then":"Open to students who met Maryland's College and Career Readiness standard by the end of grade 10."}},"items":{"k2|Early admission to kindergarten":{"g":"p"},"35|GT coach services":{"who":"id"},"912|Early College Academy at Elkton and Perryville High Schools":{"g":"8"}},"screening":["0-3","*","*","*","*","*I","k-8i"],"kind":"whhwrkx","said":"0-12","route":"3-12","contacts":{"At your school":"0-5","GT coaches by school":"0-5"}},
 "charles":{"way":[{"g":"0-8","i":[4,5]}],"quote":{"A school screening committee reviews CogAT, i-Ready, MCAP, WIDA ACCESS growth, grades, teacher and parent inventories, and work samples as a body of evidence, with no published cutoff scores.":"A school screening committee reviews CogAT, i-Ready, MCAP, WIDA ACCESS growth, grades, teacher and parent inventories, and work samples as a body of evidence."},"dates":{"Referrals to be screened":{"g":"2-8","who":"seek"},"End of year acceleration requests":{"g":"0-11"}},"screening":["2-8","2","3-8","2-8","0-8","0-8","*","*i","*i","*","*"],"kind":"wwmhaamxxrp","items":{"k2|Early kindergarten entrance":{"g":"p"},"k2|Subject or grade acceleration":{"g":"k-2"}}},
 "dorchester":{"way":[{"g":"3-8","i":[6]}],"gone":{"Office address (until January 4, 2027)":"2027-01-04T00:00:00"},"screening":["3","4-8","*","*","*","*","*","*","*","*","5-6"],"kind":"wwhahraohmm","said":"4-8","transfer":["*","5-6"],"ft":"0-8","items":{"k2|Early kindergarten entrance":{"g":"p"}}},
 "frederick":{"lines":{"Under Regulation 416-01, children who turn 5 between September 2 and October 16 can be assessed for early kindergarten entrance, with applications due May 15.":{"g":"p"},"Every elementary school uses GT cluster grouping.":"0-5"},"items":{"k2|Early admission to PreK, kindergarten, or grade 1":{"g":"0"},"k2|Young Scholars":{"g":"0-1"},"35|Young Scholars":{"g":"0-1"},"68|Highly Able Learner (HAL) cluster groups":{"say":{"g":"6-8","t":"Groups of about 3 to 10 students in Honors English, higher level math, and select science and social studies classes at every middle school."}}},"dates":{"Early kindergarten entrance applications":{"g":"p"}},"out":{"home":"0-5"},"screening":["2-5","5","0-3","3-9","*i","*i"],"kind":"wwwwkh","transfer":["*","0-5","*"],"contacts":{"AP and dual enrollment":"8-12"}},
 "garrett":{"way":[{"g":"2-11","i":[2]}],"items":{"68|Honors courses":{"who":"id"}},"dates":{"GT nominations":{"g":"0-11","who":"seek"}},"screening":["2,6","*","*","*","*","2","6","*"],"kind":"whaarrrh","route":"3-11"},
 "harford":{"way":[{"g":"3-5","i":[3,4,5]}],"lines":{"No full-time elementary GT program is listed.":"0-5","High school magnet programs are the most intensive option listed.":"8-12"},"items":{"35|Math, reading, and problem-based learning services":{"who":"id"},"68|Advanced math and English Language Arts":{"who":"id"}},"dates":{"Window for grade and content acceleration":{"g":"0-11"}},"screening":["2,6","2-5","2-6","3-5","3-5","3-5","*","*","*i","*"],"kind":"whhaaarpkm"},
 "howard":{"way":[{"g":"6-8","t":"In middle school you can submit a course request in HCPSS Connect, which enrolls your child in the class you request."}],"screening":["3","4-12","4-5","5-8","5-8","*"],"kind":"wwhhhh","said":"4-12","route":"3-12","items":{"68|Algebra I in grade 6":{"g":"3-5"}},"lines":{"Final details for 2027 to 2028 come in spring 2027.":{"until":"2027-05-31T23:59:59"}}},
 "kent":{"quote":{"No parent referral process is published.":"","The local assessments page lists the CogAT for grade 2 each spring.":"The CogAT is given in grade 2 each spring."},"screening":["*","0-2","*","*i","2","*","*"],"kind":"owhrwao","said":"3-12","route":"3-12"},
 "montgomery":{"way":[{"g":"3-12","i":[12]}],"ctrIn":"Centers for Enriched Studies","lines":{"MCPS says the grade 3 details will be posted by January 2027.":{"g":"0-3","until":"2027-01-31T23:59:59","past":"MCPS said it would post the grade 3 details by January 2027, so check its page."},"Applications for 2027 to 2028 closed November 6, 2026.":"0-11","Results come the last week of January 2027, and acceptance and Level I appeals (criteria based programs) are due February 12, 2027.":{"until":"2027-02-12T23:59:59","then":"Acceptance and Level I appeals (criteria based programs) were due February 12, 2027."},"Students new to MCPS send documents by December 2, 2026.":{"until":"2026-12-02T23:59:59","then":"The deadline for students new to MCPS was December 2, 2026."},"Applications open December 7, 2026 and close January 15, 2027, and a lottery may be held.":{"until":"2027-01-15T23:59:59","then":"Applications for this school year closed January 15, 2027."},"Round 2, for grades 9 to 11, is open until February 12, 2027.":{"until":"2027-02-12T23:59:59","then":"Round 2, for grades 9 to 11, closed February 12, 2027."},"Math options include Pre-Algebra in grade 6 and accelerated math in grades 6 and 7, and both lead to Algebra 1 before high school.":"0-7","Last year, grade 3 families got a letter in early January and results in mid to late March, and could appeal until April 17, 2026.":{"until":"2027-06-30T23:59:59"},"It meets January 27, April 7, and June 2, 2027, from 4:30 to 6:00 PM.":{"until":"2027-06-02T23:59:59","then":"Ask for this year's meeting dates."}},"quote":{"MCPS says the grade 3 details will be posted by January 2027.":"The grade 3 details will be posted by January 2027.","MCPS said it would post the grade 3 details by January 2027, so check its page.":""},"twoe":"own","items":{"35|Accelerated and enriched instruction":{"who":"id"},"35|Centers for Enriched Studies (grades 4 and 5)":{"say":{"g":"4-5","t":"Nine regional and four local centers.","from":3}},"68|Magnet programs":{"say":{"g":"6-8","t":"Humanities and Communication (Eastern and Martin Luther King Jr. Middle) and Math, Science, Computer Science (Roberto Clemente and Takoma Park Middle).","from":5}},"912|Early College":{"g":"10"},"912|Magnet and choice programs":{"g":"8"},"912|Magnet and choice programs, round 2":{"g":"9-11"},"k2|Early kindergarten entrance":{"g":"p"},"35|Regional centers by high school cluster":{"g":"0-3"}},"out":{"home":"0-5","private":"0-5"},"how":{"g":"4-5","from":3},"screening":["2","4,7","*","0-2","*","*","2-7","2","4,7","2-7","2-7","2-7","*"],"kind":"wwhhhahhhhhra","scr":"2,4,7","route":"3-12","transfer":["*","4,7"],"ft":"0-5"},
 "princegeorges":{"ctrIn":"TAG Centers","lines":{"Applications for this school year closed December 11, 2026, and testing is on February 6, 2027.":{"until":"2027-02-06T23:59:59","then":"Applications for this school year closed December 11, 2026, and testing was on February 6, 2027."},"Prince George's County offers Talented and Gifted (TAG) services to twice exceptional students through TAG pull out, TAG instruction in the regular classroom, or an elementary TAG Center program.":"0-6","Elementary TAG Centers hold forums every two weeks with extra academic and social emotional support, including help not written into an IEP.":"0-6","Middle and high school students with IEPs can enroll in TAG courses and Academic Resource Honors courses.":"5-12","Elementary TAG Centers: Accokeek Academy, Capitol Heights, Glenarden Woods, Heather Hills, Longfields, Mattaponi, and Valley View.":"0-5","Middle school TAG Centers: Accokeek Academy, Benjamin Tasker, Greenbelt, Kenmoor, and Walker Mill.":"5-8","Apply during the application window under Dates to know.":"0-7","PGCPS 8th graders are considered automatically, and private school and homeschool students apply.":"0-8","The district's TAG questions page says to contact the TAG coordinator in elementary school or the counselor in middle school, who asks for a twice exceptional review.":{"g":"0-8","then":"The page does not describe how to request these services, so ask your child's school or the contact listed here."}},"items":{"k2|TAG Centers begin in grade 2":{"g":"1-2","who":"id"},"35|TAG in Regular Classrooms (TRC)":{"who":"id"},"35|TAG Pull-Out Program":{"who":"id"},"35|TAG Centers":{"who":"id"},"68|Attendance area TAG services":{"who":"id"},"68|TAG Centers":{"who":"id"},"912|International Baccalaureate":{"g":"8-9"},"912|Science and Technology program":{"g":"8-9"},"912|Academy of Health Sciences at Prince George's Community College":{"g":"8"},"912|3D Scholars at Charles H. Flowers High School":{"g":"8"},"k2|Subject or grade acceleration":{"g":"2"}},"out":{"home":"0-7","private":"0-7"},"dates":{"Parent nominations for TAG screening":{"g":"1-7","who":"seek","k":"public"},"Grade 6 and 7 teacher and staff nominations":{"g":"6-7","who":"seek","k":"public"},"TAG Center lottery applications":{"g":"1-7","who":"id"}},"screening":["1","4","2,3,5","1-7","1-7e","6-7e","1-7","1-7","1-7","1-7","*I"],"kind":"wwmhaahhrrk","route":"5-7","ft":"0-8","contacts":{"Dual enrollment":"8-12","TAG Center waitlist number":"0-7"}},
 "queenannes":{"way":[{"g":"2-8","t":"Use the nomination forms in the GT Handbook (A-1 for parents and teachers, A-2 for self nomination). Peers can nominate too."}],"screening":["*","3,5","*","*","*","*","*i"],"kind":"hwhrrpx","ft":"0-8"},
 "stmarys":{"way":[{"g":"6-8","i":[3]}],"lines":{"No full-time elementary GT program.":"0-5","High school academies are the most intensive option listed.":"8-12","Applications for the STEM and Visual and Performing Arts academies for 2027 to 2028 open in April 2027.":{"until":"2027-04-30T23:59:59"}},"dates":{"Grade 3 GT identification letters":{"g":"3","who":"seek","k":"public"}},"screening":["3","4-5","3","6-8"],"kind":"wmwa","said":"4-8","route":"6-8","items":{"k2|Early kindergarten entrance":{"g":"p"},"912|STEM and arts academy applications":{"g":"8"}}},
 "somerset":{"way":[{"g":"0-5","t":"Return the handbook's nomination form to your child's homeroom teacher. Teachers and community members can nominate too."}],"first":{"g":"0-5","k":"Also listed"},"lines":{"Grade acceleration is available through grade 7.":"0-7"},"items":{"k2|Early admission to kindergarten or grade 1":{"g":"0"}},"screening":["2-5","*","*","*","*","*"],"kind":"whhrpp","ft":"0-7"},
 "talbot":{"items":{"k2|Pull-out for NNAT-identified students":{"g":"1-2","who":"id"}},
  "ft":"0-7","screening":["k-3","5","9","*","*","5","6-8","9","*","2-5","5","1-8"],"kind":"wwwhhhhhphwm","said":"6-9","transfer":["*","1-8"]},
 "washington":{"ctr":["The Elementary Magnet Program","Magnets are highly"],"lines":{"Barbara Ingram School for the Arts is a magnet high school.":"8-12","Placements run from December 2026 through January 2027.":{"until":"2027-01-31T23:59:59"},"Placement letters go out December 3 and 21, 2026, and in early January 2027.":{"until":"2027-01-31T23:59:59"},"Apply by December 5, 2026, with auditions and interviews in January and February.":{"until":"2026-12-05T23:59:59","then":"The deadline was December 5, 2026, and auditions and interviews are in January and February."},"The deadline for 2027 to 2028 was December 5, 2026, and letters go out in mid February 2027.":{"until":"2027-02-28T23:59:59"}},"out":{"home":"0-5"},"ft":"0-11","mag":"0-5","how":{"g":"2-12","t":"Selection uses ability scores, performance data, a task with an interview, and a Gifted Behavior Survey from teachers. Report card grades are not considered. Elementary and middle magnets have several placement rounds."},"items":{"35|Elementary Magnet Program":{"who":"id"},"68|Merit courses":{"say":{"g":"6-8","t":"At every middle school."}},"68|Western Heights Avenue B":{"say":{"g":"6-8","t":"Creative and performing arts magnet.","from":5}},"912|Barbara Ingram School for the Arts":{"g":"8-11"},"912|High school magnet applications":{"g":"8"}},"dates":{"Elementary Magnet Program":{"g":"1-4","who":"id","at":"2-4"},"Barbara Ingram School for the Arts":{"g":"8-11"}},"screening":["0-5","*","*","*","1-4","5","1-5","*i"],"kind":"whhrrwwx","scr":"1,4,5","contacts":{"Magnet coordinators":"0-8","High school program contacts":"8-12"}},
 "wicomico":{"way":[{"g":"2-8","i":[3]}],"quote":{"This school system's pages do not say whether an identification from elsewhere carries over.":"","Ask which records to bring.":"","For acceleration, a family that moved after April 15 can send a letter to request it, and only WCPS tests count (Acceleration Procedures).":"","Universal screening in grade 2 uses the CogAT, i-Ready (reading), and MAP (math), and no cutoff percentiles are published.":"Universal screening in grade 2 uses the CogAT, i-Ready (reading), and MAP (math)."},"out":{"private":"0-4"},"items":{"68|Signature Program admission":{"g":"5"},"912|Academic acceleration":{"g":"9-11"}},"dates":{"Academic acceleration requests":{"g":"0-11"}},"screening":["2","3-8","3-4","2-8","5","2","2-4p","*i"],"kind":"whhahrax","route":"3-8","ft":"0-5","lines":{"The last posted test date was April 8, 2025, so ask for the 2027 date.":{"until":"2027-04-30T23:59:59"}}},
 "worcester":{"way":[{"g":"4-9","i":[5]}],"quote":{"The district formally identifies students in the spring of grade 3.":"Students are formally identified in the spring of grade 3.","In PreK through grade 3 it uses the Primary Talent Development and Kingore Gifted Potential programs to look for gifted characteristics.":"In PreK through grade 3, the Primary Talent Development and Kingore Gifted Potential programs look for gifted characteristics."},"screening":["3","0-3","*","3","3","4-9","7","9-12","*"],"kind":"whohrawho","said":"4-12","route":"4-12"}
};
const SCHOOLS={
 "allegany":{
  "inc":false,
  "l":[
   ["Allegany County Evening High School","H"],
   ["Allegany County Home & Hospital","O"],
   ["Allegany High","H","9-12","900 Seton Drive","Cumberland","21502"],
   ["Beall Elementary","E","PK-5","3 East College Avenue","Frostburg","21532"],
   ["Bel Air Elementary","E","PK-5","14401 Barton Boulevard","Cumberland","21502"],
   ["Braddock Middle","M","6-8","909 Holland Street","Cumberland","21502"],
   ["Cash Valley Elementary","E","PK-5","10601 Cash Valley Road","Cumberland","21502"],
   ["Center for Career & Technical Education","H","11-12","14211 Mcmullen Highway","Cresaptown","21502",1],
   ["Cresaptown Elementary","E","PK-5","13202 Sixth Avenue","Cresaptown","21502"],
   ["Eckhart Alternative School","X","6-12","17000 National Highway SW","Frostburg","21532",1],
   ["Flintstone Elementary","E","PK-5","22000 National Pike NE","Flintstone","21530"],
   ["Fort Hill High","H","9-12","500 Greenway Avenue","Cumberland","21502"],
   ["Frost Elementary","E","PK-5","260 Shaw Street","Frostburg","21532"],
   ["George's Creek Elementary","E","K-5","15600 Lower George's Creek Road","Lonaconing","21539"],
   ["John Humbird Elementary","E","PK-5","120 Mary Street","Cumberland","21502"],
   ["Mount Savage Middle","M","6-8","13201 New School Road NW","Mt. Savage","21545"],
   ["Mountain Ridge High School","H","9-12","100 Dr. Nancy S. Grasmick Lane","Frostburg","21532"],
   ["Mt. Savage Elementary","E","PK-5","13201 New School Road NW","Mt. Savage","21545"],
   ["Northeast Elementary","E","PK-5","11001 Forest Avenue","Cumberland","21502"],
   ["Parkside Elementary","E","PK-5","50 Parkside Boulevard","LaVale","21502"],
   ["South Penn Elementary","E","PK-5","500 East Second Street","Cumberland","21502"],
   ["Transition Program at Cumberland","H"],
   ["Washington Middle","M","6-8","200 North Massachusetts Avenue","Cumberland","21502"],
   ["West Side Elementary","E","PK-5","425 Paca Street","Cumberland","21502"],
   ["Westernport Elementary","E","K-5","172 Church Street","Westernport","21562"],
   ["Westmar Middle","M","6-8","16915 Lower George's Creek Road SW","Lonaconing","21539"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=01",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=01"
 },
 "annearundel":{
  "inc":false,
  "l":[
   ["AACPS Virtual Academy","O"],
   ["Annapolis Elementary","E","PK-5","180 Green Street","Annapolis","21401"],
   ["Annapolis High","H","9-12","2700 Riva Road","Annapolis","21401"],
   ["Annapolis Middle","M","6-8","1399 Forest Drive","Annapolis","21403"],
   ["Anne Arundel Evening High","H"],
   ["Arnold Elementary","E","K-5","95 Joyce Lane East","Arnold","21012"],
   ["Arundel High","H","9-12","1001 Annapolis Road","Gambrills","21054"],
   ["Arundel Middle","M","6-8","1179 Hammond Lane","Odenton","21113"],
   ["Belle Grove Elementary","E","PK-5","4502 Belle Grove Road","Baltimore","21225"],
   ["Belvedere Elementary","E","PK-5","360 Broadwater Road","Arnold","21012"],
   ["Benfield Elementary","E","PK-5","365 Lynwood Drive","Severna Park","21146"],
   ["Bodkin Elementary","E","K-5","8320 Ventnor Road","Pasadena","21122"],
   ["Broadneck Elementary","E","K-5","470 Shore Acres Road","Arnold","21012"],
   ["Broadneck High","H","9-12","1265 Green Holly Drive","Annapolis","21409"],
   ["Brock Bridge Elementary","E","PK-5","405 Brock Bridge Road","Laurel","20724"],
   ["Brooklyn Park Elementary","E","PK-5","200 14th Avenue","Baltimore","21225"],
   ["Brooklyn Park Middle","M","6-8","200 Hammonds Lane","Baltimore","21225"],
   ["Cape St. Claire Elementary","E","K-5","931 Blue Ridge Drive","Annapolis","21409"],
   ["Carrie Weedon Early Education Center","R","PK","911 Galesville Road","Galesville","20765"],
   ["Carver Early Education Center","R","PK","2671 Carver Road","Gambrills","21054"],
   ["Center of Applied Technology-North","H","9-12","800 Stevenson Road","Severn","21144",1],
   ["Center of Applied Technology-South","H","9-12","211 Central Avenue East","Edgewater","21037",1],
   ["Central Elementary","E","K-5","130 Stepney Lane","Edgewater","21037"],
   ["Central Middle","M","6-8","221 Central Avenue East","Edgewater","21037"],
   ["Central Special School","V","PK-12","140 Stepney Lane","Edgewater","21037",1],
   ["Chesapeake Bay Middle","M","6-8","4804 Mountain Road","Pasadena","21122"],
   ["Chesapeake High","H","9-12","4798 Mountain Road","Pasadena","21122"],
   ["Chesapeake Science Point","W","","7321 Parkway Drive South","Hanover","21076"],
   ["Corkran Middle School","M","6-8","7600 Quarterfield Road","Glen Burnie","21061"],
   ["Crofton Elementary","E","K-5","1405 Duke of Kent Drive","Crofton","21114"],
   ["Crofton High School","H","9-12","2291 Davidsonville Road","Gambrills","21054"],
   ["Crofton Meadows Elementary","E","K-5","2020 Tilghman Drive","Crofton","21114"],
   ["Crofton Middle","M","6-8","2301 Davidsonville Road","Gambrills","21054"],
   ["Crofton Woods Elementary","E","K-5","1750 Urby Drive","Crofton","21114"],
   ["Davidsonville Elementary","E","K-5","962 Central Avenue West","Davidsonville","21035"],
   ["Deale Elementary","E","K-5","759 Masons Beach Road","Deale","20751"],
   ["Eastport Elementary","E","PK-5","420 Fifth Street","Annapolis","21403"],
   ["Edgewater Elementary","E","K-5","121 Washington Road","Edgewater","21037"],
   ["Ferndale Early Education Center","R","PK-K","105 Packard Avenue","Glen Burnie","21061"],
   ["Folger Mckinsey Elementary","E","K-5","175 Arundel Beach Road","Severna Park","21146"],
   ["Fort Smallwood Elementary","E","PK-5","1720 Poplar Ridge Road","Pasadena","21122"],
   ["Four Seasons Elementary","E","PK-5","979 Waugh Chapel Road","Gambrills","21054"],
   ["Freetown Elementary","E","PK-5","7904 Freetown Road","Glen Burnie","21060"],
   ["George T. Cromwell Elementary","E","K-5","221 Olen Drive","Glen Burnie","21061"],
   ["Georgetown East Elementary","E","PK-5","111 Dogwood Road","Annapolis","21403"],
   ["Germantown Elementary","E","PK-5","200 Windell Avenue","Annapolis","21401"],
   ["Glen Burnie High","H","9-12","7550 Baltimore-Annapolis Boulevard","Glen Burnie","21060"],
   ["Glen Burnie Park Elementary","E","PK-5","500 Marlboro Road","Glen Burnie","21061"],
   ["Glendale Elementary","E","PK-5","105 Carroll Road","Glen Burnie","21060"],
   ["Hebron - Harman Elementary","E","PK-5","7660 Ridge Chapel Road","Hanover","21076"],
   ["High Point Elementary","E","PK-5","7789 Edgewood Avenue","Pasadena","21122"],
   ["Hillsmere Elementary","E","PK-5","3052 Arundel on the Bay Road","Annapolis","21403"],
   ["Hilltop Elementary","E","K-5","415 Melrose Avenue","Glen Burnie","21061"],
   ["Jacobsville Elementary","E","PK-5","3801 Mountain Road","Pasadena","21122"],
   ["Jessup Elementary","E","PK-5","2798 Champion Forest Avenue","Jessup","20794"],
   ["Jones Elementary","E","K-5","122 Hoyle Lane","Severna Park","21146"],
   ["Lake Shore Elementary","E","PK-5","4531 Mountain Road","Pasadena","21122"],
   ["Lindale Middle","M","6-8","415 Andover Road","Linthicum","21090"],
   ["Linthicum Elementary","E","K-5","101 School Lane","Linthicum","21090"],
   ["Lothian Elementary","E","PK-5","5175 Solomons Island Road","Lothian","20711"],
   ["MacArthur Middle","M","6-8","3500 Rockenbach Road","Fort Meade","20755"],
   ["Magothy River Middle","M","6-8","241 Peninsula Farm Road","Arnold","21012"],
   ["Manor View Elementary","E","1-5","2900 Macarthur Road","Fort Meade","20755"],
   ["Marley Elementary","E","PK-5","715 Cooper Road","Glen Burnie","21060"],
   ["Marley Glen School","H","","8065 New Cut Road","Severn","21144",1],
   ["Marley Middle","M","6-8","10 Davis Court","Glen Burnie","21060"],
   ["Mary Moss at Adams Academy","X","6-9","245 Clay Street","Annapolis","21401",1],
   ["Maryland City Elementary","E","PK-5","3359 Crumpton South","Laurel","20724"],
   ["Mayo Elementary","E","K-5","1260 Mayo Ridge Road","Edgewater","21037"],
   ["Meade Heights Elementary","E","PK-5","1925 Reece Road","Fort Meade","20755"],
   ["Meade High","H","9-12","1100 Clark Road","Fort Meade","20755"],
   ["Meade Middle","M","6-8","1103 26th Street","Fort Meade","20755"],
   ["Millersville Elementary","E","K-5","1601 Millersville Road","Millersville","21108"],
   ["Monarch Academy","K","K-8","6730 Baymeadow Drive","Glen Burnie","21060"],
   ["Monarch Academy Annapolis ES","E","PK-5","2000 Capital Drive","Annapolis","21401"],
   ["Monarch Global Academy PCS Laurel Campus","Q","K-8","430 Brock Bridge Road","Laurel","20724"],
   ["Nantucket Elementary","E","K-5","2350 Nantucket Drive","Crofton","21114"],
   ["New Village Academy","H","9-12","2280 Annapolis Mall Road","Annapolis","21401"],
   ["North County High","H","9-12","10 East 1st Avenue","Glen Burnie","21061"],
   ["North Glen Elementary","E","PK-5","615 West Furnace Branch Road","Glen Burnie","21061"],
   ["Northeast High","H","9-12","1121 Duvall Highway","Pasadena","21122"],
   ["Northeast Middle","M","6-8","7922 Outing Avenue","Pasadena","21122"],
   ["Oak Hill Elementary","E","K-5","34 Truckhouse Road","Severna Park","21146"],
   ["Oakwood Elementary","E","PK-5","330 Oak Manor Drive","Glen Burnie","21061"],
   ["Odenton Elementary","E","PK-5","1290 Odenton Road","Odenton","21113"],
   ["Old Mill High","H","9-12","600 Patriot Lane","Millersville","21108"],
   ["Old Mill Middle North","M","6-8","610 Patriot Lane","Millersville","21108"],
   ["Old Mill Middle South","M","6-8","430 Old Mill Road","Millersville","21108"],
   ["Overlook Elementary","E","PK-5","401 Hampton Road","Linthicum","21090"],
   ["Park Elementary","E","PK-5","201 East 11th Avenue","Baltimore","21225"],
   ["Pasadena Elementary","E","K-5","401 East Pasadena Road","Pasadena","21122"],
   ["Pershing Hill Elementary","E","1-5","7600 29th Division Road","Fort Meade","20755"],
   ["Phoenix Academy","X","K-12","1411 Cedar Park Drive","Annapolis","21401",1],
   ["Piney Orchard Elementary","E","K-5","2641 Strawberry Lake Way","Odenton","21113"],
   ["Point Pleasant Elementary","E","PK-5","1035 Dumbarton Road","Glen Burnie","21060"],
   ["Quarterfield Elementary","E","PK-5","7967 Quarterfield Road","Severn","21144"],
   ["Richard Henry Lee Elementary","E","K-5","400 A Street","Glen Burnie","21061"],
   ["Ridgeway Elementary","E","K-5","1440 Evergreen Road","Severn","21144"],
   ["Rippling Woods Elementary","E","PK-5","530 Nolfield Drive","Glen Burnie","21061"],
   ["Riviera Beach Elementary","E","PK-5","8515 Jenkins Road","Pasadena","21122"],
   ["Rolling Knolls Elementary","E","PK-5","1985 Valley Road","Annapolis","21401"],
   ["Ruth Parker Eason School","V","PK-12","648 Old Mill Road","Millersville","21108",1],
   ["Seven Oaks Elementary","E","PK-5","1905 Town Center Boulevard","Odenton","21113"],
   ["Severn Elementary","E","PK-5","838 Reece Road","Severn","21144"],
   ["Severn River Middle","M","6-8","241 Peninsula Farm Road","Arnold","21012"],
   ["Severn Run High School","H","9-12","8065 New Cut Road","Severn","21144"],
   ["Severna Park Elementary","E","K-5","6 Riggs Avenue","Severna Park","21146"],
   ["Severna Park High","H","9-12","60 Robinson Road","Severna Park","21146"],
   ["Severna Park Middle","M","6-8","450 Jumpers Hole Road","Severna Park","21146"],
   ["Shady Side Elementary","E","PK-5","4859 Atwell Road","Shady Side","20764"],
   ["Shipley's Choice Elementary","E","K-5","310 Governor Stone Parkway","Millersville","21108"],
   ["Solley Elementary","E","PK-5","7608 Solley Road","Glen Burnie","21060"],
   ["South River High","H","9-12","201 Central Avenue East","Edgewater","21037"],
   ["South Shore Elementary","E","K-5","1376 Fairfield Loop Road","Crownsville","21032"],
   ["Southern High","H","9-12","4400 Solomons Island Road","Harwood","20776"],
   ["Southern Middle","M","6-8","5235 Solomons Island Road","Lothian","20711"],
   ["Southgate Elementary","E","PK-5","290 Shetlands Lane","Glen Burnie","21061"],
   ["Studio 39","H","9-12","291 Locust Avenue","Annapolis","21401",1],
   ["Sunset Elementary","E","PK-5","8572 Fort Smallwood Road","Pasadena","21122"],
   ["Traceys Elementary","E","K-5","20 Deale Road","Tracys Landing","20779"],
   ["Two Rivers Elementary School","E","PK-5","2754 Conway Road","Odenton","21113"],
   ["Tyler Heights Elementary","E","PK-5","200 Janwall Street","Annapolis","21403"],
   ["Van Bokkelen Elementary","E","PK-5","1140 Reece Road","Severn","21144"],
   ["Walter S. Mills - Parole Elementary","E","PK-5","1 George and Marion Phelps Lane","Annapolis","21401"],
   ["Waugh Chapel Elementary","E","PK-5","840 Sunflower Drive","Odenton","21113"],
   ["West Annapolis Elementary","E","K-5","505 Melvin Avenue","Annapolis","21401"],
   ["West Meade Early Education Center","O","PK-K","7722 Ray Street","Fort Meade","20755"],
   ["Wiley H. Bates Middle","M","6-8","701 Chase Street","Annapolis","21401"],
   ["Windsor Farm Elementary","E","K-5","591 Broadneck Road","Annapolis","21409"],
   ["Woodside Elementary","E","PK-5","160 Funke Road","Glen Burnie","21061"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=02",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=02"
 },
 "baltcity":{
  "inc":false,
  "l":[
   ["Abbottston Elementary","E","PK-5","1300 Gorsuch Avenue","Baltimore","21218"],
   ["Academy for College and Career Exploration","X","6-12","1300 West 36th Street","Baltimore","21211"],
   ["Achievement Academy at Harbor City High","H","9-12","2201 Pinewood Avenue","Baltimore","21214",1],
   ["Arlington Elementary","E","PK-5","3705 West Rogers Avenue","Baltimore","21215"],
   ["Armistead Gardens Elementary/Middle","K","PK-8","5001 East Eager Street","Baltimore","21205"],
   ["Arundel Elementary","E","PK-2","2400 Round Road","Baltimore","21225"],
   ["Augusta Fells Savage Institute of Visual Arts","H","9-12","1500 Harlem Avenue","Baltimore","21217"],
   ["Baltimore City College High","H","9-12","3220 The Alameda","Baltimore","21218"],
   ["Baltimore Design School","X","6-12","1500 Barclay Street","Baltimore","21202"],
   ["Baltimore International Academy","Q","K-8","4410 Frankford Avenue","Baltimore","21206"],
   ["Baltimore International Academy West","Q","K-8","4300 Sidehill Road","Baltimore","21229"],
   ["Baltimore Leadership School for Young Women","X","6-12","128 West Franklin Street","Baltimore","21201"],
   ["Baltimore Montessori Public Charter School","K","PK-8","1600 Guilford Avenue","Baltimore","21202"],
   ["Baltimore Polytechnic Institute","H","9-12","1400 West Cold Spring Lane","Baltimore","21209"],
   ["Baltimore Revolutionary Academy for Virtual Education","X","6-12","2500 East Northern Parkway","Baltimore","21214",1],
   ["Baltimore School for the Arts","H","9-12","712 Cathedral Street","Baltimore","21201"],
   ["Barclay Elementary/Middle","K","PK-8","2900 Barclay Street","Baltimore","21218"],
   ["Bard High School Early College","H","9-12","2801 North Dukeland Street","Baltimore","21216"],
   ["Bay-Brook Elementary/Middle","K","PK-8","4301 10th Street","Baltimore","21225"],
   ["Beechfield Elementary/Middle","K","PK-8","301 South Beechfield Avenue","Baltimore","21229"],
   ["Belmont Elementary","E","PK-5","1406 North Ellamont Street","Baltimore","21216"],
   ["Benjamin Franklin High School at Masonville Cove","H","9-12","1201 Cambria Street","Baltimore","21225"],
   ["Billie Holiday Elementary","E","PK-2","2400 West Mosher Street","Baltimore","21216"],
   ["Booker T. Washington Middle","M","6-8","1301 McCulloh Street","Baltimore","21217"],
   ["Callaway Elementary","E","PK-5","3701 Fernhill Avenue","Baltimore","21215"],
   ["Calvin M. Rodwell Elementary/Middle","K","PK-8","3501 Hillsdale Road","Baltimore","21207"],
   ["Career Academy","","9-12","1510 West Lafayette Avenue","Baltimore","21217",1],
   ["Carver Vocational-Technical High","H","9-12","2201 Presstman Street","Baltimore","21216"],
   ["Cecil Elementary","E","PK-5","2000 Cecil Avenue","Baltimore","21218"],
   ["Charles Carroll Barrister Elementary","E","PK-5","1327 Washington Boulevard","Baltimore","21230"],
   ["City Neighbors Charter School","Q","K-8","4301 Raspe Avenue","Baltimore","21206"],
   ["City Neighbors Hamilton","Q","K-8","5609 Sefton Avenue","Baltimore","21214"],
   ["City Neighbors High","H","9-12","5609 Sefton Avenue","Baltimore","21214"],
   ["City Springs Elementary/Middle","K","PK-8","100 South Caroline Street","Baltimore","21231"],
   ["Claremont School","H","6-12","100 Kane Street","Baltimore","21224",1],
   ["Clay Hill Public Charter School","K","K-8","6400 East Pratt Street","Baltimore","21224"],
   ["Collington Square Elementary/Middle","K","PK-8","1409 North Collington Avenue","Baltimore","21213"],
   ["Commodore John Rodgers Elementary/Middle","K","PK-8","100 North Chester Street","Baltimore","21231"],
   ["ConneXions: A Community Based Arts School","X","6-12","2801 North Dukeland Street","Baltimore","21216"],
   ["Coppin Academy","H","9-12","2500 West North Avenue","Baltimore","21216"],
   ["Creative City Public Charter School","E","K-5","2810 Shirley Avenue","Baltimore","21215"],
   ["Cross Country Elementary/Middle","K","PK-8","6100 Cross Country Boulevard","Baltimore","21215"],
   ["Curtis Bay Elementary","E","PK-5","4301 West Bay Avenue","Baltimore","21225"],
   ["Dallas F. Nicholas, Sr. Elementary","E","PK-5","201 East 21st Street","Baltimore","21218"],
   ["Dickey Hill Elementary/Middle","K","PK-8","5025 Dickey Hill Road","Baltimore","21207"],
   ["Digital Harbor High School","H","9-12","1100 Covington Street","Baltimore","21230"],
   ["Dorothy I. Height Elementary","E","PK-5","2011 Linden Avenue","Baltimore","21217"],
   ["Dr. Bernard Harris, Sr. Elementary","E","PK-5","1400 North Caroline Street","Baltimore","21213"],
   ["Dr. Nathan A. Pitts-Ashburton Elementary/Middle","K","PK-8","3935 Hilton Road","Baltimore","21215"],
   ["Dream Academy","K","PK-8","605 Dryden Drive","Baltimore","21229"],
   ["Eager Street Academy","H","6-12","926 Greenmount Avenue","Baltimore","21202",1],
   ["Edmondson-Westside High","H","9-12","501 North Athol Avenue","Baltimore","21229"],
   ["Elmer A. Henderson: A Johns Hopkins Partnership School","K","PK-8","2100 Ashland Avenue","Baltimore","21205"],
   ["Empowerment Academy","K","PK-8","851 Braddish Avenue","Baltimore","21216"],
   ["Excel Academy at Francis M. Wood High","H","7-12","1001 West Saratoga Street","Baltimore","21223",1],
   ["Fallstaff Elementary/Middle","K","PK-8","3801 Fallstaff Road","Baltimore","21215"],
   ["Federal Hill Preparatory Academy","E","PK-5","1040 William Street","Baltimore","21230"],
   ["Forest Park High","H","9-12","3701 Eldorado Avenue","Baltimore","21207"],
   ["Fort Worthington Elementary/Middle","Q","K-8","2710 East Hoffman Street","Baltimore","21213"],
   ["Francis Scott Key Elementary/Middle","K","PK-8","1425 East Fort Avenue","Baltimore","21230"],
   ["Franklin Square Elementary/Middle","K","PK-8","1400 West Lexington Street","Baltimore","21223"],
   ["Frederick Douglass High","H","9-12","2301 Gwynns Falls Parkway","Baltimore","21217"],
   ["Frederick Elementary","E","PK-5","2501 Frederick Avenue","Baltimore","21223"],
   ["Furley Elementary","E","PK-5","4633 Furley Avenue","Baltimore","21206"],
   ["Furman Templeton Preparatory Academy","E","PK-5","1200 Pennsylvania Avenue","Baltimore","21217"],
   ["Gardenville Elementary","E","PK-5","5300 Belair Road","Baltimore","21206"],
   ["Garrett Heights Elementary/Middle","K","PK-8","2800 Ailsa Avenue","Baltimore","21214"],
   ["George Washington Elementary","E","PK-5","800 Scott Street","Baltimore","21230"],
   ["Glenmount Elementary/Middle","K","PK-8","6211 Walther Avenue","Baltimore","21206"],
   ["Govans Elementary","E","PK-5","5801 York Road","Baltimore","21212"],
   ["Graceland Park/O'Donnell Heights Elementary/Middle","K","PK-8","6300 O'Donnell Street","Baltimore","21224"],
   ["Green Street Academy","X","6-12","125 North Hilton Street","Baltimore","21229"],
   ["Gwynns Falls Elementary","E","PK-5","2700 Gwynns Falls Parkway","Baltimore","21216"],
   ["Hamilton Elementary/Middle","K","PK-8","6101 Old Harford Road","Baltimore","21214"],
   ["Hampden Elementary/Middle","K","PK-8","3608 Chestnut Avenue","Baltimore","21211"],
   ["Hampstead Hill Academy","K","PK-8","500 South Linwood Avenue","Baltimore","21224"],
   ["Harford Heights Elementary","E","PK-5","1919 North Broadway","Baltimore","21213"],
   ["Harlem Park Elementary/Middle","K","PK-8","1401 West Lafayette Avenue","Baltimore","21217"],
   ["Hazelwood Elementary/Middle","K","PK-8","4517 Hazelwood Avenue","Baltimore","21206"],
   ["Highlandtown Elementary/Middle #215","K","PK-8","3223 East Pratt Street","Baltimore","21224"],
   ["Highlandtown Elementary/Middle #237","K","PK-8","231 South Eaton Street","Baltimore","21224"],
   ["Hilton Elementary","E","PK-5","3301 Carlisle Avenue","Baltimore","21216"],
   ["Holabird Academy","K","PK-8","1500 Imla Street","Baltimore","21224"],
   ["Home and Hospital Program","","K-12","1500 Harlem Avenue","Baltimore","21217",1],
   ["James McHenry Elementary/Middle","K","PK-8","31 South Schroeder Street","Baltimore","21223"],
   ["John Ruhrah Elementary/Middle","K","PK-8","701 Rappolla Street","Baltimore","21224"],
   ["Johnston Square Elementary","E","PK-5","1101 Valley Street","Baltimore","21202"],
   ["Joseph C. Briscoe Academy","X","6-12","2301 Gwynns Falls Parkway","Baltimore","21217",1],
   ["Katherine Johnson Global Academy","S","3-8","1101 Braddish Avenue","Baltimore","21216"],
   ["KIPP Harmony Academy","E","PK-5","2000 Edgewood Street","Baltimore","21216"],
   ["KIPP Ujima Village Academy","M","6-8","2000 Edgewood Street","Baltimore","21216"],
   ["Lakeland Elementary/Middle","K","PK-8","2921 Stranden Road","Baltimore","21230"],
   ["Lakewood Elementary","E","PK","2625 Federal Street","Baltimore","21213"],
   ["Leith Walk Elementary/Middle","K","PK-8","1235 Sherwood Avenue","Baltimore","21239"],
   ["Liberty Elementary","E","PK-5","3901 Maine Avenue","Baltimore","21207"],
   ["Lillie May Carroll Jackson School","G","5-8","2200 Sinclair Lane","Baltimore","21213"],
   ["Lois T. Murray Elementary/Middle","K","PK-8","820 East 43rd Street","Baltimore","21212",1],
   ["Maree Garnett Farring Elementary/Middle","K","PK-8","300 Pontiac Avenue","Baltimore","21225"],
   ["Margaret Brent Elementary/Middle","K","PK-8","100 East 26th Street","Baltimore","21218"],
   ["Mary Ann Winterling Elementary at Bentalou","E","PK-5","220 North Bentalou Street","Baltimore","21223"],
   ["Mary E. Rodman Elementary","E","PK-5","3510 West Mulberry Street","Baltimore","21229"],
   ["Matthew A. Henson Elementary","E","PK-5","1600 North Payson Street","Baltimore","21217"],
   ["Medfield Heights Elementary","E","PK-5","4300 Buchanan Avenue","Baltimore","21211"],
   ["Mergenthaler Vocational-Technical High","H","9-12","3500 Hillen Road","Baltimore","21218"],
   ["Middle Alternative Program","","6-8","2801 North Dukeland Street","Baltimore","21216",1],
   ["Midtown Academy","K","K-8","1398 Mt Royal Avenue","Baltimore","21217"],
   ["Montebello Elementary/Middle","K","PK-8","2040 East 32nd Street","Baltimore","21218"],
   ["Moravia Park Elementary","E","PK-5","6201 Frankford Avenue","Baltimore","21206"],
   ["Morrell Park Elementary/Middle","K","PK-8","2601 Tolley Street","Baltimore","21230"],
   ["Mount Royal Elementary/Middle","K","PK-8","121 McMechen Street","Baltimore","21217"],
   ["National Academy Foundation","X","6-12","601 North Central Avenue","Baltimore","21202"],
   ["North Bend Elementary/Middle","K","PK-8","181 North Bend Road","Baltimore","21229"],
   ["Northwood Elementary","E","PK-5","5201 Loch Raven Boulevard","Baltimore","21239"],
   ["Park Heights Academy","E","PK-5","2835 Virginia Avenue","Baltimore","21215"],
   ["Patterson High","H","9-12","100 Kane Street","Baltimore","21224"],
   ["Patterson Park Public Charter School","K","PK-8","27 North Lakewood Avenue","Baltimore","21224"],
   ["Paul Laurence Dunbar High","H","9-12","1400 Orleans Street","Baltimore","21231"],
   ["Pimlico Elementary/Middle","K","PK-8","4849 Pimlico Road","Baltimore","21215"],
   ["Reginald F. Lewis High","H","9-12","2201 Pinewood Avenue","Baltimore","21214"],
   ["Renaissance Academy","H","9-12","1301 McCulloh Street","Baltimore","21217"],
   ["Robert W. Coleman Elementary","E","PK-5","2400 Windsor Avenue","Baltimore","21216"],
   ["Roland Park Elementary/Middle","K","PK-8","5207 Roland Avenue","Baltimore","21210"],
   ["Rosemont Elementary/Middle","K","PK-8","2777 Presstman Street","Baltimore","21216"],
   ["Sandtown-Winchester Achievement Academy","K","PK-8","701 Gold Street","Baltimore","21217"],
   ["Sharp-Leadenhall Elementary/Middle","T","K-8","1919 North Broadway","Baltimore","21213",1],
   ["Sinclair Lane Elementary","E","PK-5","3880 Sinclair Lane","Baltimore","21213"],
   ["Southwest Baltimore Community School","K","PK-8","1300 Herkimer Street","Baltimore","21223"],
   ["Stadium School","M","6-8","1400 Exeter Hall Avenue","Baltimore","21218"],
   ["Success Academy (East & West)","","9-12","2201 Pinewood Avenue","Baltimore","21214",1],
   ["Tench Tilghman Elementary/Middle","K","PK-8","600 North Patterson Park Avenue","Baltimore","21205"],
   ["The Belair-Edison School","K","PK-8","3536 Brehms Lane","Baltimore","21213"],
   ["The Crossroads School","M","6-8","802 South Caroline Street","Baltimore","21231"],
   ["The Green School of Baltimore","E","K-5","2851 Kentucky Avenue","Baltimore","21213"],
   ["The Historic Cherry Hill Elementary/Middle","S","3-8","801 Bridgeview Road","Baltimore","21225"],
   ["The Historic Samuel Coleridge-Taylor Elementary","E","PK-5","507 West Preston Street","Baltimore","21201"],
   ["The Mount Washington School","Q","PK-8","1801 Sulgrave Avenue","Baltimore","21209"],
   ["The Reach! Partnership School","H","9-12","2555 Harford Road","Baltimore","21218"],
   ["Thomas Johnson Elementary/Middle","K","PK-8","100 East Heath Street","Baltimore","21230"],
   ["Tunbridge Public Charter School","K","PK-8","5504 York Road","Baltimore","21212"],
   ["Vanguard Collegiate Middle","M","6-8","5001 Moravia Road","Baltimore","21206"],
   ["Violetville Elementary/Middle","K","PK-8","1207 Pine Heights Avenue","Baltimore","21229"],
   ["Vivien T. Thomas Medical Arts Academy","H","9-12","100 North Calhoun Street","Baltimore","21223"],
   ["Walter P. Carter Elementary/Middle","K","PK-8","820 East 43rd Street","Baltimore","21212"],
   ["Waverly Elementary/Middle","K","PK-8","3400 Ellerslie Avenue","Baltimore","21218"],
   ["Western High","H","9-12","4600 Falls Road","Baltimore","21209"],
   ["Westport Academy","K","PK-8","2401 Nevada Street","Baltimore","21230"],
   ["Wildwood Elementary/Middle","K","PK-8","621 Wildwood Parkway","Baltimore","21229"],
   ["William Paca Elementary","E","PK-5","200 North Lakewood Avenue","Baltimore","21224"],
   ["William S. Baer School","V","PK-12","2001 North Warwick Avenue","Baltimore","21216",1],
   ["Windsor Hills Elementary/Middle","K","PK-8","4001 Alto Road","Baltimore","21216"],
   ["Wolfe Street Academy","E","PK-5","245 South Wolfe Street","Baltimore","21231"],
   ["Woodhome Elementary/Middle","K","PK-8","7300 Moyer Avenue","Baltimore","21234"],
   ["Yorkwood Elementary","E","PK-5","5931 Yorkwood Road","Baltimore","21239"],
   ["Youth Opportunity","","9-12","1500 Harlem Avenue","Baltimore","21217",1]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=30",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=30"
 },
 "baltcounty":{
  "inc":false,
  "l":[
   ["Arbutus Elementary","E","PK-5","1300 Sulphur Spring Road","Baltimore","21227"],
   ["Arbutus Middle","M","6-8","5525 Shelbourne Road","Baltimore","21227"],
   ["BCDC Educational Center","H"],
   ["Baltimore County Home & Hospital","V"],
   ["Baltimore Highlands Elementary","E","PK-5","4200 Annapolis Road","Baltimore","21227"],
   ["Battle Grove Elementary","E","PK-5","7828 St Patricia Lane","Baltimore","21222"],
   ["Battle Monument School","V","PK-12","7801 East Collingham Drive","Baltimore","21222",1],
   ["Bear Creek Elementary","E","PK-5","1601 Melbourne Road","Baltimore","21222"],
   ["Bedford Elementary","E","PK-5","7320 Campfield Road","Baltimore","21208"],
   ["Berkshire Elementary","E","PK-5","7431 Poplar Avenue","Baltimore","21224"],
   ["Carney Elementary","E","PK-5","3131 East Joppa Road","Baltimore","21234"],
   ["Carroll Manor Elementary","E","K-5","4434 Carroll Manor Road","Baldwin","21013"],
   ["Catonsville Center for Alternative Studies","H","9-12","901 South Rolling Road","Baltimore","21228",1],
   ["Catonsville Elementary","E","PK-5","106 Bloomsbury Avenue","Catonsville","21228"],
   ["Catonsville High","H","9-12","421 Bloomsbury Avenue","Baltimore","21228"],
   ["Catonsville Middle","M","6-8","2301 Edmondson Avenue","Baltimore","21228"],
   ["Cedarmere Elementary","E","PK-5","17 Nicodemus Road","Reisterstown","21136"],
   ["Central EDLP at Loch Raven High School","H"],
   ["Chadwick Elementary","E","PK-5","1918 Winder Road","Baltimore","21244"],
   ["Chapel Hill Elementary","E","PK-5","5200 Joppa Road","Perry Hall","21128"],
   ["Charlesmont Elementary","E","PK-5","7800 West Collingham Drive","Baltimore","21222"],
   ["Chase Elementary","E","PK-5","11701 Eastern Avenue","Baltimore","21220"],
   ["Chatsworth School","E","PK-5","222 New Avenue","Reisterstown","21136"],
   ["Chesapeake High","H","9-12","1801 Turkey Point Road","Baltimore","21221"],
   ["Chesapeake Terrace Elementary","E","PK-5","2112 Lodge Farm Road","Baltimore","21219"],
   ["Church Lane Elementary","E","PK-5","3820 Fernside Road","Randallstown","21133"],
   ["Cockeysville Middle","M","6-8","10401 Greenside Drive","Cockeysville","21030"],
   ["Colgate Elementary","E","PK-5","401 51st Street","Baltimore","21224"],
   ["Cromwell Valley Elementary Regional Magnet","E","","825 Providence Road","Towson","21286"],
   ["Crossroads Center","M","","11640 Crossroads Circle","Baltimore","21220",1],
   ["Deep Creek Elementary","E","K-5","1101 East Homberg Avenue","Baltimore","21221"],
   ["Deep Creek Middle","M","6-8","1000 South Marlyn Avenue","Baltimore","21221"],
   ["Deer Park Elementary","E","PK-5","9809 Lyons Mill Road","Owings Mills","21117"],
   ["Deer Park Middle Magnet School","M","6-8","9830 Winands Road","Randallstown","21133"],
   ["Dogwood Elementary","E","PK-5","7215 Dogwood Road","Baltimore","21244"],
   ["Dulaney High","H","9-12","255 Padonia Road","Timonium","21093"],
   ["Dumbarton Middle","M","6-8","300 Dumbarton Road","Baltimore","21212"],
   ["Dundalk Elementary","E","PK-5","2717 South Playfield Street","Baltimore","21222"],
   ["Dundalk High","H","9-12","1901 Delvale Avenue","Baltimore","21222"],
   ["Dundalk Middle","M","6-8","7400 Dunmanway","Baltimore","21222"],
   ["Eastern Technical High School","H","9-12","1100 Mace Avenue","Baltimore","21221"],
   ["Edgemere Elementary","E","PK-5","7201 North Point Road","Baltimore","21219"],
   ["Edmondson Heights Elementary","E","PK-5","1600 Langford Road","Baltimore","21207"],
   ["Elmwood Elementary","E","PK-5","531 Dale Avenue","Baltimore","21206"],
   ["Essex Elementary","E","PK-5","100 Mace Avenue","Essex","21221"],
   ["Featherbed Lane Elementary","E","PK-5","6700 Richardson Road","Baltimore","21207"],
   ["Fifth District Elementary","E","K-5","3725 Mount Carmel Road","Upperco","21155"],
   ["Fort Garrison Elementary","E","PK-5","3310 Woodvalley Drive","Baltimore","21208"],
   ["Franklin Elementary","E","PK-5","33 Cockeysmill Road","Reisterstown","21136"],
   ["Franklin High","H","9-12","12000 Reisterstown Road","Reisterstown","21136"],
   ["Franklin Middle","M","6-8","10 Cockeysmill Road","Reisterstown","21136"],
   ["Fullerton Elementary","E","PK-5","4400 Fullerton Avenue","Baltimore","21236"],
   ["General John Stricker Middle","M","6-8","7855 Trappe Road","Baltimore","21222"],
   ["George Washington Carver Center for Arts and Technology","H","9-12","938 North York Road","Towson","21204"],
   ["Glenmar Elementary","E","PK-5","9700 Community Drive","Baltimore","21220"],
   ["Glyndon Elementary","E","PK-5","445 Glyndon Drive","Reisterstown","21136"],
   ["Grange Elementary","E","PK-5","2000 Church Road","Baltimore","21222"],
   ["Gunpowder Elementary","E","PK-5","9540 Holiday Manor Road","Baltimore","21236"],
   ["Halethorpe Elementary","E","PK-5","4300 Maple Avenue","Halethorpe","21227"],
   ["Halstead Academy","E","PK-5","1111 Halstead Road","Baltimore","21234"],
   ["Hampton Elementary","E","PK-5","1115 Charmuth Road","Lutherville","21093"],
   ["Harford Hills Elementary","E","PK-5","8902 Old Harford Road","Baltimore","21234"],
   ["Hawthorne Elementary","E","PK-5","125 Kingston Road","Baltimore","21220"],
   ["Hebbville Elementary","E","PK-5","3335 Washington Avenue","Baltimore","21244"],
   ["Hereford High","H","9-12","17301 York Road","Parkton","21120"],
   ["Hereford Middle","M","6-8","712 Corbett Road","Monkton","21111"],
   ["Hernwood Elementary","E","PK-5","9919 Marriottsville Road","Randallstown","21133"],
   ["Hillcrest Elementary","E","PK-5","1500 Frederick Road","Baltimore","21228"],
   ["Holabird Middle","F","4-8","1701 Delvale Avenue","Baltimore","21222"],
   ["Honeygo Elementary","E","PK-5","4816 East Joppa Road","Perry Hall","21128"],
   ["Jacksonville Elementary","E","PK-5","3400 Hillendale Heights Road","Phoenix","21131"],
   ["Johnnycake Elementary","E","PK-5","5910 Craigmont Road","Baltimore","21228"],
   ["Joppa View Elementary","E","PK-5","8727 Honeygo Boulevard","Perry Hall","21128"],
   ["Kenwood High","H","9-12","501 Stemmers Run Road","Baltimore","21221"],
   ["Kingsville Elementary","E","K-5","7300 Sunshine Avenue","Kingsville","21087"],
   ["Lansdowne Elementary","E","PK-5","2301 Alma Road","Baltimore","21227"],
   ["Lansdowne High","H","9-12","3800 Hollins Ferry Road","Baltimore","21227"],
   ["Lansdowne Middle","M","6-8","2400 Lansdowne Road","Baltimore","21227"],
   ["Loch Raven High","H","9-12","1212 Cowpens Avenue","Baltimore","21286"],
   ["Loch Raven Technical Academy","M","6-8","8101 Lasalle Road","Baltimore","21286"],
   ["Logan Elementary","E","PK-5","7601 Dunmanway","Baltimore","21222"],
   ["Lutherville Laboratory Elementary","E","K-5","1700 North York Road","Lutherville","21093"],
   ["Lyons Mill Elementary","E","PK-5","9435 Lyons Mill Road","Owings Mills","21117"],
   ["Maiden Choice School","V","PK-12","4901 Shelbourne Road","Baltimore","21227",1],
   ["Mars Estates Elementary","E","PK-5","1500 Homberg Avenue","Baltimore","21221"],
   ["Martin Boulevard Elementary","E","PK-5","210 Riverton Road","Baltimore","21220"],
   ["Mays Chapel Elementary","E","PK-5","12250 Roundwood Road","Timonium","21093"],
   ["McCormick Elementary","E","PK-5","5101 Hazelwood Avenue","Baltimore","21206"],
   ["Meadowood Education Center","M","6-8","1849 Gwynn Oak Avenue","Baltimore","21207",1],
   ["Middle River Middle","M","6-8","800 Middle River Road","Baltimore","21220"],
   ["Middleborough Elementary","E","PK-5","313 West Road","Baltimore","21221"],
   ["Middlesex Elementary","E","PK-5","142 Bennett Road","Baltimore","21221"],
   ["Milbrook Elementary","E","PK-5","4300 Crest Heights Road","Baltimore","21215"],
   ["Milford Mill Academy","H","9-12","3800 Washington Avenue","Baltimore","21244"],
   ["New Town Elementary","E","PK-5","4924 New Town Boulevard","Owings Mills","21117"],
   ["New Town High","H","9-12","4931 New Town Boulevard","Owings Mills","21117"],
   ["Northeast EDLP at Parkville High School","H"],
   ["Northwest Academy of Health Sciences","M","6-8","4627 Old Court Road","Baltimore","21208"],
   ["Northwest EDLP at Milford Mill Academy","H"],
   ["Norwood Elementary","E","PK-3","1700 Delvale Avenue","Baltimore","21222"],
   ["Nottingham Middle","M","6-8","5210 King Avenue","Rosedale","21237"],
   ["Oakleigh Elementary","E","PK-5","1901 White Oak Avenue","Baltimore","21234"],
   ["Oliver Beach Elementary","E","PK-5","12912 Cunninghill Cove Road","Baltimore","21220"],
   ["Orems Elementary","E","PK-5","711 High Villa Road","Baltimore","21221"],
   ["Overlea High","H","9-12","5401 Kenwood Avenue","Baltimore","21206"],
   ["Owings Mills Elementary","E","PK-5","10824 Reisterstown Road","Owings Mills","21117"],
   ["Owings Mills High","H","9-12","124 Tollgate Road","Owings Mills","21117"],
   ["Padonia International Elementary","E","PK-5","9834 Greenside Drive","Cockeysville","21030"],
   ["Parkville High","H","9-12","2600 Putty Hill Avenue","Baltimore","21234"],
   ["Parkville Middle","M","6-8","8711 Avondale Road","Baltimore","21234"],
   ["Patapsco High and Center for Arts","H","9-12","8100 Wise Avenue","Baltimore","21222"],
   ["Perry Hall Elementary","E","PK-5","9021 Belair Road","Baltimore","21236"],
   ["Perry Hall High","H","9-12","4601 Ebenezer Road","Baltimore","21236"],
   ["Perry Hall Middle","M","6-8","4300 Ebenezer Road","Baltimore","21236"],
   ["Pikesville High","H","9-12","7621 Labyrinth Road","Baltimore","21208"],
   ["Pikesville Middle","M","6-8","7701 Seven Mile Lane","Baltimore","21208"],
   ["Pine Grove Elementary","E","PK-5","2701 Summit Avenue","Baltimore","21234"],
   ["Pine Grove Middle","M","6-8","9200 Old Harford Road","Baltimore","21234"],
   ["Pinewood Elementary","E","PK-5","200 Rickswood Road","Timonium","21093"],
   ["Pleasant Plains Elementary","E","PK-5","8300 Pleasant Plains Road","Towson","21286"],
   ["Pot Spring Elementary","E","PK-5","2410 Springlake Drive","Timonium","21093"],
   ["Powhatan Elementary","E","PK-5","3300 Kelox Road","Baltimore","21207"],
   ["Prettyboy Elementary","E","K-5","19810 Middletown Road","Freeland","21053"],
   ["Randallstown Elementary","E","PK-5","9013 Liberty Road","Randallstown","21133"],
   ["Randallstown High","H","9-12","4000 Offutt Road","Randallstown","21133"],
   ["Red House Run Elementary","E","PK-5","1717 Weyburn Road","Baltimore","21237"],
   ["Reisterstown Elementary","E","PK-5","223 Walgrove Road","Reisterstown","21136"],
   ["Relay Elementary","E","PK-5","5885 Selford Road","Baltimore","21227"],
   ["RICA/Catonsville Education Center","X","6-12","605 South Chapel Gate Lane","Baltimore","21229",1],
   ["Riderwood Elementary","E","K-5","1711 Landrake Road","Baltimore","21204"],
   ["Ridge/Ruxton School","V","PK-12","6916 Charles Street","Towson","21204",1],
   ["Ridgely Middle","M","6-8","121 Ridgely Road","Lutherville","21093"],
   ["Riverview Elementary","E","PK-5","3298 Kessler Road","Baltimore","21227"],
   ["Rodgers Forge Elementary","E","K-5","250 Dumbarton Road","Baltimore","21212"],
   ["Rosedale Center","H","","7090 Golden Ring Road, Suite 103","Baltimore","21237",1],
   ["Rossville Elementary","E","PK-5","7649 Gum Spring Road","Baltimore","21237"],
   ["Sandalwood Elementary","E","PK-5","900 South Marlyn Avenue","Baltimore","21221"],
   ["Sandy Plains Elementary","E","PK-5","8330 Kavanaugh Road","Baltimore","21222"],
   ["Scotts Branch Elementary","E","PK-5","8220 Tawnmoore Road","Baltimore","21244"],
   ["Seneca Elementary","E","PK-5","545 Carrollwood Road","Baltimore","21220"],
   ["Seven Oaks Elementary","E","PK-5","9220 Seven Courts Drive","Baltimore","21236"],
   ["Seventh District Elementary","E","PK-5","20300 York Road","Parkton","21120"],
   ["Shady Spring Elementary","E","PK-5","8868 Goldenwood Road","Baltimore","21237"],
   ["Sollers Point Technical High School","H","9-12","1901 Delvale Avenue","Baltimore","21222",1],
   ["Southeast EDLP at Dundalk High School","H"],
   ["Southwest Academy","M","6-8","6200 Johnnycake Road","Baltimore","21207"],
   ["Southwest EDLP at Woodlawn High School","H"],
   ["Sparks Elementary","E","K-5","601 Belfast Road","Sparks","21152"],
   ["Sparrows Point High","H","9-12","7400 North Point Road","Baltimore","21219"],
   ["Sparrows Point Middle","M","6-8","7400 North Point Road","Baltimore","21219"],
   ["Stemmers Run Middle","M","6-8","201 Stemmers Run Road","Baltimore","21221"],
   ["Stoneleigh Elementary","E","K-5","900 Pemberton Road","Baltimore","21212"],
   ["Sudbrook Magnet Middle","M","6-8","4300 Bedford Road","Baltimore","21208"],
   ["Summit Park Elementary","E","PK-5","6920 Diana Road","Baltimore","21209"],
   ["Sussex Elementary","E","PK-5","515 South Woodward Drive","Baltimore","21221"],
   ["Timber Grove Elementary","E","PK-5","701 Academy Avenue","Owings Mills","21117"],
   ["Timonium Elementary","E","K-5","2001 Eastridge Road","Timonium","21093"],
   ["Towson High","H","9-12","69 Cedar Avenue","Towson","21286"],
   ["Victory Villa Elementary","E","PK-5","500 Compass Road","Baltimore","21220"],
   ["Villa Cresta Elementary","E","PK-5","2600 Rader Avenue","Baltimore","21234"],
   ["Vincent Farm Elementary","E","PK-5","6019 Ebenezer Road","White Marsh","21162"],
   ["Warren Elementary","E","PK-5","900 Bosley Road","Cockeysville","21030"],
   ["Watershed Public Charter","K","K-8","6946 Dogwood Road","Windsor Mill","21244"],
   ["Wellwood International School","E","PK-5","2901 Smith Avenue","Pikesville","21208"],
   ["West Towson Elementary","E","PK-5","6914 Charles Street","Towson","21204"],
   ["Westchester Elementary","E","PK-5","2300 Old Frederick Road","Baltimore","21228"],
   ["Western School of Technology","H","9-12","100 Kenwood Avenue","Baltimore","21228"],
   ["Westowne Elementary","E","PK-5","401 Harlem Lane","Baltimore","21228"],
   ["White Oak School","E","PK-5","8401 Leefield Road","Baltimore","21234",1],
   ["Winand Elementary","E","PK-5","8301 Scotts Level Road","Baltimore","21208"],
   ["Windsor Mill Middle","M","6-8","8300 Windsor Mill Road","Baltimore","21244"],
   ["Winfield Elementary","E","PK-5","8300 Carlson Lane","Baltimore","21244"],
   ["Woodbridge Elementary","E","PK-5","1410 Pleasant Valley Drive","Baltimore","21228"],
   ["Woodholme Elementary","E","PK-5","300 Mount Wilson Lane","Baltimore","21208"],
   ["Woodlawn High","H","9-12","1801 Woodlawn Drive","Baltimore","21207"],
   ["Woodlawn Middle","M","6-8","3033 Saint Luke's Lane","Baltimore","21207"],
   ["Woodmoor Elementary","E","PK-5","3200 Elba Drive","Baltimore","21207"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=03",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=03"
 },
 "calvert":{
  "inc":false,
  "l":[
   ["Barstow Elementary","E","PK-5","295 Williams Road","Prince Frederick","20678"],
   ["Beach Elementary","E","PK-5","7900 Old Bayside Road","Chesapeake Beach","20732"],
   ["Calvert Country School","V","PK-12","1350 Dares Beach Road","Prince Frederick","20678",1],
   ["Calvert County Alternative School","X","6-12","330 Dorsey Road","Prince Frederick","20678",1],
   ["Calvert Elementary","E","PK-5","1450 Dares Beach Road","Prince Frederick","20678"],
   ["Calvert High","H","9-12","520 Fox Run Boulevard","Prince Frederick","20678"],
   ["Calvert Middle","M","6-8","655 Chesapeake Boulevard","Prince Frederick","20678"],
   ["Career and Technology Academy","H","9-12","330 Dorsey Road","Prince Frederick","20678",1],
   ["Dowell Elementary","E","PK-5","12680 H.G. Trueman Road","Lusby","20657"],
   ["Huntingtown Elementary","E","PK-5","4345 Huntingtown Road","Huntingtown","20639"],
   ["Huntingtown High School","H","9-12","4125 North Solomons Island Road","Huntingtown","20639"],
   ["Mill Creek Middle","M","6-8","12200 Southern Connector Boulevard","Lusby","20657"],
   ["Mount Harmony Elementary","E","PK-5","900 West Mt. Harmony Road","Owings","20736"],
   ["Mutual Elementary","E","PK-5","1455 Ball Road","Port Republic","20676"],
   ["Northern High","H","9-12","2950 Chaneyville Road","Owings","20736"],
   ["Northern Middle","M","6-8","2954 Chaneyville Road","Owings","20736"],
   ["Patuxent Appeal Elementary Campus","E","PK-5","11655 H.G. Trueman Road","Lusby","20657"],
   ["Patuxent High","H","9-12","12485 Southern Connector Boulevard","Lusby","20657"],
   ["Plum Point Elementary","E","PK-5","1245 Plum Point Road","Huntingtown","20639"],
   ["Plum Point Middle","M","6-8","1475 Plum Point Road","Huntingtown","20639"],
   ["Southern Middle","M","6-8","9615 H.G. Trueman Road","Lusby","20657"],
   ["St Leonard Elementary","E","PK-5","5370 St. Leonard Road","St. Leonard","20685"],
   ["Sunderland Elementary","E","PK-5","150 Clyde Jones Road","Sunderland","20689"],
   ["Windy Hill Elementary","E","PK-5","9550 Boyds Turn Road","Owings","20736"],
   ["Windy Hill Middle","M","6-8","9560 Boyds Turn Road","Owings","20736"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=04",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=04"
 },
 "caroline":{
  "inc":false,
  "l":[
   ["Caroline Career & Technology Center","H","9-12","10855 Central Avenue","Ridgely","21660",1],
   ["Colonel Richardson High School","H","9-12","25320 Richardson Road","Federalsburg","21632"],
   ["Colonel Richardson Middle School","M","6-8","25390 Richardson Road","Federalsburg","21632"],
   ["Denton Elementary School","E","PK-5","303 Sharp Road","Denton","21629"],
   ["Federalsburg Elementary School","E","PK-5","302 South University Avenue","Federalsburg","21632"],
   ["Greensboro Elementary School","E","PK-5","627 North Main Street","Greensboro","21639"],
   ["Lockerman Middle School","M","6-8","410 Lockerman Street","Denton","21629"],
   ["North Caroline High School","H","9-12","10990 River Road","Ridgely","21660"],
   ["Preston Elementary School","E","PK-5","225 Main Street","Preston","21655"],
   ["Ridgely Elementary School","E","PK-5","118 North Central Avenue","Ridgely","21660"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=05",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=05"
 },
 "carroll":{
  "inc":false,
  "l":[
   ["Carroll County Career and Technology Center","H","10-12","1229 Washington Road","Westminster","21157",1],
   ["Carroll Springs School","V","PK-12","495 South Center Street","Westminster","21157",1],
   ["Carrolltowne Elementary School","E","PK-5","6542 Ridge Road","Sykesville","21784"],
   ["Century High School","H","9-12","355 Ronsdale Road","Sykesville","21784"],
   ["Cranberry Station Elementary School","E","PK-5","505 North Center Street","Westminster","21157"],
   ["Crossroads Middle","M","","45 Kate Wagner Road","Westminster","21157",1],
   ["East Middle School","M","6-8","121 Longwell Avenue","Westminster","21157"],
   ["Ebb Valley Elementary School","E","PK-5","3100 Swiper Road","Manchester","21102"],
   ["Eldersburg Elementary School","E","PK-5","1021 Johnsville Road","Sykesville","21784"],
   ["Elmer A. Wolfe Elementary School","E","PK-5","119 North Main Street","Union Bridge","21791"],
   ["Francis Scott Key High School","H","9-12","3825 Bark Hill Road","Union Bridge","21791"],
   ["Freedom District Elementary School","E","K-5","5626 Sykesville Road","Sykesville","21784"],
   ["Friendship Valley Elementary School","E","K-5","1100 Gist Road","Westminster","21157"],
   ["Gateway School","H","9-12","45 Kate Wagner Road","Westminster","21157",1],
   ["Hampstead Elementary School","E","PK-5","3737 Shiloh Road","Hampstead","21074"],
   ["Liberty High School","H","9-12","5855 Bartholow Road","Sykesville","21784"],
   ["Linton Springs Elementary School","E","PK-5","375 Ronsdale Road","Sykesville","21784"],
   ["Manchester Elementary School","E","PK-5","3224 York Street","Manchester","21102"],
   ["Manchester Valley High School","H","9-12","3300 Maple Grove Road","Manchester","21102"],
   ["Mechanicsville Elementary School","E","PK-5","3838 Sykesville Road","Sykesville","21784"],
   ["Mt. Airy Elementary School","E","3-5","405 North Main Street","Mount Airy","21771"],
   ["Mt. Airy Middle School","M","6-8","102 Watersville Road","Mount Airy","21771"],
   ["North Carroll Middle School","M","6-8","2401 Hanover Pike","Hampstead","21074"],
   ["Northwest Middle School","M","6-8","99 Kings Drive","Taneytown","21787"],
   ["Oklahoma Road Middle School","M","6-8","6300 Oklahoma Road","Sykesville","21784"],
   ["Outdoor School","O"],
   ["Parr's Ridge Elementary School","E","PK-2","202 Watersville Road","Mount Airy","21771"],
   ["Piney Ridge Elementary School","E","K-5","6315 Freedom Avenue","Sykesville","21784"],
   ["PRIDE School","E","","1100 Gist Road","Westminster","21157",1],
   ["Robert Moton Elementary School","E","PK-5","1413 Washington Road","Westminster","21157"],
   ["Runnymede Elementary School","E","PK-5","3000 Langdon Drive","Westminster","21158"],
   ["Sandymount Elementary School","E","PK-5","2222 Old Westminster Pike","Finksburg","21048"],
   ["Shiloh Middle School","M","6-8","3675 Willow Street","Hampstead","21074"],
   ["South Carroll High School","H","9-12","1300 West Old Liberty Road","Sykesville","21784"],
   ["Spring Garden Elementary School","E","PK-5","700 Boxwood Drive","Hampstead","21074"],
   ["Sykesville Middle School","M","6-8","7301 Springfield Avenue","Sykesville","21784"],
   ["Taneytown Elementary School","E","PK-5","100 Kings Drive","Taneytown","21787"],
   ["West Middle School","M","6-8","60 Monroe Street","Westminster","21157"],
   ["Westminster Elementary School","E","PK-5","811 Uniontown Road","Westminster","21158"],
   ["Westminster High School","H","9-12","1225 Washington Road","Westminster","21157"],
   ["William Winchester Elementary School","E","PK-5","70 Monroe Street","Westminster","21157"],
   ["Winfield Elementary School","E","PK-5","4401 Salem Bottom Road","Westminster","21157"],
   ["Winters Mill High School","H","9-12","560 Gorsuch Road","Westminster","21157"]
  ],
  "s":"https://www.carrollk12.org/about/our-schools",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=06"
 },
 "cecil":{
  "inc":false,
  "l":[
   ["Bainbridge Elementary","E","PK-5","41 Preston Drive","Port Deposit","21904"],
   ["Bay View Elementary","E","PK-5","910 North East Road","North East","21901"],
   ["Blended Virtual Program (BVP)","O"],
   ["Bohemia Manor High","H","9-12","2755 Augustine Herman Highway","Chesapeake City","21915"],
   ["Bohemia Manor Middle","M","6-8","2757 Augustine Herman Highway","Chesapeake City","21915"],
   ["Calvert Elementary","E","PK-5","79 Brick Meetinghouse Road","Rising Sun","21911"],
   ["Cecil Alternative Program at the Providence School","X","6-12","3035 Singerly Road","Elkton","21921",1],
   ["Cecil Manor Elementary","E","PK-5","971 Elk Mills Road","Elkton","21921"],
   ["Cecilton Elementary","E","PK-5","251 West Main Street","Cecilton","21913"],
   ["Charlestown Elementary","E","PK-5","550 Baltimore Street","Charlestown","21914"],
   ["Cherry Hill Middle","M","6-8","2535 Singerly Road","Elkton","21921"],
   ["Chesapeake City Elementary","E","PK-5","2801 Augustine Herman Highway","Chesapeake City","21915"],
   ["Conowingo Elementary","E","PK-5","471 Rowlandsville Road","Conowingo","21918"],
   ["Elk Neck Elementary","E","PK-5","41 Racine School Road","Elkton","21921"],
   ["Elkton High","H","9-12","110 James Street","Elkton","21921"],
   ["Elkton Middle","M","6-8","615 North Street","Elkton","21921"],
   ["Gilpin Manor Elementary","E","PK-5","203 Newark Avenue","Elkton","21921"],
   ["Holly Hall Elementary","E","PK-5","233 White Hall Road","Elkton","21921"],
   ["Kenmore Elementary","E","PK-5","2475 Singerly Road","Elkton","21921"],
   ["Leeds Elementary","E","PK-5","615 Deaver Road","Elkton","21921"],
   ["North East Elementary","E","PK-5","301 Thomas Avenue","North East","21901"],
   ["North East High","H","9-12","300 Irishtown Road","North East","21901"],
   ["North East Middle","M","6-8","200 East Cecil Avenue","North East","21901"],
   ["Perryville Elementary","E","PK-5","901 Maywood Avenue","Perryville","21903"],
   ["Perryville High","H","9-12","1696 Perryville Road","Perryville","21903"],
   ["Perryville Middle","M","6-8","850 Aiken Avenue","Perryville","21903"],
   ["Rising Sun Elementary","E","PK-5","500 Hopewell Road","Rising Sun","21911"],
   ["Rising Sun High","H","9-12","100 Tiger Drive","North East","21901"],
   ["Rising Sun Middle","M","6-8","289 Pearl Street","Rising Sun","21911"],
   ["School of Technology","H","9-12","912 Appleton Road","Elkton","21921",1],
   ["Thomson Estates Elementary","E","PK-5","203 East Thomson Drive","Elkton","21921"]
  ],
  "s":"https://www.ccps.org/schools",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=07"
 },
 "charles":{
  "inc":false,
  "l":[
   ["Arthur Middleton Elementary School","E","PK-5","1109 Copley Avenue","Waldorf","20602"],
   ["Benjamin Stoddert Middle School","M","6-8","2040 St. Thomas Drive","Waldorf","20602"],
   ["Berry Elementary School","E","PK-5","10155 Berry Road","Waldorf","20603"],
   ["Billingsley Elementary School","E","PK-5","10069 Billingsley Road","White Plains","20695"],
   ["C. Paul Barnhart Elementary School","E","PK-5","4800 Lancaster Circle","Waldorf","20603"],
   ["Daniel of St. Thomas Jenifer Elementary School","E","PK-5","2820 Jenifer School Lane","Waldorf","20603"],
   ["Dr. Gustavus Brown Elementary School","E","PK-5","421 University Avenue","Waldorf","20602"],
   ["Dr. James Craik Elementary School","E","PK-5","7725 Marshall Corner Road","Pomfret","20675"],
   ["Dr. Samuel A. Mudd Elementary School","E","PK-5","820 Stone Avenue","Waldorf","20602"],
   ["Dr. Thomas L. Higdon Elementary School","E","PK-5","12872 Rock Point Road","Newburg","20664"],
   ["Early Learning Center, La Plata","O"],
   ["Early Learning Center, Waldorf","O"],
   ["Eva Turner Elementary School","E","PK-5","1000 Bannister Circle","Waldorf","20602"],
   ["F.B. Gwynn Educational Center","R","PK-8","5998 Radio Station Road","La Plata","20646",1],
   ["Gale-Bailey Elementary School","E","PK-5","4740 Pisgah Marbury Road","Marbury","20658"],
   ["Glymont Middle School","M","6-8","4990 Indian Head Highway","Indian Head","20640"],
   ["Henry E. Lackey High School","H","9-12","3000 Chicamuxen Road","Indian Head","20640"],
   ["Indian Head Elementary School","E","PK-5","4200 Indian Head Highway","Indian Head","20640"],
   ["J.C. Parks Elementary School","E","PK-5","3505 Livingston Road","Indian Head","20640"],
   ["J.P. Ryon Elementary School","E","PK-5","12140 Vivian Adams Drive","Waldorf","20601"],
   ["James E. Richmond Science Center","O"],
   ["John Hanson Middle School","M","6-8","3165 John Hanson Drive","Waldorf","20601"],
   ["Judy Center","O"],
   ["La Plata High School","H","9-12","6035 Radio Station Road","La Plata","20646"],
   ["Malcolm Elementary School","E","PK-5","14760 Poplar Hill Road","Waldorf","20601"],
   ["Margaret J. Thornton Elementary School","E","PK-5","5860 St. David Drive","White Plains","20695"],
   ["Mary B. Neal Elementary School","E","PK-5","12105 St. Georges Drive","Waldorf","20602"],
   ["Mary H. Matula Elementary School","E","PK-5","6025 Radio Station Road","La Plata","20646"],
   ["Mattawoman Middle School","M","6-8","10145 Berry Road","Waldorf","20603"],
   ["Matthew Henson Middle School","M","6-8","3535 Livingston Road","Indian Head","20640"],
   ["Maurice J. McDonough High School","H","9-12","7165 Marshall Corner Road","Pomfret","20675"],
   ["Milton M. Somers Middle School","M","6-8","300 Willow Lane","La Plata","20646"],
   ["Mt. Hope/Nanjemoy Elementary School","E","PK-5","9275 Ironsides Road","Nanjemoy","20662"],
   ["Nanjemoy Creek Environmental Education Center","O"],
   ["North Point High School","H","9-12","2500 Davis Road","Waldorf","20603"],
   ["Phoenix International School of the Arts","M","6-8","95 Catalpa Drive","La Plata","20646"],
   ["Piccowaxen Middle School","M","6-8","12834 Rock Point Road","Newburg","20664"],
   ["Robert D. Stethem Educational Center","O","6-12","7775 Marshall Corner Road","Pomfret","20675",1],
   ["St. Charles High School","H","9-12","5305 Piney Church Road","Waldorf","20602"],
   ["T.C. Martin Elementary School","E","PK-5","6315 Olivers Shop Road","Bryantown","20617"],
   ["Theodore G. Davis Middle School","M","6-8","2495 Davis Road","Waldorf","20603"],
   ["Thomas Stone High School","H","9-12","3785 Leonardtown Road","Waldorf","20601"],
   ["Walter J. Mitchell Elementary School","E","PK-5","400 Willow Lane","La Plata","20646"],
   ["Westlake High School","H","9-12","3300 Middletown Road","Waldorf","20603"],
   ["William A. Diggs Elementary School","E","PK-5","2615 Davis Road","Waldorf","20603"],
   ["William B. Wade Elementary School","E","PK-5","2300 Smallwood Drive","Waldorf","20603"]
  ],
  "s":"https://www.ccboe.com/schools",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=08"
 },
 "dorchester":{
  "inc":false,
  "l":[
   ["Cambridge-South Dorchester High School","H","9-12","2475 Cambridge Beltway","Cambridge","21613"],
   ["Choptank Elementary School","E","PK-5","1103 Mace's Lane","Cambridge","21613"],
   ["Dorchester County Career and Technology Center","H","9-12","2465 Cambridge Beltway","Cambridge","21613",1],
   ["Hurlock Elementary School","E","PK-5","301 Charles Street","Hurlock","21643"],
   ["Judith P. Hoyer Early Childhood Center","E","PK","1405 Glasgow Road","Cambridge","21613"],
   ["Mace's Lane Middle School","M","6-8","1101 Mace's Lane","Cambridge","21613"],
   ["Maple Elementary School","E","PK-5","5225 Egypt Road","Cambridge","21613"],
   ["North Dorchester High School","H","9-12","5875 Cloverdale Road","Hurlock","21643"],
   ["North Dorchester Middle School","M","6-8","5745 Cloverdale Road","Hurlock","21643"],
   ["Sandy Hill Elementary School","E","PK-5","1503 Glasgow Road","Cambridge","21613"],
   ["South Dorchester School","K","PK-8","3485 Golden Hill Road","Church Creek","21622"],
   ["Vienna Elementary School","E","PK-5","4905 Ocean Gateway","Vienna","21869"],
   ["Warwick Elementary School","E","PK-5","155 Main Street","Secretary","21664"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=09",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=09"
 },
 "frederick":{
  "inc":false,
  "l":[
   ["Academy for the Fine Arts","O","","","","",1],
   ["Ballenger Creek Elementary School","E","PK-5","5250 Kingsbrook Drive","Frederick","21703"],
   ["Ballenger Creek Middle School","M","6-8","5525 Ballenger Creek Pike","Frederick","21703"],
   ["Blue Heron Elementary School","E","PK-5","7100 Eaglehead Drive","New Market","21774"],
   ["Brunswick Elementary School","E","PK-5","400 Central Avenue","Brunswick","21716"],
   ["Brunswick High School","H","9-12","101 Cummings Drive","Brunswick","21716"],
   ["Brunswick Middle School","M","6-8","301 Cummings Drive","Brunswick","21716"],
   ["Butterfly Ridge Elementary School","E","PK-5","601 Contender Way","Frederick","21703"],
   ["Career & Technology Center","H","10-12","7922 Opossumtown Pike","Frederick","21702",1],
   ["Carroll Creek Montessori Public Charter School","K","","7215 Corporate Court","Frederick","21703"],
   ["Carroll Manor Elementary School","E","PK-5","5624 Adamstown Road","Adamstown","21710"],
   ["Catoctin High School","H","9-12","14745 Sabillasville Road","Thurmont","21788"],
   ["Centerville Elementary School","E","PK-5","3601 Carriage Hill Drive","Frederick","21704"],
   ["Crestwood Middle School","M","6-8","7100 Foxcroft Drive","Frederick","21703"],
   ["Deer Crossing Elementary School","E","PK-5","10601 Finn Drive","New Market","21774"],
   ["Earth and Space Science Lab","O","","","","",1],
   ["Emmitsburg Elementary School","E","PK-5","300 South Seton Avenue","Emmitsburg","21727"],
   ["Frederick Classical Charter School","Q","K-8","8445 Spires Way","Frederick","21701"],
   ["Frederick County Virtual School","H","","","","",1],
   ["Frederick High School","H","9-12","650 Carroll Parkway","Frederick","21701"],
   ["Glade Elementary School","E","PK-5","9525 Glade Road","Walkersville","21793"],
   ["Governor Thomas Johnson High School","H","9-12","1501 North Market Street","Frederick","21701"],
   ["Governor Thomas Johnson Middle School","M","6-8","1799 Schifferstadt Boulevard","Frederick","21701"],
   ["Grades 4-8 Remote Virtual Program","O","","","","",1],
   ["Green Valley Elementary School","E","K-5","4551 Landsdale Parkway","Monrovia","21770"],
   ["Heather Ridge School","X","6-12","1445 Taney Avenue","Frederick","21702",1],
   ["Hillcrest Elementary School","E","PK-5","1285 Hillcrest Drive","Frederick","21703"],
   ["Kemptown Elementary School","E","PK-5","3456 Kemptown Church Road","Monrovia","21770"],
   ["Lewistown Elementary School","E","PK-5","11119 Hessong Bridge Road","Thurmont","21788"],
   ["Liberty Elementary School","E","PK-5","11820 Liberty Road","Frederick","21701"],
   ["Lincoln Elementary School","E","PK-5","200 Madison Street","Frederick","21701"],
   ["Linganore Creek Elementary School","E","PK-5"],
   ["Linganore High School","H","9-12","12013 Old Annapolis Road","Frederick","21701"],
   ["Middletown Elementary School","E","3-5","201 East Green Street","Middletown","21769"],
   ["Middletown High School","H","9-12","200 Schoolhouse Drive","Middletown","21769"],
   ["Middletown Middle School","M","6-8","100 Martha Mason Street","Middletown","21769"],
   ["Middletown Primary School","E","PK-2","403 Franklin Street","Middletown","21769"],
   ["Monocacy Elementary School","E","PK-5","7421 Hayward Road","Frederick","21702"],
   ["Monocacy Middle School","M","6-8","8009 O'Possumtown Pike","Frederick","21702"],
   ["Monocacy Valley Montessori School","K","PK-8","64 Thomas Johnson Drive","Frederick","21702"],
   ["Myersville Elementary School","E","K-5","429 Main Street","Myersville","21773"],
   ["New Market Elementary School","E","PK-5","93 West Main Street","New Market","21774"],
   ["New Market Middle School","M","6-8","125 West Main Street","New Market","21774"],
   ["New Midway/Woodsboro Elementary School","E","PK-5"],
   ["North Frederick Elementary School","E","PK-5","1010 Fairview Avenue","Frederick","21701"],
   ["Oakdale Elementary School","E","K-5","5830 Oakdale School Road","Ijamsville","21754"],
   ["Oakdale High School","H","9-12","5850 Eaglehead Drive","Ijamsville","21754"],
   ["Oakdale Middle School","M","6-8","5810 Oakdale School Road","Ijamsville","21754"],
   ["Orchard Grove Elementary School","E","PK-5","5898 Hannover Drive","Frederick","21703"],
   ["Outdoor School","O","","","","",1],
   ["Parkway Elementary School","E","PK-5","300 Carroll Parkway","Frederick","21701"],
   ["Rock Creek School","V","","55B West Frederick Street","Walkersville","21793",1],
   ["Sabillasville Environmental School","Q","K-8","16210B Sabillasville Road","Sabillasville","21780"],
   ["Spring Ridge Elementary School","E","PK-5","9051 Ridgefield Drive","Frederick","21701"],
   ["SUCCESS Academy","O","","","","",1],
   ["Sugarloaf Elementary School","E","K-5","3400 Stone Barn Drive","Frederick","21704"],
   ["Thurmont Elementary School","E","3-5","805 East Main Street","Thurmont","21788"],
   ["Thurmont Middle School","M","6-8","408 East Main Street","Thurmont","21788"],
   ["Thurmont Primary School","E","PK-2","7989 Rocky Ridge Road","Thurmont","21788"],
   ["Tuscarora Elementary School","E","PK-5","6321 Lambert Drive","Frederick","21703"],
   ["Tuscarora High School","H","9-12","5312 Ballenger Creek Pike","Frederick","21703"],
   ["Twin Ridge Elementary School","E","PK-5","1106 Leafy Hollow Circle","Mount Airy","21771"],
   ["Urbana Elementary School","E","PK-5","3554 Urbana Pike","Frederick","21704"],
   ["Urbana High School","H","9-12","3471 Campus Drive","Ijamsville","21754"],
   ["Urbana Middle School","M","6-8","3511 Pontius Court","Ijamsville","21754"],
   ["Valley Elementary School","E","PK-5","3519 Jefferson Pike","Jefferson","21755"],
   ["Walkersville Elementary School","E","PK-5","83 Frederick Street","Walkersville","21793"],
   ["Walkersville High School","H","9-12","81 Frederick Street","Walkersville","21793"],
   ["Walkersville Middle School","M","6-8","55 Frederick Street","Walkersville","21793"],
   ["Waverley Elementary School","E","PK-5","201 Waverley Drive","Frederick","21702"],
   ["West Frederick Middle School","M","6-8","515 West Patrick Street","Frederick","21701"],
   ["Whittier Elementary School","E","PK-5","2400 Whittier Drive","Frederick","21702"],
   ["Windsor Knolls Middle School","M","6-8","11150 Windsor Road","Ijamsville","21754"],
   ["Wolfsville Elementary School","E","K-5","12520 Wolfsville Road","Smithsburg","21783"],
   ["Yellow Springs Elementary School","E","PK-5","8717 Yellow Springs Road","Frederick","21702"]
  ],
  "s":"https://www.fcps.org/schools",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=10"
 },
 "garrett":{
  "inc":false,
  "l":[
   ["Accident Elementary","E","PK-5","534 Accident Bittinger Road","Accident","21520"],
   ["Broad Ford Elementary","E","PK-6","605 Harvey Winters Drive","Oakland","21550"],
   ["Crellin Elementary","E","K-5","115 Kendall Drive","Oakland","21550"],
   ["Friendsville Elementary","E","PK-5","841 First Avenue","Friendsville","21531"],
   ["Grantsville Elementary","E","PK-5","120 Grant Street","Grantsville","21536"],
   ["Northern Garrett High School","H","9-12","86 Pride Parkway","Accident","21520"],
   ["Northern Middle School","M","6-8","371 Pride Parkway","Accident","21520"],
   ["Route 40 Elementary","E","PK-5","17764 National Pike","Frostburg","21532"],
   ["Southern Garrett High School","H","7-12","345 Oakland Drive","Oakland","21550"],
   ["Swan Meadow School","Q","K-8","6709 Garrett Highway","Oakland","21550"],
   ["Yough Glades Elementary","E","PK-5","70 Wolf Acres Drive","Oakland","21550"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=11",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=11"
 },
 "harford":{
  "inc":false,
  "l":[
   ["Aberdeen High","H","9-12","251 Paradise Road","Aberdeen","21001"],
   ["Aberdeen Middle","M","6-8","111 Mount Royal Avenue","Aberdeen","21001"],
   ["Abingdon Elementary","E","PK-5","3001 South Tollgate Road","Abingdon","21009"],
   ["Bakerfield Elementary","E","PK-5","36 Baker Street","Aberdeen","21001"],
   ["Bel Air Elementary","E","PK-5","30 East Lee Street","Bel Air","21014"],
   ["Bel Air High","H","9-12","100 Heighe Street","Bel Air","21014"],
   ["Bel Air Middle","M","6-8","99 Idlewild Street","Bel Air","21014"],
   ["C. Milton Wright High","H","9-12","1301 North Fountain Green Road","Bel Air","21015"],
   ["Center for Educational Opportunity","X"],
   ["Church Creek Elementary","E","PK-5","4299 Church Creek Road","Belcamp","21017"],
   ["Churchville Elementary","E","PK-5","2935 Level Road","Churchville","21028"],
   ["Darlington Elementary","E","K-5","2119 Shuresville Road","Darlington","21034"],
   ["Deerfield Elementary","E","PK-5","2307 Willoughby Beach Road","Edgewood","21040"],
   ["Dublin Elementary","E","PK-5","1527 Whiteford Road","Street","21154"],
   ["Edgewood Elementary","E","PK-5","2100 Cedar Drive","Edgewood","21040"],
   ["Edgewood High","H","9-12","2415 Willoughby Beach Road","Edgewood","21040"],
   ["Edgewood Middle","M","6-8","2311 Willoughby Beach Road","Edgewood","21040"],
   ["Emmorton Elementary","E","K-5","2502 Tollgate Road","Bel Air","21015"],
   ["Fallston High","H","9-12","2301 Carrs Mill Road","Fallston","21047"],
   ["Fallston Middle School","M","6-8","2303 Carrs Mill Road","Fallston","21047"],
   ["Forest Hill Elementary","E","K-5","2407 Rocks Road","Forest Hill","21050"],
   ["Forest Lakes Elementary","E","K-5","100 Osborne Parkway","Forest Hill","21050"],
   ["Fountain Green Elementary","E","PK-5","517 Fountain Green Road","Bel Air","21015"],
   ["George D. Lisby Elementary at Hillsdale","E","PK-5","810 Edmund Street","Aberdeen","21001"],
   ["Halls Cross Roads Elementary","E","PK-5","203 East Bel Air Avenue","Aberdeen","21001"],
   ["Harford Academy at Campus Hills","V","PK-12","100 Thomas Run Road","Bel Air","21015",1],
   ["Harford Technical High","H","9-12","200 Thomas Run Road","Bel Air","21015"],
   ["Havre de Grace Elementary","E","PK-5","600 Juniata Street","Havre de Grace","21078"],
   ["Havre de Grace High","H","9-12","445 Lewis Lane","Havre de Grace","21078"],
   ["Havre de Grace Middle","M","6-8","445 Lewis Lane","Havre de Grace","21078"],
   ["Hickory Elementary","E","K-5","2100 Conowingo Road","Bel Air","21014"],
   ["Homestead-Wakefield Elementary","E","PK-5","900 South Main Street","Bel Air","21014"],
   ["Jarrettsville Elementary","E","K-5","3818 Norrisville Road","Jarrettsville","21084"],
   ["Joppatowne Elementary","E","PK-5","407 Trimble Road","Joppa","21085"],
   ["Joppatowne High","H","9-12","555 Joppa Farm Road","Joppa","21085"],
   ["Magnolia Elementary","E","PK-5","901 Trimble Road","Joppa","21085"],
   ["Magnolia Middle","M","6-8","299 Fort Hoyle Road","Joppa","21085"],
   ["Meadowvale Elementary","E","PK-5","910 Grace View Drive","Havre de Grace","21078"],
   ["Norrisville Elementary","E","K-5","5302 Norrisville Road","White Hall","21161"],
   ["North Bend Elementary","E","PK-5","1445 North Bend Road","Jarrettsville","21084"],
   ["North Harford Elementary","E","PK-5","120 Pylesville Road","Pylesville","21132"],
   ["North Harford High","H","9-12","211 Pylesville Road","Pylesville","21132"],
   ["North Harford Middle","M","6-8","112 Pylesville Road","Pylesville","21132"],
   ["Old Post Road Elementary","E","PK-5","2706 Old Philadelphia Road","Abingdon","21009"],
   ["Patterson Mill High School","H","9-12","85 Patterson Mill Road","Bel Air","21015"],
   ["Patterson Mill Middle School","M","6-8","85 Patterson Mill Road","Bel Air","21015"],
   ["Prospect Mill Elementary","E","PK-5","101 Prospect Mill Road","Bel Air","21015"],
   ["Red Pump Elementary School","E","K-5","600 Red Pump Road","Bel Air","21014"],
   ["Ring Factory Elementary","E","K-5","1400 Emmorton Road","Bel Air","21014"],
   ["Riverside Elementary","E","PK-5","211 Stillmeadow Drive","Joppa","21085"],
   ["Roye-Williams Elementary","E","PK-5","201 Oakington Road","Havre de Grace","21078"],
   ["Southampton Middle","M","6-8","1200 Moores Mill Road","Bel Air","21014"],
   ["Swan Creek School","U","1-12","253 Paradise Road","Aberdeen","21001",1],
   ["William S. James Elementary","E","K-5","1 Laurentum Parkway","Abingdon","21009"],
   ["Youths Benefit Elementary","E","K-5","1901 Fallston Road","Fallston","21047"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=12",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=12"
 },
 "howard":{
  "inc":false,
  "l":[
   ["Applications and Research Laboratory","H","","10920 Clarksville Pike","Ellicott City","21042",1],
   ["Atholton Elementary","E","PK-5","6700 Seneca Drive","Columbia","21046"],
   ["Atholton High","H","9-12","6520 Freetown Road","Columbia","21044"],
   ["Bellows Spring Elementary","E","PK-5","8125 Old Stockbridge Drive","Ellicott City","21043"],
   ["Bollman Bridge Elementary","E","PK-5","8200 Savage-Guilford Road","Savage","20763"],
   ["Bonnie Branch Middle","M","6-8","4979 Ilchester Road","Ellicott City","21043"],
   ["Bryant Woods Elementary","E","PK-5","5450 Blue Heron Lane","Columbia","21044"],
   ["Burleigh Manor Middle","M","6-8","4200 Centennial Lane","Ellicott City","21042"],
   ["Bushy Park Elementary","E","PK-5","14601 Carrs Mill Road","Glenwood","21738"],
   ["Cedar Lane Special Center","V","PK-12","11630 Scaggsville Road","Fulton","20759",1],
   ["Centennial High","H","9-12","4300 Centennial Lane","Ellicott City","21042"],
   ["Centennial Lane Elementary","E","K-5","3825 Centennial Lane","Ellicott City","21042"],
   ["Clarksville Elementary","E","K-5","12041 Route 108","Clarksville","21029"],
   ["Clarksville Middle","M","6-8","6535 South Trotter Road","Clarksville","21044"],
   ["Clemens Crossing Elementary","E","K-5","10320 Quarterstaff Road","Columbia","21044"],
   ["Cradlerock Elementary","E","PK-5","6700 Cradlerock Way","Columbia","21045"],
   ["Dayton Oaks Elementary","E","PK-5","4691 Ten Oaks Road","Dayton","21036"],
   ["Deep Run Elementary","E","PK-5","6925 Old Waterloo Road","Elkridge","21075"],
   ["Ducketts Lane Elementary","E","PK-5","6501 Ducketts Lane","Elkridge","21075"],
   ["Dunloggin Middle","M","6-8","9129 Northfield Road","Ellicott City","21042"],
   ["Elkridge Elementary","E","K-5","7075 Montgomery Road","Elkridge","21075"],
   ["Elkridge Landing Middle","M","6-8","7085 Montgomery Road","Elkridge","21075"],
   ["Ellicott Mills Middle","M","6-8","4445 Montgomery Road","Ellicott City","21043"],
   ["Folly Quarter Middle","M","6-8","13500 Triadelphia Road","Ellicott City","21042"],
   ["Forest Ridge Elementary","E","K-5","9550 Gorman Road","Laurel","20723"],
   ["Fulton Elementary","E","K-5","11600 Scaggsville Road","Fulton","20759"],
   ["Glenelg High","H","9-12","14025 Burnt Woods Road","Glenelg","21737"],
   ["Glenwood Middle","M","6-8","2680 Route 97","Glenwood","21738"],
   ["Gorman Crossing Elementary","E","PK-5","9999 Winter Sun Road","Laurel","20723"],
   ["Guilford Elementary","E","PK-5","7335 Oakland Mills Road","Columbia","21046"],
   ["Guilford Park High","H","9-12","8500 Ridgelys Run Road","Jessup","20794"],
   ["Hammond Elementary","E","K-5","8110 Aladdin Drive","Laurel","20723"],
   ["Hammond High","H","9-12","8800 Guilford Road","Columbia","21046"],
   ["Hammond Middle","M","6-8","8100 Aladdin Drive","Laurel","20723"],
   ["Hanover Hills Elementary","E","PK-5","7030 Banbury Drive","Hanover","21076"],
   ["Harpers Choice Middle","M","6-8","5450 Beaverkill Road","Columbia","21044"],
   ["Hollifield Station Elementary","E","PK-5","8701 Stonehouse Drive","Ellicott City","21043"],
   ["Homewood School","X","6-12","10914 Clarksville Pike","Ellicott City","21042",1],
   ["Howard High","H","9-12","8700 Old Annapolis Road","Ellicott City","21043"],
   ["Ilchester Elementary","E","PK-5","4981 Ilchester Road","Ellicott City","21043"],
   ["Jeffers Hill Elementary","E","K-5","6000 Tamar Drive","Columbia","21045"],
   ["Lake Elkhorn Middle","M","6-8","6680 Cradlerock Way","Columbia","21045"],
   ["Laurel Woods Elementary","E","PK-5","9250 North Laurel Road","Laurel","20723"],
   ["Lime Kiln Middle","M","6-8","11650 Scaggsville Road","Fulton","20759"],
   ["Lisbon Elementary","E","K-5","15901 Frederick Road","Woodbine","21797"],
   ["Long Reach High","H","9-12","6101 Old Dobbin Lane","Columbia","21045"],
   ["Longfellow Elementary","E","PK-5","5470 Hesperus Drive","Columbia","21044"],
   ["Manor Woods Elementary","E","K-5","11575 Frederick Road","Ellicott City","21042"],
   ["Marriotts Ridge High","H","9-12","12100 Woodford Drive","Marriottsville","21104"],
   ["Mayfield Woods Middle","M","6-8","7950 Red Barn Way","Elkridge","21075"],
   ["Mount Hebron High","H","9-12","9440 Route 99","Ellicott City","21042"],
   ["Mount View Middle","M","6-8","12101 Woodford Drive","Marriottsville","21104"],
   ["Murray Hill Middle","M","6-8","9989 Winter Sun Road","Laurel","20723"],
   ["Northfield Elementary","E","K-5","9125 Northfield Road","Ellicott City","21042"],
   ["Oakland Mills High","H","9-12","9410 Kilimanjaro Road","Columbia","21045"],
   ["Oakland Mills Middle","M","6-8","9540 Kilimanjaro Road","Columbia","21045"],
   ["Patapsco Middle","M","6-8","8885 Old Frederick Road","Ellicott City","21043"],
   ["Patuxent Valley Middle","M","6-8","9151 Vollmerhousen Road","Savage","20763"],
   ["Phelps Luck Elementary","E","PK-5","5370 Oldstone Court","Columbia","21045"],
   ["Pointers Run Elementary","E","PK-5","6600 South Trotter Road","Clarksville","21044"],
   ["Reservoir High","H","9-12","11550 Scaggsville Road","Fulton","20759"],
   ["River Hill High","H","9-12","12101 Route 108","Clarksville","21029"],
   ["Rockburn Elementary","E","PK-5","6145 Montgomery Road","Elkridge","21075"],
   ["Running Brook Elementary","E","PK-5","5215 West Running Brook Road","Columbia","21044"],
   ["St. Johns Lane Elementary","E","K-5","2960 St Johns Lane","Ellicott City","21042"],
   ["Stevens Forest Elementary","E","PK-5","6045 Stevens Forest Road","Columbia","21045"],
   ["Swansfield Elementary","E","PK-5","5610 Cedar Lane","Columbia","21044"],
   ["Talbott Springs Elementary","E","PK-5","9550 Basket Ring Road","Columbia","21045"],
   ["Thomas Viaduct Middle","M","6-8","7000 Banbury Drive","Hanover","21076"],
   ["Thunder Hill Elementary","E","K-5","9357 Mellenbrook Road","Columbia","21045"],
   ["Triadelphia Ridge Elementary","E","K-5","13400 Triadelphia Road","Ellicott City","21042"],
   ["Veterans Elementary","E","PK-5","4355 Montgomery Road","Ellicott City","21043"],
   ["Waterloo Elementary","E","PK-5","5940 Waterloo Road","Columbia","21045"],
   ["Waverly Elementary","E","PK-5","10220 Wetherburn Road","Ellicott City","21042"],
   ["West Friendship Elementary","E","K-5","12500 Frederick Road","West Friendship","21794"],
   ["Wilde Lake High","H","9-12","5460 Trumpeter Road","Columbia","21044"],
   ["Wilde Lake Middle","M","6-8","10481 Cross Fox Lane","Columbia","21044"],
   ["Worthington Elementary","E","K-5","4570 Round Hill Road","Ellicott City","21043"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=13",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=13"
 },
 "kent":{
  "inc":false,
  "l":[
   ["Galena Elementary School","E","PK-5","114 South Main Street","Galena","21635"],
   ["H. H. Garnet Elementary","E","PK-5","320 Calvert Street","Chestertown","21620"],
   ["Kent County High","H","9-12","25301 Lambs Meadow Road","Worton","21678"],
   ["Kent County Middle School","M","6-8","402 East Campus Avenue","Chestertown","21620"],
   ["Rock Hall Elementary","E","PK-5","21203 Sharp Street","Rock Hall","21661"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=14",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=14"
 },
 "montgomery":{
  "inc":false,
  "l":[
   ["A. Mario Loiederman Middle","M","6-8","12701 Goodhill Road","Silver Spring","20906"],
   ["Albert Einstein High","H","9-12","11135 Newport Mill Road","Kensington","20895"],
   ["Alternative Programs","M","","14501 Avery Road","Rockville","20853",1],
   ["Arcola Elementary","E","PK-5","1820 Franwell Avenue","Silver Spring","20902"],
   ["Argyle Middle","M","6-8","2400 Bel Pre Road","Silver Spring","20906"],
   ["Ashburton Elementary","E","K-5","6314 Lone Oak Drive","Bethesda","20817"],
   ["Bannockburn Elementary","E","K-5","6520 Dalroy Lane","Bethesda","20817"],
   ["Bayard Rustin Elementary","E","K-5","332 West Edmonston Drive","Rockville","20852"],
   ["Beall Elementary","E","PK-5","451 Beall Avenue","Rockville","20850"],
   ["Bel Pre Elementary","E","PK-5","13801 Rippling Brook Drive","Silver Spring","20906"],
   ["Bells Mill Elementary","E","PK-5","8225 Bells Mill Road","Potomac","20854"],
   ["Belmont Elementary","E","K-5","19528 Olney Mill Road","Olney","20832"],
   ["Benjamin Banneker Middle","M","6-8","14800 Perrywood Drive","Burtonsville","20866"],
   ["Bethesda Elementary","E","K-5","7600 Arlington Road","Bethesda","20814"],
   ["Bethesda-Chevy Chase High","H","9-12","4301 East-West Highway","Bethesda","20814"],
   ["Beverly Farms Elementary","E","K-5","8501 Post Oak Road","Potomac","20854"],
   ["Bradley Hills Elementary","E","K-5","8701 Hartsdale Avenue","Bethesda","20817"],
   ["Briggs Chaney Middle","M","6-8","1901 Rainbow Drive","Silver Spring","20905"],
   ["Brooke Grove Elementary","E","PK-5","2700 Spartan Road","Olney","20832"],
   ["Brookhaven Elementary","E","PK-5","4610 Renn Street","Rockville","20853"],
   ["Brown Station Elementary","E","PK-5","851 Quince Orchard Boulevard","Gaithersburg","20878"],
   ["Burning Tree Elementary","E","K-5","7900 Beech Tree Road","Bethesda","20817"],
   ["Burnt Mills Elementary","E","PK-5","415 Prelude Drive","Silver Spring","20901"],
   ["Burtonsville Elementary","E","K-5","15516 Old Columbia Pike","Burtonsville","20866"],
   ["Cabin Branch Elementary","E","PK-5","14129 Dunlin Street","Boyds","20841"],
   ["Cabin John Middle","M","6-8","10701 Gainsborough Road","Rockville","20854"],
   ["Candlewood Elementary","E","K-5","7210 Osprey Drive","Rockville","20855"],
   ["Cannon Road Elementary","E","K-5","901 Cannon Road","Silver Spring","20904"],
   ["Captain James E. Daly Elementary","E","PK-5","20301 Brandermill Drive","Germantown","20876"],
   ["Carderock Springs Elementary","E","K-5","7401 Persimmon Tree Lane","Bethesda","20817"],
   ["Carl Sandburg Center","E","","1002 First Street","Rockville","20850",1],
   ["Cashell Elementary","E","PK-5","17101 Cashell Road","Rockville","20853"],
   ["Cedar Grove Elementary","E","K-5","24001 Ridge Road","Germantown","20876"],
   ["Chevy Chase Elementary","E","3-5","4015 Rosemary Street","Chevy Chase","20815"],
   ["Clarksburg Elementary","E","K-5","13530 Redgrave Place","Clarksburg","20871"],
   ["Clarksburg High","H","9-12","22500 Wims Road","Clarksburg","20871"],
   ["Clearspring Elementary","E","PK-5","9930 Moyer Road","Damascus","20872"],
   ["Clopper Mill Elementary","E","PK-5","18501 Cinnamon Drive","Germantown","20874"],
   ["Cloverly Elementary","E","K-5","800 Briggs-Chaney Road","Silver Spring","20905"],
   ["Col. Zadok Magruder High","H","9-12","5939 Muncaster Mill Road","Rockville","20855"],
   ["Cold Spring Elementary","E","K-5","9201 Falls Chapel Way","Potomac","20854"],
   ["College Gardens Elementary","E","PK-5","1700 Yale Place","Rockville","20850"],
   ["Cresthaven Elementary","E","3-5","1234 Cresthaven Drive","Silver Spring","20903"],
   ["Damascus Elementary","E","K-5","10201 Bethesda Church Road","Damascus","20872"],
   ["Damascus High","H","9-12","25921 Ridge Road","Damascus","20872"],
   ["Darnestown Elementary","E","K-5","15030 Turkey Foot Road","Gaithersburg","20878"],
   ["Diamond Elementary","E","K-5","4 Marquis Drive","Gaithersburg","20878"],
   ["Dr. Charles R. Drew Elementary","E","PK-5","1200 Swingingdale Drive","Silver Spring","20905"],
   ["Dr. Ronald E. McNair Elementary","E","PK-5","13881 Hopkins Road","Germantown","20874"],
   ["Dr. Sally K. Ride Elementary","E","PK-5","21301 Seneca Crossing Drive","Germantown","20876"],
   ["DuFief Elementary","E","K-5","15001 Dufief Drive","Gaithersburg","20878"],
   ["Earle B. Wood Middle","M","6-8","14615 Bauer Drive","Rockville","20853"],
   ["East Silver Spring Elementary","E","PK-5","631 Silver Spring Avenue","Silver Spring","20910"],
   ["Eastern Middle","M","6-8","300 University Boulevard East","Silver Spring","20901"],
   ["Fairland Elementary","E","PK-5","14315 Fairdale Road","Silver Spring","20905"],
   ["Fallsmead Elementary","E","K-5","1800 Greenplace Terrace","Rockville","20850"],
   ["Farmland Elementary","E","K-5","7000 Old Gate Road","Rockville","20852"],
   ["Fields Road Elementary","E","PK-5","1 School Drive","Gaithersburg","20878"],
   ["Flora M. Singer Elementary","E","PK-5","2600 Hayden Drive","Silver Spring","20902"],
   ["Flower Hill Elementary","E","PK-5","18425 Flower Hill Way","Gaithersburg","20879"],
   ["Flower Valley Elementary","E","K-5","4615 Sunflower Drive","Rockville","20853"],
   ["Forest Knolls Elementary","E","PK-5","10830 Eastwood Avenue","Silver Spring","20901"],
   ["Forest Oak Middle","M","6-8","651 Saybrooke Oaks Boulevard","Gaithersburg","20877"],
   ["Fox Chapel Elementary","E","PK-5","19315 Archdale Road","Germantown","20876"],
   ["Francis Scott Key Middle","M","6-8","910 Schindler Drive","Silver Spring","20903"],
   ["Gaithersburg Elementary","E","PK-5","35 North Summit Avenue","Gaithersburg","20877"],
   ["Gaithersburg High","H","9-12","101 Education Boulevard","Gaithersburg","20877"],
   ["Gaithersburg Middle","M","6-8","2 Teachers Way","Gaithersburg","20877"],
   ["Galway Elementary","E","PK-5","12612 Galway Drive","Silver Spring","20904"],
   ["Garrett Park Elementary","E","K-5","4810 Oxford Street","Kensington","20895"],
   ["Georgian Forest Elementary","E","PK-5","3100 Regina Drive","Silver Spring","20906"],
   ["Germantown Elementary","E","K-5","19110 Liberty Mill Road","Germantown","20874"],
   ["Glen Haven Elementary","E","PK-5","10900 Inwood Avenue","Silver Spring","20902"],
   ["Glenallan Elementary","E","PK-5","12520 Heurich Road","Silver Spring","20902"],
   ["Goshen Elementary","E","K-5","8701 Warfield Road","Gaithersburg","20882"],
   ["Great Seneca Creek Elementary","E","K-5","13010 Dairymaid Road","Germantown","20874"],
   ["Greencastle Elementary","E","PK-5","13611 Robey Road","Silver Spring","20904"],
   ["Greenwood Elementary","E","K-5","3336 Goldmine Road","Brookeville","20833"],
   ["Hallie Wells Middle","M","6-8","11701 Little Seneca Parkway","Clarksburg","20871"],
   ["Harmony Hills Elementary","E","PK-5","13407 Lydia Street","Silver Spring","20906"],
   ["Harriet R. Tubman Elementary","E","PK-5","400 Victory Farm Drive","Gaithersburg","20877"],
   ["Herbert Hoover Middle","M","6-8","8810 Postoak Road","Rockville","20854"],
   ["Highland","E","PK-5","3100 Medway Street","Silver Spring","20902"],
   ["Highland View","E","K-5","9010 Providence Avenue","Silver Spring","20901"],
   ["Jackson Road Elementary","E","PK-5","900 Jackson Road","Silver Spring","20904"],
   ["James Hubert Blake High","H","9-12","300 Norwood Road","Silver Spring","20905"],
   ["JoAnn Leleck at Broad Acres Elementary","E","PK-5","710 Beacon Road","Silver Spring","20903"],
   ["John F. Kennedy High","H","9-12","1901 Randolph Road","Silver Spring","20902"],
   ["John L Gildner Regional Institute for Children & Adolescents","O","6-12","15000 Broschart Road","Rockville","20850",1],
   ["John Poole Middle","M","6-8","17014 Tom Fox Avenue","Poolesville","20837"],
   ["John T. Baker Middle","M","6-8","25400 Oak Drive","Damascus","20872"],
   ["Jones Lane Elementary","E","K-5","15110 Jones Lane","Gaithersburg","20878"],
   ["Judith A. Resnik Elementary","E","PK-5","7301 Hadley Farms Drive","Gaithersburg","20879"],
   ["Julius West Middle","M","6-8","651 Great Falls Road","Rockville","20850"],
   ["Kemp Mill Elementary","E","PK-5","411 Sisson Street","Silver Spring","20902"],
   ["Kensington Parkwood Elementary","E","K-5","4710 Saul Road","Kensington","20895"],
   ["Kingsview Middle","M","6-8","18909 Kingsview Road","Germantown","20874"],
   ["Lake Seneca Elementary","E","PK-5","13600 Wanegarden Drive","Germantown","20874"],
   ["Lakelands Park Middle","M","6-8","1200 Main Street","Gaithersburg","20878"],
   ["Lakewood Elementary","E","K-5","2534 Lindley Terrace","Rockville","20850"],
   ["Laytonsville Elementary","E","K-5","21401 Laytonsville Road","Gaithersburg","20882"],
   ["Little Bennett Elementary","E","K-5","23930 Burdette Forest Road","Clarksburg","20871"],
   ["Lois P. Rockwell Elementary","E","K-5","24555 Cutsail Drive","Damascus","20872"],
   ["Longview","W","","13900 Bromfield Road","Germantown","20874",1],
   ["Lucy V. Barnsley Elementary","E","PK-5","14516 Nadine Drive","Rockville","20853"],
   ["Luxmanor Elementary","E","K-5","6201 Tilden Lane","Rockville","20852"],
   ["MacDonald Knolls Early Childhood Center","R","PK","10611 Tenbrook Drive","Silver Spring","20901"],
   ["Martin Luther King Jr. Middle","M","6-8","13737 Wisteria Drive","Germantown","20874"],
   ["Maryvale Elementary","E","PK-5","1010 First Street","Rockville","20850"],
   ["MCPS Transitions","H","","","","",1],
   ["Meadow Hall Elementary","E","K-5","951 Twinbrook Parkway","Rockville","20851"],
   ["Mill Creek Towne Elementary","E","PK-5","17700 Park Mill Drive","Rockville","20855"],
   ["Monocacy Elementary","E","K-5","18801 Barnesville Road","Dickerson","20842"],
   ["Montgomery Blair High","H","9-12","51 University Boulevard","Silver Spring","20901"],
   ["Montgomery Knolls Elementary","E","PK-2","807 Daleview Drive","Silver Spring","20901"],
   ["Montgomery Village Middle","M","6-8","19300 Watkins Mill Road","Montgomery Village","20886"],
   ["Neelsville Middle","M","6-8","11700 Neelsville Church Road","Germantown","20876"],
   ["New Hampshire Estates Elementary","E","PK-2","8720 Carroll Avenue","Silver Spring","20903"],
   ["Newport Mill Middle","M","6-8","11311 Newport Mill Road","Kensington","20895"],
   ["North Bethesda Middle","M","6-8","8935 Bradmoor Drive","Bethesda","20817"],
   ["North Chevy Chase Elementary","E","3-5","3700 Jones Bridge Road","Chevy Chase","20815"],
   ["Northwest High","H","9-12","13501 Richter Farm Road","Germantown","20874"],
   ["Northwood High","H","9-12"],
   ["Oak View Elementary","E","3-5","400 East Wayne Avenue","Silver Spring","20901"],
   ["Oakland Terrace Elementary","E","PK-5","2720 Plyers Mill Road","Silver Spring","20902"],
   ["Odessa Shannon Middle","M","6-8","11800 Monticello Avenue","Silver Spring","20902"],
   ["Olney Elementary","E","K-5","3401 Queen Mary Drive","Olney","20832"],
   ["Paint Branch High","H","9-12","14121 Old Columbia Pike","Burtonsville","20866"],
   ["Parkland Middle","M","6-8","4610 West Frankfort Drive","Rockville","20853"],
   ["PEP - Itinerant","R","","","","",1],
   ["Pine Crest Elementary","E","3-5","201 Woodmoor Drive","Silver Spring","20901"],
   ["Piney Branch Elementary","E","3-5","7510 Maple Avenue","Takoma Park","20912"],
   ["Poolesville Elementary","E","K-5","19565 Fisher Avenue","Poolesville","20837"],
   ["Poolesville High","H","9-12","17501 Willard Road","Poolesville","20837"],
   ["Potomac Elementary","E","K-5","10311 River Road","Potomac","20854"],
   ["Quince Orchard High","H","9-12","15800 Quince Orchard Boulevard","Gaithersburg","20878"],
   ["Rachel Carson Elementary","E","PK-5","100 Tschiffely Square Road","Gaithersburg","20878"],
   ["Redland Middle","M","6-8","6505 Muncaster Mill Road","Rockville","20855"],
   ["Richard Montgomery High","H","9-12","250 Richard Montgomery Drive","Rockville","20852"],
   ["Ridgeview Middle","M","6-8","16600 Raven Rock Drive","Gaithersburg","20878"],
   ["Ritchie Park Elementary","E","K-5","1514 Dunster Road","Rockville","20854"],
   ["Robert Frost Middle","M","6-8","9201 Scott Drive","Rockville","20850"],
   ["Roberto W. Clemente Middle","M","6-8","18808 Waring Station Road","Germantown","20874"],
   ["Rock Creek Forest Elementary","E","K-5","8330 Grubb Road","Chevy Chase","20815"],
   ["Rock Creek Valley Elementary","E","K-5","5121 Russett Road","Rockville","20853"],
   ["Rock Terrace","X","","11400 Marcliff Road","Rockville","20852",1],
   ["Rock View Elementary","E","PK-5","3901 Denfield Avenue","Kensington","20895"],
   ["Rockville High","H","9-12","2100 Baltimore Road","Rockville","20851"],
   ["Rocky Hill Middle","M","6-8","22401 Brick Haven Way","Clarksburg","20871"],
   ["Rolling Terrace Elementary","E","PK-5","705 Bayfield Street","Takoma Park","20912"],
   ["Rosa M. Parks Middle","M","6-8","19200 Olney Mill Road","Olney","20832"],
   ["Roscoe R Nix Elementary","E","PK-5","1100 Corliss Street","Silver Spring","20903"],
   ["Rosemary Hills Elementary","E","PK-5","2111 Porter Road","Silver Spring","20910"],
   ["Rosemont Elementary","E","PK-5","16400 Alden Avenue","Gaithersburg","20877"],
   ["S. Christa McAuliffe Elementary","E","PK-5","12500 Wisteria Drive","Germantown","20874"],
   ["Sargent Shriver Elementary","E","PK-5","12518 Greenly Drive","Silver Spring","20906"],
   ["Seneca Valley High","H","9-12","19401 Crystal Rock Drive","Germantown","20874"],
   ["Sequoyah Elementary","E","K-5","17301 Bowie Mill Road","Derwood","20855"],
   ["Seven Locks Elementary","E","K-5","9500 Seven Locks Road","Bethesda","20817"],
   ["Shady Grove Middle","M","6-8","8100 Midcounty Highway","Gaithersburg","20877"],
   ["Sherwood Elementary","E","K-5","1401 Olney-Sandy Spring Road","Sandy Spring","20860"],
   ["Sherwood High","H","9-12","300 Olney-Sandy Spring Road","Sandy Spring","20860"],
   ["Silver Creek Middle","M","6-8","3701 Saul Road","Kensington","20895"],
   ["Silver Spring International Middle","M","6-8","313 Wayne Avenue","Silver Spring","20910"],
   ["Sligo Creek Elementary","E","K-5","500 Schuyler Avenue","Silver Spring","20910"],
   ["Sligo Middle","M","6-8","1401 Dennis Avenue","Silver Spring","20902"],
   ["Snowden Farm Elementary","E","PK-5","22500 Sweetspire Drive","Clarksburg","20871"],
   ["Somerset Elementary","E","K-5","5811 Warwick Place","Chevy Chase","20815"],
   ["South Lake Elementary","E","PK-5","18201 Contour Road","Gaithersburg","20877"],
   ["Spark M. Matsunaga Elementary","E","K-5","13902 Bromfield Road","Germantown","20874"],
   ["Springbrook High","H","9-12","201 Valleybrook Drive","Silver Spring","20904"],
   ["Stedwick Elementary","E","PK-5","10631 Stedwick Road","Montgomery Village","20886"],
   ["Stephen Knolls","V","PK-12","10731 St. Margaret's Way","Kensington","20895",1],
   ["Stone Mill Elementary","E","K-5","14323 Stonebridge View Drive","North Potomac","20878"],
   ["Stonegate Elementary","E","K-5","14811 Notley Road","Silver Spring","20905"],
   ["Strathmore Elementary","E","3-5","3200 Beaverwood Lane","Silver Spring","20906"],
   ["Strawberry Knoll Elementary","E","PK-5","18820 Strawberry Knoll Road","Gaithersburg","20879"],
   ["Summit Hall Elementary","E","PK-5","101 West Deer Park Road","Gaithersburg","20877"],
   ["Takoma Park Elementary","E","PK-5","7511 Holly Avenue","Takoma Park","20912"],
   ["Takoma Park Middle","M","6-8","7611 Piney Branch Road","Silver Spring","20910"],
   ["Thomas Edison High School of Technology","H","10-12","12501 Dalewood Drive","Silver Spring","20906",1],
   ["Thomas S. Wootton High","H","9-12","2100 Wootton Parkway","Rockville","20850"],
   ["Thomas W. Pyle Middle","M","6-8","6311 Wilson Lane","Bethesda","20817"],
   ["Thurgood Marshall Elementary","E","K-5","12260 McDonald Chapel Drive","Gaithersburg","20878"],
   ["Tilden Middle","M","6-8","6300 Tilden Lane","Rockville","20852"],
   ["Travilah Elementary","E","K-5","13801 Dufief Mill Road","Gaithersburg","20878"],
   ["Twinbrook Elementary","E","PK-5","5911 Ridgeway Avenue","Rockville","20851"],
   ["Upcounty Early Childhood Center at Emory Grove","R","PK","18100 Washington Grove Lane","Gaithersburg","20877"],
   ["Viers Mill Elementary","E","PK-5","11711 Joseph Mill Road","Silver Spring","20906"],
   ["Walt Whitman High","H","9-12","7100 Whittier Boulevard","Bethesda","20817"],
   ["Walter Johnson High","H","9-12","6400 Rock Spring Drive","Bethesda","20814"],
   ["Washington Grove Elementary","E","PK-5","8712 Oakmont Street","Gaithersburg","20877"],
   ["Waters Landing Elementary","E","K-5","13100 Waters Landing Road","Germantown","20874"],
   ["Watkins Mill Elementary","E","PK-5","19001 Watkins Mill Road","Montgomery Village","20886"],
   ["Watkins Mill High","H","9-12","10301 Apple Ridge Road","Gaithersburg","20879"],
   ["Wayside Elementary","E","K-5","10011 Glen Road","Rockville","20854"],
   ["Weller Road Elementary","E","PK-5","3301 Weller Road","Silver Spring","20906"],
   ["Westbrook Elementary","E","K-5","5110 Allan Terrace","Bethesda","20816"],
   ["Westland Middle","M","6-8","5511 Massachusetts Avenue","Bethesda","20816"],
   ["Westover Elementary","E","K-5","401 Hawkesbury Lane","Silver Spring","20904"],
   ["Wheaton High","H","9-12","12401 Dalewood Drive","Silver Spring","20906"],
   ["Wheaton Woods Elementary","E","PK-5","4510 Faroe Place","Rockville","20853"],
   ["Whetstone Elementary","E","PK-5","19201 Thomas Farm Drive","Gaithersburg","20879"],
   ["White Oak Middle","M","6-8","12201 New Hampshire Avenue","Silver Spring","20904"],
   ["William B. Gibbs Jr. Elementary","E","PK-5","12615 Royal Crown Drive","Germantown","20876"],
   ["William H. Farquhar Middle","M","6-8","16915 Bachelor's Forest Road","Olney","20832"],
   ["William Tyler Page Elementary","E","PK-5","13400 Tamarack Road","Silver Spring","20904"],
   ["Wilson Wims Elementary","E","K-5","12520 Blue Sky Drive","Clarksburg","20871"],
   ["Winston Churchill High","H","9-12","11300 Gainsborough Road","Potomac","20854"],
   ["Wood Acres Elementary","E","K-5","5800 Cromwell Drive","Bethesda","20816"],
   ["Woodfield Elementary","E","K-5","24200 Woodfield Road","Gaithersburg","20882"],
   ["Woodlin Elementary","E","K-5","2101 Luzerne Avenue","Silver Spring","20910"],
   ["Wyngate Elementary","E","K-5","9300 Wadsworth Drive","Bethesda","20817"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=15",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=15"
 },
 "princegeorges":{
  "inc":false,
  "l":[
   ["Academy of Health Sciences at PGCC","H","9-12","301 Largo Road","Largo","20774"],
   ["Accokeek Academy","Q","K-8","14400 Berry Road","Accokeek","20607"],
   ["Adelphi Elementary","E","PK-5","9000 25th Avenue","Adelphi","20783"],
   ["Allenwood Elementary","E","PK-5","6300 Harley Lane","Temple Hills","20748"],
   ["Andrew Jackson Academy","Q","PK-8","3500 Regency Parkway","Forestville","20747"],
   ["Apple Grove Elementary","E","PK-5","7400 Bellefield Avenue","Fort Washington","20744"],
   ["Ardmore Elementary","E","PK-5","9301 Ardwick-Ardmore Road","Springdale","20774"],
   ["Arrowhead Elementary","E","PK-5","2300 Sansbury Road","Upper Marlboro","20772"],
   ["Avalon Elementary","E","PK-5","7302 Webster Lane","Fort Washington","20744"],
   ["Baden Elementary","E","PK-5","13601 Baden-Westwood Road","Brandywine","20613"],
   ["Barack Obama Elementary","E","PK-5","12700 Brooke Lane","Upper Marlboro","20772"],
   ["Barnaby Manor Elementary","E","PK-5","2411 Owens Road","Oxon Hill","20745"],
   ["Beacon Heights Elementary","E","PK-5","6929 Furman Parkway","Riverdale","20737"],
   ["Beltsville Academy","K","PK-8","4300 Wicomico Avenue","Beltsville","20705"],
   ["Benjamin D. Foulois Academy","Q","K-8","4601 Beauford Road","Suitland","20746"],
   ["Benjamin Stoddert Middle","M","6-8","2501 Olson Street","Temple Hills","20748"],
   ["Benjamin Tasker Middle","M","6-8","4901 Collington Road","Bowie","20715"],
   ["Berwyn Heights Elementary","E","K-5","6200 Pontiac Street","Berwyn Heights","20740"],
   ["Bladensburg Elementary","E","PK-5","4915 Annapolis Road","Bladensburg","20710"],
   ["Bladensburg High","H","9-12","4200 57th Avenue","Bladensburg","20710"],
   ["Bond Mill Elementary","E","K-5","16001 Sherwood Avenue","Laurel","20707"],
   ["Bowie High","H","9-12","15200 Annapolis Road","Bowie","20715"],
   ["Bradbury Heights Elementary","E","PK-5","1401 Glacier Avenue","Capitol Heights","20743"],
   ["Brandywine Elementary","E","1-5","14101 Brandywine Road","Brandywine","20613"],
   ["Buck Lodge Middle","M","6-8","2611 Buck Lodge Road","Adelphi","20783"],
   ["C. Elizabeth Rieg","W","K-12","15542 Peach Walker Drive","Mitchellville","20716",1],
   ["Calverton Elementary","E","PK-5","3400 Beltsville Road","Beltsville","20705"],
   ["Capitol Heights Elementary","E","PK-5","601 Suffolk Avenue","Capitol Heights","20743"],
   ["Carmody Hills Elementary","E","PK-5","401 Jadeleaf Avenue","Capitol Heights","20743"],
   ["Carole Highlands","E","PK-5","1610 Hannon Street","Takoma Park","20912"],
   ["Carrollton Elementary","E","PK-5","8300 Quintana Street","New Carrollton","20784"],
   ["Catherine T. Reed Elementary","E","PK-5","9501 Greenbelt Road","Lanham","20706"],
   ["Central High","H","9-12","200 Cabin Branch Road","Capitol Heights","20743"],
   ["Cesar Chavez Elementary","E","K-5","6609 Riggs Road","Hyattsville","20782"],
   ["Chapel Forge ECC","R","PK","12711 Milan Way","Bowie","20715"],
   ["Charles Carroll Middle","M","6-8","6130 Lamont Drive","New Carrollton","20784"],
   ["Charles Herbert Flowers High","H","9-12","10001 Ardwick-Ardmore Road","Springdale","20774"],
   ["Cherokee Lane Elementary","E","PK-5","2617 Buck Lodge Road","Hyattsville","20783"],
   ["Chesapeake Math and IT Public Charter","W","K-12"],
   ["Chesapeake Math and IT South Public Charter","W","K-12"],
   ["Chillum Elementary","E","PK-5","1420 Timber Ridge Lane","Hyattsville","20782"],
   ["Clinton Grove Elementary","E","PK-5","9420 Temple Hill Road","Clinton","20735"],
   ["Colin L Powell Academy","Q","PK-8","12200 Fort Washington Road","Fort Washington","20744"],
   ["College Park Academy","X","6-12","5751 Rivertech Court","Riverdale Park","20737"],
   ["Columbia Park Elementary","E","PK-5","1901 Kent Village Drive","Landover","20785"],
   ["Cool Spring Elementary","E","PK-5","8910 Riggs Road","Adelphi","20783"],
   ["Cooper Lane Elementary","E","PK-5","3817 Cooper Lane","Landover Hills","20784"],
   ["Cora L. Rice Elementary","E","PK-5","950 Nalley Road","Landover","20785"],
   ["Crossland High","H","9-12","6901 Temple Hill Road","Temple Hills","20748"],
   ["Deerfield Run Elementary","E","PK-5","13000 Laurel-Bowie Road","Laurel","20708"],
   ["District Heights Elementary","E","PK-5","2200 County Road","District Heights","20747"],
   ["Dodge Park Elementary","E","PK-5","3401 Hubbard Road","Landover","20785"],
   ["Dora Kennedy French Immersion","Q","K-8","9850 Good Luck Road","Seabrook","20706"],
   ["Doswell E. Brooks Elementary","E","PK-5","1301 Brooke Road","Capitol Heights","20743"],
   ["Dr. Henry A. Wise Jr. High","H","9-12","12650 Brooke Lane","Upper Marlboro","20772"],
   ["Drew-Freeman Middle","M","6-8","2600 Brooks Drive","Suitland","20746"],
   ["Duval High","H","9-12","9880 Good Luck Road","Lanham","20706"],
   ["Dwight D. Eisenhower Middle","M","6-8","13725 Briarwood Drive","Laurel","20708"],
   ["Edward M. Felegy Elementary","E","PK-5","6110 Editors Park Drive","Hyattsville","20782"],
   ["Eleanor Roosevelt High","H","9-12","7601 Hanover Parkway","Greenbelt","20770"],
   ["Ellen Ochoa Middle","M","6-8","5211 Flintridge Drive","Hyattsville","20784"],
   ["Ernest Everett Just Middle","M","6-8","1300 Campus Way North","Mitchellville","20721"],
   ["Fairmont Heights High","H","9-12","6501 Columbia Park Road","Landover","20785"],
   ["Flintstone Elementary","E","PK-5","800 Comanche Drive","Oxon Hill","20745"],
   ["Forest Heights Elementary","E","PK-5","200 Talbert Drive","Oxon Hill","20745"],
   ["Fort Foote Elementary","E","PK-5","8300 Oxon Hill Road","Fort Washington","20744"],
   ["Fort Washington Forest Elementary","E","PK-5","1300 Fillmore Road","Fort Washington","20744"],
   ["Frances R Fuchs ECC","R","PK","11011 Cherry Hill Road","Beltsville","20705"],
   ["Francis Scott Key Elementary","E","PK-5","2301 Scott Key Drive","District Heights","20747"],
   ["Francis T. Evans Elementary","E","PK-5","6720 Old Alexander Ferry Road","Clinton","20735"],
   ["Frederick Douglass High","H","9-12","8000 Croom Road","Upper Marlboro","20772"],
   ["Friendly High","H","9-12","10000 Allentown Road","Fort Washington","20744"],
   ["G. James Gholson Middle","M","6-8","900 Nalley Road","Landover","20785"],
   ["Gaywood Elementary","E","PK-5","6701 97th Avenue","Seabrook","20706"],
   ["Gladys Noon Spellman Elementary","E","PK-5","3324 64th Avenue","Cheverly","20785"],
   ["Glassmanor Elementary","E","PK-5","1011 Marcy Avenue","Oxon Hill","20745"],
   ["Glenarden Woods Elementary","E","2-5","7801 Glenarden Parkway","Glenarden","20706"],
   ["Glenn Dale Elementary","E","K-5","6700 Glenn Dale Road","Glenn Dale","20769"],
   ["Greenbelt Elementary","E","PK-5","66 Ridge Road","Greenbelt","20770"],
   ["Greenbelt Middle","M","6-8","6301 Breezewood Drive","Greenbelt","20770"],
   ["Gwynn Park High","H","9-12","13800 Brandywine Road","Brandywine","20613"],
   ["Gwynn Park Middle","M","6-8","8000 Dyson Road","Brandywine","20613"],
   ["H Winship Wheatley ECC","R","PK","8801 Ritchie Drive","Capitol Heights","20743"],
   ["Heather Hills Elementary","E","2-5","12605 Heming Lane","Bowie","20716"],
   ["High Bridge","E","K-5","7011 High Bridge Road","Bowie","20720"],
   ["High Point High","H","9-12","3601 Powder Mill Road","Beltsville","20705"],
   ["Highland Park","E","PK-5","6501 Lowland Drive","Landover","20785"],
   ["Hillcrest Heights Elementary","E","PK-5","4305 22nd Place","Temple Hills","20748"],
   ["Hollywood Elementary","E","PK-5","9811 49th Avenue","College Park","20740"],
   ["Howard B. Owens Science Center","Q","PK-12","9601 Greenbelt Road","Lanham","20706",1],
   ["Hyattsville Elementary","E","PK-5","7501 Adelphi Road","Hyattsville","20782"],
   ["Hyattsville Middle","M","6-8","6001 42nd Avenue","Hyattsville","20781"],
   ["Imagine Andrews Public Charter","Q","K-8","4701 San Antonio Boulevard","Joint Base Andrews","20762"],
   ["Imagine Foundations at Leeland PCS","Q","K-8","14111 Oak Grove Road","Upper Marlboro","20774"],
   ["Imagine Foundations at Morningside PCS","Q","K-8","6900 Ames Street","Morningside","20746"],
   ["Imagine Lincoln PCS","Q","K-8","4207 Norcross Street","Temple Hills","20748"],
   ["Incarcerated Youth Center (JACS)","H"],
   ["Indian Queen Elementary","E","PK-5","9551 Fort Foote Road","Fort Washington","20744"],
   ["International High School @ Langley Park","H","9-12","5150 Annapolis Road","Bladensburg","20710"],
   ["International High School @ Largo","H","9-12","505 Largo Road","Largo","20774"],
   ["J. Frank Dent Elementary","E","PK-5","2700 Corning Avenue","Fort Washington","20744"],
   ["James E. Duckworth","W","K-12","2500 Kenmoor Drive","Landover","20785",1],
   ["James H. Harrison Elementary","E","PK-5","13200 Larchdale Road","Laurel","20708"],
   ["James Madison Middle","M","6-8","7300 Woodyard Road","Upper Marlboro","20772"],
   ["James McHenry Elementary","E","PK-5","8909 McHenry Lane","Lanham","20706"],
   ["James Ryder Randall ECC","R","PK","5410 Kirby Road","Clinton","20735"],
   ["James Ryder Randall Elementary","E","K-5","5410 Kirby Road","Clinton","20735"],
   ["John H. Bayne Elementary","E","PK-5","7010 Walker Mill Road","Capitol Heights","20743"],
   ["John Hanson Montessori","K","PK-8","12500 Fort Washington Road","Fort Washington","20744"],
   ["Judge Sylvania W. Woods Sr. Elementary","E","PK-5","3000 Church Street","Glenarden","20706"],
   ["Judith P. Hoyer Montessori","K","PK-8","929 Hill Road","Landover","20785"],
   ["Kenilworth Elementary","E","K-5","12520 Kembridge Drive","Bowie","20715"],
   ["Kenmoor Early Childhood Center","R","PK","3211 82nd Avenue","Landover","20785"],
   ["Kenmoor Middle","M","6-8","2500 Kenmoor Drive","Landover","20785"],
   ["Kettering Elementary","E","PK-5","11000 Layton Street","Upper Marlboro","20772"],
   ["Kettering Middle","M","6-8","65 Herrington Drive","Upper Marlboro","20774"],
   ["Kingsford Elementary","E","PK-5","1401 Enterprise Road","Mitchellville","20721"],
   ["Lake Arbor Elementary","E","PK-5","10205 Lake Arbor Way","Mitchellville","20721"],
   ["Lamont Elementary","E","PK-5","7101 Good Luck Road","New Carrollton","20784"],
   ["Langley Park-McCormick Elementary","E","PK-5","8201 15th Avenue","Hyattsville","20783"],
   ["Largo High","H","9-12","505 Largo Road","Upper Marlboro","20772"],
   ["Laurel Elementary","E","PK-5","516 Montgomery Street","Laurel","20707"],
   ["Laurel High","H","9-12","8000 Cherry Lane","Laurel","20707"],
   ["Legends Public Charter School","Q","K-8","9700 Philadelphia Court","Lanham","20706"],
   ["Lewisdale Elementary","E","PK-5","2400 Banning Place","Hyattsville","20783"],
   ["Longfields Elementary","E","PK-5","3300 Newkirk Avenue","Forestville","20747"],
   ["Magnolia Elementary","E","PK-5","8400 Nightingale Drive","Lanham","20706"],
   ["Margaret Brent Elementary","E","PK-5","5816 Lamont Terrace","New Carrollton","20784"],
   ["Marlton Elementary","E","PK-5","8506 Old Colony South Drive","Upper Marlboro","20772"],
   ["Martin Luther King Jr. Middle","M","6-8","4545 Ammendale Road","Beltsville","20705"],
   ["Mary Harris \"Mother\" Jones Elementary","E","PK-5","2405 Tecumseh Street","Adelphi","20783"],
   ["Mattaponi Elementary","E","K-5","11701 Duley Station Road","Upper Marlboro","20772"],
   ["Maya Angelou French Immersion","Q","K-8","2000 Callaway Street","Temple Hills","20748"],
   ["Melwood Elementary","E","K-5","7100 Woodyard Road","Upper Marlboro","20772"],
   ["Montpelier Elementary","E","PK-5","9200 Muirkirk Road","Laurel","20708"],
   ["Mt Rainier Elementary","E","PK-5","4011 32nd Street","Mount Rainier","20712"],
   ["Nicholas Orem Middle","M","6-8","6100 Editors Park Drive","Hyattsville","20782"],
   ["Non-Traditional Program Middle","O","6-8","2001 Shadyside Avenue","Suitland","20746",1],
   ["Non-Traditional Program North","O","9-12","2112 Church Road","Bowie","20716",1],
   ["Non-Traditional Program South","O","9-12","9400 Surratts Road","Cheltenham","20623",1],
   ["North Forestville Elementary","E","PK-5","2311 Ritchie Road","Forestville","20747"],
   ["Northview Elementary","E","PK-5","3700 Northview Drive","Bowie","20716"],
   ["Northwestern High","H","9-12","7000 Adelphi Road","Hyattsville","20782"],
   ["Oaklands Elementary","E","PK-5","13710 Laurel-Bowie Road","Laurel","20708"],
   ["Online Campus Academy","O","7-12","","","",1],
   ["Overlook Elementary","E","PK-5","3298 Curtis Drive","Temple Hills","20748"],
   ["Oxon Hill Elementary","E","PK-5","7701 Livingston Road","Oxon Hill","20745"],
   ["Oxon Hill High","H","9-12","6701 Leyte Drive","Oxon Hill","20745"],
   ["Oxon Hill Middle","M","6-8","9570 Fort Foote Road","Fort Washington","20744"],
   ["Paint Branch Elementary","E","PK-5","5101 Pierce Avenue","College Park","20740"],
   ["Panorama Elementary","E","PK-5","2002 Callaway Street","Temple Hills","20748"],
   ["Parkdale High","H","9-12","6001 Good Luck Road","Riverdale","20737"],
   ["Patuxent Elementary","E","PK-5","4410 Bishopmill Drive","Upper Marlboro","20772"],
   ["Perrywood Elementary","E","K-5","501 Watkins Park Drive","Largo","20774"],
   ["Phyllis E. Williams Elementary","E","K-5","9601 Prince Place","Upper Marlboro","20774"],
   ["Pointer Ridge Elementary","E","K-5","1110 Parkington Lane","Bowie","20716"],
   ["Port Towns Elementary","E","PK-5","4351 58th Avenue","Bladensburg","20710"],
   ["Potomac High","H","9-12","5211 Boydell Avenue","Oxon Hill","20745"],
   ["Prekindergarten Offsites","R"],
   ["Princeton Elementary","E","PK-5","6101 Baxter Drive","Suitland","20746"],
   ["Ridgecrest Elementary","E","PK-5","6120 Riggs Road","Hyattsville","20783"],
   ["Riverdale Elementary","E","PK-5","5006 Riverdale Road","Riverdale","20737"],
   ["Robert Frost Elementary","E","K-5","7910 Scott Drive","Landover","20785"],
   ["Robert Goddard Montessori","K","PK-8","9850 Good Luck Road","Seabrook","20706"],
   ["Robert R. Gray","P","PK-8","4949 Addison Road","Capitol Heights","20743"],
   ["Rockledge Elementary","E","PK-5","7701 Laurel-Bowie Road","Bowie","20715"],
   ["Rogers Heights Elementary","E","PK-5","4301 58th Avenue","Bladensburg","20710"],
   ["Rosa L. Parks Elementary","E","PK-5","6111 Ager Road","Hyattsville","20782"],
   ["Rosaryville Elementary","E","PK-5","9925 Rosaryville Road","Upper Marlboro","20772"],
   ["Samuel Chase Elementary","E","PK-5","5700 Fisher Road","Temple Hills","20748"],
   ["Samuel Ogle Middle","M","6-8","4111 Chelmont Lane","Bowie","20715"],
   ["Samuel P. Massie Academy","K","PK-8","3301 Regency Parkway","Forestville","20747"],
   ["Scotchtown Hills Elementary","E","PK-5","15950 Dorset Road","Laurel","20707"],
   ["Seabrook Elementary","E","PK-5","6001 Seabrook Road","Seabrook","20706"],
   ["Seat Pleasant Elementary","E","PK-5","6411 G Street","Capitol Heights","20743"],
   ["Sonia Sotomayor at Adelphi Middle","M","6-8","8820 Riggs Road","Adelphi","20783"],
   ["Springhill Lake Elementary","E","PK-5","8950 Edmonston Road","Greenbelt","20770"],
   ["Stephen Decatur Middle","M","6-8","8200 Pinewood Drive","Clinton","20735"],
   ["Suitland Elementary","E","PK-5","4650 Towne Park Road","Suitland","20746"],
   ["Suitland High","H","9-12","5200 Silver Hill Road","Forestville","20747"],
   ["Surrattsville High","H","9-12","6101 Garden Drive","Clinton","20735"],
   ["Tayac Elementary","E","PK-5","8600 Allentown Road","Fort Washington","20744"],
   ["Templeton Elementary","E","PK-5","6001 Carters Lane","Riverdale","20737"],
   ["Thomas G. Pullen","Q","K-8","700 Brightseat Road","Landover","20785"],
   ["Thomas Johnson Middle","M","6-8","5401 Barker Place","Lanham","20706"],
   ["Thomas S. Stone Elementary","E","PK-5","4500 34th Street","Mount Rainier","20712"],
   ["Thurgood Marshall Middle","M","6-8","4909 Brinkley Road","Temple Hills","20748"],
   ["Tulip Grove Elementary","E","K-5","2909 Trainor Lane","Bowie","20715"],
   ["University Park Elementary","E","PK-5","4315 Underwood Street","Hyattsville","20782"],
   ["Valley View Elementary","E","PK-5","5500 Danby Avenue","Oxon Hill","20745"],
   ["Vansville Elementary","E","PK-5","6813 Ammendale Road","Beltsville","20705"],
   ["Waldon Woods Elementary","E","PK-5","10301 Thrift Road","Clinton","20735"],
   ["Walker Mill Middle","M","6-8","800 Karen Boulevard","Capitol Heights","20743"],
   ["Whitehall Elementary","E","K-5","3901 Woodhaven Lane","Bowie","20715"],
   ["William Beanes Elementary","E","PK-5","5108 Dianna Drive","Suitland","20746"],
   ["William Paca Elementary","E","PK-5","7801 Sheriff Road","Landover","20785"],
   ["William Schmidt Environmental Center","E","","","","",1],
   ["William W. Hall Academy","K","PK-8","5200 Marlboro Pike","Capitol Heights","20743"],
   ["William Wirt Middle","M","6-8","6200 Tuckerman Street","Riverdale","20737"],
   ["Woodmore Elementary","E","PK-5","3501 Moylan Drive","Bowie","20715"],
   ["Woodridge Elementary","E","PK-5","5001 Flintridge Drive","Hyattsville","20784"],
   ["Yorktown Elementary","E","K-5","7301 Race Track Road","Bowie","20715"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=16",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=16"
 },
 "queenannes":{
  "inc":false,
  "l":[
   ["ARISE Academy","H","","671 Romancoke Road","Stevensville","21666",1],
   ["Bayside Elementary School","E","3-5","301 Church Street","Stevensville","21666"],
   ["Centreville Elementary School","E","PK-2","213 Homewood Avenue","Centreville","21617"],
   ["Centreville Middle School","M","6-8","231 Ruthsburg Road","Centreville","21617"],
   ["Church Hill Elementary School","E","PK-4","631 Main Street","Church Hill","21623"],
   ["Grasonville Elementary School","E","PK-5","5435 Main Street","Grasonville","21638"],
   ["Kennard Elementary School","E","3-5","420 Little Kidwell Avenue","Centreville","21617"],
   ["Kent Island Elementary School","E","PK-2","110 Elementary Way","Stevensville","21666"],
   ["Kent Island High School","H","9-12","900 Love Point Road","Stevensville","21666"],
   ["Matapeake Elementary School","E","PK-5","651 Romancoke Road","Stevensville","21666"],
   ["Matapeake Middle School","M","6-8","671 Romancoke Road","Stevensville","21666"],
   ["Queen Anne's County High School","H","9-12","125 Ruthsburg Road","Centreville","21617"],
   ["Stevensville Middle School","M","6-8","610 Main Street","Stevensville","21666"],
   ["Sudlersville Elementary School","E","PK-4","300 South Church Street","Sudlersville","21668"],
   ["Sudlersville Middle School","G","5-8","600 Charles Street","Sudlersville","21668"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=17",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=17"
 },
 "somerset":{
  "inc":false,
  "l":[
   ["Carter G Woodson Elementary","E","PK-5","281A Woodson School Road","Crisfield","21817"],
   ["Crisfield Academy and High School","Y","8-12","210 North Somerset Avenue","Crisfield","21817"],
   ["Deal Island School","E","PK-5","23275 Lola Wheatley Road","Deal Island","21821"],
   ["Ewell Elementary","P","PK-6","4005 Smith Island Road","Ewell","21824"],
   ["Greenwood Elementary School","E","2-5","11412 Dryden Road","Princess Anne","21853"],
   ["Princess Anne Elementary School","E","PK-1","11576 Lankford Street","Princess Anne","21853"],
   ["Somerset 6/7 Intermediate School","M","6-7","7970 Tawes Campus Drive","Westover","21871"],
   ["Somerset County Technical High School","H","9-12","7994 Tawes Campus Drive","Westover","21871"],
   ["Washington Academy and High School","Y","8-12","10902 Old Princess Anne Road","Princess Anne","21853"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=19",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=19"
 },
 "stmarys":{
  "inc":false,
  "l":[
   ["Benjamin Banneker Elementary","E","PK-5","27180 Point Lookout Road","Loveville","20656"],
   ["Captain Walter Francis Duke Elementary","E","PK-5","23595 Hayden Farm Lane","Leonardtown","20650"],
   ["Chesapeake Public Charter","Q","K-8","20945 Great Mills Road","Lexington Park","20653"],
   ["Chopticon High","H","9-12","25390 Colton Point Road","Morganza","20660"],
   ["Dr. James A. Forrest Career and Technology Center","H","9-12","24005 Point Lookout Road","Leonardtown","20650",1],
   ["Dynard Elementary","E","PK-5","23510 Bushwood Road","Chaptico","20621"],
   ["Esperanza Middle","M","6-8","22790 Maple Road","Lexington Park","20653"],
   ["Evergreen Elementary","E","PK-5","43765 Evergreen Way","California","20619"],
   ["George Washington Carver Elementary","E","PK-5","46155 Carver School Boulevard","Great Mills","20634"],
   ["Great Mills High","H","9-12","21130 Great Mills Road","Great Mills","20634"],
   ["Green Holly Elementary","E","PK-5","46060 Millstone Landing Road","Lexington Park","20653"],
   ["Greenview Knolls Elementary","E","PK-5","45711 Military Lane","Great Mills","20634"],
   ["Hollywood Elementary","E","PK-5","44345 Joy Chapel Road","Hollywood","20636"],
   ["Leonardtown Elementary","E","PK-5","22885 Duke Street","Leonardtown","20650"],
   ["Leonardtown High","H","9-12","23995 Point Lookout Road","Leonardtown","20650"],
   ["Leonardtown Middle","M","6-8","24015 Point Lookout Road","Leonardtown","20650"],
   ["Lettie Marshall Dent Elementary","E","PK-5","37840 New Market Turner Road","Mechanicsville","20659"],
   ["Lexington Park Elementary","E","PK-5","46763 Shangri-La Drive","Lexington Park","20653"],
   ["Margaret Brent Middle","M","6-8","29675 Point Lookout Road","Mechanicsville","20659"],
   ["Mechanicsville Elementary","E","K-5","28585 Three Notch Road","Mechanicsville","20659"],
   ["Oakville Elementary","E","PK-5","26410 Three Notch Road","Mechanicsville","20659"],
   ["Park Hall Elementary","E","PK-5","20343 Hermanville Road","Park Hall","20667"],
   ["Piney Point Elementary","E","PK-5","44550 Tall Timbers Road","Tall Timbers","20690"],
   ["Ridge Elementary","E","PK-5","49430 Airedele Road","Ridge","20680"],
   ["Spring Ridge Middle","M","6-8","19856 Three Notch Road","Lexington Park","20653"],
   ["Town Creek Elementary","E","K-5","45805 Dent Drive","Lexington Park","20653"],
   ["Virtual Academy","O"],
   ["White Marsh Elementary","E","K-5","29090 Thompson Corner Road","Mechanicsville","20659"]
  ],
  "s":"https://www.smcps.org/schools",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=18"
 },
 "talbot":{
  "inc":false,
  "l":[
   ["Chapel District Elementary","E","PK-5","11430 Cordova Road","Cordova","21625"],
   ["Easton Elementary","E","PK-5","307 Glenwood Avenue","Easton","21601"],
   ["Easton High","H","9-12","723 Mecklenburg Avenue","Easton","21601"],
   ["Easton Middle","M","6-8","201 Peachblossum Road","Easton","21601"],
   ["St. Michaels Elementary","E","PK-5","100 Seymour Avenue","St. Michaels","21663"],
   ["St. Michaels Middle/High School","X","6-12","200 Seymour Avenue","St. Michaels","21663"],
   ["Tilghman Elementary","E","PK-5","21374 Foster Avenue","Tilghman","21671"],
   ["White Marsh Elementary","E","PK-5","4322 Lovers Lane","Trappe","21673"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=20",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=20"
 },
 "washington":{
  "inc":true,
  "l":[
   ["Academy for Blended Learning Education (ABLE)","E","1-5","","","",1],
   ["Barbara Ingram School for the Arts","H","9-12","7 South Potomac Street","Hagerstown","21740"],
   ["Bester Elementary","E","PK-5","385 Mill Street","Hagerstown","21740"],
   ["Boonsboro Elementary","E","PK-5","5 Campus Avenue","Boonsboro","21713"],
   ["Boonsboro High","H","9-12","10 Campus Avenue","Boonsboro","21713"],
   ["Boonsboro Middle","M","6-8","1 J H Wade Drive","Boonsboro","21713"],
   ["Boyd J. Michael III Technical High School","H","10-12","50 West Oak Ridge Drive","Hagerstown","21740"],
   ["Cascade Elementary","E","PK-5","14519 Pennersville Road","Cascade","21719"],
   ["Clear Spring Elementary","E","PK-5","12627 Broadfording Road","Clear Spring","21722"],
   ["Clear Spring High","H","9-12","12630 Broadfording Road","Clear Spring","21722"],
   ["Clear Spring Middle","M","6-8","12628 Broadfording Road","Clear Spring","21722"],
   ["E. Russell Hicks Middle","M","6-8","1321 South Potomac Street","Hagerstown","21740"],
   ["Eastern Elementary","E","3-5","1320 Yale Drive","Hagerstown","21742"],
   ["Emma K. Doub Elementary","E","PK-5","1221 South Potomac Street","Hagerstown","21740"],
   ["Evening High School","H"],
   ["Fountain Rock Elementary","E","PK-5","17145 Lappans Road","Hagerstown","21740"],
   ["Fountaindale Elementary","E","PK-5","901 Northern Avenue","Hagerstown","21742"],
   ["Greenbrier Elementary","E","PK-5","21222 San Mar Road","Boonsboro","21713"],
   ["Hancock Elementary","E","PK-5","290 West Main Street","Hancock","21750"],
   ["Hancock Middle Senior High","X","6-12","289 West Main Street","Hancock","21750"],
   ["Hickory Elementary","E","PK-5","11101 Hickory School Road","Williamsport","21795"],
   ["InnovatED Learning Center","X","6-12","40 West Oak Ridge Drive","Hagerstown","21740",1],
   ["Jonathan Hager Elementary","E","PK-5","12615 Sedgwick Way","Hagerstown","21740"],
   ["Lincolnshire Elementary","E","PK-5","17545 Lincolnshire Road","Hagerstown","21740"],
   ["Marshall Street School/Job Development Program","V","PK-12","1350 Marshall Street","Hagerstown","21740",1],
   ["Maugansville Elementary","E","PK-5","18023 Maugans Avenue","Maugansville","21767"],
   ["North Hagerstown High","H","9-12","1200 Pennsylvania Avenue","Hagerstown","21742"],
   ["Northern Middle","M","6-8","701 Northern Avenue","Hagerstown","21742"],
   ["Old Forge Elementary","E","PK-5","21615 Old Forge Road","Hagerstown","21742"],
   ["Pangborn Elementary","E","PK-5","195 Pangborn Boulevard","Hagerstown","21740"],
   ["Paramount Elementary","E","PK-5","19410 Longmeadow Road","Hagerstown","21742"],
   ["Pleasant Valley Elementary","E","PK-5","1707 Rohrorsville Road","Knoxville","21758"],
   ["Potomac Heights Elementary","E","PK-5","301 East Magnolia Avenue","Hagerstown","21742"],
   ["Rockland Woods Elementary","E","PK-5","18201 Rockland Drive","Hagerstown","21740"],
   ["Ruth Ann Monroe Primary Elementary","E","PK-2","1311 Yale Drive","Hagerstown","21742"],
   ["Sharpsburg Elementary","E","PK-5","17525 Shepherdstown Pike","Sharpsburg","21782"],
   ["Smithsburg Elementary","E","PK-5","67 North Main Street","Smithsburg","21783"],
   ["Smithsburg High","H","9-12","66 North Main Street","Smithsburg","21783"],
   ["Smithsburg Middle","M","6-8","68 North Main Street","Smithsburg","21783"],
   ["South Hagerstown High","H","9-12","1101 South Potomac Street","Hagerstown","21740"],
   ["Springfield Middle","M","6-8","334 Sunset Avenue","Williamsport","21795"],
   ["Thomas J. Garner Elementary","E","PK-5","1323 Salem Avenue","Hagerstown","21740"],
   ["Western Heights Middle","M","6-8","1300 Marshall Street","Hagerstown","21740"],
   ["Williamsport Elementary","E","PK-5","1 South Clifton Drive","Williamsport","21795"],
   ["Williamsport High","H","9-12","5 South Clifton Drive","Williamsport","21795"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=21",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=21"
 },
 "wicomico":{
  "inc":true,
  "l":[
   ["Beaver Run School","E","PK-2","31481 Old Ocean City Road","Salisbury","21804"],
   ["Bennett Middle","M","6-8","532 South Division Street","Fruitland","21826"],
   ["Charles H. Chipman Elementary","E","PK-1","711 Lake Street","Salisbury","21801"],
   ["Choices Academy","O","","502 Calloway Street","Salisbury","21801",1],
   ["Delmar Elementary","E","PK-4","811 South 2nd Street","Delmar","21875"],
   ["East Salisbury Elementary","E","3-5","1201 Old Ocean City Road","Salisbury","21804"],
   ["Fruitland Intermediate Elementary","E","3-5","208 West Main Street","Fruitland","21826"],
   ["Fruitland Primary Elementary","E","PK-2","301 North Division Street","Fruitland","21826"],
   ["Glen Avenue School","E","2-5","1615 Glen Avenue","Salisbury","21804"],
   ["James M. Bennett High","H","9-12","300 East College Avenue","Salisbury","21804"],
   ["Mardela Middle & High","X","6-12","24940 Delmar Road","Mardela Springs","21837"],
   ["North Salisbury Elementary","E","3-5","1213 Emerson Avenue","Salisbury","21801"],
   ["Northwestern Elementary","E","PK-5","9975 Sharptown Road","Mardela Springs","21837"],
   ["Parkside High","H","9-12","1015 Beaglin Park Drive","Salisbury","21804"],
   ["Pemberton Elementary","E","PK-5","1300 Pemberton Drive","Salisbury","21801"],
   ["Pinehurst Elementary","E","PK-5","520 South Pinehurst Avenue","Salisbury","21801"],
   ["Pittsville Elementary & Middle","F","4-8","34404 Old Ocean City Road","Pittsville","21850"],
   ["Prince Street School","E","PK-5","400 Prince Street","Salisbury","21804"],
   ["Salisbury Middle","M","6-8","607 Morris Street","Salisbury","21801"],
   ["West Salisbury Elementary","E","PK-2","1321 West Road","Salisbury","21801"],
   ["Westside Intermediate Elementary","E","2-5","8000 Quantico Road","Hebron","21830"],
   ["Westside Primary Elementary","E","PK-1","6046 Quantico Road","Quantico","21856"],
   ["Wicomico County Evening High","H"],
   ["Wicomico High","H","9-12","201 Long Avenue","Salisbury","21804"],
   ["Wicomico Middle","M","6-8","635 East Main Street","Salisbury","21804"],
   ["Willards Elementary","E","PK-3","36161 Richland Road","Willards","21874"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=22",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=22"
 },
 "worcester":{
  "inc":false,
  "l":[
   ["Berlin Intermediate Elementary","E","5-6","309 Franklin Avenue","Berlin","21811"],
   ["Buckingham Elementary","E","PK-4","100 Buckingham Road","Berlin","21811"],
   ["Cedar Chapel Special School","V","K-12","510 Coulbourne Lane","Snow Hill","21863",1],
   ["Ocean City Elementary","E","PK-4","12828 Center Drive","Ocean City","21842"],
   ["Pocomoke Elementary","E","PK-3","2119 Pocomoke Beltway","Pocomoke City","21851"],
   ["Pocomoke High","H","9-12","1817 Old Virginia Road","Pocomoke City","21851"],
   ["Pocomoke Middle","F","4-8","800 Eighth Street","Pocomoke City","21851"],
   ["Showell Elementary","E","PK-4","11318 Showell School Road","Berlin","21811"],
   ["Snow Hill Elementary","E","PK-3","515 Coulbourne Lane","Snow Hill","21863"],
   ["Snow Hill High","H","9-12","305 South Church Street","Snow Hill","21863"],
   ["Snow Hill Middle","F","4-8","522 Coulbourne Lane","Snow Hill","21863"],
   ["Stephen Decatur High","H","9-12","9913 Seahawk Road","Berlin","21811"],
   ["Stephen Decatur Middle","M","7-8","9815 Seahawk Road","Berlin","21811"],
   ["Worcester Technical High School","H","9-12","6290 Worcester Highway","Newark","21841"]
  ],
  "s":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=23",
  "r":"https://reportcard.msde.maryland.gov/SchoolsList/Index?l=23"
 }
};
/* ZIP codes that also cover part of another school system: 2020 Census ZIP areas on the Maryland Department of Planning county maps */
const PRINCIPALS={
 "charles":{
  "from":"Each school's Administrative Team page","url":"https://www.ccboe.com/","checked":"December 2026",
  "names":{
   "Arthur Middleton Elementary School":"Nicole|Hawkins",
   "Benjamin Stoddert Middle School":"Marquelle|Peavy",
   "Berry Elementary School":"LeighAnn|McLaud",
   "Billingsley Elementary School":"Jennifer|Pangborn",
   "C. Paul Barnhart Elementary School":"Caroline|Burke",
   "Daniel of St. Thomas Jenifer Elementary School":"LaZedrick|Jemison",
   "Dr. Gustavus Brown Elementary School":"Kayla|Hawkins",
   "Dr. James Craik Elementary School":"Jason|Deihl",
   "Dr. Samuel A. Mudd Elementary School":"Portia|Parker",
   "Dr. Thomas L. Higdon Elementary School":"Jennifer|Posey",
   "Eva Turner Elementary School":"Courtney|Gandee",
   "F.B. Gwynn Educational Center":"Todd|Wonderling",
   "Gale-Bailey Elementary School":"R. Demetri|Sermons",
   "Glymont Middle School":"Orlena|Whatley",
   "Henry E. Lackey High School":"Cheryl K.|Davis",
   "Indian Head Elementary School":"Shane|Blandford",
   "J.C. Parks Elementary School":"Hughes|Valmond",
   "J.P. Ryon Elementary School":"Nicholas|Adam",
   "John Hanson Middle School":"Benjamin|Kohlhorst",
   "La Plata High School":"Douglass|Dolan",
   "Malcolm Elementary School":"Scott|Hangey",
   "Margaret J. Thornton Elementary School":"Brian|King",
   "Mary B. Neal Elementary School":"Michael|Hoffman",
   "Mary H. Matula Elementary School":"Davita|Itsuokor",
   "Mattawoman Middle School":"Anthony|Carroll",
   "Matthew Henson Middle School":"Christina|Caballero",
   "Maurice J. McDonough High School":"Darnell|Russell",
   "Milton M. Somers Middle School":"Gary|Lesko",
   "Mt. Hope/Nanjemoy Elementary School":"Louis|D'Ambrosio",
   "North Point High School":"Daniel|Kaple",
   "Piccowaxen Middle School":"Wualanda|Thenstead",
   "Robert D. Stethem Educational Center":"Corey|Dobbins",
   "St. Charles High School":"Robert L.|Griffiths",
   "T.C. Martin Elementary School":"Ethel|Hosendorf",
   "Theodore G. Davis Middle School":"Tammika|Little",
   "Thomas Stone High School":"Shanif|Pearl",
   "Walter J. Mitchell Elementary School":"Diedra|Barnett",
   "Westlake High School":"Dana|Smoot",
   "William A. Diggs Elementary School":"Benjamin|Harrington",
   "William B. Wade Elementary School":"Tangela|Scales"
  }
 },
 "frederick":{
  "from":"FCPS schools page","url":"https://www.fcps.org/schools","checked":"December 2026",
  "names":{
   "Ballenger Creek Elementary School":"Jonathan|Davis",
   "Ballenger Creek Middle School":"Jay|Schill",
   "Blue Heron Elementary School":"Shawn|Miller",
   "Brunswick Elementary School":"Kimberly|Mazaleski",
   "Brunswick High School":"Eric|Schwarzenegger",
   "Brunswick Middle School":"Everett|Warren",
   "Butterfly Ridge Elementary School":"Jason|Anderson",
   "Career & Technology Center":"Michael|Concepcion",
   "Carroll Creek Montessori Public Charter School":"Jay|Scheurle",
   "Carroll Manor Elementary School":"Danielle|Jacobs",
   "Catoctin High School":"Jennifer|Clements",
   "Centerville Elementary School":"Karen|Hopson",
   "Crestwood Middle School":"Janine|Smith",
   "Deer Crossing Elementary School":"Destinie|Hartman",
   "Emmitsburg Elementary School":"Mary Beth|Smith",
   "Frederick Classical Charter School":"Scott|Conroy",
   "Frederick County Virtual School":"Michael|Watson",
   "Frederick High School":"Sheri|Murphy",
   "Glade Elementary School":"Stanimira|Ivanova",
   "Governor Thomas Johnson High School":"Tracey|Kibler",
   "Governor Thomas Johnson Middle School":"Joshua|Work",
   "Green Valley Elementary School":"Lana|Dayhoff",
   "Heather Ridge School":"Danny|Rumpf",
   "Hillcrest Elementary School":"Troy|Barnes",
   "Kemptown Elementary School":"Marc|Clausen",
   "Lewistown Elementary School":"Melissa|Burton",
   "Liberty Elementary School":"Katie|Wolfensberger",
   "Lincoln Elementary School":"Michele|Baisey",
   "Linganore Creek Elementary School":"Eric|Rhodes",
   "Linganore High School":"Michael|Dillman",
   "Middletown Elementary School":"Matthew|McVay",
   "Middletown High School":"Bernard|Quesada",
   "Middletown Middle School":"Brianna|Zeoli",
   "Middletown Primary School":"Laura|Davidson",
   "Monocacy Elementary School":"Amy|Routzahn",
   "Monocacy Middle School":"Reggie|Gunter",
   "Monocacy Valley Montessori School":"Amy|Dorman",
   "Myersville Elementary School":"Dana|Austin",
   "New Market Elementary School":"Steven|Lockard",
   "New Market Middle School":"Beth Ann|Miller",
   "New Midway/Woodsboro Elementary School":"Kimberly|Clifford",
   "North Frederick Elementary School":"Tracy|Poquette",
   "Oakdale Elementary School":"Leigh|Warren",
   "Oakdale High School":"William|Caulfield",
   "Oakdale Middle School":"Brandy|Brown",
   "Orchard Grove Elementary School":"Kim|Robertson",
   "Parkway Elementary School":"John|Ridenour",
   "Rock Creek School":"Jaime|Manahan",
   "Sabillasville Environmental School":"Sheena|Talley",
   "Spring Ridge Elementary School":"Jason|Bowser",
   "SUCCESS Academy":"Tracy|Jaramillo",
   "Sugarloaf Elementary School":"Christy|Moore",
   "Thurmont Elementary School":"Karl|Williams",
   "Thurmont Middle School":"Paul|Fer",
   "Thurmont Primary School":"Amber|James",
   "Tuscarora Elementary School":"Carmen|Working",
   "Tuscarora High School":"Lisa|Smith",
   "Twin Ridge Elementary School":"Heather|Hobbs",
   "Urbana Elementary School":"Tracy|Hilliard",
   "Urbana High School":"Donna|Clabaugh",
   "Urbana Middle School":"Drew|Kibler",
   "Valley Elementary School":"Mike|Telemeco",
   "Walkersville Elementary School":"Christina|McKeever",
   "Walkersville High School":"David|Franceschina",
   "Walkersville Middle School":"Trese|Suter",
   "Waverley Elementary School":"Julie|Ivins",
   "West Frederick Middle School":"Maggie|Gilgallon-Joyce",
   "Whittier Elementary School":"Lorcán|ÓhEithir",
   "Windsor Knolls Middle School":"Brian|Vasquenza",
   "Wolfsville Elementary School":"John|Veronie",
   "Yellow Springs Elementary School":"Hannah|Feldman"
  }
 },
 "garrett":{
  "from":"GCPS staff directory","url":"https://www.gcps.net/","checked":"December 2026",
  "names":{
   "Accident Elementary":"Jessica|Fratz",
   "Broad Ford Elementary":"Rachel|Wise",
   "Crellin Elementary":"Dana|McCauley",
   "Friendsville Elementary":"Heather|Roth",
   "Grantsville Elementary":"Mitchell|Hall",
   "Northern Garrett High School":"David|Yoder",
   "Route 40 Elementary":"Jacqueline|Hawkins",
   "Southern Garrett High School":"Ryan|Wolf",
   "Swan Meadow School":"Erica|Foley",
   "Yough Glades Elementary":"Anne|Ross"
  }
 },
 "harford":{
  "from":"HCPS School List 2026 to 2027, effective November 16, 2026","url":"https://www.hcps.org/aboutus/schooldirectory.aspx","checked":"December 2026",
  "names":{
   "Aberdeen High":"Erica M.|Harris",
   "Aberdeen Middle":"Marc|Manzo",
   "Abingdon Elementary":"Stacey|Gerringer",
   "Bakerfield Elementary":"Tara|Sample",
   "Bel Air Elementary":"Katie L.|Scharpf",
   "Bel Air High":"Robert J.|DeLeva",
   "Bel Air Middle":"Laura R.|Silk",
   "C. Milton Wright High":"Bryan E.|Pawlicki",
   "Church Creek Elementary":"Kori|Yekstat",
   "Churchville Elementary":"Stephanie|Barnes",
   "Darlington Elementary":"Danielle|O'Neill",
   "Deerfield Elementary":"Meridith A.|Dunlap",
   "Dublin Elementary":"Stacey|McCord",
   "Edgewood Elementary":"Emily|Heisey",
   "Edgewood High":"Sandra J.|McMichael",
   "Edgewood Middle":"Monisha J.|Thomas",
   "Emmorton Elementary":"Zachary S.|Greenbaum",
   "Fallston High":"Joseph M.|Collins",
   "Fallston Middle School":"Joanne C.|Frailer",
   "Forest Hill Elementary":"Cheryl|Shaw",
   "Forest Lakes Elementary":"Kelly|Sayre",
   "Fountain Green Elementary":"Mary Ann|Clinton",
   "George D. Lisby Elementary at Hillsdale":"Caitlin|Sieracki",
   "Halls Cross Roads Elementary":"Karen|Jankowiak",
   "Harford Academy at Campus Hills":"Randy|Geyer",
   "Harford Technical High":"Erin|Mock",
   "Havre de Grace Elementary":"Shelby|Houseman",
   "Havre de Grace High":"Brad M.|Spence",
   "Havre de Grace Middle":"Brad M.|Spence",
   "Hickory Elementary":"Lorien|Covelly",
   "Homestead-Wakefield Elementary":"Jeanna M.|Gentile",
   "Jarrettsville Elementary":"Christian|Slattery",
   "Joppatowne Elementary":"Jessica|Hichkad",
   "Joppatowne High":"Joshua T.|Clemmer",
   "Magnolia Elementary":"Sara Jo|Brown",
   "Magnolia Middle":"Jason R.|Redmond",
   "Meadowvale Elementary":"Harley J.|Main",
   "Norrisville Elementary":"Jennifer P.|Drumgoole",
   "North Bend Elementary":"Gregory|Lane",
   "North Harford Elementary":"Christopher|Yancone",
   "North Harford High":"Michael J.|Quigg",
   "North Harford Middle":"Mark C.|Truszkowski",
   "Old Post Road Elementary":"Jennifer N.|Gasdia",
   "Patterson Mill High School":"C. Brooke|Harrell",
   "Patterson Mill Middle School":"C. Brooke|Harrell",
   "Prospect Mill Elementary":"Amanda|Heise",
   "Red Pump Elementary School":"Heather M.|Skopak",
   "Ring Factory Elementary":"Parfait|Awono",
   "Riverside Elementary":"Marc|Hamilton",
   "Roye-Williams Elementary":"Rose M.|Martino",
   "Southampton Middle":"Helen E.|Miller",
   "Swan Creek School":"Melissa|Williams",
   "William S. James Elementary":"Bethany|Farver",
   "Youths Benefit Elementary":"Lisa M.|Minutoli"
  }
 },
 "montgomery":{
  "from":"MCPS staff directory","url":"https://ww2.montgomeryschoolsmd.org/directory/","checked":"December 2026",
  "names":{
   "A. Mario Loiederman Middle":"Megan|McLaughlin",
   "Albert Einstein High":"Mark|Brown Jr.",
   "Arcola Elementary":"Nakia L.|Sutton",
   "Argyle Middle":"Nadia J.|Kline-Taylor",
   "Ashburton Elementary":"Monique B.|Reese",
   "Bannockburn Elementary":"Alison L.|Serino",
   "Bayard Rustin Elementary":"Kathryn|West",
   "Beall Elementary":"Elliot M.|Alter",
   "Bel Pre Elementary":"Dara|Brooks",
   "Bells Mill Elementary":"Stacy L.|Smith",
   "Belmont Elementary":"Evan J.|Pinkowitz",
   "Benjamin Banneker Middle":"Lisa N.|Shorts",
   "Bethesda Elementary":"Lisa S.|Seymour",
   "Bethesda-Chevy Chase High":"La Faye E.|Howard",
   "Beverly Farms Elementary":"Laura M.|Swerdzewski",
   "Bradley Hills Elementary":"Brooks P.|Kemp",
   "Briggs Chaney Middle":"Stephanie W.|Nesmith",
   "Brooke Grove Elementary":"Travis|Payne",
   "Brookhaven Elementary":"Xavier|Kimber",
   "Brown Station Elementary":"Marquetta|Singleton",
   "Burning Tree Elementary":"Jennifer|Redden",
   "Burnt Mills Elementary":"Kristen M.|Reza",
   "Burtonsville Elementary":"Loretta A.|Woods",
   "Cabin Branch Elementary":"Stephanie R.|Dinga",
   "Cabin John Middle":"Somer|Snider",
   "Candlewood Elementary":"Carolynn|Walsleben",
   "Cannon Road Elementary":"Kristine|Donohue",
   "Captain James E. Daly Elementary":"Rebecca J.|Sutton",
   "Carderock Springs Elementary":"Ryan T.|Graves",
   "Carl Sandburg Center":"Jada|Langston",
   "Cashell Elementary":"Courtney M.|Jones",
   "Cedar Grove Elementary":"Christopher A.|Wynne",
   "Chevy Chase Elementary":"Arienne M.|Clark-Harrison",
   "Clarksburg Elementary":"Tracy L.|Tibbs",
   "Clarksburg High":"Anita R.|O'Neill",
   "Clearspring Elementary":"Jessica Bay|Graber",
   "Clopper Mill Elementary":"Lawrence D.|Chep",
   "Cloverly Elementary":"Kristinae M.|Spurling",
   "Col. Zadok Magruder High":"Christopher|Ascienzo",
   "Cold Spring Elementary":"Natalie M.|Hambrecht",
   "College Gardens Elementary":"Yvonne|Sanya",
   "Cresthaven Elementary":"Jeffrey|Mehr",
   "Damascus Elementary":"Spencer|Delisle",
   "Damascus High":"Bradley W.|Rohner",
   "Darnestown Elementary":"Darshan K.|Jain",
   "Diamond Elementary":"Daniel|Walder",
   "Dr. Charles R. Drew Elementary":"Meredith A.|Casper",
   "Dr. Ronald E. McNair Elementary":"Veneth|Waters",
   "Dr. Sally K. Ride Elementary":"Elise M.|Burgess",
   "DuFief Elementary":"Gregg|Baron",
   "Earle B. Wood Middle":"Heidi L.|Slatcoff",
   "East Silver Spring Elementary":"Iraida A.|Bodre-Woods",
   "Eastern Middle":"Elizabeth J.|Merino",
   "Fairland Elementary":"Saanura J.|James",
   "Fallsmead Elementary":"Shauntae F.|Spaugh",
   "Farmland Elementary":"April D.|Longest",
   "Fields Road Elementary":"Joshua A.|Williams",
   "Flora M. Singer Elementary":"Kyle J.|Heatwole",
   "Flower Hill Elementary":"Teryl M.|Nawezi",
   "Flower Valley Elementary":"Angie L.|Fish",
   "Forest Knolls Elementary":"Jennifer|Taylor-Cox",
   "Forest Oak Middle":"Dacia F.|Sewell",
   "Fox Chapel Elementary":"Ilana N.|Simhon",
   "Francis Scott Key Middle":"Justin A.|Krop",
   "Gaithersburg Elementary":"Paula G.|Summers",
   "Gaithersburg High":"Brittany T.|Love-Campbell",
   "Gaithersburg Middle":"Sofia M.|Grant-Dewitt",
   "Galway Elementary":"Dorothea A.|Fuller",
   "Garrett Park Elementary":"Clifford|Cooper Jr",
   "Georgian Forest Elementary":"Mary Jane|Ennis",
   "Germantown Elementary":"Kimberly|Henriquez",
   "Glen Haven Elementary":"Tara M.|Strain",
   "Glenallan Elementary":"Ann|Hefflin",
   "Goshen Elementary":"Nichola A.|Wallen",
   "Great Seneca Creek Elementary":"Scott T.|Curry",
   "Greencastle Elementary":"Kurshanna J.|Dean",
   "Greenwood Elementary":"Jennifer A.|Seidel",
   "Hallie Wells Middle":"Carla M.|McNeal",
   "Harmony Hills Elementary":"Carole E.|Rawlison",
   "Harriet R. Tubman Elementary":"Cavena J.|Griffith",
   "Herbert Hoover Middle":"Yong M.|Kim",
   "Highland":"Scott R.|Steffan",
   "Highland View":"Hanna|Yim",
   "Jackson Road Elementary":"Rosario|Velasquez",
   "James Hubert Blake High":"Ahmed|Adelekan",
   "JoAnn Leleck at Broad Acres Elementary":"Harold A.|Barber",
   "John F. Kennedy High":"Karla L.|Lopez-Arias",
   "John L Gildner Regional Institute for Children & Adolescents":"Sean P.|Kelly",
   "John Poole Middle":"Jon|Green",
   "John T. Baker Middle":"Samuel G.|Levine",
   "Jones Lane Elementary":"Ron|Morris",
   "Judith A. Resnik Elementary":"LaTricia D.|Thomas",
   "Julius West Middle":"Craig W.|Staton",
   "Kemp Mill Elementary":"Sindy|Dominguez",
   "Kensington Parkwood Elementary":"Candace M.|Ross",
   "Kingsview Middle":"Dyan L.|Harrison",
   "Lake Seneca Elementary":"Raythorne|Henderson",
   "Lakelands Park Middle":"Rose S.|Alvarez",
   "Lakewood Elementary":"Ebony-Nicole|Kelly",
   "Laytonsville Elementary":"Maria D.|Watson",
   "Little Bennett Elementary":"Evan H.|Bernstein",
   "Lois P. Rockwell Elementary":"Brooke L.|Simon",
   "Longview":"Sarah C.|Starr",
   "Lucy V. Barnsley Elementary":"Christine|Robertson",
   "Luxmanor Elementary":"Maureen C.|Turner",
   "Martin Luther King Jr. Middle":"Brandi K.|Overton",
   "Maryvale Elementary":"Olivia K.|Bailey",
   "Meadow Hall Elementary":"Desmond|Mackall",
   "Mill Creek Towne Elementary":"Robyn A.|Shinn",
   "Monocacy Elementary":"Kristin A.|Alban",
   "Montgomery Blair High":"Damon A.|Monteleone",
   "Montgomery Knolls Elementary":"Pamela|Parker",
   "Montgomery Village Middle":"Vincent|Liburd",
   "Neelsville Middle":"Barbara M.|Escobar",
   "New Hampshire Estates Elementary":"Robert|Geiger",
   "Newport Mill Middle":"Kiera D.|Butler",
   "North Bethesda Middle":"Shanay A.|Snead",
   "North Chevy Chase Elementary":"Stacey|Rogovoy",
   "Northwest High":"Nyurka|Morales",
   "Northwood High":"Jonathan L.|Garrick",
   "Oak View Elementary":"Jeffrey L.|Cline",
   "Oakland Terrace Elementary":"Elissa M.|Royall",
   "Odessa Shannon Middle":"Natasha H.|Booms",
   "Olney Elementary":"Carla|Glawe",
   "Paint Branch High":"Shawaan T.|Robinson",
   "Parkland Middle":"Aliciamarie J.|Johnson",
   "Pine Crest Elementary":"Joan M.|Stump",
   "Piney Branch Elementary":"Christine|Oberdorf",
   "Poolesville Elementary":"Douglas|Robbins",
   "Poolesville High":"Mark A.|Carothers",
   "Potomac Elementary":"S. Peter|Young",
   "Quince Orchard High":"Irina|LaGrange",
   "Rachel Carson Elementary":"Mindy|Reeves",
   "Redland Middle":"Matthew T.|Niper",
   "Richard Montgomery High":"Alicia M.|Deeny",
   "Ridgeview Middle":"Daniel|Miller",
   "Ritchie Park Elementary":"Cassandra|Heifetz",
   "Robert Frost Middle":"Joey N.|Jones",
   "Roberto W. Clemente Middle":"Jeanni M.|Chin",
   "Rock Creek Valley Elementary":"Jae W.|Lee",
   "Rock Terrace":"Casey H.|Siddons",
   "Rock View Elementary":"Kilsys C.|Batista",
   "Rockville High":"Rhoshanda M.|Pyles",
   "Rocky Hill Middle":"Darryl V.|Johnson",
   "Rolling Terrace Elementary":"Rosa|Mensah",
   "Rosa M. Parks Middle":"Stephen|Reck",
   "Roscoe R Nix Elementary":"Elkin|Pineda",
   "Rosemary Hills Elementary":"Rebecca A.|Irwin Kennedy",
   "Rosemont Elementary":"Keely R.|Cooke",
   "S. Christa McAuliffe Elementary":"Marie U.|Gasaway",
   "Sargent Shriver Elementary":"Zoraida E.|Brown",
   "Seneca Valley High":"Ricardo E.|Hernandez",
   "Sequoyah Elementary":"Megan|Murphy",
   "Shady Grove Middle":"Shenice N.|Brevard",
   "Sherwood Elementary":"Jason A.|Jefferson",
   "Sherwood High":"Micah E.|Wiggins",
   "Silver Creek Middle":"Tiffany N.|Awkard",
   "Silver Spring International Middle":"Patrick H.|Bilock",
   "Sligo Creek Elementary":"Katherine A.|Schwartz",
   "Sligo Middle":"Daniel E.|Werbeck",
   "Snowden Farm Elementary":"Michelle L.|Fortune",
   "Somerset Elementary":"Travis J.|Wiebe",
   "South Lake Elementary":"Lisa|Rosado",
   "Spark M. Matsunaga Elementary":"Kimberly|Haden",
   "Springbrook High":"Aaron|Shin",
   "Stedwick Elementary":"Natasha|Bolden",
   "Stephen Knolls":"Stacey L.|Heintze",
   "Stone Mill Elementary":"Kimberly|Williams Cascio",
   "Stonegate Elementary":"Linda M.|Jones",
   "Strathmore Elementary":"Tivinia G.|Nelson",
   "Strawberry Knoll Elementary":"Patrick E.|Scott",
   "Summit Hall Elementary":"Alejandra F.|Olavarrieta",
   "Takoma Park Elementary":"Diana|Hayden",
   "Takoma Park Middle":"Erin L.|Martin",
   "Thomas S. Wootton High":"Joseph D.|Bostic",
   "Thomas W. Pyle Middle":"Kristi|McAleese",
   "Thurgood Marshall Elementary":"Pamela S.|Nazzaro",
   "Tilden Middle":"Sapna|Hopkins",
   "Travilah Elementary":"Karin M.|Walker",
   "Twinbrook Elementary":"Monica G.|Kellner",
   "Viers Mill Elementary":"Matthew D.|Hawkins",
   "Walt Whitman High":"Gregory|Miller",
   "Walter Johnson High":"Nicole J.|Morgan",
   "Washington Grove Elementary":"Amy J.|Alonso",
   "Waters Landing Elementary":"M. Deneise|Hammond",
   "Watkins Mill Elementary":"Eric|Stancell",
   "Watkins Mill High":"Vilma C.|Najera",
   "Wayside Elementary":"Holly A.|Hill",
   "Weller Road Elementary":"Brent T.|Mascott",
   "Westbrook Elementary":"Michelle|Esema",
   "Westland Middle":"Nicole M.|Walker",
   "Westover Elementary":"Audra M.|Wilson",
   "Wheaton High":"Pamela W.|Krawczel",
   "Wheaton Woods Elementary":"Nora|Collins",
   "Whetstone Elementary":"Edith U.|Lee",
   "White Oak Middle":"Joshua S.|Fine",
   "William B. Gibbs Jr. Elementary":"Tamisha L.|Sampson",
   "William H. Farquhar Middle":"Angelica L.|Rivas",
   "William Tyler Page Elementary":"Stacey M.|Brown",
   "Wilson Wims Elementary":"Kevin M.|Burns",
   "Winston Churchill High":"John W.|Taylor",
   "Wood Acres Elementary":"Sweta|Zaks",
   "Woodfield Elementary":"Cynthia|Houston",
   "Woodlin Elementary":"Craig O.|Jackson",
   "Wyngate Elementary":"Catherine|Guenthner"
  }
 },
 "stmarys":{
  "from":"Each school's home page","url":"https://www.smcps.org/","checked":"December 2026",
  "names":{
   "Benjamin Banneker Elementary":"Wendy|Zimmerman",
   "Captain Walter Francis Duke Elementary":"Kelsey|Kiehlmeier",
   "Chopticon High":"Jennifer|Consalvo",
   "Dr. James A. Forrest Career and Technology Center":"Marc|Pirner",
   "Dynard Elementary":"Andrew|Schiefer",
   "Esperanza Middle":"David|Chilson",
   "Evergreen Elementary":"Janet|Fowler",
   "George Washington Carver Elementary":"Rhonda|Morgan",
   "Great Mills High":"BeeJay|Dothard",
   "Green Holly Elementary":"Jennifer|Martin",
   "Greenview Knolls Elementary":"Candice|Berthiaume",
   "Hollywood Elementary":"Erin|DiRenzo",
   "Leonardtown Elementary":"Jamie|Jameson",
   "Leonardtown High":"Jamie|Copsey",
   "Leonardtown Middle":"Deborah|Dennie",
   "Lettie Marshall Dent Elementary":"Joseph|Farrell",
   "Lexington Park Elementary":"Scott|Szczerbiak",
   "Margaret Brent Middle":"Glenna|Edwards",
   "Mechanicsville Elementary":"Joshua|Lynch",
   "Oakville Elementary":"Laurel|Dietz Anderson",
   "Park Hall Elementary":"Amanda|Kellam",
   "Piney Point Elementary":"Tara|Zeier",
   "Ridge Elementary":"Christopher|Dyson",
   "Spring Ridge Middle":"Charles|Dunbar",
   "Town Creek Elementary":"Kelly|Kent",
   "White Marsh Elementary":"Madelyne|Giles"
  }
 }
};
const ZIP_ALSO={
 "20601":["princegeorges"],
 "20607":["charles"],
 "20613":["charles"],
 "20622":["charles"],
 "20637":["princegeorges"],
 "20659":["charles"],
 "20701":["annearundel"],
 "20705":["montgomery"],
 "20707":["montgomery"],
 "20714":["annearundel"],
 "20736":["annearundel"],
 "20754":["annearundel"],
 "20758":["calvert"],
 "20777":["montgomery"],
 "20794":["annearundel"],
 "20833":["howard"],
 "20842":["frederick"],
 "20871":["frederick"],
 "20903":["princegeorges"],
 "20904":["princegeorges"],
 "20912":["princegeorges"],
 "21013":["harford"],
 "21043":["baltcounty"],
 "21047":["baltcounty"],
 "21074":["baltcounty"],
 "21076":["howard"],
 "21082":["harford"],
 "21085":["baltcounty"],
 "21087":["harford"],
 "21102":["baltcounty"],
 "21104":["howard","baltcounty"],
 "21111":["harford"],
 "21136":["carroll"],
 "21155":["carroll"],
 "21161":["baltcounty"],
 "21163":["baltcounty"],
 "21206":["baltcounty"],
 "21207":["baltcity"],
 "21208":["baltcity"],
 "21209":["baltcounty"],
 "21210":["baltcounty"],
 "21212":["baltcounty"],
 "21215":["baltcounty"],
 "21222":["baltcity"],
 "21224":["baltcounty"],
 "21225":["annearundel"],
 "21226":["baltcity"],
 "21227":["baltcity"],
 "21228":["baltcity"],
 "21229":["baltcounty"],
 "21234":["baltcity"],
 "21236":["baltcity"],
 "21237":["baltcity"],
 "21239":["baltcounty"],
 "21521":["garrett"],
 "21532":["garrett"],
 "21539":["garrett"],
 "21562":["garrett"],
 "21617":["caroline"],
 "21620":["queenannes"],
 "21625":["caroline"],
 "21629":["talbot"],
 "21632":["dorchester"],
 "21640":["queenannes"],
 "21649":["queenannes"],
 "21651":["queenannes"],
 "21655":["talbot"],
 "21657":["caroline","talbot"],
 "21679":["queenannes"],
 "21719":["frederick"],
 "21757":["frederick"],
 "21758":["washington"],
 "21769":["washington"],
 "21771":["howard","montgomery","carroll"],
 "21776":["frederick"],
 "21780":["washington"],
 "21783":["frederick"],
 "21784":["howard"],
 "21787":["frederick"],
 "21791":["frederick"],
 "21797":["montgomery","carroll"],
 "21804":["worcester"],
 "21822":["wicomico","somerset"],
 "21851":["somerset"],
 "21903":["harford"]
};
const ZIP_AT={
 "20601":[38.637,-76.878],"20602":[38.584,-76.894],"20603":[38.629,-76.977],"20604":[38.51,-76.982],"20606":[38.247,-76.748],"20607":[38.672,-77.016],
 "20608":[38.583,-76.715],"20609":[38.283,-76.747],"20610":[38.525,-76.616],"20611":[38.473,-76.979],"20612":[38.509,-76.68],"20613":[38.692,-76.832],
 "20615":[38.418,-76.548],"20616":[38.642,-77.077],"20617":[38.543,-76.847],"20618":[38.284,-76.793],"20619":[38.301,-76.531],"20620":[38.227,-76.521],
 "20621":[38.351,-76.783],"20622":[38.475,-76.804],"20623":[38.753,-76.837],"20624":[38.341,-76.726],"20625":[38.262,-76.85],"20626":[38.237,-76.765],
 "20627":[38.277,-76.704],"20628":[38.153,-76.358],"20629":[38.336,-76.452],"20630":[38.172,-76.473],"20632":[38.438,-76.973],"20634":[38.267,-76.495],
 "20635":[38.312,-76.608],"20636":[38.352,-76.563],"20637":[38.521,-76.782],"20639":[38.609,-76.6],"20640":[38.6,-77.162],"20643":[38.504,-77.148],
 "20645":[38.282,-76.955],"20646":[38.526,-76.987],"20650":[38.277,-76.638],"20653":[38.249,-76.453],"20656":[38.359,-76.683],"20657":[38.366,-76.435],
 "20658":[38.563,-77.16],"20659":[38.429,-76.725],"20660":[38.375,-76.695],"20661":[38.344,-76.885],"20662":[38.446,-77.198],"20664":[38.33,-76.918],
 "20667":[38.218,-76.443],"20670":[38.279,-76.438],"20674":[38.14,-76.505],"20675":[38.586,-77.009],"20676":[38.495,-76.535],"20677":[38.499,-77.042],
 "20678":[38.534,-76.596],"20680":[38.117,-76.371],"20682":[38.284,-76.848],"20684":[38.144,-76.408],"20685":[38.45,-76.511],"20686":[38.187,-76.434],
 "20687":[38.083,-76.348],"20688":[38.329,-76.465],"20689":[38.649,-76.577],"20690":[38.165,-76.54],"20692":[38.19,-76.509],"20693":[38.467,-77.095],
 "20695":[38.597,-76.99],"20697":[39.031,-76.908],"20701":[39.133,-76.799],"20703":[38.834,-76.878],"20704":[39.035,-76.907],"20705":[39.045,-76.924],
 "20706":[38.968,-76.855],"20707":[39.108,-76.872],"20708":[39.05,-76.835],"20709":[39.099,-76.848],"20710":[38.942,-76.926],"20711":[38.803,-76.663],
 "20712":[38.943,-76.965],"20714":[38.712,-76.537],"20715":[38.98,-76.743],"20716":[38.926,-76.71],"20717":[38.834,-76.878],"20718":[38.834,-76.878],
 "20719":[38.834,-76.878],"20720":[38.989,-76.791],"20721":[38.919,-76.787],"20722":[38.941,-76.953],"20723":[39.14,-76.867],"20724":[39.096,-76.802],
 "20725":[39.099,-76.848],"20726":[39.099,-76.848],"20731":[38.885,-76.916],"20732":[38.67,-76.538],"20733":[38.802,-76.525],"20735":[38.755,-76.903],
 "20736":[38.696,-76.606],"20737":[38.962,-76.915],"20738":[38.963,-76.932],"20740":[38.996,-76.93],"20741":[38.834,-76.878],"20742":[38.99,-76.946],
 "20743":[38.89,-76.892],"20744":[38.759,-76.984],"20745":[38.811,-76.99],"20746":[38.843,-76.922],"20747":[38.854,-76.889],"20748":[38.822,-76.948],
 "20749":[38.834,-76.878],"20750":[38.803,-76.99],"20751":[38.783,-76.552],"20752":[38.849,-76.924],"20753":[38.834,-76.878],"20754":[38.741,-76.643],
 "20755":[39.083,-76.77],"20757":[38.814,-76.945],"20758":[38.736,-76.584],"20759":[39.15,-76.93],"20762":[38.806,-76.876],"20763":[39.138,-76.822],
 "20764":[38.837,-76.511],"20765":[38.845,-76.546],"20768":[39.005,-76.876],"20769":[38.977,-76.805],"20770":[39.0,-76.884],"20771":[39.005,-76.876],
 "20772":[38.838,-76.798],"20773":[38.816,-76.75],"20774":[38.868,-76.816],"20775":[38.834,-76.878],"20776":[38.858,-76.615],"20777":[39.184,-76.969],
 "20778":[38.825,-76.539],"20779":[38.767,-76.575],"20781":[38.951,-76.935],"20782":[38.965,-76.965],"20783":[39.001,-76.972],"20784":[38.951,-76.896],
 "20785":[38.922,-76.876],"20787":[38.987,-76.982],"20788":[38.969,-76.951],"20790":[38.834,-76.878],"20791":[38.834,-76.878],"20792":[38.816,-76.75],
 "20794":[39.148,-76.792],"20797":[39.091,-76.843],"20799":[38.834,-76.878],"20810":[38.981,-77.101],"20811":[38.981,-77.101],"20812":[38.969,-77.144],
 "20813":[39.144,-77.208],"20814":[39.0,-77.102],"20815":[38.978,-77.082],"20816":[38.959,-77.115],"20817":[38.99,-77.154],"20818":[38.974,-77.159],
 "20824":[38.981,-77.1],"20825":[39.003,-77.071],"20827":[39.144,-77.208],"20830":[39.155,-77.067],"20832":[39.153,-77.075],"20833":[39.187,-77.06],
 "20837":[39.139,-77.407],"20838":[39.223,-77.376],"20839":[39.179,-77.413],"20841":[39.21,-77.317],"20842":[39.213,-77.42],"20847":[39.084,-77.153],
 "20848":[39.144,-77.208],"20849":[39.084,-77.153],"20850":[39.087,-77.168],"20851":[39.076,-77.123],"20852":[39.05,-77.12],"20853":[39.089,-77.095],
 "20854":[39.039,-77.192],"20855":[39.135,-77.148],"20857":[39.084,-77.153],"20859":[39.144,-77.208],"20860":[39.15,-77.029],"20861":[39.151,-76.992],
 "20862":[39.184,-77.016],"20866":[39.092,-76.934],"20868":[39.122,-76.972],"20871":[39.239,-77.279],"20872":[39.276,-77.213],"20874":[39.136,-77.282],
 "20875":[39.144,-77.208],"20876":[39.188,-77.236],"20877":[39.142,-77.189],"20878":[39.112,-77.251],"20879":[39.173,-77.186],"20880":[39.139,-77.173],
 "20882":[39.233,-77.146],"20883":[39.088,-77.157],"20884":[39.144,-77.208],"20885":[39.187,-77.203],"20886":[39.176,-77.187],"20889":[39.144,-77.208],
 "20891":[39.026,-77.076],"20892":[39.002,-77.103],"20894":[39.144,-77.208],"20895":[39.03,-77.079],"20896":[39.036,-77.093],"20897":[39.088,-77.058],
 "20898":[39.144,-77.208],"20899":[39.14,-77.222],"20901":[39.019,-77.008],"20902":[39.04,-77.044],"20903":[39.01,-76.985],"20904":[39.067,-76.997],
 "20905":[39.115,-77.006],"20906":[39.084,-77.061],"20907":[38.991,-77.026],"20908":[38.991,-77.026],"20910":[38.998,-77.034],"20911":[38.991,-77.026],
 "20912":[38.983,-77.001],"20913":[38.978,-77.007],"20914":[38.991,-77.026],"20915":[38.991,-77.026],"20916":[38.991,-77.026],"20918":[38.991,-77.026],
 "20993":[39.034,-76.986],"20997":[38.991,-77.026],"21001":[39.511,-76.18],"21005":[39.477,-76.121],"21009":[39.474,-76.3],"21010":[39.398,-76.274],
 "21012":[39.048,-76.494],"21013":[39.519,-76.493],"21014":[39.539,-76.356],"21015":[39.53,-76.315],"21017":[39.476,-76.242],"21018":[39.509,-76.385],
 "21020":[39.521,-76.805],"21022":[39.398,-76.672],"21023":[39.533,-76.743],"21027":[39.363,-76.371],"21028":[39.565,-76.249],"21029":[39.212,-76.951],
 "21030":[39.492,-76.668],"21031":[39.48,-76.655],"21032":[39.049,-76.594],"21034":[39.654,-76.228],"21035":[38.937,-76.638],"21036":[39.234,-76.997],
 "21037":[38.915,-76.542],"21040":[39.428,-76.305],"21041":[39.236,-76.942],"21042":[39.273,-76.861],"21043":[39.255,-76.8],"21044":[39.214,-76.879],
 "21045":[39.205,-76.832],"21046":[39.17,-76.854],"21047":[39.527,-76.433],"21048":[39.499,-76.91],"21050":[39.575,-76.401],"21051":[39.473,-76.448],
 "21052":[39.207,-76.446],"21053":[39.694,-76.722],"21054":[39.041,-76.682],"21056":[39.075,-76.432],"21057":[39.458,-76.515],"21060":[39.17,-76.58],
 "21061":[39.162,-76.63],"21062":[38.974,-76.595],"21065":[39.488,-76.654],"21071":[39.477,-76.815],"21074":[39.615,-76.864],"21075":[39.206,-76.753],
 "21076":[39.155,-76.722],"21077":[39.156,-76.698],"21078":[39.552,-76.117],"21082":[39.474,-76.469],"21084":[39.616,-76.468],"21085":[39.424,-76.354],
 "21087":[39.456,-76.415],"21088":[39.719,-76.844],"21090":[39.209,-76.668],"21092":[39.473,-76.523],"21093":[39.433,-76.655],"21094":[39.439,-76.592],
 "21098":[39.19,-76.72],"21102":[39.675,-76.894],"21104":[39.334,-76.913],"21105":[39.711,-76.659],"21106":[38.888,-76.512],"21108":[39.104,-76.619],
 "21111":[39.566,-76.598],"21113":[39.076,-76.7],"21114":[39.011,-76.68],"21117":[39.427,-76.777],"21120":[39.642,-76.674],"21122":[39.121,-76.495],
 "21123":[38.974,-76.595],"21128":[39.401,-76.451],"21130":[39.472,-76.212],"21131":[39.483,-76.578],"21132":[39.696,-76.411],"21133":[39.375,-76.8],
 "21136":[39.46,-76.814],"21139":[39.409,-76.649],"21140":[38.95,-76.585],"21144":[39.127,-76.698],"21146":[39.081,-76.558],"21150":[39.236,-76.942],
 "21152":[39.548,-76.685],"21153":[39.41,-76.713],"21154":[39.657,-76.371],"21155":[39.568,-76.797],"21156":[39.437,-76.397],"21157":[39.564,-76.981],
 "21158":[39.607,-77.029],"21160":[39.708,-76.316],"21161":[39.662,-76.567],"21162":[39.392,-76.413],"21163":[39.35,-76.846],"21201":[39.295,-76.625],
 "21202":[39.3,-76.608],"21203":[39.285,-76.621],"21204":[39.407,-76.604],"21205":[39.301,-76.58],"21206":[39.337,-76.541],"21207":[39.33,-76.734],
 "21208":[39.376,-76.729],"21209":[39.372,-76.674],"21210":[39.351,-76.632],"21211":[39.332,-76.634],"21212":[39.363,-76.61],"21213":[39.313,-76.581],
 "21214":[39.352,-76.564],"21215":[39.345,-76.679],"21216":[39.309,-76.67],"21217":[39.306,-76.639],"21218":[39.327,-76.605],"21219":[39.23,-76.445],
 "21220":[39.34,-76.415],"21221":[39.309,-76.453],"21222":[39.266,-76.493],"21223":[39.287,-76.648],"21224":[39.288,-76.557],"21225":[39.23,-76.616],
 "21226":[39.211,-76.56],"21227":[39.231,-76.697],"21228":[39.278,-76.74],"21229":[39.286,-76.69],"21230":[39.264,-76.622],"21231":[39.289,-76.59],
 "21233":[39.285,-76.621],"21234":[39.388,-76.542],"21235":[39.285,-76.621],"21236":[39.391,-76.487],"21237":[39.336,-76.501],"21239":[39.361,-76.589],
 "21240":[39.175,-76.673],"21241":[39.285,-76.621],"21244":[39.333,-76.785],"21250":[39.252,-76.708],"21251":[39.342,-76.582],"21252":[39.401,-76.602],
 "21263":[39.285,-76.621],"21264":[39.285,-76.621],"21265":[39.29,-76.6],"21268":[39.21,-76.72],"21270":[39.285,-76.621],"21273":[39.285,-76.621],
 "21274":[39.29,-76.6],"21275":[39.285,-76.621],"21278":[39.285,-76.621],"21279":[39.285,-76.621],"21280":[39.285,-76.621],"21281":[39.285,-76.621],
 "21282":[39.374,-76.722],"21283":[39.29,-76.61],"21284":[39.401,-76.602],"21285":[39.401,-76.602],"21286":[39.414,-76.576],"21287":[39.297,-76.593],
 "21288":[39.285,-76.621],"21289":[39.285,-76.621],"21290":[39.293,-76.624],"21297":[39.285,-76.621],"21298":[39.285,-76.621],"21401":[38.99,-76.55],
 "21402":[38.987,-76.472],"21403":[38.952,-76.491],"21404":[38.978,-76.492],"21405":[39.031,-76.552],"21409":[39.042,-76.438],"21411":[38.974,-76.595],
 "21412":[38.974,-76.595],"21501":[39.653,-78.763],"21502":[39.599,-78.844],"21503":[39.653,-78.763],"21504":[39.581,-78.691],"21505":[39.594,-78.843],
 "21520":[39.636,-79.308],"21521":[39.533,-79.028],"21522":[39.602,-79.223],"21523":[39.486,-79.083],"21524":[39.697,-78.803],"21528":[39.653,-78.901],
 "21529":[39.708,-78.777],"21530":[39.699,-78.574],"21531":[39.666,-79.422],"21532":[39.649,-78.931],"21536":[39.655,-79.124],"21538":[39.417,-79.222],
 "21539":[39.576,-78.992],"21540":[39.477,-79.059],"21541":[39.548,-79.376],"21542":[39.59,-78.95],"21543":[39.634,-78.95],"21545":[39.699,-78.874],
 "21550":[39.434,-79.317],"21555":[39.585,-78.604],"21556":[39.572,-78.844],"21557":[39.521,-78.906],"21560":[39.565,-78.716],"21561":[39.476,-79.24],
 "21562":[39.49,-79.014],"21601":[38.777,-76.076],"21606":[38.77,-76.07],"21607":[39.13,-75.86],"21609":[38.741,-75.959],"21610":[39.365,-76.064],
 "21612":[38.752,-76.276],"21613":[38.564,-76.087],"21617":[39.056,-76.045],"21619":[38.958,-76.284],"21620":[39.212,-76.08],"21622":[38.428,-76.17],
 "21623":[39.146,-75.988],"21624":[38.837,-76.271],"21625":[38.87,-76.003],"21626":[38.33,-76.114],"21627":[38.243,-76.053],"21628":[39.233,-75.919],
 "21629":[38.859,-75.836],"21631":[38.592,-75.957],"21632":[38.715,-75.775],"21634":[38.322,-76.224],"21635":[39.337,-75.872],"21636":[39.023,-75.793],
 "21638":[38.946,-76.2],"21639":[38.962,-75.806],"21640":[39.067,-75.795],"21641":[38.921,-75.939],"21643":[38.644,-75.863],"21644":[39.118,-75.877],
 "21645":[39.298,-75.982],"21647":[38.819,-76.281],"21648":[38.478,-76.241],"21649":[39.108,-75.762],"21650":[39.313,-75.822],"21651":[39.274,-75.895],
 "21652":[38.725,-76.282],"21653":[38.752,-76.178],"21654":[38.686,-76.154],"21655":[38.746,-75.916],"21656":[39.035,-76.092],"21657":[38.946,-75.978],
 "21658":[39.002,-76.142],"21659":[38.603,-75.775],"21660":[38.957,-75.885],"21661":[39.134,-76.231],"21662":[38.714,-76.21],"21663":[38.783,-76.222],
 "21664":[38.609,-75.947],"21665":[38.737,-76.328],"21666":[38.939,-76.337],"21667":[39.329,-76.046],"21668":[39.182,-75.85],"21669":[38.463,-76.296],
 "21670":[39.136,-75.766],"21671":[38.706,-76.338],"21672":[38.273,-76.06],"21673":[38.665,-76.051],"21675":[38.29,-76.086],"21676":[38.785,-76.3],
 "21677":[38.503,-76.183],"21678":[39.296,-76.101],"21679":[38.928,-76.081],"21681":[38.94,-75.88],"21682":[38.94,-75.88],"21683":[38.94,-75.88],
 "21684":[38.94,-75.88],"21685":[38.94,-75.88],"21686":[38.94,-75.88],"21687":[38.94,-75.88],"21688":[38.94,-75.88],"21690":[39.035,-76.092],
 "21701":[39.446,-77.335],"21702":[39.493,-77.461],"21703":[39.365,-77.464],"21704":[39.346,-77.383],"21705":[39.414,-77.41],"21709":[39.47,-77.392],
 "21710":[39.291,-77.455],"21711":[39.646,-78.01],"21713":[39.552,-77.696],"21714":[39.42,-77.505],"21715":[39.387,-77.658],"21716":[39.316,-77.623],
 "21717":[39.331,-77.427],"21718":[39.392,-77.627],"21719":[39.696,-77.496],"21720":[39.647,-77.584],"21721":[39.642,-77.637],"21722":[39.666,-77.906],
 "21723":[39.321,-77.005],"21727":[39.694,-77.336],"21733":[39.559,-77.76],"21734":[39.609,-77.704],"21737":[39.255,-77.02],"21738":[39.279,-77.015],
 "21740":[39.632,-77.737],"21741":[39.642,-77.72],"21742":[39.657,-77.692],"21746":[39.564,-77.721],"21747":[39.642,-77.72],"21748":[39.63,-77.71],
 "21749":[39.642,-77.72],"21750":[39.699,-78.176],"21754":[39.327,-77.296],"21755":[39.365,-77.544],"21756":[39.456,-77.694],"21757":[39.566,-77.282],
 "21758":[39.348,-77.651],"21759":[39.569,-77.29],"21762":[39.482,-77.247],"21765":[39.338,-77.072],"21766":[39.688,-78.378],"21767":[39.7,-77.75],
 "21769":[39.442,-77.55],"21770":[39.351,-77.249],"21771":[39.374,-77.156],"21773":[39.528,-77.551],"21774":[39.41,-77.276],"21775":[39.565,-77.295],
 "21776":[39.516,-77.103],"21777":[39.279,-77.533],"21778":[39.606,-77.33],"21779":[39.443,-77.658],"21780":[39.683,-77.469],"21781":[39.57,-77.761],
 "21782":[39.442,-77.751],"21783":[39.647,-77.571],"21784":[39.457,-76.97],"21787":[39.666,-77.169],"21788":[39.611,-77.399],"21790":[39.267,-77.51],
 "21791":[39.58,-77.132],"21792":[39.475,-77.186],"21793":[39.479,-77.348],"21794":[39.293,-76.966],"21795":[39.593,-77.809],"21797":[39.346,-77.065],
 "21798":[39.531,-77.297],"21801":[38.382,-75.634],"21802":[38.388,-75.628],"21803":[38.388,-75.628],"21804":[38.351,-75.534],"21810":[38.287,-75.688],
 "21811":[38.347,-75.187],"21813":[38.43,-75.186],"21814":[38.295,-75.891],"21817":[37.984,-75.843],"21821":[38.153,-75.95],"21822":[38.281,-75.651],
 "21824":[37.994,-76.035],"21826":[38.322,-75.623],"21829":[38.096,-75.39],"21830":[38.403,-75.696],"21835":[38.54,-75.963],"21836":[38.115,-75.756],
 "21837":[38.486,-75.741],"21838":[38.024,-75.726],"21840":[38.267,-75.902],"21841":[38.249,-75.289],"21842":[38.337,-75.085],"21843":[38.337,-75.085],
 "21849":[38.391,-75.474],"21850":[38.376,-75.408],"21851":[38.071,-75.555],"21852":[38.329,-75.376],"21853":[38.192,-75.707],"21856":[38.334,-75.785],
 "21857":[38.039,-75.663],"21861":[38.539,-75.719],"21862":[38.4,-75.217],"21863":[38.187,-75.405],"21864":[38.045,-75.411],"21865":[38.283,-75.847],
 "21866":[37.967,-76.023],"21867":[38.104,-75.791],"21869":[38.477,-75.873],"21871":[38.101,-75.741],"21872":[38.412,-75.281],"21874":[38.394,-75.355],
 "21875":[38.444,-75.558],"21890":[38.093,-75.888],"21901":[39.605,-75.954],"21902":[39.553,-76.073],"21903":[39.565,-76.059],"21904":[39.615,-76.063],
 "21911":[39.688,-76.049],"21912":[39.428,-75.8],"21913":[39.401,-75.865],"21914":[39.573,-75.98],"21915":[39.513,-75.841],"21916":[39.646,-75.872],
 "21917":[39.669,-76.093],"21918":[39.678,-76.157],"21919":[39.427,-75.94],"21920":[39.658,-75.828],"21921":[39.626,-75.846],"21922":[39.607,-75.833],
 "21930":[39.366,-75.885]
};
const ZIPS={
 "allegany":[
  "21501",
  "21502",
  "21503",
  "21504",
  "21505",
  "21521",
  "21524",
  "21528",
  "21529",
  "21530",
  "21532",
  "21539",
  "21540",
  "21542",
  "21543",
  "21545",
  "21555",
  "21556",
  "21557",
  "21560",
  "21562",
  "21766"
 ],
 "annearundel":[
  "20711",
  "20724",
  "20733",
  "20751",
  "20755",
  "20758",
  "20764",
  "20765",
  "20776",
  "20778",
  "20779",
  "21012",
  "21032",
  "21035",
  "21037",
  "21054",
  "21056",
  "21060",
  "21061",
  "21062",
  "21076",
  "21077",
  "21090",
  "21098",
  "21106",
  "21108",
  "21113",
  "21114",
  "21122",
  "21123",
  "21140",
  "21144",
  "21146",
  "21226",
  "21240",
  "21401",
  "21402",
  "21403",
  "21404",
  "21405",
  "21409",
  "21411",
  "21412"
 ],
 "baltcity":[
  "21201",
  "21202",
  "21203",
  "21205",
  "21206",
  "21209",
  "21210",
  "21211",
  "21212",
  "21213",
  "21214",
  "21215",
  "21216",
  "21217",
  "21218",
  "21223",
  "21224",
  "21225",
  "21229",
  "21230",
  "21231",
  "21233",
  "21235",
  "21239",
  "21241",
  "21251",
  "21263",
  "21264",
  "21265",
  "21268",
  "21270",
  "21273",
  "21274",
  "21275",
  "21278",
  "21279",
  "21280",
  "21281",
  "21283",
  "21287",
  "21288",
  "21289",
  "21290",
  "21297",
  "21298"
 ],
 "baltcounty":[
  "21013",
  "21020",
  "21022",
  "21023",
  "21027",
  "21030",
  "21031",
  "21051",
  "21052",
  "21053",
  "21057",
  "21065",
  "21071",
  "21082",
  "21087",
  "21092",
  "21093",
  "21094",
  "21105",
  "21111",
  "21117",
  "21120",
  "21128",
  "21131",
  "21133",
  "21136",
  "21139",
  "21152",
  "21153",
  "21155",
  "21156",
  "21162",
  "21204",
  "21207",
  "21208",
  "21219",
  "21220",
  "21221",
  "21222",
  "21227",
  "21228",
  "21234",
  "21236",
  "21237",
  "21244",
  "21250",
  "21252",
  "21282",
  "21284",
  "21285",
  "21286"
 ],
 "calvert":["20610","20615","20629","20639","20657","20676","20678","20685","20688","20689","20714","20732","20736","20754"],
 "caroline":["21609","21629","21632","21636","21639","21640","21641","21649","21655","21660","21670","21681","21682","21683","21684","21685","21686","21687","21688"],
 "carroll":["21048","21074","21088","21102","21104","21157","21158","21757","21776","21784","21787","21791"],
 "cecil":["21901","21902","21903","21904","21911","21912","21913","21914","21915","21916","21917","21918","21919","21920","21921","21922","21930"],
 "charles":[
  "20601",
  "20602",
  "20603",
  "20604",
  "20611",
  "20612",
  "20616",
  "20617",
  "20625",
  "20632",
  "20637",
  "20640",
  "20643",
  "20645",
  "20646",
  "20658",
  "20661",
  "20662",
  "20664",
  "20675",
  "20677",
  "20682",
  "20693",
  "20695"
 ],
 "dorchester":["21613","21622","21626","21627","21631","21634","21643","21648","21659","21664","21669","21672","21675","21677","21835","21869"],
 "frederick":[
  "21701",
  "21702",
  "21703",
  "21704",
  "21705",
  "21709",
  "21710",
  "21714",
  "21716",
  "21717",
  "21718",
  "21727",
  "21754",
  "21755",
  "21758",
  "21759",
  "21762",
  "21769",
  "21770",
  "21771",
  "21773",
  "21774",
  "21775",
  "21777",
  "21778",
  "21780",
  "21788",
  "21790",
  "21792",
  "21793",
  "21798"
 ],
 "garrett":["21520","21522","21523","21531","21536","21538","21541","21550","21561"],
 "harford":["21001","21005","21009","21010","21014","21015","21017","21018","21028","21034","21040","21047","21050","21078","21084","21085","21130","21132","21154","21160","21161"],
 "howard":[
  "20701",
  "20723",
  "20759",
  "20763",
  "20777",
  "20794",
  "21029",
  "21036",
  "21041",
  "21042",
  "21043",
  "21044",
  "21045",
  "21046",
  "21075",
  "21150",
  "21163",
  "21723",
  "21737",
  "21738",
  "21765",
  "21794",
  "21797"
 ],
 "kent":["21610","21620","21635","21645","21650","21651","21661","21667","21678"],
 "montgomery":[
  "20810",
  "20811",
  "20812",
  "20813",
  "20814",
  "20815",
  "20816",
  "20817",
  "20818",
  "20824",
  "20825",
  "20827",
  "20830",
  "20832",
  "20833",
  "20837",
  "20838",
  "20839",
  "20841",
  "20842",
  "20847",
  "20848",
  "20849",
  "20850",
  "20851",
  "20852",
  "20853",
  "20854",
  "20855",
  "20857",
  "20859",
  "20860",
  "20861",
  "20862",
  "20866",
  "20868",
  "20871",
  "20872",
  "20874",
  "20875",
  "20876",
  "20877",
  "20878",
  "20879",
  "20880",
  "20882",
  "20883",
  "20884",
  "20885",
  "20886",
  "20889",
  "20891",
  "20892",
  "20894",
  "20895",
  "20896",
  "20897",
  "20898",
  "20899",
  "20901",
  "20902",
  "20903",
  "20904",
  "20905",
  "20906",
  "20907",
  "20908",
  "20910",
  "20911",
  "20912",
  "20913",
  "20914",
  "20915",
  "20916",
  "20918",
  "20993",
  "20997"
 ],
 "princegeorges":[
  "20607",
  "20608",
  "20613",
  "20623",
  "20697",
  "20703",
  "20704",
  "20705",
  "20706",
  "20707",
  "20708",
  "20709",
  "20710",
  "20712",
  "20715",
  "20716",
  "20717",
  "20718",
  "20719",
  "20720",
  "20721",
  "20722",
  "20725",
  "20726",
  "20731",
  "20735",
  "20737",
  "20738",
  "20740",
  "20741",
  "20742",
  "20743",
  "20744",
  "20745",
  "20746",
  "20747",
  "20748",
  "20749",
  "20750",
  "20752",
  "20753",
  "20757",
  "20762",
  "20768",
  "20769",
  "20770",
  "20771",
  "20772",
  "20773",
  "20774",
  "20775",
  "20781",
  "20782",
  "20783",
  "20784",
  "20785",
  "20787",
  "20788",
  "20790",
  "20791",
  "20792",
  "20797",
  "20799"
 ],
 "queenannes":["21607","21617","21619","21623","21628","21638","21644","21656","21657","21658","21666","21668","21690"],
 "somerset":["21817","21821","21824","21836","21838","21853","21857","21866","21867","21871","21890"],
 "stmarys":[
  "20606",
  "20609",
  "20618",
  "20619",
  "20620",
  "20621",
  "20622",
  "20624",
  "20626",
  "20627",
  "20628",
  "20630",
  "20634",
  "20635",
  "20636",
  "20650",
  "20653",
  "20656",
  "20659",
  "20660",
  "20667",
  "20670",
  "20674",
  "20680",
  "20684",
  "20686",
  "20687",
  "20690",
  "20692"
 ],
 "talbot":["21601","21606","21612","21624","21625","21647","21652","21653","21654","21662","21663","21665","21671","21673","21676","21679"],
 "washington":[
  "21711",
  "21713",
  "21715",
  "21719",
  "21720",
  "21721",
  "21722",
  "21733",
  "21734",
  "21740",
  "21741",
  "21742",
  "21746",
  "21747",
  "21748",
  "21749",
  "21750",
  "21756",
  "21767",
  "21779",
  "21781",
  "21782",
  "21783",
  "21795"
 ],
 "wicomico":["21801","21802","21803","21804","21810","21814","21826","21830","21837","21840","21849","21850","21852","21856","21861","21865","21874","21875"],
 "worcester":["21811","21813","21822","21829","21841","21842","21843","21851","21862","21863","21864","21872"]
};
const CHARTERS={
 "annearundel":["Chesapeake Science Point", "Monarch Academy", "Monarch Global Academy PCS Laurel Campus", "New Village Academy"],
 "baltcounty":["Watershed Public Charter"],
 "charles":["Phoenix International School of the Arts"],
 "frederick":["Carroll Creek Montessori Public Charter School", "Frederick Classical Charter School", "Monocacy Valley Montessori School", "Sabillasville Environmental School"],
 "princegeorges":["Chesapeake Math and IT Public Charter", "Chesapeake Math and IT South Public Charter", "College Park Academy", "Imagine Andrews Public Charter", "Imagine Foundations at Leeland PCS", "Imagine Foundations at Morningside PCS", "Imagine Lincoln PCS", "Legends Public Charter School"],
 "stmarys":["Chesapeake Public Charter"],
 "baltcity":["Baltimore International Academy", "Baltimore International Academy West", "Baltimore Leadership School for Young Women", "Baltimore Montessori Public Charter School", "The Belair-Edison School", "City Neighbors Charter School", "City Neighbors Hamilton", "City Neighbors High", "City Springs Elementary/Middle", "Clay Hill Public Charter School", "ConneXions: A Community Based Arts School", "Coppin Academy", "Creative City Public Charter School", "Dream Academy", "Empowerment Academy", "Frederick Elementary", "Furman Templeton Preparatory Academy", "Govans Elementary", "Green Street Academy", "Hampstead Hill Academy", "KIPP Harmony Academy", "KIPP Ujima Village Academy", "Lillie May Carroll Jackson School", "Midtown Academy", "Patterson Park Public Charter School", "Pimlico Elementary/Middle", "The Crossroads School", "The Green School of Baltimore", "Tunbridge Public Charter School", "Wolfe Street Academy"]
};
const PRIVATE={
 "checked":"December 2026",
 "source":"AIMS member directory, the schools' own websites, and MSDE's lists of approved nonpublic and church exempt schools",
 "schools":[
  ["Cristo Rey Jesuit High School","21231","9-12","Roman Catholic","","410-727-3255","cristoreybalt.org"],
  ["Barrie School","20906","PK-12","","","301-576-2800","barrie.org"],
  ["Baltimore Lab School","21218","1-12","","","410-261-5500","www.baltimorelabschool.org"],
  ["Concordia Preparatory School","21286","6-12","Lutheran","","410-825-2323","concordiaprepschool.org"],
  ["Chesapeake Montessori School","21409","PK-8","","","410-757-4740","chesapeake-montessori.com"],
  ["Friends Community School","20740","K-8","Quaker","","301-441-2100","friendscommunityschool.org"],
  ["Christ Episcopal School","20850","PK-8","Episcopal","","301-424-6550","cesrockville.org"],
  ["Friends Meeting School","21754","K-12","Quaker","","301-798-0288","friendsmeetingschool.org"],
  ["Beth Tfiloh Dahan Community School","21208","PK-12","Jewish","","410-486-1900","bethtfiloh.com/school"],
  ["Barnesville School of Arts & Sciences","20838","PK-8","","","301-972-0341","barnesvilleschool.org"],
  ["Connelly School of the Holy Child","20854","6-12","Roman Catholic","Girls","301-365-0955","holychild.org"],
  ["Archbishop Spalding High School","21144","9-12","","","410-969-9105","archbishopspalding.org"],
  ["Bullis School","20854","K-12","","","301-299-8500","bullis.org"],
  ["Charles E. Smith Jewish Day School","20852","PK-12","Jewish","","301-881-1400","cesjds.org"],
  ["Alef Bet Montessori School","20852","PK-6","","","301-556-5010","alefbetmontessori.org"],
  ["Calvert Hall College High School","21286","9-12","","Boys","410-825-4266","calverthall.com"],
  ["Calvert School","21210","K-8","","","410-243-6054","calvertschoolmd.org"],
  ["Concord Hill School","20815","PK-3","","","301-654-2626","concordhill.org"],
  ["Cambridge School","21212","K-8","Christian","","410-486-3686","cambridgeschool.org"],
  ["Evergreen School","20901","PK-3","","","301-942-5979","evergreenschool.com"],
  ["Harford Day School","21014","PK-8","","","410-838-4848","harfordday.org"],
  ["Kent School","21620","PK-8","","","410-778-4100","kentschool.org"],
  ["Grace Episcopal Day School","20895","PK-5","Episcopal","","301-949-5860","geds.org"],
  ["Holton-Arms School","20817","3-12","","Girls","301-365-5300","www.holton-arms.edu"],
  ["Georgetown Preparatory School","20852","9-12","Roman Catholic","Boys","301-493-5000","gprep.org"],
  ["Lucy School","21769","PK-8","","","301-293-1163","lucyschool.org"],
  ["Loyola Blakefield","21204","6-12","Roman Catholic","Boys","410-823-0601","loyolablakefield.org"],
  ["Green Acres School","20852","PK-8","","","301-881-4100","greenacres.org"],
  ["Gilman School","21210","PK-12","","Boys","410-323-3800","www.gilman.edu"],
  ["Garrison Forest School","21117","PK-12","","Girls","410-363-1500","gfs.org"],
  ["Maryvale Preparatory School","21093","6-12","Roman Catholic","Girls","410-252-3366","maryvale.com"],
  ["Gerstell Academy","21048","PK-12","","","410-861-3000","gerstell.org"],
  ["Jemicy School","21117","1-12","","","410-653-2700","jemicyschool.org"],
  ["Glenelg Country School","21042","PK-12","","","410-531-8600","glenelg.org"],
  ["Holy Trinity Episcopal Day School","20769","PK-8","Episcopal","","301-464-3215","htrinity.org"],
  ["Greenspring Montessori School","21093","PK-8","","","410-321-8555","greenspringmontessori.org"],
  ["Landon School","20817","3-12","","Boys","301-320-3200","landon.net"],
  ["Friends School of Baltimore","21210","PK-12","Quaker","","410-649-3200","friendsbalt.org"],
  ["Krieger Schechter Day School","21208","K-8","Jewish","","410-486-8640","ksds.edu"],
  ["Indian Creek School","21032","PK-12","","","410-923-3660","indiancreekschool.org"],
  ["Norwood School","20817","PK-8","","","301-365-2595","norwoodschool.org"],
  ["Mount de Sales Academy","21228","9-12","","Girls","410-744-8498","mountdesalesacademy.org"],
  ["Mount Saint Joseph High School","21229","9-12","","Boys","410-644-3300","msjnet.edu"],
  ["Melvin J. Berman Hebrew Academy","20853","PK-12","","","301-962-9400","bermanhebrewacademy.org"],
  ["Our Lady of Good Counsel High School","20832","9-12","Roman Catholic","","240-283-3200","olgchs.org"],
  ["Radcliffe Creek School","21620","K-8","","","410-778-8150","radcliffecreekschool.org"],
  ["Mater Dei School","20817","1-8","Roman Catholic","Boys","301-365-2700","materdeischool.net"],
  ["Naval Academy Primary & Secondary School","21402","PK-8","","","410-757-3090","napschool.org"],
  ["Montessori School of Westminster","21158","PK-9","","","410-848-6283","montessorischoolofwestminster.org"],
  ["Rochambeau, The French International School","20814","PK-12","","","301-530-8260","rochambeau.org"],
  ["Notre Dame Preparatory School","21286","6-12","Roman Catholic","Girls","410-825-6202","notredameprep.com"],
  ["Ohr Chadash Academy","21208","PK-8","","","410-999-2200","ohrchadashbaltimore.org"],
  ["Mother Seton Academy","21218","6-8","Roman Catholic","","410-563-2833","mothersetonacademy.org"],
  ["Mercy High School","21239","9-12","Roman Catholic","Girls","410-433-8880","mercyhighschool.com"],
  ["McDonogh School","21117","PK-12","","","410-363-0600","mcdonogh.org"],
  ["Oldfields School","21152","8-12","","Girls","410-472-4800","oldfieldsschool.org"],
  ["Montessori International Children's House","21409","PK-6","","","410-757-7789","www.montessoriinternational.org"],
  ["McLean School","20854","K-12","","","301-299-8277","mcleanschool.org"],
  ["Roland Park Country School","21210","PK-12","","Girls","410-323-5500","rpcs.org"],
  ["Sisters Academy of Baltimore","21227","5-8","Roman Catholic","Girls","410-242-1212","sistersacademy.org"],
  ["St. Andrew's Episcopal School","20854","PK-12","Episcopal","","301-983-5200","saes.org"],
  ["Seneca Academy","20874","PK-5","","","301-869-3728","senecaacademy.org"],
  ["St. John's Episcopal School","20832","PK-8","Episcopal","","301-774-6804","stjes.org"],
  ["St. James Academy","21111","PK-8","Episcopal","","410-771-4816","saintjamesacademy.org"],
  ["Saint James School","21740","8-12","Episcopal","","301-733-9330","stjames.edu"],
  ["St. Ignatius Loyola Academy","21230","5-8","Roman Catholic","Boys","410-539-8268","saintignatius.org"],
  ["Stone Ridge School of the Sacred Heart","20814","PK-12","Roman Catholic","Girls","301-657-4322","stoneridgeschool.org"],
  ["St. John's Parish Day School","21042","PK-5","Episcopal","","410-465-7644","stjohnspds.org"],
  ["Severn School","21146","PK-12","","","410-647-7700","severnschool.com"],
  ["St. Anne's School of Annapolis","21403","PK-8","Episcopal","","410-263-8650","stannesschool.org"],
  ["The Academy of the Holy Cross","20895","9-12","","Girls","301-942-2100","academyoftheholycross.org"],
  ["St. Martin's in-the-Field Episcopal School","21146","PK-8","Episcopal","","410-647-7055","stmartinsmd.org"],
  ["Saint Andrew's United Methodist Day School","21037","PK-8","Methodist","","410-266-0952","school.standrewsum.org"],
  ["Sandy Spring Friends School","20860","PK-12","Quaker","","301-774-7455","ssfs.org"],
  ["St. Paul's Schools","21022","PK-12","Episcopal","","410-825-4400","stpaulsmd.org"],
  ["Tarbiyah Academy","21075","PK-8","","","844-827-2492","tarbiyahacademy.com"],
  ["St. Timothy's School","21153","9-12","Episcopal","Girls","410-486-7400","stt.org"],
  ["St. Vincent Pallotti High School","20707","9-12","Roman Catholic","","301-725-3228","pallottihs.org"],
  ["The GreenMount School","21211","K-8","","","410-235-6295","greenmountschool.org"],
  ["The Highlands School","21015","K-8","","","410-836-1415","highlandsschool.net"],
  ["The Woods Academy","20817","PK-8","Roman Catholic","","301-365-3080","woodsacademy.org"],
  ["The Primary Day School","20817","PK-2","","","301-365-4355","theprimarydayschool.org"],
  ["The Country School","21601","PK-8","","","410-822-1935","www.countryschool.org"],
  ["The Key School","21403","PK-12","","","410-263-9231","keyschool.org"],
  ["The Harbor School","20854","PK-3","","","301-365-1100","theharborschool.org"],
  ["The Summit School","21037","1-8","","","410-798-0005","thesummitschool.org"],
  ["The John Carroll School","21014","9-12","Roman Catholic","","410-838-8333","johncarroll.org"],
  ["The Nora School","20910","9-12","","","301-495-6672","noraschool.org"],
  ["The Gunston School","21617","9-12","","","410-758-0620","gunston.org"],
  ["The Salisbury School","21804","PK-12","","","410-742-4464","thesalisburyschool.org"],
  ["The Boys' Latin School of Maryland","21210","PK-12","","Boys","410-377-5192","boyslatinmd.com"],
  ["The Calverton School","20639","PK-12","","","410-535-0216","calvertonschool.org"],
  ["Trinity School, Inc.","21043","PK-8","Roman Catholic","","410-744-1524","trinityschoolmd.org"],
  ["The Bryn Mawr School","21210","PK-12","","Girls","410-323-8800","brynmawrschool.org"],
  ["The Catholic High School of Baltimore","21213","9-12","Roman Catholic","Girls","410-732-6200","thecatholichighschool.org"],
  ["The Park School of Baltimore","21208","PK-12","","","410-339-7070","parkschool.net"],
  ["The Odyssey School","21093","K-8","","","410-580-5551","theodysseyschool.org"],
  ["The Diener School","20814","K-8","","","301-299-4602","thedienerschool.org"],
  ["Wye River Upper School","21617","8-12","","","410-758-2922","wyeriverupperschool.org"],
  ["Washington Waldorf School","20816","PK-12","","","301-229-6107","washingtonwaldorf.org"],
  ["Washington Episcopal School","20816","PK-8","Episcopal","","","w-e-s.org"],
  ["Waldorf School of Baltimore","21209","PK-8","","","410-367-6808","waldorfschoolofbaltimore.org"],
  ["Worcester Preparatory School","21811","PK-12","","","410-641-3575","worcesterprep.org"],
  ["Acton Academy Annapolis", "21012", "K-12", "", "", "303-909-4958", "", "annearundel", "m"],
  ["Ahadu Christian Academy", "20904", "K-5", "", "", "240-623-1795", "", "montgomery", "m"],
  ["The Alim Academy", "20854", "K-12", "", "", "301-340-6713", "", "montgomery", "m"],
  ["Alpha School Bethesda", "20817", "K-8", "", "", "512-265-6281", "", "montgomery", "m"],
  ["Al-Rahmah School", "21244", "K-12", "", "", "410-719-0921", "", "baltcounty", "m"],
  ["Annapolis Area Christian School (Annapolis)", "21401", "K-5", "", "", "410-519-5300", "", "annearundel", "m"],
  ["Annapolis Area Christian School (Severn)", "21144", "6-12", "", "", "410-519-5300", "", "annearundel", "m"],
  ["Annunciation High School", "21727", "9-12", "", "", "301-660-5313", "", "frederick", "m"],
  ["Apple Ridge Montessori School", "21227", "K-1", "", "", "410-818-2000", "", "baltcounty", "m"],
  ["Apple Tree Children's Center", "21030", "K-1", "", "", "410-560-0611", "", "baltcounty", "m"],
  ["Archbishop Curley High School", "21213", "9-12", "", "", "410-485-5000", "", "baltcity", "m"],
  ["The Avalon School", "20902", "K-12", "", "", "301-963-8022", "", "montgomery", "m"],
  ["Aya Center", "21044", "K-6", "", "", "443-459-1299", "", "howard", "m"],
  ["Bais Hamedrash and Mesivta of Baltimore", "21209", "9-12", "", "", "410-486-0006", "", "baltcounty", "m"],
  ["Bais Yaakov Eva Winer High School", "21209", "9-12", "", "", "443-548-7700", "", "baltcounty", "m"],
  ["Bais Yaakov School for Girls", "21117", "K-4", "", "", "443-548-7700", "", "baltcounty", "m"],
  ["Bais Yaakov School for Girls (Rabbi Benjamin Steinberg Middle School)", "21209", "5-8", "", "", "443-548-7700", "", "baltcounty", "m"],
  ["The Baltimore Actors' Theatre Conservatory", "21210", "K-12", "", "", "410-337-8519", "", "baltcity", "m"],
  ["Beginnings Montessori School", "21502", "K-6", "", "", "240-580-3315", "", "allegany", "m"],
  ["Bishop McNamara High School", "20747", "9-12", "", "", "301-735-8401", "", "princegeorges", "m"],
  ["Bishop Walsh School", "21502", "K-12", "", "", "301-724-5360", "", "allegany", "m"],
  ["Bnos Yisroel of Baltimore", "21215", "K-12", "", "", "443-524-3200", "", "baltcity", "m"],
  ["Brookewood School", "20895", "K-12", "", "", "301-949-7997", "", "montgomery", "m"],
  ["Brookfield Christian School", "21029", "K-1", "", "", "410-531-9443", "", "howard", "m"],
  ["Bundles of Joy University", "21804", "K-2", "", "", "410-341-0333", "", "wicomico", "m"],
  ["Butler Montessori", "20874", "K-12", "", "", "301-977-6600", "", "montgomery", "m"],
  ["Chesterton Academy of Annapolis", "21401", "9-12", "", "", "410-855-3216", "", "annearundel", "m"],
  ["Chesterton Academy of St. Mary's", "20609", "9-12", "", "", "301-800-0227", "", "stmarys", "m"],
  ["Chesterton Academy of the Divine Family", "21742", "9-12", "", "", "240-237-3773", "", "washington", "m"],
  ["Children's Magnet Montessori School", "21117", "K-1", "", "", "410-654-4050", "", "baltcounty", "m"],
  ["Children's Manor Montessori School", "21043", "K-5", "", "", "410-461-6070", "", "howard", "m"],
  ["Children's Manor Montessori School and Day Care (Rockville)", "20850", "K-5", "", "", "240-328-1012", "", "montgomery", "m"],
  ["Children's Manor Montessori School and Day Care (Baltimore)", "21244", "K-5", "", "", "410-265-9560", "", "baltcounty", "m"],
  ["Christian Academy of Laurel", "20707", "K-8", "", "", "301-490-1076", "", "princegeorges", "m"],
  ["Church of the Redeemer Parish Day School", "21210", "K-2", "", "", "410-435-9510", "", "baltcity", "m"],
  ["Clinton Grace Christian School", "20735", "K-12", "", "", "301-868-1600", "", "princegeorges", "m"],
  ["Columbia Academy", "21046", "K-8", "", "", "410-312-7413", "", "howard", "m"],
  ["Columbia Montessori School", "21044", "K-1", "", "", "410-772-8353", "", "howard", "m"],
  ["Community Initiatives Academy", "21205", "1-12", "", "", "443-630-3358", "", "baltcity", "m"],
  ["The Community School", "21211", "7-12", "", "", "410-467-4920", "", "baltcity", "m"],
  ["Cornerstone Academy", "21771", "K-12", "", "", "301-829-4730", "", "howard", "m"],
  ["Crossway Community Montessori School", "20895", "K-3", "", "", "301-929-2505", "", "montgomery", "m"],
  ["DeMatha Catholic High School", "20781", "9-12", "", "", "240-764-2200", "", "princegeorges", "m"],
  ["Discovery Lane", "20601", "K-6", "", "", "240-803-5263", "", "charles", "m"],
  ["Divine Mercy Academy", "21122", "K-8", "", "", "410-705-0778", "", "annearundel", "m"],
  ["Don Bosco Cristo Rey High School", "20912", "9-12", "", "", "301-891-4750", "", "montgomery", "m"],
  ["Elizabeth Seton High School", "20710", "9-12", "", "", "301-864-4532", "", "princegeorges", "m"],
  ["Emmanuel Lutheran School", "21228", "K-8", "", "", "410-744-0015", "", "baltcounty", "m"],
  ["Executive Child Development Center", "20852", "K-1", "", "", "301-496-9411", "", "montgomery", "m"],
  ["Fellowship Christian School", "20874", "K-5", "", "", "301-540-3110", "", "montgomery", "m"],
  ["Fernwood Montessori School", "20814", "K-6", "", "", "301-469-4888", "", "montgomery", "m"],
  ["Franklin Country Day Montessori School", "20850", "K-3", "", "", "301-279-2799", "", "montgomery", "m"],
  ["Frederick Country Day Montessori School", "21701", "K-4", "", "", "301-694-7000", "", "frederick", "m"],
  ["Fusion Academy Columbia", "21044", "4-12", "", "", "410-988-3962", "", "howard", "m"],
  ["Fusion Academy Rockville", "20850", "4-12", "", "", "301-251-5130", "", "montgomery", "m"],
  ["Georgetown Hill School-Potomac Village", "20854", "K-1", "", "", "301-637-9062", "", "montgomery", "m"],
  ["German International School Washington, D.C.", "20854", "K-12", "", "", "301-767-3800", "", "montgomery", "m"],
  ["Glenwood Academy", "21784", "1-12", "", "", "410-489-6959", "", "carroll", "m"],
  ["The Goddard School in Gaithersburg", "20878", "K-3", "", "", "301-208-8787", "", "montgomery", "m"],
  ["Grace Academy", "21740", "K-12", "", "", "301-733-2033", "", "washington", "m"],
  ["Grace Christian Academy of Maryland", "20601", "K-12", "", "", "301-645-7438", "", "charles", "m"],
  ["Grace Classical Academy", "21015", "K-12", "", "", "410-734-6111", "", "harford", "m"],
  ["Griggs International Academy", "20904", "K-12", "", "", "301-680-6585", "", "montgomery", "m"],
  ["H.O.P.E. Academy", "21213", "K-5", "", "", "410-327-9020", "", "baltcity", "m"],
  ["Heaven Sent Early Learning Center", "20772", "K-5", "", "", "301-627-3946", "", "princegeorges", "m"],
  ["The Heights School", "20854", "3-12", "", "", "301-365-4300", "", "montgomery", "m"],
  ["Heritage Academy", "21740", "K-12", "", "", "301-582-2600", "", "washington", "m"],
  ["Highland View Academy", "21740", "9-12", "", "", "301-739-8480", "", "washington", "m"],
  ["Indigo Montessori", "21211", "K-2", "", "", "410-929-2648", "", "baltcity", "m"],
  ["Israel Henry Beren High School", "21208", "9-12", "", "", "410-484-7200", "", "baltcounty", "m"],
  ["Jamon Montessori Day School", "20904", "K-2", "", "", "301-384-3131", "", "montgomery", "m"],
  ["The Journey School", "21045", "K-8", "", "", "410-772-6378", "", "howard", "m"],
  ["JTCC School", "20740", "6-12", "", "", "301-779-8000", "", "princegeorges", "m"],
  ["The Julia Brown School (Laurel)", "20723", "K-3", "", "", "301-498-0604", "", "howard", "m"],
  ["The Julia Brown School (Silver Spring)", "20904", "K-3", "", "", "301-622-7808", "", "montgomery", "m"],
  ["The Julia Brown School (Columbia)", "21045", "K-3", "", "", "301-498-0604", "", "howard", "m"],
  ["The Julia Brown School (Olney)", "20832", "K-3", "", "", "301-774-5700", "", "montgomery", "m"],
  ["Kings and Priests Academy", "20904", "K-8", "", "", "301-438-2012", "", "montgomery", "m"],
  ["The King's Christian Academy", "20620", "K-12", "", "", "301-994-3080", "", "stmarys", "m"],
  ["Lanham Christian School", "20706", "K-12", "", "", "301-552-9102", "", "princegeorges", "m"],
  ["Legacy School", "21784", "1-8", "", "", "410-549-1717", "", "carroll", "m"],
  ["Loftin Love Christian Academy", "21244", "K-4", "", "", "410-655-2738", "", "baltcounty", "m"],
  ["The Loyola School", "21202", "K-4", "", "", "443-563-2589", "", "baltcity", "m"],
  ["The Maddux School", "20854", "K-3", "", "", "301-469-0223", "", "montgomery", "m"],
  ["The Manor Montessori School", "20854", "K-3", "", "", "301-299-7400", "", "montgomery", "m"],
  ["Maryland International School", "21075", "1-12", "", "", "410-220-3792", "", "howard", "m"],
  ["Mater Amoris Montessori School", "20861", "K-8", "", "", "301-774-7468", "", "montgomery", "m"],
  ["Meadows Montessori", "21702", "K-3", "", "", "301-662-8910", "", "frederick", "m"],
  ["Mesivta Kesser Torah of Baltimore", "21208", "9-12", "", "", "410-538-2402", "", "baltcounty", "m"],
  ["Montessori Manor", "21131", "K-8", "", "", "410-683-1771", "", "baltcounty", "m"],
  ["Mother Catherine Academy", "20659", "K-8", "", "", "301-884-3165", "", "stmarys", "m"],
  ["Mount Aviat Academy", "21916", "K-8", "", "", "410-398-2206", "", "cecil", "m"],
  ["MSL International Children's Academy (Germantown)", "20876", "K-1", "", "", "301-528-9244", "", "montgomery", "m"],
  ["MSL International Children's Academy (Owings Mills)", "21117", "K-1", "", "", "410-902-1151", "", "baltcounty", "m"],
  ["Mt. Zion Baptist Christian School", "21239", "K-12", "", "", "410-426-2309", "", "baltcity", "m"],
  ["Mt. Zion Preparatory Academy", "20706", "9-12", "", "", "240-470-7014", "", "princegeorges", "m"],
  ["The New Century School", "21231", "K-8", "", "", "410-929-4116", "", "baltcity", "m"],
  ["New Chapel Christian Academy", "20748", "K-3", "", "", "301-899-0877", "", "princegeorges", "m"],
  ["New Hope Academy", "20784", "K-12", "", "", "301-459-7311", "", "princegeorges", "m"],
  ["North Carroll Community School", "21158", "K-8", "", "", "410-386-0655", "", "carroll", "m"],
  ["Oneness-Family High School of Washington", "20895", "9-12", "", "", "301-652-7751", "", "montgomery", "m"],
  ["Oneness-Family Middle School", "20815", "7-8", "", "", "301-652-7751", "", "montgomery", "m"],
  ["The Oneness-Family Peace School", "20815", "K-6", "", "", "301-652-7751", "", "montgomery", "m"],
  ["OneSchool Global Chesapeake Campus", "21085", "3-12", "", "", "410-676-1138", "", "harford", "m"],
  ["Our Lady of Mount Carmel School", "21221", "K-12", "", "", "410-238-1163", "", "baltcounty", "m"],
  ["Paint Branch Montessori School", "20868", "K-3", "", "", "301-434-0373", "", "montgomery", "m"],
  ["Pearson Online Academy", "21202", "K-12", "", "", "877-621-0295", "", "baltcity", "m"],
  ["Perry Hall Christian School", "21128", "K-12", "", "", "410-256-4886", "", "baltcounty", "m"],
  ["Pilgrim Christian Day School", "21207", "K-5", "", "", "410-484-9240", "", "baltcounty", "m"],
  ["The Primary Montessori Day School", "20850", "K-3", "", "", "301-309-9532", "", "montgomery", "m"],
  ["Quality Time Learning Center", "20910", "K-1", "", "", "301-588-3350", "", "montgomery", "m"],
  ["Reid Temple Christian Academy", "20769", "K-8", "", "", "301-860-6570", "", "princegeorges", "m"],
  ["Saint Frances Academy", "21202", "6-12", "", "", "410-539-5794", "", "baltcity", "m"],
  ["Saint John's Catholic Preparatory School", "21717", "9-12", "", "", "301-662-4210", "", "frederick", "m"],
  ["Salisbury Christian School", "21804", "K-12", "", "", "410-546-0661", "", "wicomico", "m"],
  ["Sanabil School", "21075", "K-8", "", "", "410-701-9878", "", "howard", "m"],
  ["She'arim High School", "20853", "9-12", "", "", "301-348-1323", "", "montgomery", "m"],
  ["Sidwell Friends School", "20814", "K-4", "", "", "202-537-6900", "", "montgomery", "m"],
  ["The Siena School", "20901", "4-12", "", "", "301-244-3600", "", "montgomery", "m"],
  ["Silver Oaks Cooperative School", "20903", "K-2", "", "", "443-598-2565", "", "montgomery", "m"],
  ["SOLL Academy", "21117", "1-8", "", "", "443-754-3802", "", "baltcounty", "m"],
  ["Spartek Academy", "21045", "K-10", "", "", "410-343-9780", "", "howard", "m"],
  ["Sprindale Preparatory School", "21776", "K-12", "", "", "443-671-0072", "", "carroll", "m"],
  ["SS. Peter and Paul High School", "21601", "9-12", "", "", "410-822-2275", "", "talbot", "m"],
  ["St. John's Lutheran School", "21057", "K-1", "", "", "410-592-8019", "", "baltcounty", "m"],
  ["St. Martin's School of Annapolis", "21403", "K-8", "", "", "410-269-1955", "", "annearundel", "m"],
  ["St. Mary's High School", "21401", "9-12", "", "", "410-263-3294", "", "annearundel", "m"],
  ["St. Mary's Ryken High School", "20650", "9-12", "", "", "301-475-2814", "", "stmarys", "m"],
  ["St. Paul Lutheran School", "21228", "K-5", "", "", "410-747-1924", "", "baltcounty", "m"],
  ["St. Paul's Lutheran School", "21061", "K-8", "", "", "410-766-5790", "", "annearundel", "m"],
  ["St. Peter's Elementary School", "21236", "K-5", "", "", "410-665-4521", "", "baltcounty", "m"],
  ["St. Thomas More Academy", "21769", "K-8", "", "", "240-490-5479", "", "frederick", "m"],
  ["Stepping Stones Learning Academy", "21826", "K-12", "", "", "410-341-7668", "", "wicomico", "m"],
  ["Sulam School", "20853", "K-8", "", "", "301-348-1323", "", "montgomery", "m"],
  ["Takoma Academy", "20912", "9-12", "", "", "301-434-4700", "", "montgomery", "m"],
  ["Takoma Academy Preparatory School", "20912", "K-8", "", "", "301-422-3858", "", "montgomery", "m"],
  ["Takoma Montessori School", "20912", "K-1", "", "", "301-304-3104", "", "montgomery", "m"],
  ["Talmudical Academy of Baltimore", "21208", "K-12", "", "", "410-484-6600", "", "baltcounty", "m"],
  ["The Springwell School", "20910", "K-9", "", "", "301-578-6885", "", "montgomery", "m"],
  ["The Tidewater School", "20639", "K-6", "", "", "410-257-0533", "", "calvert", "m"],
  ["The Tome School", "21901", "K-12", "", "", "410-287-2050", "", "cecil", "m"],
  ["Tong Le Montessori School", "21202", "K-6", "", "", "410-929-1628", "", "baltcity", "m"],
  ["Torah School of Greater Washington", "20910", "K-6", "", "", "301-962-8003", "", "montgomery", "m"],
  ["Tri-State Christian Academy", "21921", "K-12", "", "", "410-398-6444", "", "cecil", "m"],
  ["Unselds' School", "21229", "K-8", "", "", "410-947-1110", "", "baltcity", "m"],
  ["Washington American High School", "21228", "9-12", "", "", "410-570-0921", "", "baltcounty", "m"],
  ["Washington Christian Academy", "20832", "K-12", "", "", "240-390-0429", "", "montgomery", "m"],
  ["Watson Hall Montessori School", "21228", "K-6", "", "", "443-708-2926", "", "baltcounty", "m"],
  ["West Nottingham Academy", "21917", "9-12", "", "", "410-658-5556", "", "cecil", "m"],
  ["Whole Kids Academy", "20852", "K-2", "", "", "240-242-4957", "", "montgomery", "m"],
  ["Wicomico Day School", "21804", "K-8", "", "", "410-546-5451", "", "wicomico", "m"],
  ["Willow Park Academy", "21244", "K-4", "", "", "410-277-9354", "", "baltcounty", "m"],
  ["The Winchester School", "20906", "K-2", "", "", "301-598-2266", "", "montgomery", "m"],
  ["Windsor Christian Academy", "21244", "K-5", "", "", "410-496-8270", "", "baltcounty", "m"],
  ["Yeshiva of Greater Washington (Silver Spring, 20902)", "20902", "7-12", "", "", "301-649-7077", "", "montgomery", "m"],
  ["Yeshiva of Greater Washington (Silver Spring, 20910)", "20910", "7-12", "", "", "301-962-5111", "", "montgomery", "m"],
  ["Yeshivas Mekor Chaim", "21208", "9-12", "", "", "410-578-1111", "", "baltcity", "m"],
  ["Al-Huda School", "20740", "K-12", "", "", "301-982-2402", "", "princegeorges", "c"],
  ["Archbishop Borders Elementary School", "21224", "K-8", "", "", "410-276-6534", "", "baltcity", "c"],
  ["Archbishop Neale Elementary School", "20646", "K-8", "", "", "301-934-9595", "", "charles", "c"],
  ["Arlington Baptist School", "21244", "K-12", "", "", "410-655-9300", "", "baltcounty", "c"],
  ["Arnold Christian Academy", "21012", "K-8", "", "", "410-544-1882", "", "annearundel", "c"],
  ["Arts & Ideas Sudbury School", "21214", "K-12", "", "", "410-426-0001", "", "baltcity", "c"],
  ["Arundel Christian School", "21076", "K-12", "", "", "410-859-8573", "", "annearundel", "c"],
  ["Atholton Adventist Academy", "21044", "K-10", "", "", "410-740-2425", "", "howard", "c"],
  ["Baltimore Junior Academy", "21215", "K-8", "", "", "410-542-6758", "", "baltcity", "c"],
  ["Baltimore Torah School", "21215", "9-12", "", "", "410-585-1801", "", "baltcity", "c"],
  ["Baltimore-White Marsh Adventist School", "21237", "K-7", "", "", "410-663-1819", "", "baltcounty", "c"],
  ["Bay Montessori School", "20653", "K-7", "", "", "301-737-2421", "", "stmarys", "c"],
  ["Bayaan Academy", "21244", "3-12", "", "", "888-811-4275", "", "baltcounty", "c"],
  ["Belair Baptist Christian Academy", "20715", "K-12", "", "", "301-262-0578", "", "princegeorges", "c"],
  ["Bethel Christian Academy (Havre De Grace)", "21078", "K-11", "", "", "410-939-0174", "", "harford", "c"],
  ["Bethel Christian Academy (Savage)", "20763", "K-8", "", "", "301-725-4673", "", "howard", "c"],
  ["Bittinger Mennonite School", "21522", "1-12", "", "", "", "", "garrett", "c"],
  ["Calvary Baptist Church Academy", "21061", "K-12", "", "", "410-768-5324", "", "annearundel", "c"],
  ["Calvary Baptist School", "21222", "K-12", "", "", "410-285-2193", "", "baltcounty", "c"],
  ["Calvary Christian Academy", "21502", "K-12", "", "", "301-729-0791", "", "allegany", "c"],
  ["Cardinal Hickey Academy", "20736", "K-8", "", "", "410-286-0404", "", "calvert", "c"],
  ["Cardinal Shehan School", "21239", "K-8", "", "", "410-433-2775", "", "baltcity", "c"],
  ["Carroll Christian Schools", "21157", "K-12", "", "", "410-876-3838", "", "carroll", "c"],
  ["Chapelgate Christian Academy", "21104", "K-12", "", "", "410-442-5888", "", "howard", "c"],
  ["Cheder Chabad", "21215", "K-10", "", "", "410-585-1498", "", "baltcity", "c"],
  ["Cheder D'Kahal Chassidim", "21215", "K-7", "", "", "410-764-3200", "", "baltcity", "c"],
  ["Chesapeake Christian Academy", "21035", "K-7", "", "", "410-798-1413", "", "annearundel", "c"],
  ["Chesapeake Christian School", "21601", "K-12", "", "", "410-822-7600", "", "talbot", "c"],
  ["Chestertown Christian Academy", "21620", "K-12", "", "", "410-778-5855", "", "kent", "c"],
  ["Christian Covenant Academy", "21128", "7-12", "", "", "443-939-6007", "", "baltcounty", "c"],
  ["Clover Hill Mennonite School", "20650", "1-8", "", "", "", "", "stmarys", "c"],
  ["Conococheague Mennonite School", "21740", "1-10", "", "", "301-797-2074", "", "washington", "c"],
  ["Countryside Christian School", "21613", "K-3", "", "", "410-228-0574", "", "dorchester", "c"],
  ["Covenant Life School", "20877", "K-12", "", "", "301-869-4500", "", "montgomery", "c"],
  ["Divine Peace Lutheran School", "20774", "K-8", "", "", "301-350-4522", "", "princegeorges", "c"],
  ["Edwards Academy Christian Institute of Learning", "21286", "K-10", "", "", "443-418-8762", "", "baltcounty", "c"],
  ["Elvaton Christian Academy", "21108", "K-8", "", "", "410-647-3224", "", "annearundel", "c"],
  ["Emmorton Baptist Academy", "21015", "K-12", "", "", "410-569-0585", "", "harford", "c"],
  ["Faith Christian School", "21668", "K-12", "", "", "410-438-6001", "", "queenannes", "c"],
  ["Father Andrew White, SJ School", "20650", "K-8", "", "", "301-475-9795", "", "stmarys", "c"],
  ["Fellowship Baptist Academy", "20772", "1-12", "", "", "301-868-7265", "", "princegeorges", "c"],
  ["Flintstone Mennonite School", "21530", "1-10", "", "", "301-478-2424", "", "allegany", "c"],
  ["Forcey Christian School", "20904", "K-8", "", "", "301-622-2281", "", "montgomery", "c"],
  ["Frederick Baptist Academy", "21703", "1-12", "", "", "301-473-8900", "", "frederick", "c"],
  ["Frederick Christian Academy", "21703", "K-12", "", "", "301-473-8990", "", "frederick", "c"],
  ["Friendship Adventist School", "21090", "K-7", "", "", "410-859-9909", "", "annearundel", "c"],
  ["From the Heart Christian School", "20746", "K-12", "", "", "301-899-2968", "", "princegeorges", "c"],
  ["George E. Peters Seventh Day Adventist Elementary School", "20783", "K-8", "", "", "301-559-6710", "", "princegeorges", "c"],
  ["Global Vision Christian School Broadfording", "21740", "K-12", "", "", "301-797-8886", "", "washington", "c"],
  ["Glyndon Christian School", "21071", "K-1", "", "", "410-861-0707", "", "baltcounty", "c"],
  ["Grace Christian School", "20715", "K-8", "", "", "301-262-0158", "", "princegeorges", "c"],
  ["Grace Lutheran School", "20646", "K-8", "", "", "301-932-0963", "", "charles", "c"],
  ["Granite Baptist Academy", "21061", "K-12", "", "", "410-761-1118", "", "annearundel", "c"],
  ["Greater Grace Christian Academy", "21206", "K-12", "", "", "410-485-0700", "", "baltcity", "c"],
  ["Hampden Christian School", "21211", "K-8", "", "", "410-338-2889", "", "baltcity", "c"],
  ["Harford Christian School", "21034", "K-12", "", "", "410-457-5103", "", "harford", "c"],
  ["Hillside Mennonite School", "21740", "1-10", "", "", "301-223-6438", "", "washington", "c"],
  ["Holly Grove Christian School", "21871", "K-12", "", "", "410-957-0222", "", "somerset", "c"],
  ["Holy Redeemer Elementary School (College Park)", "20740", "K-8", "", "", "301-474-3993", "", "princegeorges", "c"],
  ["Holy Redeemer School (Kensington)", "20895", "K-8", "", "", "301-679-7112", "", "montgomery", "c"],
  ["Horizon Mennonite School", "21740", "K-12", "", "", "301-790-2252", "", "washington", "c"],
  ["ICM Academy", "20879", "K-3", "", "", "240-543-0206", "", "montgomery", "c"],
  ["Immaculate Conception School", "21204", "K-8", "", "", "410-427-4801", "", "baltcounty", "c"],
  ["Immaculate Heart of Mary School", "21286", "K-8", "", "", "410-668-8466", "", "baltcounty", "c"],
  ["Independent Baptist Academy", "20735", "K-12", "", "", "301-856-1616", "", "princegeorges", "c"],
  ["Islamic Community School", "21217", "1-12", "", "", "410-669-0655", "", "baltcity", "c"],
  ["Janes Christian Academy", "21911", "K-5", "", "", "410-658-6808", "", "cecil", "c"],
  ["JEWELS School", "21209", "K-8", "", "", "410-415-3515", "", "baltcounty", "c"],
  ["Lamb of God School", "21227", "K-8", "", "", "410-242-4100", "", "baltcounty", "c"],
  ["Leo M. Bernstein Jewish Academy of Fine Arts", "20902", "K-4", "", "", "301-592-8433", "", "montgomery", "c"],
  ["Lighthouse Christian Academy (Cumberland)", "21502", "K-12", "", "", "301-777-7375", "", "allegany", "c"],
  ["Lighthouse Christian Academy (Stevensville)", "21666", "K-8", "", "", "410-643-3034", "", "queenannes", "c"],
  ["Little Flower School (Bethesda)", "20816", "K-8", "", "", "301-320-3273", "", "montgomery", "c"],
  ["Little Flower School (Great Mills)", "20634", "K-8", "", "", "301-994-0404", "", "stmarys", "c"],
  ["Living Grace Christian School", "20886", "K-12", "", "", "301-840-9830", "", "montgomery", "c"],
  ["Living Hope Christian School", "21838", "1-12", "", "", "410-623-2510", "", "somerset", "c"],
  ["M & M Learning Center", "20740", "K-12", "", "", "703-544-6045", "", "princegeorges", "c"],
  ["Maranatha Baptist Church Academy", "21922", "2-11", "", "", "410-398-2893", "", "cecil", "c"],
  ["Maranatha Christian School", "21206", "K-12", "", "", "443-438-5928", "", "baltcity", "c"],
  ["Mechanicsville Mennonite Christian Day School", "20659", "1-10", "", "", "301-373-5733", "", "stmarys", "c"],
  ["Mesivta Shaarei Chaim", "21209", "9-12", "", "", "410-656-9827", "", "baltcity", "c"],
  ["Monsignor Slade Catholic School", "21061", "K-8", "", "", "410-766-7130", "", "annearundel", "c"],
  ["Most Blessed Sacrament Catholic School", "21811", "K-8", "", "", "410-208-1600", "", "worcester", "c"],
  ["Mother Mary Lange Catholic School", "21201", "K-8", "", "", "443-884-9800", "", "baltcity", "c"],
  ["Mother of God School", "20879", "K-8", "", "", "301-990-2088", "", "montgomery", "c"],
  ["Mother Seton School", "21727", "K-8", "", "", "301-447-3161", "", "frederick", "c"],
  ["Mount Clare Christian School", "21223", "1-12", "", "", "410-947-5981", "", "baltcity", "c"],
  ["Mt. Aetna SDA School", "21740", "K-8", "", "", "301-824-3875", "", "washington", "c"],
  ["Olney Adventist Preparatory School", "20832", "K-8", "", "", "301-570-2500", "", "montgomery", "c"],
  ["Open Bible Christian Academy", "21087", "K-12", "", "", "410-593-9940", "", "baltcounty", "c"],
  ["Our Lady of Hope/St. Luke School", "21222", "K-8", "", "", "410-288-2793", "", "baltcounty", "c"],
  ["Our Lady of Lourdes School", "20814", "K-8", "", "", "301-654-5376", "", "montgomery", "c"],
  ["Our Lady of Mercy School", "20854", "K-8", "", "", "301-365-4477", "", "montgomery", "c"],
  ["Our Lady of Perpetual Help School", "21043", "K-8", "", "", "410-744-4251", "", "howard", "c"],
  ["Our Lady Star of the Sea School", "20688", "K-8", "", "", "410-326-3171", "", "calvert", "c"],
  ["Paradise Mennonite School", "21742", "1-11", "", "", "301-733-1368", "", "washington", "c"],
  ["PAX Academy", "20902", "K-12", "", "", "240-305-1441", "", "montgomery", "c"],
  ["Pin Cushion Mennonite School", "20650", "1-7", "", "", "", "", "stmarys", "c"],
  ["Polaris Village Academy", "21601", "K-2", "", "", "410-714-0275", "", "talbot", "c"],
  ["Redeemer Classical Christian School", "21087", "K-12", "", "", "410-592-9625", "", "baltcounty", "c"],
  ["Resurrection/St. Paul School", "21042", "K-8", "", "", "410-461-9111", "", "howard", "c"],
  ["Riverdale Baptist School", "20774", "K-12", "", "", "301-249-7000", "", "princegeorges", "c"],
  ["Rock Church Academy", "21234", "K-9", "", "", "410-882-0807", "", "baltcounty", "c"],
  ["Rockbridge Academy", "21032", "K-12", "", "", "410-923-1171", "", "annearundel", "c"],
  ["Rosedale Christian Academy", "21237", "K-12", "", "", "410-687-6844", "", "baltcounty", "c"],
  ["Royal International Christian Academy", "21162", "K-11", "", "", "443-317-8056", "", "baltcounty", "c"],
  ["Sacred Heart School", "21071", "K-8", "", "", "410-833-0857", "", "baltcounty", "c"],
  ["Saint Columba School", "20745", "K-8", "", "", "301-567-6212", "", "princegeorges", "c"],
  ["Saint Francis International School", "20903", "K-8", "", "", "301-434-2344", "", "montgomery", "c"],
  ["Saint Jerome Academy", "20781", "K-8", "", "", "301-277-4568", "", "princegeorges", "c"],
  ["Salisbury Baptist Academy", "21804", "1-8", "", "", "410-546-4455", "", "wicomico", "c"],
  ["Salisbury Mennonite School", "21875", "K-10", "", "", "443-735-5060", "", "wicomico", "c"],
  ["School of the Cathedral of Mary Our Queen", "21210", "K-8", "", "", "410-464-4100", "", "baltcity", "c"],
  ["School of the Incarnation", "21054", "K-8", "", "", "410-519-2285", "", "annearundel", "c"],
  ["Seaside Christian Academy", "21842", "K-12", "", "", "410-213-7595", "", "worcester", "c"],
  ["Smithson's Christian School", "21655", "2-8", "", "", "410-714-9212", "", "caroline", "c"],
  ["Southern Maryland Christian Academy", "20695", "K-12", "", "", "301-870-2550", "", "charles", "c"],
  ["Spencerville Adventist Academy", "20868", "K-12", "", "", "301-421-9101", "", "montgomery", "c"],
  ["SS. Peter and Paul Elementary School", "21601", "K-8", "", "", "410-822-2251", "", "talbot", "c"],
  ["St. Ambrose School", "20785", "K-8", "", "", "301-773-0223", "", "princegeorges", "c"],
  ["St. Andrew Apostle School", "20902", "K-8", "", "", "301-649-3555", "", "montgomery", "c"],
  ["St. Augustine School", "21075", "K-8", "", "", "410-796-3040", "", "howard", "c"],
  ["St. Bartholomew's School", "20817", "K-8", "", "", "301-229-5586", "", "montgomery", "c"],
  ["St. Bernadette School", "20901", "K-8", "", "", "301-593-5611", "", "montgomery", "c"],
  ["St. Casimir Catholic School", "21224", "K-8", "", "", "410-342-2681", "", "baltcity", "c"],
  ["St. Elizabeth School", "20852", "K-8", "", "", "301-881-1824", "", "montgomery", "c"],
  ["St. Francis de Sales Catholic School", "21801", "K-8", "", "", "410-749-9907", "", "wicomico", "c"],
  ["St. Francis of Assisi School", "21218", "K-8", "", "", "410-467-1683", "", "baltcity", "c"],
  ["St. Jane de Chantal School", "20814", "K-8", "", "", "301-530-1221", "", "montgomery", "c"],
  ["St. Joan of Arc School", "21001", "K-8", "", "", "410-272-1387", "", "harford", "c"],
  ["St. John Regional Catholic School", "21702", "K-8", "", "", "301-662-6722", "", "frederick", "c"],
  ["St. John School", "21157", "K-8", "", "", "410-848-4744", "", "carroll", "c"],
  ["St. John the Baptist School", "20904", "K-8", "", "", "301-622-3076", "", "montgomery", "c"],
  ["St. John the Evangelist School (Clinton)", "20735", "K-8", "", "", "301-868-2010", "", "princegeorges", "c"],
  ["St. John the Evangelist School (Hydes)", "21082", "K-8", "", "", "410-592-9585", "", "baltcounty", "c"],
  ["St. John the Evangelist School (Severna Park)", "21146", "K-8", "", "", "410-647-2283", "", "annearundel", "c"],
  ["St. John the Evangelist School (Silver Spring)", "20902", "K-8", "", "", "301-681-7656", "", "montgomery", "c"],
  ["St. John's School", "20636", "K-8", "", "", "301-373-2142", "", "stmarys", "c"],
  ["St. Joseph Regional School", "20705", "K-8", "", "", "301-937-7145", "", "princegeorges", "c"],
  ["St. Joseph School", "21236", "K-8", "", "", "410-256-8026", "", "baltcounty", "c"],
  ["St. Joseph's School", "21030", "K-8", "", "", "410-683-0600", "", "baltcounty", "c"],
  ["St. Jude Catholic School", "20853", "K-8", "", "", "301-946-7888", "", "montgomery", "c"],
  ["St. Louis School", "21029", "K-8", "", "", "410-531-6664", "", "howard", "c"],
  ["St. Margaret School", "21014", "K-8", "", "", "410-879-1113", "", "harford", "c"],
  ["St. Mark School", "21228", "K-8", "", "", "410-744-6560", "", "baltcounty", "c"],
  ["St. Martin of Tours School", "20877", "K-8", "", "", "301-840-1748", "", "montgomery", "c"],
  ["St. Mary of the Assumption School", "20772", "K-8", "", "", "301-627-4170", "", "princegeorges", "c"],
  ["St. Mary's Elementary School", "21401", "K-8", "", "", "410-263-2869", "", "annearundel", "c"],
  ["St. Mary's School (Bryantown)", "20617", "K-8", "", "", "301-932-6883", "", "charles", "c"],
  ["St. Mary's School (Rockville)", "20852", "K-8", "", "", "301-762-4179", "", "montgomery", "c"],
  ["St. Patrick School", "20853", "K-8", "", "", "301-929-9672", "", "montgomery", "c"],
  ["St. Peter's School (Olney)", "20832", "K-8", "", "", "301-774-9112", "", "montgomery", "c"],
  ["St. Peter's School (Waldorf)", "20601", "K-8", "", "", "301-843-1955", "", "charles", "c"],
  ["St. Stephen School", "21087", "K-8", "", "", "410-592-7617", "", "baltcounty", "c"],
  ["St. Stephen's Classical Christian Academy", "21784", "K-8", "", "", "410-795-1249", "", "carroll", "c"],
  ["St. Ursula School", "21234", "K-8", "", "", "410-665-3533", "", "baltcounty", "c"],
  ["Swanton Mennonite Fellowship School", "21561", "1-8", "", "", "301-387-4380", "", "garrett", "c"],
  ["Tashbar", "21208", "K-8", "", "", "443-570-1773", "", "baltcounty", "c"],
  ["The Academy of Saint Matthias the Apostle", "20706", "K-8", "", "", "301-577-9412", "", "princegeorges", "c"],
  ["The Greater Youth Academy", "21223", "K-8", "", "", "410-945-7300", "", "baltcity", "c"],
  ["The Mandala School", "20715", "K-9", "", "", "410-227-4103", "", "princegeorges", "c"],
  ["The Maven Academy", "21401", "6-12", "", "", "410-216-7070", "", "annearundel", "c"],
  ["The Mt. Pleasant Christian School", "21206", "K-5", "", "", "410-325-4827", "", "baltcounty", "c"],
  ["The Wesley School", "20736", "K-5", "", "", "410-257-0642", "", "calvert", "c"],
  ["Torah Institute of Baltimore", "21117", "K-8", "", "", "410-654-3500", "", "baltcounty", "c"],
  ["True Love Ministries Academy", "21208", "4-9", "", "", "410-653-6322", "", "baltcounty", "c"],
  ["Wellspring Christian Family Schools", "21780", "K-12", "", "", "301-241-2072", "", "frederick", "c"],
  ["Zion's Christian Academy", "21224", "K-5", "", "", "410-631-4004", "", "baltcity", "c"]
 ]
};
const LANG_PACKS={
 "am":["lang/am.5c805f4e.json","5c805f4ec0dd144a7e7765ba99f4b3e10186d5b96c86e5bf56020a97aab72547"],
 "es":["lang/es.b251bd12.json","b251bd12aebb984cb934162de5dfb039a50df7c7bd7e62f624c0c7d6ae9b8a36"],
 "fr":["lang/fr.b3a5c664.json","b3a5c664dbb7467158036f9f633e576dadd2cb92f0a474d70551cfd24fba9f46"],
 "ko":["lang/ko.a7512ce4.json","a7512ce4769d06cef8549bf31ecdc9e8ba65830bd6dc135a2b05132c24ab7af8"],
 "pt":["lang/pt.a70f30bf.json","a70f30bf26d215ea1e15a59018fc657cc2e5d5461e2e28547b83c1ce4bef5838"],
 "vi":["lang/vi.2ed53e72.json","2ed53e72acd47b516ac0117154f463cb2fb738a7317da219206eef7ec6fed54a"],
 "zh":["lang/zh.3dd85f88.json","3dd85f8856b7b02ef3c69feca667cefb622f06544a076dba69e40fba1fa25f82"],
 "ar":["lang/ar.fb32eea7.json","fb32eea7a0291f409a3a43ea73ed952507117813fd9aaa72123369ba88be7d71"],
 "bn":["lang/bn.2fe138ed.json","2fe138ed51575dc5ab892aa42e8058c95b2cc92bbd630c9cf0cc43182837588f"],
 "my":["lang/my.2ad280e8.json","2ad280e8410dcabdf2cb072399ecb16facd6ab3f07b6078aedf4090ce67628bc"],
 "zh-Hant":["lang/zh-Hant.ffe23bbd.json","ffe23bbd069516dbbfb63936ab65fdba3dee0564e83c1cb7e59a0a7aacd2f311"],
 "prs":["lang/prs.87738ccf.json","87738ccf468a9e655cb353f99425bedb2b1fa3a2538c57bc4aa28cf61e8ebd1c"],
 "gu":["lang/gu.a3011dd5.json","a3011dd5bf6ec2b181eaf039207668ed04b3b0ab27567b60a896f396045382f6"],
 "ht":["lang/ht.53451d2a.json","53451d2a7bf84b3ca19007d8c389c5b04c239c83b7744bc4fdc61014695fe7ca"],
 "he":["lang/he.7184c8e6.json","7184c8e6535fa7c278dbc83c778d4e252e36f74fddfc8bcec41f880fd7d19964"],
 "hi":["lang/hi.cccb27f4.json","cccb27f4602ca791d4bed07f9c43c6dc9291ac7b617aa55ce21489749279ce63"],
 "ja":["lang/ja.207416c9.json","207416c910149c7e6c299e18793a5ad60040c9095be23a29501cb2ff63d30e16"],
 "ne":["lang/ne.dfef4d22.json","dfef4d226ef50f1964b5bda46792b409ffc5eb2a34ff66bd14570a9a93f1bf09"],
 "ps":["lang/ps.a6e7401e.json","a6e7401e3006ae03c7195ee6ae45e2afa9bcc5a531fb439eef6605cdc75dc32d"],
 "pl":["lang/pl.ece681b0.json","ece681b05cfbdb057fc75c69b5b10ec138de5e05484da16c88a0f43188896c70"],
 "ru":["lang/ru.56ab9b25.json","56ab9b2520e80701947b3a6edaacfa047924c1831094e429d3b563acb3736148"],
 "tl":["lang/tl.a5f85c6f.json","a5f85c6f751dd307663df3370edcd72c206730f27029afecc7fe48c3b54a0dcd"],
 "tr":["lang/tr.f774932e.json","f774932ea709fba6e5e816789b8849c7d86903019cb264529460dec50567c1bb"],
 "ur":["lang/ur.6d7bd47f.json","6d7bd47fb371996ff9ded8c87fca0632e74f6f097e40c9563009552618c1dc6e"],
 "yo":["lang/yo.a34b1564.json","a34b15642ec9fa5502f89d5a6b4e48236d01b6956991a609ef3faac6bbe1fcb5"]
};
