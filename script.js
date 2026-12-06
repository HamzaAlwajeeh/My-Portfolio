/* ==========================================================================
   Hamza Alwajeeh — Studio Portfolio Controller (v12)
   Full Case Study Views + Bento Live Clock + Floating Dock + Cmd+K + EN/AR
   ========================================================================== */

const PROFILE = {
  email: "ha20mza60@gmail.com",
  phone: "+967 771 832 796",
  github: "https://github.com/HamzaAlwajeeh",
  linkedin: "https://linkedin.com/in/hamza-alwajeeh",
  behance: "https://www.behance.net/gallery/245224751/MySalam-App-UIUX-Case-Study",
  cvPath: "assets/Hamza_Alwajeeh_CV.pdf",
  cvFilename: "Hamza_Alwajeeh_Flutter_UIUX_CV.pdf"
};

const EMBEDDED_CV_B64 = "__CV_B64_PLACEHOLDER__";
const PROJ_IMG_WADI = "assets/proj-wadi-alain.jpg";
const PROJ_IMG_TAX = "assets/proj-tax-office.jpg";
const PROJ_IMG_SIO = "assets/proj-sio.jpg";
const PROJ_IMG_MYSALAM = "assets/proj-mysalam.jpg";
const PROJ_IMG_HIREME = "assets/proj-hireme.jpg";
const PROJ_IMG_DAILY = "assets/proj-daily-cash.jpg";
const PROJ_IMG_BOOKLY = "assets/proj-bookly.jpg";

const TAX_SCREENS = [
  { src: "assets/tax-01.jpg", en: "Splash Screen", ar: "شاشة البداية" },
  { src: "assets/tax-02.jpg", en: "Onboarding 1 — Tax File Access", ar: "التعريف 1 — الوصول للملف الضريبي" },
  { src: "assets/tax-03.jpg", en: "Onboarding 2 — Tax Obligations", ar: "التعريف 2 — إدارة الالتزامات الضريبية" },
  { src: "assets/tax-04.jpg", en: "Onboarding 3 — Instant Alerts", ar: "التعريف 3 — إشعارات وتنبيهات فورية" },
  { src: "assets/tax-05.jpg", en: "Reset Password", ar: "إعادة تعيين كلمة المرور" },
  { src: "assets/tax-06.jpg", en: "Home Dashboard & Payments", ar: "الصفحة الرئيسية وعمليات السداد" },
  { src: "assets/tax-07.jpg", en: "Individual File Requirements", ar: "متطلبات ملف فرد" },
  { src: "assets/tax-08.jpg", en: "Company File Requirements", ar: "متطلبات ملف شركة" },
  { src: "assets/tax-09.jpg", en: "Charitable Org. Requirements", ar: "متطلبات شركة خيرية" },
  { src: "assets/tax-10.jpg", en: "Profile & Settings", ar: "الملف الشخصي والإعدادات" }
];

const PROJECTS = [
  {
    id: "wadi-alain",
    num: "01",
    category: "full",
    year: "2026",
    photoSrc: PROJ_IMG_WADI,
    photoAlign: "center",
    en: {
      categoryLabel: "Full Product · HAS Technologies",
      title: "Wadi Al Ain Social Dev. — Cloud File & User Platform",
      org: "HAS Technologies × Wadi Al Ain Social Development Org.",
      role: "Team Leader, System Analyst & UI/UX Designer",
      summary: "Contracted Phase 1 development (13 interfaces) of an electronic platform for file management, user permissions, and sustainable cloud storage.",
      problem: "Wadi Al Ain Social Development Org. needed a unified digital platform to manage organizational files, users, and cloud storage securely with Arabic RTL clarity.",
      highlights: [
        "Signed official software development contract under HAS Technologies (Nov 25, 2026; execution started Dec 1, 2026).",
        "Led system analysis, architecture scoping, and team coordination as Team Leader.",
        "Designed the complete Phase 1 UI/UX system covering 13 core RTL interfaces, RBAC permissions, and Amazon S3 cloud workflows in Figma."
      ]
    },
    ar: {
      categoryLabel: "منتج متكامل · HAS Technologies",
      title: "منصة إدارة الملفات والمستخدمين — مؤسسة وادي العين",
      org: "HAS Technologies × مؤسسة وادي العين للتنمية الاجتماعية",
      role: "قائد الفريق، محلل نظم ومصمم UI/UX",
      summary: "عقد تطوير المرحلة الأولى (13 واجهة) لمنصة إلكترونية لإدارة الملفات والمستخدمين والتخزين السحابي تحت قيادة فريق HAS Technologies.",
      problem: "تحتاج مؤسسة وادي العين للتنمية الاجتماعية إلى منصة رقمية موحدة وآمنة لإدارة الملفات وصلاحيات المستخدمين والتخزين السحابي المستدام.",
      highlights: [
        "توقيع عقد شراكة وتطوير برمجي رسمي باسم فريق HAS Technologies (25 نوفمبر 2026؛ بدء التنفيذ 1 ديسمبر 2026).",
        "قيادة الفريق وتحليل النظام وصياغة المتطلبات الفنية للمرحلة الأولى.",
        "تصميم نظام التصميم والواجهات الكاملة للمرحلة الأولى (13 واجهة عربية RTL مع صلاحيات RBAC وتكامل Amazon S3) عبر Figma."
      ]
    },
    stack: ["System Analysis", "UI/UX Design", "Figma", "Team Leadership", "Amazon S3", "RBAC"],
    links: [{ labelEn: "LinkedIn Profile", labelAr: "حساب LinkedIn", url: "https://linkedin.com/in/hamza-alwajeeh" }]
  },
  {
    id: "tax-office",
    num: "02",
    category: "full",
    year: "2026",
    photoSrc: PROJ_IMG_TAX,
    photoAlign: "top",
    en: {
      categoryLabel: "Full Product · Flutter & UI/UX",
      title: "Archive Files & Taxpayer Services System",
      org: "Hadhramaut Coast Tax Office · Al-Rayan University",
      role: "Team Leader, Mobile Developer & UI/UX Designer",
      summary: "Led a 5-member team across the full software lifecycle—from Figma UI/UX and system analysis to a modular Flutter mobile app integrated with REST APIs.",
      problem: "Digitizing taxpayer services and archive file workflows required a clear, accessible experience paired with a maintainable codebase capable of scaling across departments.",
      highlights: [
        "Led a 5-member multidisciplinary team through complete SDLC delivery.",
        "Designed end-to-end UI/UX dashboards and mobile flows in Figma.",
        "Built the Flutter mobile application using Feature-Based Architecture + MVVM.",
        "Integrated RESTful APIs and authored system analysis & technical documentation."
      ]
    },
    ar: {
      categoryLabel: "منتج متكامل · Flutter و UI/UX",
      title: "نظام أرشفة الملفات وخدمات المكلفين",
      org: "مكتب ضرائب ساحل حضرموت · جامعة الريان",
      role: "قائد الفريق، مطور تطبيقات ومصمم UI/UX",
      summary: "قيادة فريق من 5 أعضاء عبر دورة حياة النظام بالكامل، من تحليل النظام وتصميم الواجهات في Figma حتى تطوير تطبيق Flutter متكامل مع REST APIs.",
      problem: "تطلّب تحويل خدمات المكلفين وأرشفة الملفات إلى تجربة رقمية واضحة واجهة سهلة الاستخدام وهندسة برمجية قابلة للتوسع.",
      highlights: [
        "قيادة فريق مكوّن من 5 أعضاء عبر جميع مراحل دورة تطوير البرمجيات (SDLC).",
        "تصميم لوحات التحكم وتجربة المستخدم وواجهات التطبيق بالكامل باستخدام Figma.",
        "تطوير التطبيق بـ Flutter باستخدام Feature-Based Architecture مع نمط MVVM.",
        "ربط التطبيق بخدمات REST API وإعداد تحليل النظام والتوثيق الفني."
      ]
    },
    stack: ["Flutter", "Dart", "MVVM", "Feature-Based", "Figma", "REST API"],
    links: [{ labelEn: "GitHub Profile", labelAr: "حساب GitHub", url: "https://github.com/HamzaAlwajeeh" }]
  },
  {
    id: "hireme",
    photoSrc: PROJ_IMG_HIREME,
    photoAlign: "top",
    num: "03",
    category: "uiux",
    year: "2026",
    en: {
      categoryLabel: "UI/UX Design & Coordination",
      title: "HireMe — AI-Powered Hiring Platform",
      org: "HireMe · Part-time (Jul 2026 – Present)",
      role: "Project Coordinator & UI/UX Designer",
      summary: "Designed intuitive recruitment interfaces and coordinated cross-functional execution for an AI-powered hiring platform.",
      problem: "Recruiters and candidates needed a calm, structured workflow to review AI-assisted candidate matches and CV strength analysis without cognitive overload.",
      highlights: [
        "Designed core platform screens, candidate profile dashboards, and AI evaluation flows in Figma.",
        "Coordinated sprint tasks, priorities, and delivery milestones across the product team.",
        "Shipped an interactive live demo accessible on the web."
      ]
    },
    ar: {
      categoryLabel: "تصميم UI/UX وتنسيق مشروع",
      title: "HireMe — منصة توظيف مدعومة بالذكاء الاصطناعي",
      org: "HireMe · دوام جزئي (يوليو 2026 – الآن)",
      role: "منسّق مشروع ومصمم UI/UX",
      summary: "تصميم واجهات وتجربة مستخدم لمنصة توظيف ذكية مع تنسيق مهام الفريق ومتابعة تنفيذ المشروع.",
      problem: "توفير تجربة سلسة لمسؤولي التوظيف والمرشحين لاستعراض الترشيحات وتحليل قوة السيرة الذاتية بالذكاء الاصطناعي بوضوح ودون تعقيد.",
      highlights: [
        "تصميم الشاشات الأساسية ولوحة الملف الشخصي وتدفقات التقييم عبر Figma.",
        "تنسيق مهام الفريق وتنظيم مراحل التنفيذ وضمان جودة التسليم.",
        "إطلاق نسخة تجريبية حيّة قابلة للاستعراض على الويب."
      ]
    },
    stack: ["Figma", "UI/UX Design", "Design Systems", "Project Coordination", "AI Product"],
    links: [{ labelEn: "Live Demo", labelAr: "معاينة حيّة", url: "https://shiny-twilight-82eceb.netlify.app/" }],
    visual: `
      <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="24" y="16" width="372" height="148" rx="12" fill="#FFFFFF" stroke="#D8D4C9"/>
        <rect x="24" y="16" width="94" height="148" rx="12" fill="#F8FAFC"/>
        <line x1="118" y1="16" x2="118" y2="164" stroke="#E5E7EB"/>
        <rect x="38" y="32" width="60" height="10" rx="4" fill="#1D4ED8"/>
        <rect x="38" y="54" width="64" height="8" rx="4" fill="#CBD5E1"/>
        <rect x="38" y="70" width="52" height="8" rx="4" fill="#E2E8F0"/>
        <rect x="38" y="86" width="58" height="8" rx="4" fill="#E2E8F0"/>
        <rect x="136" y="32" width="110" height="10" rx="4" fill="#0F172A"/>
        <rect x="318" y="28" width="62" height="20" rx="10" fill="#1D4ED8"/>
        <rect x="136" y="58" width="244" height="28" rx="7" fill="#EFF6FF" stroke="#BFDBFE"/>
        <circle cx="152" cy="72" r="7" fill="#1D4ED8"/>
        <rect x="168" y="67" width="84" height="9" rx="4" fill="#0F172A"/>
        <rect x="330" y="66" width="38" height="12" rx="6" fill="#DCFCE7"/>
        <rect x="136" y="94" width="244" height="26" rx="7" fill="#FFFFFF" stroke="#E5E7EB"/>
        <circle cx="152" cy="107" r="7" fill="#64748B"/>
        <rect x="168" y="103" width="96" height="8" rx="4" fill="#475569"/>
        <rect x="136" y="128" width="244" height="24" rx="7" fill="#FFFFFF" stroke="#E5E7EB"/>
        <circle cx="152" cy="140" r="7" fill="#94A3B8"/>
        <rect x="168" y="136" width="76" height="8" rx="4" fill="#64748B"/>
      </svg>`
  },
  {
    id: "sio",
    num: "04",
    category: "uiux",
    year: "2026",
    photoSrc: PROJ_IMG_SIO,
    photoAlign: "center",
    en: {
      categoryLabel: "UI/UX Design · E-Commerce",
      title: "Sio — E-Commerce Interface & Flows",
      org: "Sio · Freelance (Jun 2026 – Jul 2026)",
      role: "UI/UX Designer",
      summary: "Designed clean e-commerce interfaces and shopping user flows in Figma with emphasis on usability, clarity, and visual consistency.",
      problem: "Online shoppers abandon cluttered storefronts; Sio needed streamlined product discovery and a cohesive visual system across key store journeys.",
      highlights: [
        "Crafted responsive e-commerce page layouts and product browsing flows in Figma.",
        "Standardized typography, spacing, and reusable UI components for visual consistency.",
        "Focused on frictionless navigation and conversion-oriented product presentation."
      ]
    },
    ar: {
      categoryLabel: "تصميم UI/UX · تجارة إلكترونية",
      title: "Sio — واجهات وتدفقات متجر إلكتروني",
      org: "Sio · عمل حر (يونيو 2026 – يوليو 2026)",
      role: "مصمم UI/UX",
      summary: "تصميم واجهات وتدفقات المستخدم لمتجر إلكتروني عبر Figma مع التركيز على سهولة الاستخدام والاتساق البصري.",
      problem: "بناء تجربة تسوّق منظمة وسريعة التصفح تقلل التشتيت وتدعم وضوح المنتجات ومسار الشراء.",
      highlights: [
        "تصميم واجهات المتجر ومسارات تصفح المنتجات والشراء باستخدام Figma.",
        "توحيد الأنماط البصرية والمكونات لتحقيق اتساق كامل عبر الصفحات.",
        "تحسين قابلية الاستخدام وبساطة التنقل لرفع وضوح التجربة."
      ]
    },
    stack: ["Figma", "E-Commerce UX", "Wireframing", "Prototyping", "Visual Consistency"],
    links: [{ labelEn: "View Figma Prototype", labelAr: "عرض التصميم (Prototype)", url: "https://www.figma.com/proto/mfb49q9BqXhrbNxgFSGUVT/SIO?node-id=2-4&t=9MXLilN2nBcYKjwG-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A4" }]
  },
  {
    id: "daily-cash",
    photoSrc: PROJ_IMG_DAILY,
    photoAlign: "center",
    num: "05",
    category: "flutter",
    year: "2025",
    en: {
      categoryLabel: "Flutter App · FinTech Ledger",
      title: "Daily-Cash — Financial Tracking App",
      org: "Academic & Personal Project",
      role: "Flutter Mobile Developer",
      summary: "Cross-platform mobile ledger for daily financial operations, built with MVVM, Repository Pattern, and a Laravel RESTful API backend.",
      problem: "Individuals and small teams needed a fast mobile ledger to record daily cash inflows/outflows while linking each entry to specific people or projects.",
      highlights: [
        "Implemented clean MVVM architecture paired with the Repository Pattern.",
        "Integrated a Laravel backend via RESTful APIs and JSON parsing.",
        "Built full Add / Edit / Delete financial transaction workflows.",
        "Added relational tracking to link persons and projects to every transaction."
      ]
    },
    ar: {
      categoryLabel: "تطبيق Flutter · تتبّع مالي",
      title: "Daily-Cash — تطبيق إدارة المعاملات المالية",
      org: "مشروع أكاديمي وشخصي",
      role: "مطور تطبيقات Flutter",
      summary: "تطبيق جوال لتسجيل المعاملات المالية اليومية وقيود الدفتر، مبني بنمط MVVM وRepository Pattern ومتصل بخلفية Laravel RESTful API.",
      problem: "الحاجة إلى تطبيق سريع لتوثيق المصروفات والإيرادات اليومية وربط كل عملية مالية بأشخاص أو مشاريع محددة.",
      highlights: [
        "تطبيق معمارية MVVM مع Repository Pattern لفصل المنطق والبيانات.",
        "ربط التطبيق بخلفية Laravel عبر واجهات RESTful API ومعالجة JSON.",
        "دعم كامل لإضافة وتعديل وحذف العمليات المالية بسهولة.",
        "ربط كل معاملة مالية بالأشخاص أو المشاريع المرتبطة بها."
      ]
    },
    stack: ["Flutter", "Dart", "MVVM", "Repository Pattern", "Laravel API"],
    links: [{ labelEn: "Source on GitHub", labelAr: "الكود على GitHub", url: "https://github.com/HamzaAlwajeeh/Daily-Cash" }],
    visual: `
      <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="136" y="10" width="148" height="160" rx="20" fill="#0F172A"/>
        <rect x="144" y="18" width="132" height="144" rx="14" fill="#FFFFFF"/>
        <rect x="154" y="28" width="112" height="44" rx="9" fill="#1D4ED8"/>
        <rect x="164" y="38" width="44" height="6" rx="3" fill="#93C5FD"/>
        <rect x="164" y="50" width="76" height="12" rx="4" fill="#FFFFFF"/>
        <rect x="154" y="80" width="112" height="22" rx="6" fill="#F8FAFC" stroke="#E5E7EB"/>
        <circle cx="166" cy="91" r="5" fill="#16A34A"/>
        <rect x="177" y="88" width="48" height="6" rx="3" fill="#0F172A"/>
        <rect x="236" y="88" width="22" height="6" rx="3" fill="#16A34A"/>
        <rect x="154" y="108" width="112" height="22" rx="6" fill="#F8FAFC" stroke="#E5E7EB"/>
        <circle cx="166" cy="119" r="5" fill="#DC2626"/>
        <rect x="177" y="116" width="54" height="6" rx="3" fill="#0F172A"/>
        <rect x="236" y="116" width="22" height="6" rx="3" fill="#DC2626"/>
        <rect x="154" y="136" width="112" height="18" rx="6" fill="#EFF6FF"/>
      </svg>`
  },
  {
    id: "mysalam",
    num: "06",
    category: "uiux",
    year: "2026",
    photoSrc: PROJ_IMG_MYSALAM,
    photoAlign: "center",
    en: {
      categoryLabel: "UI/UX Case Study · Mobile",
      title: "MySalam App — UI/UX Case Study",
      org: "Intensive UI/UX Design Bootcamp · NewTech Company",
      role: "UI/UX Designer",
      summary: "End-to-end mobile UX case study covering user research, wireframing, interactive prototyping, and polished visual design published on Behance.",
      problem: "Crafting a structured, human-centered mobile experience from initial discovery through high-fidelity screens during an intensive UI/UX bootcamp.",
      highlights: [
        "Conducted structured UX flows, information architecture, and low-fidelity wireframes.",
        "Built high-fidelity Figma screens and interactive prototypes.",
        "Published full visual documentation and rationale as a public Behance case study."
      ]
    },
    ar: {
      categoryLabel: "دراسة حالة UI/UX · تطبيق جوال",
      title: "تطبيق MySalam — دراسة حالة UI/UX",
      org: "معسكر تصميم UI/UX المكثّف · شركة NewTech",
      role: "مصمم UI/UX",
      summary: "دراسة حالة متكاملة لتصميم تطبيق جوال تشمل تخطيط تجربة المستخدم، الإطارات السلكية، والنماذج التفاعلية المنشورة على Behance.",
      problem: "بناء تجربة تطبيق جوال مرتكزة على المستخدم من مرحلة التحليل والهيكلة حتى التصميم النهائي عالي الدقة.",
      highlights: [
        "إعداد هيكلة المعلومات وتدفقات المستخدم والإطارات السلكية (Wireframes).",
        "تصميم الشاشات النهائية والنماذج التفاعلية عبر Figma.",
        "توثيق مراحل التصميم كاملة في دراسة حالة منشورة على Behance."
      ]
    },
    stack: ["UI/UX Case Study", "Figma", "Wireframing", "Prototyping", "Mobile UI"],
    links: [{ labelEn: "View on Behance", labelAr: "عرض على Behance", url: "https://www.behance.net/gallery/245224751/MySalam-App-UIUX-Case-Study" }]
  },
  {
    id: "bookly",
    photoSrc: PROJ_IMG_BOOKLY,
    photoAlign: "center",
    num: "07",
    category: "flutter",
    year: "2025",
    en: {
      categoryLabel: "Flutter Architecture · Clean & MVVM",
      title: "Bookly App — Clean Architecture & MVVM Editions",
      org: "Advanced Flutter Engineering",
      role: "Flutter Developer",
      summary: "Two structured Flutter book-discovery apps demonstrating separation of concerns across Clean Architecture (Domain/Data/Presentation) and Bloc/Cubit + MVVM.",
      problem: "Building scalable Flutter codebases requires disciplined state management and testable architectural boundaries rather than tightly coupled widgets.",
      highlights: [
        "Clean Architecture edition with strict Domain, Data, and Presentation layers.",
        "MVVM edition utilizing Bloc & Cubit for predictable reactive state management.",
        "RESTful API integration with structured error handling and responsive book browsing UI."
      ]
    },
    ar: {
      categoryLabel: "هندسة Flutter · Clean Architecture و MVVM",
      title: "تطبيق Bookly — نسختا Clean Architecture و MVVM",
      org: "تطبيقات هندسة Flutter المتقدمة",
      role: "مطور تطبيقات Flutter",
      summary: "نسختان هندسيتان لتطبيق استعراض الكتب بـ Flutter لإظهار فصل الطبقات في Clean Architecture وإدارة الحالة بـ Bloc وCubit مع MVVM.",
      problem: "بناء تطبيقات Flutter قابلة للتوسع والاختبار يتطلب فصلاً واضحاً للطبقات وإدارة حالة منظمة بعيداً عن تداخل الكود.",
      highlights: [
        "نسخة Clean Architecture بفصل واضح لطبقات Domain وData وPresentation.",
        "نسخة MVVM مع Bloc وCubit لإدارة الحالة بشكل مستقر ومنظم.",
        "دمج REST APIs مع معالجة الأخطاء وواجهة استعراض كتب متجاوبة."
      ]
    },
    stack: ["Flutter", "Clean Architecture", "Bloc / Cubit", "MVVM", "REST API"],
    links: [
      { labelEn: "Clean Arch Repo", labelAr: "مستودع Clean Arch", url: "https://github.com/HamzaAlwajeeh/Clean-Architecture-Bookly-App" },
      { labelEn: "MVVM Repo", labelAr: "مستودع MVVM", url: "https://github.com/HamzaAlwajeeh/Bookly-App" }
    ],
    visual: `
      <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="28" y="20" width="166" height="140" rx="12" fill="#FFFFFF" stroke="#D8D4C9"/>
        <rect x="44" y="34" width="134" height="30" rx="7" fill="#EFF6FF" stroke="#BFDBFE"/>
        <rect x="56" y="46" width="74" height="7" rx="3" fill="#1D4ED8"/>
        <rect x="44" y="74" width="134" height="30" rx="7" fill="#F8FAFC" stroke="#E5E7EB"/>
        <rect x="56" y="86" width="60" height="7" rx="3" fill="#0F172A"/>
        <rect x="44" y="114" width="134" height="30" rx="7" fill="#F8FAFC" stroke="#E5E7EB"/>
        <rect x="56" y="126" width="84" height="7" rx="3" fill="#475569"/>
        <rect x="214" y="20" width="178" height="140" rx="12" fill="#FFFFFF" stroke="#D8D4C9"/>
        <rect x="230" y="34" width="44" height="62" rx="6" fill="#1D4ED8"/>
        <rect x="282" y="34" width="44" height="62" rx="6" fill="#BFDBFE"/>
        <rect x="334" y="34" width="42" height="62" rx="6" fill="#E2E8F0"/>
        <rect x="230" y="110" width="146" height="12" rx="4" fill="#F1F5F9"/>
        <rect x="230" y="130" width="106" height="12" rx="4" fill="#F1F5F9"/>
      </svg>`
  }
];

const EXPERIENCE = [
  {
    en: {
      date: "2026 – Present", badge: "Leadership",
      role: "Team Leader, System Analyst & UI/UX Designer",
      org: "HAS Technologies — Software Solutions & IT",
      desc: "Lead the HAS Technologies engineering & design team. Signed a formal partnership contract with Wadi Al Ain Social Development Org. (Nov 25, 2026) to build Phase 1 (13 interfaces) of their electronic file management, user management, and cloud storage platform."
    },
    ar: {
      date: "2026 – الآن", badge: "قيادة فريق",
      role: "قائد الفريق، محلل نظم ومصمم UI/UX",
      org: "HAS Technologies — للحلول البرمجية وتقنية المعلومات",
      desc: "قيادة فريق HAS Technologies وتولّي تحليل الأنظمة وتصميم واجهات وتجربة المستخدم. توقيع عقد شراكة وتطوير برمجي مع مؤسسة وادي العين للتنمية الاجتماعية لتنفيذ المرحلة الأولى (13 واجهة) من منصة إدارة الملفات والمستخدمين والتخزين السحابي."
    }
  },
  {
    en: {
      date: "Sep 2026 – Present", badge: "Part-time",
      role: "Teaching Assistant", org: "Al-Rayan University",
      desc: "Deliver theoretical and practical lectures, mentoring and supporting 170+ university students."
    },
    ar: {
      date: "سبتمبر 2026 – الآن", badge: "دوام جزئي",
      role: "معيد جامعي (Teaching Assistant)", org: "جامعة الريان",
      desc: "تقديم المحاضرات النظرية والتطبيقية ودعم وتوجيه أكثر من 170 طالباً جامعياً."
    }
  },
  {
    en: {
      date: "Jul 2026 – Present", badge: "Part-time",
      role: "Project Coordinator & UI/UX Designer", org: "HireMe — AI-Powered Hiring Platform",
      desc: "Coordinate team tasks and project execution while designing user interfaces for an AI-powered recruitment platform.",
      linkText: "View HireMe Live Demo ↗", linkUrl: "https://shiny-twilight-82eceb.netlify.app/"
    },
    ar: {
      date: "يوليو 2026 – الآن", badge: "دوام جزئي",
      role: "منسّق مشروع ومصمم UI/UX", org: "HireMe — منصة توظيف بالذكاء الاصطناعي",
      desc: "تنسيق مهام الفريق ومتابعة تنفيذ المشروع بالتوازي مع تصميم واجهات منصة التوظيف الذكية.",
      linkText: "معاينة منصة HireMe ↗", linkUrl: "https://shiny-twilight-82eceb.netlify.app/"
    }
  },
  {
    en: {
      date: "Jun 2026 – Jul 2026", badge: "Freelance",
      role: "UI/UX Designer", org: "Sio",
      desc: "Designed e-commerce user interfaces and user flows using Figma, focusing on usability and visual consistency.",
      linkText: "View Sio Figma Prototype ↗", linkUrl: "https://www.figma.com/proto/mfb49q9BqXhrbNxgFSGUVT/SIO?node-id=2-4&t=9MXLilN2nBcYKjwG-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A4"
    },
    ar: {
      date: "يونيو 2026 – يوليو 2026", badge: "عمل حر",
      role: "مصمم واجهات وتجربة مستخدم (UI/UX)", org: "Sio",
      desc: "تصميم واجهات وتدفقات متجر إلكتروني باستخدام Figma مع التركيز على سهولة الاستخدام والاتساق البصري.",
      linkText: "عرض التصميم (Prototype) ↗", linkUrl: "https://www.figma.com/proto/mfb49q9BqXhrbNxgFSGUVT/SIO?node-id=2-4&t=9MXLilN2nBcYKjwG-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A4"
    }
  },
  {
    en: {
      date: "Feb 2026 – Apr 2026", badge: "Remote · Freelance",
      role: "Freelance Flutter Developer", org: "Bazar 4Tech",
      desc: "Developed and updated UI components for an e-commerce platform and its Vendor App; collaborated with clients to turn requirements into features using Flutter, Bloc, and RESTful APIs."
    },
    ar: {
      date: "فبراير 2026 – أبريل 2026", badge: "عن بُعد · عمل حر",
      role: "مطور تطبيقات Flutter مستقل", org: "Bazar 4Tech",
      desc: "تطوير وتحديث مكونات الواجهة لمنصة تجارة إلكترونية وتطبيق التجّار (Vendor App)، وتحويل متطلبات العملاء إلى مزايا فعلية باستخدام Flutter وBloc وRESTful APIs."
    }
  }
];

const EDUCATION = [
  {
    en: {
      date: "Sep 2022 – Jun 2026", badge: "University Degree",
      role: "Bachelor of Information Technology", org: "Al-Rayan University · Yemen-Hadramaut",
      desc: "Graduated with a B.Sc. in Information Technology, specializing in mobile software engineering, system analysis, and UI/UX design.",
      gpa: "Cumulative GPA: 96.20%"
    },
    ar: {
      date: "سبتمبر 2022 – يونيو 2026", badge: "التعليم الجامعي",
      role: "بكالوريوس تقنية المعلومات (IT)", org: "جامعة الريان · حضرموت، اليمن",
      desc: "إتمام درجة البكالوريوس في تقنية المعلومات مع التركيز على هندسة تطبيقات الموبايل، تحليل النظم، وتصميم تجربة وواجهات المستخدم.",
      gpa: "المعدل التراكمي (GPA): 96.20%"
    }
  },
  {
    en: {
      date: "2021 – 2022", badge: "Secondary Education",
      role: "High School Certificate", org: "Bin Shehab Secondary School · Hadramaut, Yemen",
      desc: "Completed secondary education with strong foundations in mathematics, computer science, and analytical problem-solving."
    },
    ar: {
      date: "2021 – 2022", badge: "الثانوية العامة",
      role: "شهادة الثانوية العامة", org: "ثانوية بن شهاب · حضرموت، اليمن",
      desc: "إتمام المرحلة الثانوية بتأسيس قوي في الرياضيات وعلوم الحاسوب وحل المشكلات."
    }
  }
];


const VISUAL_CERTS = [
  {
    id: "cert-01",
    img: "assets/cert-01.jpg",
    filename: "Hamza_Alwajeeh_Cyber_Threat_Defense_2024.jpg",
    dateSort: "2024-01-24",
    en: {
      date: "24 Jan 2024",
      issuer: "Arab Guidance Center for Cybersecurity & Yemeni ICT Syndicate",
      title: "Cyber Threat Defense & Digital Awareness",
      meta: "5 Days · 10 Training Hours · Code: 12250",
      desc: "Completed with distinction in Information Technology covering cyber threat defense and digital security awareness."
    },
    ar: {
      date: "24 يناير 2024",
      issuer: "المركز العربي الإرشادي للأمن السيبراني ونقابة تكنولوجيا المعلومات اليمنية",
      title: "التصدي للتهديدات السيبرانية وتعزيز الوعي الرقمي",
      meta: "5 أيام · 10 ساعات تدريبية · رمز: 12250",
      desc: "إتمام الدورة بنجاح مع التميّز في مجال تقنية المعلومات والتصدي للتهديدات السيبرانية."
    }
  },
  {
    id: "cert-02",
    img: "assets/cert-02.jpg",
    filename: "Hamza_Alwajeeh_Ethical_Hacking_Diploma_2024.jpg",
    dateSort: "2024-09-14",
    en: {
      date: "14 Sep 2024",
      issuer: "Arab Guidance Center for Cybersecurity & Yemeni ICT Syndicate",
      title: "Ethical Hacking Diploma",
      meta: "30 Days · 60 Training Hours · With Distinction",
      desc: "Intensive 60-hour diploma in Ethical Hacking and Information Technology security practices completed with distinction."
    },
    ar: {
      date: "14 سبتمبر 2024",
      issuer: "المركز العربي الإرشادي للأمن السيبراني ونقابة تكنولوجيا المعلومات اليمنية",
      title: "دبلوم الهاكر الأخلاقي (Ethical Hacking Diploma)",
      meta: "30 يوماً · 60 ساعة تدريبية · بتقدير تميّز",
      desc: "إتمام دبلوم تدريبي مكثّف لمدة 60 ساعة بنجاح مع التميّز في مجال أمن المعلومات."
    }
  },
  {
    id: "cert-03",
    img: "assets/cert-03.jpg",
    filename: "Hamza_Alwajeeh_Agentic_AI_NMKKN_2025.jpg",
    dateSort: "2025-07-29",
    en: {
      date: "29 Jul 2025",
      issuer: "NMKKN Platform",
      title: "Agentic AI — AI That Thinks, Plans & Executes",
      meta: "1 Training Hour · Online Course",
      desc: "Hands-on session exploring autonomous Agentic AI workflows, planning loops, and practical execution."
    },
    ar: {
      date: "29 يوليو 2025",
      issuer: "منصة نمكّن (NMKKN)",
      title: "Agentic AI — الذكاء الاصطناعي اللي يفكّر ويخطّط وينفّذ",
      meta: "ساعة تدريبية · شهادة حضور",
      desc: "دورة تطبيقية حول مفاهيم وكلاء الذكاء الاصطناعي وتخطيط المهام وتنفيذها."
    }
  },
  {
    id: "cert-04",
    img: "assets/cert-04.jpg",
    filename: "Hamza_Alwajeeh_Software_Engineering_Success_2025.jpg",
    dateSort: "2025-12-25",
    en: {
      date: "25 Dec 2025",
      issuer: "Hadhramaut Foundation – Human Development & DevZone",
      title: "Software Engineering Success: Core Competencies & Mindset",
      meta: "4 Training Hours · Mukalla, Hadhramaut",
      desc: "Participated in the DevZone seminar focused on core software engineering competencies and professional engineering mindset."
    },
    ar: {
      date: "25 ديسمبر 2025",
      issuer: "مؤسسة حضرموت تنمية بشرية · DevZone",
      title: "نجاح هندسة البرمجيات: الكفاءات الأساسية والعقلية المهنية",
      meta: "4 ساعات تدريبية · المكلا، حضرموت",
      desc: "المشاركة الكاملة في ندوة DevZone حول المهارات الجوهرية وبناء العقلية الاحترافية في هندسة البرمجيات."
    }
  },
  {
    id: "cert-05",
    img: "assets/cert-05.jpg",
    filename: "Hamza_Alwajeeh_AI_for_Students_DevZone_2026.jpg",
    dateSort: "2026-01-11",
    en: {
      date: "11 Jan 2026",
      issuer: "Hadhramaut Foundation – Human Development & DevZone",
      title: "Artificial Intelligence for Students: Applied Solutions & Careers",
      meta: "4 Training Hours · Mukalla, Hadhramaut",
      desc: "Seminar exploring applied AI solutions, real-world tooling, and career pathways in modern technology."
    },
    ar: {
      date: "11 يناير 2026",
      issuer: "مؤسسة حضرموت تنمية بشرية · DevZone",
      title: "الذكاء الاصطناعي للطلاب: الحلول التطبيقية والمسارات المهنية",
      meta: "4 ساعات تدريبية · المكلا، حضرموت",
      desc: "ندوة متخصصة حول التطبيقات العملية للذكاء الاصطناعي وبناء المسارات المهنية التقنية."
    }
  },
  {
    id: "cert-06",
    img: "assets/cert-06.jpg",
    filename: "Hamza_Alwajeeh_Cybersecurity_Businesses_2026.jpg",
    dateSort: "2026-01-24",
    en: {
      date: "24 Jan 2026",
      issuer: "Hadhramaut Foundation – Human Development & DevZone",
      title: "Cybersecurity Challenges for Businesses: Protect Your Data",
      meta: "4 Hours · Mukalla, Hadhramaut",
      desc: "Active participation in the DevZone Salon examining modern cybersecurity challenges and business data protection."
    },
    ar: {
      date: "24 يناير 2026",
      issuer: "مؤسسة حضرموت تنمية بشرية · DevZone",
      title: "تحديات الأمن السيبراني للشركات: كيف تحمي بياناتك",
      meta: "4 ساعات · المكلا، حضرموت",
      desc: "مشاركة فاعلة في صالون DevZone حول حماية بيانات المؤسسات وتحديات الأمن السيبراني."
    }
  },
  {
    id: "cert-07",
    img: "assets/cert-07.jpg",
    filename: "Hamza_Alwajeeh_UIUX_Bootcamp_NewTech_2026.jpg",
    dateSort: "2026-03-07",
    en: {
      date: "7 Mar 2026",
      issuer: "NewTech Technical Challenge",
      title: "Intensive UI/UX Design Bootcamp Completion",
      meta: "10 Feb – 7 Mar 2026 · Capstone: MySalam App",
      desc: "Completed the intensive UI/UX Design Bootcamp within NewTech technical initiatives, delivering the MySalam mobile app case study."
    },
    ar: {
      date: "7 مارس 2026",
      issuer: "تحدي نيوتك التقني (NewTech)",
      title: "شهادة إتمام معسكر تصميم وتجربة المستخدم (UI/UX)",
      meta: "10 فبراير – 7 مارس 2026 · مشروع MySalam",
      desc: "إتمام معسكر تصميم وتجربة المستخدم (UI/UX) ضمن مبادرات نيوتك التقنية مع تقديم دراسة حالة تطبيق MySalam."
    }
  },
  {
    id: "cert-08",
    img: "assets/cert-08.jpg",
    filename: "Hamza_Alwajeeh_Word_Excel_Workshop_2026.jpg",
    dateSort: "2026-05-01",
    en: {
      date: "2026",
      issuer: "LINGUA STOCHOS",
      title: "Microsoft Word & Excel Workshop",
      meta: "Certificate of Appreciation · Productivity",
      desc: "Certificate of appreciation for attending the hands-on productivity workshop on Microsoft Word and Excel."
    },
    ar: {
      date: "2026",
      issuer: "LINGUA STOCHOS",
      title: "ورشة Microsoft Word و Excel",
      meta: "شهادة تقدير وحضور · مهارات مكتبية",
      desc: "شهادة تقدير لحضور الورشة التطبيقية في استخدام برنامجي Word وExcel بفعالية."
    }
  },
  {
    id: "cert-09",
    img: "assets/cert-09.jpg",
    filename: "Hamza_Alwajeeh_Freelance_Market_Workshop_2026.jpg",
    dateSort: "2026-06-01",
    en: {
      date: "2026",
      issuer: "LINGUA STOCHOS · Mentor Abdullah Issa",
      title: "Freelance Market Essentials Workshop",
      meta: "Certificate of Appreciation · Career Readiness",
      desc: "Certificate of appreciation for attending the Freelance Market workshop covering client acquisition and freelance workflows."
    },
    ar: {
      date: "2026",
      issuer: "LINGUA STOCHOS · م. عبدالله عيسى",
      title: "ورشة الإعداد لسوق العمل الحر (Freelance Market)",
      meta: "شهادة تقدير وحضور · جاهزية سوق العمل",
      desc: "شهادة تقدير لحضور ورشة أساسيات العمل الحر والتعامل مع العملاء وبناء المسار المستقل."
    }
  },
  {
    id: "cert-10",
    img: "assets/cert-10.jpg",
    filename: "Hamza_Alwajeeh_Figma_Motion_NMKKN_2026.jpg",
    dateSort: "2026-08-17",
    en: {
      date: "17 Aug 2026",
      issuer: "NMKKN Platform",
      title: "Animate UI Designs: Learn Figma Motion from Scratch",
      meta: "1 Training Hour · UI Motion Design",
      desc: "Completed training on bringing UI designs to life using Figma Motion animation techniques and micro-interactions."
    },
    ar: {
      date: "17 أغسطس 2026",
      issuer: "منصة نمكّن (NMKKN)",
      title: "حرّك تصاميم الـ UI: تعلّم Figma Motion من الصفر",
      meta: "ساعة تدريبية · تحريك الواجهات",
      desc: "دورة متخصصة في تحريك واجهات المستخدم وبناء التفاعلات البصرية داخل Figma."
    }
  }
];

const CERTS = [
  {
    en: { metaLeft: "NewTech Company", metaRight: "2026", title: "Intensive UI/UX Design Bootcamp", desc: "10 Feb – 7 Mar · Capstone:", linkText: "MySalam App UI/UX Case Study ↗", linkUrl: "https://www.behance.net/gallery/245224751/MySalam-App-UIUX-Case-Study" },
    ar: { metaLeft: "شركة NewTech", metaRight: "2026", title: "معسكر تصميم UI/UX المكثّف", desc: "10 فبراير – 7 مارس · المشروع:", linkText: "دراسة حالة تطبيق MySalam ↗", linkUrl: "https://www.behance.net/gallery/245224751/MySalam-App-UIUX-Case-Study" }
  },
  {
    en: { metaLeft: "Eng. Tharwat Samy", metaRight: "2025 · 16h", title: "Deep Dive into Clean Architecture in Flutter", desc: "Project:", linkText: "Clean-Architecture-Bookly-App ↗", linkUrl: "https://github.com/HamzaAlwajeeh/Clean-Architecture-Bookly-App" },
    ar: { metaLeft: "م. ثروت سامي", metaRight: "2025 · 16 ساعة", title: "التعمّق في Clean Architecture في Flutter", desc: "المشروع:", linkText: "Clean-Architecture-Bookly-App ↗", linkUrl: "https://github.com/HamzaAlwajeeh/Clean-Architecture-Bookly-App" }
  },
  {
    en: { metaLeft: "Eng. Tharwat Samy", metaRight: "2025 · 16h", title: "Flutter Advanced: Bloc & MVVM Pattern", desc: "Project:", linkText: "MVVM-Bookly-App ↗", linkUrl: "https://github.com/HamzaAlwajeeh/Bookly-App" },
    ar: { metaLeft: "م. ثروت سامي", metaRight: "2025 · 16 ساعة", title: "Flutter المتقدم: Bloc ونمط MVVM", desc: "المشروع:", linkText: "MVVM-Bookly-App ↗", linkUrl: "https://github.com/HamzaAlwajeeh/Bookly-App" }
  },
  {
    en: { metaLeft: "Eng. Tharwat Samy & 2026 Workshops", metaRight: "2025–2026", title: "Complete Flutter & Dart (53h 55m) + Workshops", desc: "Workshops: Agentic AI (NMKKN), Freelance Market Essentials & MS Word/Excel (LINGUA STOCHOS)." },
    ar: { metaLeft: "م. ثروت سامي وورش 2026", metaRight: "2025–2026", title: "دورة Flutter & Dart الشاملة (53 ساعة و55 دقيقة) + ورش عمل", desc: "ورش 2026: الذكاء الاصطناعي الوكيلي (NMKKN)، أساسيات العمل الحر، وWord & Excel (LINGUA STOCHOS)." }
  }
];

const TOOLS_ROW_1 = [
  { name: "Flutter", icon: `<svg viewBox="0 0 24 24" fill="#02569B"><path d="M14.31 2L4 12.31l3.18 3.18L20.67 2h-6.36zm0 9.54L8.77 17.08l3.18 3.18L14.31 22h6.36l-5.54-5.54 5.54-4.92h-6.36z"/></svg>` },
  { name: "Dart", icon: `<svg viewBox="0 0 24 24" fill="#0175C2"><path d="M5.5 6.5L13.5 3l6.5 6.5-2.5 9-9 2.5L3 14.5l2.5-8z" fill="#0175C2"/><path d="M6.5 6.5h9l4.5 4.5-6.5 6.5-7-7v-4z" fill="#29B6F6"/></svg>` },
  { name: "Figma", icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6z" fill="#F24E1E"/><path d="M12 3h3.5a3 3 0 1 1 0 6H12V3z" fill="#FF7262"/><path d="M12 9h3.5a3 3 0 1 1 0 6H12V9z" fill="#1ABCFE"/><path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6z" fill="#A259FF"/><path d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" fill="#0ACF83"/></svg>` },
  { name: "Bloc / Cubit", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" stroke-width="2"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>` },
  { name: "Clean Architecture", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#0F766E" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="#0F766E"/></svg>` },
  { name: "MVVM Pattern", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2"><rect x="3" y="4" width="18" height="4" rx="1.5"/><rect x="3" y="10" width="18" height="4" rx="1.5"/><rect x="3" y="16" width="18" height="4" rx="1.5"/></svg>` },
  { name: "RESTful APIs", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2"><path d="M8 9l-3 3 3 3"/><path d="M16 9l3 3-3 3"/><line x1="14" y1="6" x2="10" y2="18"/></svg>` },
  { name: "Provider", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><line x1="8.3" y1="10.9" x2="15.7" y2="7.1"/><line x1="8.3" y1="13.1" x2="15.7" y2="16.9"/></svg>` }
];

const TOOLS_ROW_2 = [
  { name: "Android & iOS", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="3"/><line x1="11" y1="18" x2="13" y2="18"/></svg>` },
  { name: "Git", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#F05032" stroke-width="2"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5v7M8.5 6h3a4 4 0 0 1 4 4v-.5"/></svg>` },
  { name: "GitHub", icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.02c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>` },
  { name: "VS Code", icon: `<svg viewBox="0 0 24 24" fill="#007ACC"><path d="M17.5 2L9 10.2 4.5 6.8 2 8.2v7.6l2.5 1.4L9 13.8 17.5 22l4.5-2.1V4.1L17.5 2zm0 4.5v11L11.8 12l5.7-5.5z"/></svg>` },
  { name: "Android Studio", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#3DDC84" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M6 21l4.5-9M18 21l-4.5-9M7.5 17h9"/></svg>` },
  { name: "Postman", icon: `<svg viewBox="0 0 24 24" fill="#FF6C37"><circle cx="12" cy="12" r="9"/><path d="M9 15l6-6m0 0h-4m4 0v4" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>` },
  { name: "System Analysis", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="8.5" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v2h11v-2M12 12v2"/></svg>` },
  { name: "UI/UX & Prototyping", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#0F766E" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2.5"/><line x1="3" y1="9" x2="21" y2="9"/><circle cx="7" cy="6.5" r="0.8" fill="#0F766E"/><circle cx="10" cy="6.5" r="0.8" fill="#0F766E"/></svg>` }
];

const I18N = {
  en: {
    brandName: "Hamza Alwajeeh",
    navAbout: "About",
    navWork: "Work",
    navExp: "Experience",
    navCap: "Skills",
    navContact: "Contact",
    navCv: "Download CV",
    cmdQuick: "Quick Menu",
    langBtn: "عربي",
    status: "Team Leader at HAS Technologies · Hadramaut, Yemen",
    heroGreeting: "Hi, I'm",
    heroName: "Hamza Alwajeeh",
    passRole: "Team Leader · System Analyst · UI/UX",
    rolePrefix: "I work as a ",
    heroHeadline: 'Crafting mobile apps & <span class="serif-word">human-centered</span> interfaces.',
    portraitSub: "Flutter & UI/UX · HAS Technologies",
    heroLead: "Building cross-platform Flutter applications, designing intuitive Figma interfaces, and leading software teams at HAS Technologies.",
    ctaWork: "Explore Selected Work",
    ctaCv: "Download CV (PDF)",
    ctaCopy: "Copy Email",
    proof1Lbl: "University students taught",
    proof2Lbl: "Team members led (SDLC)",
    proof3Lbl: "Projects & case studies",
    bento1Kicker: "About & Leadership",
    bento1Title: "Design thinking backed by production Flutter engineering.",
    bento1Desc: "As Team Leader, System Analyst & UI/UX Designer at HAS Technologies, I bridge organizational requirements, Figma design systems, and scalable Flutter codebases.",
    bento2Kicker: "Local Time · Hadramaut",
    bento2Sub: "Yemen (UTC+3) · Open for remote collaboration",
    bento3Kicker: "Academic Distinction",
    bento3Sub: "B.Sc. Information Technology · Al-Rayan University (2026)",
    bento4Kicker: "How I Deliver",
    bento4Title: "From system analysis to shipped mobile product",
    step1: "Analysis & Figma",
    step2: "Flutter Clean Arch",
    step3: "SDLC & Delivery",
    workEyebrow: "01 / Selected Work",
    workTitle: "Projects & Case Studies",
    workSub: "Click any project to explore its full details.",
    filterAll: "All (7)",
    filterFlutter: "Flutter Apps",
    filterUiux: "UI/UX Design",
    filterFull: "Full Product",
    viewCards: "Cards",
    viewIndex: "Index",
    readCase: "View Details →",
    hoverCase: "View Details ↗",
    backPortfolio: "← Back to Portfolio",
    metaRole: "ROLE",
    metaOrg: "ORGANIZATION",
    metaYear: "YEAR",
    caseProblem: "Context & Challenge",
    caseHighlights: "Deliverables & Architecture",
    caseNextLabel: "NEXT PROJECT",
    expEyebrow: "02 / Experience",
    expTitle: "Work Experience",
    expSub: "Software leadership, university teaching, freelance Flutter development, and UI/UX design.",
    eduEyebrow: "03 / Education",
    eduTitle: "Education",
    eduSub: "Academic foundation in Information Technology with top-tier honors.",
    capEyebrow: "04 / Expertise",
    capTitle: "Tools & Certifications",
    capSub: "Drag or hover the tool strips below to explore my engineering and design stack.",
    certsEyebrow: "05 / Credentials",
    certsTitle: "Certificates & Workshops",
    certsSub: "Ordered chronologically from newest to oldest. Click any certificate to inspect details or download it.",
    certViewDetails: "Inspect & Download →",
    certDownloadBtn: "Download Certificate",
    contactEyebrow: "06 / Contact",
    contactTitle: "Let's build something clear and dependable.",
    contactSub: "Open to Flutter development, UI/UX design, and software partnerships — remotely or in Hadramaut.",
    lblEmail: "EMAIL (CLICK TO COPY)",
    lblPhone: "PHONE · YEMEN",
    lblGithub: "GITHUB",
    lblLinkedin: "LINKEDIN",
    formName: "Your Name",
    formEmail: "Your Email",
    formMsg: "Project or Opportunity Details",
    formSend: "Compose Email",
    phName: "e.g. Tariq / Recruiting Team",
    phEmail: "name@company.com",
    phMsg: "Tell me about the app, timeline, or role...",
    footerHeadline: "Have a mobile product or interface in mind?",
    footerNavHead: "Navigation",
    footerSocialHead: "Connect",
    footerRole: "Team Leader at HAS Technologies · Flutter Developer & UI/UX Designer.",
    footerCopy: "© 2026 Hamza Alwajeeh · HAS Technologies",
    footerLoc: "Hadramaut, Yemen",
    cmdPlaceholder: "Search projects or quick actions...",
    toastCopied: "Email copied: ha20mza60@gmail.com",
    toastCv: "Downloading Hamza Alwajeeh CV (PDF)…",
    toastMail: "Opening your email client…"
  },
  ar: {
    brandName: "حمزة الوجيه",
    navAbout: "عني",
    navWork: "الأعمال",
    navExp: "الخبرات",
    navCap: "المهارات",
    navContact: "تواصل",
    navCv: "تحميل السيرة",
    cmdQuick: "قائمة سريعة",
    langBtn: "EN",
    status: "قائد فريق HAS Technologies · حضرموت، اليمن",
    heroGreeting: "مرحباً، أنا",
    heroName: "حمزة الوجيه",
    passRole: "قائد فريق · محلل نظم · UI/UX",
    rolePrefix: "أعمل كـ ",
    heroHeadline: 'أصمّم وأبني تطبيقات جوال و<span class="serif-word">تجارب رقمية</span> متقنة.',
    portraitSub: "Flutter و UI/UX · HAS Technologies",
    heroLead: "أطوّر تطبيقات Flutter متعددة المنصات، وأصمّم واجهات وتجارب مستخدم عبر Figma، وأقود فريق HAS Technologies للحلول البرمجية وتقنية المعلومات.",
    ctaWork: "استعراض الأعمال",
    ctaCv: "تحميل السيرة الذاتية (PDF)",
    ctaCopy: "نسخ البريد",
    proof1Lbl: "طالب جامعي في التدريس",
    proof2Lbl: "أعضاء فريق تحت قيادتي",
    proof3Lbl: "مشاريع ودراسات حالة",
    bento1Kicker: "عني والقيادة",
    bento1Title: "تفكير تصميمي مدعوم بهندسة تطبيقات Flutter فعلية.",
    bento1Desc: "بصفتي قائد فريق ومحلل نظم ومصمم UI/UX في HAS Technologies، أربط بين تحليل متطلبات الجهات وأنظمة Figma وبناء تطبيقات Flutter قابلة للتوسع.",
    bento2Kicker: "التوقيت المحلي · حضرموت",
    bento2Sub: "اليمن (UTC+3) · متاح للتعاون عن بُعد",
    bento3Kicker: "التميّز الأكاديمي",
    bento3Sub: "بكالوريوس تقنية معلومات · جامعة الريان (2026)",
    bento4Kicker: "منهجية العمل",
    bento4Title: "من تحليل النظام حتى إطلاق التطبيق",
    step1: "التحليل و Figma",
    step2: "هندسة Flutter",
    step3: "قيادة التسليم",
    workEyebrow: "01 / مختارات الأعمال",
    workTitle: "المشاريع ودراسات الحالة",
    workSub: "اضغط على أي مشروع لاستعراض تفاصيله الكاملة.",
    filterAll: "الكل (7)",
    filterFlutter: "تطبيقات Flutter",
    filterUiux: "تصميم UI/UX",
    filterFull: "منتج متكامل",
    viewCards: "بطاقات",
    viewIndex: "فهرس",
    readCase: "عرض التفاصيل ←",
    hoverCase: "عرض التفاصيل ↗",
    backPortfolio: "→ العودة إلى البورتفوليو",
    metaRole: "الدور",
    metaOrg: "الجهة / المشروع",
    metaYear: "السنة",
    caseProblem: "السياق والتحدي",
    caseHighlights: "أبرز الإنجازات والمعمارية",
    caseNextLabel: "المشروع التالي",
    expEyebrow: "02 / الخبرات",
    expTitle: "الخبرات العملية",
    expSub: "قيادة فريق برمجي، تدريس جامعي، تطوير Flutter عن بُعد، وتصميم واجهات المستخدم.",
    eduEyebrow: "03 / التعليم",
    eduTitle: "التعليم والمؤهل الأكاديمي",
    eduSub: "التأهيل الأكاديمي في تقنية المعلومات بتقدير امتياز.",
    capEyebrow: "04 / المهارات والتأهيل",
    capTitle: "الأدوات والشهادات",
    capSub: "اسحب شريط الأدوات أفقياً أو مرّر فوقه لاستعراض التقنيات والأدوات التي أعمل بها.",
    certsEyebrow: "05 / الشهادات",
    certsTitle: "الشهادات والورش التدريبية",
    certsSub: "مرتّبة زمنياً من الأحدث إلى الأقدم. اضغط على أي شهادة لعرض تفاصيلها أو تحميلها.",
    certViewDetails: "عرض التفاصيل والتحميل ←",
    certDownloadBtn: "تحميل الشهادة",
    contactEyebrow: "06 / التواصل",
    contactTitle: "هل لديك تطبيق أو واجهة تريد بناءها بإتقان؟",
    contactSub: "متاح لفرص العمل والتعاون في تطوير تطبيقات Flutter وتصميم UI/UX وشراكات التطوير عن بُعد أو في حضرموت.",
    lblEmail: "البريد الإلكتروني (اضغط للنسخ)",
    lblPhone: "الهاتف · اليمن",
    lblGithub: "جيت هاب",
    lblLinkedin: "لينكد إن",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formMsg: "تفاصيل المشروع أو الفرصة",
    formSend: "إرسال عبر البريد",
    phName: "مثال: طارق / فريق التوظيف",
    phEmail: "name@company.com",
    phMsg: "شاركني تفاصيل التطبيق أو الوظيفة والجدول الزمني...",
    footerHeadline: "هل لديك فكرة تطبيق أو واجهة تريد تنفيذها بإتقان؟",
    footerNavHead: "الأقسام",
    footerSocialHead: "التواصل",
    footerRole: "قائد فريق HAS Technologies · مطور Flutter ومصمم UI/UX.",
    footerCopy: "© 2026 حمزة الوجيه · HAS Technologies",
    footerLoc: "حضرموت، اليمن",
    cmdPlaceholder: "ابحث عن مشروع أو إجراء سريع...",
    toastCopied: "تم نسخ البريد: ha20mza60@gmail.com",
    toastCv: "جاري تحميل السيرة الذاتية (PDF)…",
    toastMail: "جاري فتح تطبيق البريد…"
  }
};

const TYPEWRITER_ROLES = {
  en: [{ text: "Flutter Developer", cls: "role-flutter" }, { text: "UI/UX Designer", cls: "role-uiux" }],
  ar: [{ text: "مطور تطبيقات Flutter", cls: "role-flutter" }, { text: "مصمم واجهات UI/UX", cls: "role-uiux" }]
};

const ICON_MOON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const ICON_SUN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

let currentLang = "en";
let currentTheme = "light";
let currentFilter = "all";
let currentViewMode = "cards";
let activeCaseId = null;
let toastTimer = null;
let twTimer = null;
let twRoleIdx = 0, twCharIdx = 0, twDeleting = false;
let revealObserver = null;
let counterObserver = null;
let counterRafIds = [];
let marqueeRafIds = [];

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function updateThemeIcon() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.innerHTML = currentTheme === "dark" ? ICON_SUN : ICON_MOON;
  btn.setAttribute("aria-label", currentTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode");
}

function applyThemeState(theme) {
  currentTheme = theme;
  if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
  updateThemeIcon();
  try { localStorage.setItem("ha_portfolio_theme", theme); } catch (e) {}
}

function toggleThemeWithRipple() {
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  const btn = document.getElementById("themeToggle");
  const rect = btn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const maxRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const transition = document.startViewTransition(() => applyThemeState(nextTheme));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`] },
        { duration: 620, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  } else {
    const ripple = document.createElement("div");
    ripple.className = "theme-ripple-fallback";
    const size = maxRadius * 2;
    ripple.style.width = size + "px"; ripple.style.height = size + "px";
    ripple.style.left = x + "px"; ripple.style.top = y + "px";
    ripple.style.background = nextTheme === "dark" ? "#0B0D12" : "#FFFFFF";
    document.body.appendChild(ripple);
    requestAnimationFrame(() => { ripple.style.transform = "translate(-50%, -50%) scale(1)"; });
    setTimeout(() => {
      applyThemeState(nextTheme);
      ripple.style.opacity = "0";
      setTimeout(() => ripple.remove(), 260);
    }, 420);
  }
}

function copyEmail() {
  const email = PROFILE.email;
  const done = () => showToast(I18N[currentLang].toastCopied);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(done).catch(() => fallbackCopy(email, done));
  } else fallbackCopy(email, done);
}

function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta); cb();
}

function downloadCV() {
  showToast(I18N[currentLang].toastCv);
  if (EMBEDDED_CV_B64 && EMBEDDED_CV_B64 !== "__CV_B64_PLACEHOLDER__") {
    try {
      const bin = atob(EMBEDDED_CV_B64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url; a.download = PROFILE.cvFilename;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      return;
    } catch (e) {}
  }
  const a = document.createElement("a");
  a.href = PROFILE.cvPath; a.download = PROFILE.cvFilename;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
}

/* ---------- Typewriter ---------- */
function startTypewriter() {
  clearTimeout(twTimer); twRoleIdx = 0; twCharIdx = 0; twDeleting = false; tickTypewriter();
}
function tickTypewriter() {
  const el = document.getElementById("typewriterText");
  if (!el) return;
  const roles = TYPEWRITER_ROLES[currentLang];
  const item = roles[twRoleIdx % roles.length];
  el.className = "typewriter-text " + item.cls;
  if (!twDeleting) {
    twCharIdx++; el.textContent = item.text.slice(0, twCharIdx);
    if (twCharIdx >= item.text.length) { twDeleting = true; twTimer = setTimeout(tickTypewriter, 1750); return; }
    twTimer = setTimeout(tickTypewriter, 72);
  } else {
    twCharIdx--; el.textContent = item.text.slice(0, twCharIdx);
    if (twCharIdx <= 0) { twDeleting = false; twRoleIdx = (twRoleIdx + 1) % roles.length; twTimer = setTimeout(tickTypewriter, 320); return; }
    twTimer = setTimeout(tickTypewriter, 42);
  }
}

/* ---------- Counters (1 -> target when scrolled into view) ---------- */
function formatCountValue(val, hasPlus) {
  if (!hasPlus) return String(val);
  return currentLang === "ar" ? `+${val}` : `${val}+`;
}
function resetCountersToOne() {
  counterRafIds.forEach(id => cancelAnimationFrame(id)); counterRafIds = [];
  document.querySelectorAll("[data-count-target]").forEach(el => {
    el.classList.remove("count-done");
    el.textContent = formatCountValue(1, el.getAttribute("data-count-plus") === "true");
  });
}
function animateCounters() {
  counterRafIds.forEach(id => cancelAnimationFrame(id)); counterRafIds = [];
  document.querySelectorAll("[data-count-target]").forEach((el, idx) => {
    const target = parseInt(el.getAttribute("data-count-target"), 10) || 1;
    const hasPlus = el.getAttribute("data-count-plus") === "true";
    const duration = target > 20 ? 1850 : 1250;
    el.classList.remove("count-done");
    el.textContent = formatCountValue(1, hasPlus);
    setTimeout(() => {
      const startTime = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = Math.max(1, Math.round(1 + (target - 1) * eased));
        el.textContent = formatCountValue(cur, hasPlus);
        if (p < 1) counterRafIds.push(requestAnimationFrame(tick));
        else {
          el.textContent = formatCountValue(target, hasPlus);
          el.classList.add("count-done");
          setTimeout(() => el.classList.remove("count-done"), 340);
        }
      }
      counterRafIds.push(requestAnimationFrame(tick));
    }, idx * 160);
  });
}
function initCounterObserver() {
  if (counterObserver) counterObserver.disconnect();
  const strip = document.querySelector(".proof-strip");
  if (!strip) return;
  resetCountersToOne();
  if (!("IntersectionObserver" in window)) { animateCounters(); return; }
  counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        strip.classList.add("is-visible");
        animateCounters();
        counterObserver.unobserve(strip);
      }
    });
  }, { threshold: 0.45 });
  counterObserver.observe(strip);
}

/* ---------- Blur-Up Reveal Observer ---------- */
function initRevealObserver() {
  if (revealObserver) revealObserver.disconnect();
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("is-visible")); return; }
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
  els.forEach(el => {
    if (el.classList.contains("is-visible")) return;
    if (el.classList.contains("proof-strip")) { revealObserver.observe(el); return; }
    if (el.closest(".hero")) requestAnimationFrame(() => el.classList.add("is-visible"));
    else revealObserver.observe(el);
  });
}

/* ---------- Projects Render (Cards or Editorial Index) ---------- */
function renderProjects() {
  const wrap = document.getElementById("projectsContainer");
  if (!wrap) return;
  const filtered = currentFilter === "all" ? PROJECTS : PROJECTS.filter(p => p.category === currentFilter);
  const dict = I18N[currentLang];

  if (currentViewMode === "index") {
    wrap.className = "projects-index";
    wrap.innerHTML = filtered.map(p => {
      const t = p[currentLang];
      return `
        <div class="index-row reveal" data-open-case="${p.id}">
          <span class="index-num">${p.num}</span>
          <span class="index-title">${t.title}</span>
          <span class="index-cat">${t.categoryLabel}</span>
          <span class="index-year">${p.year}</span>
          <span class="index-action">${dict.readCase}</span>
        </div>
      `;
    }).join("");
  } else {
    wrap.className = "projects-grid";
    wrap.innerHTML = filtered.map((p, idx) => {
      const t = p[currentLang];
      const badgeCls = p.category === "uiux" ? "cat-badge cat-badge-teal" : "cat-badge";
      const linksHtml = p.links.map(l => `<a class="ext-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${currentLang === "en" ? l.labelEn : l.labelAr} ↗</a>`).join("");
      const visualInner = p.photoSrc ? `<img src="${p.photoSrc}" alt="${t.title}" />` : p.visual;
      return `
        <article class="project-card reveal reveal-delay-${(idx % 2) + 1}">
          <div class="project-visual ${p.photoSrc ? ("has-photo photo-" + (p.photoAlign || "center")) : ""}" data-open-case="${p.id}">
            <span class="project-index">${p.num}</span>
            ${visualInner}
            <span class="hover-pill">${dict.hoverCase}</span>
          </div>
          <div class="project-body">
            <div class="project-top">
              <span class="${badgeCls}">${t.categoryLabel}</span>
              <span class="project-year">${p.year}</span>
            </div>
            <h3 class="project-title">${t.title}</h3>
            <p class="project-desc">${t.summary}</p>
            <div class="stack-row">${p.stack.map(s => `<span class="stack-tag">${s}</span>`).join("")}</div>
            <div class="project-footer">
              <button type="button" class="case-btn" data-open-case="${p.id}">${dict.readCase}</button>
              <div class="ext-links">${linksHtml}</div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }
  initRevealObserver();
}

/* ---------- Full Dedicated Case Study Page View ---------- */
function openCasePage(projectId) {
  const idx = PROJECTS.findIndex(p => p.id === projectId);
  if (idx === -1) return;
  activeCaseId = projectId;
  const project = PROJECTS[idx];
  const nextProj = PROJECTS[(idx + 1) % PROJECTS.length];
  const t = project[currentLang];
  const nextT = nextProj[currentLang];
  const dict = I18N[currentLang];

  const renderSwitch = () => {
    document.getElementById("homeView").style.display = "none";
    const page = document.getElementById("casePageView");
    page.classList.add("active");
    const mediaHtml = project.photoSrc
      ? `<div class="case-hero-media ${project.photoAlign === "top" ? "photo-top" : ""}"><img src="${project.photoSrc}" alt="${t.title}" /></div>`
      : `<div class="case-hero-media" style="padding:32px;display:flex;justify-content:center;">${project.visual}</div>`;

    document.getElementById("casePageBody").innerHTML = `
      <button type="button" class="case-back-btn" id="caseBackBtn">${dict.backPortfolio}</button>
      <div class="project-top" style="margin-bottom:10px;">
        <span class="cat-badge">${t.categoryLabel}</span>
        <span class="project-year">${project.num} · ${project.year}</span>
      </div>
      <h1 class="section-title" style="font-size:clamp(28px,4vw,44px);margin-bottom:12px;">${t.title}</h1>
      <p class="section-sub" style="max-width:720px;font-size:16.5px;">${t.summary}</p>
      ${mediaHtml}
      <div class="case-meta-grid">
        <div class="case-meta-item"><span>${dict.metaRole}</span><strong>${t.role}</strong></div>
        <div class="case-meta-item"><span>${dict.metaOrg}</span><strong>${t.org}</strong></div>
        <div class="case-meta-item"><span>${dict.metaYear}</span><strong>${project.year}</strong></div>
      </div>
      <div class="case-content-grid">
        <div class="case-block">
          <h3>${dict.caseProblem}</h3>
          <p style="margin:0;color:var(--ink-secondary);font-size:15px;">${t.problem}</p>
        </div>
        <div class="case-block">
          <h3>${dict.caseHighlights}</h3>
          <ul class="case-bullets">${t.highlights.map(h => `<li>${h}</li>`).join("")}</ul>
        </div>
      </div>
      ${project.gallery ? `
        <div class="screens-section">
          <div class="screens-head">
            <h3>${currentLang === "ar" ? "واجهات التطبيق (اسحب للتصفّح أفقياً)" : "App Screens Gallery (Scroll Horizontally)"}</h3>
            <div class="screens-nav-btns">
              <button type="button" class="screens-scroll-btn" id="screensPrevBtn" aria-label="Scroll Left">‹</button>
              <button type="button" class="screens-scroll-btn" id="screensNextBtn" aria-label="Scroll Right">›</button>
            </div>
          </div>
          <div class="screens-listview" id="screensListView">
            ${project.gallery.map(sc => `
              <div class="screen-card">
                <div class="screen-img-box"><img src="${sc.src}" alt="${currentLang === "ar" ? sc.ar : sc.en}" loading="lazy" /></div>
                <span class="screen-caption">${currentLang === "ar" ? sc.ar : sc.en}</span>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}
      <div class="stack-row" style="margin-bottom:24px;">${project.stack.map(s => `<span class="stack-tag">${s}</span>`).join("")}</div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        ${project.links.map(l => `<a class="btn btn-primary" href="${l.url}" target="_blank" rel="noopener noreferrer">${currentLang === "en" ? l.labelEn : l.labelAr} ↗</a>`).join("")}
      </div>
      <div class="next-case-card" data-open-case="${nextProj.id}">
        <div>
          <span class="eyebrow" style="margin-bottom:4px;">${dict.caseNextLabel} · ${nextProj.num}</span>
          <h3 style="margin:0;font-size:19px;">${nextT.title}</h3>
        </div>
        <span style="font-size:22px;color:var(--accent);">↗</span>
      </div>
    `;
    document.getElementById("caseBackBtn").addEventListener("click", closeCasePage);
    const lv = document.getElementById("screensListView");
    const pb = document.getElementById("screensPrevBtn");
    const nb = document.getElementById("screensNextBtn");
    if (lv && pb && nb) {
      pb.addEventListener("click", () => lv.scrollBy({ left: -260, behavior: "smooth" }));
      nb.addEventListener("click", () => lv.scrollBy({ left: 260, behavior: "smooth" }));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(renderSwitch);
  } else renderSwitch();
}

function closeCasePage() {
  activeCaseId = null;
  const restore = () => {
    document.getElementById("casePageView").classList.remove("active");
    document.getElementById("homeView").style.display = "block";
    initRevealObserver();
  };
  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(restore);
  } else restore();
}

/* ---------- Experience & Draggable Tools ---------- */
function renderExperience() {
  const el = document.getElementById("experienceList");
  if (!el) return;
  el.innerHTML = EXPERIENCE.map((item, idx) => {
    const t = item[currentLang];
    const gpaHtml = t.gpa ? `<div><span class="gpa-pill">★ ${t.gpa}</span></div>` : "";
    const linkHtml = t.linkUrl ? `<a class="inline-link" href="${t.linkUrl}" target="_blank" rel="noopener noreferrer">${t.linkText}</a>` : "";
    return `
      <div class="swiss-row reveal reveal-delay-${(idx % 3) + 1}">
        <div class="swiss-date">${t.date}<div><span class="badge-type">${t.badge}</span></div></div>
        <div class="swiss-content">
          <h3>${t.role}</h3>
          <span class="swiss-org">${t.org}</span>
          <p>${t.desc}</p>
          ${gpaHtml}
          ${linkHtml}
        </div>
      </div>
    `;
  }).join("");
}

function renderEducation() {
  const el = document.getElementById("educationList");
  if (!el) return;
  el.innerHTML = EDUCATION.map((item, idx) => {
    const t = item[currentLang];
    const gpaHtml = t.gpa ? `<div><span class="gpa-pill">★ ${t.gpa}</span></div>` : "";
    return `
      <div class="swiss-row reveal reveal-delay-${(idx % 3) + 1}">
        <div class="swiss-date">${t.date}<div><span class="badge-type">${t.badge}</span></div></div>
        <div class="swiss-content">
          <h3>${t.role}</h3>
          <span class="swiss-org">${t.org}</span>
          <p>${t.desc}</p>
          ${gpaHtml}
        </div>
      </div>
    `;
  }).join("");
}

function setupDraggableMarquee(viewport, speedPx) {
  let isDown = false, isHovered = false, startX = 0, scrollStart = 0;
  const half = () => viewport.scrollWidth / 2;
  if (speedPx < 0) viewport.scrollLeft = Math.max(0, half() - 10);

  viewport.addEventListener("pointerdown", e => {
    isDown = true; viewport.classList.add("dragging"); startX = e.clientX; scrollStart = viewport.scrollLeft;
    try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
  });
  viewport.addEventListener("pointermove", e => { if (isDown) viewport.scrollLeft = scrollStart - (e.clientX - startX); });
  const end = () => { isDown = false; viewport.classList.remove("dragging"); };
  viewport.addEventListener("pointerup", end);
  viewport.addEventListener("pointercancel", end);
  viewport.addEventListener("mouseenter", () => { isHovered = true; });
  viewport.addEventListener("mouseleave", () => { isHovered = false; end(); });

  function step() {
    if (!isDown && !isHovered) {
      const h = half();
      if (h > 0) {
        viewport.scrollLeft += speedPx;
        if (speedPx > 0 && viewport.scrollLeft >= h) viewport.scrollLeft -= h;
        else if (speedPx < 0 && viewport.scrollLeft <= 0) viewport.scrollLeft += h;
      }
    }
    marqueeRafIds.push(requestAnimationFrame(step));
  }
  marqueeRafIds.push(requestAnimationFrame(step));
}


function renderCertificatesGallery() {
  const grid = document.getElementById("certGalleryGrid");
  if (!grid) return;
  const dict = I18N[currentLang];
  grid.innerHTML = [...VISUAL_CERTS].reverse().map((c, idx) => {
    const t = c[currentLang];
    return `
      <article class="cert-img-card reveal reveal-delay-${(idx % 3) + 1}" data-open-cert="${c.id}">
        <div class="cert-thumb">
          <span class="cert-date-chip">${t.date}</span>
          <img src="${c.img}" alt="${t.title}" loading="lazy" />
        </div>
        <div class="cert-img-body">
          <span class="cert-issuer">${t.issuer}</span>
          <h4>${t.title}</h4>
          <span class="cert-view-hint">${dict.certViewDetails}</span>
        </div>
      </article>
    `;
  }).join("");
}

function downloadCertImage(certId) {
  const cert = VISUAL_CERTS.find(c => c.id === certId);
  if (!cert) return;
  const a = document.createElement("a");
  a.href = cert.img;
  a.download = cert.filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast(currentLang === "ar" ? "جاري تحميل الشهادة…" : "Downloading certificate…");
}

function openCertModal(certId) {
  const cert = VISUAL_CERTS.find(c => c.id === certId);
  if (!cert) return;
  const t = cert[currentLang];
  const dict = I18N[currentLang];
  document.getElementById("certModalBody").innerHTML = `
    <span class="cat-badge" style="margin-bottom:8px;display:inline-block;">${t.date}</span>
    <h3 style="margin:6px 0 4px;font-size:22px;line-height:1.3;">${t.title}</h3>
    <p style="margin:0;font-size:14px;font-weight:600;color:var(--accent);">${t.issuer}</p>
    <p style="margin:6px 0 0;font-family:var(--font-mono);font-size:12px;color:var(--ink-muted);">${t.meta}</p>
    <div class="cert-modal-img">
      <img src="${cert.img}" alt="${t.title}" />
    </div>
    <p style="margin:0 0 20px;font-size:15px;color:var(--ink-secondary);">${t.desc}</p>
    <button type="button" class="btn btn-primary" data-dl-cert="${cert.id}">${dict.certDownloadBtn} ↓</button>
  `;
  const bd = document.getElementById("certModalBackdrop");
  bd.classList.add("open");
  bd.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCertModal() {
  const bd = document.getElementById("certModalBackdrop");
  if (!bd) return;
  bd.classList.remove("open");
  bd.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderCapabilities() {
  marqueeRafIds.forEach(id => cancelAnimationFrame(id)); marqueeRafIds = [];
  const wrap = document.getElementById("toolsMarquee");
  if (wrap) {
    const buildRow = items => {
      const doubled = [...items, ...items];
      return `<div class="marquee-viewport"><div class="marquee-track">${doubled.map(t => `<div class="tool-pill"><span class="tool-icon">${t.icon}</span><span>${t.name}</span></div>`).join("")}</div></div>`;
    };
    wrap.innerHTML = buildRow(TOOLS_ROW_1) + buildRow(TOOLS_ROW_2);
    const rows = wrap.querySelectorAll(".marquee-viewport");
    if (rows[0]) setupDraggableMarquee(rows[0], 0.55);
    if (rows[1]) setupDraggableMarquee(rows[1], -0.5);
  }

}

/* ---------- Command Palette (Cmd+K) ---------- */
function renderCommandItems(query) {
  const list = document.getElementById("cmdList");
  if (!list) return;
  const q = (query || "").toLowerCase().trim();
  const actions = [
    { label: currentLang === "ar" ? "تحميل السيرة الذاتية (PDF)" : "Download CV (PDF)", tag: "ACTION", run: () => { closeCmd(); downloadCV(); } },
    { label: currentLang === "ar" ? "نسخ البريد الإلكتروني" : "Copy Email Address", tag: "ACTION", run: () => { closeCmd(); copyEmail(); } },
    { label: currentLang === "ar" ? "تبديل الوضع الليلي / النهاري" : "Toggle Dark / Light Mode", tag: "THEME", run: () => { closeCmd(); toggleThemeWithRipple(); } },
    { label: currentLang === "ar" ? "تبديل اللغة (EN / عربي)" : "Switch Language (EN / AR)", tag: "LANG", run: () => { closeCmd(); applyLanguage(currentLang === "en" ? "ar" : "en"); } },
    ...PROJECTS.map(p => ({
      label: `${p.num} — ${p[currentLang].title}`,
      tag: "PROJECT",
      run: () => { closeCmd(); openCasePage(p.id); }
    }))
  ].filter(a => !q || a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q));

  list.innerHTML = actions.map((a, i) => `
    <button type="button" class="cmd-item" data-cmd-idx="${i}">
      <span>${a.label}</span>
      <span class="cmd-tag">${a.tag}</span>
    </button>
  `).join("");

  list.querySelectorAll("[data-cmd-idx]").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = actions[parseInt(btn.getAttribute("data-cmd-idx"), 10)];
      if (item) item.run();
    });
  });
}

function openCmd() {
  const bd = document.getElementById("cmdBackdrop");
  bd.classList.add("open");
  bd.setAttribute("aria-hidden", "false");
  const inp = document.getElementById("cmdInput");
  inp.value = "";
  renderCommandItems("");
  setTimeout(() => inp.focus(), 40);
}

function closeCmd() {
  const bd = document.getElementById("cmdBackdrop");
  bd.classList.remove("open");
  bd.setAttribute("aria-hidden", "true");
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      if (key === "heroHeadline") el.innerHTML = dict[key];
      else el.textContent = dict[key];
    }
  });
  document.getElementById("senderName").placeholder = dict.phName;
  document.getElementById("senderEmail").placeholder = dict.phEmail;
  document.getElementById("senderMsg").placeholder = dict.phMsg;
  document.getElementById("cmdInput").placeholder = dict.cmdPlaceholder;

  renderProjects();
  renderExperience();
  renderEducation();
  renderCapabilities();
  renderCertificatesGallery();
  if (activeCaseId) openCasePage(activeCaseId);
  initRevealObserver();
  initCounterObserver();
  startTypewriter();
  try { localStorage.setItem("ha_portfolio_lang", lang); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    const savedLang = localStorage.getItem("ha_portfolio_lang");
    if (savedLang === "ar" || savedLang === "en") currentLang = savedLang;
    const savedTheme = localStorage.getItem("ha_portfolio_theme");
    if (savedTheme === "dark" || savedTheme === "light") currentTheme = savedTheme;
  } catch (e) {}

  applyThemeState(currentTheme);
  applyLanguage(currentLang);
  initAmbientField();
  initCardSpotlights();

  // Scroll progress + Dock Back-to-Top + Active Dock Section
  const dockTopBtn = document.getElementById("dockTopBtn");
  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    const bar = document.getElementById("scrollProgress");
    if (bar) bar.style.width = pct + "%";
    const dockEl = document.querySelector(".floating-dock");
    if (dockEl) {
      if (window.scrollY > 180) dockEl.classList.add("dock-visible");
      else dockEl.classList.remove("dock-visible");
    }
    if (dockTopBtn) {
      if (window.scrollY > 320) dockTopBtn.classList.add("visible");
      else dockTopBtn.classList.remove("visible");
    }
  }, { passive: true });

  dockTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Dock & Nav section links (close case study if open)
  document.querySelectorAll("[data-jump]").forEach(el => {
    el.addEventListener("click", e => {
      const targetId = el.getAttribute("data-jump");
      if (activeCaseId) {
        e.preventDefault();
        closeCasePage();
        setTimeout(() => {
          const target = document.getElementById(targetId);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }, 80);
      }
    });
  });

  document.getElementById("themeToggle").addEventListener("click", toggleThemeWithRipple);
  document.getElementById("langToggle").addEventListener("click", () => applyLanguage(currentLang === "en" ? "ar" : "en"));

  // Mobile drawer
  const menuBtn = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  menuBtn.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => drawer.classList.remove("open")));

  // Filter pills
  document.getElementById("filterBar").addEventListener("click", e => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    currentFilter = btn.getAttribute("data-filter");
    document.querySelectorAll("[data-filter]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects();
  });

  // View mode switch (Cards vs Index)
  document.getElementById("viewSwitch").addEventListener("click", e => {
    const btn = e.target.closest("[data-view]");
    if (!btn) return;
    currentViewMode = btn.getAttribute("data-view");
    document.querySelectorAll("[data-view]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects();
  });

  // Open full case study delegation (from projects & next project card)
  document.body.addEventListener("click", e => {
    const trigger = e.target.closest("[data-open-case]");
    if (trigger) openCasePage(trigger.getAttribute("data-open-case"));
  });

  // Command palette
  document.getElementById("cmdTrigger").addEventListener("click", openCmd);
  document.getElementById("dockCmdBtn").addEventListener("click", openCmd);
  document.getElementById("cmdBackdrop").addEventListener("click", e => { if (e.target.id === "cmdBackdrop") closeCmd(); });
  document.getElementById("cmdInput").addEventListener("input", e => renderCommandItems(e.target.value));
  document.body.addEventListener("click", e => {
    const certCard = e.target.closest("[data-open-cert]");
    if (certCard) openCertModal(certCard.getAttribute("data-open-cert"));
    const dlBtn = e.target.closest("[data-dl-cert]");
    if (dlBtn) downloadCertImage(dlBtn.getAttribute("data-dl-cert"));
  });
  document.getElementById("certModalClose").addEventListener("click", closeCertModal);
  document.getElementById("certModalBackdrop").addEventListener("click", e => {
    if (e.target.id === "certModalBackdrop") closeCertModal();
  });
  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
    if (e.key === "Escape") { closeCmd(); closeCertModal(); }
  });

  document.querySelectorAll("[data-copy-email]").forEach(btn => btn.addEventListener("click", copyEmail));
  document.querySelectorAll("[data-download-cv]").forEach(btn => btn.addEventListener("click", downloadCV));

  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const msg = document.getElementById("senderMsg").value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    showToast(I18N[currentLang].toastMail);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  });
});


/* ---------- Ultra-Subtle Mouse-Hover Background Field (No Click Ripples) ---------- */
function initAmbientField() {
  const canvas = document.getElementById("ambientCanvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const pointer = { tx: -9999, ty: -9999, x: -9999, y: -9999, active: false, fade: 0 };
  const spacing = 52;
  let points = [];

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    points = [];
    for (let x = spacing / 2; x < w; x += spacing) {
      for (let y = spacing / 2; y < h; y += spacing) {
        points.push({ ox: x, oy: y, x: x, y: y });
      }
    }
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    if (!pointer.active) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }
    pointer.tx = e.clientX;
    pointer.ty = e.clientY;
    pointer.active = true;
  }, { passive: true });
  document.addEventListener("mouseleave", () => { pointer.active = false; });

  resize();

  function frame() {
    ctx.clearRect(0, 0, w, h);
    pointer.x += (pointer.tx - pointer.x) * 0.085;
    pointer.y += (pointer.ty - pointer.y) * 0.085;
    pointer.fade += ((pointer.active ? 1 : 0) - pointer.fade) * 0.06;

    if (pointer.fade > 0.01) {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const radius = 150;

      const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 195);
      if (isDark) {
        grad.addColorStop(0, `rgba(96, 165, 250, ${0.06 * pointer.fade})`);
        grad.addColorStop(0.55, `rgba(45, 212, 191, ${0.02 * pointer.fade})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        grad.addColorStop(0, `rgba(29, 78, 216, ${0.045 * pointer.fade})`);
        grad.addColorStop(0.55, `rgba(15, 118, 110, ${0.015 * pointer.fade})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        let targetX = p.ox;
        let targetY = p.oy;
        let intensity = 0;

        const dx = p.ox - pointer.x;
        const dy = p.oy - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < radius && dist > 0.1) {
          intensity = (1 - dist / radius) * pointer.fade;
          const push = intensity * 10;
          targetX = p.ox + (dx / dist) * push;
          targetY = p.oy + (dy / dist) * push;
        }

        p.x += (targetX - p.x) * 0.09;
        p.y += (targetY - p.y) * 0.09;

        if (intensity > 0.08) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.0 + intensity * 1.1, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(96, 165, 250, ${0.07 + intensity * 0.20})`
            : `rgba(29, 78, 216, ${0.05 + intensity * 0.16})`;
          ctx.fill();
        }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- Card Spotlight Pointer Tracker ---------- */
function initCardSpotlights() {
  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const card = e.target.closest(".bento-card, .project-card, .cert-card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });
}
