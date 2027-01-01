import type { RocketType } from '../types/encyclopedia';

export const ROCKET_TYPES: RocketType[] = [
  {
    id: 'space-launch',
    order: 1,
    domain: 'space',
    knowledgeLevel: 'foundational',
    title: { ar: 'الصواريخ الفضائية', en: 'Space Launch Vehicles' },
    shortTitle: { ar: 'صواريخ فضائية', en: 'Space Launch' },
    subtitle: {
      ar: 'مركبات الإطلاق المدارية وشبه المدارية المخصصة لنقل البشر والحمولات إلى الفضاء',
      en: 'Orbital and heavy-lift launch vehicles engineered to carry crews and payloads beyond Earth',
    },
    definition: {
      ar: 'الصواريخ الفضائية هي مركبات دفع متعددة المراحل مصممة للتغلب على جاذبية الأرض والوصول إلى السرعة المدارية أو سرعة الإفلات لنقل المركبات الفضائية ورواد الفضاء والحمولات العلمية الثقيلة إلى المدار الأرضي أو القمر أو الكواكب الأخرى.',
      en: 'Space launch vehicles are multi-stage rocket systems designed to overcome Earth’s gravity and atmospheric drag, delivering spacecraft, crewed capsules, and deep-space probes into orbit or interplanetary trajectories.',
    },
    history: {
      ar: 'انطلق عصر الإطلاق الفضائي عام 1957 بإطلاق الصاروخ السوفيتي R-7 الذي حمل القمر الصناعي سبوتنيك 1، ثم بلغ ذروته التاريخية مع صاروخ Saturn V الأمريكي في برنامج أبولو للوصول إلى القمر عام 1969. وفي القرن الحادي والعشرين برزت الصواريخ القابلة لإعادة الاستخدام مثل Falcon 9 ومركبات الإطلاق الثقيل الحديثة مثل SLS وAriane 6.',
      en: 'The orbital age began in 1957 with the R-7 launching Sputnik 1, culminating in the Saturn V during the Apollo Moon landings of 1969. The 21st century ushered in reusable boosters such as Falcon 9 alongside modern heavy-lift systems including SLS, LVM3, and Ariane 6.',
    },
    uses: {
      ar: [
        'إطلاق الرحلات المأهولة إلى محطة الفضاء الدولية والمدارات القمرية',
        'نقل المسابير والتلسكوبات الفضائية العميقة لدراسة المجموعة الشمسية',
        'إرسال وحدات بناء المحطات الفضائية والإمدادات اللوجستية الدورية',
        'إجراء المهمات العلمية الدولية الكبرى لاستكشاف المريخ والقمر',
      ],
      en: [
        'Crewed missions to space stations and lunar orbit',
        'Deploying deep-space probes and flagship telescopes',
        'Transporting modular space station hardware and cargo resupply',
        'International scientific exploration of the Moon, Mars, and outer planets',
      ],
    },
    classification: {
      ar: 'تُصنف حسب القدرة على الحمل إلى: خفيفة، متوسطة، ثقيلة، وفائقة الثقل (Super Heavy-Lift)، كما تُصنف حسب القابلية لإعادة الاستخدام إلى مستهلكة كلياً أو قابلة لإعادة الاستخدام جزئياً أو كلياً.',
      en: 'Classified by payload capacity into light, medium, heavy, and super heavy-lift categories, and by lifecycle into expendable, partially reusable, or fully reusable architectures.',
    },
    generalSpecs: {
      typicalEra: '1957 – Present',
      primaryMedium: { ar: 'الفضاء الخارجي والمدار الأرضي', en: 'Orbital & Deep Space' },
      guidanceClass: { ar: 'ملاحة قصورية وتوجيه مداري مغلق الحلقة', en: 'Inertial & closed-loop orbital guidance' },
      propulsionClass: { ar: 'دفع سائل مبرد أو هجين مع معززات جانبية', en: 'Cryogenic/liquid stages with optional boosters' },
    },
    physicsPrinciples: {
      ar: 'تعتمد الصواريخ الفضائية على قانون نيوتن الثالث (رد الفعل) ومبدأ حفظ الزخم الخطي، حيث يؤدي طرد كتلة عالية السرعة نحو الأسفل إلى توليد قوة دفع صاعدة تتغلب تدريجياً على الوزن والمقاومة الهوائية. ويُستخدم مبدأ تعدد المراحل للتخلص من الكتلة الهيكلية الفارغة ورفع كفاءة الوصول إلى المدار.',
      en: 'Space rockets operate on Newton’s Third Law of Motion and conservation of linear momentum. Ejecting high-velocity exhaust downward generates upward thrust. Multi-stage architecture sheds empty structural mass sequentially to achieve orbital velocity efficiently.',
    },
    technologies: {
      ar: [
        'سبائك الألمنيوم والليثيوم والمواد المركبة عالية المتانة',
        'محركات الدفع المبردة ذات الكفاءة العالية',
        'أنظمة العزل الحراري وإدارة الضغوط الهيكلية',
        'حواسيب الطيران الاحتياطية وأنظمة إنهاء الرحلة الآمنة',
      ],
      en: [
        'Aluminum-lithium alloys and carbon-composite airframes',
        'High-efficiency cryogenic propulsion cycles',
        'Thermal protection and structural load management',
        'Redundant flight computers and automated flight termination systems',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'غطاء الحمولة (Fairing)', en: 'Payload Fairing' },
        function: {
          ar: 'يحمي المركبة الفضائية أو القمر الصناعي من الاحتكاك الهوائي والحرارة والاهتزازات أثناء الصعود عبر الغلاف الجوي.',
          en: 'Shields the spacecraft from aerodynamic pressure, acoustic vibration, and atmospheric heating during ascent.',
        },
      },
      {
        name: { ar: 'المرحلة العليا', en: 'Upper Stage' },
        function: {
          ar: 'تتولى الدفع الدقيق في الفراغ الفضائي لوضع الحمولة في مدارها النهائي المحدد.',
          en: 'Performs precision burns in vacuum to insert the payload into its intended orbital trajectory.',
        },
      },
      {
        name: { ar: 'المرحلة الأولى (المعزز الرئيسي)', en: 'First Stage Booster' },
        function: {
          ar: 'توفر قوة الدفع الكبرى المطلوبة لرفع كامل كتلة المركبة من منصة الإطلاق واجتياز الطبقات الكثيفة من الجو.',
          en: 'Generates the primary lift-off thrust needed to accelerate the full vehicle through the lower atmosphere.',
        },
      },
      {
        name: { ar: 'أنظمة التوجيه والملاحة والتحكم', en: 'Avionics & GNC Bay' },
        function: {
          ar: 'تراقب الوضعية والسرعة والارتفاع وتحافظ على استقرار المسار بالتنسيق مع فوهات الدفع القابلة للتوجيه.',
          en: 'Monitors vehicle attitude, velocity, and altitude while coordinating flight stability.',
        },
      },
    ],
    advantages: {
      ar: [
        'القدرة الوحيدة حالياً على نقل الكتل الكبيرة إلى المدارات الفضائية',
        'مرونة عالية في دعم المهمات العلمية والتجارية العالمية',
        'تقدم متواصل في خفض التكلفة عبر إعادة استخدام المراحل الأولى',
      ],
      en: [
        'Only mature technology capable of placing massive payloads into orbit',
        'Supports diverse scientific, commercial, and crewed missions',
        'Declining launch costs driven by booster reusability',
      ],
    },
    limitations: {
      ar: [
        'ارتفاع نسبة كتلة الوقود مقارنة بكتلة الحمولة النهائية',
        'تعقيد اختبارات السلامة والاعتمادية للمهمات المأهولة',
        'حساسية جداول الإطلاق للظروف الجوية في موقع الإطلاق',
      ],
      en: [
        'Very small payload-to-total-mass fraction imposed by orbital energy needs',
        'Extensive certification overhead for human-rated systems',
        'Launch windows remain sensitive to atmospheric weather conditions',
      ],
    },
    imageKey: 'type_space_launch',
    diagramType: 'orbital',
    references: [
      {
        id: 'ref-sl-1',
        title: 'NASA Space Launch System Reference Guide',
        organization: 'NASA',
        url: 'https://www.nasa.gov/humans-in-space/space-launch-system/',
        year: '2024',
      },
      {
        id: 'ref-sl-2',
        title: 'ESA Launchers Overview',
        organization: 'ESA',
        url: 'https://www.esa.int/Enabling_Support/Space_Transportation',
        year: '2025',
      },
    ],
    lastUpdated: '2026-11-15',
  },
  {
    id: 'satellite-launch',
    order: 2,
    domain: 'civil',
    knowledgeLevel: 'foundational',
    title: { ar: 'صواريخ إطلاق الأقمار الصناعية', en: 'Satellite Launch Vehicles' },
    shortTitle: { ar: 'إطلاق الأقمار', en: 'Satellite Launch' },
    subtitle: {
      ar: 'مركبات مصممة بدقة لنشر أقمار الاتصالات والملاحة ومراقبة الأرض في مدارات محددة',
      en: 'Dedicated orbital carriers optimized to deploy Earth observation, communications, and navigation satellites',
    },
    definition: {
      ar: 'صواريخ إطلاق الأقمار الصناعية هي فئة متخصصة من مركبات الإطلاق المدارية تُحسّن من حيث الكلفة والدقة المدارية لنشر الأقمار الفردية أو الكوكبات المتعددة في المدار المنخفض (LEO) أو المتزامن مع الشمس (SSO) أو الثابت بالنسبة للأرض (GEO).',
      en: 'Satellite launch vehicles are commercial and institutional orbital rockets optimized for cost efficiency and insertion precision, deploying single satellites or rideshare constellations into LEO, SSO, or GEO.',
    },
    history: {
      ar: 'تطورت هذه الفئة بسرعة بعد سبعينيات القرن العشرين مع ازدياد الحاجة لأقمار الاتصالات والطقس. وأصبحت مركبات مثل Ariane وPSLV وFalcon 9 وElectron العمود الفقري للاقتصاد الفضائي العالمي وشبكات الاتصالات والملاحة الحديثة.',
      en: 'Expanding rapidly since the 1970s to meet telecommunications and meteorological demands, vehicles such as Ariane, PSLV, Falcon 9, and Electron form the backbone of the global satellite economy.',
    },
    uses: {
      ar: [
        'نشر أقمار الاتصالات والإنترنت الفضائي والبث التلفزيوني',
        'إطلاق أقمار مراقبة المناخ والكوارث الطبيعية والزراعة',
        'تزويد أنظمة الملاحة العالمية بالأقمار الاحتياطية والتشغيلية',
        'تمكين الجامعات والمؤسسات البحثية من إطلاق الأقمار الصغيرة (CubeSats)',
      ],
      en: [
        'Deploying communications, broadband, and broadcast satellites',
        'Launching weather, climate monitoring, and Earth-imaging spacecraft',
        'Maintaining global navigation satellite constellations',
        'Providing dedicated rideshare access for university CubeSats',
      ],
    },
    classification: {
      ar: 'تُصنف غالباً إلى إطلاق صغير (Small-lift) للأقمار دون طنّين، وإطلاق متوسط إلى ثقيل لكوكبات الأقمار وأقمار المدار الجغرافي الثابت.',
      en: 'Grouped into small-lift dedicated launchers for lightweight payloads and medium-to-heavy carriers for mega-constellations and geostationary missions.',
    },
    generalSpecs: {
      typicalEra: '1970 – Present',
      primaryMedium: { ar: 'LEO / SSO / GTO / GEO', en: 'LEO / SSO / GTO / GEO' },
      guidanceClass: { ar: 'توجيه مداري دقيق ونظم انفصال متسلسلة', en: 'Precision orbital insertion & dispensers' },
      propulsionClass: { ar: 'وقود سائل أو صلب أو مزيج متعدد المراحل', en: 'Liquid, solid, or combined multi-stage' },
    },
    physicsPrinciples: {
      ar: 'يتم ضبط زمن الإطلاق والسمت (Azimuth) والارتفاع المداري بما يضمن بقاء القمر الصناعي في توازن مستمر بين قوة الجاذبية الأرضية وسرعته المماسية، مع تقليل الاهتزازات الميكانيكية للحفاظ على الأجهزة البصرية والإلكترونية الحساسة.',
      en: 'Launch timing, azimuth, and ascent profile balance gravitational attraction with tangential orbital speed while managing acoustic and mechanical loads to safeguard delicate optical and RF instruments.',
    },
    technologies: {
      ar: [
        'أغلفة حمولات معزولة صوتياً وحرارياً',
        'حاضنات توزيع الأقمار المتعددة (Rideshare Dispensers)',
        'أنظمة إشعال متعددة لإعادة توجيه المرحلة العليا',
        'منصات إطلاق مؤتمتة وشبكات تتبع أرضية عالمية',
      ],
      en: [
        'Acoustically damped payload fairings',
        'Multi-satellite rideshare adapters and deployment rings',
        'Multi-restart upper stages for orbital plane changes',
        'Automated ground tracking and telemetry networks',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'محوّل الحمولة (Payload Adapter)', en: 'Payload Adapter' },
        function: {
          ar: 'يربط القمر الصناعي ميكانيكياً وكهربائياً بالمرحلة العليا ويفصله بنعومة عند بلوغ المدار.',
          en: 'Structurally couples the satellite to the upper stage and executes low-shock separation in orbit.',
        },
      },
      {
        name: { ar: 'نظام التوجيه بالمرحلة العليا', en: 'Upper Stage Guidance' },
        function: {
          ar: 'ينفذ مناورات التوجيه الدقيقة لإدخال كل قمر في زاويته المدارية المطلوبة.',
          en: 'Executes attitude control and cut-off precision to hit target orbital parameters.',
        },
      },
      {
        name: { ar: 'خزانات الوقود والهيكل الخارجي', en: 'Propellant Tanks & Airframe' },
        function: {
          ar: 'تشكل الهيكل الحامل الذي يتحمل قوى الضغط والإجهادات أثناء الإقلاع والانطلاق.',
          en: 'Serves as the primary load-bearing fuselage withstanding launch acceleration and aerodynamic loads.',
        },
      },
      {
        name: { ar: 'وحدة التتبع والسلامة', en: 'Telemetry & Safety Module' },
        function: {
          ar: 'تبث بيانات صحة المركبة للمحطات الأرضية طوال مرحلة الصعود.',
          en: 'Transmits live vehicle health and trajectory data to ground control stations.',
        },
      },
    ],
    advantages: {
      ar: [
        'مرونة تجارية عالية لإطلاق أعداد كبيرة من الأقمار في مهمة واحدة',
        'موثوقية تشغيلية قياسية نتيجة تكرار الرحلات',
        'دعم مستمر لخدمات الطقس والاتصالات والملاحة الحيوية',
      ],
      en: [
        'High rideshare efficiency for deploying dozens of satellites per flight',
        'Demonstrated operational reliability across high launch cadences',
        'Direct enabler of global climate, communications, and navigation infrastructure',
      ],
    },
    limitations: {
      ar: [
        'مخاطر الحطام الفضائي إذا لم تُلتزم معايير التخلص من المراحل العليا',
        'الازدحام المتزايد في المدارات الأرضية المنخفضة المرغوبة',
        'تكاليف التأمين العالية على الأقمار العلمية والتجارية الباهظة',
      ],
      en: [
        'Orbital debris concerns if upper stages are not responsibly de-orbited',
        'Growing orbital congestion in popular sun-synchronous belts',
        'High insurance costs for flagship scientific payloads',
      ],
    },
    imageKey: 'type_satellite_launch',
    diagramType: 'satellite',
    references: [
      {
        id: 'ref-sat-1',
        title: 'UNOOSA Space Object Register',
        organization: 'United Nations Office for Outer Space Affairs',
        url: 'https://www.unoosa.org/oosa/osoindex/search-ng.jspx',
        year: '2025',
      },
      {
        id: 'ref-sat-2',
        title: 'ISRO Launch Vehicles Archive',
        organization: 'ISRO',
        url: 'https://www.isro.gov.in/Launchers.html',
        year: '2025',
      },
    ],
    lastUpdated: '2026-11-12',
  },
  {
    id: 'ballistic',
    order: 3,
    domain: 'defense',
    knowledgeLevel: 'intermediate',
    title: { ar: 'الصواريخ الباليستية', en: 'Ballistic Missiles' },
    shortTitle: { ar: 'باليستية', en: 'Ballistic' },
    subtitle: {
      ar: 'نظرة تاريخية وعلمية على المقذوفات الموجهة ذات المسار الباليستي العابر للغلاف الجوي',
      en: 'Historical and scientific overview of rocket-propelled systems following sub-orbital ballistic arcs',
    },
    definition: {
      ar: 'الصاروخ الباليستي هو مركبة صاروخية موجهة تُدفع في المرحلة الأولى من طيرانها، ثم تتبع مساراً منحنياً حراً (باليستياً) يخضع أساساً لقانون الجاذبية ومقاومة الهواء. وتجدر الإشارة إلى أن التقنيات الأساسية للصواريخ الباليستية الأولى تاريخياً هي نفسها التي مهّدت لولادة برامج استكشاف الفضاء المدني.',
      en: 'A ballistic missile is a guided rocket system powered during initial ascent that subsequently coasts along a gravitational sub-orbital trajectory. Historically, early ballistic rocket research directly laid the engineering foundations for civilian space launch vehicles.',
    },
    history: {
      ar: 'ظهر أول نموذج عملي واسع الاستخدام خلال الحرب العالمية الثانية مع صاروخ A-4 (V-2)، وتصاعد التطوير خلال الحرب الباردة في إطار استراتيجيات الردع بين الولايات المتحدة والاتحاد السوفيتي. لاحقاً حُوّلت مشتقات العديد من هذه الصواريخ (مثل R-7 وAtlas وTitan) إلى مركبات سلمية لإطلاق الأقمار الصناعية ورواد الفضاء.',
      en: 'The earliest large-scale operational system was the WWII-era A-4 (V-2), followed by Cold War strategic developments. Many early architectures (such as R-7, Atlas, and Titan) were subsequently repurposed as landmark civilian orbital launch vehicles.',
    },
    uses: {
      ar: [
        'دراسة تاريخ أنظمة الردع الاستراتيجي والتوازن الدولي خلال القرن العشرين',
        'فهم الجذور التاريخية لمركبات الإطلاق الفضائي الحديثة',
        'تحليل معاهدات الحد من انتشار الصواريخ والرقابة الدولية للأمم المتحدة',
      ],
      en: [
        'Historical study of 20th-century deterrence frameworks',
        'Tracing the heritage of modern civilian space launch vehicles',
        'Analyzing international arms-control treaties and UN monitoring efforts',
      ],
    },
    classification: {
      ar: 'تُصنف في الأدبيات العامة والأممية حسب فئات المدى النظري إلى قصيرة المدى (SRBM)، ومتوسطة المدى (MRBM)، وبعيدة المدى/متوسطة عابرة (IRBM)، وعابرة للقارات (ICBM). ويقتصر عرضنا هنا على المفهوم التاريخي والعلمي العام دون أي تفاصيل تنفيذية.',
      en: 'Broadly categorized in open academic and UN literature by theoretical range class (SRBM, MRBM, IRBM, ICBM). Content here remains strictly historical, educational, and non-operational.',
    },
    generalSpecs: {
      typicalEra: '1944 – Present',
      primaryMedium: { ar: 'مسار تحت مداري / طبقات عليا للغلاف الجوي', en: 'Sub-orbital atmospheric arc' },
      guidanceClass: { ar: 'أنظمة ملاحة تاريخية وقصورية عامة', en: 'General inertial navigation concepts' },
      propulsionClass: { ar: 'مفاهيم عامة للدفع الصلب أو السائل', en: 'High-level solid or liquid propulsion concepts' },
    },
    physicsPrinciples: {
      ar: 'ينقسم المسار الباليستي النظري إلى ثلاث مراحل مفاهيمية: مرحلة الدفع النشط، ومرحلة الطيران الحر في الفراغ أو الطبقات العليا تحت تأثير الجاذبية الأرضية، ومرحلة العودة إلى الغلاف الجوي حيث تسود ظواهر الاحتكاك الحراري العالي.',
      en: 'A ballistic trajectory is conceptually divided into three phases: powered boost, unpowered midcourse flight governed primarily by gravity, and atmospheric re-entry dominated by high-speed aerodynamic heating.',
    },
    technologies: {
      ar: [
        'دراسة تاريخ مواد الحماية الحرارية عند العودة من الطبقات العليا',
        'مفاهيم الاستقرار الهيكلي وتقليل الاهتزازات الميكانيكية',
        'أنظمة الرصد الفضائي والإنذار المبكر للأغراض الدفاعية والدبلوماسية',
      ],
      en: [
        'Thermal protection material concepts studied in aerospace history',
        'Structural dynamics and vibration mitigation principles',
        'Space-based early warning observation for treaty verification',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'الهيكل الأسطواني الرئيسي', en: 'Primary Airframe' },
        function: {
          ar: 'يمثل البدن الحامل لمكونات الدفع والتوجيه على المستوى المفاهيمي العام.',
          en: 'Provides the structural envelope integrating propulsion and flight-control bays.',
        },
      },
      {
        name: { ar: 'منظومة الدفع المرحلي', en: 'Propulsion Section' },
        function: {
          ar: 'توفر التسارع المبدئي اللازم لدخول المسار تحت المداري.',
          en: 'Supplies the initial impulse to establish the sub-orbital flight arc.',
        },
      },
      {
        name: { ar: 'قسم التوجيه والتحكم العام', en: 'Guidance Section' },
        function: {
          ar: 'مسؤول عن ضبط الاستقرار العام أثناء مرحلة الدفع الأولية.',
          en: 'Maintains general vehicle orientation during the powered ascent phase.',
        },
      },
      {
        name: { ar: 'مقدمة المركبة والحماية الحرارية', en: 'Nose Cone / Thermal Shell' },
        function: {
          ar: 'مصممة لتحمل الإجهادات الهوائية والحرارية عند الانتقال بين طبقات الجو.',
          en: 'Shaped to withstand aerodynamic drag and thermal loads during high-speed flight.',
        },
      },
    ],
    advantages: {
      ar: [
        'ساهمت أبحاثها التاريخية مباشرة في علوم الفضاء السلمي والأقمار الصناعية',
        'سرعة عبور عالية تُعد موضوعاً مهماً في دراسات الفيزياء الجوية',
      ],
      en: [
        'Early propulsion research catalyzed peaceful spaceflight and satellites',
        'High-altitude re-entry studies advanced spacecraft heat-shield science',
      ],
    },
    limitations: {
      ar: [
        'تخضع لقيود دولية ومعاهدات ضبط تسلح صارمة لحماية الأمن العالمي',
        'ارتفاع تكاليف التطوير ومتطلبات التحقق والمعايير الأخلاقية الدولية',
      ],
      en: [
        'Subject to strict international treaties and non-proliferation regimes',
        'Significant geopolitical, ethical, and safety considerations',
      ],
    },
    imageKey: 'type_ballistic',
    diagramType: 'ballistic',
    references: [
      {
        id: 'ref-bal-1',
        title: 'Ballistic Missile — Historical Overview',
        organization: 'Encyclopaedia Britannica',
        url: 'https://www.britannica.com/technology/ballistic-missile',
        year: '2025',
      },
      {
        id: 'ref-bal-2',
        title: 'Missiles and Disarmament Reference',
        organization: 'United Nations Office for Disarmament Affairs',
        url: 'https://disarmament.unoda.org/wmd/missiles/',
        year: '2024',
      },
    ],
    lastUpdated: '2026-11-10',
  },
  {
    id: 'cruise',
    order: 4,
    domain: 'defense',
    knowledgeLevel: 'intermediate',
    title: { ar: 'الصواريخ المجنحة', en: 'Cruise Missiles' },
    shortTitle: { ar: 'مجنحة', en: 'Cruise' },
    subtitle: {
      ar: 'مركبات طائرة موجهة ذاتياً تعتمد على الرفع الهوائي ومحركات التنفس الهوائي ضمن الغلاف الجوي',
      en: 'Self-guided atmospheric flight vehicles sustained by aerodynamic lift and air-breathing propulsion concepts',
    },
    definition: {
      ar: 'الصواريخ المجنحة هي مركبات طائرة غير مأهولة تعمل كلياً داخل الغلاف الجوي وتبقى مدعومة بقوة الرفع الهوائي الناتجة عن أجنحتها، وتُقاد بمحركات مستمرة طوال مدة الطيران، خلافاً للصواريخ الباليستية ذات المسار القوسي الحر.',
      en: 'Cruise missiles are guided atmospheric vehicles sustained by aerodynamic wing lift and powered continuously throughout flight, fundamentally distinct from gravity-coasting ballistic systems.',
    },
    history: {
      ar: 'يعود المفهوم النظري إلى بدايات القرن العشرين وتبلور عملياً خلال أربعينيات القرن ذاته. ومع تطور الحواسيب الرقمية وأنظمة الملاحة الجغرافية والمحركات التوربينية الصغيرة منذ السبعينيات، أصبحت من أبرز أمثلة تكامل الديناميكا الهوائية والتحكم الآلي.',
      en: 'Conceptualized in the early 20th century and maturing in the 1940s, cruise architectures evolved rapidly from the 1970s onward with compact turbine propulsion and digital terrain-referenced navigation.',
    },
    uses: {
      ar: [
        'دراسة الديناميكا الهوائية تحت الصوتية وفوق الصوتية داخل الغلاف الجوي',
        'فهم التطور التاريخي لأنظمة الطيار الآلي وملاحة مطابقة التضاريس',
        'أبحاث المقارنة الأكاديمية بين الرفع الهوائي والدفع الباليستي',
      ],
      en: [
        'Academic study of subsonic and supersonic aerodynamic stability',
        'Historical examination of autopilot and terrain-matching navigation',
        'Comparative aerospace analysis of winged versus ballistic flight',
      ],
    },
    classification: {
      ar: 'تُصنف في المصادر العامة حسب سرعة الطيران (دون صوتية، فوق صوتية، فرط صوتية) أو حسب منصة الإطلاق العامة (جوية، بحرية، برية).',
      en: 'Classified in open literature by general flight regime (subsonic, supersonic, hypersonic) and launch environment (air, sea, land).',
    },
    generalSpecs: {
      typicalEra: '1944 – Present',
      primaryMedium: { ar: 'الغلاف الجوي المنخفض والمتوسط', en: 'Atmospheric flight envelope' },
      guidanceClass: { ar: 'طيار آلي وملاحة مرجعية عامة', en: 'Autopilot & reference navigation concepts' },
      propulsionClass: { ar: 'محركات تنفس هوائي مستمرة', en: 'Continuous air-breathing propulsion' },
    },
    physicsPrinciples: {
      ar: 'تخضع هذه المركبات لقوى الطيران الأربع الأساسية المعروفة في علم الطيران: الرفع الناتج عن الأجنحة، والوزن، والدفع المستمر، والمقاومة الهوائية، ما يسمح بالحفاظ على ارتفاع وسرعة شبه ثابتين خلال معظم الرحلة.',
      en: 'Governed by the four classical forces of flight—lift, weight, thrust, and drag—enabling sustained, level flight inside the atmosphere rather than parabolic coasting.',
    },
    technologies: {
      ar: [
        'تصميم الأجنحة المطوية والأسطح الهوائية منخفضة المقاومة',
        'مفاهيم الكفاءة الحرارية في محركات التنفس الهوائي',
        'دمج مستشعرات الملاحة الجوية الآلية',
      ],
      en: [
        'Folding wing structures and low-drag airframes',
        'Air-breathing engine thermal efficiency studies',
        'Integrated sensor fusion concepts for autonomous flight',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'الأجنحة وأسطح التوجيه', en: 'Wings & Control Surfaces' },
        function: {
          ar: 'تولد قوة الرفع الهوائي وتتحكم في الاتزان أثناء الطيران المستمر.',
          en: 'Generate aerodynamic lift and regulate pitch, roll, and yaw stability.',
        },
      },
      {
        name: { ar: 'منظومة الدفع الهوائي', en: 'Air-Breathing Engine' },
        function: {
          ar: 'تستخدم أكسجين الغلاف الجوي لتوفير دفع مستمر وكفاءة وقود مرتفعة.',
          en: 'Uses atmospheric oxygen to maintain sustained cruise efficiency.',
        },
      },
      {
        name: { ar: 'حاسوب الملاحة والاتزان', en: 'Navigation Computer' },
        function: {
          ar: 'يعالج بيانات المستشعرات للمحافظة على المسار والارتفاع المقررين.',
          en: 'Processes flight sensor data to maintain planned altitude and heading.',
        },
      },
      {
        name: { ar: 'الهيكل الانسيابي', en: 'Aerodynamic Fuselage' },
        function: {
          ar: 'يضم الأنظمة الداخلية ويقلل من مقاومة الهواء والاحتكاك.',
          en: 'Houses internal subsystems while minimizing aerodynamic drag.',
        },
      },
    ],
    advantages: {
      ar: [
        'كفاءة عالية في استهلاك الطاقة بفضل الاعتماد على أكسجين الهواء',
        'مرونة ديناميكية عالية في تغيير الارتفاع والاتجاه ضمن الغلاف الجوي',
      ],
      en: [
        'High theoretical range-to-weight efficiency using atmospheric oxygen',
        'Continuous aerodynamic maneuverability throughout flight',
      ],
    },
    limitations: {
      ar: [
        'مقيدة بالعمل داخل الغلاف الجوي ولا تستطيع الوصول إلى الفضاء الخارجي',
        'سرعة انتقال أبطأ مقارنة بالمركبات الباليستية العالية',
      ],
      en: [
        'Confined to the atmosphere and incapable of orbital or space flight',
        'Generally lower cruise velocities compared with sub-orbital systems',
      ],
    },
    imageKey: 'type_cruise',
    diagramType: 'cruise',
    references: [
      {
        id: 'ref-cr-1',
        title: 'Cruise Missile — Encyclopaedia Britannica',
        organization: 'Encyclopaedia Britannica',
        url: 'https://www.britannica.com/technology/cruise-missile',
        year: '2025',
      },
      {
        id: 'ref-cr-2',
        title: 'Fundamentals of Atmospheric Flight',
        organization: 'NASA Glenn Research Center',
        url: 'https://www.grc.nasa.gov/www/k-12/airplane/short.html',
        year: '2024',
      },
    ],
    lastUpdated: '2026-11-08',
  },
  {
    id: 'interceptor',
    order: 5,
    domain: 'defense',
    knowledgeLevel: 'intermediate',
    title: { ar: 'الصواريخ الاعتراضية والدفاعية', en: 'Interceptor & Defense Systems' },
    shortTitle: { ar: 'اعتراضية ودفاعية', en: 'Interceptors' },
    subtitle: {
      ar: 'المفاهيم العلمية لأنظمة الدفاع الجوي والفضائي المخصصة لحماية المنشآت والمناطق المأهولة',
      en: 'Scientific concepts behind layered air and missile defense interception architectures',
    },
    definition: {
      ar: 'الصواريخ الاعتراضية هي أنظمة دفاعية سريعة الاستجابة تُستخدم في أطر الدفاع الجوي متعدد الطبقات لرصد واعتراض الأجسام الجوية أو التهديدات القادمة قبل وصولها إلى المناطق المحمية.',
      en: 'Interceptor systems are rapid-response defensive rockets deployed within layered air and missile defense networks to detect and neutralize incoming aerial threats.',
    },
    history: {
      ar: 'تطورت فكرة الاعتراض الجوي الموجه منذ منتصف القرن العشرين لحماية المدن والمنشآت الحيوية، وانتقلت من الأنظمة المبكرة المعتمدة على الرادارات التناظرية إلى شبكات الدفاع الرقمية المتكاملة مثل Patriot وArrow وSM-3.',
      en: 'Emerging in the mid-20th century, defensive interception evolved from early analog radar-directed systems into integrated digital architectures such as Patriot, Arrow, and Aegis SM-3.',
    },
    uses: {
      ar: [
        'دراسة منظومات الدفاع متعدد الطبقات وحماية البنية التحتية المدنية',
        'فهم دور الرادارات والاستشعار عن بُعد في حساب المسارات الزمنية',
        'تحليل التحديات الهندسية للاستجابة السريعة والموثوقية العالية',
      ],
      en: [
        'Studying multi-layered defensive architecture concepts',
        'Understanding the role of radar tracking in aerospace safety',
        'Analyzing rapid-response reliability requirements',
      ],
    },
    classification: {
      ar: 'تُقسم أكاديمياً حسب طبقة الارتفاع الدفاعي إلى: دفاع قريب المدى، ودفاع متوسط، ودفاع عالي الارتفاع وخارج الغلاف الجوي.',
      en: 'Academically structured by defensive tier: low-altitude point defense, medium-altitude theater defense, and upper-tier exo-atmospheric defense.',
    },
    generalSpecs: {
      typicalEra: '1950s – Present',
      primaryMedium: { ar: 'الغلاف الجوي والطبقات العليا', en: 'Atmosphere & upper altitude' },
      guidanceClass: { ar: 'تكامل الرادار وشبكات الاستشعار الدفاعي', en: 'Radar & sensor network concepts' },
      propulsionClass: { ar: 'تسارع مبدئي سريع للاستجابة الزمنية', en: 'Rapid initial acceleration concepts' },
    },
    physicsPrinciples: {
      ar: 'يعتمد الاعتراض على مفاهيم التوقع الرياضي لمسار الأجسام المتحركة، وتكامل شبكات الرادار الأرضية والأقمار الصناعية لتقليل زمن الاستجابة وضمان دقة التنسيق الدفاعي.',
      en: 'Interception relies on predictive trajectory estimation combined with ground radar and satellite observation networks to minimize reaction time.',
    },
    technologies: {
      ar: [
        'رادارات المصفوفة الطورية (Phased Array) للرصد متعدد الاتجاهات',
        'مراكز القيادة والتحكم الرقمية المتكاملة',
        'مفاهيم الدفع القادر على المناورة في الطبقات العليا',
      ],
      en: [
        'Phased-array radar tracking concepts',
        'Integrated command, control, and communications networks',
        'High-altitude attitude control principles',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'مستشعر التتبع الأمامي', en: 'Seeker / Sensor Bay' },
        function: {
          ar: 'يدعم تحديثات الملاحة الدقيقة في المراحل النهائية من الاعتراض.',
          en: 'Provides terminal situational updates to support safe interception.',
        },
      },
      {
        name: { ar: 'وحدة الربط الشبكي', en: 'Data-Link Unit' },
        function: {
          ar: 'تستقبل بيانات المسار العام من منظومات الرادار الأرضية.',
          en: 'Receives trajectory tracking updates from ground radar networks.',
        },
      },
      {
        name: { ar: 'مرحلة الدفع السريع', en: 'Booster Stage' },
        function: {
          ar: 'تمنح المنظومة استجابة أولية سريعة لتحقيق زمن اعتراض قصير.',
          en: 'Delivers swift initial acceleration to reduce time-to-intercept.',
        },
      },
      {
        name: { ar: 'منظومة التحكم بالاتجاه', en: 'Control Actuators' },
        function: {
          ar: 'تُصحح اتجاه الطيران بدقة للحفاظ على استقرار المركبة.',
          en: 'Corrects orientation dynamically during rapid flight maneuvers.',
        },
      },
    ],
    advantages: {
      ar: [
        'عنصر محوري في حماية المدنيين والمنشآت الحيوية ضمن أطر الدفاع الشرعي',
        'دفع تطوير تقنيات الرادار الرقمي والاتصالات السريعة للاستخدامات المدنية أيضاً',
      ],
      en: [
        'Key element in protecting civilian infrastructure and population centers',
        'Spurred advances in phased-array radar used in weather and air traffic control',
      ],
    },
    limitations: {
      ar: [
        'تكلفة تشغيلية مرتفعة مقارنة بتعقيد التكامل الشبكي',
        'حساسية الأداء للتنسيق الكامل بين الرادارات ومراكز القيادة',
      ],
      en: [
        'High system integration complexity and operational cost',
        'Strong reliance on seamless multi-sensor network coordination',
      ],
    },
    imageKey: 'type_interceptor',
    diagramType: 'defense',
    references: [
      {
        id: 'ref-int-1',
        title: 'Air and Missile Defense Overview',
        organization: 'Encyclopaedia Britannica',
        url: 'https://www.britannica.com/technology/antiballistic-missile',
        year: '2025',
      },
      {
        id: 'ref-int-2',
        title: 'IEEE Aerospace and Electronic Systems',
        organization: 'IEEE',
        url: 'https://ieee-aess.org/',
        year: '2025',
      },
    ],
    lastUpdated: '2026-11-05',
  },
  {
    id: 'air-to-air',
    order: 6,
    domain: 'defense',
    knowledgeLevel: 'intermediate',
    title: { ar: 'الصواريخ الجوية', en: 'Air-Launched Missiles' },
    shortTitle: { ar: 'جوية', en: 'Air-Launched' },
    subtitle: {
      ar: 'مفاهيم الصواريخ التي تُطلق من المنصات الجوية وأثر الإطلاق على الديناميكا الهوائية',
      en: 'Historical and aerodynamic overview of missile systems released from airborne platforms',
    },
    definition: {
      ar: 'الصواريخ الجوية هي أنظمة تُحمل على الطائرات وتُطلق منها أثناء الطيران، فتستفيد من الارتفاع والسرعة الابتدائية للطائرة الحاملة في تقليل متطلبات الدفع الأولي مقارنة بالأنظمة الأرضية.',
      en: 'Air-launched missiles are carried and released from aircraft in flight, benefiting from the carrier platform’s initial altitude and airspeed.',
    },
    history: {
      ar: 'نشأت هذه الفئة في أواخر الحرب العالمية الثانية وتطورت بشكل واسع خلال خمسينيات وستينيات القرن العشرين مع انتقال الطيران إلى العصر النفاث وتطور المستشعرات الرادارية والبصرية.',
      en: 'Originating in the late 1940s, air-launched systems matured rapidly during the jet age alongside advances in compact avionics and optical/radar sensing.',
    },
    uses: {
      ar: [
        'دراسة تكامل الديناميكا الهوائية بين الطائرة والملحقات المحمولة',
        'تاريخ تطور المستشعرات الحرارية والرادارية في صناعة الطيران',
        'أبحاث فصل الحمولات الآمن عن الهياكل الجوية بسرعة عالية',
      ],
      en: [
        'Aerodynamic store-separation studies on jet aircraft',
        'History of airborne optical and radar sensor miniaturization',
        'Comparative studies on altitude-assisted propulsion efficiency',
      ],
    },
    classification: {
      ar: 'تُصنف في الأدبيات العامة إلى قصيرة المدى ومتوسطة وبعيدة المدى، وكذلك وفق طبيعة الاستخدام الجوي الدفاعي أو الاستطلاعي.',
      en: 'Categorized in open literature into short, medium, and beyond-visual-range classes based on historical aviation doctrine.',
    },
    generalSpecs: {
      typicalEra: '1950s – Present',
      primaryMedium: { ar: 'طبقات الجو المتوسطة والعليا', en: 'Mid-to-high atmosphere' },
      guidanceClass: { ar: 'مستشعرات بصرية ورادارية مصغرة', en: 'Compact optical/radar concepts' },
      propulsionClass: { ar: 'أنظمة دفع مدمجة عالية الكثافة', en: 'Compact high-density propulsion' },
    },
    physicsPrinciples: {
      ar: 'يقلل الإطلاق من ارتفاع شاهق من مقاومة الهواء الكثيفة قرب سطح الأرض، ويوفر سرعة ابتدائية تزيد من الكفاءة الطاقية الكلية للمركبة أثناء التحليق.',
      en: 'Launching from high altitude reduces aerodynamic drag in dense lower air while imparting substantial initial kinetic energy from the host aircraft.',
    },
    technologies: {
      ar: [
        'تصغير الإلكترونيات وتكامل الأنظمة المدمجة',
        'دراسات النفق الهوائي لظاهرة الفصل الآمن عن جناح الطائرة',
        'المواد خفيفة الوزن المقاومة للتغيرات الحرارية السريعة',
      ],
      en: [
        'Avionics miniaturization and embedded processors',
        'Wind-tunnel store separation aerodynamics',
        'Lightweight alloys tolerant of rapid thermal cycling',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'غطاء المستشعر الأمامي', en: 'Radome / Optical Dome' },
        function: {
          ar: 'يحمي أجهزة الاستشعار الداخلية دون تشويه الموجات الرادارية أو الضوئية.',
          en: 'Protects internal sensors while remaining transparent to target wavelengths.',
        },
      },
      {
        name: { ar: 'الهيكل المدمج وزعانف الاتزان', en: 'Airframe & Stabilizer Fins' },
        function: {
          ar: 'يؤمّن التوازن الهوائي أثناء التحليق بسرعات متفاوتة.',
          en: 'Maintains aerodynamic trim and low drag across varying Mach numbers.',
        },
      },
      {
        name: { ar: 'قسم الدفع المدمج', en: 'Compact Motor Section' },
        function: {
          ar: 'مصمم بأبعاد محدودة تتلاءم مع نقاط التعليق القياسية في الطائرات.',
          en: 'Engineered within strict volume limits for airborne carriage.',
        },
      },
      {
        name: { ar: 'وحدة الطاقة والإلكترونيات', en: 'Avionics & Power Module' },
        function: {
          ar: 'تشغّل أنظمة التوجيه والاتزان خلال زمن الرحلة القصير.',
          en: 'Supplies regulated power to flight-control and sensing systems.',
        },
      },
    ],
    advantages: {
      ar: [
        'مرونة الانتشار عبر منصات الطيران المختلفة',
        'الاستفادة الفيزيائية من ارتفاع وسرعة الإطلاق الأوليين',
      ],
      en: [
        'High deployment flexibility via airborne carrier platforms',
        'Energy efficiency gain from high-altitude release',
      ],
    },
    limitations: {
      ar: [
        'قيود صارمة على الحجم والكتلة للحفاظ على توازن الطائرة الحاملة',
        'تأثر الظروف التشغيلية ببيئة الاهتزاز ودرجات الحرارة العالية والمنخفضة',
      ],
      en: [
        'Strict mass and dimensional envelopes set by carrier aircraft',
        'Exposure to harsh thermal cycling and vibration during captive carry',
      ],
    },
    imageKey: 'type_air_to_air',
    diagramType: 'cruise',
    references: [
      {
        id: 'ref-aa-1',
        title: 'Air-to-Air Missile — Historical Overview',
        organization: 'Encyclopaedia Britannica',
        url: 'https://www.britannica.com/technology/air-to-air-missile',
        year: '2024',
      },
      {
        id: 'ref-aa-2',
        title: 'AIAA Aerospace Research Archive',
        organization: 'AIAA',
        url: 'https://www.aiaa.org/',
        year: '2025',
      },
    ],
    lastUpdated: '2026-11-04',
  },
  {
    id: 'naval',
    order: 7,
    domain: 'defense',
    knowledgeLevel: 'intermediate',
    title: { ar: 'الصواريخ البحرية', en: 'Naval Missile Systems' },
    shortTitle: { ar: 'بحرية', en: 'Naval' },
    subtitle: {
      ar: 'مفاهيم المنظومات الصاروخية المدمجة على السفن والغواصات لأغراض الدفاع البحري',
      en: 'Overview of shipborne and maritime missile architectures and environmental engineering',
    },
    definition: {
      ar: 'الصواريخ البحرية هي أنظمة صاروخية مصممة للعمل انطلاقاً من القطع البحرية السطحية أو الغواصات، وتتميز بهندسة خاصة تقاوم الرطوبة العالية والأملاح وحركة الأمواج المستمرة.',
      en: 'Naval missile systems are engineered for maritime deployment aboard surface vessels or submarines, incorporating strict environmental shielding against corrosion, humidity, and sea-state motion.',
    },
    history: {
      ar: 'أدخلت البحريات العالمية هذه الأنظمة بدءاً من خمسينيات القرن الماضي مع استبدال المدافع الثقيلة تدريجياً بمنظومات الإطلاق الرأسي (VLS) التي تتيح مرونة تخزينية وتكاملية أعلى على متن السفن الحديثة.',
      en: 'Introduced in the 1950s as fleets transitioned from heavy naval artillery, modern ships commonly rely on standardized vertical launching enclosures integrated with shipboard radar networks.',
    },
    uses: {
      ar: [
        'دراسة هندسة مقاومة التآكل البحري في الأنظمة الفضائية والدفاعية',
        'فهم تطور منظومات الإطلاق الرأسي وتوزيع الأوزان على السفن',
        'الأبحاث التاريخية في تطور التكنولوجيا البحرية منذ الحرب الباردة',
      ],
      en: [
        'Studying corrosion resistance and maritime environmental hardening',
        'Understanding vertical launch integration and ship stability',
        'Historical study of post-WWII naval defense evolution',
      ],
    },
    classification: {
      ar: 'تُصنف عامةً إلى منظومات دفاع جوي بحري، ومضادة للسفن، وأنظمة ردع استراتيجي بحرية تُنظم بمعاهدات دولية.',
      en: 'Broadly classified into fleet air defense, anti-ship maritime systems, and treaty-governed strategic maritime categories.',
    },
    generalSpecs: {
      typicalEra: '1950s – Present',
      primaryMedium: { ar: 'البيئة البحرية والساحلية', en: 'Maritime & coastal environment' },
      guidanceClass: { ar: 'متصلة بشبكات الملاحة البحرية والرادار', en: 'Integrated with ship radar networks' },
      propulsionClass: { ar: 'حافظات إطلاق محكمة مقاومة للرطوبة', en: 'Sealed canisters for marine protection' },
    },
    physicsPrinciples: {
      ar: 'يتطلب الإطلاق من منصة بحرية متحركة معالجة حركة التأرجح (Pitch & Roll) للسفينة آنياً عبر أنظمة الملاحة القصورية، إلى جانب ضبط تشتت العادم الحراري بأمان بعيداً عن بنية السفينة.',
      en: 'Launching from a moving vessel requires real-time compensation for pitch, roll, and heave using inertial reference systems, plus safe thermal exhaust management.',
    },
    technologies: {
      ar: [
        'حاويات التخزين المحكمة الإغلاق لحماية الإلكترونيات من الأملاح',
        'معالجة إشارات الرادار فوق سطح البحر المتغير',
        'تصميم الطلاءات والسبائك البحرية المقاومة للتآكل',
      ],
      en: [
        'Hermetically sealed launch canisters for salt-spray protection',
        'Radar signal processing over dynamic sea-clutter environments',
        'Marine-grade protective coatings and corrosion-resistant alloys',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'الحاوية المحكمة (Canister)', en: 'Sealed Launch Canister' },
        function: {
          ar: 'تحمي المركبة أثناء التخزين الطويل من الرطوبة وملوحة البحر.',
          en: 'Shields the vehicle during prolonged maritime storage against humidity and salt.',
        },
      },
      {
        name: { ar: 'أنظمة الربط بالمنصة البحرية', en: 'Platform Interface' },
        function: {
          ar: 'تزامن بيانات الاتجاه والملاحة مع أنظمة السفينة قبل الإطلاق.',
          en: 'Synchronizes heading and navigation references with shipboard systems.',
        },
      },
      {
        name: { ar: 'الهيكل المقاوم للعوامل البحرية', en: 'Corrosion-Resistant Airframe' },
        function: {
          ar: 'يحافظ على السلامة الميكانيكية في بيئة ذات رطوبة مرتفعة.',
          en: 'Preserves structural integrity in high-salinity atmospheric exposure.',
        },
      },
      {
        name: { ar: 'وحدة التوجيه والملاحة', en: 'Maritime Guidance Module' },
        function: {
          ar: 'تتعامل مع الانعكاسات البحرية وتضبط الارتفاع فوق سطح الماء.',
          en: 'Handles dynamic over-water navigation references.',
        },
      },
    ],
    advantages: {
      ar: [
        'توفير حماية شاملة واسعة النطاق للأساطيل والممرات البحرية',
        'معايير عالية جداً في الصيانة والتخزين الآمن لفترات طويلة',
      ],
      en: [
        'Provides broad area coverage for maritime vessels and shipping lanes',
        'Exceptionally durable packaging and storage longevity',
      ],
    },
    limitations: {
      ar: [
        'محدودية السعة التخزينية المتاحة داخل بدن السفينة',
        'تعقيد عمليات الصيانة وإعادة التزود في عرض البحر',
      ],
      en: [
        'Fixed storage volume aboard surface combatants',
        'Complex replenishment logistics at sea',
      ],
    },
    imageKey: 'type_naval',
    diagramType: 'defense',
    references: [
      {
        id: 'ref-nav-1',
        title: 'Naval Missile Systems — Reference',
        organization: 'Encyclopaedia Britannica',
        url: 'https://www.britannica.com/technology/naval-warfare',
        year: '2024',
      },
    ],
    lastUpdated: '2026-11-02',
  },
  {
    id: 'anti-ship',
    order: 8,
    domain: 'defense',
    knowledgeLevel: 'intermediate',
    title: { ar: 'الصواريخ المضادة للسفن', en: 'Anti-Ship Missiles' },
    shortTitle: { ar: 'مضادة للسفن', en: 'Anti-Ship' },
    subtitle: {
      ar: 'نظرة تاريخية وعلمية على تطور الصواريخ البحرية المخصصة للأهداف السطحية',
      en: 'Historical and technical overview of guided systems engineered for surface maritime environments',
    },
    definition: {
      ar: 'الصواريخ المضادة للسفن هي فئة تاريخية وعلمية من الصواريخ الموجهة المصممة للتحليق فوق المسطحات المائية والتعامل مع البيئة البحرية الكهرومغناطيسية والمناخية الخاصة.',
      en: 'Anti-ship missiles are guided systems designed to operate across open water, addressing distinct marine atmospheric and electromagnetic tracking conditions.',
    },
    history: {
      ar: 'برز هذا المفهوم عالمياً خلال ستينيات القرن العشرين وأحدث تحولاً جذرياً في العقيدة البحرية، ما أدى إلى تطوير أنظمة دفاع بحري متعددة الطبقات وإجراءات حماية إلكترونية متقدمة.',
      en: 'Rising to global prominence in the 1960s, anti-ship architectures reshaped naval doctrine and spurred parallel advances in fleet electronic countermeasures and point defense.',
    },
    uses: {
      ar: [
        'دراسة التحولات التاريخية في هندسة السفن وأمن الممرات الدولية',
        'تحليل فيزياء انتشار الموجات الرادارية فوق أسطح البحار',
        'الأبحاث الأكاديمية في الأنظمة المستقلة ومقاومة التداخل المناخي',
      ],
      en: [
        'Historical study of naval architecture and maritime security',
        'Analysis of radar wave propagation above sea surfaces',
        'Research into autonomous weather-tolerant sensing',
      ],
    },
    classification: {
      ar: 'تُصنف في المصادر العامة وفق منصة الإطلاق (سفن، طائرات، سواحل) ونطاق السرعة النظري (دون صوتية أو فوق صوتية).',
      en: 'Documented in open sources by launch platform (ship, air, coastal) and speed class (subsonic or supersonic).',
    },
    generalSpecs: {
      typicalEra: '1960s – Present',
      primaryMedium: { ar: 'سطح البحر والطبقات الجوية الدنيا', en: 'Low-altitude maritime layer' },
      guidanceClass: { ar: 'استشعار ملاحي فوق الماء', en: 'Over-water sensing concepts' },
      propulsionClass: { ar: 'دفع مستمر مدمج طويل المدى', en: 'Sustained maritime cruise concepts' },
    },
    physicsPrinciples: {
      ar: 'تواجه المركبات المحلقة قرب سطح البحر كثافة هوائية أعلى ورطوبة متغيرة، إضافة إلى انعكاسات الأمواج الكهرومغناطيسية (Sea Clutter) التي تتطلب معالجة إشارات دقيقة للتمييز والملاحة.',
      en: 'Flight near the sea surface confronts high air density, humidity variations, and radar reflections from waves (sea clutter) requiring careful signal filtering.',
    },
    technologies: {
      ar: [
        'مقاييس الارتفاع الرادارية الدقيقة فوق سطح الماء',
        'مرشحات معالجة الإشارة لإزالة ضوضاء الأمواج البحرية',
        'حماية المكونات الكهربائية من التآكل والملوحة',
      ],
      en: [
        'Precision radar altimetry concepts over water',
        'Signal filtering techniques for wave-clutter rejection',
        'Marine corrosion-resistant electronic sealing',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'نظام قياس الارتفاع', en: 'Altimetry Module' },
        function: {
          ar: 'يحفظ استقرار الارتفاع الآمن فوق سطح الأمواج المتغيرة.',
          en: 'Supports consistent altitude estimation above changing sea states.',
        },
      },
      {
        name: { ar: 'وحدة المستشعرات البيئية', en: 'Environmental Sensors' },
        function: {
          ar: 'تساعد في التكيف مع الرطوبة وتقلبات الطقس البحري.',
          en: 'Assists stability across variable humidity and weather conditions.',
        },
      },
      {
        name: { ar: 'الأجنحة المدمجة', en: 'Compact Lifting Surfaces' },
        function: {
          ar: 'تولد الرفع الكافي في الهواء البحري الكثيف.',
          en: 'Provides lift efficiently in denser near-surface air.',
        },
      },
      {
        name: { ar: 'الهيكل المقاوم للتآكل', en: 'Sealed Marine Shell' },
        function: {
          ar: 'يحمي الدوائر الداخلية أثناء التخزين الساحلي أو البحري.',
          en: 'Safeguards internal hardware during long marine deployments.',
        },
      },
    ],
    advantages: {
      ar: [
        'ساهمت أبحاثها في تطوير رادارات الملاحة البحرية المدنية والأرصاد فوق المحيطات',
      ],
      en: [
        'Related sensing research aided civil maritime navigation and ocean radar',
      ],
    },
    limitations: {
      ar: [
        'تأثر الدقة بالتغيرات الحادة في الأحوال الجوية والأمواج العالية',
        'تكلفة عالية لمتطلبات الحماية البيئية والصيانة البحرية',
      ],
      en: [
        'Performance affected by severe sea states and atmospheric ducting',
        'Significant engineering overhead for maritime durability',
      ],
    },
    imageKey: 'type_anti_ship',
    diagramType: 'cruise',
    references: [
      {
        id: 'ref-as-1',
        title: 'Surface Warfare & Maritime History',
        organization: 'Encyclopaedia Britannica',
        url: 'https://www.britannica.com/technology/guided-missile',
        year: '2024',
      },
    ],
    lastUpdated: '2026-10-30',
  },
  {
    id: 'anti-aircraft',
    order: 9,
    domain: 'defense',
    knowledgeLevel: 'foundational',
    title: { ar: 'الصواريخ المضادة للطائرات', en: 'Surface-to-Air Systems' },
    shortTitle: { ar: 'مضادة للطائرات', en: 'Surface-to-Air' },
    subtitle: {
      ar: 'مفاهيم الدفاع الجوي الأرضي وتكامل الرادارات الأرضية لحماية الأجواء الوطنية',
      en: 'Foundational concepts of ground-based air defense systems and radar airspace coordination',
    },
    definition: {
      ar: 'الصواريخ المضادة للطائرات (أرض-جو) هي منظومات دفاعية تُطلق من الأرض أو المنصات المتحركة لاعتراض الطائرات والمركبات الجوية المعادية ضمن منظومة حماية متكاملة للأجواء.',
      en: 'Surface-to-air missile systems (SAMs) are ground- or vehicle-launched defensive networks developed to safeguard airspace against hostile aircraft and aerial threats.',
    },
    history: {
      ar: 'ظهرت النماذج الأولى في خمسينيات القرن الماضي لتحل تدريجياً محل المدفعية المضادة للطائرات، وتطورت إلى عائلات تاريخية معروفة مثل Hawk وPatriot وS-300/S-400 وNASAMS.',
      en: 'Introduced in the 1950s to supplement traditional flak artillery, SAM architectures evolved into well-known networked systems including Hawk, Patriot, S-300/S-400, and NASAMS.',
    },
    uses: {
      ar: [
        'دراسة تاريخ شبكات مراقبة المجال الجوي والدفاع المدني',
        'فهم التداخل التقني بين الرادارات المدنية والعسكرية في إدارة الأجواء',
        'مقارنة تطور أجيال الاستشعار عبر سبعين عاماً',
      ],
      en: [
        'Studying the evolution of airspace surveillance and defense',
        'Understanding radar separation between civil and defense air traffic',
        'Comparing generations of sensor engineering over seven decades',
      ],
    },
    classification: {
      ar: 'تُصنف في المراجع المفتوحة حسب طبقة المدى والارتفاع إلى قصيرة المدى، ومتوسطة، وبعيدة المدى.',
      en: 'Grouped in open references into short-, medium-, and long-range airspace coverage tiers.',
    },
    generalSpecs: {
      typicalEra: '1950s – Present',
      primaryMedium: { ar: 'المجال الجوي فوق اليابسة والمنشآت', en: 'Terrestrial airspace layers' },
      guidanceClass: { ar: 'ربط راداري أرضي وشبكات إنذار', en: 'Ground radar & warning coordination' },
      propulsionClass: { ar: 'أنظمة إطلاق سريعة الاستجابة', en: 'Rapid-response launch architectures' },
    },
    physicsPrinciples: {
      ar: 'تعمل المنظومات الدفاعية عبر مبدأ الرصد المستمر وتقدير المتجهات الحركية في الفضاء ثلاثي الأبعاد، مع مراعاة انحناء الأرض وتأثير التضاريس على مدى رؤية الرادار.',
      en: 'Defensive networks estimate 3D motion vectors using continuous radar coverage while accounting for Earth’s curvature and terrain line-of-sight limits.',
    },
    technologies: {
      ar: [
        'رادارات الإنذار المبكر والتعريف (IFF) لحماية الطيران المدني',
        'مراكز القيادة الموزعة والمقاومة للانقطاع',
        'عربات النقل والإطلاق ذات الجاهزية الحركية العالية',
      ],
      en: [
        'Identification Friend or Foe (IFF) protocols protecting civil aviation',
        'Distributed, resilient command networks',
        'Mobile launcher integration for rapid repositioning',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'محطة الرادار الأرضية', en: 'Ground Radar Station' },
        function: {
          ar: 'تكتشف الحركة الجوية وتميز المسارات المدنية عن التهديدات المحتملة.',
          en: 'Detects airspace activity and coordinates tracking telemetry.',
        },
      },
      {
        name: { ar: 'مركز القيادة والتحكم', en: 'Command & Control Unit' },
        function: {
          ar: 'يتولى التحليل وتنظيم التنسيق الآمن داخل المجال الجوي.',
          en: 'Evaluates situational awareness and ensures safe airspace deconfliction.',
        },
      },
      {
        name: { ar: 'منصة الإطلاق', en: 'Launch Platform' },
        function: {
          ar: 'تؤمّن التخزين المحمي والجاهزية الميكانيكية للإطلاق الآمن.',
          en: 'Provides secure carriage and mechanical orientation prior to launch.',
        },
      },
      {
        name: { ar: 'المركبة الاعتراضية', en: 'Interceptor Vehicle' },
        function: {
          ar: 'تنفذ مهمة الاعتراض الدفاعي ضمن نطاق التغطية المحدد.',
          en: 'Performs the defensive response within assigned airspace tiers.',
        },
      },
    ],
    advantages: {
      ar: [
        'ركيزة أساسية لحماية الأجواء الوطنية والمنشآت الحيوية والمدنية',
        'تقنيات التمييز (IFF) أسهمت في تحسين سلامة الملاحة الجوية المدنية',
      ],
      en: [
        'Foundational component of sovereign airspace safety',
        'IFF and radar tracking advancements benefit civil air-traffic management',
      ],
    },
    limitations: {
      ar: [
        'تحدي خط الرؤية الرادارية بسبب التضاريس الجبلية وانحناء الأرض',
        'حاجة ملحة للتنسيق الصارم مع سلطات الطيران المدني لتجنب الحوادث',
      ],
      en: [
        'Terrain masking and Earth curvature limit low-altitude radar horizon',
        'Requires strict coordination protocols with civil aviation authorities',
      ],
    },
    imageKey: 'type_anti_aircraft',
    diagramType: 'defense',
    references: [
      {
        id: 'ref-sam-1',
        title: 'Surface-to-Air Missile — Britannica',
        organization: 'Encyclopaedia Britannica',
        url: 'https://www.britannica.com/technology/surface-to-air-missile',
        year: '2025',
      },
    ],
    lastUpdated: '2026-10-28',
  },
  {
    id: 'anti-tank',
    order: 10,
    domain: 'defense',
    knowledgeLevel: 'foundational',
    title: { ar: 'الصواريخ المضادة للدروع', en: 'Anti-Tank Guided Systems' },
    shortTitle: { ar: 'مضادة للدروع', en: 'Anti-Tank' },
    subtitle: {
      ar: 'مفاهيم تاريخية وتقنية حول تطور أنظمة الاستشعار والتحكم المدمجة المحمولة',
      en: 'Historical and scientific perspective on compact portable guided rocket concepts',
    },
    definition: {
      ar: 'الصواريخ المضادة للدروع هي أنظمة موجهة مدمجة الحجم طُوّرت تاريخياً للتعامل مع الآليات المدرعة، وتُمثّل في التاريخ الهندسي محطة بارزة في تصغير أنظمة الاستشعار البصري والتحكم الإلكتروني.',
      en: 'Anti-tank guided systems are compact, portable or vehicle-mounted rocket architectures that historically exemplified major strides in optical sensor miniaturization and lightweight materials.',
    },
    history: {
      ar: 'انتقلت هذه الفئة منذ خمسينيات القرن الماضي من أجيال التوجيه البصري اليدوي البسيط إلى أنظمة الاستشعار الآلي المتكامل (Fire-and-Forget) بفضل التقدم الهائل في التصوير بالأشعة تحت الحمراء والمعالجات الدقيقة.',
      en: 'Progressing since the 1950s from manual line-of-sight steering to automated optical imaging concepts, this field mirrors the broader evolution of microelectronics and infrared cameras.',
    },
    uses: {
      ar: [
        'دراسة تاريخ تصغير الكاميرات الحرارية وأنظمة الرؤية الآلية',
        'فهم التطور الزمني لأجيال التحكم الكهربائي والمواد المركبة الخفيفة',
      ],
      en: [
        'Studying the history of thermal imaging miniaturization',
        'Understanding generational advances in lightweight structural composites',
      ],
    },
    classification: {
      ar: 'تُصنف تاريخياً إلى أجيال التوجيه الأول والثاني والثالث وفق تطور درجة الأتمتة في المستشعرات.',
      en: 'Historically classified into first-, second-, and third-generation concepts reflecting increasing automation in optical tracking.',
    },
    generalSpecs: {
      typicalEra: '1950s – Present',
      primaryMedium: { ar: 'المجال الأرضي القريب', en: 'Short-range terrestrial envelope' },
      guidanceClass: { ar: 'تطور تاريخي من اليدوي إلى البصري الآلي', en: 'Historical evolution toward optical imaging' },
      propulsionClass: { ar: 'دفع مدمج منخفض الضوضاء والدخان', en: 'Compact low-mass launch concepts' },
    },
    physicsPrinciples: {
      ar: 'تعتمد الأجيال الحديثة مفاهيمياً على فيزياء التصوير الحراري (الأشعة تحت الحمراء) التي تلتقط التباين الحراري للأجسام ضمن مجال الرؤية، مع تصميم هياكل فائقة الخفة لسهولة الحمل.',
      en: 'Modern concepts rely on passive infrared physics detecting thermal contrast across the scene, paired with lightweight ergonomic housings.',
    },
    technologies: {
      ar: [
        'تطور كواشف الأشعة تحت الحمراء المبردة وغير المبردة',
        'تصميم الأنابيب المركبة خفيفة الوزن',
        'البطاريات الحرارية المدمجة عالية الموثوقية',
      ],
      en: [
        'Infrared focal-plane array imaging evolution',
        'Lightweight composite launch tubes',
        'Long-shelf-life compact power units',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'أنبوب الحمل والإطلاق', en: 'Composite Carry Tube' },
        function: {
          ar: 'يحفظ النظام أثناء النقل ويوفر بيئة محمية من الغبار والرطوبة.',
          en: 'Safeguards the unit during transport against environmental debris.',
        },
      },
      {
        name: { ar: 'وحدة التصوير البصري', en: 'Optical / Thermal Unit' },
        function: {
          ar: 'تتيح المراقبة وتحديد التباين الحراري ضمن مجال الرؤية.',
          en: 'Provides visual and infrared scene observation.',
        },
      },
      {
        name: { ar: 'البدن خفيف الوزن', en: 'Lightweight Airframe' },
        function: {
          ar: 'يجمع المكونات الداخلية في كتلة مدمجة سهلة التداول.',
          en: 'Consolidates internal components inside a compact mass envelope.',
        },
      },
      {
        name: { ar: 'نظام التثبيت والتوجيه', en: 'Stabilization System' },
        function: {
          ar: 'يحافظ على اتزان المسار في المسافات القصيرة.',
          en: 'Maintains smooth flight orientation over short ranges.',
        },
      },
    ],
    advantages: {
      ar: [
        'أدت أبحاث مستشعراتها الحرارية إلى تطبيقات مدنية واسعة في الإنقاذ ومكافحة الحرائق',
      ],
      en: [
        'Thermal imaging advances cross-pollinated into search-and-rescue and medical sensors',
      ],
    },
    limitations: {
      ar: [
        'محدودية المدى الأقصى مقارنة بالمنظومات الثقيلة',
        'تأثر المستشعرات البصرية أحياناً بالعوامل الجوية الكثيفة كالضباب والدخان',
      ],
      en: [
        'Limited range envelope relative to larger aerospace systems',
        'Optical sensors can degrade in heavy fog, rain, or atmospheric clutter',
      ],
    },
    imageKey: 'type_anti_tank',
    diagramType: 'defense',
    references: [
      {
        id: 'ref-at-1',
        title: 'Antitank Missile — Historical Reference',
        organization: 'Encyclopaedia Britannica',
        url: 'https://www.britannica.com/technology/antitank-guided-missile',
        year: '2024',
      },
    ],
    lastUpdated: '2026-10-25',
  },
  {
    id: 'research',
    order: 11,
    domain: 'research',
    knowledgeLevel: 'foundational',
    title: { ar: 'الصواريخ البحثية والتجريبية', en: 'Research & Sounding Rockets' },
    shortTitle: { ar: 'بحثية وتجريبية', en: 'Research Rockets' },
    subtitle: {
      ar: 'صواريخ التجارب الجوية وشبه المدارية لدراسة طبقات الغلاف الجوي والجاذبية الصغرى',
      en: 'Sub-orbital research rockets probing the upper atmosphere, ionosphere, and microgravity environments',
    },
    definition: {
      ar: 'الصواريخ البحثية (Sounding Rockets) هي مركبات شبه مدارية غير مأهولة تُطلق لإجراء قياسات علمية في طبقات الغلاف الجوي العليا (50–1500 كم)، وهي المنطقة التي تعلو البالونات الجوية وتقع أسفل مدارات الأقمار الصناعية الدائمة.',
      en: 'Sounding rockets are sub-orbital scientific vehicles designed to carry instruments into the mesosphere, thermosphere, and ionosphere—altitudes too high for balloons and too low for sustained satellites.',
    },
    history: {
      ar: 'اعتمدت وكالات الفضاء العالمية مثل NASA وESA وJAXA وISRO منذ منتصف القرن العشرين على الصواريخ البحثية لاختبار الأجهزة العلمية وتدريب المهندسين الشباب قبل إطلاقهم لمهمات مدارية مكلفة.',
      en: 'Since the 1950s, NASA, ESA, JAXA, and ISRO have relied on sounding rockets to probe auroral physics, test flight hardware, and train generations of aerospace engineers.',
    },
    uses: {
      ar: [
        'قياس تركيب الغلاف الجوي والأيونوسفير وظاهرة الشفق القطبي',
        'إجراء تجارب علمية سريعة في بيئة الجاذبية الصغرى (Microgravity)',
        'اختبار مستشعرات ومعدات الأقمار الصناعية الجديدة قبل اعتمادها مدارياً',
        'البرامج التدريبية للجامعات وكليات الهندسة حول العالم',
      ],
      en: [
        'Sampling upper-atmosphere chemistry, ionosphere dynamics, and auroras',
        'Running minutes-long microgravity experiments for biology and physics',
        'Flight-qualifying new sensors before expensive orbital missions',
        'Hands-on aerospace education for universities worldwide',
      ],
    },
    classification: {
      ar: 'تُصنف حسب عدد المراحل (مرحلة واحدة أو مرحلتين أو ثلاث) وأقصى ارتفاع علمي تبلغه (Apogee).',
      en: 'Categorized by stage count (single, two, or three stages) and peak scientific apogee altitude.',
    },
    generalSpecs: {
      typicalEra: '1945 – Present',
      primaryMedium: { ar: 'طبقة الأيونوسفير وشبه المدار (50–1500 كم)', en: 'Mesosphere to low sub-orbital space' },
      guidanceClass: { ar: 'مبسطة أو متوازنة بالدوران المحوري', en: 'Passive spin-stabilized or active RCS' },
      propulsionClass: { ar: 'معززات تجريبية عالية الاعتمادية ومنخفضة التكلفة', en: 'Cost-effective reliable test motors' },
    },
    physicsPrinciples: {
      ar: 'تصعد هذه الصواريخ في مسار شبه رأسي سريع حتى نقطة الأوج (Apogee) حيث تنعدم الجاذبية الظاهرية لبضع دقائق، مما يتيح جمع قياسات نقية ثم تعود الحمولة عبر مظلة للاسترداد والفحص المخبري.',
      en: 'A steep vertical flight carries instruments to apogee, creating several minutes of high-quality free-fall microgravity before parachute recovery enables direct laboratory inspection.',
    },
    technologies: {
      ar: [
        'أنظمة الاسترداد بالمظلات والوسائد الهوائية للحمولات العلمية',
        'مقاييس الطيف ومستشعرات البلازما والمجال المغناطيسي',
        'منصات قياس عن بُعد سريعة البث لمراكز الأبحاث الأرضية',
      ],
      en: [
        'Parachute and floatation payload recovery systems',
        'Mass spectrometers, plasma probes, and magnetometers',
        'High-rate S-band scientific telemetry links',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'وحدة التجربة العلمية', en: 'Science Payload Section' },
        function: {
          ar: 'تضم المستشعرات والتجارب المخبرية المراد اختبارها في الارتفاعات العليا.',
          en: 'Contains atmospheric sensors or microgravity experiment racks.',
        },
      },
      {
        name: { ar: 'حجرة المظلة والاسترداد', en: 'Recovery Compartment' },
        function: {
          ar: 'تضمن هبوطاً آمناً وسليماً للأجهزة والعينات لاسترجاعها وتحليلها.',
          en: 'Deploys parachutes to return instruments intact for analysis.',
        },
      },
      {
        name: { ar: 'قسم القياس عن بُعد', en: 'Telemetry Section' },
        function: {
          ar: 'يرسل البيانات العلمية فوراً إلى الأرض تحسباً لأي فقدان في البحر.',
          en: 'Downlinks live measurement data during ascent and descent.',
        },
      },
      {
        name: { ar: 'محرك الدفع البحثي', en: 'Sounding Booster' },
        function: {
          ar: 'يرفع الحمولة إلى الارتفاع البحثي المحدد بزمن تحضير قياسي قصير.',
          en: 'Propels the scientific payload cleanly to its target apogee.',
        },
      },
    ],
    advantages: {
      ar: [
        'تكلفة منخفضة للغاية مقارنة بالإطلاق المداري',
        'إمكانية الوصول إلى طبقات جويه فريدة لا تصلها الأقمار الصناعية',
        'مثالية لاختبار الأفكار العلمية المبتكرة بسرعة ومرونة',
      ],
      en: [
        'Fraction of the cost and lead time of orbital launch missions',
        'Direct in-situ access to atmospheric regions unreachable by satellites',
        'Rapid iterative platform for academic and space-agency testing',
      ],
    },
    limitations: {
      ar: [
        'فترة زمنية قصيرة نسبياً لانعدام الوزن (دقائق معدودة)',
        'محدودية وزن وحجم الحمولة العلمية مقارنة بالصواريخ المدارية',
      ],
      en: [
        'Brief microgravity duration (typically 3–15 minutes)',
        'Modest payload mass and volume relative to orbital rockets',
      ],
    },
    imageKey: 'type_research',
    diagramType: 'sounding',
    references: [
      {
        id: 'ref-res-1',
        title: 'NASA Sounding Rockets Program',
        organization: 'NASA Wallops Flight Facility',
        url: 'https://www.nasa.gov/sounding-rockets/',
        year: '2025',
      },
      {
        id: 'ref-res-2',
        title: 'ESA Sounding Rockets & Balloons',
        organization: 'ESA',
        url: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Research',
        year: '2025',
      },
    ],
    lastUpdated: '2026-11-11',
  },
  {
    id: 'civil-science',
    order: 12,
    domain: 'civil',
    knowledgeLevel: 'foundational',
    title: { ar: 'الصواريخ المدنية والعلمية', en: 'Civil & Scientific Launchers' },
    shortTitle: { ar: 'مدنية وعلمية', en: 'Civil & Science' },
    subtitle: {
      ar: 'منظومات الإطلاق السلمية المكرسة لخدمة الأرصاد الجوية والمناخ والأبحاث الكوكبية والتعليم',
      en: 'Peaceful launch vehicles dedicated to meteorology, Earth science, planetary exploration, and education',
    },
    definition: {
      ar: 'تشمل الصواريخ المدنية والعلمية جميع مركبات الإطلاق المطورة والمرخصة حصرياً للأغراض السلمية، بما في ذلك دراسة التغير المناخي والطقس وإطلاق المراصد الفلكية ومشاريع الفضاء الجامعية.',
      en: 'Civil and scientific launchers encompass rockets engineered and operated exclusively for peaceful purposes—climate science, astronomy, planetary discovery, and public-benefit telecommunications.',
    },
    history: {
      ar: 'بدأت هذه المسيرة الدولية مع السنة الجيوفيزيائية الدولية (1957–1958) وتجسدت في معاهدة الفضاء الخارجي للأمم المتحدة عام 1967 التي نصت على أن استكشاف الفضاء يجب أن يكون لخير البشرية جمعاء. وقد أطلقت مركبات مثل Delta II وAriane 5 وPSLV مئات المهمات العلمية التاريخية.',
      en: 'Catalyzed by the International Geophysical Year (1957–58) and anchored by the 1967 UN Outer Space Treaty, vehicles like Delta II, Ariane 5, and PSLV have launched iconic observatories and planetary missions.',
    },
    uses: {
      ar: [
        'إطلاق المراصد الفلكية مثل تلسكوب جيمس ويب وهابل',
        'نقل أقمار التنبؤ بالأعاصير ومراقبة ذوبان الجليد والتصحر',
        'إرسال مهمات استكشاف المريخ والكويكبات لدراسة نشأة الكون',
        'دعم التعاون العلمي الدولي بين وكالات الفضاء والجامعات',
      ],
      en: [
        'Launching flagship observatories such as Hubble and James Webb',
        'Deploying weather satellites tracking cyclones, ice sheets, and droughts',
        'Sending planetary rovers and sample-return missions across the solar system',
        'Fostering peaceful international collaboration among space agencies',
      ],
    },
    classification: {
      ar: 'تُصنف حسب المهمة السلمية إلى صواريخ مراقبة الأرض، ومهمات الفضاء العميق، والمركبات التعليمية والجامعية.',
      en: 'Structured around peaceful mission profiles: Earth observation, planetary science, astronomy, and educational flight access.',
    },
    generalSpecs: {
      typicalEra: '1958 – Present',
      primaryMedium: { ar: 'المدارات العلمية ونقاط لاغرانج (L2)', en: 'Science orbits & Lagrange points (L2)' },
      guidanceClass: { ar: 'دقة حقن مداري فائقة لحفظ عمر المسبار', en: 'Ultra-precise trajectory injection' },
      propulsionClass: { ar: 'معايير سلامة وبيئة صارمة جداً', en: 'Strict reliability & environmental standards' },
    },
    physicsPrinciples: {
      ar: 'تستفيد المهمات الكوكبية من قوانين كبلر ومناورات المقلاع الجاذبي (Gravity Assist) حول الكواكب، مع دقة عالية في لحظة الإطلاق تضمن توفير الوقود الثمين للمسبار ليعمل لعقود.',
      en: 'Planetary missions leverage Keplerian mechanics, launch-window alignment, and gravity-assist flybys; pinpoint launch accuracy preserves onboard spacecraft fuel for multi-decade discoveries.',
    },
    technologies: {
      ar: [
        'غرف النظافة الفائقة (Cleanrooms) لمنع التلوث الحيوي للكواكب',
        'أنظمة الحماية الكوكبية الدولية (Planetary Protection)',
        'الدقة العالية في محاكاة المسارات قبل الإقلاع',
      ],
      en: [
        'ISO-certified payload cleanrooms for contamination control',
        'International planetary protection sterilization protocols',
        'High-fidelity pre-flight orbital trajectory simulation',
      ],
    },
    mainComponents: [
      {
        name: { ar: 'غلاف الحمولة المعقم', en: 'Clean Payload Fairing' },
        function: {
          ar: 'يحفظ التلسكوبات أو المسابير في بيئة معقمة تماماً أثناء التحضير والإطلاق.',
          en: 'Maintains positive-pressure sterile protection for sensitive observatories.',
        },
      },
      {
        name: { ar: 'المرحلة العليا الدقيقة', en: 'High-Precision Upper Stage' },
        function: {
          ar: 'تضع المركبة في مسار الانتقال نحو القمر أو نقاط لاغرانج بدقة عالية.',
          en: 'Delivers the exact velocity needed for interplanetary transfer or L2 insertion.',
        },
      },
      {
        name: { ar: 'وحدة التوجيه والمزامنة', en: 'Mission Flight Computer' },
        function: {
          ar: 'تتحكم في تسلسل الفتح والانفصال ونشر الألواح الشمسية لاحقاً.',
          en: 'Orchestrates ascent events and clean spacecraft release.',
        },
      },
      {
        name: { ar: 'معززات الرفع المتوازنة', en: 'Primary Lift Stages' },
        function: {
          ar: 'تؤمن صعوداً سلساً بأقل مستوى ممكن من الاهتزازات الميكانيكية.',
          en: 'Provides smooth ascent minimizing structural vibration on optical mirrors.',
        },
      },
    ],
    advantages: {
      ar: [
        'تعظيم المعرفة الإنسانية وخدمة الاقتصاد العالمي والتنبؤ بالمناخ',
        'تحقيق إنجازات علمية عابرة للحدود وموثقة بالكامل للجمهور',
      ],
      en: [
        'Generates public scientific knowledge, climate resilience, and open data',
        'Exemplifies peaceful international engineering cooperation',
      ],
    },
    limitations: {
      ar: [
        'اعتمادها على التمويل الحكومي والعلمي طويل الأمد',
        'ندرة نوافذ الإطلاق الكوكبية التي قد تتكرر كل سنتين أو أكثر',
      ],
      en: [
        'Dependent on sustained multi-year public research funding',
        'Constrained planetary launch windows occurring once every 26+ months',
      ],
    },
    imageKey: 'type_civil_science',
    diagramType: 'orbital',
    references: [
      {
        id: 'ref-civ-1',
        title: 'Outer Space Treaty (1967)',
        organization: 'United Nations Office for Outer Space Affairs',
        url: 'https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/introouterspacetreaty.html',
        year: '1967',
      },
      {
        id: 'ref-civ-2',
        title: 'NASA Science Missions Directory',
        organization: 'NASA',
        url: 'https://science.nasa.gov/missions/',
        year: '2025',
      },
    ],
    lastUpdated: '2026-11-16',
  },
];
