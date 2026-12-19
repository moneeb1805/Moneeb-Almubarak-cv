/* Rolling counters and the Arabic version. */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Rolling counters ---------- */
  const counters = document.querySelectorAll(".about-highlights strong");
  counters.forEach((el) => {
    const m = el.textContent.trim().match(/^(\d+)(.*)$/);
    if (!m) return;
    const [, num, suffix] = m;
    el.setAttribute("aria-label", el.textContent.trim());
    el.classList.add("odo");
    el.innerHTML = num.split("").map((d) =>
      `<span class="odo-col" aria-hidden="true" data-d="${d}"><span class="odo-strip">${"0123456789".split("").map((n) => `<span>${n}</span>`).join("")}</span></span>`
    ).join("") + `<span aria-hidden="true">${suffix}</span>`;
  });
  const roll = (el) => el.querySelectorAll(".odo-col").forEach((c, i) => {
    const strip = c.querySelector(".odo-strip");
    strip.style.transitionDelay = `${i * 120}ms`;
    strip.style.transform = `translateY(-${Number(c.dataset.d) * 10}%)`;
  });
  if (reduce || !("IntersectionObserver" in window)) counters.forEach(roll);
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { roll(e.target); io.unobserve(e.target); }
    }), { threshold: 0.6 });
    counters.forEach((c) => io.observe(c));
  }

  /* ---------- Arabic version ---------- */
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
  };
  const EN = Object.fromEntries(Object.entries(AR).map(([k, v]) => [v, k]));
  const root = document.documentElement;
  const btn = document.querySelector(".lang-toggle");

  function swapText(dict) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => n.parentElement.closest("script,style,svg,.hero-ar") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const key = n.nodeValue.replace(/\s+/g, " ").trim();
      if (dict[key]) n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), dict[key]);
    });
  }

  function setLang(lang) {
    const ar = lang === "ar";
    if ((root.lang === "ar") === ar) return;
    swapText(ar ? AR : EN);
    root.lang = ar ? "ar" : "en";
    root.dir = ar ? "rtl" : "ltr";
    btn.textContent = ar ? "English" : "عربي";
    btn.lang = ar ? "en" : "ar";
    btn.setAttribute("aria-label", ar ? "Switch to English" : "التحويل للعربية");
    try { localStorage.setItem("lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange"));
  }

  btn?.addEventListener("click", () => setLang(root.lang === "ar" ? "en" : "ar"));
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved === "ar" || new URLSearchParams(location.search).get("lang") === "ar") setLang("ar");
})();
