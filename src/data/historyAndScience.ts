import type { HistoryMilestone, ReferenceItem, ResearchReport, ScienceModule } from '../types/encyclopedia';

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    id: 'ms-ancient',
    year: 1232,
    displayYear: { ar: 'القرن 13 (حوالي 1232م)', en: '13th Century (~1232)' },
    era: 'ancient',
    title: { ar: 'السهام النارية وبدايات الصواريخ في الصين', en: 'Fire Arrows & Early Chinese Rocketry' },
    summary: {
      ar: 'وثّقت النصوص الصينية القديمة مثل «هوولونغ جينغ» استخدام أنابيب محشوة بالبارود مربوطة بالسهام كأقدم تطبيق عملي لمبدأ الدفع التفاعلي.',
      en: 'Historic Chinese manuscripts such as the Huolongjing documented gunpowder-propelled arrows—the earliest practical manifestation of reactive rocket propulsion.',
    },
    significance: {
      ar: 'شكلت هذه الابتكارات البداية الفعلية لانتقال البشرية من المقذوفات الميكانيكية إلى الدفع الذاتي بالغازات المتوسعة.',
      en: 'Marked humanity’s transition from purely mechanical projectiles to self-propelled reaction devices.',
    },
    region: { ar: 'الصين وشرق آسيا', en: 'China & East Asia' },
    imageKey: 'hist_ancient',
    source: { id: 'hs-1', title: 'Brief History of Rockets', organization: 'NASA Glenn Research Center', url: 'https://www.grc.nasa.gov/www/k-12/rocket/BottleRocket/historyofrocketry.html', year: '2024' },
  },
  {
    id: 'ms-congreve',
    year: 1805,
    displayYear: { ar: '1805م', en: '1805' },
    era: 'ancient',
    title: { ar: 'صواريخ كونغريف وتطور الصواريخ في أوروبا', en: 'Congreve Rockets & European Adoption' },
    summary: {
      ar: 'أدخل المهندس البريطاني ويليام كونغريف هياكل معدنية موحدة وتوازناً محسّناً مستلهماً من تجارب الصواريخ الهندية في ميسور.',
      en: 'Inspired by earlier Mysorean iron-cased rockets in India, William Congreve introduced standardized metal casings and aerodynamic guide sticks across Europe.',
    },
    significance: {
      ar: 'نقلت الصواريخ من التجارب الحرفية إلى التصنيع القياسي، ودفعت إلى دراسة الاستقرار الهوائي في القرن التاسع عشر.',
      en: 'Transitioned rocketry toward standardized metallurgy and systematic flight stability studies.',
    },
    region: { ar: 'أوروبا والهند', en: 'Europe & South Asia' },
    imageKey: 'hist_congreve',
    source: { id: 'hs-2', title: 'Congreve Rocket — Britannica', organization: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/technology/Congreve-rocket', year: '2025' },
  },
  {
    id: 'ms-goddard',
    year: 1926,
    displayYear: { ar: '16 مارس 1926', en: 'March 16, 1926' },
    era: 'pioneers',
    title: { ar: 'أول صاروخ يعمل بالوقود السائل (غودارد)', en: 'First Liquid-Propellant Rocket Flight' },
    summary: {
      ar: 'أطلق روبرت غودارد في أوبورن بماساتشوستس أول صاروخ مدفوع بالوقود السائل، وُصف بأنه «كيتي هوك» عصر الفضاء رغم ارتفاعه المتواضع.',
      en: 'Robert H. Goddard launched the world’s first liquid-fueled rocket in Auburn, Massachusetts—a modest 2.5-second hop hailed as the Kitty Hawk of rocketry.',
    },
    significance: {
      ar: 'برهن عملياً على تفوق الدفع السائل القابل للتحكم في الإيقاف والتشغيل على الأنابيب الصلبة القديمة.',
      en: 'Proved controllable liquid propulsion could power future high-altitude and orbital flight.',
    },
    region: { ar: 'الولايات المتحدة', en: 'United States' },
    imageKey: 'hist_goddard_1926',
    source: { id: 'hs-3', title: 'Robert Goddard’s 1926 Launch', organization: 'NASA', url: 'https://www.nasa.gov/history/95-years-ago-goddard-launches-first-liquid-fueled-rocket/', year: '2024' },
  },
  {
    id: 'ms-v2',
    year: 1944,
    displayYear: { ar: '1942 – 1944', en: '1942 – 1944' },
    era: 'wwii',
    title: { ar: 'الحرب العالمية الثانية وبداية العبور إلى الفضاء', en: 'WWII & First Man-Made Object to Cross Space' },
    summary: {
      ar: 'خلال الحرب العالمية الثانية طُوّر صاروخ A-4 (V-2) كأول صاروخ باليستي بعيد المدى في التاريخ، وتجاوز عام 1944 حاجز الفضاء (100 كم) عمودياً.',
      en: 'During WWII, the A-4 (V-2) emerged as the first long-range ballistic rocket and, in 1944 test flights, became the first human-built object to cross the boundary of space.',
    },
    significance: {
      ar: 'على الرغم من طابعه الحربي المأساوي، إلا أن أنظمة التوجيه والدفع التي دُرست فيه سرّعت لاحقاً انطلاق أبحاث استكشاف الفضاء المدني في العالم.',
      en: 'Despite its tragic wartime origin, lessons in propulsion, telemetry, and upper-atmosphere flight directly accelerated post-war scientific rocketry.',
    },
    region: { ar: 'أوروبا', en: 'Europe' },
    imageKey: 'hist_v2',
    source: { id: 'hs-4', title: 'V-2 Rocket — Historical Archive', organization: 'Smithsonian NASM', url: 'https://airandspace.si.edu/collection-objects/v-2-rocket/nasm_A19600342000', year: '2025' },
  },
  {
    id: 'ms-sputnik',
    year: 1957,
    displayYear: { ar: '4 أكتوبر 1957', en: 'October 4, 1957' },
    era: 'cold_war',
    title: { ar: 'سبوتنيك 1 وانطلاق سباق الفضاء', en: 'Sputnik 1 & Dawn of the Space Age' },
    summary: {
      ar: 'أطلق الاتحاد السوفيتي القمر الصناعي سبوتنيك 1 عبر صاروخ R-7، ليفتتح عصر المدار الأرضي والاتصالات الفضائية ويدفع العالم لتأسيس وكالات الفضاء الوطنية.',
      en: 'Launched aboard the Soviet R-7 booster, Sputnik 1 entered Earth orbit, igniting the Space Race and leading swiftly to the creation of NASA and global space agencies.',
    },
    significance: {
      ar: 'أثبت إمكانية الوصول الدائم إلى المدار الأرضي وربط العالم عبر الأقمار الصناعية.',
      en: 'Demonstrated sustained artificial Earth orbit and inaugurated the modern satellite era.',
    },
    region: { ar: 'الاتحاد السوفيتي', en: 'Soviet Union' },
    imageKey: 'hist_sputnik',
    source: { id: 'hs-5', title: 'Sputnik and the Dawn of the Space Age', organization: 'NASA History', url: 'https://www.nasa.gov/history/sputnik/', year: '2025' },
  },
  {
    id: 'ms-apollo',
    year: 1969,
    displayYear: { ar: '16 يوليو 1969', en: 'July 16, 1969' },
    era: 'cold_war',
    title: { ar: 'صاروخ Saturn V ومهمة أبولو 11 إلى القمر', en: 'Saturn V & Apollo 11 Moon Landing' },
    summary: {
      ar: 'أطلق صاروخ Saturn V العملاق ثلاثي المراحل رواد أبولو 11 في أعظم إنجاز هندسي للقرن العشرين، واضعاً أول إنسان على سطح القمر.',
      en: 'The towering three-stage Saturn V launched Apollo 11 toward the Moon, enabling humanity’s first footsteps on another celestial body.',
    },
    significance: {
      ar: 'برهن على نضج هندسة الأنظمة الضخمة، والكمبيوتر الرقمي للطيران، والملاحة الفضائية الدقيقة.',
      en: 'Validated super heavy-lift staging, digital flight avionics, and precision lunar navigation.',
    },
    region: { ar: 'الولايات المتحدة', en: 'United States' },
    imageKey: 'hist_apollo',
    source: { id: 'hs-6', title: 'Apollo 11 Mission Overview', organization: 'NASA', url: 'https://www.nasa.gov/mission/apollo-11/', year: '2025' },
  },
  {
    id: 'ms-shuttle',
    year: 1981,
    displayYear: { ar: '12 أبريل 1981', en: 'April 12, 1981' },
    era: 'cold_war',
    title: { ar: 'المكوك الفضائي وإطلاق أول مركبة مدارية مجنحة', en: 'STS-1 & Reusable Space Shuttle Era' },
    summary: {
      ar: 'مثّل إطلاق Columbia (STS-1) دخول أول مركبة فضائية مدارية قابلة لإعادة الاستخدام الجزئي والهبوط كطائرة شراعية، وقد أسهمت في بناء محطة الفضاء الدولية وتلسكوب هابل.',
      en: 'Columbia’s maiden flight inaugurated the Space Shuttle fleet—a partially reusable winged orbiter pivotal to assembling the ISS and servicing the Hubble Space Telescope.',
    },
    significance: {
      ar: 'قدم دروساً علمية حيوية في أنظمة الحماية الحرارية وإدارة الموثوقية وإعادة التجهيز.',
      en: 'Yielded enduring engineering lessons in thermal tiles, safety culture, and orbital maintenance.',
    },
    region: { ar: 'الولايات المتحدة', en: 'United States' },
    imageKey: 'hist_shuttle',
    source: { id: 'hs-7', title: 'Space Shuttle Archive', organization: 'NASA', url: 'https://www.nasa.gov/space-shuttle/', year: '2025' },
  },
  {
    id: 'ms-falcon-land',
    year: 2015,
    displayYear: { ar: '21 ديسمبر 2015', en: 'December 21, 2015' },
    era: 'modern',
    title: { ar: 'أول هبوط عمودي لمرحلة صاروخية مدارية', en: 'First Orbital Booster Propulsive Landing' },
    summary: {
      ar: 'نجحت شركة SpaceX في إعادة المرحلة الأولى من صاروخ Falcon 9 للهبوط العمودي الآمن بعد إطلاقها لحمولة مدارية، فاتحةً عصر إعادة الاستخدام الاقتصادي.',
      en: 'SpaceX landed a Falcon 9 first-stage booster vertically after delivering an orbital payload, fundamentally transforming the economics of space access.',
    },
    significance: {
      ar: 'خفضت تكلفة الإطلاق لكل كيلوغرام وسرّعت وتيرة إطلاق الأقمار الصناعية والبحثية عالمياً.',
      en: 'Dramatically increased global launch cadence and inspired reusable designs across continents.',
    },
    region: { ar: 'الولايات المتحدة', en: 'United States' },
    imageKey: 'hist_falcon_land',
    source: { id: 'hs-8', title: 'Orbital Booster Reusability Overview', organization: 'AIAA', url: 'https://www.aiaa.org/', year: '2025' },
  },
  {
    id: 'ms-jwst',
    year: 2021,
    displayYear: { ar: '25 ديسمبر 2021', en: 'December 25, 2021' },
    era: 'modern',
    title: { ar: 'إطلاق تلسكوب جيمس ويب على متن Ariane 5', en: 'James Webb Launch on Ariane 5' },
    summary: {
      ar: 'وضعت أوروبا بالتعاون مع NASA ووكالة الفضاء الكندية أضخم مرصد فضائي بالأشعة تحت الحمراء في مسار دقيق للغاية نحو نقطة لاغرانج الثانية (L2).',
      en: 'An international partnership between NASA, ESA, and CSA placed the largest infrared space observatory on an extraordinarily precise trajectory to Sun-Earth L2.',
    },
    significance: {
      ar: 'دقة الإطلاق وفّرت وقود المرصد الداخلي بما يضاعف عمره التشغيلي العلمي لسنوات طويلة.',
      en: 'Arianespace’s pinpoint injection preserved propellant aboard JWST, extending its science lifetime.',
    },
    region: { ar: 'أوروبا / غويانا الفرنسية', en: 'Europe / French Guiana' },
    imageKey: 'hist_jwst',
    source: { id: 'hs-9', title: 'Webb Telescope Launch', organization: 'ESA / NASA', url: 'https://webb.nasa.gov/', year: '2025' },
  },
  {
    id: 'ms-artemis',
    year: 2022,
    displayYear: { ar: '2022 – المستقبل', en: '2022 – Future' },
    era: 'modern',
    title: { ar: 'برنامج Artemis ومستقبل السفر إلى القمر والمريخ', en: 'Artemis & Next-Generation Deep Space' },
    summary: {
      ar: 'تفتح منظومات الإطلاق الثقيل الحديثة مثل SLS وAriane 6 وبرامج الصين والهند القمرية حقبة جديدة من الاستدامة البشرية خارج الأرض والتحضير لرحلات المريخ.',
      en: 'Next-generation heavy launchers (SLS, Ariane 6, Long March, LVM3) alongside international lunar coalitions are laying the foundation for sustained lunar presence and future Mars missions.',
    },
    significance: {
      ar: 'يرسم معالم القرن الحادي والعشرين نحو اقتصاد فضائي متعدد الجنسيات ومستدام بيئياً.',
      en: 'Defines 21st-century aerospace: international partnerships, sustainable exploration, and reusable architectures.',
    },
    region: { ar: 'عالمي / دولي', en: 'Global Coalition' },
    imageKey: 'hist_artemis',
    source: { id: 'hs-10', title: 'Artemis Program', organization: 'NASA', url: 'https://www.nasa.gov/feature/artemis/', year: '2026' },
  },
];

export const SCIENCE_MODULES: ScienceModule[] = [
  {
    id: 'newton-laws',
    order: 1,
    knowledgeLevel: 'foundational',
    title: { ar: 'أساسيات فيزياء حركة الصواريخ وقوانين نيوتن', en: 'Rocket Motion Physics & Newton’s Laws' },
    summary: {
      ar: 'كيف يتحرك الصاروخ في الفراغ الفضائي دون حاجة إلى هواء «يدفع عليه» استناداً إلى قوانين نيوتن الثلاثة.',
      en: 'Understanding why rockets accelerate effortlessly in the vacuum of space through Newton’s three classical laws of motion.',
    },
    content: {
      ar: 'يقوم مبدأ الطيران الصاروخي بأكمله على التوازن بين القصور الذاتي والقوة الصافية والتفاعل العكسي. فينص القانون الأول على بقاء المركبة على حالتها ما لم تؤثر عليها قوة خارجية؛ ويفسر القانون الثاني كيف يتغير تسارع الصاروخ كلما تغيرت كتلته أثناء الرحلة؛ أما القانون الثالث فيوضح أن طرد الغازات المتسارعة في اتجاه يولد قوة رد فعل مساوية في المقدار ومعاكسة في الاتجاه تدفع الصاروخ للأمام حتى في الفراغ التام.',
      en: 'Spaceflight obeys Newton’s three laws directly. The First Law explains orbital coasting once thrust ceases; the Second Law relates net force and decreasing vehicle mass to rising acceleration; and the Third Law clarifies that accelerating exhaust mass backward produces an equal forward reaction—requiring zero atmosphere to push against.',
    },
    keyConcepts: {
      ar: ['القصور الذاتي والاتزان المداري', 'التغير المستمر لكتلة المركبة', 'قانون الفعل ورد الفعل في الفراغ'],
      en: ['Inertia and orbital coasting', 'Time-varying vehicle mass', 'Action-reaction propulsion in vacuum'],
    },
    imageKey: 'eng_nozzle',
    diagramKey: 'newton',
    references: [
      { id: 'sm-1', title: 'Newton’s Laws of Motion in Rocketry', organization: 'NASA Glenn', url: 'https://www.grc.nasa.gov/www/k-12/rocket/newton.html', year: '2024' },
    ],
    lastUpdated: '2026-11-15',
  },
  {
    id: 'thrust-momentum',
    order: 2,
    knowledgeLevel: 'intermediate',
    title: { ar: 'مفهوم الدفع وحفظ الزخم الخطي', en: 'Thrust & Conservation of Momentum' },
    summary: {
      ar: 'دراسة أكاديمية عامة للعلاقة المفاهيمية بين معدل تدفق الكتلة وسرعة الغازات ومقدار الدفع الناتج.',
      en: 'Conceptual relationship between exhaust velocity, mass-flow rate, and resulting vehicle momentum change.',
    },
    content: {
      ar: 'يُعرّف الدفع على المستوى الأكاديمي بأنه التغير الزمني في الزخم الخطي للغازات الخارجة من نظام الدفع مضافاً إليه أثر فرق الضغط عند مخرج الفوهة. وتُستخدم معادلات التقييم النظرية لتبيان أهمية «الاندفاع النوعي» كمقياس لكفاءة نظام الدفع، تماماً كما يقاس اقتصاد استهلاك الوقود في المركبات الأرضية، دون الدخول في أي حسابات تصنيعية تطبيقية.',
      en: 'Conceptually, thrust arises from accelerating mass out through a diverging nozzle, obeying conservation of linear momentum. Aerospace engineers compare propulsion efficiency using the theoretical concept of specific impulse—analogous to fuel economy—to evaluate mission feasibility.',
    },
    keyConcepts: {
      ar: ['الزخم الخطي ونظام الكتلة المتغيرة', 'الاندفاع النوعي كمؤشر كفاءة نظري', 'تأثير الضغط الجوي الخارجي على الأداء'],
      en: ['Linear momentum conservation', 'Specific impulse as an efficiency index', 'Ambient pressure expansion effects'],
    },
    imageKey: 'hero_engine',
    diagramKey: 'staging',
    references: [
      { id: 'sm-2', title: 'What is Thrust?', organization: 'NASA Glenn', url: 'https://www.grc.nasa.gov/www/k-12/rocket/thrust1.html', year: '2024' },
    ],
    lastUpdated: '2026-11-14',
  },
  {
    id: 'aerodynamics',
    order: 3,
    knowledgeLevel: 'intermediate',
    title: { ar: 'الديناميكا الهوائية والعبور عبر طبقات الجو', en: 'Aerodynamics & Atmospheric Ascent' },
    summary: {
      ar: 'تأثير السحب الهوائي وموجات الصدمة عند اختراق سرعة الصوت أثناء الصعود المداري.',
      en: 'How drag, shockwaves, and dynamic pressure peak during transonic and supersonic rocket ascent.',
    },
    content: {
      ar: 'خلال الدقائق الأولى من الصعود يواجه الصاروخ كثافة هواء مرتفعة وسرعة متزايدة، فيبلغ الضغط الديناميكي الأقصى (Max-Q) حيث تتعرض الهياكل لأعلى إجهاد هوائي. وتُدرس الأشكال الانسيابية لمقدمة المركبة في أنفاق الرياح الفوق صوتية لتقليل المقاومة والاضطراب الهوائي وحماية سلامة الرحلة.',
      en: 'Early ascent exposes launch vehicles to thick air and accelerating speed, culminating in maximum dynamic pressure (Max-Q). Supersonic wind-tunnel research shapes nose cones and fairings to minimize shockwave drag and acoustic buffet.',
    },
    keyConcepts: {
      ar: ['الضغط الديناميكي الأقصى (Max-Q)', 'التدفق تحت الصوتي وفوق الصوتي', 'الاستقرار الهوائي ومركز الضغط'],
      en: ['Maximum dynamic pressure (Max-Q)', 'Subsonic vs. supersonic regimes', 'Center of pressure & stability'],
    },
    imageKey: 'eng_windtunnel',
    diagramKey: 'aerodynamics',
    references: [
      { id: 'sm-3', title: 'Aerodynamics of Rockets', organization: 'NASA Glenn', url: 'https://www.grc.nasa.gov/www/k-12/rocket/rktdrag.html', year: '2024' },
    ],
    lastUpdated: '2026-11-12',
  },
  {
    id: 'propulsion-types',
    order: 4,
    knowledgeLevel: 'foundational',
    title: { ar: 'أنواع أنظمة الدفع: الصلب والسائل والهجين والكهربائي', en: 'Propulsion Types: Solid, Liquid, Hybrid & Electric' },
    summary: {
      ar: 'مقارنة نظرية وأكاديمية بين فئات أنظمة الدفع الفضائي دون أي وصفات أو تعليمات تصنيع.',
      en: 'Academic comparison of primary aerospace propulsion concepts—strictly theoretical and free of formulation recipes.',
    },
    content: {
      ar: 'تعتمد الصواريخ المدارية على أربع فئات رئيسية من الدفع: الأنظمة الصلبة (تتميز بالبساطة والجاهزية التخزينية)، والأنظمة السائلة (تتيح التحكم في مقدار الدفع وإيقاف وإعادة الإشعال)، والأنظمة الهجينة (تجمع بين خزان مؤكسد سائل وطور صلب)، وأنظمة الدفع الكهربائي والأيوني المستخدمة في الفضاء العميق بكفاءة عالية جداً لكن بدفع لطيف طويل الأمد.',
      en: 'Spacecraft rely on four major propulsion concepts: solid motors (mechanically simple, ready-stored), liquid engines (throttleable and restartable for orbital precision), hybrid concepts (combining solid and fluid phases), and electric/ion propulsion (ultra-efficient low thrust for deep-space cruising).',
    },
    keyConcepts: {
      ar: ['قابلية التحكم في الدفع وإعادة الإشعال', 'التوازن بين الكفاءة والبساطة الميكانيكية', 'الدفع الكهربائي في الفضاء العميق'],
      en: ['Throttleability & restart capability', 'Complexity vs. efficiency trade-offs', 'Ion & electric propulsion in deep space'],
    },
    imageKey: 'eng_solid',
    diagramKey: 'propulsion',
    references: [
      { id: 'sm-4', title: 'Rocket Propulsion Overview', organization: 'NASA Glenn', url: 'https://www.grc.nasa.gov/www/k-12/rocket/rktprop.html', year: '2025' },
    ],
    lastUpdated: '2026-11-16',
  },
  {
    id: 'materials-thermal',
    order: 5,
    knowledgeLevel: 'academic',
    title: { ar: 'المواد الهندسية والحرارة والضغط والإجهادات الميكانيكية', en: 'Aerospace Materials, Thermal & Structural Stress' },
    summary: {
      ar: 'كيف تصمد هياكل المركبات الفضائية أمام البرودة الفائقة للخزانات وحرارة الاحتكاك الهوائي الشديدة.',
      en: 'How spacecraft structures endure cryogenic embrittlement, launch vibration, and extreme atmospheric re-entry heat.',
    },
    content: {
      ar: 'يواجه المهندسون الفضائيون مفارقة حرارية حادة: إذ تحتاج الخزانات المبردة لسبائك ألمنيوم-ليثيوم تتحمل درجات حرارة شديدة الانخفاض دون تشقق، بينما تتطلب الدروع الحرارية عند العودة إلى الغلاف الجوي مواد عازلة ومتحملة للحرارة القصوى (مثل البلاط السيراميكي والمواد المتبخرة). ويخضع كل مكون لاختبارات الإجهاد الدوري والاهتزاز الصوتي قبل الموافقة على الطيران.',
      en: 'Spacecraft face extreme thermal gradients: cryogenic tanks employ aluminum-lithium alloys resisting brittle fracture at sub-zero extremes, while re-entry heat shields rely on ceramic tiles or ablative composites to dissipate atmospheric heating safely.',
    },
    keyConcepts: {
      ar: ['سبائك الألمنيوم-ليثيوم وألياف الكربون', 'الدروع الحرارية المتبخرة والسيراميكية', 'تحمل الاهتزازات الصوتية والإجهاد الدوري'],
      en: ['Aluminum-lithium & carbon composites', 'Ablative & ceramic thermal protection', 'Acoustic & cyclic fatigue tolerance'],
    },
    imageKey: 'eng_heatshield',
    references: [
      { id: 'sm-5', title: 'Thermal Protection Systems', organization: 'NASA Ames', url: 'https://www.nasa.gov/ames/', year: '2025' },
    ],
    lastUpdated: '2026-11-13',
  },
  {
    id: 'gnc-avionics',
    order: 6,
    knowledgeLevel: 'academic',
    title: { ar: 'مبادئ التوجيه والملاحة والتحكم (GNC) والاستشعار', en: 'Guidance, Navigation & Control (GNC) & Sensors' },
    summary: {
      ar: 'الثالوث الإلكتروني الذي يحدد موقع المركبة واتجاهها ويحفظ استقرار مسارها نحو المدار.',
      en: 'The avionics triad enabling launch vehicles to measure state, compute corrections, and maintain flight stability.',
    },
    content: {
      ar: 'تتولى الملاحة (Navigation) تحديد موقع المركبة وسرعتها واتجاهها باستخدام الجيروسكوبات ومقاييس التسارع ومتتبعات النجوم، وتقوم وحدة التوجيه (Guidance) بمقارنة المسار الفعلي بالخطة المدارية المطلوبة، بينما ينفذ نظام التحكم (Control) التصحيحات اللازمة للحفاظ على الاستقرار الميكانيكي وسلامة المهمة.',
      en: 'Navigation estimates position and attitude via inertial sensors and star trackers; Guidance compares current state with the target orbital plan; and Control executes stabilizing commands smoothly across every phase of ascent and vacuum flight.',
    },
    keyConcepts: {
      ar: ['وحدات القياس القصوري (IMU)', 'متتبعات النجوم في الفضاء', 'حواسيب الطيران الاحتياطية (Redundancy)'],
      en: ['Inertial measurement concepts (IMU)', 'Optical star trackers in orbit', 'Triple-redundant flight computing'],
    },
    imageKey: 'eng_guidance',
    diagramKey: 'gnc',
    references: [
      { id: 'sm-6', title: 'Guidance, Navigation, and Control', organization: 'NASA Engineering', url: 'https://www.nasa.gov', year: '2025' },
    ],
    lastUpdated: '2026-11-14',
  },
  {
    id: 'comms-telemetry',
    order: 7,
    knowledgeLevel: 'intermediate',
    title: { ar: 'أنظمة الاتصالات والقياس عن بُعد والتتبع', en: 'Communications, Telemetry & Deep-Space Tracking' },
    summary: {
      ar: 'كيف تتبادل المركبات الفضائية البيانات مع مراكز القيادة الأرضية عبر شبكات الهوائيات العالمية.',
      en: 'How ground antenna networks maintain continuous health telemetry and science links with orbital and deep-space missions.',
    },
    content: {
      ar: 'تُبقي شبكات التتبع مثل شبكة الفضاء العميق (Deep Space Network) التابعة لـNASA ومحطات ESA الأرضية على اتصال مستمر مع المركبات عبر موجات الراديو في نطاقات S وX وKa، وتستخدم تقنيات تصحيح الأخطاء الرقمية لضمان وصول البيانات والصور عبر مسافات تمتد لمليارات الكيلومترات.',
      en: 'Global ground stations including NASA’s Deep Space Network and ESA’s Estrack communicate over S-, X-, and Ka-band links using resilient error-correcting telemetry protocols across billions of kilometers.',
    },
    keyConcepts: {
      ar: ['شبكة الفضاء العميق (DSN)', 'نطاقات التردد الفضائي وتصحيح الأخطاء', 'انقطاع الاتصال الحراري عند العودة للجو'],
      en: ['Deep Space Network (DSN)', 'RF frequency bands & error correction', 'Re-entry plasma blackout'],
    },
    imageKey: 'eng_telemetry',
    references: [
      { id: 'sm-7', title: 'NASA Deep Space Network', organization: 'NASA JPL', url: 'https://www.nasa.gov/communicating-with-missions/dsn/', year: '2025' },
    ],
    lastUpdated: '2026-11-12',
  },
  {
    id: 'testing-safety',
    order: 8,
    knowledgeLevel: 'academic',
    title: { ar: 'الاختبارات والمحاكاة الهندسية والسلامة والجودة والموثوقية', en: 'Testing, Simulation, Safety & Reliability' },
    summary: {
      ar: 'من الغرف النظيفة والاختبارات الأرضية إلى ثقافة الجودة الصارمة قبل اعتماد أي رحلة فضائية.',
      en: 'How cleanrooms, digital twins, static qualification, and rigorous safety standards ensure mission reliability.',
    },
    content: {
      ar: 'تخضع كل مركبة فضائية لدورات تحقق صارمة تشمل المحاكاة الرقمية، واختبارات التوافق الكهرومغناطيسي، وغرف التفريغ الحراري، واختبارات القبول الأرضية داخل غرف نظيفة معتمدة. وتضمن هذه المنهجية تقليل المخاطر وحماية أطقم الطيران والبيئة والمناطق السكنية المحيطة بمنصات الإطلاق.',
      en: 'Every aerospace vehicle undergoes multi-tier qualification: digital simulation, thermal-vacuum chamber testing, acoustic checks, and cleanroom integration. Robust reliability engineering protects crews, scientific investments, and public safety downrange.',
    },
    keyConcepts: {
      ar: ['معايير غرف النظافة (ISO Cleanrooms)', 'التحقق البيئي والتفريغ الحراري', 'تحليل أنماط الفشل وإدارة المخاطر'],
      en: ['ISO-certified cleanroom standards', 'Thermal-vacuum & vibration testing', 'Failure modes & risk governance'],
    },
    imageKey: 'eng_cleanroom',
    diagramKey: 'ecosystem',
    references: [
      { id: 'sm-8', title: 'Systems Engineering & Safety Standards', organization: 'NASA', url: 'https://www.nasa.gov/seh/', year: '2025' },
    ],
    lastUpdated: '2026-11-16',
  },
  {
    id: 'cryogenics',
    order: 9,
    knowledgeLevel: 'intermediate',
    title: { ar: 'فيزياء التبريد الفائق (Cryogenics) في الفضاء', en: 'Cryogenic Fluid Storage Principles' },
    summary: {
      ar: 'التحديات العلمية للتعامل مع الغازات المسالة عند درجات حرارة قريبة من الصفر المطلق.',
      en: 'Conceptual engineering challenges of insulating and managing super-chilled aerospace fluids.',
    },
    content: {
      ar: 'تُستخدم السوائل المبردة على نطاق واسع في مهمات الإطلاق الفضائي العميق بفضل كثافتها الطاقية العالية ومخرجاتها النظيفة بيئياً نسبياً. وتتطلب تقنيات عزل حراري متقدمة للحد من التبخر التدريجي (Boil-off) وضمان سلامة الصمامات والأنابيب تحت الانكماش الحراري الشديد.',
      en: 'Super-chilled cryogenic fluids enable high efficiency for deep-space launchers. Aerospace research focuses on multilayer insulation, boil-off mitigation, and structural alloys resistant to extreme thermal contraction.',
    },
    keyConcepts: {
      ar: ['ظاهرة التبخر التدريجي (Boil-off)', 'العزل متعدد الطبقات', 'توافق المعادن مع البرودة القصوى'],
      en: ['Boil-off thermal management', 'Multilayer vacuum insulation', 'Material compatibility at extreme cold'],
    },
    imageKey: 'eng_cryo',
    references: [
      { id: 'sm-9', title: 'Cryogenic Engineering Research', organization: 'NASA Glenn', url: 'https://www.grc.nasa.gov', year: '2024' },
    ],
    lastUpdated: '2026-11-10',
  },
];

export const RESEARCH_REPORTS: ResearchReport[] = [
  {
    id: 'rep-1',
    title: {
      ar: 'اتجاهات الاستدامة وتقليل الحطام الفضائي في المدار الأرضي المنخفض',
      en: 'Orbital Sustainability & Debris Mitigation in Low Earth Orbit',
    },
    organization: 'ESA Space Debris Office',
    year: 2026,
    category: { ar: 'سلامة الفضاء', en: 'Space Safety' },
    knowledgeLevel: 'academic',
    summary: {
      ar: 'تحليل سنوي لمعدل نمو الأقمار الصناعية وإرشادات التخلص الآمن من المراحل العليا للمركبات بعد إتمام المهمة.',
      en: 'Annual assessment of orbital traffic growth and end-of-life upper-stage de-orbiting guidelines.',
    },
    url: 'https://www.esa.int/Space_Safety/Space_Debris',
    imageKey: 'type_satellite_launch',
  },
  {
    id: 'rep-2',
    title: {
      ar: 'خارطة الطريق العلمية لاستكشاف القمر ضمن برنامج Artemis',
      en: 'Artemis Lunar Science & Sustainable Presence Roadmap',
    },
    organization: 'NASA',
    year: 2025,
    category: { ar: 'استكشاف القمر', en: 'Lunar Exploration' },
    knowledgeLevel: 'intermediate',
    summary: {
      ar: 'عرض موثق لأهداف الهبوط القطبي القمري وتكامل مركبات الإطلاق الدولية لدعم الأبحاث المستمرة.',
      en: 'Official roadmap outlining lunar south-pole science objectives and international launch partnerships.',
    },
    url: 'https://www.nasa.gov/feature/artemis/',
    imageKey: 'hist_artemis',
  },
  {
    id: 'rep-3',
    title: {
      ar: 'دليل المعاهدات الدولية للاستخدام السلمي للفضاء الخارجي',
      en: 'International Space Law & Peaceful Uses Compendium',
    },
    organization: 'UNOOSA',
    year: 2025,
    category: { ar: 'القانون الدولي', en: 'Space Law' },
    knowledgeLevel: 'foundational',
    summary: {
      ar: 'مرجع أممي رسمي يجمع معاهدة الفضاء الخارجي (1967) وسجل الأجسام المطلقة إلى المدار.',
      en: 'United Nations reference compiling the 1967 Outer Space Treaty and global object registration standards.',
    },
    url: 'https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties.html',
    imageKey: 'type_civil_science',
  },
  {
    id: 'rep-4',
    title: {
      ar: 'تقييم أداء محركات الإطلاق المبردة الحديثة للمهام العميقة',
      en: 'Advances in Restartable Cryogenic Upper-Stage Engines',
    },
    organization: 'ESA / ArianeGroup',
    year: 2025,
    category: { ar: 'أنظمة الدفع', en: 'Propulsion Science' },
    knowledgeLevel: 'academic',
    summary: {
      ar: 'مراجعة أكاديمية لدور تعدد الإشعال في تحسين كفاءة نشر الكوكبات والأقمار العلمية متعددة المدارات.',
      en: 'Technical review on multi-restart orbital insertion capabilities for flexible scientific missions.',
    },
    url: 'https://www.esa.int/Enabling_Support/Space_Transportation/Ariane',
    imageKey: 'co_arianegroup',
  },
  {
    id: 'rep-5',
    title: {
      ar: 'تقرير المهمات البحثية وشبه المدارية لدراسة طبقة الأيونوسفير',
      en: 'Sub-Orbital Sounding Rockets for Upper-Atmosphere Science',
    },
    organization: 'NASA Wallops',
    year: 2025,
    category: { ar: 'أبحاث الغلاف الجوي', en: 'Atmospheric Research' },
    knowledgeLevel: 'foundational',
    summary: {
      ar: 'ملخص نتائج الحملات السنوية للصواريخ البحثية في قياس الشفق القطبي والطقس الفضائي.',
      en: 'Summary of annual sounding rocket campaigns measuring auroral dynamics and ionospheric weather.',
    },
    url: 'https://www.nasa.gov/sounding-rockets/',
    imageKey: 'type_research',
  },
  {
    id: 'rep-6',
    title: {
      ar: 'التعاون الهندي الدولي في مهمات القمر والشمس والمناخ',
      en: 'ISRO Scientific Missions & Global Launch Cooperation',
    },
    organization: 'ISRO',
    year: 2025,
    category: { ar: 'سياسات الفضاء', en: 'Space Policy' },
    knowledgeLevel: 'intermediate',
    summary: {
      ar: 'توثيق لإنجازات Chandrayaan-3 وAditya-L1 والتكامل العلمي مع المؤسسات الدولية.',
      en: 'Documentation of Chandrayaan-3, Aditya-L1, and open-data collaboration across space agencies.',
    },
    url: 'https://www.isro.gov.in',
    imageKey: 'country_india',
  },
];

export const GLOBAL_REFERENCES: ReferenceItem[] = [
  { id: 'gr-1', title: 'National Aeronautics and Space Administration (NASA)', organization: 'NASA', url: 'https://www.nasa.gov', year: '2026' },
  { id: 'gr-2', title: 'European Space Agency (ESA)', organization: 'ESA', url: 'https://www.esa.int', year: '2026' },
  { id: 'gr-3', title: 'Japan Aerospace Exploration Agency (JAXA)', organization: 'JAXA', url: 'https://global.jaxa.jp', year: '2026' },
  { id: 'gr-4', title: 'Indian Space Research Organisation (ISRO)', organization: 'ISRO', url: 'https://www.isro.gov.in', year: '2026' },
  { id: 'gr-5', title: 'UN Office for Outer Space Affairs (UNOOSA)', organization: 'United Nations', url: 'https://www.unoosa.org', year: '2026' },
  { id: 'gr-6', title: 'American Institute of Aeronautics and Astronautics (AIAA)', organization: 'AIAA', url: 'https://www.aiaa.org', year: '2025' },
  { id: 'gr-7', title: 'IEEE Aerospace & Electronic Systems Society', organization: 'IEEE', url: 'https://ieee-aess.org', year: '2025' },
  { id: 'gr-8', title: 'Encyclopaedia Britannica — Space & Rocketry', organization: 'Britannica', url: 'https://www.britannica.com/technology/rocket-jet-propulsion', year: '2025' },
  { id: 'gr-9', title: 'NASA Glenn Research Center — Beginner’s Guide to Rockets', organization: 'NASA Glenn', url: 'https://www.grc.nasa.gov/www/k-12/rocket/', year: '2024' },
  { id: 'gr-10', title: 'Smithsonian National Air and Space Museum', organization: 'Smithsonian', url: 'https://airandspace.si.edu', year: '2025' },
  { id: 'gr-11', title: 'UN Office for Disarmament Affairs — Missiles', organization: 'UNODA', url: 'https://disarmament.unoda.org/wmd/missiles/', year: '2025' },
  { id: 'gr-12', title: 'Wikimedia Commons — Open Aerospace Archive', organization: 'Wikimedia', url: 'https://commons.wikimedia.org', year: '2026' },
];
