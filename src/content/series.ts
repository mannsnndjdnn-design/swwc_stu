import type { T } from '../i18n';
import type { Concern } from './types';

/** Copy for the series / "how it works" page and the home page. No study statistics live here. */

export const CONCERNS: Record<Concern, { title: T; line: T; icon: 'wallet' | 'gauge' | 'users' | 'rotate' }> = {
  budget: {
    title: { ar: 'ميزانيات تُصرف بلا أثر', en: 'Budgets spent without impact' },
    line: {
      ar: 'برامج وأدوات تُموَّل وتُقاس بعدد المستخدمين… لا بالأثر.',
      en: 'Programs and tools funded and tracked by uptake — not by impact.',
    },
    icon: 'wallet',
  },
  productivity: {
    title: { ar: 'إنتاجية تتسرّب بصمت', en: 'Productivity leaking quietly' },
    line: {
      ar: 'خسائر لا تظهر في الحضور ولا في عدد المهام المنجزة.',
      en: 'Losses that never show up in attendance or tasks closed.',
    },
    icon: 'gauge',
  },
  talent: {
    title: { ar: 'كفاءات على وشك المغادرة', en: 'Top talent on the way out' },
    line: {
      ar: 'المبادرون والمدراء والملتحقون الجدد: أول من يدفع الثمن.',
      en: 'Go-getters, managers and new hires: the first to pay the price.',
    },
    icon: 'users',
  },
  backfire: {
    title: { ar: 'قرارات تأتي بنتائج عكسية', en: 'Decisions that backfire' },
    line: {
      ar: 'سياسات حسنة النية تصنع عكس ما قُصد منها.',
      en: 'Well-meant policies that produce the opposite of what was intended.',
    },
    icon: 'rotate',
  },
};

export const CONCERN_ORDER: Concern[] = ['budget', 'productivity', 'talent', 'backfire'];

/** The anatomy of every issue — one slide per step. */
export const ANATOMY: { title: T; line: T }[] = [
  { title: { ar: 'الصدمة', en: 'The shock' }, line: { ar: 'مفارقة أو رقم يوقف التمرير.', en: 'A paradox or number that stops the scroll.' } },
  { title: { ar: 'النقطة العمياء', en: 'The blind spot' }, line: { ar: 'ما تُظهره اللوحة مقابل ما يحدث فعلاً.', en: 'What the dashboard shows vs. what is happening.' } },
  { title: { ar: 'الدليل', en: 'The evidence' }, line: { ar: 'أرقام محكّمة كما نُشرت، بمصدرها.', en: 'Peer-reviewed figures, exactly as published, with sources.' } },
  { title: { ar: 'التشخيص البصري', en: 'The visual diagnosis' }, line: { ar: 'صورة واحدة تشرح المشكلة في ثوانٍ.', en: 'One picture that explains the problem in seconds.' } },
  { title: { ar: 'العدسة السعودية', en: 'The Saudi lens' }, line: { ar: 'ربط مباشر بواقع بيئة العمل السعودية 2026.', en: 'A direct line to the 2026 Saudi workplace.' } },
  { title: { ar: 'ثلاثة قرارات', en: 'Three decisions' }, line: { ar: 'خطوات تنفيذية قابلة للتطبيق صباح الأحد.', en: 'Actions a leader can take on Sunday morning.' } },
  { title: { ar: 'الحوار', en: 'The conversation' }, line: { ar: 'سؤال واستطلاع نبض يفتحان النقاش.', en: 'A question and a pulse poll that open the debate.' } },
];

export interface Stage {
  key: string;
  label: T;
  title: T;
  what: T;
  how: T;
  measure: T;
  budget: T;
}

/** How the series starts and grows, step by step, on a zero budget. */
export const STAGES: Stage[] = [
  {
    key: 'launch',
    label: { ar: 'المرحلة 1', en: 'Stage 1' },
    title: { ar: 'الإطلاق: نشر نصف شهري', en: 'Launch: publish every two weeks' },
    what: {
      ar: 'عدد كل أسبوعين: مفارقة، وتشخيص بصري، وثلاثة قرارات.',
      en: 'One issue every two weeks: a paradox, a visual diagnosis, three decisions.',
    },
    how: {
      ar: 'حزمة LinkedIn (ملف PDF) وبطاقة واتساب تُنتَج من هذا التطبيق وتُنشر عبر القنوات القائمة.',
      en: 'A LinkedIn carousel (PDF) and a WhatsApp card, produced in this app and shared through existing channels.',
    },
    measure: {
      ar: 'الوصول، والحفظ والمشاركة، وتعليقات صناع القرار.',
      en: 'Reach, saves and shares, comments from decision-makers.',
    },
    budget: { ar: 'صفر ميزانية', en: 'Zero budget' },
  },
  {
    key: 'engage',
    label: { ar: 'المرحلة 2', en: 'Stage 2' },
    title: { ar: 'التفاعل: استطلاعات النبض', en: 'Engage: pulse polls' },
    what: {
      ar: 'استطلاع نبض بعد كل عدد، و«افحص فريقك» مدخلاً للحوار.',
      en: 'A pulse poll after every issue, with the Team Check as a conversation starter.',
    },
    how: {
      ar: 'نتائج مجمّعة ومجهولة الهوية تُعاد إلى المجتمع في العدد التالي.',
      en: 'Aggregated, anonymous results shared back with the community in the next issue.',
    },
    measure: {
      ar: 'المشاركة في الاستطلاعات، والتفاعل المتكرر.',
      en: 'Poll participation and repeat engagement.',
    },
    budget: { ar: 'صفر ميزانية', en: 'Zero budget' },
  },
  {
    key: 'convene',
    label: { ar: 'المرحلة 3', en: 'Stage 3' },
    title: { ar: 'اللقاء: جلسات النقطة العمياء', en: 'Convene: Blind Spot sessions' },
    what: {
      ar: 'لقاءات قيادية حول أكثر النقاط العمياء إثارةً للنقاش.',
      en: 'Leadership roundtables on the blind spots that spark the most debate.',
    },
    how: {
      ar: 'افتراضية أولاً، وحضورية حين يستضيفها أعضاء المجتمع؛ وقيادات الموارد البشرية يشاركون حالاتهم ويشاركون في تأليف الأعداد.',
      en: 'Virtual first, in person when community members host; HR leaders bring their cases and co-author future issues.',
    },
    measure: {
      ar: 'الحضور، والمشاركون العائدون، ومساهمات القيادات.',
      en: 'Attendance, returning participants, leader contributions.',
    },
    budget: { ar: 'صفر ميزانية: افتراضي أولاً', en: 'Zero budget: virtual first' },
  },
  {
    key: 'prove',
    label: { ar: 'المرحلة 4', en: 'Stage 4' },
    title: { ar: 'الإثبات: مجتمع قيادي حي', en: 'Prove: a living leadership community' },
    what: {
      ar: 'مجتمع نشط من قيادات الموارد البشرية وصناع القرار يصل إلى المؤتمر جاهزاً للحوار.',
      en: 'An active community of HR leaders and decision-makers that arrives at the conference ready to engage.',
    },
    how: {
      ar: 'تقرير أثر للمجتمع، وشهادات القيادات، ومسار مباشر إلى SWWC 2027.',
      en: 'A community impact report, leader testimonials and a direct path into SWWC 2027.',
    },
    measure: {
      ar: 'الأعضاء النشطون، ونسبة القيادات بينهم، ونية حضور المؤتمر: دليل العائد للإدارة والرعاة.',
      en: 'Active members, share of senior leaders, conference intent: the proof of value for management and sponsors.',
    },
    budget: { ar: 'صفر ميزانية', en: 'Zero budget' },
  },
];

export const CHARTER: { title: T; body: T; icon: 'shield' | 'microscope' | 'hash' | 'flag' }[] = [
  {
    title: { ar: 'منصة وطنية مستقلة', en: 'An independent national platform' },
    body: {
      ar: 'لا أسماء رعاة ولا ترويج لمزودين تجاريين؛ تظهر الجهات فقط مصادرَ بحثية موثّقة.',
      en: 'No sponsors, no vendor promotion — organizations appear only as cited research sources.',
    },
    icon: 'shield',
  },
  {
    title: { ar: 'الدليل قبل الرأي', en: 'Evidence before opinion' },
    body: {
      ar: 'دراسات محكّمة ومصادر رسمية، مذكورة كاملة في كل عدد.',
      en: 'Peer-reviewed studies and official sources, cited in full in every issue.',
    },
    icon: 'microscope',
  },
  {
    title: { ar: 'الأرقام كما نُشرت', en: 'Numbers exactly as published' },
    body: {
      ar: 'لا تقريب ولا تضخيم ولا أرقام مختلَقة؛ العناوين تُصاغ بجاذبية، والأرقام لا تُمسّ.',
      en: 'No rounding up, no inflation, no invented stats. Headlines are sharpened; numbers are untouched.',
    },
    icon: 'hash',
  },
  {
    title: { ar: 'عدسة سعودية', en: 'A Saudi lens' },
    body: {
      ar: 'كل عدد مربوط بواقع بيئة العمل السعودية 2026.',
      en: 'Every issue is tied to the reality of the Saudi workplace in 2026.',
    },
    icon: 'flag',
  },
];

/** Two engines, two scorecards. */
export const ENGINES = {
  community: {
    title: { ar: 'محرك المجتمع', en: 'The community engine' },
    name: { ar: 'سلسلة «النقطة العمياء»', en: 'The Blind Spot series' },
    scope: [
      { ar: 'أعداد نصف شهرية', en: 'Biweekly issues' },
      { ar: 'استطلاعات النبض', en: 'Pulse polls' },
      { ar: 'جلسات قيادية', en: 'Leadership sessions' },
      { ar: 'مجتمع قيادات الموارد البشرية', en: 'HR-leader community' },
    ],
    kpis: [
      { ar: 'الوصول والتفاعل', en: 'Reach & engagement' },
      { ar: 'المشاركة في الاستطلاعات', en: 'Poll participation' },
      { ar: 'حضور الجلسات', en: 'Session attendance' },
      { ar: 'الأعضاء النشطون', en: 'Active members' },
    ],
  },
  conference: {
    title: { ar: 'تشغيل المؤتمر', en: 'Conference operations' },
    name: { ar: 'SWWC 2027', en: 'SWWC 2027' },
    scope: [
      { ar: 'البرنامج والمتحدثون', en: 'Program & speakers' },
      { ar: 'المكان والتجهيزات', en: 'Venue & logistics' },
      { ar: 'التسجيل', en: 'Registration' },
      { ar: 'الشراكات', en: 'Partnerships' },
    ],
    kpis: [
      { ar: 'التسجيلات', en: 'Registrations' },
      { ar: 'الحضور', en: 'Attendance' },
      { ar: 'رضا المشاركين', en: 'Participant satisfaction' },
      { ar: 'التزامات الشركاء', en: 'Partner commitments' },
    ],
  },
};
