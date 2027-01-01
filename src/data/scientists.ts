import type { ScientistProfile } from '../types/encyclopedia';

export const SCIENTISTS: ScientistProfile[] = [
  {
    id: 'tsiolkovsky',
    name: { ar: 'قسطنطين تسيولكوفسكي', en: 'Konstantin Tsiolkovsky' },
    nationality: { ar: 'روسي / سوفيتي', en: 'Russian / Soviet' },
    birthYear: 1857,
    deathYear: 1935,
    specialty: { ar: 'فيزياء الطيران الفضائي النظرية', en: 'Theoretical Astronautics' },
    educationAndCareer: {
      ar: 'عالم ورياضي ومعلم عصامي يُلقّب بأبي الملاحة الفضائية النظرية. عاش في كالوغا بروسيا وأنجز مئات الأبحاث الرائدة حول استكشاف الفضاء رغم ضعف سمعه.',
      en: 'A largely self-taught physicist and schoolteacher in Kaluga, Russia, revered as the founding father of theoretical astronautics.',
    },
    achievements: {
      ar: ['صياغة معادلة الصاروخ المثالية نظرياً (1903)', 'اقتراح الصواريخ متعددة المراحل والوقود السائل', 'وصف مبادئ المحطات الفضائية والأقمار الصناعية'],
      en: ['Formulated the ideal rocket equation conceptually (1903)', 'Proposed multi-stage rockets and liquid propellants', 'Conceptualized orbital space stations and airlocks'],
    },
    contributions: {
      ar: 'أثبت رياضياً لأول مرة أن البشرية قادرة على مغادرة الغلاف الجوي والوصول إلى المدار عبر الدفع الصاروخي التفاعلي متعدد المراحل، ملهمًا أجيالاً كاملة من المهندسين.',
      en: 'Demonstrated mathematically that reactive rocket propulsion using multi-stage architectures could overcome gravity and open space to humanity.',
    },
    imageKey: 'sci_tsiolkovsky',
    references: [
      { id: 'sc-ts-1', title: 'Konstantin Tsiolkovsky — Britannica', organization: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/biography/Konstantin-Eduardovich-Tsiolkovsky', year: '2025' },
    ],
    lastUpdated: '2026-11-10',
  },
  {
    id: 'goddard',
    name: { ar: 'روبرت غودارد', en: 'Robert H. Goddard' },
    nationality: { ar: 'أمريكي', en: 'American' },
    birthYear: 1882,
    deathYear: 1945,
    specialty: { ar: 'الدفع بالوقود السائل والتوجيه', en: 'Liquid Propulsion & Control' },
    educationAndCareer: {
      ar: 'فيزيائي ومهندس أمريكي وأستاذ بجامعة كلارك، حاز على أكثر من 214 براءة اختراع في مجال الصواريخ وأسس أول مركز تجارب ميداني للوقود السائل.',
      en: 'American physicist and Clark University professor who held 214 patents in rocketry and pioneered modern liquid-propellant flight testing.',
    },
    achievements: {
      ar: ['أول إطلاق ناجح لصاروخ يعمل بالوقود السائل (16 مارس 1926)', 'تطوير أول فوهات جيروسكوبية وتوجيه بالدفات', 'نشر ورقة منهجية للوصول إلى الارتفاعات القصوى'],
      en: ['First successful liquid-fueled rocket launch (March 16, 1926)', 'Developed gyroscopic stabilization and jet vanes', 'Authored landmark method-of-reaching-extreme-altitudes monograph'],
    },
    contributions: {
      ar: 'حوّل مفاهيم الفضاء من صفحات الخيال والرياضيات إلى أجهزة اختبار فعلية، وشكّلت تجاربه في ماساتشوستس ونيو مكسيكو حجر الأساس لتقنيات الإطلاق الحديثة.',
      en: 'Transformed rocketry from theory into functional experimental hardware, establishing core concepts still used in modern launch vehicles.',
    },
    imageKey: 'sci_goddard',
    references: [
      { id: 'sc-gd-1', title: 'Dr. Robert H. Goddard — NASA', organization: 'NASA', url: 'https://www.nasa.gov/centers-and-facilities/goddard/robert-h-goddard/', year: '2025' },
    ],
    lastUpdated: '2026-11-12',
  },
  {
    id: 'oberth',
    name: { ar: 'هيرمان أوبيرث', en: 'Hermann Oberth' },
    nationality: { ar: 'روماني / ألماني', en: 'Austro-Hungarian / German' },
    birthYear: 1894,
    deathYear: 1989,
    specialty: { ar: 'هندسة الملاحة الفضائية والتعليم العلمي', en: 'Astronautics & Space Systems' },
    educationAndCareer: {
      ar: 'عالم فيزياء ورياضيات ألّف كتابه الشهير «الصاروخ إلى الفضاء الكوكبي» عام 1923، الذي أسس مدرسة كاملة لهندسة الفضاء في أوروبا الوسطى.',
      en: 'Physicist and mathematician whose 1923 book “By Rocket into Planetary Space” galvanized European aerospace engineering and research societies.',
    },
    achievements: {
      ar: ['نشر أسس عمل الصواريخ في الفراغ وتأثير انعدام الهواء', 'شرح مفاهيم التلسكوب الفضائي المداري قبل إطلاقه بعقود', 'تدريب وتوجيه جيل كامل من مهندسي الفضاء'],
      en: ['Published foundational proofs of rocket efficiency in vacuum', 'Envisioned orbital telescopes decades before Hubble', 'Mentored early pioneers of liquid-fuel rocket engineering'],
    },
    contributions: {
      ar: 'نشر الوعي العلمي بصحة الطيران في الفراغ الفضائي ورسخ الأسس النظرية والرياضية التي استندت إليها أولى الوكالات الفضائية الأوروبية والأمريكية.',
      en: 'Dispelled misconceptions about propulsion in vacuum and inspired institutional spaceflight research across Europe and North America.',
    },
    imageKey: 'sci_oberth',
    references: [
      { id: 'sc-ob-1', title: 'Hermann Oberth — NASA History', organization: 'NASA', url: 'https://www.nasa.gov', year: '2024' },
    ],
    lastUpdated: '2026-11-08',
  },
  {
    id: 'von-braun',
    name: { ar: 'فيرنر فون براون', en: 'Wernher von Braun' },
    nationality: { ar: 'ألماني / أمريكي', en: 'German / American' },
    birthYear: 1912,
    deathYear: 1977,
    specialty: { ar: 'هندسة أنظمة الإطلاق الثقيل', en: 'Heavy-Lift Systems Engineering' },
    educationAndCareer: {
      ar: 'أحد أبرز مهندسي أنظمة الصواريخ في القرن العشرين؛ ترأس مركز مارشال لرحلات الفضاء التابع لـNASA وقاد الفريق الذي صمم صاروخ Saturn V لبرنامج أبولو.',
      en: 'A pivotal yet historically complex 20th-century aerospace engineer who served as first director of NASA’s Marshall Space Flight Center and chief architect of the Saturn V.',
    },
    achievements: {
      ar: ['قيادة فريق إطلاق أول قمر صناعي أمريكي Explorer 1 (1958)', 'تصميم وإنجاز صاروخ Saturn V التاريخي لرحلات أبولو', 'ترسيخ منهجية إدارة الأنظمة المعقدة (Systems Engineering)'],
      en: ['Led the Explorer 1 orbital team (1958)', 'Chief architect of the Saturn V Apollo Moon rocket', 'Advanced large-scale systems engineering discipline'],
    },
    contributions: {
      ar: 'على الرغم من السياق التاريخي المعقد والخطير لمسيرته المبكرة خلال الحرب العالمية الثانية، إلا أن عمله في NASA قاد البشرية إلى أول هبوط تاريخي على سطح القمر.',
      en: 'While his early WWII history remains critically examined, his NASA leadership produced the Saturn V—the launch vehicle that enabled humanity’s first Moon landings.',
    },
    imageKey: 'sci_vonbraun',
    references: [
      { id: 'sc-vb-1', title: 'Wernher von Braun Biography', organization: 'NASA', url: 'https://www.nasa.gov/people/wernher-von-braun/', year: '2025' },
    ],
    lastUpdated: '2026-11-11',
  },
  {
    id: 'korolev',
    name: { ar: 'سيرغي كوروليف', en: 'Sergei Korolev' },
    nationality: { ar: 'أوكراني / سوفيتي', en: 'Soviet (born in Zhytomyr)' },
    birthYear: 1907,
    deathYear: 1966,
    specialty: { ar: 'التصميم الرئيسي لمركبات الفضاء', en: 'Chief Spacecraft & Rocket Designer' },
    educationAndCareer: {
      ar: 'عُرف طوال حياته باسم «المصمم الرئيسي» السري للبرنامج الفضائي السوفيتي، وأدار إطلاق أول سلسلة من الإنجازات التاريخية في بداية عصر الفضاء.',
      en: 'Known publicly only as the “Chief Designer” during his lifetime, Sergei Korolev directed the early Soviet space program from Sputnik to the first human spaceflight.',
    },
    achievements: {
      ar: ['إطلاق سبوتنيك 1، أول قمر صناعي في التاريخ (1957)', 'قيادة مهمة Vostok 1 وأول إنسان في الفضاء (يوري غاغارين 1961)', 'تصميم عائلة R-7 التي تطور منها صاروخ Soyuz'],
      en: ['Directed launch of Sputnik 1 (1957)', 'Masterminded Yuri Gagarin’s historic orbital flight (1961)', 'Engineered the R-7 architecture, ancestor of Soyuz'],
    },
    contributions: {
      ar: 'يُعد أحد أعظم مهندسي التنظيم والتصميم في التاريخ، وبقيت عائلته الصاروخية الأساسية (R-7 / Soyuz) في الخدمة المدارية لأكثر من ستة عقود.',
      en: 'His R-7/Soyuz design remains one of the most enduring, reliable pieces of engineering in spaceflight history.',
    },
    imageKey: 'sci_korolev',
    references: [
      { id: 'sc-ko-1', title: 'Sergei Korolev — Britannica', organization: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/biography/Sergey-Pavlovich-Korolyov', year: '2025' },
    ],
    lastUpdated: '2026-11-11',
  },
  {
    id: 'qian-xuesen',
    name: { ar: 'تشيان شيوي سن', en: 'Qian Xuesen' },
    nationality: { ar: 'صيني', en: 'Chinese' },
    birthYear: 1911,
    deathYear: 2009,
    specialty: { ar: 'الديناميكا الهوائية والسيبرنطيقا الهندسية', en: 'Aerodynamics & Systems Cybernetics' },
    educationAndCareer: {
      ar: 'تلقى تعليمه في MIT وCaltech وكان من المؤسسين المشاركين لمختبر الدفع النفاث (JPL)، ثم عاد إلى الصين ليقود تأسيس برنامج الصواريخ والفضاء الوطني.',
      en: 'Educated at MIT and Caltech and co-founder of NASA’s Jet Propulsion Laboratory (JPL), Qian Xuesen returned to China to establish its modern space and rocketry institutions.',
    },
    achievements: {
      ar: ['المساهمة في تأسيس مختبر الدفع النفاث (JPL)', 'قيادة تطوير أول قمر صناعي صيني Dong Fang Hong 1 (1970)', 'تأسيس مدرسة هندسة الأنظمة والتحكم في الصين'],
      en: ['Co-founded the Jet Propulsion Laboratory (JPL)', 'Guided China’s first satellite launch (1970)', 'Pioneered engineering cybernetics and systems theory'],
    },
    contributions: {
      ar: 'يمثل جسراً علمياً فريداً بين أبحاث الديناميكا الهوائية الأمريكية في منتصف القرن العشرين وميلاد البرنامج الفضائي الصيني الحديث.',
      en: 'Left an enduring scientific footprint on both U.S. propulsion research institutions and China’s independent space program.',
    },
    imageKey: 'sci_qian',
    references: [
      { id: 'sc-qx-1', title: 'Qian Xuesen — NASA JPL Archive', organization: 'NASA JPL', url: 'https://www.jpl.nasa.gov', year: '2024' },
    ],
    lastUpdated: '2026-11-09',
  },
  {
    id: 'sarabhai',
    name: { ar: 'فيكرام سارابهاي', en: 'Vikram Sarabhai' },
    nationality: { ar: 'هندي', en: 'Indian' },
    birthYear: 1919,
    deathYear: 1971,
    specialty: { ar: 'الفيزياء الفلكية وبرامج الفضاء التنموية', en: 'Cosmic Ray Physics & Space Policy' },
    educationAndCareer: {
      ar: 'عالم فيزياء درس الأشعة الكونية في كامبريدج، ويُعد مؤسس برنامج الفضاء الهندي وأول رئيس للجنة الهندية لأبحاث الفضاء التي مهدت لتأسيس ISRO.',
      en: 'Cambridge-educated cosmic ray physicist regarded as the founding father of India’s space program and architectural visionary behind ISRO.',
    },
    achievements: {
      ar: ['إنشاء منصة ثومبا لإطلاق الصواريخ البحثية قرب خط الاستواء المغناطيسي', 'ربط تكنولوجيا الأقمار الصناعية بالتعليم والتنبؤ الجوي لخدمة المجتمع', 'تأسيس البنية المؤسسية لمنظمة ISRO'],
      en: ['Established the Thumba Equatorial Rocket Launching Station', 'Championed satellite broadcasting and weather science for development', 'Laid the institutional foundation for ISRO'],
    },
    contributions: {
      ar: 'أثبت للعالم أن الدول النامية يمكنها استخدام تقنيات الفضاء السلمية لحل تحديات التعليم والمناخ والاتصالات على نطاق واسع.',
      en: 'Demonstrated a globally respected model for applying space science directly to education, agriculture, and disaster resilience.',
    },
    imageKey: 'sci_sarabhai',
    references: [
      { id: 'sc-sa-1', title: 'Vikram Sarabhai — ISRO Tribute', organization: 'ISRO', url: 'https://www.isro.gov.in', year: '2025' },
    ],
    lastUpdated: '2026-11-12',
  },
  {
    id: 'katherine-johnson',
    name: { ar: 'كاثرين جونسون', en: 'Katherine Johnson' },
    nationality: { ar: 'أمريكية', en: 'American' },
    birthYear: 1918,
    deathYear: 2020,
    specialty: { ar: 'ميكانيكا المدارات والحسابات الفضائية', en: 'Orbital Mechanics & Flight Trajectories' },
    educationAndCareer: {
      ar: 'عالمة رياضيات بارزة في NASA أسهمت في حساب مسارات أولى الرحلات الفضائية الأمريكية المأهولة، بما فيها مهمة Friendship 7 وبرنامج أبولو 11.',
      en: 'Trailblazing NASA mathematician whose precision trajectory calculations verified the orbital flights of Project Mercury and the Apollo 11 Moon landing.',
    },
    achievements: {
      ar: ['التحقق اليدوي من حسابات مدار جون غلين بناءً على طلبه المباشر', 'حساب مسارات الالتقاء القمري لبرنامج أبولو', 'وسام الحرية الرئاسي تقديراً لخدماتها العلمية'],
      en: ['Verified John Glenn’s Friendship 7 orbital trajectory calculations', 'Calculated lunar rendezvous trajectories for Apollo missions', 'Awarded the Presidential Medal of Freedom'],
    },
    contributions: {
      ar: 'رسخت معايير الدقة الرياضية في علم ميكانيكا المدارات وأثبتت دور المنهج العلمي في التحقق من سلامة الرحلات المأهولة.',
      en: 'Set enduring benchmarks for analytical rigor and verification in human spaceflight trajectory design.',
    },
    imageKey: 'sci_johnson',
    references: [
      { id: 'sc-kj-1', title: 'Katherine Johnson Biography — NASA', organization: 'NASA', url: 'https://www.nasa.gov/centers-and-facilities/langley/katherine-johnson-biography/', year: '2025' },
    ],
    lastUpdated: '2026-11-15',
  },
  {
    id: 'yvonne-brill',
    name: { ar: 'إيفون بريل', en: 'Yvonne Brill' },
    nationality: { ar: 'كندية / أمريكية', en: 'Canadian / American' },
    birthYear: 1924,
    deathYear: 2013,
    specialty: { ar: 'هندسة دفع الأقمار الصناعية', en: 'Spacecraft Propulsion Engineering' },
    educationAndCareer: {
      ar: 'مهندسة دفع فضائي رائدة طورت نظام الدفع المقاوم بالهيدرازين المستخدم في تثبيت مدارات مئات الأقمار الصناعية التجارية والعلمية.',
      en: 'Pioneering propulsion engineer who invented the electrothermal hydrazine resistojet thruster system keeping satellites accurately stationed in orbit.',
    },
    achievements: {
      ar: ['ابتكار نظام دفع مداري أطال عمر الأقمار الصناعية بشكل ملموس', 'عضوية الأكاديمية الوطنية للهندسة ووسام التكنولوجيا الوطني'],
      en: ['Invented propulsion technology used across commercial & research satellites', 'Inducted into the National Inventors Hall of Fame'],
    },
    contributions: {
      ar: 'حسّنت موثوقية وكفاءة بقاء الأقمار الصناعية في مداراتها لسنوات إضافية، ما ساهم في استدامة شبكات الطقس والاتصالات العالمية.',
      en: 'Significantly extended orbital lifetimes of weather, communications, and Earth-science spacecraft worldwide.',
    },
    imageKey: 'sci_brill',
    references: [
      { id: 'sc-yb-1', title: 'Yvonne Brill — NASA History', organization: 'NASA', url: 'https://www.nasa.gov', year: '2024' },
    ],
    lastUpdated: '2026-11-06',
  },
  {
    id: 'glushko',
    name: { ar: 'فالنتين غلوشكو', en: 'Valentin Glushko' },
    nationality: { ar: 'أوكراني / سوفيتي', en: 'Soviet (born in Odesa)' },
    birthYear: 1908,
    deathYear: 1989,
    specialty: { ar: 'تصميم المحركات الصاروخية السائلة', en: 'Liquid Rocket Engine Design' },
    educationAndCareer: {
      ar: 'كبير مصممي المحركات الصاروخية في الاتحاد السوفيتي ومؤسس مدرسة تصميم المحركات الشهيرة في مكتب OKB-456 (حالياً Energomash).',
      en: 'Principal designer of liquid rocket engines in the Soviet Union, founding the propulsion lineage now carried on by NPO Energomash.',
    },
    achievements: {
      ar: ['تصميم محركات RD-107/108 التي ما تزال تشغل عائلة Soyuz حتى اليوم', 'تطوير محرك RD-170 القوي وعالي الكفاءة لصاروخ Energia'],
      en: ['Engineered RD-107/108 propulsion still flying on Soyuz rockets', 'Oversaw development of the high-efficiency RD-170 engine family'],
    },
    contributions: {
      ar: 'صاغ أسس دورات الاحتراق المغلقة عالية الكفاءة في المحركات السائلة، وهي أحد أبرز إنجازات الهندسة الحرارية في القرن العشرين.',
      en: 'Pioneered staged-combustion liquid propulsion principles celebrated as a pinnacle of 20th-century thermal engineering.',
    },
    imageKey: 'sci_glushko',
    references: [
      { id: 'sc-gl-1', title: 'Valentin Glushko — Britannica', organization: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/biography/Valentin-Petrovich-Glushko', year: '2024' },
    ],
    lastUpdated: '2026-11-07',
  },
];
