import heroVillaImg from '../assets/images/hero_omani_villa_1798238843454.jpg';
import roofBeforeImg from '../assets/images/roof_before_leak_1798238843676.jpg';
import roofAfterImg from '../assets/images/roof_after_clean_1798238843665.jpg';
import bathroomBeforeImg from '../assets/images/bathroom_before_leak_1798238845159.jpg';
import bathroomAfterImg from '../assets/images/bathroom_after_dry_1798238843916.jpg';
import waterproofDropletsImg from '../assets/images/waterproof_droplets_1798238845503.jpg';

export const COMPANY = {
  nameAr: 'الضياء الماسية',
  nameArDiacritics: 'الضِّيَاءُ المَاسِيَّةُ',
  nameEn: 'ALDIYA ALMASIYA',
  specialtyDiacritics: 'عَزْلُ الأَسْطُحِ وَكَشْفُ التَّسَرُّبَات',
  specialtyPlain: 'عزل الأسطح وكشف التسربات',
  country: 'سلطنة عُمان',
  phoneDisplay: '75370818',
  phoneIntl: '+96875370818',
  whatsappDigits: '96875370818',
  email: 'aldiya.almasiya.om@gmail.com',
  socialHandle: 'aldiya.almasiya.om',
  slogan: 'حماية تدوم... وراحة بلا تسريب',
  heroHook: 'لَا تُحَاتِي رُطُوبَةَ السَّقْفِ',
  heroSupport: 'سقفك يستحق الأمان... ونحن هنا لحمايته',
  logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/business_a4aeb755.webp`,
  socialLinks: {
    instagram: 'https://www.instagram.com/aldiya.almasiya.om',
    facebook: 'https://www.facebook.com/aldiya.almasiya.om',
    snapchat: 'https://www.snapchat.com/add/aldiya.almasiya.om',
  },
} as const;

export const ASSETS = {
  heroVilla: heroVillaImg,
  roofBefore: roofBeforeImg,
  roofAfter: roofAfterImg,
  bathroomBefore: bathroomBeforeImg,
  bathroomAfter: bathroomAfterImg,
  waterproofDroplets: waterproofDropletsImg,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: '#home', label: 'الرئيسية' },
  { href: '#services', label: 'خدماتنا' },
  { href: '#why-us', label: 'لماذا نحن' },
  { href: '#works', label: 'أعمالنا' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
  { href: '#contact', label: 'تواصل معنا' },
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  icon: 'shower' | 'roof' | 'droplet';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'bathrooms',
    number: '٠١',
    title: 'معالجة تسريب الحمامات',
    description: 'حلول فورية وجذرية لضمان جفاف المنزل بالكامل.',
    detail: 'نحدد موضع التسريب بدقة ونعالجه من الجذور لمنع الرطوبة وتلف الجدران والأرضيات.',
    image: ASSETS.bathroomAfter,
    imageAlt: 'حمام عصري جاف ونظيف بعد معالجة التسريب في فيلا عُمانية',
    whatsappMessage: 'السلام عليكم، أرغب في طلب خدمة: معالجة تسريب الحمامات من شركة الضياء الماسية.',
    icon: 'shower',
  },
  {
    id: 'roofs',
    number: '٠٢',
    title: 'عزل الأسطح بالواتر بروف السعودي',
    description: 'عزل مائي وحراري متين يدوم لسنوات.',
    detail: 'حماية شاملة للأسطح ضد الأمطار والرطوبة ودرجات الحرارة باستخدام مادة الواتر بروف السعودي.',
    image: ASSETS.roofAfter,
    imageAlt: 'سطح فيلا عُمانية معزول ونظيف بطبقة واتر بروف مائية',
    whatsappMessage: 'السلام عليكم، أرغب في طلب خدمة: عزل الأسطح بالواتر بروف السعودي من شركة الضياء الماسية.',
    icon: 'roof',
  },
  {
    id: 'detection',
    number: '٠٣',
    title: 'كشف التسربات ومعالجة الرطوبة',
    description: 'تشخيص دقيق ومعالجة متكاملة تحمي السقف والجدران.',
    detail: 'رصد أسباب تسرب المياه وتقشر الدهانات وظهور الرطوبة ومعالجتها بخطة واضحة ومضمونة.',
    image: ASSETS.waterproofDroplets,
    imageAlt: 'قطرات ماء تنزلق عن سطح معزول بطبقة حماية مائية',
    whatsappMessage: 'السلام عليكم، أرغب في طلب خدمة: كشف التسربات ومعالجة الرطوبة من شركة الضياء الماسية.',
    icon: 'droplet',
  },
];

export const TRUST_ITEMS = [
  { id: 'consult', title: 'استشارة مجانية', subtitle: 'تقييم واضح قبل البدء', icon: 'headset' as const },
  { id: 'warranty', title: 'ضمان على الخدمة', subtitle: 'راحة واطمئنان بعد التنفيذ', icon: 'shield' as const },
  { id: 'root', title: 'حل جذري', subtitle: 'معالجة من مصدر المشكلة', icon: 'check' as const },
  { id: 'saudi', title: 'واتر بروف سعودي', subtitle: 'متانة تدوم لسنوات', icon: 'layers' as const },
];

export const WHY_US_ITEMS = [
  {
    id: 'source',
    title: 'حل من الجذور',
    description: 'لا نكتفي بالمعالجة السطحية؛ نصل إلى سبب التسريب ونعالجه بشكل يحمي المبنى على المدى الطويل.',
    icon: 'target' as const,
  },
  {
    id: 'dryness',
    title: 'جفاف كامل للمنزل',
    description: 'إنهاء آثار الرطوبة والنشع في الأسقف والجدران والحمامات لتبقى مساحات المنزل جافة ونظيفة.',
    icon: 'dropletOff' as const,
  },
  {
    id: 'dual',
    title: 'عزل مائي وحراري',
    description: 'طبقة حماية متينة بالواتر بروف السعودي تقاوم تسرب مياه الأمطار وتخفف أثر الحرارة على السطح.',
    icon: 'sunShield' as const,
  },
  {
    id: 'guarantee',
    title: 'ضمان على الخدمة',
    description: 'تقديم استشارة مجانية قبل العمل وضمان على الخدمة بعد الإنجاز لتكون راضياً ومطمئناً.',
    icon: 'award' as const,
  },
];

export interface ComparisonCase {
  id: 'roof' | 'bathroom';
  tabLabel: string;
  title: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export const COMPARISON_CASES: ComparisonCase[] = [
  {
    id: 'roof',
    tabLabel: 'عزل الأسطح',
    title: 'السطح قبل وبعد العزل بالواتر بروف السعودي',
    description: 'اسحب المؤشر لمقارنة سطح متأثر بالرطوبة والتشققات مع سطح معزول ونظيف محمي من التسريب.',
    beforeLabel: 'قبل — رطوبة وتشققات',
    afterLabel: 'بعد — سطح معزول ونظيف',
    beforeImage: ASSETS.roofBefore,
    afterImage: ASSETS.roofAfter,
    beforeAlt: 'سطح متضرر تظهر عليه آثار الرطوبة والتسريب وتقشر الطلاء',
    afterAlt: 'سطح فيلا عُمانية معزول ونظيف بالواتر بروف',
  },
  {
    id: 'bathroom',
    tabLabel: 'تسريب الحمامات',
    title: 'الحمام قبل وبعد معالجة التسريب والرطوبة',
    description: 'اسحب المؤشر لمقارنة حمام متأثر بالنشع والرطوبة مع حمام عصري جاف ومصان بالكامل.',
    beforeLabel: 'قبل — تسريب ورطوبة',
    afterLabel: 'بعد — حمام جاف عصري',
    beforeImage: ASSETS.bathroomBefore,
    afterImage: ASSETS.bathroomAfter,
    beforeAlt: 'حمام متضرر من تسريب المياه والرطوبة عند الجدران والأرضية',
    afterAlt: 'حمام عصري جاف ونظيف بعد المعالجة والعزل',
  },
];

export const WORK_STEPS = [
  {
    number: '١',
    title: 'تواصل واتساب',
    description: 'أرسل لنا رسالة أو صوراً مبدئية للمشكلة عبر الرقم 75370818.',
    icon: 'message' as const,
  },
  {
    number: '٢',
    title: 'استشارة مجانية',
    description: 'نستمع لتفاصيل الحالة ونقدم لك توجيهاً أولياً واضحاً دون أي تكلفة.',
    icon: 'phone' as const,
  },
  {
    number: '٣',
    title: 'كشف وتحديد المشكلة',
    description: 'تحديد موقع التسريب أو سبب الرطوبة بدقة لاختيار طريقة المعالجة الأنسب.',
    icon: 'search' as const,
  },
  {
    number: '٤',
    title: 'تنفيذ العزل أو المعالجة',
    description: 'تطبيق الحل الجذري أو العزل بالواتر بروف السعودي بعناية وإتقان.',
    icon: 'hammer' as const,
  },
  {
    number: '٥',
    title: 'ضمان على الخدمة',
    description: 'تسليم نظيف مع ضمان على الخدمة يمنحك راحة بال تدوم.',
    icon: 'check' as const,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'bathroom-leak',
    question: 'كيف تتعاملون مع تسريب الحمامات دون التأثير على باقي المنزل؟',
    answer: 'نبدأ أولاً بكشف مصدر التسريب وتحديد نطاق الرطوبة بدقة، ثم نطبق المعالجة الجذرية المناسبة للموقع بحيث نضمن جفاف الجدران والأرضيات وحماية الغرف المجاورة من امتداد الرطوبة.',
  },
  {
    id: 'insulation-duration',
    question: 'ما مدة بقاء عزل الأسطح بالواتر بروف السعودي؟',
    answer: 'مادة الواتر بروف السعودي مصممة لتحمل أجواء الحرارة والأمطار وتدوم لسنوات طويلة عند تطبيقها بالشكل الصحيح على سطح نظيف ومجهز، كما نوفر ضماناً على الخدمة.',
  },
  {
    id: 'omani-company',
    question: 'هل شركة الضياء الماسية شركة عُمانية؟',
    answer: 'نعم، الضياء الماسية شركة عُمانية في سلطنة عُمان، أما كلمة السعودي فتشير فقط إلى مادة الواتر بروف المستخدمة في عزل الأسطح نظراً لجودتها العالية.',
  },
  {
    id: 'free-consult',
    question: 'هل الاستشارة مجانية حقاً؟',
    answer: 'نعم، الاستشارة مجانية بالكامل؛ تواصل معنا عبر الواتساب أو النموذج المخصص بالموقع لشرح المشكلة وسنقدم لك التوجيه المناسب بكل وضوح.',
  },
  {
    id: 'warranty',
    question: 'هل يوجد ضمان على الخدمة؟',
    answer: 'نعم، جميع خدمات العزل ومعالجة التسربات لدينا تشمل ضماناً على الخدمة، ويتم توضيح تفاصيل الضمان المناسبة لنوع المعالجة أثناء الاستشارة قبل التنفيذ.',
  },
  {
    id: 'service-areas',
    question: 'ما مناطق الخدمة في سلطنة عُمان؟',
    answer: 'نستقبل طلبات العملاء من مختلف محافظات وولايات سلطنة عُمان. أرسل موقعك عبر الواتساب لتأكيد التغطية وتحديد الموعد المناسب.',
  },
];

export const OMAN_REGIONS = [
  'مسقط',
  'الباطنة شمال',
  'الباطنة جنوب',
  'الداخلية',
  'الشرقية شمال',
  'الشرقية جنوب',
  'الظاهرة',
  'البريمي',
  'ظفار',
  'مسندم',
  'الوسطى',
] as const;

export const PROBLEM_TYPES = [
  'عزل الأسطح بالواتر بروف السعودي',
  'معالجة تسريب الحمامات',
  'كشف التسربات ومعالجة الرطوبة',
  'رطوبة أو تسريب في السقف',
  'استشارة مجانية عامة',
] as const;
