const PROFILE = {
  name: 'Mohamed Achich',
  role: 'Full-stack engineer',
  location: 'Sfax, Tunisia · remote-friendly',
  blurb: 'Full-stack engineer building scalable, production-ready web platforms from frontend to backend, delivering modern Angular and React/Next.js applications, robust Java, Node.js and Go services, and reliable cloud-ready infrastructure.',
  email: 'achiichmohamed@gmail.com',
  whatsapp: '21622601305',
  github: 'https://github.com/MohamedAchich',
  linkedin: 'https://www.linkedin.com/in/mohamed-achich/',
  cv: '#resume-options',
  cvEnglish: './CV_Mohamed_Achich_EN.pdf',
  cvFrench: './CV_Mohamed_Achich_FR.pdf'
};

const SKILLS = ['React / Next.js', 'Angular', 'TypeScript', 'Node.js', 'NestJS', 'Golang', 'PostgreSQL', 'Docker'];

/* Logo files live in ./assets/logo — dropped in by the user, matched 1:1 below. */
const LANGUAGES_FRAMEWORKS = [
  { name: 'Golang', logo: './assets/logo/Go_Logo_Blue.svg.webp' },
  { name: 'Java', logo: './assets/logo/java' },
  { name: 'JavaScript', logo: './assets/logo/javascript-logo-javascript-icon-transparent-free-png.webp' },
  { name: 'TypeScript', logo: './assets/logo/type_script.png' },
  { name: 'Python', logo: './assets/logo/Python-logo-notext.svg.webp' },
  { name: 'PHP', logo: './assets/logo/php_PNG23.png' },
  { name: 'Node.js', logo: './assets/logo/Node.js_logo.svg.webp' },
  { name: 'React / Next.js', logo: './assets/logo/React-icon.svg.webp' },
  { name: 'Angular', logo: './assets/logo/angular-logo-png_seeklogo-331629.png' },
  { name: 'NestJS', logo: './assets/logo/NestJS.svg' }
];

const TOOLS = [
  { name: 'GitHub', logo: './assets/logo/Octicons-mark-github.svg' },
  { name: 'Docker', logo: './assets/logo/docker_logo.png' },
  { name: 'Jira', logo: './assets/logo/jira.jpeg' },
  { name: 'Claude Code', logo: './assets/logo/claudecode-color.png' },
  { name: 'Figma', logo: './assets/logo/Figma-logo.svg.webp' },
  { name: 'Postman', logo: './assets/logo/postman.png' },
  { name: 'Redis', logo: './assets/logo/redis.png' },
  { name: 'NATS / JetStream', logo: './assets/logo/nats.webp' },
  { name: 'MongoDB', logo: './assets/logo/mongodb-logo-png_seeklogo-481256.png' },
  { name: 'PostgreSQL', logo: './assets/logo/Postgresql_elephant.svg.webp' }
];

const PROJECTS = [
  { name: 'ACS/USP Controller Platform', tone: 'night', eyebrow: 'PIVA Software', image: './assets/acs_uspcontroller_image.png',
    blurb: 'Multi-protocol TR-369/USP and TR-069/CWMP device controller, built as a microservices system.',
    points: ["Architected the platform as microservices — Node.js/Express core backend, Next.js/React operator dashboard and NestJS auth service — orchestrated with Docker Compose.", "Built Go protocol brokers for MQTT, STOMP and WebSocket that publish device messages onto a NATS JetStream event backbone.", "Implemented the TR-069 ACS endpoint (Inform sessions, RPC queue) with connection requests over UDP, HTTP and XMPP to reach devices behind NAT.", "Designed an RBAC auth service with Better Auth (NestJS) and org-scoped device credentials in NATS JetStream KV, decoupled from the core backend.", "Built dashboard screens for device inventory, parameters, firmware and bulk operations, fed by REST APIs and live WebSocket updates.", "Modelled device data in MongoDB and auth data in PostgreSQL; automated TLS provisioning and V8-bytecode production builds."],
    stack: ['Node.js', 'Next.js', 'NestJS', 'Golang', 'NATS', 'Docker'], link: 'https://easycwmp.org/solutions/usp-controller', linkLabel: 'View preview' },
  { name: 'USP Agent Simulator', tone: 'night', eyebrow: 'PIVA Software', image: './assets/simulator_dashboard.png',
    blurb: 'Web-based simulator running multiple OB-USP-Agent instances concurrently for functional and stress testing.',
    points: ["Built a web app that launches and controls many OB-USP-Agent instances in parallel for functional and stress testing.", "Structured the React frontend into components, services and routes so testers can start, stop and configure agents at scale.", "Wrote the Node.js backend that spawns agent processes, collects their state and streams it to the browser.", "Built a real-time monitoring dashboard with live WebSocket data binding.", "Containerised the simulator with Docker for reproducible, isolated test environments."],
    stack: ['React', 'Node.js', 'WebSocket', 'Docker'], link: 'https://easycwmp.org/solutions/tr369-agent-simulator', linkLabel: 'Watch demo' },
  { name: 'EasyCWMP / PIVA Website', tone: 'night', eyebrow: 'PIVA Software · easycwmp.org', image: './assets/easycwmp_website.png',
    blurb: 'Designed, built and deployed the company site end-to-end, including full production hosting.',
    points: ["Designed, built and deployed the company site: a responsive React frontend for product, solution and contact pages.", "Wrote the PHP backend that handles contact-form submissions and sends email notifications to the sales team.", "Managed production hosting on IONOS end to end: domain, DNS records, SSL/TLS certificates and maintenance.", "Optimised page structure and load performance to support outreach to ISPs, telecom operators and OEMs."],
    stack: ['React', 'PHP', 'IONOS', 'DNS / SSL'], link: 'https://easycwmp.org/' },
  { name: 'Soukna Marketplace', tone: 'night', eyebrow: 'Freelance · Client project', image: './assets/soukna.jpg',
    blurb: 'Multi-vendor e-commerce marketplace for independent Tunisian sellers, built for a client.',
    points: ["Built the storefront of a Tunisian multi-vendor marketplace for a client as a React single-page app (Vite), deployed on Vercel.", "Catalogue with categories, search and sorting, and product pages with variants (colour, storage), stock, quantity and image galleries.", "Cart, “Buy it now”, wishlist and promo codes, with VAT, delivery estimates and cash on delivery for the Tunisian market.", "Seller store pages with ratings and sales history, plus flash deals with live countdowns.", "Responsive, mobile-first layout that works the same on phone, tablet and desktop."],
    stack: ['React', 'Vite', 'JavaScript', 'Vercel'], link: 'https://soukna-vert.vercel.app/' },
  { name: 'Fan League', tone: 'night', eyebrow: 'Freelance · 2025 — 2026', image: './assets/fan_league.webp',
    blurb: 'Real-time fan engagement platform with a dual-ledger points system and Redis leaderboards.',
    points: ["Designed the backend as a NestJS modular monolith (users, teams, matches, predictions, points, rewards) with a React frontend.", "Built a dual-ledger points system (competitive XP vs. redeemable loyalty points) on an append-only ledger, so every balance is auditable.", "Implemented Redis sorted-set leaderboards (season, monthly, matchday, all-time, per team) with fast reads, fully rebuildable from PostgreSQL.", "Moved score settlement and anti-cheat scans to BullMQ background jobs to avoid write contention on match days.", "Added Better Auth with role-based access and audit logging for admin actions."],
    stack: ['NestJS', 'React', 'Redis', 'PostgreSQL', 'BullMQ'] },
  { name: 'Business ERP', tone: 'night', eyebrow: 'Project', image: './assets/erp.avif',
    blurb: 'Modular ERP for SMEs — inventory, invoicing and HR as independent, integrated modules.',
    points: ["Built a modular ERP with independent but integrated modules for inventory, invoicing/billing and employee/HR records.", "Implemented role-based access with separate admin, manager and staff portals.", "Designed the PostgreSQL schema for products, stock movements, invoices and employees, exposed through a Node.js/Express REST API.", "Built the Next.js/React dashboard — tables, forms and filters for day-to-day operations.", "Containerised the stack with Docker for repeatable deployment across environments."],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Docker'] },
  { name: 'E-Commerce Shopping Platform', tone: 'night', eyebrow: 'Project', image: './assets/ecommerce_website.png',
    blurb: 'Full-stack MEAN-stack storefront and admin panel, built from scratch.',
    points: ["Built a full MEAN-stack store from scratch (MongoDB, Express.js, Angular, Node.js): customer storefront and admin panel.", "Developed the responsive Angular storefront: product browsing, search, cart and checkout.", "Built the admin panel for products, stock and orders on top of an Express REST API.", "Designed the MongoDB data model for products, orders and users."],
    stack: ['Angular', 'Node.js', 'Express', 'MongoDB'], link: 'https://www.youtube.com/watch?v=dA2SKH0pIbs', linkLabel: 'View preview' }
];

const TESTIMONIALS = [];

/* Placeholder blog posts — fictional, written to demonstrate real expertise.
   Each links to a static article page under ./blogs/. */
const BLOGS = [
  { tag: 'Backend', slug: 'golang-for-backend-services', title: 'Golang for backend services: what changes coming from Node.js',
    blurb: 'Goroutines instead of callbacks, explicit error handling, and why the standard library gets you further than you think.' },
  { tag: 'Backend', slug: 'nestjs-api-design', title: 'Structuring a NestJS API that survives real traffic',
    blurb: 'Modules, guards and interceptors as boundaries — not boilerplate — plus where Express still wins.' },
  { tag: 'Redis', slug: 'redis-beyond-caching', title: 'Redis beyond caching: leaderboards, locks, and rate limits',
    blurb: 'Sorted sets, atomic Lua scripts, and where Redis earns its place as a system of record, not just a cache.' },
  { tag: 'Messaging', slug: 'rabbitmq-vs-nats', title: 'RabbitMQ vs. NATS: picking a broker for event-driven services',
    blurb: 'Delivery guarantees, replay, and operational cost — how I choose between the two for a new service.' }
];

const NAV_ITEMS = ['Home', 'About', 'Skills', 'Projects', 'Blogs', 'Contact'];

const PROJECT_TRANSLATIONS = {
  fr: {
    'ACS/USP Controller Platform': { blurb: 'Contrôleur de terminaux multi-protocoles construit comme un système de microservices.', points: ["Architecture en microservices : backend Node.js/Express, dashboard opérateur Next.js/React et service d’authentification NestJS, orchestrés par Docker Compose.", "Brokers Go pour MQTT, STOMP et WebSocket qui publient les messages des terminaux sur un bus NATS JetStream.", "Endpoint ACS TR-069 (sessions Inform, file de RPC) avec requêtes de connexion UDP, HTTP et XMPP pour joindre les terminaux derrière un NAT.", "Service RBAC avec Better Auth (NestJS) et identifiants par organisation dans NATS JetStream KV, découplé du backend principal.", "Écrans du dashboard pour l’inventaire, les paramètres, le firmware et les opérations groupées, via API REST et WebSocket.", "Données terminaux dans MongoDB, authentification dans PostgreSQL ; automatisation TLS et builds de production en bytecode V8."] },
    'USP Agent Simulator': { blurb: 'Simulateur web exécutant plusieurs agents en parallèle pour les tests fonctionnels et de charge.', points: ["Application web qui lance et pilote de nombreuses instances OB-USP-Agent en parallèle pour les tests fonctionnels et de charge.", "Frontend React structuré en composants, services et routes pour démarrer, arrêter et configurer les agents à grande échelle.", "Backend Node.js qui lance les processus agents, collecte leur état et le transmet au navigateur.", "Dashboard de supervision temps réel avec liaison de données WebSocket.", "Conteneurisation Docker pour des environnements de test reproductibles et isolés."] },
    'EasyCWMP / PIVA Website': { blurb: 'Site de l’entreprise conçu, développé et déployé de bout en bout.', points: ["Conception, développement et déploiement du site : frontend React responsive pour les pages produits, solutions et contact.", "Backend PHP qui traite les formulaires de contact et envoie des notifications e-mail à l’équipe commerciale.", "Gestion complète de l’hébergement IONOS : domaine, DNS, certificats SSL/TLS et maintenance.", "Optimisation de la structure et des performances pour la prospection auprès des FAI, opérateurs et OEM."] },
    'Soukna Marketplace': { blurb: 'Marketplace e-commerce multi-vendeurs pour les vendeurs indépendants tunisiens, réalisée pour un client.', points: ["Développement de la vitrine d’une marketplace tunisienne multi-vendeurs pour un client, en application React monopage (Vite) déployée sur Vercel.", "Catalogue avec catégories, recherche et tri, fiches produit avec variantes (couleur, stockage), stock, quantité et galeries d’images.", "Panier, « Acheter maintenant », favoris et codes promo, avec TVA, estimation de livraison et paiement à la livraison.", "Pages boutique des vendeurs avec notes et historique des ventes, et ventes flash avec compte à rebours en direct.", "Interface responsive pensée mobile d’abord, identique sur téléphone, tablette et ordinateur."] },
    'Fan League': { blurb: 'Plateforme d’engagement des fans en temps réel avec système de points et classements Redis.', points: ["Backend en monolithe modulaire NestJS (utilisateurs, équipes, matchs, pronostics, points, récompenses) avec frontend React.", "Double système de points (XP compétitifs et points de fidélité) sur un registre append-only, pour des soldes auditables.", "Classements Redis en sorted sets (saison, mois, journée, all-time, par équipe), reconstructibles depuis PostgreSQL.", "Calcul des scores et contrôles anti-triche en tâches de fond BullMQ pour éviter la contention les jours de match.", "Better Auth avec contrôle d’accès par rôles et journal d’audit des actions admin."] },
    'Business ERP': { blurb: 'ERP modulaire pour PME : stock, facturation et ressources humaines.', points: ["ERP modulaire avec des modules indépendants et intégrés : stock, facturation et dossiers RH.", "Contrôle d’accès par rôles avec portails administrateur, manager et employé.", "Schéma PostgreSQL pour produits, mouvements de stock, factures et employés, exposé via une API REST Node.js/Express.", "Dashboard Next.js/React : tableaux, formulaires et filtres pour les opérations quotidiennes.", "Conteneurisation Docker pour des déploiements reproductibles."] },
    'E-Commerce Shopping Platform': { blurb: 'Boutique et panneau d’administration MEAN full-stack développés de zéro.', points: ["Boutique MEAN complète développée de zéro (MongoDB, Express.js, Angular, Node.js) : vitrine client et panneau d’administration.", "Vitrine Angular responsive : catalogue, recherche, panier et paiement.", "Panneau d’administration des produits, stocks et commandes sur une API REST Express.", "Modèle de données MongoDB pour les produits, commandes et utilisateurs."] }
  },
  ar: {
    'ACS/USP Controller Platform': { blurb: 'منصة تحكم متعددة البروتوكولات مبنية كنظام من الخدمات المصغرة.', points: ["بناء المنصة كخدمات مصغرة: خلفية Node.js/Express ولوحة تحكم Next.js/React وخدمة مصادقة NestJS عبر Docker Compose.", "تطوير وسطاء Go لبروتوكولات MQTT وSTOMP وWebSocket تنشر رسائل الأجهزة على NATS JetStream.", "تنفيذ نقطة ACS لبروتوكول TR-069 (جلسات Inform وطابور RPC) مع طلبات اتصال عبر UDP وHTTP وXMPP للوصول إلى الأجهزة خلف NAT.", "تصميم خدمة RBAC باستخدام Better Auth (NestJS) مع بيانات اعتماد لكل منظمة في NATS JetStream KV.", "شاشات لوحة التحكم لجرد الأجهزة والمعاملات والبرامج الثابتة والعمليات الجماعية عبر REST وWebSocket.", "بيانات الأجهزة في MongoDB والمصادقة في PostgreSQL، مع أتمتة TLS وبناء إنتاجي بصيغة V8 bytecode."] },
    'USP Agent Simulator': { blurb: 'محاكي ويب يشغل عدة وكلاء بالتوازي للاختبارات الوظيفية واختبارات الضغط.', points: ["تطبيق ويب يشغّل ويتحكم بعدة نسخ من OB-USP-Agent بالتوازي للاختبارات الوظيفية واختبارات الضغط.", "هيكلة واجهة React إلى مكونات وخدمات ومسارات لتشغيل الوكلاء وإيقافهم وضبطهم على نطاق واسع.", "خلفية Node.js تشغّل عمليات الوكلاء وتجمع حالتها وترسلها إلى المتصفح.", "لوحة مراقبة فورية مرتبطة ببيانات WebSocket.", "استخدام Docker لبيئات اختبار معزولة وقابلة لإعادة الإنتاج."] },
    'EasyCWMP / PIVA Website': { blurb: 'موقع الشركة صُمم وطُوّر ونُشر بالكامل من البداية إلى الإنتاج.', points: ["تصميم وتطوير ونشر موقع الشركة: واجهة React متجاوبة لصفحات المنتجات والحلول والتواصل.", "خلفية PHP تعالج نماذج التواصل وترسل إشعارات البريد إلى فريق المبيعات.", "إدارة الاستضافة على IONOS بالكامل: النطاق وسجلات DNS وشهادات SSL/TLS والصيانة.", "تحسين بنية الصفحات وسرعة التحميل لدعم التواصل مع مزودي الإنترنت ومشغلي الاتصالات."] },
    'Soukna Marketplace': { blurb: 'سوق تجارة إلكترونية متعدد البائعين للبائعين المستقلين في تونس، طُوّر لصالح عميل.', points: ["تطوير واجهة متجر لسوق تونسي متعدد البائعين لصالح عميل، كتطبيق React أحادي الصفحة (Vite) منشور على Vercel.", "كتالوج بالفئات والبحث والترتيب، وصفحات منتجات بالخيارات (اللون، السعة) والمخزون والكمية ومعرض الصور.", "سلة مشتريات وشراء فوري وقائمة أمنيات وأكواد خصم، مع الضريبة وتقدير التوصيل والدفع عند الاستلام.", "صفحات متاجر البائعين بالتقييمات وسجل المبيعات، وعروض سريعة بعدّ تنازلي مباشر.", "تصميم متجاوب يعطي الأولوية للهاتف ويعمل بنفس الشكل على الهاتف واللوحي والحاسوب."] },
    'Fan League': { blurb: 'منصة تفاعل فوري مع المشجعين ونظام نقاط ولوحات ترتيب باستخدام Redis.', points: ["خلفية NestJS معيارية (المستخدمون، الفرق، المباريات، التوقعات، النقاط، المكافآت) مع واجهة React.", "نظاما نقاط (XP تنافسي ونقاط ولاء قابلة للاستبدال) على سجل إضافي فقط لتدقيق كل رصيد.", "لوحات ترتيب Redis (الموسم، الشهر، الجولة، كل الأوقات، لكل فريق) قابلة لإعادة البناء من PostgreSQL.", "نقل احتساب النتائج وفحوص مكافحة الغش إلى مهام BullMQ في الخلفية.", "مصادقة Better Auth مع صلاحيات حسب الأدوار وسجل تدقيق لإجراءات الإدارة."] },
    'Business ERP': { blurb: 'نظام ERP معياري للشركات الصغيرة والمتوسطة يشمل المخزون والفوترة والموارد البشرية.', points: ["نظام ERP معياري بوحدات مستقلة ومتكاملة للمخزون والفوترة وسجلات الموظفين.", "صلاحيات حسب الأدوار مع بوابات للإدارة والمديرين والموظفين.", "تصميم مخطط PostgreSQL للمنتجات وحركات المخزون والفواتير والموظفين عبر واجهة REST بـ Node.js/Express.", "لوحة Next.js/React بجداول ونماذج وفلاتر للعمليات اليومية.", "استخدام Docker لنشر قابل للتكرار."] },
    'E-Commerce Shopping Platform': { blurb: 'منصة تجارة إلكترونية ولوحة إدارة MEAN كاملة بُنيت من الصفر.', points: ["متجر MEAN كامل من الصفر (MongoDB وExpress.js وAngular وNode.js): واجهة للعملاء ولوحة إدارة.", "واجهة Angular متجاوبة للتصفح والبحث والسلة والدفع.", "لوحة إدارة للمنتجات والمخزون والطلبات فوق واجهة REST بـ Express.", "تصميم نموذج بيانات MongoDB للمنتجات والطلبات والمستخدمين."] }
  }
};

const I18N = {
  en: {
    language: 'Language', profileName: 'Mohamed Achich', languages: { en: 'English', fr: 'French', ar: 'Arabic' },
    nav: { Home: 'Home', About: 'About', Skills: 'Skills', Projects: 'Projects', Blogs: 'Blogs', Contact: 'Contact' },
    role: 'Full-stack engineer', location: 'Sfax, Tunisia · remote-friendly',
    blurb: 'Full-stack engineer building scalable, production-ready web platforms from frontend to backend, delivering modern Angular and React/Next.js applications, robust Java, Node.js and Go services, and reliable cloud-ready infrastructure.',
    downloadResume: 'Download Resume', viewProjects: 'View projects', whoami: 'Mohamed ACHICH', heroTitle: 'Building Systems That', heroKeyword: 'Scale',
    aboutEyebrow: 'About me', aboutTitle: 'Products, platforms, and things that ship',
    aboutOne: 'I build full-stack products from the interface down to the data layer, responsive Angular and React/Next.js applications, Node.js and Go backends, and APIs that are clear, reliable, and easy to extend. I care about strong module boundaries, thoughtful user experiences, and software that stays maintainable as the product grows.',
    aboutTwo: 'My work spans dashboards, ERPs, e-commerce, and real-time engagement platforms. I also own the delivery side — databases, authentication, testing, Docker, domains, DNS, TLS, and production hosting, not just the code that runs on it. Based in Sfax, Tunisia, open to remote work across time zones.',
    fullResume: 'Download the full résumé', skillsEyebrow: 'Skills', skillsTitle: 'What I use', frameworks: 'Languages & frameworks', tools: 'Tools & platforms',
    aboutCards: [{ title: 'Freelance', price: 'Open', blurb: 'Full-stack product development from frontend to deployment.', features: ['Angular / React / Next.js', 'Node.js / Go / PostgreSQL', 'Remote, async-friendly'], cta: 'Enquire' }, { title: 'Full-time', price: 'Open to offers', blurb: 'Full-stack engineering roles on products built to last.', features: ['Remote or Sfax-based', 'Frontend and backend ownership', 'Product-focused teams'], cta: 'Get in touch' }],
    projectsEyebrow: 'Projects', projectsTitle: 'Things I shipped', testimonialsEyebrow: 'Testimonials', testimonialsTitle: 'What clients say', blogsEyebrow: 'Blogs', blogsTitle: 'Notes on systems', blogTags: { Backend: 'Backend', Redis: 'Redis', Messaging: 'Messaging' },
    contactEyebrow: 'Contact', contactTitle: 'Say hello', contactIntro: 'Fastest route is email. I reply within a day or two, and I will tell you plainly if I am not the right person for the work.',
    topicLabel: 'What is this about?', topics: ['Contract work', 'Full-time role', 'Open-source question', 'Something else'],
    firstName: 'First name', lastName: 'Last name', email: 'Email', message: 'Message', messagePlaceholder: 'What are you building?', sendMessage: 'Send message',
    messageSent: 'Message sent', sentCopy: 'Your email app should have opened a message addressed to Mohamed. Send it to complete your enquiry.', sendAnother: 'Send another',
    preview: 'View preview', demo: 'Watch demo', github: 'View GitHub', close: 'Close', chooseResume: 'Choose résumé language', englishCv: 'English CV', frenchCv: 'French CV', cancel: 'Cancel',
    footerProjects: 'Projects', footerElsewhere: 'Elsewhere', legal: 'Built by hand',
    testimonials: [],
    blogPosts: {
      'golang-for-backend-services': { title: 'Golang for backend services: what changes coming from Node.js', blurb: 'Goroutines instead of callbacks, explicit error handling, and why the standard library gets you further than you think.' },
      'nestjs-api-design': { title: 'Structuring a NestJS API that survives real traffic', blurb: 'Modules, guards and interceptors as boundaries — not boilerplate — plus where Express still wins.' },
      'redis-beyond-caching': { title: 'Redis beyond caching: leaderboards, locks, and rate limits', blurb: 'Sorted sets, atomic Lua scripts, and where Redis earns its place as a system of record, not just a cache.' },
      'rabbitmq-vs-nats': { title: 'RabbitMQ vs. NATS: picking a broker for event-driven services', blurb: 'Delivery guarantees, replay, and operational cost — how I choose between the two for a new service.' }
    }
  },
  fr: {
    language: 'Langue', profileName: 'Mohamed Achich', languages: { en: 'Anglais', fr: 'Français', ar: 'Arabe' },
    nav: { Home: 'Accueil', About: 'À propos', Skills: 'Compétences', Projects: 'Projets', Blogs: 'Articles', Contact: 'Contact' },
    role: 'Ingénieur full-stack', location: 'Sfax, Tunisie · ouvert au télétravail',
    blurb: 'Ingénieur full-stack, je construis des plateformes web évolutives et prêtes pour la production, du frontend au backend, avec des applications modernes Angular et React/Next.js, des services Java, Node.js et Go robustes, ainsi qu’une infrastructure cloud fiable et prête à évoluer.',
    downloadResume: 'Télécharger le CV', viewProjects: 'Voir les projets', whoami: 'Mohamed ACHICH', heroTitle: 'Des systèmes qui', heroKeyword: 'passent à l’échelle',
    aboutEyebrow: 'À propos', aboutTitle: 'Des produits et des plateformes qui avancent',
    aboutOne: "Je construis des produits full-stack, de l'interface jusqu'aux données : applications Angular et React/Next.js, backends Node.js et Go, et APIs claires, fiables et faciles à faire évoluer.",
    aboutTwo: "Mon expérience couvre les tableaux de bord, les ERP, le e-commerce et les plateformes d'engagement en temps réel. Je prends aussi en charge la livraison : bases de données, authentification, tests, Docker, domaines, DNS, TLS et hébergement de production.",
    fullResume: 'Télécharger le CV complet', skillsEyebrow: 'Compétences', skillsTitle: "Ce que j'utilise", frameworks: 'Langages et frameworks', tools: 'Outils et plateformes',
    aboutCards: [{ title: 'Freelance', price: 'Disponible', blurb: 'Développement full-stack, du frontend au déploiement.', features: ['Angular / React / Next.js', 'Node.js / Go / PostgreSQL', 'À distance, asynchrone'], cta: 'Me contacter' }, { title: 'Temps plein', price: 'Ouvert aux offres', blurb: 'Postes full-stack sur des produits conçus pour durer.', features: ['À distance ou à Sfax', 'Frontend et backend', 'Équipes orientées produit'], cta: 'Me contacter' }],
    projectsEyebrow: 'Projets', projectsTitle: 'Mes réalisations', testimonialsEyebrow: 'Témoignages', testimonialsTitle: 'Ce que disent les clients', blogsEyebrow: 'Articles', blogsTitle: 'Notes sur les systèmes', blogTags: { Backend: 'Backend', Redis: 'Redis', Messaging: 'Messagerie' },
    contactEyebrow: 'Contact', contactTitle: 'Dites bonjour', contactIntro: "Le moyen le plus rapide est l'e-mail. Je réponds sous un ou deux jours et je vous dirai franchement si je ne suis pas la bonne personne.",
    topicLabel: 'Quel est le sujet ?', topics: ['Mission freelance', 'Poste permanent', 'Question open source', 'Autre sujet'],
    firstName: 'Prénom', lastName: 'Nom', email: 'E-mail', message: 'Message', messagePlaceholder: 'Que construisez-vous ?', sendMessage: 'Envoyer le message',
    messageSent: 'Message préparé', sentCopy: "Votre application e-mail devrait avoir ouvert un message adressé à Mohamed. Envoyez-le pour terminer votre demande.", sendAnother: 'Envoyer un autre message',
    preview: 'Voir l’aperçu', demo: 'Voir la démo', github: 'Voir GitHub', close: 'Fermer', chooseResume: 'Choisir la langue du CV', englishCv: 'CV anglais', frenchCv: 'CV français', cancel: 'Annuler', footerProjects: 'Projets', footerElsewhere: 'Liens', legal: 'Créé à la main',
    testimonials: [],
    blogPosts: {
      'golang-for-backend-services': { title: 'Go pour les services backend : ce qui change après Node.js', blurb: 'Les goroutines plutôt que les callbacks, la gestion explicite des erreurs et la puissance de la bibliothèque standard.' },
      'nestjs-api-design': { title: 'Structurer une API NestJS qui résiste au trafic réel', blurb: 'Les modules, guards et interceptors comme frontières, pas comme du code répétitif.' },
      'redis-beyond-caching': { title: 'Redis au-delà du cache : classements, verrous et limites', blurb: 'Sorted sets, scripts Lua atomiques et cas où Redis devient bien plus qu’un simple cache.' },
      'rabbitmq-vs-nats': { title: 'RabbitMQ ou NATS : choisir un broker événementiel', blurb: 'Garanties de livraison, rejeu et coût opérationnel pour choisir le bon broker.' }
    }
  },
  ar: {
    language: 'اللغة', profileName: 'محمد عشيش', languages: { en: 'الإنجليزية', fr: 'الفرنسية', ar: 'العربية' },
    nav: { Home: 'الرئيسية', About: 'نبذة عني', Skills: 'المهارات', Projects: 'المشاريع', Blogs: 'المقالات', Contact: 'اتصل بي' },
    role: 'مهندس Full-stack', location: 'صفاقس، تونس · متاح للعمل عن بُعد',
    blurb: 'مهندس Full-stack أبني منصات ويب قابلة للتوسع وجاهزة للإنتاج من الواجهة الأمامية إلى الخلفية، وأطوّر تطبيقات حديثة باستخدام Angular وReact/Next.js، وخدمات قوية بـ Java وNode.js وGo، وبنية تحتية موثوقة وجاهزة للسحابة.',
    downloadResume: 'تحميل السيرة الذاتية', viewProjects: 'عرض المشاريع', whoami: 'Mohamed ACHICH', heroTitle: 'نبني أنظمة', heroKeyword: 'قابلة للتوسع',
    aboutEyebrow: 'نبذة عني', aboutTitle: 'منتجات ومنصات تتحول إلى واقع',
    aboutOne: 'أبني منتجات Full-stack من الواجهة إلى طبقة البيانات، باستخدام Angular وReact/Next.js وNode.js وGo، مع واجهات برمجية واضحة وموثوقة وسهلة التطوير.',
    aboutTwo: 'تشمل خبرتي لوحات التحكم وأنظمة ERP والتجارة الإلكترونية ومنصات التفاعل الفوري. كما أتولى قواعد البيانات والمصادقة والاختبارات وDocker والنطاقات وDNS وTLS والاستضافة الإنتاجية.',
    fullResume: 'تحميل السيرة الذاتية الكاملة', skillsEyebrow: 'المهارات', skillsTitle: 'ما أستخدمه', frameworks: 'اللغات وأطر العمل', tools: 'الأدوات والمنصات',
    aboutCards: [{ title: 'عمل مستقل', price: 'متاح', blurb: 'تطوير منتجات Full-stack من الواجهة إلى النشر.', features: ['Angular / React / Next.js', 'Node.js / Go / PostgreSQL', 'عن بُعد وبمرونة'], cta: 'تواصل معي' }, { title: 'دوام كامل', price: 'منفتح على العروض', blurb: 'أدوار Full-stack في منتجات مصممة لتدوم.', features: ['عن بُعد أو من صفاقس', 'مسؤولية الواجهة والخلفية', 'فرق تركز على المنتج'], cta: 'تواصل معي' }],
    projectsEyebrow: 'المشاريع', projectsTitle: 'مشاريع أنجزتها', testimonialsEyebrow: 'شهادات العملاء', testimonialsTitle: 'ماذا يقول العملاء', blogsEyebrow: 'المقالات', blogsTitle: 'ملاحظات حول الأنظمة', blogTags: { Backend: 'الخلفية', Redis: 'Redis', Messaging: 'المراسلة' },
    contactEyebrow: 'اتصل بي', contactTitle: 'مرحباً بك', contactIntro: 'أسرع طريقة هي البريد الإلكتروني. أرد خلال يوم أو يومين وسأخبرك بصراحة إن لم أكن الشخص المناسب للعمل.',
    topicLabel: 'ما موضوع رسالتك؟', topics: ['عمل مستقل', 'وظيفة بدوام كامل', 'سؤال حول المصادر المفتوحة', 'موضوع آخر'],
    firstName: 'الاسم الأول', lastName: 'اسم العائلة', email: 'البريد الإلكتروني', message: 'الرسالة', messagePlaceholder: 'ماذا تبني؟', sendMessage: 'إرسال الرسالة',
    messageSent: 'تم تجهيز الرسالة', sentCopy: 'من المفترض أن تطبيق البريد الإلكتروني فتح رسالة موجهة إلى محمد. أرسلها لإكمال طلبك.', sendAnother: 'إرسال رسالة أخرى',
    preview: 'عرض المعاينة', demo: 'مشاهدة العرض', github: 'عرض GitHub', close: 'إغلاق', chooseResume: 'اختر لغة السيرة الذاتية', englishCv: 'السيرة الإنجليزية', frenchCv: 'السيرة الفرنسية', cancel: 'إلغاء', footerProjects: 'المشاريع', footerElsewhere: 'روابط أخرى', legal: 'بُني يدوياً',
    testimonials: [],
    blogPosts: {
      'golang-for-backend-services': { title: 'لغة Go لخدمات الواجهة الخلفية: ما الذي يتغير بعد Node.js؟', blurb: 'المهام المتزامنة بدلاً من الاستدعاءات، ومعالجة الأخطاء بوضوح، وقوة المكتبة القياسية.' },
      'nestjs-api-design': { title: 'بناء واجهة NestJS البرمجية لتتحمل حركة المرور الحقيقية', blurb: 'الوحدات والحراس والمعترضات كحدود واضحة وليست مجرد تعليمات متكررة.' },
      'redis-beyond-caching': { title: 'Redis أبعد من التخزين المؤقت: لوحات المتصدرين والأقفال والحدود', blurb: 'المجموعات المرتبة والبرامج الذرية ومتى يصبح Redis أكثر من مجرد ذاكرة مؤقتة.' },
      'rabbitmq-vs-nats': { title: 'RabbitMQ أم NATS: اختيار وسيط للخدمات القائمة على الأحداث', blurb: 'ضمانات التسليم وإعادة التشغيل والتكلفة التشغيلية لاختيار الوسيط المناسب.' }
    }
  }
};

Object.assign(window, { PROFILE, SKILLS, LANGUAGES_FRAMEWORKS, TOOLS, PROJECTS, TESTIMONIALS, BLOGS, NAV_ITEMS, I18N, PROJECT_TRANSLATIONS });
