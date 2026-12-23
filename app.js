/* Pages only contain some sections: a missing element returns a harmless stand-in so shared code never crashes. */
(function(){var g=document.getElementById.bind(document),c={};document.getElementById=function(id){var e=g(id);if(e)return e;return c[id]||(c[id]=document.createElement("input"));};})();
var T={en:{
  n_help:"Get Help",n_career:"Career guide",n_cv:"CV builder",n_money:"Money tools",n_opp:"Opportunities",n_learn:"Roadmap",n_pk:"Pakistan",n_impact:"Impact",theme:"Switch light or dark mode",nav_main:"Main navigation",nav_lang:"Switch language",nav_topics:"Topics",
  tagline:"From Basic Needs to Better Opportunities.",h1:"Your Circumstances Don’t Define Your Future.",
  lead:"Access essential support, learn valuable skills, discover career opportunities and build a better future with EmpowerHub.",
  b_help:"Get Basic Help",b_learn:"Find Your Path",b_opp:"Explore Opportunities",search:"Search help, courses, jobs or Pakistan programs",go:"Search",
  st1:"1. Survival",st1d:"Access to basic human necessities.",st2:"2. Development",st2d:"Education, skills and personal growth.",st3:"3. Independence",st3d:"Employment, entrepreneurship and financial stability.",
  th_help:"Sanctuary · Essential Support",th_career:"Pathfinder Studio · Career Discovery",th_cv:"Print Atelier · CV Workshop",th_money:"Emerald Ledger · Money Clarity",th_opps:"Horizon Board · Opportunities",th_mod:"Blueprint · Upcoming Tools",th_pk:"Civic Crescent · Official Programs",th_imp:"Transparency Ledger",
  help_t:"Get Help – بنیادی ضروریات",help_s:"Choose a category to filter verified support services. A provider is listed only after we verify it.",
  help_note:"This directory lists only services we have read on an official page. It is small and still growing. We do not publish any organization, phone number, address or eligibility rule until it is checked against an official source.",
  req:"Request assistance",none:"Nothing matches your search.",
  food:"Food assistance",food_d:"Food banks, community kitchens, ration support",water:"Clean water",water_d:"Drinking water and filtration facilities",
  shelter:"Shelter and housing",shelter_d:"Emergency shelters and housing programs",cloth:"Clothing",cloth_d:"Clothing, winter wear, shoes and school uniforms",
  health:"Healthcare",health_d:"Free clinics, medical camps, mental health support",edu:"Education support",edu_d:"Free admission information, books, sponsorships",
  fin:"Financial assistance",fin_d:"Welfare programs, zakat information, verified NGOs",other:"Other services",other_d:"Legal aid, sanitation, ID document guidance",
  d_t:"Verified help directory",d_q:"Search help",d_type:"Type of help",d_where:"Where",d_contact:"Contact",d_open:"Opening hours are not shown because we have not verified them.",
  cg_t:"Find a career path",cg_s:"Answer a few questions to get ideas for what to learn next. It runs on your device. Nothing is sent or saved, and you do not need an account.",
  cg_ans:"{a} / 6 answered",q_edu:"What is your education level?",q_int:"What are you interested in? (choose any)",q_skill:"Which skills do you already have? (choose any)",
  q_dev:"What device do you have?",q_time:"How much time can you learn each week?",q_goal:"What is your main goal?",
  o_matric:"Matric or below",o_inter:"Intermediate",o_bachelor:"Bachelor’s",o_master:"Master’s or above",
  i_tech:"Computers and technology",i_art:"Art and design",i_write:"Writing and languages",i_biz:"Business and selling",i_num:"Numbers and data",
  o_lap:"Laptop or computer",o_phone:"Smartphone only",o_none:"No device right now",
  o_t1:"Less than 5 hours",o_t2:"5 to 10 hours",o_t3:"More than 10 hours",
  o_job:"Get a job",o_free:"Freelance online",o_bizg:"Start a small business",o_study:"Continue studying",
  cg_go:"Show my path",cg_again:"Start again",cg_err:"Please answer every question with one choice, and pick at least one interest.",
  res_t:"Paths that may suit you",steps_t:"Steps to start",
  res_note:"These are ideas, not promises. No course or program can guarantee a job or income.",
  res_low:"With less than 5 hours a week, go slowly and finish one step at a time.",
  res_none:"If you have no device, start at a free computer or training center, a library or a school computer lab, and borrow a device for short practice sessions.",
  res_free:"Free learning to check: DigiSkills and NAVTTC. We have not verified their current course lists, so please confirm on their official websites.",
  res_sal:"Salary information is not shown until we can add it with sources.",
  cv_t:"Build your CV",cv_s:"Fill in your details and download a clean PDF. Everything stays on your device and nothing is saved. Use English letters for the PDF.",
  cv_g1:"Personal details",cv_g2:"Background & skills",
  cv_name:"Full name",cv_email:"Email",cv_phone:"Phone (optional)",cv_city:"City",cv_sum:"Short summary (2–3 lines)",cv_edu:"Education (one per line)",
  cv_sk:"Skills (separate with commas)",cv_pr:"Projects (one per line)",cv_wk:"Work experience (one per line)",cv_tpl:"Template",cv_t1:"Classic",cv_t2:"Modern",
  cv_dl:"Download PDF",cv_prev:"Preview",cv_e1:"Enter your full name (at least 2 letters).",cv_e2:"Enter a valid email address.",cv_e3:"Add at least one education line or one skill.",
  cv_lat:"The PDF can only show English letters. Please write the CV in English, or remove other characters.",cv_ok:"Your PDF is ready.",cv_fail:"The download did not complete. You can try again.",
  cv_na:"Downloads are not available in this view. Open the page in a normal browser to download.",cv_empty:"Your CV preview appears here as you type.",
  mn_t:"Manage your money",mn_s:"Simple calculators for your monthly budget and savings goals. Amounts are in rupees (Rs). Nothing is sent anywhere.",
  k_food:"Food",k_rent:"Rent or housing",k_bills:"Bills (electricity, gas, phone)",k_trans:"Transport",k_edu:"Education",k_health:"Health",k_other:"Other",
  b_t:"Monthly budget",b_inc:"Monthly income (Rs)",b_calc:"Calculate",b_tot:"Total spending",b_left:"Left over",
  b_over:"You spend more than you earn by Rs {x}. Start by looking at your biggest cost: {c}.",b_ok:"You keep {p}% of your income.",
  b_err:"Enter your monthly income (more than 0) and spending amounts of 0 or more.",
  s_t:"Savings goal",s_goal:"Goal amount (Rs)",s_have:"Already saved (Rs)",s_mon:"Saving each month (Rs)",s_in:"Months to reach it (optional)",
  s_res1:"At Rs {m} a month you will reach your goal in about {n} months.",s_res2:"To reach your goal in {n} months, save about Rs {m} each month.",s_done:"You have already reached your goal.",
  s_err:"Enter a goal above 0, savings of 0 or more, and a monthly amount or a number of months.",
  exp_t:"Expense tracker",e_desc:"What did you spend on?",e_amt:"Amount (Rs)",e_cat:"Category",e_add:"Add",e_tot:"Total",e_del:"Delete",e_clear:"Clear all",
  e_none:"No expenses yet. Add your first one above.",e_note:"Saved only in this browser on this device.",e_err:"Enter a description and an amount above 0.",
  tips_t:"Good habits",tip1:"Write down what you earn and spend. You cannot manage what you cannot see.",tip2:"Save a small amount first, even if it is little, before spending the rest.",
  tip3:"Many advisers suggest an emergency fund that covers a few months of basic costs.",tip4:"Before you borrow, ask for the total amount you must pay back, including all fees and charges.",
  op_t:"Jobs, internships and scholarships",op_s:"Every listing shows its official source and when we last checked it. Always confirm the details on the official page before you apply.",
  f_q:"Search by title",op_type:"Type",f_all:"All",f_loc:"Location",f_edu:"Education",f_exp:"Experience",exp_any:"Any",exp_none:"No experience (entry level)",exp_some:"Experience needed",
  f_hide:"Hide expired",f_saved:"Saved only",
  ty_gov:"Government job",ty_priv:"Private job",ty_remote:"Remote job",ty_part:"Part-time job",ty_intern:"Internship",ty_app:"Apprenticeship",ty_schol:"Scholarship",
  l_dl:"Deadline",l_nodl:"Not stated",l_exp:"Expired",l_elig:"Eligibility",l_docs:"Required documents",l_fund:"Funding details",l_link:"Official application page",l_ver:"Last verified",
  l_save:"Save",l_unsave:"Saved",l_status:"Application status",st_s:"Saved",st_a:"Applied",st_i:"Interview",st_r:"Result received",
  op_none:"No verified listings yet. We add a listing only after checking it against its official source.",op_nomatch:"No listings match your filters.",op_note:"Saved listings and statuses stay on this device only.",
  mod_t:"Learn, work and grow",mod_s:"These tools are planned. Each card shows the phase in which it will be built.",
  m_learn:"Skill learning center",m_ai:"AI career assistant",m_free:"Freelancing",m_biz:"Small business",m_women:"Women empowerment",m_ment:"Mentorship and volunteering",m_pers:"Personal development",
  ph:"Phase",planned:"Planned",
  pk_t:"Pakistan opportunities",pk_s:"Each program shows its official source, how to apply, and when we last checked it. Program details are in English for now. Always confirm on the official page.",
  pk_note:"EmpowerHub is not affiliated with any government department. Details will be added only from official sources.",
  pk_v:"Read on the official page",pk_p:"Partly checked",pk_l:"Link only, details not yet verified",pk_what:"What it is",pk_apply:"How to apply",pk_nt:"Good to know",pk_det:"View full eligibility, documents & details",
  pk_more:"Still to research and verify: provincial welfare programs, technical education institutions, university admissions and government employment programs.",
  im_t:"Impact",im_s:"These numbers stay empty until real, verified data exists. We never show sample figures as achievements.",
  s1:"Registered learners",s2:"Courses completed",s3:"Requests submitted",s4:"Requests fulfilled",s5:"Verified organizations",nodata:"No data yet",
  ft_t:"EmpowerHub – Learn, Grow, Earn and Live Better",ft_c:"Contact and social links will be added before launch.",
  ft_d:"This is an early version. The career guide, CV builder and money tools work without signing in and run only on your device. Jobs and scholarships will appear only after real listings are checked and added. Sign-in, courses and requests are not live yet.",
  demo:"Demo only: this form checks your input but does not send it anywhere yet. Requests go live in Phase 5.",
  f_name:"Full name",f_city:"City",f_type:"Type of help",f_det:"What do you need?",send:"Check request",close:"Close",
  e_n:"Enter your name (at least 2 letters).",e_c:"Enter your city.",e_t:"Choose a type of help.",e_d:"Describe your need in at least 10 characters.",okm:"Looks good. Nothing was sent because this is a demo."
},
ur:{
  n_help:"مدد حاصل کریں",n_career:"کیریئر گائیڈ",n_cv:"سی وی بلڈر",n_money:"مالی آلات",n_opp:"مواقع",n_learn:"منصوبہ",n_pk:"پاکستان",n_impact:"اثرات",theme:"روشن یا تاریک موڈ تبدیل کریں",nav_main:"بنیادی مینو",nav_lang:"زبان تبدیل کریں",nav_topics:"موضوعات",
  tagline:"بنیادی ضروریات سے بہتر مواقع تک۔",h1:"آپ کے حالات آپ کا مستقبل طے نہیں کرتے۔",
  lead:"ضروری مدد حاصل کریں، قیمتی ہنر سیکھیں، روزگار کے مواقع تلاش کریں اور EmpowerHub کے ساتھ بہتر مستقبل بنائیں۔",
  b_help:"بنیادی مدد حاصل کریں",b_learn:"اپنا راستہ تلاش کریں",b_opp:"مواقع تلاش کریں",search:"مدد، کورسز، نوکریاں یا پاکستانی پروگرام تلاش کریں",go:"تلاش",
  st1:"1. بقا",st1d:"بنیادی انسانی ضروریات تک رسائی۔",st2:"2. ترقی",st2d:"تعلیم، ہنر اور ذاتی ترقی۔",st3:"3. خود انحصاری",st3d:"روزگار، کاروبار اور مالی استحکام۔",
  th_help:"بنیادی تعاون · ضروری امداد",th_career:"کیریئر اسٹوڈیو · درست سمت",th_cv:"پرنٹ ورکشاپ · سی وی تیاری",th_money:"مالی ریکارڈ · بجٹ اور بچت",th_opps:"مواقع بورڈ · روزگار اور وظائف",th_mod:"روڈ میپ · آنے والے ٹولز",th_pk:"قومی پروگرام · سرکاری ذرائع",th_imp:"شفافیت کا ریکارڈ",
  help_t:"بنیادی ضروریات – Get Help",help_s:"تصدیق شدہ امدادی خدمات فلٹر کرنے کے لیے کوئی زمرہ چنیں۔ کوئی ادارہ تصدیق کے بعد ہی شامل کیا جاتا ہے۔",
  help_note:"اس فہرست میں صرف وہ خدمات ہیں جنہیں ہم نے سرکاری صفحے پر پڑھا ہے۔ یہ ابھی چھوٹی ہے اور بڑھ رہی ہے۔ ہم کوئی ادارہ، فون نمبر، پتہ یا اہلیت کی شرط اس وقت تک شائع نہیں کرتے جب تک اسے سرکاری ذریعے سے جانچ نہ لیا جائے۔",
  req:"مدد کی درخواست دیں",none:"آپ کی تلاش سے کچھ نہیں ملا۔",
  food:"خوراک کی امداد",food_d:"فوڈ بینک، کمیونٹی کچن، راشن کی معاونت",water:"صاف پانی",water_d:"پینے کا پانی اور فلٹریشن کی سہولیات",
  shelter:"رہائش اور پناہ",shelter_d:"ہنگامی پناہ گاہیں اور رہائشی پروگرام",cloth:"لباس",cloth_d:"کپڑے، سردیوں کا لباس، جوتے اور اسکول یونیفارم",
  health:"صحت",health_d:"مفت کلینک، میڈیکل کیمپ، ذہنی صحت کی معاونت",edu:"تعلیمی معاونت",edu_d:"مفت داخلے کی معلومات، کتابیں، تعلیمی سرپرستی",
  fin:"مالی معاونت",fin_d:"فلاحی پروگرام، زکوٰۃ کی معلومات، تصدیق شدہ این جی اوز",other:"دیگر خدمات",other_d:"قانونی امداد، صفائی، شناختی دستاویزات کی رہنمائی",
  d_t:"تصدیق شدہ امدادی فہرست",d_q:"مدد تلاش کریں",d_type:"مدد کی قسم",d_where:"مقام",d_contact:"رابطہ",d_open:"اوقاتِ کار نہیں دکھائے گئے کیونکہ ہم نے ان کی تصدیق نہیں کی۔",
  cg_t:"اپنے لیے کیریئر کا راستہ تلاش کریں",cg_s:"چند سوالوں کے جواب دیں تاکہ معلوم ہو آگے کیا سیکھنا مفید ہو سکتا ہے۔ یہ آپ کے ڈیوائس پر چلتا ہے۔ کچھ بھیجا یا محفوظ نہیں کیا جاتا اور اکاؤنٹ کی ضرورت نہیں۔",
  cg_ans:"{a} / 6 جوابات",q_edu:"آپ کی تعلیمی سطح کیا ہے؟",q_int:"آپ کی دلچسپی کس میں ہے؟ (ایک یا زیادہ چنیں)",q_skill:"آپ کے پاس پہلے سے کون سی مہارتیں ہیں؟ (ایک یا زیادہ چنیں)",
  q_dev:"آپ کے پاس کون سا ڈیوائس ہے؟",q_time:"آپ ہر ہفتے کتنا وقت سیکھ سکتے ہیں؟",q_goal:"آپ کا بنیادی مقصد کیا ہے؟",
  o_matric:"میٹرک یا اس سے کم",o_inter:"انٹرمیڈیٹ",o_bachelor:"بیچلر",o_master:"ماسٹر یا اس سے زیادہ",
  i_tech:"کمپیوٹر اور ٹیکنالوجی",i_art:"آرٹ اور ڈیزائن",i_write:"تحریر اور زبانیں",i_biz:"کاروبار اور فروخت",i_num:"اعداد و شمار",
  o_lap:"لیپ ٹاپ یا کمپیوٹر",o_phone:"صرف اسمارٹ فون",o_none:"فی الحال کوئی ڈیوائس نہیں",
  o_t1:"5 گھنٹے سے کم",o_t2:"5 سے 10 گھنٹے",o_t3:"10 گھنٹے سے زیادہ",
  o_job:"نوکری حاصل کرنا",o_free:"آن لائن فری لانسنگ",o_bizg:"چھوٹا کاروبار شروع کرنا",o_study:"تعلیم جاری رکھنا",
  cg_go:"میرا راستہ دکھائیں",cg_again:"دوبارہ شروع کریں",cg_err:"براہ کرم ہر سوال کا ایک جواب چنیں اور کم از کم ایک دلچسپی منتخب کریں۔",
  res_t:"وہ راستے جو آپ کے لیے مناسب ہو سکتے ہیں",steps_t:"شروع کرنے کے مراحل",
  res_note:"یہ تجاویز ہیں، وعدے نہیں۔ کوئی کورس یا پروگرام نوکری یا آمدنی کی ضمانت نہیں دے سکتا۔",
  res_low:"ہفتے میں 5 گھنٹے سے کم وقت ہو تو آہستہ چلیں اور ایک وقت میں ایک مرحلہ مکمل کریں۔",
  res_none:"اگر ڈیوائس نہیں ہے تو کسی مفت کمپیوٹر یا تربیتی مرکز، لائبریری یا اسکول کی کمپیوٹر لیب سے آغاز کریں، اور مشق کے لیے مختصر وقت کے لیے کسی کا ڈیوائس مانگ لیں۔",
  res_free:"مفت سیکھنے کے لیے یہ دیکھیں: DigiSkills اور NAVTTC۔ ہم نے ان کی موجودہ کورس فہرست کی تصدیق نہیں کی، اس لیے ان کی سرکاری ویب سائٹ پر خود تصدیق کریں۔",
  res_sal:"تنخواہ کی معلومات اس وقت تک نہیں دکھائی جاتیں جب تک انہیں ذرائع کے ساتھ شامل نہ کیا جائے۔",
  cv_t:"اپنا سی وی بنائیں",cv_s:"اپنی معلومات لکھیں اور صاف ستھرا PDF ڈاؤن لوڈ کریں۔ سب کچھ آپ کے ڈیوائس پر رہتا ہے اور کچھ محفوظ نہیں کیا جاتا۔ PDF کے لیے انگریزی حروف استعمال کریں۔",
  cv_g1:"ذاتی معلومات",cv_g2:"تعلیم، مہارتیں اور تجربہ",
  cv_name:"پورا نام",cv_email:"ای میل",cv_phone:"فون (اختیاری)",cv_city:"شہر",cv_sum:"مختصر تعارف (2–3 سطریں)",cv_edu:"تعلیم (ہر سطر میں ایک)",
  cv_sk:"مہارتیں (کوما سے الگ کریں)",cv_pr:"پراجیکٹس (ہر سطر میں ایک)",cv_wk:"کام کا تجربہ (ہر سطر میں ایک)",cv_tpl:"ٹیمپلیٹ",cv_t1:"کلاسک",cv_t2:"ماڈرن",
  cv_dl:"PDF ڈاؤن لوڈ کریں",cv_prev:"پیش نظارہ",cv_e1:"اپنا پورا نام لکھیں (کم از کم 2 حروف)۔",cv_e2:"درست ای میل پتہ لکھیں۔",cv_e3:"کم از کم ایک تعلیمی سطر یا ایک مہارت شامل کریں۔",
  cv_lat:"PDF میں صرف انگریزی حروف دکھائے جا سکتے ہیں۔ براہ کرم سی وی انگریزی میں لکھیں یا دوسرے حروف ہٹا دیں۔",cv_ok:"آپ کا PDF تیار ہے۔",cv_fail:"ڈاؤن لوڈ مکمل نہیں ہوا۔ آپ دوبارہ کوشش کر سکتے ہیں۔",
  cv_na:"اس ویو میں ڈاؤن لوڈ دستیاب نہیں۔ ڈاؤن لوڈ کے لیے صفحہ براؤزر میں کھولیں۔",cv_empty:"جیسے جیسے آپ لکھیں گے، آپ کے سی وی کا پیش نظارہ یہاں نظر آئے گا۔",
  mn_t:"اپنے پیسوں کا انتظام کریں",mn_s:"ماہانہ بجٹ اور بچت کے اہداف کے لیے سادہ کیلکولیٹر۔ رقم روپے (Rs) میں ہے۔ کچھ کہیں نہیں بھیجا جاتا۔",
  k_food:"خوراک",k_rent:"کرایہ یا رہائش",k_bills:"بل (بجلی، گیس، فون)",k_trans:"آمد و رفت",k_edu:"تعلیم",k_health:"صحت",k_other:"دیگر",
  b_t:"ماہانہ بجٹ",b_inc:"ماہانہ آمدنی (Rs)",b_calc:"حساب لگائیں",b_tot:"کل خرچ",b_left:"بچت",
  b_over:"آپ کی آمدنی سے Rs {x} زیادہ خرچ ہو رہا ہے۔ سب سے بڑے خرچ {c} سے آغاز کریں۔",b_ok:"آپ اپنی آمدنی کا {p}٪ بچا رہے ہیں۔",
  b_err:"ماہانہ آمدنی (0 سے زیادہ) اور خرچ کی رقمیں (0 یا زیادہ) لکھیں۔",
  s_t:"بچت کا ہدف",s_goal:"ہدف کی رقم (Rs)",s_have:"اب تک کی بچت (Rs)",s_mon:"ہر ماہ بچت (Rs)",s_in:"ہدف تک پہنچنے کے مہینے (اختیاری)",
  s_res1:"ہر ماہ Rs {m} بچانے سے آپ تقریباً {n} مہینوں میں ہدف تک پہنچیں گے۔",s_res2:"{n} مہینوں میں ہدف تک پہنچنے کے لیے ہر ماہ تقریباً Rs {m} بچائیں۔",s_done:"آپ ہدف تک پہنچ چکے ہیں۔",
  s_err:"0 سے زیادہ ہدف، 0 یا زیادہ بچت، اور ماہانہ رقم یا مہینوں کی تعداد لکھیں۔",
  exp_t:"اخراجات کا ریکارڈ",e_desc:"خرچ کس چیز پر ہوا؟",e_amt:"رقم (Rs)",e_cat:"زمرہ",e_add:"شامل کریں",e_tot:"کل",e_del:"حذف کریں",e_clear:"سب صاف کریں",
  e_none:"ابھی کوئی خرچ درج نہیں۔ اوپر پہلا خرچ شامل کریں۔",e_note:"صرف اس ڈیوائس کے اس براؤزر میں محفوظ ہوتا ہے۔",e_err:"تفصیل اور 0 سے زیادہ رقم لکھیں۔",
  tips_t:"اچھی عادات",tip1:"جو کماتے اور خرچ کرتے ہیں وہ لکھیں۔ جو نظر نہ آئے اس کا انتظام نہیں ہو سکتا۔",tip2:"باقی خرچ کرنے سے پہلے تھوڑی سی رقم ضرور بچائیں، چاہے کم ہو۔",
  tip3:"کئی مشیر بنیادی اخراجات کے چند مہینوں کے برابر ہنگامی فنڈ بنانے کا مشورہ دیتے ہیں۔",tip4:"قرض لینے سے پہلے پوچھیں کہ تمام فیس اور چارجز سمیت کل کتنی رقم واپس کرنی ہوگی۔",
  op_t:"نوکریاں، انٹرن شپس اور اسکالرشپس",op_s:"ہر فہرست کے ساتھ سرکاری ذریعہ اور آخری تصدیق کی تاریخ دی جاتی ہے۔ درخواست دینے سے پہلے سرکاری صفحے پر تفصیلات ضرور جانچ لیں۔",
  f_q:"عنوان سے تلاش کریں",op_type:"قسم",f_all:"سب",f_loc:"مقام",f_edu:"تعلیم",f_exp:"تجربہ",exp_any:"کوئی بھی",exp_none:"بغیر تجربہ (ابتدائی سطح)",exp_some:"تجربہ درکار",
  f_hide:"ختم شدہ چھپائیں",f_saved:"صرف محفوظ شدہ",
  ty_gov:"سرکاری نوکری",ty_priv:"نجی نوکری",ty_remote:"ریموٹ نوکری",ty_part:"پارٹ ٹائم نوکری",ty_intern:"انٹرن شپ",ty_app:"اپرنٹس شپ",ty_schol:"اسکالرشپ",
  l_dl:"آخری تاریخ",l_nodl:"درج نہیں",l_exp:"ختم ہو چکی",l_elig:"اہلیت",l_docs:"مطلوبہ دستاویزات",l_fund:"فنڈنگ کی تفصیل",l_link:"سرکاری درخواست کا صفحہ",l_ver:"آخری تصدیق",
  l_save:"محفوظ کریں",l_unsave:"محفوظ شدہ",l_status:"درخواست کی حالت",st_s:"محفوظ",st_a:"درخواست دے دی",st_i:"انٹرویو",st_r:"نتیجہ موصول",
  op_none:"ابھی کوئی تصدیق شدہ فہرست موجود نہیں۔ ہم کوئی فہرست اس کے سرکاری ذریعے سے جانچنے کے بعد ہی شامل کرتے ہیں۔",op_nomatch:"آپ کے فلٹرز سے کوئی فہرست نہیں ملی۔",op_note:"محفوظ شدہ فہرستیں اور حالت صرف اس ڈیوائس پر رہتی ہیں۔",
  mod_t:"سیکھیں، کمائیں اور آگے بڑھیں",mod_s:"یہ سہولیات منصوبے میں ہیں۔ ہر کارڈ پر وہ مرحلہ لکھا ہے جس میں اسے بنایا جائے گا۔",
  m_learn:"ہنر سیکھنے کا مرکز",m_ai:"اے آئی کیریئر اسسٹنٹ",m_free:"فری لانسنگ",m_biz:"چھوٹا کاروبار",m_women:"خواتین کی بااختیاری",m_ment:"رہنمائی اور رضاکارانہ خدمات",m_pers:"ذاتی ترقی",
  ph:"مرحلہ",planned:"منصوبہ بند",
  pk_t:"پاکستان میں مواقع",pk_s:"ہر پروگرام کے ساتھ سرکاری ذریعہ، درخواست کا طریقہ اور آخری جانچ کی تاریخ دی گئی ہے۔ پروگرام کی تفصیلات فی الحال انگریزی میں ہیں۔ ہمیشہ سرکاری صفحے پر تصدیق کر لیں۔",
  pk_note:"EmpowerHub کا کسی سرکاری محکمے سے کوئی تعلق نہیں ہے۔ تفصیلات صرف سرکاری ذرائع سے شامل کی جائیں گی۔",
  pk_v:"سرکاری صفحے پر پڑھا گیا",pk_p:"جزوی طور پر جانچا گیا",pk_l:"صرف لنک، تفصیلات کی تصدیق باقی ہے",pk_what:"یہ کیا ہے",pk_apply:"درخواست کیسے دیں",pk_nt:"جاننے کی باتیں",pk_det:"مکمل اہلیت، دستاویزات اور تفصیلات دیکھیں",
  pk_more:"ابھی تحقیق اور تصدیق باقی ہے: صوبائی فلاحی پروگرام، تکنیکی تعلیمی ادارے، جامعات میں داخلے اور سرکاری روزگار کے پروگرام۔",
  im_t:"اثرات",im_s:"جب تک حقیقی اور تصدیق شدہ ڈیٹا موجود نہ ہو، یہ اعداد خالی رہیں گے۔ ہم نمونے کے اعداد کو کامیابی بنا کر پیش نہیں کرتے۔",
  s1:"رجسٹرڈ سیکھنے والے",s2:"مکمل شدہ کورسز",s3:"جمع شدہ درخواستیں",s4:"پوری کی گئی درخواستیں",s5:"تصدیق شدہ ادارے",nodata:"ابھی ڈیٹا موجود نہیں",
  ft_t:"EmpowerHub – سیکھیں، آگے بڑھیں، کمائیں اور بہتر زندگی گزاریں",ft_c:"رابطے اور سوشل میڈیا کے لنکس آغاز سے پہلے شامل کیے جائیں گے۔",
  ft_d:"یہ ابتدائی ورژن ہے۔ کیریئر گائیڈ، سی وی بلڈر اور مالی آلات سائن اِن کے بغیر چلتے ہیں اور صرف آپ کے ڈیوائس پر کام کرتے ہیں۔ نوکریاں اور اسکالرشپس صرف اس وقت نظر آئیں گی جب حقیقی فہرستیں جانچ کر شامل کی جائیں۔ سائن اِن، کورسز اور درخواستیں ابھی فعال نہیں ہیں۔",
  demo:"صرف نمونہ: یہ فارم آپ کی معلومات کی جانچ کرتا ہے مگر ابھی کہیں بھیجتا نہیں۔ درخواستیں پانچویں مرحلے میں شروع ہوں گی۔",
  f_name:"پورا نام",f_city:"شہر",f_type:"مدد کی قسم",f_det:"آپ کو کیا چاہیے؟",send:"درخواست جانچیں",close:"بند کریں",
  e_n:"اپنا نام لکھیں (کم از کم 2 حروف)۔",e_c:"اپنا شہر لکھیں۔",e_t:"مدد کی قسم منتخب کریں۔",e_d:"اپنی ضرورت کم از کم 10 حروف میں بیان کریں۔",okm:"معلومات درست ہیں۔ یہ صرف نمونہ ہے، اس لیے کچھ بھیجا نہیں گیا۔"
}};

var HELP=[["🍲","food"],["💧","water"],["🏠","shelter"],["🧥","cloth"],["🩺","health"],["📚","edu"],["🤝","fin"],["⚖️","other"]];
var MODS=[["m_learn",2],["m_ai",3],["m_free",6],["m_biz",6],["m_women",6],["m_ment",7],["m_pers",2]];
var STATS=["s1","s2","s3","s4","s5"];

var DIR = [
  { cats: ["health"], nation: true, name: "PBM medical financial assistance", org: "Pakistan Bait-ul-Mal (PBM)", where: "Nationwide", link: "https://pbm.gov.pk/projects.html", verified: "2026-11-21",
    what: "Help with the cost of treating major illnesses such as cancer, heart disease, hepatitis, tuberculosis, vital organ surgery and kidney dialysis. Support can be up to Rs 1 million.",
    eligibility: "Needy people, widows, destitute women, orphans and people with disabilities, with a monthly income of Rs 74,000 or less. Government employees and their families, and people getting similar aid from another government body, are not eligible.",
    apply: "Apply on PBM’s forms (see the Forms page on pbm.gov.pk). Funds are released on the recommendation of a government hospital committee, specialist doctor or Medical Superintendent.",
    documents: "The PBM application form and the hospital recommendation. The Forms page lists the rest.", contact: "Helpline 0800-66666 (shown in PBM’s policy document)" },
  { cats: ["edu"], nation: true, name: "PBM education stipend", org: "Pakistan Bait-ul-Mal (PBM)", where: "Nationwide", link: "https://pbm.gov.pk/projects.html", verified: "2026-11-21",
    what: "PBM pays university fees, including boarding charges, directly to the institution for poor and deserving students at government institutions.",
    eligibility: "Regular, merit-based students at government institutions with a monthly family income below Rs 74,000. Students at private or self-financed institutes and children of government employees are not eligible.",
    apply: "Apply on PBM’s forms and submit them with your documents.",
    documents: "Application with address, thumb signature and CNIC or B-Form, a bonafide certificate from your institution in PBM’s format, copies of your certificates, a parents’ affidavit, and your fee slip or fee structure.", contact: "Helpline 0800-66666 (shown in PBM’s policy document)" },
  { cats: ["fin", "health"], nation: true, name: "PBM support for people with disabilities (Special Friends)", org: "Pakistan Bait-ul-Mal (PBM)", where: "Nationwide", link: "https://pbm.gov.pk/projects.html", verified: "2026-11-21",
    what: "Rs 20,000 a year for a family with one person with a disability and Rs 30,000 a year for a family with two or more, plus wheelchairs, hearing aids, white canes and artificial limbs.",
    eligibility: "Families with a person with a disability. Senior citizens aged 60 and over can also get a standard wheelchair.",
    apply: "Apply on the PBM form. Customized wheelchairs in 21 listed districts need an online application.",
    documents: "PBM application form, CNIC copy, B-Form for minors, and a disability certificate or a NADRA CNIC with the disability logo. Wheelchairs, hearing aids and limbs have extra requirements listed on the page.", contact: "Helpline 0800-66666 (shown in PBM’s policy document)" },
  { cats: ["edu"], nation: true, name: "PBM Women Empowerment Centres", org: "Pakistan Bait-ul-Mal (PBM)", where: "165 centres across Pakistan, including AJK and Gilgit-Baltistan", link: "https://pbm.gov.pk/projects.html", verified: "2026-11-21",
    what: "Free training for widows, orphans and poor girls in cutting and tailoring, embroidery, computers, beautician skills, tie and dye, and hand knitting. The page says trainees get a stipend of Rs 50 a day on attendance.",
    eligibility: "Widows with dependent children, and orphans and destitute girls with no support, from low-income households.",
    apply: "The page points to a list of centres and an application form. Ask at your nearest PBM office.", documents: "Not listed on the page.", contact: "Helpline 0800-66666 (shown in PBM’s policy document)" },
  { cats: ["health"], name: "PBM Thalassaemia Centre", org: "Pakistan Bait-ul-Mal (PBM)", where: "F-9 Park, Islamabad", link: "https://pbm.gov.pk/projects.html", verified: "2026-11-21",
    what: "Free treatment for thalassaemia patients, including blood transfusions, iron chelation and tests.",
    eligibility: "Open to poor, destitute, orphans, widows and infirm people. Eligibility is confirmed through medical documents.",
    apply: "Submit an application to PBM with your CNIC or NADRA receipt.", documents: "CNIC or NADRA receipt, and medical documents.", contact: "Helpline 0800-66666 (shown in PBM’s policy document)" },
  { cats: ["shelter", "food"], name: "PBM shelter homes, free meals and Old Home", org: "Pakistan Bait-ul-Mal (PBM)", where: "Old Home: Islamabad, Lahore, Karachi, Peshawar and Quetta. Shelter homes and meals: several regions", link: "https://pbm.gov.pk/projects.html", verified: "2026-11-21",
    what: "PBM runs shelter homes and a free meals service (Khana Sab Kay Liye). Its Old Home gives boarding, food, clothing and medical care to shelterless elderly people, with room for about 50 residents in each city.",
    eligibility: "Old Home: shelterless, invalid or abandoned elderly citizens. The page does not state who can use the shelter homes or meals.",
    apply: "Not explained on the page. Contact PBM.", documents: "Not listed on the page.",
    contact: "Helpline 0800-66666 (shown in PBM’s policy document)",
    notes: "The page’s meals and shelter dashboard was last updated in April 2025. It showed shelter homes closed in Balochistan and Khyber Pakhtunkhwa, and meal services not functional in Punjab I, Balochistan and Gilgit-Baltistan at that time. Please confirm a service is running before you travel." },
  { cats: ["shelter", "edu"], nation: true, name: "PBM Sweet Home for orphans", org: "Pakistan Bait-ul-Mal (PBM)", where: "Units across Pakistan", link: "https://pbm.gov.pk/projects.html", verified: "2026-11-21",
    what: "Free furnished accommodation, meals, schooling, uniform, books, medical care and skills programs for orphans. Each unit has room for 100 children.",
    eligibility: "Orphans aged 4 to 6, preferably recommended by parliamentarians, government officials, social workers, civil society or PBM staff.",
    apply: "The guardian submits PBM’s application form with the required documents to the PBM District Officer, who forwards it after checking.", documents: "As listed on the application form.", contact: "Helpline 0800-66666 (shown in PBM’s policy document)" },
  { cats: ["fin"], nation: true, name: "BISP Benazir Kafaalat cash assistance", org: "Benazir Income Support Programme (BISP)", where: "Nationwide, through BISP Tehsil Offices", link: "https://bisp.gov.pk/Detail/YTgzNjkxM2YtN2ViMC00MjA5LWI0MDMtNzM4ZWJmMGVlNzc5", verified: "2026-11-21",
    what: "Cash assistance for poor families, particularly women.",
    eligibility: "Families are selected by a poverty score (Proxy Means Test) from the NSER survey. The page names a cut-off of 32, or 37 for families with a person with a disability, approved in 2021, which may have changed.",
    apply: "Eligibility comes from the NSER survey, not an online form. The survey is done at the Benazir Registration Centers in BISP Tehsil Offices.", documents: "Not listed on the page.", contact: "Helpline 0800-26477",
    notes: "Do not pay anyone to register. Use only official .gov.pk websites." },
  { cats: ["edu"], nation: true, name: "HEC Need Based Scholarship", org: "Higher Education Commission (HEC)", where: "HEC-selected public universities", link: "https://www.hec.gov.pk/english/scholarshipsgrants/NBS/Pages/Eligibility-Criteria.aspx", verified: "2026-11-21",
    what: "Need-based scholarships for undergraduate students at HEC-selected public sector universities and degree-awarding institutions.",
    eligibility: "Linked to the family’s financial need, as assessed by the university’s scholarship committee.",
    apply: "Take the form from the HEC downloads page or your university’s Financial Aid Office and submit it there.", documents: "See the form and guidelines on the HEC downloads page.", contact: "" }
];

var LISTINGS = [
  { id: "hec-nbs", type: "schol", title: "HEC Need Based Scholarship (undergraduate)", org: "Higher Education Commission (HEC)", location: "HEC-selected public universities, Pakistan",
    education: ["inter"], experience: "none", deadline: "",
    eligibility: "Undergraduate students in financial need at HEC-selected public sector universities and degree-awarding institutions. Need is assessed by the university’s scholarship committee.",
    documents: "Application form from the HEC downloads page or your university’s Financial Aid Office. The deadline is set by each university, so ask them.",
    funding: "HEC’s FAQ says it covers the tuition fee and a stipend. Check the official page for the current amount.",
    link: "https://www.hec.gov.pk/english/scholarshipsgrants/NBS/Pages/Eligibility-Criteria.aspx", verified: "2026-11-21" },
  { id: "cmitip", type: "intern", title: "Chief Minister IT Internship Program (CMITIP)", org: "Government of the Punjab and Punjab Information Technology Board (PITB)", location: "Punjab",
    education: ["bachelor"], experience: "none", deadline: "",
    eligibility: "At least 16 years of education in IT, computer science or a closely related field, graduated within the last 4 years. You must hold a CNIC with a Punjab address and Punjab domicile, and be unemployed. People who joined any government internship program in the last year are not eligible. All genders can apply.",
    documents: "CNIC copy, a recent passport-size photograph, and your most recent degree or transcript. The steps are profile creation, aptitude test, HEC verification, interview and final selection.",
    funding: "Rs 50,000 a month for 5 months, paid based on attendance, supervisor evaluation and monthly progress reports. Each intern must also complete one internationally recognized certification to get the final month’s stipend and the certificate.",
    link: "https://cmitinterns.punjab.gov.pk/", verified: "2026-11-21" }
];

var PK = [
  { name: "DigiSkills.pk 3.0", status: "v", verified: "2026-11-21", link: "https://www.digiskills.pk/Register.aspx",
    what: "Free online courses run by the Virtual University of Pakistan for the Ministry of IT and Telecom, funded by Ignite. Learners get an e-certificate.",
    eligibility: "The official home page does not state eligibility rules. Check the course pages on digiskills.pk.",
    apply: "Register with a valid email and activate your account. Log in to the learning system and complete your profile. Then enroll in any two courses and press Save to confirm.",
    documents: "None listed on the official page. You need a valid email address.",
    deadline: "Batch-05 enrollment opened on 2 November 2026 with 300,000 seats, first come first served, and closes when the seats are full. Classes start on 1 December 2026.",
    notes: "The Batch-04 announcement said trainees must watch the videos in the official learning system to qualify for the e-certificate." },
  { name: "NAVTTC free skills training", status: "v", verified: "2026-11-21", link: "https://nsis.navttc.gov.pk",
    what: "Free skills training from the National Vocational and Technical Training Commission, in 3 to 12 month courses depending on the trade. The page mentions job placement support, but a job is not guaranteed. The Skills of Tomorrow Program 2026 (AI, Power BI, e-commerce, freelancing, graphic design, digital marketing and SEO) is listed as open.",
    eligibility: "The official page gives a general guide of age 18 to 35 with at least Matric. Requirements can differ by program, so check the program notice.",
    apply: "Register on the NSIS portal, choose your trade and institute, and apply online. Then take the NTS aptitude test, train for 3 to 6 months, and sit the competency assessment.",
    documents: "The page says to submit documents but does not list them. Check the program notice.",
    deadline: "No closing date is shown on the page. Check the NSIS portal.",
    notes: "Helpline on the official page: 0800-88866 (Monday to Friday, 8 am to 4 pm)." },
  { name: "HEC Need Based Scholarship", status: "p", verified: "2026-11-21", link: "https://www.hec.gov.pk/english/scholarshipsgrants/NBS/Pages/Eligibility-Criteria.aspx",
    what: "Need-based scholarships for undergraduate students in all disciplines at HEC-selected public sector universities and degree-awarding institutions.",
    eligibility: "Linked to the family’s financial need, as assessed by the university’s scholarship committee. Students who are already enrolled and in financial need can also apply.",
    apply: "Take the application form from the HEC downloads page or your university’s Financial Aid Office and submit it there. HEC’s FAQ says that once you are selected you do not need to re-apply every year.",
    documents: "See the application form and guidelines on the HEC downloads page.",
    deadline: "Not stated on the HEC pages we read. Ask your university’s Financial Aid Office.",
    notes: "HEC’s FAQ says the scholarship covers the tuition fee and a stipend. We read key extracts of the HEC pages, not every page, so please check the latest rules there." },
  { name: "Pakistan Bait-ul-Mal (PBM)", status: "v", verified: "2026-11-21", link: "https://pbm.gov.pk/projects.html",
    what: "A federal body that runs medical aid, education stipends, shelter homes, skills centres for women and support for people with disabilities. Its programs are free to apply for.",
    eligibility: "For individual medical and education aid: needy people, widows, orphans and people unable to earn, with a monthly income below Rs 74,000. Government employees and their families, and people already getting similar aid from another government body, are not eligible. Education aid is only for regular students at government institutions.",
    apply: "Apply on PBM’s prescribed forms (see the Forms page on pbm.gov.pk) or at your PBM district office. Medical aid is released on the recommendation of a government hospital committee, specialist or Medical Superintendent, and the page says it can be up to Rs 1 million.",
    documents: "For education aid: application with CNIC or B-Form, a bonafide certificate from the head of your institution, copies of your certificates, a parents’ affidavit, and your fee slip or fee structure. Other programs list their own documents.",
    deadline: "Needy individuals are served first come, first served. No deadline is stated.",
    notes: "The women’s centres train widows, orphans and poor girls in tailoring, embroidery, computers and beauty skills. The page’s meals and shelter dashboard was last updated in April 2025 and lists several regions as closed or not functional, so confirm that a service near you is running. PBM’s policy document shows the helpline 0800-66666." },
  { name: "BISP Benazir Kafaalat Programme", status: "v", verified: "2026-11-21", link: "https://bisp.gov.pk/Detail/YTgzNjkxM2YtN2ViMC00MjA5LWI0MDMtNzM4ZWJmMGVlNzc5",
    what: "The core cash assistance program of the Benazir Income Support Programme, meant to help poor families, particularly women.",
    eligibility: "Families are selected by a poverty score (Proxy Means Test) from the National Socio-Economic Registry (NSER) survey, and BISP’s board sets the cut-off score. The page names a cut-off of 32, or 37 for families with a person with a disability, approved in 2021, which may have changed.",
    apply: "Eligibility comes from the NSER survey, not an online application form. The page says the survey is done at the Benazir Registration Centers in BISP Tehsil Offices. Payments are made after biometric verification through partner banks.",
    documents: "The page does not list documents for registration. Ask your BISP Tehsil Office or see the registration guide on the BISP site.",
    deadline: "No deadline is stated.",
    notes: "Helpline on the official page: 0800-26477. The payment amount shown on that page looks out of date, so ask BISP for the current amount. News reports say eligibility can be checked by SMS to 8171 or on 8171.bisp.gov.pk, and that no agent may charge for registration, so do not pay anyone and use only official .gov.pk websites." }
];

Object.assign(T.en,{hm_explore:"Explore EmpowerHub",hm_explore_s:"Choose where you want to start. Each section opens on its own page.",back_home:"All sections",hm_band:"Real support, practical tools and a clear path forward.",ft_by:"A project by Muhammad Aliyan Habib",hm_help:"Find verified food, health, shelter and other support services.",hm_career:"Answer a few questions to get ideas for what to learn next.",hm_cv:"Build a clean CV and download it as an A4 PDF.",hm_money:"Track what you spend and plan your month.",hm_opps:"Browse opportunities and save the ones you like.",hm_modules:"See which learning modules are planned.",hm_pakistan:"Government and NGO programs available in Pakistan.",hm_impact:"Our goals and the numbers we will report as the project grows.",hm_courses:"Free courses you can enroll in after creating an account."});
Object.assign(T.ur,{hm_explore:"ایمپاورہب دریافت کریں",hm_explore_s:"منتخب کریں کہ آپ کہاں سے شروع کرنا چاہتے ہیں۔ ہر حصہ اپنے صفحے پر کھلتا ہے۔",back_home:"تمام حصے",hm_band:"حقیقی مدد، عملی ٹولز اور آگے بڑھنے کا واضح راستہ۔",ft_by:"ایک پروجیکٹ از محمد علیان حبیب",hm_help:"تصدیق شدہ خوراک، صحت، رہائش اور دیگر امدادی خدمات تلاش کریں۔",hm_career:"چند سوالوں کے جواب دیں اور جانیں کہ آگے کیا سیکھنا چاہیے۔",hm_cv:"صاف ستھرا سی وی بنائیں اور A4 PDF کی صورت میں ڈاؤن لوڈ کریں۔",hm_money:"اپنے اخراجات کا حساب رکھیں اور مہینے کی منصوبہ بندی کریں۔",hm_opps:"مواقع دیکھیں اور اپنی پسند کے مواقع محفوظ کریں۔",hm_modules:"دیکھیں کون سے لرننگ ماڈیولز آنے والے ہیں۔",hm_pakistan:"پاکستان میں دستیاب سرکاری اور فلاحی پروگرام۔",hm_impact:"ہمارے مقاصد اور وہ اعداد و شمار جو منصوبہ بڑھنے پر پیش کیے جائیں گے۔",hm_courses:"مفت کورسز جن میں آپ اکاؤنٹ بنا کر داخلہ لے سکتے ہیں۔"});

var root=document.documentElement,lang="en";
function $(i){return document.getElementById(i)}
function t(k){return (T[lang]&&T[lang][k])||T.en[k]||k}
function esc(s){var d=document.createElement("div");d.textContent=s==null?"":s;return d.innerHTML}
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
function fld(k,v){return v?"<dt>"+esc(t(k))+"</dt><dd>"+esc(v)+"</dd>":""}

/* Core Render (Help Tiles, Modules, Impact, Global Quick Search) */
function renderCore(){
  var q=($("q").value||"").trim().toLowerCase(),h="",m="",nh=0,nm=0,activeCat=$("d_c").value;
  HELP.forEach(function(x){
    var s=(T.en[x[1]]+" "+T.en[x[1]+"_d"]+" "+t(x[1])+" "+t(x[1]+"_d")).toLowerCase();
    if(!q||s.indexOf(q)>-1){
      nh++;
      h+='<button type="button" class="h-tile'+(activeCat===x[1]?" active":"")+'" data-cat="'+x[1]+'">'+
         '<span class="h-ic" aria-hidden="true">'+x[0]+'</span>'+
         '<span><h3>'+esc(t(x[1]))+'</h3><p>'+esc(t(x[1]+"_d"))+'</p></span></button>';
    }
  });
  MODS.forEach(function(x){
    var s=(T.en[x[0]]+" "+t(x[0])).toLowerCase();
    if(!q||s.indexOf(q)>-1){
      nm++;
      m+='<div class="mod"><h3>'+esc(t(x[0]))+'</h3><span class="badge">'+esc(t("planned")+" · "+t("ph")+" "+x[1])+'</span></div>';
    }
  });
  $("helplist").innerHTML=h;
  $("modlist").innerHTML=m;
  $("noh").classList.toggle("hide",nh>0);
  $("nom").classList.toggle("hide",nm>0);
  $("stats").innerHTML=STATS.map(function(k){
    return '<div class="stat"><b>–</b><span>'+esc(t(k))+'</span><small>'+esc(t("nodata"))+'</small></div>';
  }).join("");
  var sel=$("f_t"),cur=sel.value;
  sel.innerHTML='<option value="">–</option>'+HELP.map(function(x){return '<option value="'+x[1]+'">'+esc(t(x[1]))+'</option>'}).join("");
  sel.value=cur;
  renderSearchDrop(q);
}

function renderSearchDrop(q){
  var box=$("sdrop");
  if(!q){box.classList.add("hide");box.innerHTML="";return;}
  var hits=[];
  HELP.forEach(function(x){
    var name=t(x[1]),desc=t(x[1]+"_d");
    if((T.en[x[1]]+" "+T.en[x[1]+"_d"]+" "+name+" "+desc).toLowerCase().indexOf(q)>-1)
      hits.push({title:name,sub:desc,tag:t("n_help"),href:"help.html",cat:x[1]});
  });
  DIR.forEach(function(x){
    if((x.name+" "+x.org+" "+x.what).toLowerCase().indexOf(q)>-1)
      hits.push({title:x.name,sub:x.org,tag:t("d_t"),href:"help.html#df"});
  });
  LISTINGS.forEach(function(x){
    if((x.title+" "+x.org+" "+x.location).toLowerCase().indexOf(q)>-1)
      hits.push({title:x.title,sub:x.org,tag:t("n_opp"),href:"opportunities.html"});
  });
  PK.forEach(function(x){
    if((x.name+" "+x.what).toLowerCase().indexOf(q)>-1)
      hits.push({title:x.name,sub:x.what.slice(0,85)+"…",tag:t("n_pk"),href:"pakistan.html"});
  });
  MODS.forEach(function(x){
    if((T.en[x[0]]+" "+t(x[0])).toLowerCase().indexOf(q)>-1)
      hits.push({title:t(x[0]),sub:t("planned")+" · "+t("ph")+" "+x[1],tag:t("n_learn"),href:"roadmap.html"});
  });
  if(!hits.length){
    box.innerHTML='<div class="empty" style="padding:6px 10px">'+esc(t("none"))+'</div>';
  }else{
    box.innerHTML=hits.slice(0,8).map(function(r){
      return '<a class="s-item" href="'+r.href+'"'+(r.cat?' data-scat="'+r.cat+'"':'')+'><div><strong>'+esc(r.title)+'</strong><span>'+esc(r.sub)+'</span></div><span class="s-pill">'+esc(r.tag)+'</span></a>';
    }).join("");
  }
  box.classList.remove("hide");
}

/* Help Directory */
(function(){
  var sel=$("d_c"),opts=HELP.map(function(x){return '<option value="'+x[1]+'" data-i18n="'+x[1]+'"></option>'}).join("");
  sel.innerHTML='<option value="" data-i18n="f_all"></option>'+opts;
  function listDir(){
    var q=$("d_s").value.trim().toLowerCase(),c=$("d_c").value,l=$("d_l").value.trim().toLowerCase();
    var rows=DIR.filter(function(x){
      return (!q||(x.name+" "+x.org+" "+x.what).toLowerCase().indexOf(q)>-1)&&(!c||x.cats.indexOf(c)>-1)&&(!l||x.nation||x.where.toLowerCase().indexOf(l)>-1);
    });
    $("d_rst").classList.toggle("hide",!c&&!q&&!l);
    $("d_m").textContent=rows.length?"":t("op_nomatch");
    $("d_list").innerHTML=rows.map(function(x){
      return '<article class="lc"><div>'+x.cats.map(function(k){return '<span class="tg">'+esc(t(k))+'</span> '}).join("")+'</div>'+
        '<h3>'+esc(x.name)+'</h3><div class="lc-org">'+esc(x.org)+'</div><p style="margin:4px 0">'+esc(x.what)+'</p><dl>'+
        fld("d_where",x.where)+fld("l_elig",x.eligibility)+fld("pk_apply",x.apply)+fld("l_docs",x.documents)+fld("d_contact",x.contact)+fld("pk_nt",x.notes)+fld("l_ver",x.verified)+
        '</dl><div class="row2"><a class="btn b-main" href="'+esc(x.link)+'" target="_blank" rel="noopener noreferrer">'+esc(t("l_link"))+'</a></div></article>';
    }).join("");
    document.querySelectorAll(".h-tile").forEach(function(b){b.classList.toggle("active",b.getAttribute("data-cat")===c)});
  }
  $("helplist").onclick=function(e){
    var b=e.target.closest&&e.target.closest("[data-cat]");if(!b)return;
    var c=b.getAttribute("data-cat");
    $("d_c").value=$("d_c").value===c?"":c;
    listDir();
  };
  $("sdrop").onclick=function(e){
    var a=e.target.closest&&e.target.closest("[data-scat]");
    if(a){$("d_c").value=a.getAttribute("data-scat");listDir();}
  };
  $("d_rst").onclick=function(){$("d_s").value="";$("d_c").value="";$("d_l").value="";listDir();};
  $("df").oninput=listDir;$("df").onchange=listDir;
  window._listDir=listDir;
})();

/* Career Guide */
(function(){
  var P={web:[["tech"],1],design:[["art"],1],mkt:[["biz","write"],0],data:[["num","tech"],1],sell:[["biz"],0],write:[["write"],0],office:[[],1]};
  var N={en:{web:"Web development",design:"Graphic design",mkt:"Digital marketing",data:"Data analysis",sell:"Small business and online selling",write:"Writing and English communication",office:"Computer and office basics"},
    ur:{web:"ویب ڈیولپمنٹ",design:"گرافک ڈیزائن",mkt:"ڈیجیٹل مارکیٹنگ",data:"ڈیٹا اینالیسس",sell:"چھوٹا کاروبار اور آن لائن فروخت",write:"تحریر اور انگریزی میں مواصلات",office:"کمپیوٹر اور دفتری بنیادی مہارتیں"}};
  var S={en:{
    web:["Learn computer basics and typing.","Learn HTML, CSS and JavaScript with free tutorials.","Build three small projects, such as a personal page.","Put your projects online and show them when you apply for work."],
    design:["Learn the basics of colour, layout and fonts.","Practise with a free design tool.","Make five pieces for a portfolio.","Share your portfolio and offer to do small projects."],
    mkt:["Learn how social media and search engines work.","Practise by promoting a small page or product.","Learn simple content writing and how to read results.","Write a short case study of what you did."],
    data:["Learn spreadsheets: sorting, formulas and tables.","Learn charts and basic statistics.","Practise on a free public dataset.","Share two short reports of what you found."],
    sell:["Choose a product or service you can really provide.","Try it with a few customers first.","Write down your costs and income every week.","Improve slowly and grow only when it is stable."],
    write:["Read and write a little every day.","Learn grammar and how to write clearly.","Make three writing samples.","Offer your samples for small tasks, such as content or translation."],
    office:["Learn how to use a computer and type.","Learn word processing and spreadsheets.","Learn email and online safety.","Practise with real tasks, such as a CV or a budget."]
  },ur:{
    web:["کمپیوٹر کی بنیادی باتیں اور ٹائپنگ سیکھیں۔","مفت ٹیوٹوریلز سے HTML، CSS اور JavaScript سیکھیں۔","تین چھوٹے پراجیکٹ بنائیں، جیسے ذاتی ویب پیج۔","اپنے پراجیکٹ آن لائن رکھیں اور کام کے لیے درخواست دیتے وقت دکھائیں۔"],
    design:["رنگ، لے آؤٹ اور فونٹس کی بنیادی باتیں سیکھیں۔","کسی مفت ڈیزائن ٹول پر مشق کریں۔","پورٹ فولیو کے لیے پانچ ڈیزائن بنائیں۔","اپنا پورٹ فولیو دکھائیں اور چھوٹے کام کرنے کی پیشکش کریں۔"],
    mkt:["سوشل میڈیا اور سرچ انجن کے کام کرنے کا طریقہ سیکھیں۔","کسی چھوٹے پیج یا پروڈکٹ کی تشہیر کر کے مشق کریں۔","سادہ مواد لکھنا اور نتائج پڑھنا سیکھیں۔","اپنے کام کی ایک مختصر کیس اسٹڈی لکھیں۔"],
    data:["اسپریڈ شیٹ سیکھیں: ترتیب، فارمولے اور ٹیبل۔","چارٹس اور بنیادی شماریات سیکھیں۔","کسی مفت عوامی ڈیٹا سیٹ پر مشق کریں۔","جو کچھ ملا اس کی دو مختصر رپورٹیں دکھائیں۔"],
    sell:["ایسی چیز یا خدمت چنیں جو آپ واقعی فراہم کر سکیں۔","پہلے چند گاہکوں کے ساتھ آزمائیں۔","ہر ہفتے اپنے اخراجات اور آمدنی لکھیں۔","آہستہ آہستہ بہتر کریں اور مستحکم ہونے پر ہی بڑھائیں۔"],
    write:["روزانہ تھوڑا پڑھیں اور لکھیں۔","گرامر اور واضح لکھنا سیکھیں۔","تحریر کے تین نمونے بنائیں۔","اپنے نمونے چھوٹے کاموں کے لیے پیش کریں، جیسے مواد یا ترجمہ۔"],
    office:["کمپیوٹر استعمال کرنا اور ٹائپ کرنا سیکھیں۔","ورڈ پروسیسنگ اور اسپریڈ شیٹ سیکھیں۔","ای میل اور آن لائن حفاظت سیکھیں۔","حقیقی کاموں پر مشق کریں، جیسے سی وی یا بجٹ۔"]
  }};
  var I=[["tech"],["art"],["write"],["biz"],["num"]];
  function grp(name,q,opts,type,pre){
    return '<fieldset data-q="'+name+'"><legend data-i18n="'+q+'"></legend><div class="opt-grid">'+opts.map(function(o){
      return '<label class="opt"><input type="'+type+'" name="'+name+'" value="'+o[0]+'"><span data-i18n="'+(o[1]||pre+o[0])+'"></span></label>';
    }).join("")+'</div></fieldset>';
  }
  $("cg_fields").innerHTML=
    grp("edu","q_edu",[["matric"],["inter"],["bachelor"],["master"]],"radio","o_")+
    grp("int","q_int",I,"checkbox","i_")+
    grp("sk","q_skill",I,"checkbox","i_")+
    grp("dev","q_dev",[["lap","o_lap"],["phone","o_phone"],["none","o_none"]],"radio")+
    grp("tm","q_time",[["t1","o_t1"],["t2","o_t2"],["t3","o_t3"]],"radio")+
    grp("goal","q_goal",[["job","o_job"],["free","o_free"],["biz","o_bizg"],["study","o_study"]],"radio");

  var last=null;
  function vals(n){return Array.prototype.map.call($("cf").querySelectorAll("input[name="+n+"]:checked"),function(e){return e.value})}
  function updateProgress(){
    var names=["edu","int","sk","dev","tm","goal"],done=0;
    names.forEach(function(n){
      var ok=vals(n).length>0;if(ok)done++;
      var fs=$("cf").querySelector('fieldset[data-q="'+n+'"]');
      if(fs)fs.classList.toggle("answered",ok);
    });
    $("cgprog_txt").textContent=t("cg_ans").replace("{a}",done);
    $("cgprog_fill").style.width=Math.round((done/6)*100)+"%";
  }
  function showCareer(){
    updateProgress();
    if(!last){$("cres").innerHTML="";return;}
    var h='<h3 style="margin:0 0 8px;color:var(--t-career-ink)">'+esc(t("res_t"))+'</h3><div class="res-grid">';
    last.top.forEach(function(id,idx){
      h+='<div class="res"><span class="res-rank">#'+(idx+1)+'</span><h3>'+esc(N[lang][id])+'</h3><strong style="font-size:.86rem;color:var(--mute)">'+esc(t("steps_t"))+'</strong><ol>'+
        S[lang][id].map(function(s,i){return '<li><i>'+(i+1)+'</i><span>'+esc(s)+'</span></li>'}).join("")+'</ol></div>';
    });
    h+='</div><div class="note">'+esc(t("res_note"))+'</div>';
    if(last.dev==="none")h+='<div class="note">'+esc(t("res_none"))+'</div>';
    if(last.tm==="t1")h+='<div class="note">'+esc(t("res_low"))+'</div>';
    h+='<div class="note">'+esc(t("res_free"))+'</div><div class="note">'+esc(t("res_sal"))+'</div>';
    $("cres").innerHTML=h;
  }
  $("cf").onchange=updateProgress;
  $("cf").onsubmit=function(e){
    e.preventDefault();
    var edu=vals("edu")[0],dev=vals("dev")[0],tm=vals("tm")[0],goal=vals("goal")[0],ints=vals("int"),sk=vals("sk");
    if(!edu||!dev||!tm||!goal||!ints.length){$("cerr").textContent=t("cg_err");return;}
    $("cerr").textContent="";
    var sc=Object.keys(P).map(function(id){
      var s=id==="office"?0.5:0;
      P[id][0].forEach(function(g){if(ints.indexOf(g)>-1)s+=2;if(sk.indexOf(g)>-1)s+=1;});
      if(P[id][1]&&dev!=="lap")s-=3;
      if(goal==="free"&&["web","design","mkt","write"].indexOf(id)>-1)s+=1;
      if(goal==="biz"&&id==="sell")s+=2;
      if(goal==="job"&&["office","data","web"].indexOf(id)>-1)s+=1;
      if(edu==="matric"&&id==="office")s+=1;
      return [id,s];
    }).sort(function(x,y){return y[1]-x[1]});
    last={top:sc.slice(0,3).map(function(x){return x[0]}),dev:dev,tm:tm};
    showCareer();$("cres").focus();
  };
  $("cre").onclick=function(){$("cf").reset();$("cerr").textContent="";last=null;showCareer();};
  window._showCareer=showCareer;
})();

/* CV Builder */
(function(){
  function lines(s){return s.split("\n").map(function(x){return x.trim()}).filter(Boolean)}
  function data(){
    return {n:$("c_n").value.trim(),e:$("c_e").value.trim(),p:$("c_p").value.trim(),c:$("c_c").value.trim(),s:$("c_s").value.trim(),
      ed:lines($("c_ed").value),sk:$("c_sk").value.split(",").map(function(x){return x.trim()}).filter(Boolean),pr:lines($("c_pr").value),w:lines($("c_w").value),
      tpl:(document.querySelector("input[name=tpl]:checked")||{value:"t1"}).value};
  }
  function contact(d){return [d.c,d.e,d.p].filter(Boolean).join("  |  ")}
  function secs(d){
    var r=[];
    if(d.s)r.push(["Summary",d.s,0]);
    if(d.ed.length)r.push(["Education",d.ed,1]);
    if(d.sk.length)r.push(["Skills",d.sk.join(", "),0]);
    if(d.pr.length)r.push(["Projects",d.pr,1]);
    if(d.w.length)r.push(["Work experience",d.w,1]);
    return r;
  }
  function previewCV(){
    var d=data(),p=$("cvp");p.className="paper "+d.tpl;
    if(!d.n&&!secs(d).length){p.innerHTML='<div class="in" style="color:#555;direction:'+(lang==="ur"?"rtl":"ltr")+'">'+esc(t("cv_empty"))+"</div>";return;}
    var h='<div class="hd"><p class="nm">'+esc(d.n||"Your Name")+'</p><div class="ct">'+esc(contact(d))+'</div></div><div class="in">';
    secs(d).forEach(function(s){h+="<h4>"+s[0]+"</h4>"+(s[2]?"<ul>"+s[1].map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+"</ul>":"<p>"+esc(s[1])+"</p>")});
    p.innerHTML=h+"</div>";
  }
  function build(d){
    var J=window.jspdf.jsPDF,doc=new J({unit:"mm",format:"a4"}),W=210,M=18,y;
    var INK=[22,32,44],NAVY=[7,58,65],GREEN=[30,158,99],modern=d.tpl==="t2";
    function txt(s,size,bold,col,x){
      doc.setFont("helvetica",bold?"bold":"normal");doc.setFontSize(size);doc.setTextColor(col[0],col[1],col[2]);
      doc.splitTextToSize(s,W-M-x).forEach(function(l){if(y>280){doc.addPage();y=M;}doc.text(l,x,y);y+=size*0.46;});
    }
    if(modern){doc.setFillColor(NAVY[0],NAVY[1],NAVY[2]);doc.rect(0,0,W,36,"F");y=17;txt(d.n,22,1,[255,255,255],M);y=27;txt(contact(d),10,0,[255,255,255],M);y=48;}
    else{y=M+6;txt(d.n,22,1,INK,M);y+=1;txt(contact(d),10,0,[90,90,90],M);doc.setDrawColor(22,32,44);doc.setLineWidth(0.5);doc.line(M,y,W-M,y);y+=7;}
    secs(d).forEach(function(s){
      if(y>262){doc.addPage();y=M;}
      y+=3;txt(s[0],12,1,modern?GREEN:NAVY,M);
      if(!modern){doc.setDrawColor(150,150,150);doc.setLineWidth(0.2);doc.line(M,y-3,W-M,y-3);}
      y+=1;
      if(s[2])s[1].forEach(function(x){txt("- "+x,10.5,0,INK,M+2);y+=0.8});else txt(s[1],10.5,0,INK,M);
    });
    return doc;
  }
  $("cvf").oninput=previewCV;$("cvf").onchange=previewCV;
  $("cvf").onsubmit=function(e){
    e.preventDefault();var d=data(),err=$("cverr"),ok=$("cvok");ok.textContent="";
    var all=[d.n,d.e,d.p,d.c,d.s,d.ed.join(" "),d.sk.join(" "),d.pr.join(" "),d.w.join(" ")].join(" ");
    var m=d.n.length<2?"cv_e1":!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.e)?"cv_e2":(!d.ed.length&&!d.sk.length)?"cv_e3":/[\u0600-\u06FF]/.test(all)?"cv_lat":"";
    if(m){err.textContent=t(m);return;}err.textContent="";
    if(!window.jspdf){err.textContent=t("cv_fail");return;}
    try{
      var name=(d.n.replace(/[^A-Za-z0-9]+/g,"_").replace(/^_|_$/g,"")||"My")+"_CV.pdf";
      var u=URL.createObjectURL(build(d).output("blob")),a=document.createElement("a");
      a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(u)},2000);
      ok.textContent=t("cv_ok");
    }catch(ex){err.textContent=t("cv_fail");}
  };
  window._previewCV=previewCV;
})();

/* Money Tools */
(function(){
  var K=["food","rent","bills","trans","edu","health","other"];
  function inp(id,k){return '<label for="'+id+'" data-i18n="'+k+'"></label><input id="'+id+'" type="number" inputmode="decimal" min="0" step="any">'}
  $("bf_inputs").innerHTML=inp("b_inc","b_inc")+K.map(function(k){return inp("b_"+k,"k_"+k)}).join("");
  $("sf_inputs").innerHTML=inp("s_g","s_goal")+inp("s_h","s_have")+inp("s_m","s_mon")+inp("s_n","s_in");
  $("x_c").innerHTML=K.map(function(k){return '<option value="'+k+'" data-i18n="k_'+k+'"></option>'}).join("");

  var bres=null,sres=null,items=[];
  try{var raw=JSON.parse(localStorage.getItem("eh_exp")||"[]");if(Array.isArray(raw))items=raw.filter(function(x){return x&&typeof x.d==="string"&&x.a>0&&K.indexOf(x.c)>-1})}catch(e){}
  function persist(){try{localStorage.setItem("eh_exp",JSON.stringify(items))}catch(e){}}
  function fmt(n){return Math.round(n).toLocaleString("en-US")}
  function sub(s,o){return s.replace(/\{(\w)\}/g,function(m,k){return o[k]})}
  function num(id){var v=$(id).value.trim();return v===""?NaN:Number(v)}

  function showB(){
    if(!bres){$("bout").textContent="";return;}
    var r=bres,left=r.inc-r.tot,pct=Math.min(100,Math.max(0,Math.round((r.tot/r.inc)*100)));
    $("bout").innerHTML=esc(t("b_tot")+": Rs "+fmt(r.tot))+"<br>"+esc(t("b_left")+": Rs "+fmt(left))+
      '<div class="meter"><div class="meter-fill'+(left<0?" warn":"")+'" style="width:'+pct+'%"></div></div>'+
      esc(left<0?sub(t("b_over"),{x:fmt(-left),c:t("k_"+r.big)}):sub(t("b_ok"),{p:Math.round(left/r.inc*100)}));
  }
  function showS(){
    if(!sres){$("sout").textContent="";return;}
    var r=sres,h=[],pct=Math.min(100,Math.max(0,Math.round((r.have/r.goal)*100)));
    if(r.need<=0)h.push(t("s_done"));
    else{
      if(r.m>0)h.push(sub(t("s_res1"),{m:fmt(r.m),n:Math.ceil(r.need/r.m)}));
      if(r.n>0)h.push(sub(t("s_res2"),{n:r.n,m:fmt(r.need/r.n)}));
    }
    $("sout").innerHTML='<div class="meter"><div class="meter-fill" style="width:'+pct+'%"></div></div>'+h.map(esc).join("<br>");
  }
  function showX(){
    var tot=items.reduce(function(s,x){return s+x.a},0);
    $("xtot").textContent=items.length?t("e_tot")+": Rs "+fmt(tot):t("e_none");
    $("xl").innerHTML=items.map(function(x,i){
      return '<li><span>'+esc(x.d)+' · '+esc(t("k_"+x.c))+' · <b>Rs '+fmt(x.a)+'</b></span><button type="button" class="chip" data-i="'+i+'" aria-label="'+esc(t("e_del")+": "+x.d)+'">✕</button></li>';
    }).join("");
    $("xclr").classList.toggle("hide",!items.length);
  }
  $("bf").onsubmit=function(e){
    e.preventDefault();var inc=num("b_inc"),tot=0,big="food",mx=-1,bad=!(inc>0);
    K.forEach(function(k){var v=$("b_"+k).value.trim()===""?0:num("b_"+k);if(!(v>=0))bad=true;else{tot+=v;if(v>mx){mx=v;big=k;}}});
    if(bad){$("berr").textContent=t("b_err");bres=null;showB();return;}
    $("berr").textContent="";bres={inc:inc,tot:tot,big:big};showB();
  };
  $("sf").onsubmit=function(e){
    e.preventDefault();var g=num("s_g"),h=$("s_h").value.trim()===""?0:num("s_h"),m=num("s_m"),n=num("s_n");
    var hasM=m>0,hasN=n>0;
    if(!(g>0)||!(h>=0)||!(hasM||hasN)||(!isNaN(m)&&m<0)||(!isNaN(n)&&n<0)){$("serr").textContent=t("s_err");sres=null;showS();return;}
    $("serr").textContent="";sres={goal:g,have:h,need:g-h,m:hasM?m:0,n:hasN?Math.ceil(n):0};showS();
  };
  $("ef").onsubmit=function(e){
    e.preventDefault();var d=$("x_d").value.trim(),a2=num("x_a");
    if(!d||!(a2>0)){$("xerr").textContent=t("e_err");return;}
    $("xerr").textContent="";items.push({d:d,a:a2,c:$("x_c").value});persist();$("x_d").value="";$("x_a").value="";showX();
  };
  $("xl").onclick=function(e){var i=e.target.getAttribute&&e.target.getAttribute("data-i");if(i===null||i===undefined)return;items.splice(+i,1);persist();showX();};
  $("xclr").onclick=function(){items=[];persist();showX();};
  window._showMoney=function(){showB();showS();showX();};
})();

/* Jobs & Scholarships */
(function(){
  var TY=["gov","priv","remote","part","intern","app","schol"],ED=["matric","inter","bachelor","master"];
  function sel(id,vals,pre){return '<option value="" data-i18n="f_all"></option>'+vals.map(function(v){return '<option value="'+v+'" data-i18n="'+pre+v+'"></option>'}).join("")}
  $("o_t").innerHTML=sel("o_t",TY,"ty_");
  $("o_e").innerHTML=sel("o_e",ED,"o_");

  var saved={};
  try{var r=JSON.parse(localStorage.getItem("eh_saved")||"{}");if(r&&typeof r==="object")saved=r}catch(e){}
  function persist(){try{localStorage.setItem("eh_saved",JSON.stringify(saved))}catch(e){}}
  function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
  function expired(x){return !!x.deadline&&x.deadline<today()}

  function renderChips(){
    var cur=$("o_t").value;
    var chips='<button type="button" class="qchip'+(!cur?" on":"")+'" data-ot="">'+esc(t("f_all"))+'</button>';
    TY.forEach(function(k){chips+='<button type="button" class="qchip'+(cur===k?" on":"")+'" data-ot="'+k+'">'+esc(t("ty_"+k))+'</button>';});
    $("o_qchips").innerHTML=chips;
  }
  function listOpps(){
    renderChips();
    var q=$("o_q").value.trim().toLowerCase(),ty=$("o_t").value,lc=$("o_l").value.trim().toLowerCase(),ed=$("o_e").value,ex=$("o_x").value,hide=$("o_h").checked,so=$("o_s").checked;
    var rows=LISTINGS.filter(function(x){
      return (!q||(x.title+" "+x.org).toLowerCase().indexOf(q)>-1)&&(!ty||x.type===ty)&&(!lc||(x.location||"").toLowerCase().indexOf(lc)>-1)&&
        (!ed||(x.education||[]).indexOf(ed)>-1)&&(!ex||x.experience===ex)&&(!hide||!expired(x))&&(!so||saved[x.id]);
    }).sort(function(p,s){return (expired(p)-expired(s))||((p.deadline||"9999")<(s.deadline||"9999")?-1:1)});
    $("o_m").textContent=!LISTINGS.length?t("op_none"):rows.length?"":t("op_nomatch");
    $("o_list").innerHTML=rows.map(function(x){
      var old=expired(x),sv=saved[x.id],ok=/^https:\/\//.test(x.link||"");
      return '<article class="lc'+(old?" old":"")+'"><div><span class="tg">'+esc(t("ty_"+x.type))+'</span> '+(old?'<span class="tg x">'+esc(t("l_exp"))+'</span>':"")+'</div>'+
        '<h3>'+esc(x.title)+'</h3><div class="lc-org">'+esc(x.org)+(x.location?" · "+esc(x.location):"")+'</div><dl>'+
        '<dt>'+esc(t("l_dl"))+'</dt><dd>'+esc(x.deadline||t("l_nodl"))+'</dd>'+fld("l_elig",x.eligibility)+fld("l_docs",x.documents)+fld("l_fund",x.funding)+fld("l_ver",x.verified)+'</dl>'+
        '<div class="row2">'+(ok?'<a class="btn b-main" href="'+esc(x.link)+'" target="_blank" rel="noopener noreferrer">'+esc(t("l_link"))+'</a>':"")+
        '<button type="button" class="chip" data-s="'+esc(x.id)+'" aria-pressed="'+(sv?"true":"false")+'">'+(sv?"★ "+esc(t("l_unsave")):"☆ "+esc(t("l_save")))+'</button>'+
        (sv?'<label style="font-size:.86rem;font-weight:700">'+esc(t("l_status"))+' <select data-st="'+esc(x.id)+'" style="padding:6px 10px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)">'+["s","a","i","r"].map(function(k){return '<option value="'+k+'"'+(sv===k?" selected":"")+'>'+esc(t("st_"+k))+'</option>'}).join("")+'</select></label>':"")+'</div></article>';
    }).join("");
  }
  $("o_qchips").onclick=function(e){var b=e.target.closest&&e.target.closest("[data-ot]");if(!b)return;$("o_t").value=b.getAttribute("data-ot");listOpps();};
  $("of").oninput=listOpps;$("of").onchange=listOpps;
  $("o_list").onclick=function(e){var id=e.target.getAttribute&&e.target.getAttribute("data-s");if(!id)return;if(saved[id])delete saved[id];else saved[id]="s";persist();listOpps();};
  $("o_list").onchange=function(e){var id=e.target.getAttribute&&e.target.getAttribute("data-st");if(!id)return;saved[id]=e.target.value;persist();};
  window._listOpps=listOpps;
})();

/* Pakistan Programs */
function renderPK(){
  $("pklist").innerHTML=PK.map(function(x){
    return '<article class="lc"><div><span class="tg '+esc(x.status)+'">'+esc(t("pk_"+x.status))+'</span></div>'+
      '<h3>'+esc(x.name)+'</h3><p style="margin:2px 0;font-size:.93rem">'+esc(x.what)+'</p>'+
      '<details class="pk-det"><summary>▾ '+esc(t("pk_det"))+'</summary><dl>'+
      fld("l_elig",x.eligibility)+fld("pk_apply",x.apply)+fld("l_docs",x.documents)+fld("l_dl",x.deadline)+fld("pk_nt",x.notes)+fld("l_ver",x.verified)+
      '</dl></details>'+
      '<div class="row2"><a class="btn b-main" href="'+esc(x.link)+'" target="_blank" rel="noopener noreferrer">'+esc(t("l_link"))+'</a></div></article>';
  }).join("");
}

/* Global Apply & Events */
function apply(){
  root.lang=lang;root.dir=lang==="ur"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(e){e.textContent=t(e.getAttribute("data-i18n"))});
  document.querySelectorAll("[data-i18n-ph]").forEach(function(e){e.placeholder=t(e.getAttribute("data-i18n-ph"))});
  document.querySelectorAll("[data-i18n-aria]").forEach(function(e){e.setAttribute("aria-label",t(e.getAttribute("data-i18n-aria")))});
  $("lang").textContent=lang==="ur"?"English":"اردو";
  $("theme").textContent="◐";
  renderCore();
  if(window._listDir)window._listDir();
  if(window._showCareer)window._showCareer();
  if(window._previewCV)window._previewCV();
  if(window._showMoney)window._showMoney();
  if(window._listOpps)window._listOpps();
  renderPK();
}

$("lang").onclick=function(){lang=lang==="ur"?"en":"ur";save("eh_lang",lang);apply();};
$("theme").onclick=function(){var d=root.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");var n=d==="dark"?"light":"dark";root.setAttribute("data-theme",n);save("eh_theme",n);};
$("sform").onsubmit=function(e){e.preventDefault();renderCore();};
$("q").oninput=renderCore;

var dlg=$("dlg");
$("reqbtn").onclick=function(){$("okm").textContent="";if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","");};
$("cls").onclick=function(){dlg.close?dlg.close():dlg.removeAttribute("open");};
$("rf").onsubmit=function(e){
  e.preventDefault();var ok=true;
  function chk(eid,bad,key){$(eid).textContent=bad?t(key):"";if(bad)ok=false;}
  chk("e_n",$("f_n").value.trim().length<2,"e_n");
  chk("e_c",!$("f_c").value.trim(),"e_c");
  chk("e_t",!$("f_t").value,"e_t");
  chk("e_d",$("f_d").value.trim().length<10,"e_d");
  $("okm").textContent=ok?t("okm"):"";
};

/* Mark the current page in the nav */
window.addEventListener("DOMContentLoaded",function(){var f=location.pathname.split("/").pop()||"index.html";document.querySelectorAll("header nav a").forEach(function(a){if(a.getAttribute("href")===f){a.classList.add("act");a.setAttribute("aria-current","page");}});});

var sl=load("eh_lang"),st=load("eh_theme");
if(sl==="ur"||sl==="en")lang=sl;
if(st==="dark"||st==="light")root.setAttribute("data-theme",st);
apply();