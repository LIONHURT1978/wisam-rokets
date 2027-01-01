import type { CountryProfile } from '../types/encyclopedia';

export const COUNTRIES: CountryProfile[] = [
  {
    id: 'usa',
    code: 'USA',
    name: { ar: 'الولايات المتحدة الأمريكية', en: 'United States' },
    region: { ar: 'أمريكا الشمالية', en: 'North America' },
    coordinates: { x: 215, y: 175, lat: 28.57, lng: -80.65 },
    firstOrbitalYear: 1958,
    activeSpaceAgency: 'NASA',
    officialWebsite: 'https://www.nasa.gov',
    domainFocus: ['space', 'civil', 'research', 'defense'],
    overview: {
      ar: 'تُعد الولايات المتحدة من أكبر الدول نشاطاً في تاريخ الفضاء وتكنولوجيا الصواريخ، وتجمع بين برامج حكومية رائدة (NASA) ومنظومة شركات تجارية عالمية تقود ثورة إعادة الاستخدام المداري.',
      en: 'The United States operates the broadest combined civil, scientific, commercial, and defense aerospace ecosystem globally, uniting NASA exploration programs with commercial reusable launch leaders.',
    },
    history: {
      ar: 'بدأت المسيرة الأمريكية بتجارب روبرت غودارد عام 1926، ثم إطلاق Explorer 1 عام 1958، والهبوط التاريخي على القمر عبر برنامج أبولو عام 1969، وتطوير المكوك الفضائي، وصولاً إلى برنامج Artemis وعصر الصواريخ القابلة لإعادة الاستخدام.',
      en: 'Rooted in Robert Goddard’s 1926 liquid-fuel flight, U.S. rocketry achieved Explorer 1 (1958), the Apollo lunar landings (1969), the Space Shuttle era, and today’s Artemis program alongside commercial reusability.',
    },
    institutions: {
      ar: ['NASA (الإدارة الوطنية للملاحة الجوية والفضاء)', 'مختبر الدفع النفاث (JPL)', 'مركز كينيدي للفضاء (KSC)', 'مختبر لينكولن وMIT'],
      en: ['NASA Headquarters & Centers', 'Jet Propulsion Laboratory (JPL)', 'Kennedy Space Center (KSC)', 'Johns Hopkins APL & MIT AeroAstro'],
    },
    spacePrograms: {
      ar: ['برنامج Artemis للعودة إلى القمر', 'تلسكوب جيمس ويب الفضائي', 'استكشاف المريخ (Perseverance)', 'محطة الفضاء الدولية'],
      en: ['Artemis Lunar Program', 'James Webb Space Telescope', 'Mars Exploration (Perseverance)', 'International Space Station'],
    },
    knownCategories: {
      ar: ['صواريخ الإطلاق الثقيل والفائق الثقل', 'صواريخ الأقمار الصناعية القابلة لإعادة الاستخدام', 'الصواريخ البحثية', 'منظومات الدفاع الجوي والصاروخي'],
      en: ['Heavy & super heavy-lift launchers', 'Reusable commercial satellite rockets', 'Sounding & research rockets', 'Integrated missile defense systems'],
    },
    manufacturers: ['spacex', 'lockheed-martin', 'boeing', 'northrop-grumman', 'rtx', 'blue-origin', 'rocket-lab'],
    achievements: {
      ar: ['أول هبوط بشري على سطح القمر (1969)', 'أول هبوط عمودي واستعادة لمرحلة صاروخية مدارية (2015)', 'إرسال مسابير خارج المجموعة الشمسية (Voyager 1 & 2)'],
      en: ['First human lunar landing (1969)', 'First orbital-class booster propulsive landing (2015)', 'Interstellar spacecraft Voyager 1 & 2'],
    },
    imageKey: 'country_usa',
    references: [
      { id: 'c-us-1', title: 'NASA Official Portal', organization: 'NASA', url: 'https://www.nasa.gov', year: '2026' },
      { id: 'c-us-2', title: 'NASA History Division', organization: 'NASA', url: 'https://www.nasa.gov/history/', year: '2025' },
    ],
    lastUpdated: '2026-11-18',
  },
  {
    id: 'russia',
    code: 'RUS',
    name: { ar: 'روسيا (وإرث الاتحاد السوفيتي)', en: 'Russia' },
    region: { ar: 'أوروبا وآسيا', en: 'Eurasia' },
    coordinates: { x: 640, y: 120, lat: 45.96, lng: 63.30 },
    firstOrbitalYear: 1957,
    activeSpaceAgency: 'Roscosmos',
    officialWebsite: 'https://www.roscosmos.ru',
    domainFocus: ['space', 'civil', 'defense'],
    overview: {
      ar: 'ترث روسيا أعرق سجل في تاريخ رحلات الفضاء البشرية من الاتحاد السوفيتي، وتتميز عائلة صواريخ Soyuz بسجل موثوقية وتكرار إطلاق غير مسبوق في تاريخ الطيران الفضائي.',
      en: 'Russia carries forward the foundational legacy of Soviet spaceflight, anchored by the long-running Soyuz launch family with the highest historical flight count in orbital rocketry.',
    },
    history: {
      ar: 'وضع قسطنطين تسيولكوفسكي الأسس النظرية لرحلات الفضاء، وأطلق الاتحاد السوفيتي بقيادة سيرغي كوروليف أول قمر صناعي (سبوتنيك 1 عام 1957) وأول إنسان في الفضاء (يوري غاغارين عام 1961) ومحطة مير الفضائية، وتواصل روسيا تشغيل عائلات Soyuz وProton وAngara.',
      en: 'Building on Tsiolkovsky’s theory and Sergei Korolev’s leadership, the Soviet Union launched Sputnik 1 (1957), Yuri Gagarin (1961), and the Mir station. Today Roscosmos operates Soyuz, Proton, and Angara families.',
    },
    institutions: {
      ar: ['وكالة الفضاء الروسية (Roscosmos)', 'مركز خرونيتشيف', 'NPO Energomash', 'مركز بروغرس'],
      en: ['Roscosmos State Corporation', 'Khrunichev State Research Center', 'NPO Energomash', 'RCC Progress'],
    },
    spacePrograms: {
      ar: ['رحلات Soyuz المأهولة', 'الشراكة في محطة الفضاء الدولية', 'عائلة صواريخ Angara الجديدة'],
      en: ['Crewed Soyuz & Progress missions', 'International Space Station segment', 'Angara modular launch vehicle program'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق مأهولة ومدارية', 'محركات الدفع السائل عالية الكفاءة', 'منظومات الدفاع الجوي الاستراتيجي'],
      en: ['Crewed & orbital launch vehicles', 'Closed-cycle liquid propulsion heritage', 'Ground-based air defense systems'],
    },
    manufacturers: ['roscosmos'],
    achievements: {
      ar: ['أول قمر صناعي في التاريخ (1957)', 'أول رحلة فضائية بشرية (1961)', 'أول امرأة في الفضاء (1963) وأول محطة فضائية دائمة (1971)'],
      en: ['First artificial satellite Sputnik 1 (1957)', 'First human in space Yuri Gagarin (1961)', 'First permanent modular space station (Mir)'],
    },
    imageKey: 'country_russia',
    references: [
      { id: 'c-ru-1', title: 'Roscosmos Portal', organization: 'Roscosmos', url: 'https://www.roscosmos.ru', year: '2025' },
      { id: 'c-ru-2', title: 'Soviet Space Program History', organization: 'Britannica', url: 'https://www.britannica.com/science/space-exploration/The-space-age', year: '2025' },
    ],
    lastUpdated: '2026-11-16',
  },
  {
    id: 'china',
    code: 'CHN',
    name: { ar: 'الصين', en: 'China' },
    region: { ar: 'شرق آسيا', en: 'East Asia' },
    coordinates: { x: 765, y: 185, lat: 19.61, lng: 110.95 },
    firstOrbitalYear: 1970,
    activeSpaceAgency: 'CNSA',
    officialWebsite: 'https://www.cnsa.gov.cn',
    domainFocus: ['space', 'civil', 'research', 'defense'],
    overview: {
      ar: 'تُعد الصين ثالث دولة في العالم ترسل بشراً إلى الفضاء بقدرات مستقلة، وتمتلك محطة الفضاء الدائمة Tiangong وتنفذ مئات الإطلاقات ضمن عائلة صواريخ Long March (المسيرة الطويلة).',
      en: 'China is the third nation to achieve independent human spaceflight, operating the permanent Tiangong space station and a diverse fleet of Long March orbital launchers.',
    },
    history: {
      ar: 'من الاختراع التاريخي للصواريخ الأولى في العصور القديمة إلى تأسيس البرنامج الفضائي الحديث بقيادة تشيان شيوي سن، أطلقت الصين قمرها الأول عام 1970، وأول رائد فضاء عام 2003، ومسبار القمر Chang’e-4 إلى الجانب البعيد للقمر عام 2019.',
      en: 'From ancient gunpowder fire arrows to modern rocketry spearheaded by Qian Xuesen, China launched Dong Fang Hong 1 (1970), its first taikonaut (2003), and the Chang’e-4 landing on the Moon’s far side (2019).',
    },
    institutions: {
      ar: ['إدارة الفضاء الوطنية الصينية (CNSA)', 'مؤسسة علوم وتكنولوجيا الفضاء الصينية (CASC)', 'الأكاديمية الصينية لتكنولوجيا الإطلاق (CALT)'],
      en: ['China National Space Administration (CNSA)', 'CASC', 'China Academy of Launch Vehicle Technology (CALT)'],
    },
    spacePrograms: {
      ar: ['محطة Tiangong الفضائية', 'برنامج استكشاف القمر Chang’e', 'مهمة المريخ Tianwen-1', 'نظام الملاحة BeiDou'],
      en: ['Tiangong Space Station', 'Chang’e Lunar Exploration', 'Tianwen-1 Mars Mission', 'BeiDou Global Navigation'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق ثقيلة ومأهولة', 'صواريخ إطلاق الأقمار التجارية', 'مسابير فضاء عميق'],
      en: ['Crewed & heavy-lift launchers', 'Commercial orbital rockets', 'Deep-space exploration systems'],
    },
    manufacturers: ['casc'],
    achievements: {
      ar: ['أول هبوط على الجانب البعيد من القمر (2019)', 'أول إعادة عينات من الجانب البعيد للقمر (Chang’e-6)', 'تشغيل محطة فضائية متعددة الوحدات (Tiangong)'],
      en: ['First soft landing on the Moon’s far side (2019)', 'Far-side lunar sample return (Chang’e-6)', 'Operational multi-module Tiangong station'],
    },
    imageKey: 'country_china',
    references: [
      { id: 'c-cn-1', title: 'China National Space Administration', organization: 'CNSA', url: 'https://www.cnsa.gov.cn', year: '2025' },
    ],
    lastUpdated: '2026-11-15',
  },
  {
    id: 'india',
    code: 'IND',
    name: { ar: 'الهند', en: 'India' },
    region: { ar: 'جنوب آسيا', en: 'South Asia' },
    coordinates: { x: 695, y: 230, lat: 13.72, lng: 80.23 },
    firstOrbitalYear: 1980,
    activeSpaceAgency: 'ISRO',
    officialWebsite: 'https://www.isro.gov.in',
    domainFocus: ['space', 'civil', 'research'],
    overview: {
      ar: 'تشتهر الهند عبر منظمة ISRO بكفاءة التكلفة والاعتمادية العالية في إطلاق الأقمار الصناعية والمهمات القمرية والمريخية عبر صواريخ PSLV وLVM3.',
      en: 'India’s ISRO is globally recognized for cost-effective engineering, high reliability in orbital delivery via PSLV and LVM3, and landmark lunar and Martian exploration achievements.',
    },
    history: {
      ar: 'أسس فيكرام سارابهاي برنامج الفضاء الهندي في الستينيات لخدمة التنمية الوطنية والاتصالات والطقس. وأطلقت الهند أول قمر محلي عام 1980، وتصدرت المشهد العالمي بالهبوط قرب القطب الجنوبي للقمر مع Chandrayaan-3 عام 2023.',
      en: 'Founded by Vikram Sarabhai in the 1960s to serve telecommunications and societal resilience, India reached orbit independently in 1980 and achieved a historic lunar south-polar landing with Chandrayaan-3 in 2023.',
    },
    institutions: {
      ar: ['منظمة أبحاث الفضاء الهندية (ISRO)', 'مركز فيكرام سارابهاي للفضاء', 'مركز ساتيش داوان للفضاء'],
      en: ['Indian Space Research Organisation (ISRO)', 'Vikram Sarabhai Space Centre', 'Satish Dhawan Space Centre'],
    },
    spacePrograms: {
      ar: ['برنامج Chandrayaan للقمر', 'مهمة الشمس Aditya-L1', 'برنامج Gaganyaan المأهول', 'مهمة المريخ Mangalyaan'],
      en: ['Chandrayaan Lunar Program', 'Aditya-L1 Solar Observatory', 'Gaganyaan Human Spaceflight', 'Mars Orbiter Mission'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق الأقمار المتوسطة والثقيلة (PSLV / GSLV / LVM3)', 'صواريخ بحثية (Rohini)'],
      en: ['Polar & geostationary launchers (PSLV, GSLV, LVM3)', 'Rohini sounding rockets'],
    },
    manufacturers: ['isro'],
    achievements: {
      ar: ['أول دولة تصل إلى مدار المريخ من المحاولة الأولى (2014)', 'أول هبوط ناجح قرب القطب الجنوبي للقمر (2023)', 'إطلاق 104 أقمار صناعية في رحلة واحدة (PSLV-C37)'],
      en: ['First nation to reach Mars orbit on its maiden attempt (2014)', 'First soft landing near lunar south pole (2023)', '104 satellites deployed in a single launch (PSLV-C37)'],
    },
    imageKey: 'country_india',
    references: [
      { id: 'c-in-1', title: 'ISRO Official Website', organization: 'ISRO', url: 'https://www.isro.gov.in', year: '2026' },
    ],
    lastUpdated: '2026-11-16',
  },
  {
    id: 'france',
    code: 'FRA',
    name: { ar: 'فرنسا', en: 'France' },
    region: { ar: 'أوروبا الغربية', en: 'Western Europe' },
    coordinates: { x: 482, y: 150, lat: 48.85, lng: 2.35 },
    firstOrbitalYear: 1965,
    activeSpaceAgency: 'CNES',
    officialWebsite: 'https://cnes.fr',
    domainFocus: ['space', 'civil', 'research', 'defense'],
    overview: {
      ar: 'تُعد فرنسا ثالث قوة تاريخية تصل إلى المدار المستقل (1965) والمحرك الصناعي الأكبر لبرامج صواريخ Ariane الأوروبية ومركز غويانا الفضائي في كورو.',
      en: 'France was the third nation to reach orbit independently (1965) and serves as a cornerstone of European launch autonomy through CNES, ArianeGroup, and the Guiana Space Centre.',
    },
    history: {
      ar: 'من إطلاق القمر Astérix على متن صاروخ Diamant عام 1965 إلى قيادة عائلة Ariane من الجيل الأول وحتى السادس، رسخت فرنسا مكانة أوروبا التنافسية في الإطلاق المداري السلمي.',
      en: 'From launching Astérix atop Diamant in 1965 to spearheading Ariane 1 through Ariane 6, France has anchored Europe’s independent access to space.',
    },
    institutions: {
      ar: ['المركز الوطني للدراسات الفضائية (CNES)', 'مركز غويانا الفضائي (CSG)', 'مختبر ONERA لأبحاث الفضاء والطيران'],
      en: ['Centre National d’Études Spatiales (CNES)', 'Guiana Space Centre (Kourou)', 'ONERA Aerospace Lab'],
    },
    spacePrograms: {
      ar: ['عائلة صواريخ Ariane الأوروبية', 'برامج مراقبة الأرض Copernicus', 'التعاون الدولي في استكشاف المريخ'],
      en: ['Ariane Launcher Family', 'Copernicus Earth Observation', 'International Mars & Jupiter probes'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق ثقيلة ومتوسطة', 'محركات الدفع المبردة الأوروبية (Vulcain / Vinci)', 'أنظمة الدفاع الجوي الأوروبية'],
      en: ['European medium & heavy launchers', 'Cryogenic engines (Vulcain / Vinci)', 'Air defense architectures'],
    },
    manufacturers: ['arianespace', 'arianegroup'],
    achievements: {
      ar: ['ثالث دولة تصل للفضاء بصورة مستقلة (1965)', 'تطوير وتشغيل ميناء الفضاء الأوروبي في كورو قرب خط الاستواء'],
      en: ['Third nation to achieve independent orbital launch (1965)', 'Stewardship of the equatorial Guiana Space Centre'],
    },
    imageKey: 'country_france',
    references: [
      { id: 'c-fr-1', title: 'CNES — French Space Agency', organization: 'CNES', url: 'https://cnes.fr/en', year: '2025' },
    ],
    lastUpdated: '2026-11-12',
  },
  {
    id: 'europe',
    code: 'ESA',
    name: { ar: 'وكالة الفضاء الأوروبية (أوروبا)', en: 'European Space Agency (ESA)' },
    region: { ar: 'أوروبا', en: 'Europe' },
    coordinates: { x: 505, y: 138, lat: 48.84, lng: 2.30 },
    firstOrbitalYear: 1979,
    activeSpaceAgency: 'ESA',
    officialWebsite: 'https://www.esa.int',
    domainFocus: ['space', 'civil', 'research'],
    overview: {
      ar: 'تجمع وكالة الفضاء الأوروبية أكثر من عشرين دولة أوروبية لتنسيق مشاريع الفضاء السلمية، وتشغل عائلة صواريخ Ariane 6 وVega-C لتعزيز الاستقلالية الأوروبية في الإطلاق المداري.',
      en: 'ESA unites over 20 European member states for peaceful space exploration, directing the Ariane 6 and Vega-C launcher architectures and flagship scientific missions.',
    },
    history: {
      ar: 'تأسست ESA عام 1975 لتوحيد الجهود الأوروبية، وأطلقت أول صاروخ Ariane 1 عام 1979، كما شاركت في إطلاق تلسكوب جيمس ويب ومهمات المشتري والشمس والمريخ.',
      en: 'Established in 1975, ESA launched Ariane 1 in 1979 and has since deployed iconic observatories including James Webb, Juice, and Rosetta.',
    },
    institutions: {
      ar: ['وكالة الفضاء الأوروبية (ESA)', 'مركز الأبحاث الفضائية ESTEC في هولندا', 'مركز العمليات ESOC في ألمانيا'],
      en: ['European Space Agency HQ', 'ESTEC Research Centre (Netherlands)', 'ESOC Operations Centre (Germany)'],
    },
    spacePrograms: {
      ar: ['برنامج Ariane 6 وVega-C', 'نظام الملاحة Galileo', 'مهمة Juice لأقمار المشتري'],
      en: ['Ariane 6 & Vega-C', 'Galileo Navigation', 'JUICE Jovian Mission'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق سلمية ومدارية', 'برامج علمية وكوكبية دولية'],
      en: ['Peaceful orbital launch vehicles', 'International planetary science'],
    },
    manufacturers: ['arianespace', 'arianegroup'],
    achievements: {
      ar: ['نجاح إطلاق تلسكوب جيمس ويب بدقة مدارية استثنائية على متن Ariane 5 (2021)', 'أول هبوط على مذنب عبر مهمة Rosetta'],
      en: ['Pinpoint insertion of James Webb on Ariane 5 (2021)', 'First comet landing via Rosetta/Philae'],
    },
    imageKey: 'country_europe',
    references: [
      { id: 'c-eu-1', title: 'European Space Agency', organization: 'ESA', url: 'https://www.esa.int', year: '2026' },
    ],
    lastUpdated: '2026-11-16',
  },
  {
    id: 'uk',
    code: 'GBR',
    name: { ar: 'المملكة المتحدة', en: 'United Kingdom' },
    region: { ar: 'أوروبا الغربية', en: 'Western Europe' },
    coordinates: { x: 470, y: 128, lat: 51.50, lng: -0.12 },
    firstOrbitalYear: 1971,
    activeSpaceAgency: 'UKSA',
    officialWebsite: 'https://www.gov.uk/government/organisations/uk-space-agency',
    domainFocus: ['space', 'civil', 'research'],
    overview: {
      ar: 'تمتلك المملكة المتحدة إرثاً هندسياً عريقاً بدءاً من صواريخ الكونغريف التاريخية وصاروخ Black Arrow، وتركز اليوم على صناعة الأقمار الصغيرة وموانئ الإطلاق الصغير في اسكتلندا.',
      en: 'From 19th-century Congreve rockets to the orbital Black Arrow (1971), the UK today leads in small-satellite manufacturing and emerging northern European vertical spaceports.',
    },
    history: {
      ar: 'أصبحت بريطانيا عام 1971 سادس دولة تطلق قمراً صناعياً بصاروخ محلي (Black Arrow / Prospero)، واليوم تستضيف مراكز تصنيع رائدة للأقمار الصناعية وشركات إطلاق صغير حديثة.',
      en: 'Launching Prospero on Black Arrow in 1971 made the UK the sixth orbital launch nation; modern activity centers on small satellites, orbital logistics, and spaceports.',
    },
    institutions: {
      ar: ['وكالة الفضاء البريطانية (UKSA)', 'مختبر رذرفورد أبليتون (RAL Space)'],
      en: ['UK Space Agency (UKSA)', 'RAL Space Laboratory'],
    },
    spacePrograms: {
      ar: ['تطوير منصات الإطلاق في اسكتلندا', 'مهمات مراقبة المناخ والأقمار الصغيرة'],
      en: ['SaxaVord & Scottish spaceports', 'Earth observation small satellites'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق صغيرة تاريخية وحديثة', 'أنظمة الأقمار الصناعية والاتصالات'],
      en: ['Small-lift launch heritage', 'Satellite engineering & propulsion'],
    },
    manufacturers: [],
    achievements: {
      ar: ['نجاح صاروخ Black Arrow التاريخي (1971)', 'ريادة عالمية في تصميم وبناء الأقمار الصناعية الصغيرة'],
      en: ['Successful orbital launch of Black Arrow (1971)', 'Global leadership in small-satellite design'],
    },
    imageKey: 'country_uk',
    references: [
      { id: 'c-uk-1', title: 'UK Space Agency', organization: 'UK Government', url: 'https://www.gov.uk/government/organisations/uk-space-agency', year: '2025' },
    ],
    lastUpdated: '2026-11-08',
  },
  {
    id: 'germany',
    code: 'DEU',
    name: { ar: 'ألمانيا', en: 'Germany' },
    region: { ar: 'أوروبا الوسطى', en: 'Central Europe' },
    coordinates: { x: 512, y: 130, lat: 52.52, lng: 13.40 },
    firstOrbitalYear: null,
    activeSpaceAgency: 'DLR',
    officialWebsite: 'https://www.dlr.de',
    domainFocus: ['space', 'civil', 'research'],
    overview: {
      ar: 'تضطلع ألمانيا بدور محوري في البحث العلمي الفضائي الأوروبي، وتصنيع المرحلة العليا لصاروخ Ariane 6 في بريمن، وتطوير محركات ومشاريع الإطلاق الأوروبية الصغيرة الحديثة.',
      en: 'Germany plays a vital role in European aerospace R&D through DLR, manufacturing Ariane 6 upper stages in Bremen and fostering emerging European microlauncher startups.',
    },
    history: {
      ar: 'شكلت أبحاث الرواد الألمان في عشرينيات وأربعينيات القرن العشرين نقطة تحول تاريخية معقدة في علوم الصواريخ. وبعد الحرب العالمية الثانية أعادت ألمانيا توجيه قدراتها بالكامل نحو البحث السلمي والتعاون الفضائي الأوروبي.',
      en: 'Following early theoretical societies and the complex WWII rocket era, post-war Germany redirected its aerospace heritage fully toward peaceful European space science and industrial partnerships.',
    },
    institutions: {
      ar: ['مركز الفضاء والطيران الألماني (DLR)', 'مركز عمليات الفضاء الأوروبي (ESOC)', 'منشآت اختبار لامبولدسهاوزن'],
      en: ['German Aerospace Center (DLR)', 'ESA ESOC (Darmstadt)', 'DLR Lampoldshausen Test Center'],
    },
    spacePrograms: {
      ar: ['المساهمة الصناعية في Ariane 6', 'مشاريع الإطلاق الأوروبي الصغير (Microlaunchers)'],
      en: ['Ariane 6 upper-stage manufacturing', 'European commercial microlaunchers'],
    },
    knownCategories: {
      ar: ['هياكل المراحل العليا ومنصات الاختبار المبردة', 'صواريخ الإطلاق الصغيرة الأوروبية'],
      en: ['Upper-stage integration & engine test stands', 'Microlauncher systems'],
    },
    manufacturers: ['arianegroup'],
    achievements: {
      ar: ['بناء أبرز مراكز اختبار المحركات الفضائية في أوروبا', 'تجميع المرحلة العليا لصاروخ Ariane 6 في مدينة بريمن'],
      en: ['Europe’s premier rocket propulsion test facilities', 'Ariane 6 upper-stage production in Bremen'],
    },
    imageKey: 'country_germany',
    references: [
      { id: 'c-de-1', title: 'German Aerospace Center (DLR)', organization: 'DLR', url: 'https://www.dlr.de/en', year: '2025' },
    ],
    lastUpdated: '2026-11-10',
  },
  {
    id: 'japan',
    code: 'JPN',
    name: { ar: 'اليابان', en: 'Japan' },
    region: { ar: 'شرق آسيا', en: 'East Asia' },
    coordinates: { x: 830, y: 175, lat: 30.39, lng: 130.97 },
    firstOrbitalYear: 1970,
    activeSpaceAgency: 'JAXA',
    officialWebsite: 'https://global.jaxa.jp',
    domainFocus: ['space', 'civil', 'research'],
    overview: {
      ar: 'تُعرف اليابان عبر وكالة JAXA وشركة ميتسوبيشي للصناعات الثقيلة بموثوقية عالية جداً في صواريخ H-IIA والجيل الجديد H3، وبمهمات استكشاف الكويكبات الفريدة.',
      en: 'Japan combines JAXA scientific excellence with Mitsubishi Heavy Industries launch engineering across the highly reliable H-IIA, next-generation H3, and groundbreaking asteroid sample-return missions.',
    },
    history: {
      ar: 'بدأت التجارب اليابانية بصواريخ Pencil الصغيرة عام 1955، ثم أصبحت رابع دولة تصل إلى المدار المستقل عام 1970، وحققت نجاحاً عالمياً في إحضار عينات من الكويكبات عبر Hayabusa 1 و2.',
      en: 'Starting from tiny Pencil sounding rockets in 1955, Japan became the fourth orbital launch nation in 1970 and pioneered asteroid sample return with Hayabusa and Hayabusa2.',
    },
    institutions: {
      ar: ['وكالة استكشاف الفضاء اليابانية (JAXA)', 'مركز تانيغاشيما للفضاء'],
      en: ['Japan Aerospace Exploration Agency (JAXA)', 'Tanegashima Space Center'],
    },
    spacePrograms: {
      ar: ['صاروخ H3 الجديد', 'مهمات Hayabusa لاستكشاف الكويكبات', 'مهمة القمر SLIM'],
      en: ['H3 Launch Vehicle', 'Hayabusa Asteroid Returns', 'SLIM Precision Lunar Lander'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق سلمية عالية الاعتمادية (H-IIA / H3 / Epsilon)', 'صواريخ بحثية'],
      en: ['High-reliability civil launchers (H-IIA, H3, Epsilon)', 'Sounding rockets'],
    },
    manufacturers: ['mitsubishi-heavy'],
    achievements: {
      ar: ['إحضار عينات من كويكبين بعيدين بنجاح', 'هبوط دقيق جداً على سطح القمر (SLIM عام 2024)'],
      en: ['Two successful asteroid sample-return missions', 'Pinpoint lunar landing (SLIM, 2024)'],
    },
    imageKey: 'country_japan',
    references: [
      { id: 'c-jp-1', title: 'JAXA Global Portal', organization: 'JAXA', url: 'https://global.jaxa.jp', year: '2026' },
    ],
    lastUpdated: '2026-11-14',
  },
  {
    id: 'south-korea',
    code: 'KOR',
    name: { ar: 'كوريا الجنوبية', en: 'South Korea' },
    region: { ar: 'شرق آسيا', en: 'East Asia' },
    coordinates: { x: 800, y: 180, lat: 34.43, lng: 127.53 },
    firstOrbitalYear: 2022,
    activeSpaceAgency: 'KASA / KARI',
    officialWebsite: 'https://www.kari.re.kr',
    domainFocus: ['space', 'civil', 'research'],
    overview: {
      ar: 'حققت كوريا الجنوبية استقلالها الكامل في الإطلاق الفضائي المحلي بإطلاق صاروخ Nuri (KSLV-II) ثلاثي المراحل، وتسعى لتوسيع مشاريعها القمرية والتجارية.',
      en: 'South Korea achieved fully indigenous orbital launch capability with the three-stage Nuri (KSLV-II) rocket and continues expanding its lunar and commercial aerospace sector.',
    },
    history: {
      ar: 'بعد تعاونها في صاروخ Naro-1، نجحت كوريا الجنوبية عام 2022 في وضع أقمار صناعية في المدار عبر صاروخ Nuri محلي التصميم بالكامل انطلاقاً من مركز نارو للفضاء.',
      en: 'Following Naro-1 heritage, South Korea successfully placed functional satellites into orbit using the domestically engineered Nuri rocket from Naro Space Center in 2022.',
    },
    institutions: {
      ar: ['معهد أبحاث الفضاء الكوري (KARI)', 'إدارة الفضاء الكورية (KASA)'],
      en: ['Korea Aerospace Research Institute (KARI)', 'Korea AeroSpace Administration (KASA)'],
    },
    spacePrograms: {
      ar: ['برنامج Nuri (KSLV-II)', 'مسبار القمر Danuri'],
      en: ['Nuri Orbital Launcher', 'Danuri Lunar Orbiter'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق الأقمار المتوسطة', 'صواريخ بحثية وعلمية'],
      en: ['Medium-lift orbital launchers', 'Scientific test rockets'],
    },
    manufacturers: [],
    achievements: {
      ar: ['إطلاق محلي متكامل لصاروخ Nuri (2022–2023)', 'دخول مدار القمر بمهمة Danuri'],
      en: ['Successful indigenous Nuri orbital launches (2022–2023)', 'Lunar orbit achieved by Danuri'],
    },
    imageKey: 'country_south_korea',
    references: [
      { id: 'c-kr-1', title: 'KARI Official Portal', organization: 'KARI', url: 'https://www.kari.re.kr/eng.do', year: '2025' },
    ],
    lastUpdated: '2026-11-09',
  },
  {
    id: 'israel',
    code: 'ISR',
    name: { ar: 'إسرائيل', en: 'Israel' },
    region: { ar: 'الشرق الأوسط', en: 'Middle East' },
    coordinates: { x: 562, y: 200, lat: 31.88, lng: 34.68 },
    firstOrbitalYear: 1988,
    activeSpaceAgency: 'ISA',
    officialWebsite: 'https://www.space.gov.il',
    domainFocus: ['space', 'defense', 'research'],
    overview: {
      ar: 'تمتلك إسرائيل برنامج إطلاق فضائي صغير عبر صاروخ Shavit ومنظومات دفاع جوي وصاروخي متعددة الطبقات موثقة في الأدبيات العامة.',
      en: 'Israel maintains an independent small-satellite orbital capability via the Shavit launcher alongside multi-tiered defensive missile interception architectures documented in public literature.',
    },
    history: {
      ar: 'أطلقت أول قمر صناعي (Ofeq-1) عام 1988 بمدار رجعي فوق البحر المتوسط، وتشتهر في المصادر العلمية بتطوير أنظمة دفاع جوي مثل Arrow وIron Dome بالتعاون مع شركاء دوليين.',
      en: 'Achieving orbital launch with Ofeq-1 in 1988 on a westward retrograde trajectory, Israel also develops layered air defense programs documented in international aerospace references.',
    },
    institutions: {
      ar: ['وكالة الفضاء الإسرائيلية (ISA)', 'الصناعات الجوية (IAI)', 'شركة رافائيل'],
      en: ['Israel Space Agency (ISA)', 'Israel Aerospace Industries (IAI)', 'Rafael Advanced Defense Systems'],
    },
    spacePrograms: {
      ar: ['سلسلة أقمار Ofeq', 'صاروخ الإطلاق الصغير Shavit'],
      en: ['Ofeq Satellite Series', 'Shavit Small Launcher'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق أقمار صغيرة', 'منظومات دفاع جوي واعتراض'],
      en: ['Small orbital launch vehicles', 'Layered air-defense interceptors'],
    },
    manufacturers: [],
    achievements: {
      ar: ['دخول نادي الدول المطلقة للأقمار الصناعية عام 1988'],
      en: ['Independent orbital launch achieved in 1988'],
    },
    imageKey: 'country_israel',
    references: [
      { id: 'c-il-1', title: 'Israel Space Agency', organization: 'ISA', url: 'https://www.space.gov.il/en', year: '2025' },
    ],
    lastUpdated: '2026-11-05',
  },
  {
    id: 'iran',
    code: 'IRN',
    name: { ar: 'إيران', en: 'Iran' },
    region: { ar: 'الشرق الأوسط', en: 'Middle East' },
    coordinates: { x: 602, y: 196, lat: 35.23, lng: 53.92 },
    firstOrbitalYear: 2009,
    activeSpaceAgency: 'ISA (Iran)',
    officialWebsite: 'https://www.isa.ir',
    domainFocus: ['space', 'defense'],
    overview: {
      ar: 'تمتلك إيران برنامجاً فضائياً لإطلاق الأقمار الصغيرة بدأ بنجاح مداري عام 2009، إضافة إلى ترسانة صاروخية تاريخية وبحثية تخضع لمتابعة وتقارير الأمم المتحدة والجهات الدولية.',
      en: 'Iran operates an indigenous small-satellite launch program initiated orbitally in 2009 alongside missile development programs extensively documented in open UN and academic assessments.',
    },
    history: {
      ar: 'تأسست وكالة الفضاء الإيرانية عام 2004 وأطلقت القمر الصناعي Omid عام 2009 على متن صاروخ Safir، ثم واصلت اختبارات عائلات Simorgh وQased وZuljanah.',
      en: 'Following the establishment of its space agency in 2004, Iran placed Omid into orbit in 2009 aboard Safir, continuing experiments with Simorgh and Qased orbital carriers.',
    },
    institutions: {
      ar: ['وكالة الفضاء الإيرانية', 'مركز سمنان الفضائي'],
      en: ['Iranian Space Agency', 'Semnan Space Center'],
    },
    spacePrograms: {
      ar: ['عائلة صواريخ Safir وSimorgh لإطلاق الأقمار الصغيرة'],
      en: ['Safir & Simorgh orbital launch programs'],
    },
    knownCategories: {
      ar: ['صواريخ إطلاق أقمار صغيرة', 'فئات باليستية وموجهة وفق التقارير المفتوحة'],
      en: ['Small-lift orbital rockets', 'Ballistic categories per open UN reporting'],
    },
    manufacturers: [],
    achievements: {
      ar: ['وضع القمر الصناعي Omid في المدار الأرضي المنخفض عام 2009'],
      en: ['Placed Omid satellite into low Earth orbit in 2009'],
    },
    imageKey: 'country_iran',
    references: [
      { id: 'c-ir-1', title: 'Iran — Open Source Space Overview', organization: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Iran', year: '2025' },
    ],
    lastUpdated: '2026-11-04',
  },
  {
    id: 'north-korea',
    code: 'PRK',
    name: { ar: 'كوريا الشمالية', en: 'North Korea' },
    region: { ar: 'شرق آسيا', en: 'East Asia' },
    coordinates: { x: 800, y: 162, lat: 39.66, lng: 124.70 },
    firstOrbitalYear: 2012,
    activeSpaceAgency: 'NATA',
    officialWebsite: 'https://www.unoosa.org',
    domainFocus: ['space', 'defense'],
    overview: {
      ar: 'يُوثق برنامج كوريا الشمالية الصاروخي والفضائي في المراجع الدولية والأممية، وقد نجحت في وضع أول قمر صناعي (Kwangmyongsong-3) في المدار عام 2012 باستخدام مركبة Unha-3، وتخضع برامجها لقرارات دولية.',
      en: 'Documented extensively in international and UN literature, North Korea placed its first satellite into orbit aboard Unha-3 in 2012 while operating missile programs governed by international sanctions and monitoring.',
    },
    history: {
      ar: 'بدأت التجارب الفضائية والصاروخية في أواخر القرن العشرين وتوّجت بوصول مداري موثق عام 2012 من محطة سوهاي للإطلاق الفضائي.',
      en: 'Developing rocket capabilities in the late 20th century, the country recorded its first confirmed orbital insertion in December 2012 from the Sohae launch facility.',
    },
    institutions: {
      ar: ['الإدارة الوطنية لتكنولوجيا الفضاء (NATA)'],
      en: ['National Aerospace Technology Administration (NATA)'],
    },
    spacePrograms: {
      ar: ['مركبة Unha-3 وسلسلة أقمار الاستطلاع والمراقبة'],
      en: ['Unha-3 & subsequent orbital launch attempts'],
    },
    knownCategories: {
      ar: ['مركبات إطلاق فضائية صغيرة', 'أنظمة باليستية تخضع للمراقبة الدولية'],
      en: ['Small orbital rockets', 'UN-monitored ballistic missile programs'],
    },
    manufacturers: [],
    achievements: {
      ar: ['إطلاق مداري موثق من محطة سوهاي عام 2012'],
      en: ['Confirmed orbital launch from Sohae in 2012'],
    },
    imageKey: 'country_north_korea',
    references: [
      { id: 'c-nk-1', title: 'UN Security Council & Disarmament Archive', organization: 'United Nations', url: 'https://disarmament.unoda.org/wmd/missiles/', year: '2025' },
    ],
    lastUpdated: '2026-11-01',
  },
  {
    id: 'turkey',
    code: 'TUR',
    name: { ar: 'تركيا', en: 'Turkey' },
    region: { ar: 'غرب آسيا / شرق أوروبا', en: 'Anatolia & Eurasia' },
    coordinates: { x: 558, y: 174, lat: 39.93, lng: 32.85 },
    firstOrbitalYear: null,
    activeSpaceAgency: 'TUA',
    officialWebsite: 'https://tua.gov.tr',
    domainFocus: ['space', 'defense', 'research'],
    overview: {
      ar: 'تعمل تركيا بوتيرة متسارعة عبر وكالة الفضاء التركية (TUA) وشركة روكيتسان لتطوير أنظمة دفع فضائية محلية وصواريخ بحثية وشبه مدارية للوصول المستقل إلى الفضاء.',
      en: 'Turkey is rapidly expanding aerospace capability through the Turkish Space Agency (TUA) and Roketsan, progressing from sub-orbital probe rockets toward an indigenous micro-satellite launch program.',
    },
    history: {
      ar: 'تأسست شركة روكيتسان عام 1988 لتصبح ركيزة الصناعات الصاروخية، وتأسست وكالة الفضاء التركية عام 2018 لإدارة برنامج الفضاء الوطني والوصول المستقل للمدار.',
      en: 'With Roketsan established in 1988 and the Turkish Space Agency founded in 2018, Turkey has achieved high-altitude sounding-rocket flights and active air-defense system integration.',
    },
    institutions: {
      ar: ['وكالة الفضاء التركية (TUA)', 'شركة روكيتسان (Roketsan)', 'معهد TÜBİTAK UZAY'],
      en: ['Turkish Space Agency (TUA)', 'Roketsan', 'TÜBİTAK Space Technologies'],
    },
    spacePrograms: {
      ar: ['برنامج نظام إطلاق الأقمار الصغيرة (MUFS)', 'اختبارات الصواريخ السبرية الفضائية'],
      en: ['Micro-Satellite Launch System (MUFS)', 'Sub-orbital probe rocket campaigns'],
    },
    knownCategories: {
      ar: ['صواريخ بحثية وشبه مدارية', 'أنظمة دفاع جوي وطنية'],
      en: ['Sub-orbital research rockets', 'National air-defense architectures'],
    },
    manufacturers: [],
    achievements: {
      ar: ['عبور خط الفضاء (100 كم) بصواريخ تجريبية محلية'],
      en: ['Sub-orbital flights exceeding 100 km altitude'],
    },
    imageKey: 'country_turkey',
    references: [
      { id: 'c-tr-1', title: 'Turkish Space Agency (TUA)', organization: 'TUA', url: 'https://tua.gov.tr/en', year: '2025' },
    ],
    lastUpdated: '2026-11-08',
  },
  {
    id: 'pakistan',
    code: 'PAK',
    name: { ar: 'باكستان', en: 'Pakistan' },
    region: { ar: 'جنوب آسيا', en: 'South Asia' },
    coordinates: { x: 660, y: 205, lat: 24.86, lng: 67.00 },
    firstOrbitalYear: null,
    activeSpaceAgency: 'SUPARCO',
    officialWebsite: 'https://suparco.gov.pk',
    domainFocus: ['space', 'defense', 'research'],
    overview: {
      ar: 'تأسست هيئة أبحاث الفضاء والغلاف الجوي الباكستانية (SUPARCO) عام 1961 لتكون من أقدم وكالات الفضاء في آسيا، وتركز على الصواريخ البحثية ومشاريع الأقمار الصناعية للاتصالات والاستشعار.',
      en: 'Founded in 1961, SUPARCO is among Asia’s earliest space agencies, focusing on atmospheric sounding rockets, Earth observation satellites, and collaborative international launches.',
    },
    history: {
      ar: 'أطلقت باكستان صاروخها البحثي الأول Rehbar-I عام 1962 من سواحل سونمياني، وطوّرت لاحقاً قدرات صاروخية موثقة في الأدبيات العامة إلى جانب تعاونها الفضائي مع الصين.',
      en: 'Launching its first sounding rocket Rehbar-I in 1962, Pakistan subsequently expanded both satellite collaboration programs and strategic missile categories documented in open references.',
    },
    institutions: {
      ar: ['هيئة SUPARCO للفضاء والغلاف الجوي', 'مجمع الاختبارات في سونمياني'],
      en: ['SUPARCO Space & Upper Atmosphere Research Commission', 'Sonmiani Flight Test Range'],
    },
    spacePrograms: {
      ar: ['أقمار الاستشعار عن بُعد PRSS', 'أقمار الاتصالات PakSat'],
      en: ['PRSS Earth observation satellites', 'PakSat communications fleet'],
    },
    knownCategories: {
      ar: ['صواريخ بحثية جوية', 'فئات باليستية ومجنحة وفق التقارير الدولية'],
      en: ['Atmospheric sounding rockets', 'Ballistic & cruise categories in open literature'],
    },
    manufacturers: [],
    achievements: {
      ar: ['إطلاق صاروخ Rehbar-I عام 1962 (أحد أوائل الإطلاقات البحثية في جنوب آسيا)'],
      en: ['Launch of Rehbar-I sounding rocket in 1962'],
    },
    imageKey: 'country_pakistan',
    references: [
      { id: 'c-pk-1', title: 'SUPARCO Official Website', organization: 'SUPARCO', url: 'https://suparco.gov.pk', year: '2025' },
    ],
    lastUpdated: '2026-11-03',
  },
  {
    id: 'brazil',
    code: 'BRA',
    name: { ar: 'البرازيل', en: 'Brazil' },
    region: { ar: 'أمريكا الجنوبية', en: 'South America' },
    coordinates: { x: 332, y: 315, lat: -2.37, lng: -44.39 },
    firstOrbitalYear: null,
    activeSpaceAgency: 'AEB',
    officialWebsite: 'https://www.gov.br/aeb',
    domainFocus: ['space', 'civil', 'research'],
    overview: {
      ar: 'تمتلك البرازيل ميزة جغرافية استثنائية عبر مركز ألكانتارا للإطلاق قرب خط الاستواء، وتتميز بخبرة متقدمة في الصواريخ البحثية مثل VSB-30 المستخدمة أوروبياً وعالمياً.',
      en: 'Brazil leverages its equatorial Alcântara Space Center and operates the globally utilized VSB-30 sounding rocket, supporting microgravity science across Latin America and Europe.',
    },
    history: {
      ar: 'أطلقت البرازيل برامج Sonda البحثية منذ الستينيات، وطوّرت صاروخ VLS-1 ثم تحولت إلى مشاريع مركبات الإطلاق الصغيرة (VLM-1) بالتعاون العلمي مع ألمانيا (DLR).',
      en: 'Following the Sonda research series initiated in the 1960s and the VLS-1 program, Brazil collaborates with Germany’s DLR on micro-launcher development (VLM-1).',
    },
    institutions: {
      ar: ['وكالة الفضاء البرازيلية (AEB)', 'مركز ألكانتارا للإطلاق الفضائي (CLA)', 'معهد الملاحة الجوية والفضاء (IAE)'],
      en: ['Brazilian Space Agency (AEB)', 'Alcântara Launch Center (CLA)', 'Institute of Aeronautics and Space (IAE)'],
    },
    spacePrograms: {
      ar: ['عائلة صواريخ VSB-30 البحثية', 'برنامج VLM-1 للإطلاق الصغير'],
      en: ['VSB-30 Microgravity Rockets', 'VLM-1 Micro-Satellite Launcher'],
    },
    knownCategories: {
      ar: ['صواريخ بحثية وشبه مدارية', 'برامج إطلاق أقمار صغيرة'],
      en: ['Sounding & microgravity rockets', 'Small satellite launcher R&D'],
    },
    manufacturers: [],
    achievements: {
      ar: ['اعتماد صاروخ VSB-30 البرازيلي كمنصة أبحاث معتمدة في أوروبا والبرازيل'],
      en: ['International adoption of VSB-30 for microgravity experiments'],
    },
    imageKey: 'country_brazil',
    references: [
      { id: 'c-br-1', title: 'Brazilian Space Agency (AEB)', organization: 'AEB', url: 'https://www.gov.br/aeb/pt-br', year: '2025' },
    ],
    lastUpdated: '2026-11-06',
  },
];
