"use strict";
/* StudyCircle — bilingual student study planner. Vanilla JS, localStorage only. */

const I18N = {
en:{
  tagline:"Study together, stay on track",
  nav_home:"Home",nav_planner:"Planner",nav_focus:"Focus",nav_routine:"Routine",nav_groups:"Groups",nav_progress:"Progress",
  cta_focus:"Start a focus session",cta_plan:"Plan today's tasks",today_done:"of today's tasks done",
  due_soon:"Due soon",see_all:"See all",no_tasks:"Nothing due. Add a task in the Planner.",
  exam_countdown:"Exam countdown",add_exam:"+ Add exam",no_exams:"No exams yet. Add one to start the countdown.",
  exam_name_ph:"Exam name, e.g. Physics final",save:"Save",cancel:"Cancel",
  week_focus:"Focus this week",today_routine:"Today's routine",no_routine_today:"No study blocks today. Build your weekly routine.",
  planner_title:"Task planner",planner_sub:"Subjects, deadlines and priorities — everything for the week in one list.",
  add_task:"+ Add task",new_subject:"New subject",subject_name:"Subject name",subject_name_ph:"e.g. Biology",
  colour:"Colour",save_subject:"Save subject",new_task:"New task",edit_task:"Edit task",task_title:"Task",
  task_title_ph:"e.g. Finish chapter 4 exercises",subject:"Subject",deadline:"Deadline",priority:"Priority",
  prio_high:"High",prio_medium:"Medium",prio_low:"Low",estimate:"Estimated minutes",note:"Note (optional)",
  note_ph:"Page numbers, links, reminders…",save_task:"Save task",search_tasks:"Search tasks…",
  filter_open:"Open",filter_today:"Today",filter_overdue:"Overdue",filter_done:"Done",filter_all:"All",
  sort_due:"Sort: deadline",sort_priority:"Sort: priority",sort_subject:"Sort: subject",
  no_tasks_filter:"No tasks match. Try another filter, or add a new task.",
  focus_title:"Focus timer",focus_sub:"One subject, one timer. Every finished session lands in your log and builds your streak.",
  custom:"Custom",focus_min:"Focus minutes",break_min:"Break minutes",studying:"Studying",
  start:"Start",pause:"Pause",resume:"Resume",skip:"Skip",reset:"Reset",
  timer_hint:"Tip: keep this tab open — the timer keeps running while you use other sections.",
  session_log:"Session log",no_sessions:"No sessions yet. Your first one starts the streak.",
  routine_title:"Weekly routine",routine_sub:"Fixed study blocks for every day of the week. Today is highlighted.",
  add_block:"+ Add block",new_block:"New study block",day:"Day",start_time:"Start",end_time:"End",
  block_title:"What will you study?",block_title_ph:"e.g. Problem set + revision",save_block:"Save block",
  groups_title:"Study groups",groups_sub:"Find classmates studying the same thing, meet on a schedule, and share notes and resource links.",
  create_group:"+ Create group",new_group:"New study group",group_name:"Group name",group_name_ph:"e.g. Evening Physics Circle",
  capacity:"Seats",meets:"Meets",meets_ph:"e.g. Sat & Tue, 7 PM, library",level:"Level",
  level_school:"School",level_college:"College",level_uni:"University",level_admission:"Admission test",
  about_group:"About the group",about_ph:"What you study together, who should join…",save_group:"Create group",
  search_groups:"Search groups…",my_groups:"My groups",seats_open:"Seats open",no_groups:"No groups match your search.",
  progress_title:"Your progress",progress_sub:"Streaks, focus time and subject-by-subject completion — proof the routine is working.",
  last_14:"Focus minutes, last 14 days",by_subject:"Completion by subject",badges:"Badges",
  your_data:"Your data",data_note:"Everything is saved in this browser only — no account, no server. Export a backup or start again with fresh demo data.",
  export:"Export backup (JSON)",import:"Import backup",reset_demo:"Reset demo data",
  footer_note:"Built for students and their communities. Works offline after the first load; your data never leaves this device.",
  greet_morning:"Good morning. Ready to study?",greet_afternoon:"Good afternoon. Keep the momentum.",
  greet_evening:"Good evening. One more session?",greet_night:"Still up? A short session counts too.",
  hero_sub_none:"No tasks due today. Add one in the Planner, or start a focus session on any subject.",
  hero_sub_some:"Open tasks due today or overdue: {n}. Start with the highest priority one.",
  stat_streak:"day streak",stat_focus_today:"focus minutes today",stat_open:"open tasks",stat_groups:"groups joined",
  stat_total_focus:"total focus minutes",stat_sessions:"focus sessions",stat_done_tasks:"tasks completed",stat_best_streak:"best streak (days)",
  days_left:"days left",day_left:"day left",today_word:"Today!",tomorrow:"Tomorrow",exam_passed:"done",
  overdue_by:"{n} days overdue",overdue_1:"1 day overdue",due_today:"Due today",due_tomorrow:"Due tomorrow",due_in:"In {n} days",
  min_short:"min",tasks_showing:"Showing {n} tasks",add_subject:"+ Subject",
  subject_added:"Subject added.",subject_deleted:"Subject deleted. Its tasks moved to the first subject.",
  subject_last:"Keep at least one subject.",task_saved:"Task saved.",task_done_msg:"Task done. Nice work!",
  task_deleted:"Task deleted.",confirm_delete_task:"Delete this task?",confirm_delete_subject:"Delete this subject?",
  confirm_delete_exam:"Delete this exam?",confirm_delete_block:"Delete this study block?",
  confirm_delete_group:"Delete this group and its resources?",confirm_reset:"Replace everything with fresh demo data?",
  exam_saved:"Exam added. Countdown started!",exam_deleted:"Exam deleted.",
  phase_focus:"Focus",phase_break:"Break",round:"Round {n}",focus_done:"Focus session complete — logged!",
  break_done:"Break over. Back to it!",timer_reset_msg:"Timer reset.",
  today_total:"Today: {n} min",week_total:"{n} min this week",
  block_saved:"Study block added.",block_deleted:"Block deleted.",block_bad_time:"End time must be after start time.",
  no_blocks:"No blocks",today_badge:"today",
  joined:"Joined",join:"Join group",leave:"Leave",full:"Group full",members:"{a} of {b} seats filled",
  resources:"Shared resources",no_resources:"No resources shared yet.",res_title_ph:"Resource title",
  res_url_ph:"Paste a link (https://…)",add_resource:"Add",resource_added:"Resource shared with the group.",
  resource_deleted:"Resource removed.",join_first:"Join the group to share resources.",
  group_created:"Group created — you are its first member.",group_deleted:"Group deleted.",
  group_joined:"Welcome to the group!",group_left:"You left the group.",
  badge_earned:"{a} of {b} earned",badge_first:"First step",badge_first_d:"Finish 1 focus session",
  badge_streak3:"On a roll",badge_streak3_d:"3-day streak",badge_streak7:"One full week",badge_streak7_d:"7-day streak",
  badge_focus100:"Century",badge_focus100_d:"100 total focus minutes",badge_focus500:"Deep worker",badge_focus500_d:"500 total focus minutes",
  badge_tasks10:"Task finisher",badge_tasks10_d:"Complete 10 tasks",badge_group:"Community",badge_group_d:"Join a study group",
  badge_share:"Good neighbour",badge_share_d:"Share a resource link",
  exported:"Backup downloaded.",imported:"Backup imported.",import_bad:"That file is not a valid StudyCircle backup.",
  reset_done:"Fresh demo data loaded.",edit:"Edit",del:"Delete",general:"General",
  subject_progress:"{a} of {b} tasks",no_subject_tasks:"No tasks yet",
  streak_title:"Your current study streak",url_bad:"Please paste a valid link starting with http:// or https://"
},
bn:{
  tagline:"একসঙ্গে পড়ো, পথে থাকো",
  nav_home:"হোম",nav_planner:"পরিকল্পনা",nav_focus:"মনোযোগ",nav_routine:"রুটিন",nav_groups:"দল",nav_progress:"অগ্রগতি",
  cta_focus:"মনোযোগের সেশন শুরু করো",cta_plan:"আজকের কাজ ঠিক করো",today_done:"আজকের কাজ শেষ হয়েছে",
  due_soon:"শীঘ্রই শেষ করতে হবে",see_all:"সব দেখো",no_tasks:"কিছু বাকি নেই। পরিকল্পনায় একটি কাজ যোগ করো।",
  exam_countdown:"পরীক্ষার কাউন্টডাউন",add_exam:"+ পরীক্ষা যোগ করো",no_exams:"এখনো কোনো পরীক্ষা নেই। কাউন্টডাউন শুরু করতে একটি যোগ করো।",
  exam_name_ph:"পরীক্ষার নাম, যেমন পদার্থবিজ্ঞান ফাইনাল",save:"সংরক্ষণ করো",cancel:"বাতিল",
  week_focus:"এই সপ্তাহের মনোযোগ",today_routine:"আজকের রুটিন",no_routine_today:"আজ কোনো পড়ার ব্লক নেই। সাপ্তাহিক রুটিন তৈরি করো।",
  planner_title:"কাজের পরিকল্পনা",planner_sub:"বিষয়, শেষ তারিখ আর অগ্রাধিকার — সপ্তাহের সবকিছু এক তালিকায়।",
  add_task:"+ কাজ যোগ করো",new_subject:"নতুন বিষয়",subject_name:"বিষয়ের নাম",subject_name_ph:"যেমন জীববিজ্ঞান",
  colour:"রঙ",save_subject:"বিষয় সংরক্ষণ করো",new_task:"নতুন কাজ",edit_task:"কাজ বদলাও",task_title:"কাজ",
  task_title_ph:"যেমন চতুর্থ অধ্যায়ের অনুশীলনী শেষ করো",subject:"বিষয়",deadline:"শেষ তারিখ",priority:"অগ্রাধিকার",
  prio_high:"বেশি",prio_medium:"মাঝারি",prio_low:"কম",estimate:"আনুমানিক মিনিট",note:"নোট (ঐচ্ছিক)",
  note_ph:"পৃষ্ঠা নম্বর, লিংক, মনে করিয়ে দেওয়া…",save_task:"কাজ সংরক্ষণ করো",search_tasks:"কাজ খোঁজো…",
  filter_open:"বাকি",filter_today:"আজ",filter_overdue:"সময় পেরিয়ে গেছে",filter_done:"শেষ",filter_all:"সব",
  sort_due:"সাজাও: শেষ তারিখ",sort_priority:"সাজাও: অগ্রাধিকার",sort_subject:"সাজাও: বিষয়",
  no_tasks_filter:"কোনো কাজ মিলল না। অন্য ফিল্টার দেখো, অথবা নতুন কাজ যোগ করো।",
  focus_title:"মনোযোগের টাইমার",focus_sub:"একটি বিষয়, একটি টাইমার। শেষ হওয়া প্রতিটি সেশন লগে যাবে আর ধারাবাহিকতা গড়বে।",
  custom:"নিজের মতো",focus_min:"মনোযোগের মিনিট",break_min:"বিরতির মিনিট",studying:"যা পড়ছো",
  start:"শুরু করো",pause:"থামাও",resume:"আবার শুরু করো",skip:"বাদ দাও",reset:"নতুন করে শুরু",
  timer_hint:"পরামর্শ: এই ট্যাবটি খোলা রাখো — অন্য অংশ ব্যবহার করলেও টাইমার চলতে থাকবে।",
  session_log:"সেশনের লগ",no_sessions:"এখনো কোনো সেশন নেই। প্রথমটাই ধারাবাহিকতা শুরু করবে।",
  routine_title:"সাপ্তাহিক রুটিন",routine_sub:"সপ্তাহের প্রতিদিনের জন্য নির্দিষ্ট পড়ার ব্লক। আজকের দিনটি চিহ্নিত।",
  add_block:"+ ব্লক যোগ করো",new_block:"নতুন পড়ার ব্লক",day:"দিন",start_time:"শুরু",end_time:"শেষ",
  block_title:"কী পড়বে?",block_title_ph:"যেমন অঙ্ক অনুশীলন + রিভিশন",save_block:"ব্লক সংরক্ষণ করো",
  groups_title:"পড়ার দল",groups_sub:"একই বিষয় পড়ছে এমন সহপাঠীদের খুঁজে নাও, নির্দিষ্ট সময়ে মিলিত হও, আর নোট ও রিসোর্সের লিংক ভাগ করে নাও।",
  create_group:"+ দল তৈরি করো",new_group:"নতুন পড়ার দল",group_name:"দলের নাম",group_name_ph:"যেমন সন্ধ্যার পদার্থবিজ্ঞান চক্র",
  capacity:"আসন",meets:"মিলিত হয়",meets_ph:"যেমন শনি ও মঙ্গল, সন্ধ্যা ৭টা, লাইব্রেরি",level:"স্তর",
  level_school:"স্কুল",level_college:"কলেজ",level_uni:"বিশ্ববিদ্যালয়",level_admission:"ভর্তি পরীক্ষা",
  about_group:"দল সম্পর্কে",about_ph:"একসঙ্গে কী পড়ো, কাদের যোগ দেওয়া উচিত…",save_group:"দল তৈরি করো",
  search_groups:"দল খোঁজো…",my_groups:"আমার দল",seats_open:"আসন খালি আছে",no_groups:"তোমার খোঁজের সঙ্গে কোনো দল মিলল না।",
  progress_title:"তোমার অগ্রগতি",progress_sub:"ধারাবাহিকতা, মনোযোগের সময় আর বিষয়ভিত্তিক সম্পূর্ণতা — রুটিন যে কাজ করছে তার প্রমাণ।",
  last_14:"গত ১৪ দিনের মনোযোগের মিনিট",by_subject:"বিষয় অনুযায়ী সম্পূর্ণতা",badges:"ব্যাজ",
  your_data:"তোমার তথ্য",data_note:"সবকিছু শুধু এই ব্রাউজারেই সংরক্ষিত — কোনো অ্যাকাউন্ট নেই, কোনো সার্ভার নেই। ব্যাকআপ নামিয়ে রাখো অথবা নতুন ডেমো তথ্য দিয়ে আবার শুরু করো।",
  export:"ব্যাকআপ নামাও (JSON)",import:"ব্যাকআপ আনো",reset_demo:"ডেমো তথ্য নতুন করে সাজাও",
  footer_note:"শিক্ষার্থী ও তাদের সম্প্রদায়ের জন্য তৈরি। প্রথমবার লোডের পর অফলাইনেও চলে; তোমার তথ্য এই ডিভাইসের বাইরে যায় না।",
  greet_morning:"সুপ্রভাত। পড়তে প্রস্তুত?",greet_afternoon:"শুভ অপরাহ্ণ। গতি ধরে রাখো।",
  greet_evening:"শুভ সন্ধ্যা। আরেকটি সেশন হবে?",greet_night:"এখনো জেগে আছো? ছোট সেশনও কাজে লাগে।",
  hero_sub_none:"আজ কোনো কাজের শেষ তারিখ নেই। পরিকল্পনায় একটি যোগ করো, অথবা যেকোনো বিষয়ে মনোযোগের সেশন শুরু করো।",
  hero_sub_some:"আজ শেষ করতে হবে বা সময় পেরিয়ে গেছে এমন {n}টি কাজ বাকি আছে। সবচেয়ে বেশি অগ্রাধিকারেরটি দিয়ে শুরু করো।",
  stat_streak:"দিনের ধারাবাহিকতা",stat_focus_today:"আজকের মনোযোগের মিনিট",stat_open:"বাকি কাজ",stat_groups:"যোগ দেওয়া দল",
  stat_total_focus:"মোট মনোযোগের মিনিট",stat_sessions:"মনোযোগের সেশন",stat_done_tasks:"শেষ করা কাজ",stat_best_streak:"সেরা ধারাবাহিকতা (দিন)",
  days_left:"দিন বাকি",day_left:"দিন বাকি",today_word:"আজই!",tomorrow:"আগামীকাল",exam_passed:"শেষ",
  overdue_by:"{n} দিন পেরিয়ে গেছে",overdue_1:"১ দিন পেরিয়ে গেছে",due_today:"আজই শেষ করতে হবে",due_tomorrow:"আগামীকাল শেষ করতে হবে",due_in:"{n} দিনে",
  min_short:"মিনিট",tasks_showing:"{n}টি কাজ দেখানো হচ্ছে",add_subject:"+ বিষয়",
  subject_added:"বিষয় যোগ হয়েছে।",subject_deleted:"বিষয় মুছে গেছে। এর কাজগুলো প্রথম বিষয়ে সরিয়ে দেওয়া হয়েছে।",
  subject_last:"অন্তত একটি বিষয় রাখতেই হবে।",task_saved:"কাজ সংরক্ষিত হয়েছে।",task_done_msg:"কাজ শেষ। দারুণ!",
  task_deleted:"কাজ মুছে গেছে।",confirm_delete_task:"এই কাজটি মুছে ফেলবে?",confirm_delete_subject:"এই বিষয়টি মুছে ফেলবে?",
  confirm_delete_exam:"এই পরীক্ষাটি মুছে ফেলবে?",confirm_delete_block:"এই পড়ার ব্লকটি মুছে ফেলবে?",
  confirm_delete_group:"এই দল ও এর রিসোর্সগুলো মুছে ফেলবে?",confirm_reset:"সবকিছু নতুন ডেমো তথ্য দিয়ে বদলে ফেলবে?",
  exam_saved:"পরীক্ষা যোগ হয়েছে। কাউন্টডাউন শুরু!",exam_deleted:"পরীক্ষা মুছে গেছে।",
  phase_focus:"মনোযোগ",phase_break:"বিরতি",round:"রাউন্ড {n}",focus_done:"মনোযোগের সেশন শেষ — লগে যোগ হয়েছে!",
  break_done:"বিরতি শেষ। আবার শুরু করো!",timer_reset_msg:"টাইমার নতুন করে সাজানো হয়েছে।",
  today_total:"আজ: {n} মিনিট",week_total:"এই সপ্তাহে {n} মিনিট",
  block_saved:"পড়ার ব্লক যোগ হয়েছে।",block_deleted:"ব্লক মুছে গেছে।",block_bad_time:"শেষের সময় শুরুর সময়ের পরে হতে হবে।",
  no_blocks:"কোনো ব্লক নেই",today_badge:"আজ",
  joined:"যোগ দিয়েছো",join:"দলে যোগ দাও",leave:"ছেড়ে দাও",full:"দল পূর্ণ",members:"{b}টি আসনের মধ্যে {a}টি পূর্ণ",
  resources:"ভাগ করা রিসোর্স",no_resources:"এখনো কোনো রিসোর্স ভাগ করা হয়নি।",res_title_ph:"রিসোর্সের শিরোনাম",
  res_url_ph:"লিংক বসাও (https://…)",add_resource:"যোগ করো",resource_added:"রিসোর্স দলের সঙ্গে ভাগ করা হয়েছে।",
  resource_deleted:"রিসোর্স সরিয়ে দেওয়া হয়েছে।",join_first:"রিসোর্স ভাগ করতে দলে যোগ দাও।",
  group_created:"দল তৈরি হয়েছে — তুমিই প্রথম সদস্য।",group_deleted:"দল মুছে গেছে।",
  group_joined:"দলে স্বাগতম!",group_left:"তুমি দল ছেড়ে দিয়েছো।",
  badge_earned:"{b}টির মধ্যে {a}টি অর্জিত",badge_first:"প্রথম ধাপ",badge_first_d:"১টি মনোযোগের সেশন শেষ করো",
  badge_streak3:"গতি পেয়েছো",badge_streak3_d:"৩ দিনের ধারাবাহিকতা",badge_streak7:"পুরো এক সপ্তাহ",badge_streak7_d:"৭ দিনের ধারাবাহিকতা",
  badge_focus100:"শতক",badge_focus100_d:"মোট ১০০ মনোযোগের মিনিট",badge_focus500:"গভীর মনোযোগী",badge_focus500_d:"মোট ৫০০ মনোযোগের মিনিট",
  badge_tasks10:"কাজ শেষকারী",badge_tasks10_d:"১০টি কাজ শেষ করো",badge_group:"সম্প্রদায়",badge_group_d:"একটি পড়ার দলে যোগ দাও",
  badge_share:"ভালো প্রতিবেশী",badge_share_d:"একটি রিসোর্সের লিংক ভাগ করো",
  exported:"ব্যাকআপ নামানো হয়েছে।",imported:"ব্যাকআপ আনা হয়েছে।",import_bad:"এই ফাইলটি বৈধ StudyCircle ব্যাকআপ নয়।",
  reset_done:"নতুন ডেমো তথ্য লোড হয়েছে।",edit:"বদলাও",del:"মুছে ফেলো",general:"সাধারণ",
  subject_progress:"{b}টি কাজের মধ্যে {a}টি",no_subject_tasks:"এখনো কোনো কাজ নেই",
  streak_title:"তোমার বর্তমান পড়ার ধারাবাহিকতা",url_bad:"অনুগ্রহ করে http:// বা https:// দিয়ে শুরু হওয়া সঠিক লিংক বসাও"
}};

const SUBJECT_COLOURS = ["#0e5a4d","#c2502e","#2e5fa3","#8a5aa0","#b8860b","#2a7f8f","#a03a5c","#5a7d2a"];
const STORE_KEY = "studycircle-v1";
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function dayKey(d){ const x=new Date(d); return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0"); }
function addDays(n){ const d=new Date(); d.setDate(d.getDate()+n); return dayKey(d); }
function daysUntil(key){ const a=new Date(dayKey(new Date())+"T00:00:00"), b=new Date(key+"T00:00:00"); return Math.round((b-a)/86400000); }

/* ---------- seed data (relative dates, bilingual titles) ---------- */
function seed(){
  const S = (en,bn,c)=>({id:uid()+en, name:{en,bn}, colour:c});
  const subjects=[S("Mathematics","গণিত",SUBJECT_COLOURS[2]),S("Physics","পদার্থবিজ্ঞান",SUBJECT_COLOURS[1]),
    S("English","ইংরেজি",SUBJECT_COLOURS[0]),S("Biology","জীববিজ্ঞান",SUBJECT_COLOURS[7]),S("Chemistry","রসায়ন",SUBJECT_COLOURS[3])];
  const [math,phys,eng,bio,chem]=subjects;
  const T=(en,bn,sub,due,prio,est,done,note)=>({id:uid()+en.slice(0,4),title:{en,bn},subjectId:sub.id,due,priority:prio,estimate:est,done:!!done,
    doneAt:done?addDays(-1):null,note:note||{en:"",bn:""}});
  const tasks=[
    T("Integration exercises, chapter 9","সমাকলন অনুশীলনী, নবম অধ্যায়",math,addDays(0),"high",60,false,{en:"Problems 1–20, check answers with the group",bn:"১–২০ নম্বর অঙ্ক, দলের সঙ্গে উত্তর মিলিয়ে নাও"}),
    T("Revise thermodynamics formulas","তাপগতিবিদ্যার সূত্রগুলো রিভিশন দাও",phys,addDays(0),"high",45,false),
    T("Vocabulary list: 40 new words","শব্দভাণ্ডার: ৪০টি নতুন শব্দ",eng,addDays(0),"medium",30,true),
    T("Draw and label the human heart","মানব হৃদপিণ্ড এঁকে চিহ্নিত করো",bio,addDays(2),"medium",40,false),
    T("Organic chemistry naming practice","জৈব রসায়নের নামকরণ অনুশীলন",chem,addDays(-1),"high",50,false),
    T("Mock test: full maths paper","মক টেস্ট: পুরো গণিত প্রশ্নপত্র",math,addDays(4),"high",120,false),
    T("Read comprehension passages 3–4","পঠন অনুধাবন ৩–৪ নম্বর অনুচ্ছেদ পড়ো",eng,addDays(3),"low",35,false),
    T("Newton's laws problem set","নিউটনের সূত্রের অঙ্কের সেট",phys,addDays(-2),"medium",45,true),
    T("Cell structure notes","কোষের গঠনের নোট",bio,addDays(-1),"low",30,true),
    T("Trigonometry identities drill","ত্রিকোণমিতির অভেদ অনুশীলন",math,addDays(-3),"medium",40,true),
  ];
  tasks[2].doneAt=addDays(0);
  const sessions=[];
  const minsByDay=[50,25,75,0,50,100,25,50,75,50,25,75,50,25]; // oldest -> yesterday
  minsByDay.forEach((m,i)=>{ if(!m) return; const d=addDays(i-14);
    sessions.push({id:uid()+i,subjectId:subjects[i%subjects.length].id,minutes:m,date:d,at:d+"T17:00:00"}); });
  sessions.push({id:uid()+"today",subjectId:math.id,minutes:25,date:addDays(0),at:new Date().toISOString()});
  const B=(day,sub,start,end,en,bn)=>({id:uid()+day+start,day,subjectId:sub.id,start,end,title:{en,bn}});
  const todayDow=new Date().getDay();
  const blocks=[
    B(todayDow,math,"17:00","18:00","Problem set + revision","অঙ্ক অনুশীলন + রিভিশন"),
    B(todayDow,eng,"20:00","20:40","Vocabulary and reading","শব্দভাণ্ডার ও পঠন"),
    B((todayDow+1)%7,phys,"17:00","18:00","Formula revision","সূত্র রিভিশন"),
    B((todayDow+2)%7,bio,"18:00","19:00","Diagrams and notes","চিত্র ও নোট"),
    B((todayDow+3)%7,chem,"17:00","18:00","Reaction practice","বিক্রিয়া অনুশীলন"),
    B((todayDow+5)%7,math,"10:00","12:00","Weekly mock test","সাপ্তাহিক মক টেস্ট"),
    B((todayDow+6)%7,eng,"19:00","19:45","Speaking practice with group","দলের সঙ্গে বলার অনুশীলন"),
  ];
  const G=(en,bn,sub,meetsEn,meetsBn,level,cap,members,joined,aboutEn,aboutBn,resources)=>({
    id:uid()+en.slice(0,4),name:{en,bn},subjectId:sub.id,meets:{en:meetsEn,bn:meetsBn},level,capacity:cap,members,joined,own:false,
    about:{en:aboutEn,bn:aboutBn},resources:resources||[]});
  const groups=[
    G("Evening Physics Circle","সন্ধ্যার পদার্থবিজ্ঞান চক্র",phys,"Sat & Tue, 7 PM, central library","শনি ও মঙ্গল, সন্ধ্যা ৭টা, কেন্দ্রীয় লাইব্রেরি","college",12,9,true,
      "We solve past-paper problems together and explain the tricky ones to each other.","আমরা একসঙ্গে বিগত বছরের প্রশ্ন সমাধান করি আর কঠিনগুলো একে অপরকে বুঝিয়ে দিই।",
      [{id:uid()+"r1",title:{en:"Thermodynamics formula sheet",bn:"তাপগতিবিদ্যার সূত্রের তালিকা"},url:"https://www.khanacademy.org/science/physics/thermodynamics"},
       {id:uid()+"r2",title:{en:"Past papers archive",bn:"বিগত বছরের প্রশ্নের সংগ্রহ"},url:"https://www.physicsandmathstutor.com"}]),
    G("Maths Problem Solvers","গণিত সমস্যা সমাধানকারী",math,"Sun, Wed, Thu, 5 PM, online","রবি, বুধ, বৃহস্পতি, বিকেল ৫টা, অনলাইন","admission",20,17,false,
      "Daily problem sets for admission-test maths, with a shared solution notebook.","ভর্তি পরীক্ষার গণিতের জন্য প্রতিদিনের অঙ্কের সেট, সঙ্গে ভাগ করা সমাধানের খাতা।",
      [{id:uid()+"r3",title:{en:"Integration practice set",bn:"সমাকলন অনুশীলন সেট"},url:"https://www.khanacademy.org/math/integral-calculus"}]),
    G("English Speaking Adda","ইংরেজি বলার আড্ডা",eng,"Fri, 4 PM, campus garden","শুক্র, বিকেল ৪টা, ক্যাম্পাস বাগান","university",15,6,true,
      "Friendly conversation practice — no judgement, just speaking. Beginners welcome.","বন্ধুত্বপূর্ণ কথোপকথনের অনুশীলন — কোনো বিচার নয়, শুধু বলা। নতুনরাও স্বাগত।",
      [{id:uid()+"r4",title:{en:"Everyday phrases list",bn:"দৈনন্দিন বাক্যাংশের তালিকা"},url:"https://www.bbc.co.uk/learningenglish"}]),
    G("Biology Diagram Club","জীববিজ্ঞান চিত্র ক্লাব",bio,"Mon & Thu, 6 PM, science building","সোম ও বৃহস্পতি, সন্ধ্যা ৬টা, বিজ্ঞান ভবন","school",10,10,false,
      "We redraw every textbook diagram from memory, then check each other's labels.","আমরা পাঠ্যবইয়ের প্রতিটি চিত্র মনে করে আঁকি, তারপর একে অপরের চিহ্ন যাচাই করি।",[]),
    G("Chemistry Lab Partners","রসায়ন ল্যাব সঙ্গী",chem,"Wed, 3 PM, chemistry lab","বুধ, দুপুর ৩টা, রসায়ন ল্যাব","college",8,3,false,
      "Prepare for practical exams together: titrations, salts and viva questions.","ব্যবহারিক পরীক্ষার প্রস্তুতি একসঙ্গে: টাইট্রেশন, লবণ আর মৌখিক প্রশ্ন।",[]),
  ];
  const exams=[
    {id:uid()+"e1",title:{en:"Physics final",bn:"পদার্থবিজ্ঞান ফাইনাল"},subjectId:phys.id,date:addDays(12)},
    {id:uid()+"e2",title:{en:"Mathematics model test",bn:"গণিত মডেল টেস্ট"},subjectId:math.id,date:addDays(5)},
    {id:uid()+"e3",title:{en:"English language test",bn:"ইংরেজি ভাষা পরীক্ষা"},subjectId:eng.id,date:addDays(21)},
  ];
  return {lang:"en",subjects,tasks,sessions,blocks,groups,exams,sharedCount:0};
}

let state;
try{ state = JSON.parse(localStorage.getItem(STORE_KEY)) || seed(); }
catch(e){ state = seed(); }
if(!state.subjects || !state.tasks) state = seed();
function save(){ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
save();

const lang = () => state.lang === "bn" ? "bn" : "en";
function t(key, vars){ let s = (I18N[lang()] && I18N[lang()][key]) || I18N.en[key] || key;
  if(vars) for(const k in vars) s = s.replace("{"+k+"}", num(vars[k])); return s; }
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
function num(n){ const s = String(n); return lang()==="bn" ? s.replace(/[0-9]/g, d=>BN_DIGITS[+d]) : s; }
function localText(v){ if(v && typeof v==="object") return v[lang()] || v.en || ""; return v || ""; }
function subjectById(id){ return state.subjects.find(s=>s.id===id) || state.subjects[0]; }
function fmtDate(key){ const d=new Date(key+"T00:00:00");
  return d.toLocaleDateString(lang()==="bn"?"bn-BD":"en-GB",{day:"numeric",month:"short",year:"numeric"}); }
function fmtTime(hm){ const [h,m]=hm.split(":").map(Number);
  if(lang()==="bn"){ const ap=h<12?"সকাল":h<17?"দুপুর":h<20?"সন্ধ্যা":"রাত"; const hh=h%12||12; return ap+" "+num(hh)+":"+num(String(m).padStart(2,"0")); }
  const ap=h<12?"AM":"PM"; return (h%12||12)+":"+String(m).padStart(2,"0")+" "+ap; }
const DAY_NAMES={en:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
  bn:["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"]};
const DAY_SHORT={en:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],bn:["রবি","সোম","মঙ্গল","বুধ","বৃহঃ","শুক্র","শনি"]};

let toastTimer;
function toast(msg){ const el=$("#toast"); el.textContent=msg; el.hidden=false;
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.hidden=true,3200); }

/* ---------- derived stats ---------- */
function focusOn(dateKey){ return state.sessions.filter(s=>s.date===dateKey).reduce((a,s)=>a+s.minutes,0); }
function activeDays(){ const set=new Set(state.sessions.map(s=>s.date));
  state.tasks.forEach(x=>{ if(x.doneAt) set.add(x.doneAt); }); return set; }
function streak(){ const set=activeDays(); let n=0, d=new Date();
  if(!set.has(dayKey(d))) d.setDate(d.getDate()-1);
  while(set.has(dayKey(d))){ n++; d.setDate(d.getDate()-1); } return n; }
function bestStreak(){ const days=[...activeDays()].sort(); let best=0,run=0,prev=null;
  for(const k of days){ if(prev && daysUntilDiff(prev,k)===1) run++; else run=1; best=Math.max(best,run); prev=k; }
  return Math.max(best, streak()); }
function daysUntilDiff(a,b){ return Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/86400000); }

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = lang();
  document.title = lang()==="bn" ? "StudyCircle — একসঙ্গে পড়ো, পথে থাকো" : "StudyCircle — Study together, stay on track";
  $$("[data-i18n]").forEach(el=>{ el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach(el=>{ el.placeholder = t(el.dataset.i18nPh); });
  $("#lang-en").classList.toggle("active", lang()==="en");
  $("#lang-bn").classList.toggle("active", lang()==="bn");
  renderAll();
}
$("#lang-en").addEventListener("click",()=>{ state.lang="en"; save(); applyLang(); });
$("#lang-bn").addEventListener("click",()=>{ state.lang="bn"; save(); applyLang(); });

/* ---------- navigation ---------- */
function goto(tab){
  $$(".tab").forEach(b=>b.classList.toggle("active", b.dataset.tab===tab));
  $$(".view").forEach(v=>v.classList.toggle("active", v.id==="view-"+tab));
  window.scrollTo({top:0,behavior:"smooth"});
}
$$(".tab").forEach(b=>b.addEventListener("click",()=>goto(b.dataset.tab)));
document.addEventListener("click",e=>{ const g=e.target.closest("[data-goto]"); if(g) goto(g.dataset.goto); });
$("#streak-pill").addEventListener("click",()=>goto("progress"));

/* ---------- shared bits ---------- */
function subjectOptions(sel, selected){
  sel.innerHTML = state.subjects.map(s=>`<option value="${s.id}"${s.id===selected?" selected":""}>${esc(localText(s.name))}</option>`).join("");
}
function dueTag(task){
  const d = daysUntil(task.due);
  if(task.done) return `<span class="tag">${esc(fmtDate(task.due))}</span>`;
  if(d<0) return `<span class="tag due-overdue">${d===-1?t("overdue_1"):t("overdue_by",{n:-d})}</span>`;
  if(d===0) return `<span class="tag due-today">${t("due_today")}</span>`;
  if(d===1) return `<span class="tag">${t("due_tomorrow")}</span>`;
  return `<span class="tag">${t("due_in",{n:d})} · ${esc(fmtDate(task.due))}</span>`;
}
function taskHTML(task, withActions){
  const sub = subjectById(task.subjectId);
  return `<li class="task${task.done?" done":""}" data-id="${task.id}">
    <button class="task-check" type="button" data-act="toggle" aria-label="✓">${task.done?"✓":""}</button>
    <div class="task-main">
      <div class="task-title">${esc(localText(task.title))}</div>
      ${localText(task.note)?`<div class="task-note">${esc(localText(task.note))}</div>`:""}
      <div class="task-meta">
        <span class="tag"><span class="dot" style="background:${sub.colour}"></span>${esc(localText(sub.name))}</span>
        ${dueTag(task)}
        <span class="tag prio-${task.priority}">${t("prio_"+task.priority)}</span>
        <span class="tag">${num(task.estimate)} ${t("min_short")}</span>
      </div>
    </div>
    ${withActions?`<div class="task-actions">
      <button class="icon-btn" type="button" data-act="edit" title="${t("edit")}" aria-label="${t("edit")}">✎</button>
      <button class="icon-btn" type="button" data-act="delete" title="${t("del")}" aria-label="${t("del")}">✕</button>
    </div>`:""}
  </li>`;
}
function chartHTML(days){
  const data=[]; let max=30;
  for(let i=days-1;i>=0;i--){ const k=addDays(-i); const m=focusOn(k); max=Math.max(max,m);
    data.push({k,m,dow:new Date(k+"T00:00:00").getDay(),today:i===0}); }
  return data.map(d=>`<div class="bar-col">
      <span class="bar-val">${d.m?num(d.m):""}</span>
      <div class="bar${d.today?" today":""}${d.m?"":" zero"}" style="height:${Math.max(3,Math.round(d.m/max*72))}%"></div>
      <span class="bar-day">${DAY_SHORT[lang()][d.dow]}</span>
    </div>`).join("");
}

/* ---------- dashboard ---------- */
function renderDashboard(){
  const now=new Date(), h=now.getHours();
  $("#hero-date").textContent = now.toLocaleDateString(lang()==="bn"?"bn-BD":"en-GB",
    {weekday:"long",day:"numeric",month:"long",year:"numeric"});
  $("#hero-greeting").textContent = t(h<5?"greet_night":h<12?"greet_morning":h<17?"greet_afternoon":h<22?"greet_evening":"greet_night");
  const dueOpen = state.tasks.filter(x=>!x.done && daysUntil(x.due)<=0);
  $("#hero-sub").textContent = dueOpen.length ? t("hero_sub_some",{n:dueOpen.length}) : t("hero_sub_none");
  const todayTasks = state.tasks.filter(x=>daysUntil(x.due)===0 || (x.done && x.doneAt===addDays(0)));
  const doneToday = todayTasks.filter(x=>x.done).length;
  const pct = todayTasks.length ? Math.round(doneToday/todayTasks.length*100) : 0;
  $("#hero-ring-pct").textContent = num(pct)+"%";
  const C=2*Math.PI*68, ring=$("#hero-ring-fill");
  ring.style.strokeDasharray=C; ring.style.strokeDashoffset=C*(1-pct/100);
  $("#streak-pill").innerHTML = "🔥 "+num(streak())+' <span class="streak-label">'+t("stat_streak")+"</span>";
  $("#streak-pill").title = t("streak_title");

  const stats=[
    [num(streak()), t("stat_streak")],
    [num(focusOn(addDays(0))), t("stat_focus_today")],
    [num(state.tasks.filter(x=>!x.done).length), t("stat_open")],
    [num(state.groups.filter(g=>g.joined).length), t("stat_groups")],
  ];
  $("#stat-row").innerHTML = stats.map(s=>`<div class="stat"><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join("");

  const soon=[...state.tasks].filter(x=>!x.done)
    .sort((a,b)=>a.due.localeCompare(b.due)).slice(0,5);
  $("#dash-tasks").innerHTML = soon.map(x=>taskHTML(x,false)).join("");
  $("#dash-tasks-empty").hidden = soon.length>0;

  const exams=[...state.exams].sort((a,b)=>a.date.localeCompare(b.date));
  $("#exam-list").innerHTML = exams.map(ex=>{
    const d=daysUntil(ex.date), sub=subjectById(ex.subjectId);
    const big = d<0?"✓":num(d), small = d<0?t("exam_passed"):d===0?t("today_word"):d===1?t("day_left"):t("days_left");
    return `<li class="exam${d>=0&&d<=7?" soon":""}" data-id="${ex.id}">
      <div class="exam-days"><strong>${big}</strong><small>${small}</small></div>
      <div class="exam-main"><strong>${esc(localText(ex.title))}</strong>
      <span>${esc(localText(sub.name))} · ${esc(fmtDate(ex.date))}</span></div>
      <button class="icon-btn" type="button" data-exam-del="${ex.id}" title="${t("del")}" aria-label="${t("del")}">✕</button>
    </li>`; }).join("");
  $("#exam-empty").hidden = exams.length>0;
  subjectOptions($("#exam-subject"));

  $("#dash-chart").innerHTML = chartHTML(7);
  const weekMin=[0,1,2,3,4,5,6].reduce((a,i)=>a+focusOn(addDays(-i)),0);
  $("#week-focus-total").textContent = t("week_total",{n:weekMin});

  const todaysBlocks=state.blocks.filter(b=>b.day===now.getDay()).sort((a,b)=>a.start.localeCompare(b.start));
  $("#dash-routine").innerHTML = todaysBlocks.map(b=>{
    const sub=subjectById(b.subjectId);
    return `<li><time>${fmtTime(b.start)}</time><span class="tag"><span class="dot" style="background:${sub.colour}"></span>${esc(localText(sub.name))}</span><span>${esc(localText(b.title))}</span></li>`;
  }).join("");
  $("#dash-routine-empty").hidden = todaysBlocks.length>0;
}
$("#add-exam-btn").addEventListener("click",()=>{ const f=$("#exam-form"); f.hidden=!f.hidden;
  if(!f.hidden){ f.date.value=addDays(14); f.title.focus(); } });
$("#exam-cancel").addEventListener("click",()=>{ $("#exam-form").hidden=true; });
$("#exam-form").addEventListener("submit",e=>{ e.preventDefault(); const f=e.target;
  state.exams.push({id:uid(),title:f.title.value.trim(),subjectId:f.subject.value,date:f.date.value});
  save(); f.reset(); f.hidden=true; renderAll(); toast(t("exam_saved")); });
$("#exam-list").addEventListener("click",e=>{ const b=e.target.closest("[data-exam-del]"); if(!b) return;
  if(!confirm(t("confirm_delete_exam"))) return;
  state.exams=state.exams.filter(x=>x.id!==b.dataset.examDel); save(); renderAll(); toast(t("exam_deleted")); });

/* ---------- planner ---------- */
let taskFilter="open", subjectColour=SUBJECT_COLOURS[0];
function renderPlanner(){
  $("#subject-bar").innerHTML = state.subjects.map(s=>{
    const open=state.tasks.filter(x=>x.subjectId===s.id&&!x.done).length;
    return `<span class="subject-chip"><span class="dot" style="background:${s.colour}"></span>${esc(localText(s.name))}
      <span class="count">${num(open)}</span>
      <button class="del" type="button" data-subject-del="${s.id}" title="${t("del")}" aria-label="${t("del")}">✕</button></span>`;
  }).join("") + `<button class="chip" type="button" id="add-subject-btn">${t("add_subject")}</button>`;
  $("#add-subject-btn").addEventListener("click",()=>{ const f=$("#subject-form"); f.hidden=!f.hidden;
    if(!f.hidden) f.name.focus(); });
  $("#subject-swatches").innerHTML = SUBJECT_COLOURS.map(c=>
    `<button type="button" class="swatch${c===subjectColour?" selected":""}" data-colour="${c}" style="background:${c}" aria-label="${c}"></button>`).join("");
  subjectOptions($("#task-subject"), $("#task-subject").value);

  const q=$("#task-search").value.trim().toLowerCase(), sort=$("#task-sort").value;
  let list=state.tasks.filter(x=>{
    if(taskFilter==="open"&&x.done) return false;
    if(taskFilter==="done"&&!x.done) return false;
    if(taskFilter==="today"&&daysUntil(x.due)!==0) return false;
    if(taskFilter==="overdue"&&(x.done||daysUntil(x.due)>=0)) return false;
    if(q && !localText(x.title).toLowerCase().includes(q) && !localText(subjectById(x.subjectId).name).toLowerCase().includes(q)) return false;
    return true;
  });
  const prio={high:0,medium:1,low:2};
  list.sort((a,b)=> sort==="priority" ? prio[a.priority]-prio[b.priority]||a.due.localeCompare(b.due)
    : sort==="subject" ? localText(subjectById(a.subjectId).name).localeCompare(localText(subjectById(b.subjectId).name))||a.due.localeCompare(b.due)
    : a.due.localeCompare(b.due)||prio[a.priority]-prio[b.priority]);
  $("#task-list").innerHTML=list.map(x=>taskHTML(x,true)).join("");
  $("#task-empty").hidden=list.length>0;
  $("#task-meta").textContent=t("tasks_showing",{n:list.length});
}
$("#subject-bar").addEventListener("click",e=>{ const b=e.target.closest("[data-subject-del]"); if(!b) return;
  if(state.subjects.length<=1){ toast(t("subject_last")); return; }
  if(!confirm(t("confirm_delete_subject"))) return;
  const id=b.dataset.subjectDel;
  state.subjects=state.subjects.filter(s=>s.id!==id);
  const fallback=state.subjects[0].id;
  [state.tasks,state.sessions,state.blocks,state.groups,state.exams].forEach(arr=>
    arr.forEach(x=>{ if(x.subjectId===id) x.subjectId=fallback; }));
  save(); renderAll(); toast(t("subject_deleted")); });
$("#subject-swatches").addEventListener("click",e=>{ const b=e.target.closest("[data-colour]"); if(!b) return;
  subjectColour=b.dataset.colour; renderPlanner(); });
$("#subject-form").addEventListener("submit",e=>{ e.preventDefault(); const f=e.target;
  state.subjects.push({id:uid(),name:f.name.value.trim(),colour:subjectColour});
  save(); f.reset(); f.hidden=true; renderAll(); toast(t("subject_added")); });
$("#add-task-btn").addEventListener("click",()=>{ const f=$("#task-form"); f.reset(); f.id.value="";
  f.due.value=addDays(0); $("#task-form-title").textContent=t("new_task"); f.hidden=false; f.title.focus(); });
$("#task-form").addEventListener("submit",e=>{ e.preventDefault(); const f=e.target;
  const data={title:f.title.value.trim(),subjectId:f.subject.value,due:f.due.value,
    priority:f.priority.value,estimate:Math.max(5,+f.estimate.value||45),note:f.note.value.trim()};
  if(f.id.value){ Object.assign(state.tasks.find(x=>x.id===f.id.value), data); }
  else state.tasks.push({id:uid(),done:false,doneAt:null,...data});
  save(); f.hidden=true; renderAll(); toast(t("task_saved")); });
$("#task-search").addEventListener("input",renderPlanner);
$("#task-sort").addEventListener("change",renderPlanner);
$("#task-filters").addEventListener("click",e=>{ const b=e.target.closest("[data-filter]"); if(!b) return;
  taskFilter=b.dataset.filter; $$("#task-filters .chip").forEach(c=>c.classList.toggle("active",c===b)); renderPlanner(); });
function taskAction(e){
  const btn=e.target.closest("[data-act]"); if(!btn) return;
  const id=btn.closest(".task").dataset.id, task=state.tasks.find(x=>x.id===id); if(!task) return;
  if(btn.dataset.act==="toggle"){ task.done=!task.done; task.doneAt=task.done?addDays(0):null;
    save(); renderAll(); if(task.done) toast(t("task_done_msg")); }
  if(btn.dataset.act==="delete"){ if(!confirm(t("confirm_delete_task"))) return;
    state.tasks=state.tasks.filter(x=>x.id!==id); save(); renderAll(); toast(t("task_deleted")); }
  if(btn.dataset.act==="edit"){ const f=$("#task-form"); f.hidden=false;
    f.id.value=task.id; f.title.value=localText(task.title); subjectOptions(f.subject,task.subjectId);
    f.due.value=task.due; f.priority.value=task.priority; f.estimate.value=task.estimate;
    f.note.value=localText(task.note); $("#task-form-title").textContent=t("edit_task");
    f.scrollIntoView({behavior:"smooth",block:"center"}); f.title.focus(); }
}
$("#task-list").addEventListener("click",taskAction);
$("#dash-tasks").addEventListener("click",taskAction);
document.addEventListener("click",e=>{ const c=e.target.closest("[data-close]");
  if(c) document.getElementById(c.dataset.close).hidden=true; });

/* ---------- focus timer ---------- */
const timer={focusMin:25,breakMin:5,phase:"focus",left:25*60,total:25*60,running:false,round:1,interval:null,endsAt:null};
function timerPaint(){
  const m=Math.floor(timer.left/60), s=timer.left%60;
  $("#timer-clock").textContent = num(String(m).padStart(2,"0"))+":"+num(String(s).padStart(2,"0"));
  $("#timer-phase").textContent = t(timer.phase==="focus"?"phase_focus":"phase_break");
  $("#timer-round").textContent = t("round",{n:timer.round});
  $("#timer-toggle").textContent = timer.running?t("pause"):(timer.left<timer.total?t("resume"):t("start"));
  const C=2*Math.PI*96, ring=$("#timer-ring-fill");
  ring.style.strokeDasharray=C; ring.style.strokeDashoffset=C*(1-timer.left/timer.total);
  document.body.classList.toggle("breaking", timer.phase==="break");
  if(timer.running) document.title = $("#timer-clock").textContent+" · StudyCircle";
}
function beep(){ try{ const ctx=new (window.AudioContext||window.webkitAudioContext)();
  [0,0.25,0.5].forEach(off=>{ const o=ctx.createOscillator(), g=ctx.createGain();
    o.frequency.value=880; o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.15,ctx.currentTime+off);
    g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+off+0.22);
    o.start(ctx.currentTime+off); o.stop(ctx.currentTime+off+0.24); }); }catch(e){} }
function timerSetPhase(phase){
  timer.phase=phase;
  timer.total=timer.left=(phase==="focus"?timer.focusMin:timer.breakMin)*60;
  timer.endsAt = timer.running ? Date.now()+timer.left*1000 : null;
  timerPaint();
}
function timerComplete(skipped){
  beep();
  if(timer.phase==="focus"){
    if(!skipped){
      state.sessions.push({id:uid(),subjectId:$("#timer-subject").value,minutes:timer.focusMin,
        date:addDays(0),at:new Date().toISOString()});
      save(); toast(t("focus_done"));
    }
    timerSetPhase("break");
  }else{
    if(!skipped) toast(t("break_done"));
    timer.round++; timerSetPhase("focus");
  }
  renderAll();
}
function timerTick(){
  timer.left=Math.max(0,Math.round((timer.endsAt-Date.now())/1000));
  timerPaint();
  if(timer.left<=0) timerComplete(false);
}
$("#timer-toggle").addEventListener("click",()=>{
  timer.running=!timer.running;
  if(timer.running){ timer.endsAt=Date.now()+timer.left*1000;
    timer.interval=setInterval(timerTick,250); }
  else{ clearInterval(timer.interval); document.title="StudyCircle"; applyTitleOnly(); }
  timerPaint();
});
function applyTitleOnly(){ document.title = lang()==="bn" ? "StudyCircle — একসঙ্গে পড়ো, পথে থাকো" : "StudyCircle — Study together, stay on track"; }
$("#timer-skip").addEventListener("click",()=>timerComplete(true));
$("#timer-reset").addEventListener("click",()=>{
  timer.running=false; clearInterval(timer.interval); timer.round=1;
  timerSetPhase("focus"); applyTitleOnly(); toast(t("timer_reset_msg")); });
$("#preset-row").addEventListener("click",e=>{ const b=e.target.closest("[data-preset]"); if(!b) return;
  $$("#preset-row .chip").forEach(c=>c.classList.toggle("active",c===b));
  if(b.dataset.preset==="custom"){ $("#custom-row").hidden=false; applyCustom(); }
  else{ $("#custom-row").hidden=true;
    [timer.focusMin,timer.breakMin]=b.dataset.preset.split(",").map(Number);
    if(!timer.running) timerSetPhase("focus"); } });
function applyCustom(){
  timer.focusMin=Math.min(180,Math.max(1,+$("#custom-focus").value||25));
  timer.breakMin=Math.min(60,Math.max(1,+$("#custom-break").value||5));
  if(!timer.running) timerSetPhase("focus");
}
$("#custom-focus").addEventListener("change",applyCustom);
$("#custom-break").addEventListener("change",applyCustom);
function renderFocus(){
  subjectOptions($("#timer-subject"), $("#timer-subject").value);
  const list=[...state.sessions].sort((a,b)=>String(b.at).localeCompare(String(a.at))).slice(0,12);
  $("#session-list").innerHTML=list.map(s=>{
    const sub=subjectById(s.subjectId);
    return `<li class="session"><div class="session-min">${num(s.minutes)}<small>${t("min_short")}</small></div>
      <div class="session-main"><strong>${esc(localText(sub.name))}</strong>
      <span>${esc(fmtDate(s.date))}</span></div></li>`; }).join("");
  $("#session-empty").hidden=list.length>0;
  $("#today-focus-total").textContent=t("today_total",{n:focusOn(addDays(0))});
  timerPaint();
}

/* ---------- routine ---------- */
function renderRoutine(){
  $("#block-day").innerHTML=DAY_NAMES[lang()].map((d,i)=>`<option value="${i}">${d}</option>`).join("");
  $("#block-day").value=new Date().getDay();
  subjectOptions($("#block-subject"), $("#block-subject").value);
  const order=[6,0,1,2,3,4,5]; // Saturday first — the Bangladeshi school week
  const today=new Date().getDay();
  $("#week-grid").innerHTML=order.map(day=>{
    const blocks=state.blocks.filter(b=>b.day===day).sort((a,b)=>a.start.localeCompare(b.start));
    return `<div class="day-col${day===today?" today":""}">
      <h3>${DAY_NAMES[lang()][day]}${day===today?`<span class="today-badge">${t("today_badge")}</span>`:""}</h3>
      ${blocks.length?blocks.map(b=>{ const sub=subjectById(b.subjectId);
        return `<div class="block" style="border-left:8px solid ${sub.colour}">
          <button class="del" type="button" data-block-del="${b.id}" title="${t("del")}" aria-label="${t("del")}">✕</button>
          <strong>${esc(localText(sub.name))}</strong>
          <time>${fmtTime(b.start)} – ${fmtTime(b.end)}</time>
          ${localText(b.title)?`<div>${esc(localText(b.title))}</div>`:""}
        </div>`; }).join(""):`<p class="day-empty">${t("no_blocks")}</p>`}
    </div>`; }).join("");
}
$("#add-block-btn").addEventListener("click",()=>{ const f=$("#block-form"); f.hidden=!f.hidden; });
$("#block-form").addEventListener("submit",e=>{ e.preventDefault(); const f=e.target;
  if(f.end.value<=f.start.value){ toast(t("block_bad_time")); return; }
  state.blocks.push({id:uid(),day:+f.day.value,subjectId:f.subject.value,
    start:f.start.value,end:f.end.value,title:f.title.value.trim()});
  save(); f.hidden=true; renderAll(); toast(t("block_saved")); });
$("#week-grid").addEventListener("click",e=>{ const b=e.target.closest("[data-block-del]"); if(!b) return;
  if(!confirm(t("confirm_delete_block"))) return;
  state.blocks=state.blocks.filter(x=>x.id!==b.dataset.blockDel); save(); renderAll(); toast(t("block_deleted")); });

/* ---------- groups ---------- */
let groupFilter="all";
function renderGroups(){
  subjectOptions($("#group-subject"), $("#group-subject").value);
  const q=$("#group-search").value.trim().toLowerCase();
  const list=state.groups.filter(g=>{
    if(groupFilter==="mine"&&!g.joined) return false;
    if(groupFilter==="open"&&g.members>=g.capacity) return false;
    if(q && !(localText(g.name)+" "+localText(subjectById(g.subjectId).name)+" "+localText(g.about)).toLowerCase().includes(q)) return false;
    return true;
  });
  $("#group-grid").innerHTML=list.map(g=>{
    const sub=subjectById(g.subjectId), full=g.members>=g.capacity;
    return `<article class="group" data-id="${g.id}">
      <div class="group-top"><h3>${esc(localText(g.name))}</h3>${g.joined?`<span class="joined-stamp">${t("joined")}</span>`:""}</div>
      <div class="group-meta">
        <span class="tag"><span class="dot" style="background:${sub.colour}"></span>${esc(localText(sub.name))}</span>
        <span class="tag">${t("level_"+(g.level==="university"?"uni":g.level))}</span>
        <span class="tag">🕐 ${esc(localText(g.meets))}</span>
      </div>
      ${localText(g.about)?`<p class="group-about">${esc(localText(g.about))}</p>`:""}
      <div class="seats"><div class="seats-fill" style="width:${Math.round(g.members/g.capacity*100)}%"></div></div>
      <p class="card-note">${t("members",{a:g.members,b:g.capacity})}</p>
      <div class="resources">
        <h4>${t("resources")}</h4>
        ${g.resources.length?`<ul class="resource-list">${g.resources.map(r=>
          `<li>🔗 <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(localText(r.title))}</a>
           ${g.joined?`<button class="icon-btn" type="button" data-res-del="${r.id}" title="${t("del")}" aria-label="${t("del")}">✕</button>`:""}</li>`).join("")}</ul>`
          :`<p class="card-note">${t("no_resources")}</p>`}
        ${g.joined?`<form class="resource-form" data-res-form>
            <input name="title" required maxlength="70" placeholder="${t("res_title_ph")}">
            <input name="url" required placeholder="${t("res_url_ph")}">
            <button class="btn btn-primary btn-sm" type="submit">${t("add_resource")}</button>
          </form>`:`<p class="card-note">${t("join_first")}</p>`}
      </div>
      <div class="group-actions">
        ${g.joined
          ? `<button class="btn btn-ghost btn-sm" type="button" data-group-act="leave">${t("leave")}</button>`
          : `<button class="btn btn-primary btn-sm" type="button" data-group-act="join" ${full?"disabled":""}>${full?t("full"):t("join")}</button>`}
        ${g.own?`<button class="btn btn-danger btn-sm" type="button" data-group-act="delete">${t("del")}</button>`:""}
      </div>
    </article>`; }).join("");
  $("#group-empty").hidden=list.length>0;
}
$("#add-group-btn").addEventListener("click",()=>{ const f=$("#group-form"); f.hidden=!f.hidden;
  if(!f.hidden) f.name.focus(); });
$("#group-form").addEventListener("submit",e=>{ e.preventDefault(); const f=e.target;
  state.groups.unshift({id:uid(),name:f.name.value.trim(),subjectId:f.subject.value,
    meets:f.meets.value.trim(),level:f.level.value,capacity:Math.max(2,+f.capacity.value||12),
    members:1,joined:true,own:true,about:f.about.value.trim(),resources:[]});
  save(); f.reset(); f.hidden=true; renderAll(); toast(t("group_created")); });
$("#group-search").addEventListener("input",renderGroups);
$("#group-filters").addEventListener("click",e=>{ const b=e.target.closest("[data-gfilter]"); if(!b) return;
  groupFilter=b.dataset.gfilter; $$("#group-filters .chip").forEach(c=>c.classList.toggle("active",c===b)); renderGroups(); });
$("#group-grid").addEventListener("click",e=>{
  const resDel=e.target.closest("[data-res-del]");
  const card=e.target.closest(".group"); if(!card) return;
  const g=state.groups.find(x=>x.id===card.dataset.id); if(!g) return;
  if(resDel){ g.resources=g.resources.filter(r=>r.id!==resDel.dataset.resDel);
    save(); renderAll(); toast(t("resource_deleted")); return; }
  const act=e.target.closest("[data-group-act]"); if(!act) return;
  if(act.dataset.groupAct==="join"&&g.members<g.capacity){ g.joined=true; g.members++; toast(t("group_joined")); }
  if(act.dataset.groupAct==="leave"){ g.joined=false; g.members=Math.max(0,g.members-1); toast(t("group_left")); }
  if(act.dataset.groupAct==="delete"){ if(!confirm(t("confirm_delete_group"))) return;
    state.groups=state.groups.filter(x=>x.id!==g.id); toast(t("group_deleted")); }
  save(); renderAll();
});
$("#group-grid").addEventListener("submit",e=>{ const f=e.target.closest("[data-res-form]"); if(!f) return;
  e.preventDefault();
  const g=state.groups.find(x=>x.id===f.closest(".group").dataset.id); if(!g) return;
  let url=f.url.value.trim();
  if(!/^https?:\/\//i.test(url)){ toast(t("url_bad")); return; }
  g.resources.push({id:uid(),title:f.title.value.trim(),url});
  state.sharedCount=(state.sharedCount||0)+1;
  save(); renderAll(); toast(t("resource_added")); });

/* ---------- progress ---------- */
function renderProgress(){
  const totalMin=state.sessions.reduce((a,s)=>a+s.minutes,0);
  const stats=[
    [num(streak()),t("stat_streak")],[num(bestStreak()),t("stat_best_streak")],
    [num(totalMin),t("stat_total_focus")],[num(state.sessions.length),t("stat_sessions")],
  ];
  $("#progress-stats").innerHTML=stats.map(s=>`<div class="stat"><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join("");
  $("#progress-chart").innerHTML=chartHTML(14);
  $("#subject-progress").innerHTML=state.subjects.map(s=>{
    const all=state.tasks.filter(x=>x.subjectId===s.id), done=all.filter(x=>x.done).length;
    const pct=all.length?Math.round(done/all.length*100):0;
    return `<div class="subject-progress-row">
      <div class="row-head"><span>${esc(localText(s.name))}</span>
      <span>${all.length?t("subject_progress",{a:done,b:all.length}):t("no_subject_tasks")} · ${num(pct)}%</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${s.colour}"></div></div>
    </div>`; }).join("");
  const doneTasks=state.tasks.filter(x=>x.done).length;
  const badges=[
    ["🌱","badge_first",state.sessions.length>=1],["🔥","badge_streak3",bestStreak()>=3],
    ["🏆","badge_streak7",bestStreak()>=7],["💯","badge_focus100",totalMin>=100],
    ["🧠","badge_focus500",totalMin>=500],["✅","badge_tasks10",doneTasks>=10],
    ["👥","badge_group",state.groups.some(g=>g.joined)],["🤝","badge_share",(state.sharedCount||0)>=1],
  ];
  $("#badge-grid").innerHTML=badges.map(b=>
    `<div class="badge${b[2]?" earned":""}"><span class="badge-ico">${b[0]}</span>
     <strong>${t(b[1])}</strong><small>${t(b[1]+"_d")}</small></div>`).join("");
  $("#badge-count").textContent=t("badge_earned",{a:badges.filter(b=>b[2]).length,b:badges.length});
}
$("#export-btn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
  a.download="studycircle-backup.json"; a.click(); URL.revokeObjectURL(a.href);
  toast(t("exported")); });
$("#import-file").addEventListener("change",e=>{ const file=e.target.files[0]; if(!file) return;
  file.text().then(txt=>{ try{ const data=JSON.parse(txt);
      if(!data.subjects||!data.tasks||!data.groups) throw new Error("bad");
      state=data; save(); applyLang(); toast(t("imported")); }
    catch(err){ toast(t("import_bad")); } });
  e.target.value=""; });
$("#reset-btn").addEventListener("click",()=>{ if(!confirm(t("confirm_reset"))) return;
  const keepLang=state.lang; state=seed(); state.lang=keepLang; save(); applyLang(); toast(t("reset_done")); });

/* ---------- boot ---------- */
function renderAll(){ renderDashboard(); renderPlanner(); renderFocus(); renderRoutine(); renderGroups(); renderProgress(); }
applyLang();
