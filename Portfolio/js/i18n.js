/* Arabic version: swaps every text node through one dictionary, and back. */
(() => {
  const AR = {
    "Home": "الرئيسية", "About": "نبذة", "Projects": "المشاريع", "Apps": "التطبيقات",
    "Experience": "الخبرات", "Skills": "المهارات", "Certifications": "الشهادات", "Contact": "تواصل",
    "Download CV": "تحميل السيرة", "CV": "السيرة",
    "Available for new projects · Riyadh": "متاح لمشاريع جديدة · الرياض",
    "Hi, I'm": "أهلاً، أنا", "Moneeb Al Mubarak": "منيب المبارك",
    "Software engineer, full-stack": "مهندس برمجيات، فول ستاك",
    "I build full-stack platforms, AI assistants, real-time systems, mobile apps, and XR tools.": "أبني منصات فول ستاك، ومساعدات ذكاء اصطناعي، وأنظمة لحظية، وتطبيقات جوال، وأدوات واقع ممتد.",
    "5+ years turning ideas into shipped software — from Laravel and modern JavaScript platforms to AI integration, real-time messaging, mobile apps, and engineering tools.": "أكثر من 5 سنين أحوّل الأفكار لبرامج شغالة: من منصات Laravel وJavaScript الحديثة، إلى دمج الذكاء الاصطناعي والمراسلة اللحظية وتطبيقات الجوال والأدوات الهندسية.",
    "See my projects": "شوف مشاريعي", "Contact Me": "تواصل معي", "Connect with me": "تابعني",
    "Featured Projects": "مشاريع مختارة",
    "Exemplar Center": "مركز اكسمبلر", "Learning Management Platform": "منصة إدارة تعلّم",
    "An online learning platform built from scratch, combining live instructor-led classes with self-paced courses.": "منصة تعليم إلكتروني بنيتها من الصفر، تجمع بين الكلاسات المباشرة مع المدرب والكورسات الذاتية.",
    "Live classes": "كلاسات مباشرة", "Self-paced": "تعلّم ذاتي", "View Project": "شوف المشروع",
    "Full-Stack Platform": "منصة فول ستاك",
    "A full-stack platform built from scratch for managing projects and connecting users with services across the construction and design workflow.": "منصة فول ستاك بنيتها من الصفر لإدارة المشاريع وربط المستخدمين بمقدمي الخدمات في مجال البناء والتصميم.",
    "AI Integration": "دمج الذكاء الاصطناعي", "XR / Network Monitoring": "واقع ممتد / مراقبة شبكات",
    "Combined Python and C programming within the Unity engine to build an interactive VR experience using Meta Quest 3.": "دمجت Python وC داخل محرك Unity لبناء تجربة واقع افتراضي تفاعلية على Meta Quest 3.",
    "AI Support Assistant": "مساعد دعم بالذكاء الاصطناعي",
    "AI-powered customer support assistant that automates query handling and routes tickets to the right team.": "مساعد دعم عملاء بالذكاء الاصطناعي يرد على الاستفسارات تلقائياً ويوجّه التذاكر للفريق الصحيح.",
    "Automation": "أتمتة", "Real-Time Messaging": "مراسلة لحظية", "Real-Time Systems": "أنظمة لحظية",
    "Role-based real-time messaging system with file sharing and persistent chat history.": "نظام مراسلة لحظي حسب الصلاحيات، فيه مشاركة ملفات وسجل محادثات محفوظ.",
    "Roles": "صلاحيات", "File sharing": "مشاركة ملفات", "Network Digital Twin": "توأم رقمي للشبكات", "Digital Twin": "توأم رقمي",
    "Designed a digital twin framework using predictive analytics to simulate and monitor network environments accurately.": "صممت إطار توأم رقمي يستخدم التحليلات التنبؤية لمحاكاة بيئات الشبكات ومراقبتها بدقة.",
    "Predictive Analytics": "تحليلات تنبؤية", "Simulation": "محاكاة", "Solar Tracking System": "نظام تتبع شمسي",
    "Engineering / MATLAB": "هندسة / MATLAB",
    "Integrated fuzzy logic control and optimized tracking algorithms using MATLAB to improve energy efficiency.": "دمجت التحكم بالمنطق الضبابي وخوارزميات تتبع محسّنة في MATLAB لرفع كفاءة الطاقة.",
    "Fuzzy Logic": "منطق ضبابي",
    "I have also built LMS, SaaS, business and admin platforms for private clients. They stay confidential, and I can walk through them in an interview.": "بنيت كمان منصات تعلّم وSaaS وأنظمة أعمال ولوحات إدارة لعملاء خاصين. تفاصيلها سرية، وأقدر أشرحها في المقابلة.",
    "Mobile Applications": "تطبيقات الجوال", "About Me": "نبذة عني",
    "I studied Electronics Engineering with a minor in Computer Science, and I have spent the last 5+ years writing software. Most of my work is full-stack, in Laravel, PHP and modern JavaScript: AI support assistants, real-time messaging and mobile apps. For simulations and XR tools I use Python and C#.": "درست هندسة الإلكترونيات مع تخصص فرعي في علوم الحاسوب، وصار لي أكثر من 5 سنين أكتب برمجيات. أغلب شغلي فول ستاك بـLaravel وPHP وJavaScript الحديثة: مساعدات دعم بالذكاء الاصطناعي ومراسلة لحظية وتطبيقات جوال. وللمحاكاة وأدوات الواقع الممتد أستخدم Python وC#.",
    "Years building software": "سنين في البرمجة", "Platforms & projects": "منصة ومشروع", "Apps on the stores": "تطبيقات في المتاجر",
    "Location": "الموقع", "Riyadh, Saudi Arabia": "الرياض، السعودية", "Email": "الإيميل", "Phone": "الجوال", "WhatsApp": "واتساب",
    "Education": "التعليم", "Sudan International University · 2023": "جامعة السودان العالمية · 2023",
    "Full-Stack Developer (Freelance)": "مطوّر فول ستاك (مستقل)", "Private clients & organizations": "عملاء خاصين ومؤسسات", "2020–Present": "2020 – الآن",
    "Designed and delivered LMS, SaaS, and business platforms for private clients under confidentiality agreements.": "صممت وسلّمت منصات تعلّم وSaaS وأنظمة أعمال لعملاء خاصين باتفاقيات سرية.",
    "Built role-based admin dashboards, real-time features, and AI-powered workflows across multiple products.": "بنيت لوحات إدارة حسب الصلاحيات، وميزات لحظية، وسير عمل بالذكاء الاصطناعي في أكثر من منتج.",
    "Shipped 7+ mobile applications to Google Play and the App Store for clients across different sectors.": "نزّلت أكثر من 7 تطبيقات على Google Play وApp Store لعملاء في قطاعات مختلفة.",
    "Laravel Developer": "مطوّر Laravel", "Full House Platform": "منصة Full House",
    "Developed an AI-powered customer support assistant to automate query handling and ticket routing.": "طورت مساعد دعم عملاء بالذكاء الاصطناعي يرد على الاستفسارات ويوجّه التذاكر تلقائياً.",
    "Built a real-time, role-based messaging system featuring file sharing and chat history.": "بنيت نظام مراسلة لحظي حسب الصلاحيات فيه مشاركة ملفات وسجل محادثات.",
    "Optimized and debugged payment systems to enhance transaction reliability and handling.": "حسّنت أنظمة الدفع وصلحت أخطاءها عشان تكون العمليات أوثق.",
    "Implemented a guest project submission flow with session-based data retention and recovery.": "نفّذت مسار رفع مشروع للزوار يحفظ البيانات في الجلسة ويسترجعها.",
    "Supply Chain Analysis Intern": "متدرب تحليل سلاسل الإمداد", "Green Line": "جرين لاين",
    "Conducted data-driven analysis of fleet operations for 120+ trucks to identify inefficiencies in fuel usage and trip planning.": "حللت بيانات تشغيل أسطول من أكثر من 120 شاحنة لكشف الهدر في الوقود وتخطيط الرحلات.",
    "Proposed technical solutions to reduce empty trips and improve overall logistics efficiency.": "اقترحت حلول تقنية تقلل الرحلات الفاضية وترفع كفاءة اللوجستيات.",
    "Skills & Technologies": "المهارات والتقنيات", "Frontend": "الواجهات", "Backend": "الخوادم", "Languages": "اللغات",
    "Databases": "قواعد البيانات", "Mobile & XR": "الجوال والواقع الممتد", "Tools & Platforms": "الأدوات والمنصات",
    "AI certifications": "شهادات الذكاء الاصطناعي",
    "I have completed the AI foundation courses and earned the badges from these providers.": "خلصت كورسات أساسيات الذكاء الاصطناعي وأخذت بادجاتها من هذي الجهات.",
    "Let's build something useful.": "خلينا نبني شي مفيد.",
    "Open to software engineering roles and collaborations on full-stack products, AI-enabled systems, and applied engineering software.": "متاح لوظائف هندسة البرمجيات وللتعاون في منتجات فول ستاك وأنظمة ذكاء اصطناعي وبرمجيات هندسية تطبيقية.",
    "Moneeb Al Mubarak. All rights reserved.": "منيب المبارك. جميع الحقوق محفوظة.",
    "Visit the project": "زور المشروع",
    "Mustakbal Clean Tech": "مستقبل للتقنية النظيفة", "Corporate Website": "موقع شركة",
    "Website for a solar, storage and grid infrastructure company, with a project lifecycle wheel, rolling counters and a project showcase.": "موقع لشركة بنية تحتية للطاقة الشمسية والتخزين والشبكات، فيه عجلة لمراحل المشروع وعدادات تدور ومعرض للمشاريع.",
    "Corporate site": "موقع شركة",
    "Co-founder": "شريك مؤسس", "PARTiC · Riyadh": "PARTiC · الرياض", "Present": "الآن",
    "Co-founding PARTiC, an online marketplace for car parts in Riyadh.": "شريك مؤسس في PARTiC، سوق إلكتروني لقطع غيار السيارات في الرياض.", "Motion": "حركة", "Responsive": "متجاوب",
    "Skip to content": "تخطى للمحتوى", "About": "نبذة", "Work": "الأعمال", "Services": "الخدمات", "Book a call": "احجز مكالمة",
    "Process": "طريقة الشغل", "Questions": "أسئلة", "Riyadh, GMT+3": "الرياض، GMT+3",
    "Designer & developer · Riyadh": "مصمم ومطوّر · الرياض", "Brand": "الهوية", "Digital": "رقمي",
    "Logo design": "تصميم شعار", "Brand guidelines": "دليل الهوية", "Social media kit": "قوالب السوشال ميديا",
    "UX design": "تجربة المستخدم", "UI design": "تصميم الواجهات", "Development": "التطوير", "Paid ads": "الإعلانات الممولة",
    "Moneeb Al Mubarak": "منيب المبارك", "Design,": "تصميم،", "development and growth": "تطوير وتسويق",
    "for brands that want to be found.": "لعلامات تبغى توصل لعملائها.",
    "Design, development, SEO and paid ads. Planned to work together.": "تصميم وتطوير وSEO وإعلانات ممولة. كلها مخططة تشتغل مع بعض.",
    "One person, the whole job.": "شخص واحد يسوي الشغل كله.", "Start to finish.": "من البداية للنهاية.",
    "Web design & development": "تصميم وتطوير المواقع", "Fast sites and platforms in Arabic and English that turn visits into enquiries.": "مواقع ومنصات سريعة بالعربي والإنجليزي تحوّل الزيارات لطلبات.",
    "Platforms & dashboards": "المنصات ولوحات التحكم",
    "Branding & identity": "الهوية والعلامة التجارية", "Logos, colours and type that make a business look like itself everywhere it shows up.": "شعار وألوان وخطوط تخلي شغلك يبان بشخصيته في كل مكان.",
    "Google and Meta campaigns set up, tracked and tuned for sales.": "حملات جوجل وميتا، أجهزها وأتابعها وأحسّنها عشان تجيب مبيعات.",
    "Google Ads": "إعلانات جوجل", "Meta Ads": "إعلانات ميتا", "Tracking & reports": "التتبع والتقارير",
    "SEO & AI search": "الظهور في جوجل والذكاء الاصطناعي", "Show up on Google and in AI answers when people search for what you do.": "تطلع في جوجل وفي إجابات الذكاء الاصطناعي لما أحد يدور على خدمتك.",
    "Technical SEO": "SEO تقني", "Content": "المحتوى", "Local SEO": "SEO محلي", "AI search": "البحث بالذكاء الاصطناعي",
    "Talk about this": "كلمني عنها",
    "Projects that": "مشاريع", "shipped.": "نزلت للسوق.",
    "Client sites and platforms that are live today, plus engineering builds in AI, XR and simulation.": "مواقع ومنصات لعملاء شغالة اليوم، ومعها مشاريع هندسية في الذكاء الاصطناعي والواقع الممتد والمحاكاة.",
    "Web design": "تصميم مواقع", "LMS": "منصة تعلّم", "Payments": "مدفوعات", "Simulation": "محاكاة", "Analytics": "تحليلات",
    "How a project": "كيف يمشي", "runs.": "المشروع.", "Five steps": "خمس خطوات",
    "Discovery call": "مكالمة تعارف", "We talk about your business, your customers and what the site has to achieve.": "نتكلم عن شغلك وعملائك ووش لازم يحقق الموقع.",
    "Plan": "الخطة", "I map the pages, content and features, with a clear scope and timeline.": "أرتب الصفحات والمحتوى والميزات، مع نطاق ووقت واضحين.",
    "Design": "التصميم", "You see the look and the key pages before any code is written.": "تشوف الشكل والصفحات المهمة قبل ما أكتب أي كود.",
    "Build and launch": "البناء والإطلاق", "I build it fast, responsive and bilingual, test it on real phones, then launch it.": "أبنيه سريع ومتجاوب وبلغتين، أجربه على جوالات حقيقية، وبعدها نطلقه.",
    "Grow": "النمو", "SEO, ads and updates keep bringing in customers after launch.": "SEO وإعلانات وتحديثات تخلي العملاء يجون بعد الإطلاق.",
    "me.": "عني.", "Quick": "إجابات", "answers.": "سريعة.",
    "What can you do for my business?": "وش تقدر تسوي لشغلي؟", "Websites and platforms, branding, SEO and paid ads. You can take one service or all of them together.": "مواقع ومنصات، وهوية، وSEO، وإعلانات ممولة. تقدر تاخذ خدمة وحدة أو كلها مع بعض.",
    "Can my website be in Arabic and English?": "ينفع يكون موقعي بالعربي والإنجليزي؟", "Yes. Most of my projects ship in both, with right-to-left Arabic done properly.": "إيه. أغلب مشاريعي تنزل باللغتين، والعربي من اليمين لليسار مضبوط.",
    "Where are you based?": "وين مكانك؟", "Riyadh, Saudi Arabia. We can talk on WhatsApp or meet online.": "في الرياض، السعودية. نقدر نتكلم على الواتساب أو نجتمع أونلاين.",
    "Do you take full-time roles?": "تقبل وظيفة دوام كامل؟", "Yes, I am open to full-time software engineering roles too.": "إيه، مفتوح كمان لوظائف هندسة برمجيات بدوام كامل.",
    "Ready for more customers": "جاهز تجيب عملاء أكثر", "online?": "أونلاين؟", "Chat on WhatsApp": "كلمني واتساب",
    "Let's build": "خلنا نبني", "something": "شي", "together": "سوا", "Riyadh": "الرياض", "Saudi Arabia": "السعودية",
    "Classic version": "النسخة القديمة", "Contact me": "تواصل معي", "Moneeb Al Mubarak. All rights reserved.": "منيب المبارك. جميع الحقوق محفوظة.",
    "Moneeb": "منيب", "Contact": "تواصل", "Email": "الإيميل", "Phone": "الجوال", "WhatsApp chat": "محادثة واتساب", "Tell me about your project": "كلمني عن مشروعك", "Send a message": "أرسل رسالة", "Message me": "راسلني",
    "Concept sample": "نموذج توضيحي",
    "How long does a project take?": "كم ياخذ المشروع وقت؟",
    "Speed is one of the reasons clients pick me. You get a clear timeline before we start, short stages so you see progress often, and quick replies the whole way.": "السرعة من أهم الأسباب اللي يختارني عشانها العملاء. تاخذ جدول زمني واضح قبل ما نبدأ، ومراحل قصيرة تشوف فيها التقدم أول بأول، وردود سريعة طول الطريق.",
    "How much does it cost?": "كم التكلفة؟",
    "It depends on what you need, and we agree on it together before any work starts. My prices are competitive, I compete on speed and quality, and what matters most is that you are happy with the result.": "على حسب احتياجك، ونتفق عليها مع بعض قبل ما يبدأ أي شغل. أسعاري منافسة، وأنافس بالسرعة والجودة، وأهم شي عندي إنك تكون راضي عن النتيجة.",
    "Your name": "اسمك", "Service": "الخدمة", "Website": "موقع", "Branding": "هوية", "Not sure yet": "لسا ما حددت",
    "Preferred day": "اليوم المناسب", "Preferred time": "الوقت المناسب", "Morning": "الصباح", "Afternoon": "الظهر", "Evening": "المساء",
    "About your project (optional)": "عن مشروعك (اختياري)", "Send on WhatsApp": "أرسل على واتساب",
    "Pick a time and I'll confirm it with you on WhatsApp.": "اختر الوقت اللي يناسبك، وأأكده معك على واتساب.",
    "I have also built LMS, SaaS, business and admin platforms for private clients. They stay confidential, and I can walk through them in an interview.": "بنيت كمان منصات تعلّم وSaaS وأنظمة أعمال ولوحات إدارة لعملاء خاصين. تفاصيلها سرية، وأقدر أشرحها في المقابلة."
  };
  const EN = {};
  Object.entries(AR).forEach(([k, v]) => { if (!(v in EN)) EN[v] = k; });
  const root = document.documentElement;

  function swap(dict) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => n.parentElement.closest("script,style,svg,.hero-ar,[data-no-i18n]") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const key = n.nodeValue.replace(/\s+/g, " ").trim();
      if (key && dict[key]) n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), dict[key]);
    });
  }

  function set(lang) {
    const ar = lang === "ar";
    if ((root.lang === "ar") === ar) return;
    document.dispatchEvent(new CustomEvent("beforelangchange"));
    swap(ar ? AR : EN);
    root.lang = ar ? "ar" : "en";
    root.dir = ar ? "rtl" : "ltr";
    document.querySelectorAll(".lang").forEach((b) => {
      b.textContent = ar ? "English" : "عربي";
      b.lang = ar ? "en" : "ar";
      b.setAttribute("aria-label", ar ? "Switch to English" : "التحويل للعربية");
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange"));
  }

  window.I18N = { set, t: (s) => (root.lang === "ar" && AR[s]) || s };
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "ar" || (q !== "en" && saved === "ar")) set("ar");
})();
