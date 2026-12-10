import type { Issue } from './types';

/**
 * The seven documented issues of «النقطة العمياء» | The Blind Spot.
 *
 * EDITORIAL RULE: every figure below is reproduced exactly as published in the cited source.
 * Headlines may be sharpened, numbers may not. Do not round, extrapolate, or add figures
 * that are not in the source. Organizations appear only as cited research sources.
 */

const EDITORIAL = { ar: 'سياق تحريري — مجتمع SWWC', en: 'Editorial context — SWWC Community' };

export const ISSUES: Issue[] = [
  // ─────────────────────────────────────────────────────────────── #01
  {
    n: '01',
    slug: 'wellbeing-illusion',
    visual: 'flatline',
    concerns: ['budget', 'backfire'],
    title: { ar: 'وهم «الرفاه الفردي»', en: 'The Individual Wellbeing Illusion' },
    kicker: { ar: 'إنفاق الرفاه', en: 'Wellbeing spend' },
    hook: {
      ar: 'ميزانية الرفاه: صُرفت. الأثر الإحصائي الدالّ: صفر.',
      en: 'Wellbeing budget: spent. Statistically significant effect: zero.',
    },
    paradox: {
      ar: '46,336 موظفاً في 233 منظمة: برامج الرفاه الفردية المعزولة — من تطبيقات التأمل إلى ورش إدارة الضغوط — لم تُحدث أثراً إحصائياً دالاً على الرفاه الذاتي.',
      en: 'Across 46,336 employees in 233 organizations, isolated individual programs — from meditation apps to stress-management workshops — showed no statistically significant effect on subjective wellbeing.',
    },
    question: {
      ar: 'هل تموّل منظمتك حلولاً فردية لمشكلة تنظيمية؟',
      en: 'Is your organization buying individual fixes for an organizational problem?',
    },
    hero: {
      value: '0',
      label: {
        ar: 'أثر إحصائي دال لبرامج الرفاه الفردية المعزولة على الرفاه الذاتي',
        en: 'statistically significant effect of isolated individual wellbeing programs on subjective wellbeing',
      },
    },
    lens: {
      kpi: { ar: 'برامج الرفاه', en: 'Wellbeing programs' },
      status: { ar: 'مفعّلة', en: 'Live' },
      value: '0',
      truth: { ar: 'أثر إحصائي دال على الرفاه الذاتي', en: 'significant effect on subjective wellbeing' },
    },
    dashboard: [
      { ar: 'نِسب الاشتراك في تطبيقات التأمل', en: 'Meditation-app sign-up rates' },
      { ar: 'عدد ورش إدارة الضغوط المنفّذة', en: 'Stress-management workshops delivered' },
      { ar: 'رضا المشاركين عن البرامج', en: 'Participant satisfaction with the programs' },
    ],
    reality: [
      {
        ar: 'لا أثر إحصائياً دالاً لهذه البرامج المعزولة على الرفاه الذاتي',
        en: 'No statistically significant effect of these isolated programs on subjective wellbeing',
      },
      {
        ar: 'الاستثناء الإيجابي الوحيد: التطوع ذو الأثر المجتمعي',
        en: 'The one positive exception: volunteering with community impact',
      },
      {
        ar: 'مراجعة 165 دراسة (سبتمبر 2026): التدخل التنظيمي التشاركي يتفوّق',
        en: 'A review of 165 studies (Sept 2026): participatory organizational interventions come out ahead',
      },
    ],
    evidence: {
      source: 'Fleming (2024)',
      sourceDetail: {
        ar: 'جامعة أكسفورد · Industrial Relations Journal',
        en: 'University of Oxford · Industrial Relations Journal',
      },
      summary: {
        ar: 'شملت الدراسة 46,336 موظفاً في 233 منظمة، ولم تجد أثراً إحصائياً دالاً لبرامج الرفاه الفردية المعزولة — مثل تطبيقات التأمل وورش إدارة الضغوط — على الرفاه الذاتي. وبرز التطوع ذو الأثر المجتمعي استثناءً إيجابياً وحيداً.',
        en: 'Covering 46,336 employees in 233 organizations, the study found no statistically significant effect of isolated individual wellbeing programs — such as meditation apps and stress-management workshops — on subjective wellbeing. Volunteering with community impact stood out as the only positive exception.',
      },
      stats: [
        { value: '46,336', label: { ar: 'موظفاً في الدراسة', en: 'employees studied' } },
        { value: '233', label: { ar: 'منظمة', en: 'organizations' } },
        {
          value: '0',
          label: { ar: 'أثر إحصائي دال للبرامج الفردية المعزولة', en: 'significant effect from isolated individual programs' },
        },
        { value: '165', label: { ar: 'دراسة في مراجعة سبتمبر 2026', en: 'studies in the Sept 2026 review' } },
      ],
      support: [
        {
          ar: 'مراجعة لـ 165 دراسة (سبتمبر 2026) تؤكد تفوّق التدخل التنظيمي التشاركي.',
          en: 'A review of 165 studies (September 2026) confirms the advantage of participatory, organization-level interventions.',
        },
      ],
    },
    saudi: {
      headline: { ar: 'من رفاهٍ اختياري… إلى خطرٍ مهني يُقيَّم', en: 'From optional perk to assessed safety risk' },
      text: {
        ar: 'توجّه نشرة «مسبار 2» الصادرة عن المجلس الوطني للسلامة والصحة المهنية (NCOSH 2026) المنشآت نحو تقييم المخاطر النفسية التنظيمية ضمن منظومة السلامة المهنية.',
        en: "The Misbar 2 bulletin from Saudi Arabia's National Council for Occupational Safety and Health (NCOSH, 2026) steers organizations toward assessing organizational psychosocial risks within their occupational safety system.",
      },
      source: {
        ar: 'نشرة «مسبار 2» — المجلس الوطني للسلامة والصحة المهنية (NCOSH)، 2026',
        en: 'Misbar 2 bulletin — National Council for Occupational Safety and Health (NCOSH), 2026',
      },
    },
    decisions: [
      {
        title: { ar: 'أعد توجيه الميزانية', en: 'Redirect the budget' },
        body: {
          ar: 'أوقف الإنفاق على البرامج الفردية المعزولة، ووجّه التشخيص إلى بيئة عمل الفريق.',
          en: "Stop funding isolated individual programs and point the diagnosis at the team's work environment.",
        },
      },
      {
        title: { ar: 'عامِل الضغط النفسي كخطر مهني', en: 'Treat psychosocial risk as a safety risk' },
        body: {
          ar: 'ادمج المخاطر النفسية في إطار السلامة المهنية.',
          en: 'Build psychosocial risks into your occupational safety framework.',
        },
      },
      {
        title: { ar: 'صمّم مع الفريق لا له', en: 'Design with teams, not for them' },
        body: {
          ar: 'فعّل التصميم التشاركي، والتطوع ذا الأثر المجتمعي.',
          en: 'Switch on participatory design — and volunteering with real community impact.',
        },
      },
    ],
    check: [
      {
        q: {
          ar: 'هل يذهب معظم إنفاق الرفاه لديكم إلى تطبيقات وورش فردية؟',
          en: 'Does most of your wellbeing spend go to apps and individual workshops?',
        },
        risky: 'yes',
      },
      {
        q: {
          ar: 'هل تُقيَّم المخاطر النفسية ضمن منظومة السلامة المهنية لديكم؟',
          en: 'Are psychosocial risks assessed within your occupational safety system?',
        },
        risky: 'no',
      },
      {
        q: {
          ar: 'هل يشارك الموظفون في تصميم حلول بيئة عملهم؟',
          en: 'Do employees help design the fixes to their own work environment?',
        },
        risky: 'no',
      },
    ],
    visualTitle: { ar: 'خطّ مستوٍ: أين يظهر الأثر فعلاً؟', en: 'Flatline: where does the effect actually show up?' },
    visualCaption: {
      ar: 'الأثر على الرفاه الذاتي حسب نوع البرنامج. التطبيقات والورش الفردية المعزولة: لا أثر إحصائي دال. التطوع ذو الأثر المجتمعي: الاستثناء الإيجابي الوحيد. الرسم يوضح الاتجاه فقط، لا حجم الأثر.',
      en: 'Effect on subjective wellbeing, by program type. Isolated apps and workshops: no statistically significant effect. Community-impact volunteering: the only positive exception. Direction only — not effect size.',
    },
    refs: [
      {
        ar: 'Fleming (2024) — جامعة أكسفورد، Industrial Relations Journal: 46,336 موظفاً في 233 منظمة.',
        en: 'Fleming (2024) — University of Oxford, Industrial Relations Journal: 46,336 employees in 233 organizations.',
      },
      {
        ar: 'مراجعة لـ 165 دراسة (سبتمبر 2026) حول التدخل التنظيمي التشاركي.',
        en: 'Review of 165 studies (September 2026) on participatory organizational interventions.',
      },
      {
        ar: 'نشرة «مسبار 2» — المجلس الوطني للسلامة والصحة المهنية (NCOSH)، 2026.',
        en: 'Misbar 2 bulletin — National Council for Occupational Safety and Health (NCOSH), 2026.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── #02
  {
    n: '02',
    slug: 'presenteeism-bill',
    visual: 'iceberg',
    concerns: ['productivity', 'budget'],
    title: { ar: 'فاتورة «الحضور الصامت»', en: 'The Silent Presenteeism Bill' },
    kicker: { ar: 'الحضور المُنهَك', en: 'Presenteeism' },
    hook: {
      ar: 'الحضور المُنهَك يكلّف 25.2 ضعف الغياب.',
      en: 'Burned-out presence costs 25.2× what absence does.',
    },
    paradox: {
      ar: '46.73 مليار دولار خسائر حضور مُنهَك، مقابل 1.85 مليار دولار خسائر غياب. أنت تراقب الغياب… والنزيف الحقيقي في الحضور.',
      en: "$46.73B lost to presenteeism versus $1.85B to absence. You're tracking absence — the real leak is presence.",
    },
    question: {
      ar: 'كم موظفاً في فريقك حاضرٌ بالبصمة… غائبٌ بالطاقة؟',
      en: 'How many of your people are badged in — but running on empty?',
    },
    hero: {
      value: '25.2×',
      label: { ar: 'خسائر الحضور المُنهَك مقارنةً بخسائر الغياب', en: 'presenteeism losses vs. absence losses' },
    },
    lens: {
      kpi: { ar: 'الحضور والانضباط', en: 'Attendance' },
      status: { ar: 'ضمن المستهدف', en: 'On target' },
      value: '25.2×',
      truth: { ar: 'خسائر الحضور المُنهَك مقابل خسائر الغياب', en: 'presenteeism losses vs. absence losses' },
    },
    dashboard: [
      { ar: 'نسبة الحضور والانضباط بالبصمة', en: 'Attendance and badge-in compliance' },
      { ar: 'معدلات الغياب والإجازات المرضية', en: 'Absence and sick-leave rates' },
      { ar: 'استبيان الرضا السنوي', en: 'The annual satisfaction survey' },
    ],
    reality: [
      {
        ar: 'خسائر الحضور المُنهَك بلغت 25.2 ضعف خسائر الغياب',
        en: 'Presenteeism losses reached 25.2× absence losses',
      },
      {
        ar: 'في المملكة المتحدة: 24 مليار جنيه (47%) من فاتورة بلغت 51 ملياراً',
        en: 'In the UK: £24B — 47% of a £51B bill',
      },
      { ar: 'في السعودية: 26% فقط منخرطون نفسياً', en: 'In Saudi Arabia: only 26% are engaged' },
    ],
    evidence: {
      source: 'JOEM (2025)',
      sourceDetail: {
        ar: 'دراسة أترابية يابانية · سبتمبر 2025 · 27,507 موظفين',
        en: 'Japanese cohort study · September 2025 · 27,507 employees',
      },
      summary: {
        ar: 'أثبتت دراسة أترابية يابانية على 27,507 موظفين أن خسائر الحضور المُنهَك بلغت 25.2 ضعف خسائر الغياب: 46.73 مليار دولار مقابل 1.85 مليار دولار.',
        en: 'A Japanese cohort study of 27,507 employees found presenteeism losses were 25.2× absence losses: $46.73B against $1.85B.',
      },
      stats: [
        { value: '25.2×', label: { ar: 'خسائر الحضور المُنهَك مقابل الغياب', en: 'presenteeism vs. absence losses' } },
        {
          value: '46.73',
          pre: { ar: '', en: '$' },
          unit: { ar: 'مليار دولار', en: 'B' },
          label: { ar: 'خسائر الحضور المُنهَك', en: 'lost to presenteeism' },
        },
        {
          value: '1.85',
          pre: { ar: '', en: '$' },
          unit: { ar: 'مليار دولار', en: 'B' },
          label: { ar: 'خسائر الغياب', en: 'lost to absence' },
        },
        { value: '27,507', label: { ar: 'موظفين في الدراسة الأترابية', en: 'employees in the cohort' } },
      ],
      support: [
        {
          ar: 'تدعم النتيجةَ مراجعةٌ في مجلة SJWEH (مارس 2026) شملت 68 دراسة.',
          en: 'Backed by a review in SJWEH (March 2026) covering 68 studies.',
        },
        {
          ar: 'نموذج ديلويت البريطاني (2024): الحضور المُنهَك 24 مليار جنيه (47%) من إجمالي فاتورة بلغت 51 ملياراً.',
          en: "Deloitte's UK model (2024): presenteeism accounts for £24B — 47% of a £51B total bill.",
        },
      ],
    },
    saudi: {
      headline: { ar: 'الانخراط في السعودية: 26% فقط', en: 'Engagement in Saudi Arabia: just 26%' },
      text: {
        ar: 'يُظهر تقرير غالوب 2026 أن المنخرطين نفسياً في السعودية 26% فقط، مقابل 74% غير منخرطين أو منفصلين.',
        en: "Gallup's 2026 report shows only 26% of employees in Saudi Arabia are engaged, while 74% are not engaged or actively disengaged.",
      },
      source: { ar: 'تقرير غالوب 2026', en: 'Gallup, 2026 report' },
      stat: { value: '26%', label: { ar: 'منخرطون نفسياً في السعودية', en: 'engaged in Saudi Arabia' } },
    },
    decisions: [
      {
        title: { ar: 'اقرأ ما وراء البصمة', en: 'Look past the badge-in' },
        body: {
          ar: 'راقب تراكم الإجازات، وساعات العمل خارج الدوام، وإعادة العمل… لا البصمة وحدها.',
          en: 'Watch leave build-up, after-hours work and rework — not badge-ins alone.',
        },
      },
      {
        title: { ar: 'نبض الفريق لا الفرد', en: 'Pulse the team, not the person' },
        body: {
          ar: 'اقرأ استطلاعات النبض مجمّعةً ومجهولة الهوية على مستوى الفرق.',
          en: 'Read pulse surveys aggregated and anonymous, at team level.',
        },
      },
      {
        title: { ar: 'تحرّك قبل مقابلة الخروج', en: 'Act before the exit interview' },
        body: {
          ar: 'تدخّل وقائياً ومبكراً قبل أن يتحول الإنهاك إلى دوران وظيفي.',
          en: 'Step in early and preventively — before exhaustion turns into turnover.',
        },
      },
    ],
    check: [
      {
        q: { ar: 'هل البصمة هي مؤشرك الأساسي على الالتزام؟', en: 'Is badge-in data your main signal of commitment?' },
        risky: 'yes',
      },
      {
        q: { ar: 'هل ترصد تراكم الإجازات وساعات العمل بعد الدوام؟', en: 'Do you track leave build-up and after-hours work?' },
        risky: 'no',
      },
      {
        q: { ar: 'هل تقرأ نتائج النبض على مستوى الفريق بانتظام؟', en: 'Do you review pulse results at team level, regularly?' },
        risky: 'no',
      },
    ],
    visualTitle: { ar: 'جبل الجليد: ما تراه مقابل ما تدفعه', en: 'The iceberg: what you see vs. what you pay' },
    visualCaption: {
      ar: 'خسائر الغياب مقابل خسائر الحضور المُنهَك في الدراسة الأترابية اليابانية (JOEM 2025). الجزء الظاهر: 1.85 مليار دولار؛ الجزء الغاطس: 46.73 مليار دولار. المساحتان مرسومتان بالتناسب.',
      en: 'Absence vs. presenteeism losses in the Japanese cohort (JOEM 2025). Visible tip: $1.85B. Submerged mass: $46.73B. Areas drawn to scale.',
    },
    refs: [
      {
        ar: 'دراسة أترابية يابانية — Journal of Occupational and Environmental Medicine (JOEM)، سبتمبر 2025: 27,507 موظفين.',
        en: 'Japanese cohort study — Journal of Occupational and Environmental Medicine (JOEM), September 2025: 27,507 employees.',
      },
      {
        ar: 'مراجعة في Scandinavian Journal of Work, Environment & Health (SJWEH)، مارس 2026: 68 دراسة.',
        en: 'Review in the Scandinavian Journal of Work, Environment & Health (SJWEH), March 2026: 68 studies.',
      },
      { ar: 'نموذج ديلويت — المملكة المتحدة (2024).', en: 'Deloitte UK model (2024).' },
      { ar: 'تقرير غالوب 2026 — السعودية.', en: 'Gallup 2026 report — Saudi Arabia.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── #03
  {
    n: '03',
    slug: 'passion-tax',
    visual: 'scale',
    concerns: ['talent', 'productivity'],
    title: { ar: '«ضريبة الحماس»', en: 'The Passion Tax' },
    kicker: { ar: 'توزيع العبء', en: 'Workload fairness' },
    hook: {
      ar: 'الأكثر حماساً يتحمّلون 69% من المهام الإضافية.',
      en: 'The most passionate carry 69% of the extra work.',
    },
    paradox: {
      ar: 'الأداء نفسه، والأقدمية نفسها… لكن العبء ليس نفسه: 76% من المدراء يوزّعون مهاماً إضافية كل شهر، وأغلبها يذهب إلى الأكثر حماساً.',
      en: 'Same performance. Same seniority. Not the same load: 76% of managers hand out extra tasks every month — and most of it lands on the most passionate.',
    },
    question: {
      ar: 'من يقول «نعم» دائماً في فريقك… وإلى متى؟',
      en: 'Who always says yes on your team — and for how long?',
    },
    hero: {
      value: '69%',
      label: { ar: 'من المهام الإضافية يتحمّلها الأكثر حماساً', en: 'of extra tasks land on the most passionate' },
    },
    lens: {
      kpi: { ar: 'أداء النجوم', en: 'Star performers' },
      status: { ar: 'مرتفع', en: 'High' },
      value: '69%',
      truth: { ar: 'من المهام الإضافية على الأكثر حماساً', en: 'of extra tasks fall on the most passionate' },
    },
    dashboard: [
      { ar: 'تقييمات أداء مرتفعة للمبادرين', en: 'Top ratings for your go-to people' },
      { ar: 'المهام تُنجَز في وقتها', en: 'Tasks delivered on time' },
      { ar: 'لا شكاوى من توزيع العمل', en: 'No complaints about workload' },
    ],
    reality: [
      { ar: '76% من المدراء يوزّعون مهاماً إضافية شهرياً', en: '76% of managers assign extra tasks every month' },
      {
        ar: 'الأكثر حماساً يتحمّلون 69% منها رغم تساوي الأداء والأقدمية',
        en: 'The most passionate absorb 69% of them — despite equal performance and seniority',
      },
      {
        ar: 'تنخفض متعتهم بالعمل أكثر من 3 أضعاف، وترتفع نيتهم للمغادرة',
        en: 'Their enjoyment of work drops more than 3×, and their intent to leave rises',
      },
    ],
    evidence: {
      source: 'Woolley & Bae (2026)',
      sourceDetail: {
        ar: 'Organization Science / HBR · 5 دراسات · أكثر من 4,300 مدير وموظف',
        en: 'Organization Science / HBR · 5 studies · 4,300+ managers and employees',
      },
      summary: {
        ar: 'عبر خمس دراسات شملت أكثر من 4,300 مدير وموظف: 76% من المدراء يوزّعون مهاماً إضافية شهرياً، ويتحمّل الأكثر حماساً 69% منها رغم تساوي الأداء والأقدمية؛ فتنخفض متعتهم بالعمل أكثر من 3 أضعاف، وترتفع نيتهم للمغادرة.',
        en: 'Across five studies of more than 4,300 managers and employees: 76% of managers hand out extra tasks every month, and the most passionate absorb 69% of them despite equal performance and seniority. Their enjoyment of work drops more than 3×, and their intent to leave rises.',
      },
      stats: [
        { value: '76%', label: { ar: 'من المدراء يوزّعون مهاماً إضافية شهرياً', en: 'of managers assign extra tasks monthly' } },
        { value: '69%', label: { ar: 'منها يتحمّلها الأكثر حماساً', en: 'of those tasks go to the most passionate' } },
        { value: '>3×', label: { ar: 'انخفاض متعة العمل لدى الأكثر حماساً', en: 'drop in work enjoyment for the most passionate' } },
        { value: '4,300+', label: { ar: 'مدير وموظف في 5 دراسات', en: 'managers & employees across 5 studies' } },
      ],
      support: [],
    },
    saudi: {
      headline: { ar: 'بطالة السعوديين 6.5%: الاستبقاء أولوية قصوى', en: 'Saudi unemployment at 6.5%: retention is top priority' },
      text: {
        ar: 'انخفاض بطالة السعوديين إلى 6.5% (الربع الثاني 2026) يجعل استبقاء الكفاءات الوطنية المبادرة أولوية قصوى.',
        en: 'With Saudi unemployment down to 6.5% (Q2 2026), retaining proactive national talent becomes a top priority.',
      },
      source: { ar: 'معدل بطالة السعوديين — الربع الثاني 2026', en: 'Saudi national unemployment rate — Q2 2026' },
      stat: { value: '6.5%', label: { ar: 'بطالة السعوديين (الربع الثاني 2026)', en: 'Saudi unemployment (Q2 2026)' } },
    },
    decisions: [
      {
        title: { ar: 'قاعدة المقايضة الصريحة', en: 'The explicit trade-off rule' },
        body: {
          ar: 'طبّق قاعدة «المقايضة الصريحة»: أي تكليف طارئ يقابله تأجيل مهمة قائمة.',
          en: 'Apply the explicit trade-off rule: every urgent ask postpones an existing task.',
        },
      },
      {
        title: { ar: 'دوّر المهام الجانبية بعدل', en: 'Rotate the side work fairly' },
        body: {
          ar: 'وزّع المهام الجانبية والتنسيقية بالتناوب العادل بين أعضاء الفريق.',
          en: 'Rotate side and coordination tasks fairly across the team.',
        },
      },
      {
        title: { ar: 'احسب العمل غير المرئي', en: 'Count the invisible work' },
        body: {
          ar: 'احتسب المهام الإضافية ضمن عبء العمل الفعلي.',
          en: 'Count extra tasks as part of actual workload.',
        },
      },
    ],
    check: [
      {
        q: { ar: 'هل تذهب المهام الطارئة غالباً إلى الشخص نفسه؟', en: 'Do urgent tasks usually go to the same person?' },
        risky: 'yes',
      },
      {
        q: {
          ar: 'هل يُؤجَّل شيء من المهام القائمة مع كل تكليف إضافي؟',
          en: 'Does every extra assignment take something else off the plate?',
        },
        risky: 'no',
      },
      {
        q: { ar: 'هل تُحتسب المهام التنسيقية في تقييم عبء العمل؟', en: 'Do coordination tasks count in workload reviews?' },
        risky: 'no',
      },
    ],
    visualTitle: { ar: 'الميزان المختل', en: 'The tilted scale' },
    visualCaption: {
      ar: 'حصة المهام الإضافية: الأكثر حماساً مقابل بقية الفريق. الأداء والأقدمية متساويان على الكفّتين… لكن 69% من المهام الإضافية تقع في كفّة الأكثر حماساً.',
      en: 'Share of extra tasks: the most passionate vs. everyone else. Performance and seniority are equal on both sides — yet 69% of the extra tasks land on the most passionate.',
    },
    refs: [
      {
        ar: 'Woolley & Bae (2026) — Organization Science / Harvard Business Review: 5 دراسات، أكثر من 4,300 مدير وموظف.',
        en: 'Woolley & Bae (2026) — Organization Science / Harvard Business Review: 5 studies, 4,300+ managers and employees.',
      },
      { ar: 'معدل بطالة السعوديين — الربع الثاني 2026.', en: 'Saudi national unemployment rate — Q2 2026.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── #04
  {
    n: '04',
    slug: 'ai-burnout',
    visual: 'switchboard',
    concerns: ['backfire', 'budget'],
    title: { ar: 'الذكاء الاصطناعي والاحتراق الوظيفي', en: 'AI & Workplace Burnout' },
    kicker: { ar: 'تبنّي الذكاء الاصطناعي', en: 'AI rollout' },
    hook: {
      ar: 'الأداة نفسها… قد تُطفئ الاحتراق أو تُشعله.',
      en: 'Same AI tool. It can cool burnout — or fuel it.',
    },
    paradox: {
      ar: 'مراجعة منهجية لـ 43 دراسة تجريبية محكّمة: التقنية محايدة. الرقابة الخوارزمية وتسريع الوتيرة وقلق الإحلال تضاعف الاحتراق؛ وأتمتة التوثيق والتدريب التطبيقي ووضوح الدور البشري تخفض الإرهاق.',
      en: 'A systematic review of 43 peer-reviewed empirical studies: the technology is neutral. Algorithmic monitoring, speed-ups and replacement anxiety amplify burnout; automated documentation, hands-on training and a clear human role reduce exhaustion.',
    },
    question: {
      ar: 'هل اشتريت الذكاء الاصطناعي لتخفيف العبء… ثم استخدمته لمراقبة الدقائق؟',
      en: 'Did you buy AI to lighten the load — then use it to count minutes?',
    },
    hero: {
      value: '43',
      label: {
        ar: 'دراسة تجريبية محكّمة: الأثر يحدّده أسلوب التطبيق، لا التقنية',
        en: 'peer-reviewed studies: how you deploy decides the effect, not the technology',
      },
    },
    lens: {
      kpi: { ar: 'رخص الذكاء الاصطناعي', en: 'AI licenses' },
      status: { ar: 'مفعّلة', en: 'Deployed' },
      value: '43',
      truth: { ar: 'دراسة: الرقابة وتسريع الوتيرة تضاعف الاحتراق', en: 'studies: monitoring and speed-ups amplify burnout' },
    },
    dashboard: [
      { ar: 'عدد الرخص المفعّلة ونسب الاستخدام', en: 'Licenses activated and usage rates' },
      { ar: 'سرعة إنجاز المهام', en: 'Faster task turnaround' },
      { ar: 'ساعات التدريب العام المكتملة', en: 'Generic training hours completed' },
    ],
    reality: [
      {
        ar: 'الرقابة الخوارزمية وتسريع الوتيرة وقلق الإحلال تضاعف الاحتراق',
        en: 'Algorithmic monitoring, speed-ups and replacement anxiety amplify burnout',
      },
      {
        ar: 'أتمتة التوثيق والتدريب التطبيقي ووضوح الدور البشري تخفض الإرهاق',
        en: 'Automated documentation, hands-on training and a clear human role reduce exhaustion',
      },
      {
        ar: 'التقنية محايدة… وأسلوب التطبيق هو الفارق',
        en: 'The technology is neutral — the way you deploy it makes the difference',
      },
    ],
    evidence: {
      source: 'Fang, Han & Ma (Oct 2026)',
      sourceDetail: {
        ar: 'Frontiers in Psychology · مراجعة منهجية PRISMA · 43 دراسة تجريبية محكّمة',
        en: 'Frontiers in Psychology · PRISMA systematic review · 43 peer-reviewed empirical studies',
      },
      summary: {
        ar: 'خلصت مراجعة منهجية وفق منهجية PRISMA لـ 43 دراسة تجريبية محكّمة إلى أن التقنية محايدة: فالرقابة الخوارزمية وتسريع الوتيرة وقلق الإحلال تضاعف الاحتراق، بينما تخفض أتمتة التوثيق والتدريب التطبيقي ووضوح الدور البشري الإرهاق.',
        en: 'A PRISMA systematic review of 43 peer-reviewed empirical studies concludes the technology is neutral: algorithmic monitoring, accelerated pace and replacement anxiety amplify burnout, while automated documentation, hands-on training and a clear human role reduce exhaustion.',
      },
      stats: [
        { value: '43', label: { ar: 'دراسة تجريبية محكّمة', en: 'peer-reviewed empirical studies' } },
        { value: '3', label: { ar: 'عوامل تضاعف الاحتراق', en: 'factors that amplify burnout' } },
        { value: '3', label: { ar: 'عوامل تخفض الإرهاق', en: 'factors that reduce exhaustion' } },
      ],
      support: [],
    },
    saudi: {
      headline: { ar: 'حوكمة الأعباء قبل شراء الرخص', en: 'Govern the workload, not just the licenses' },
      text: {
        ar: 'تسارع تبنّي الذكاء الاصطناعي في المنشآت السعودية يتطلب حوكمة الأعباء، لا الاكتفاء بشراء الرخص.',
        en: 'As AI adoption accelerates across Saudi organizations, the task is to govern workloads — not just to buy licenses.',
      },
      source: EDITORIAL,
    },
    decisions: [
      {
        title: { ar: 'أداة للتخفيف لا للمراقبة', en: 'Relief, not surveillance' },
        body: {
          ar: 'وجّه الأداة لتخفيف الروتين والتوثيق، لا لمراقبة الدقائق.',
          en: 'Point the tool at routine work and documentation — not at counting minutes.',
        },
      },
      {
        title: { ar: 'درّب على العمل الحقيقي', en: 'Train on the real work' },
        body: {
          ar: 'قدّم تدريباً تطبيقياً عملياً على المهام الفعلية.',
          en: "Give hands-on training on people's actual tasks.",
        },
      },
      {
        title: { ar: 'صارح مبكراً بمستقبل الأدوار', en: 'Talk about roles — early' },
        body: {
          ar: 'صارح الفرق مبكراً بمستقبل الأدوار لقطع الطريق على قلق الإحلال.',
          en: 'Be candid early about the future of roles to head off replacement anxiety.',
        },
      },
    ],
    check: [
      {
        q: {
          ar: 'هل تُستخدم أدوات الذكاء الاصطناعي لديكم لرصد نشاط الموظفين بالدقيقة؟',
          en: 'Are your AI tools used to track activity minute by minute?',
        },
        risky: 'yes',
      },
      {
        q: { ar: 'هل تلقّى الفريق تدريباً تطبيقياً على مهامه الفعلية؟', en: 'Has the team had hands-on training on its actual tasks?' },
        risky: 'no',
      },
      {
        q: { ar: 'هل تحدّثت القيادة بوضوح عن مستقبل الأدوار؟', en: 'Has leadership spoken clearly about the future of roles?' },
        risky: 'no',
      },
    ],
    visualTitle: { ar: 'لوحة التحكم: إلى أين يتجه الاحتراق؟', en: 'The switchboard: which way does burnout move?' },
    visualCaption: {
      ar: 'اتجاه الأثر على الاحتراق حسب خيارات التطبيق، وفق المراجعة. المؤشر يوضح الاتجاه فقط، ولا يمثّل حجم الأثر أو درجة مركّبة.',
      en: 'Direction of effect on burnout by deployment choice, as reported by the review. The needle shows direction only — not effect size or a combined score.',
    },
    refs: [
      {
        ar: 'Fang, Han & Ma (أكتوبر 2026) — Frontiers in Psychology: مراجعة منهجية PRISMA لـ 43 دراسة تجريبية محكّمة.',
        en: 'Fang, Han & Ma (October 2026) — Frontiers in Psychology: PRISMA systematic review of 43 peer-reviewed empirical studies.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── #05
  {
    n: '05',
    slug: 'role-ambiguity',
    visual: 'funnel',
    concerns: ['productivity', 'talent'],
    title: { ar: '«غموض الدور» مقابل ضغط العمل', en: 'Role Ambiguity vs. Workload' },
    kicker: { ar: 'وضوح الأدوار', en: 'Role clarity' },
    hook: { ar: 'ليست كثرة المهام… بل ضبابيتها.', en: "It's not the workload. It's the fog." },
    paradox: {
      ar: 'تحليل بعدي لـ 60 عاماً من الأبحاث: غموض الدور يفسّر 80.7% من هبوط أداء المهام، و69.7% من تراجع الانخراط.',
      en: 'Sixty years of research, one meta-analysis: role ambiguity explains 80.7% of the drop in task performance — and 69.7% of the decline in engagement.',
    },
    question: {
      ar: 'هل يستطيع كل فرد في فريقك تسمية أولوياته الثلاث هذا الأسبوع؟',
      en: 'Could everyone on your team name their top three priorities this week?',
    },
    hero: {
      value: '80.7%',
      label: { ar: 'من هبوط أداء المهام يفسّره غموض الدور', en: 'of the drop in task performance is explained by role ambiguity' },
    },
    lens: {
      kpi: { ar: 'حجم العمل', en: 'Workload' },
      status: { ar: 'تحت السيطرة', en: 'Under control' },
      value: '80.7%',
      truth: { ar: 'من هبوط الأداء يفسّره غموض الدور', en: 'of the performance drop traces to role ambiguity' },
    },
    dashboard: [
      { ar: 'عدد المهام المنجزة', en: 'Tasks closed' },
      { ar: 'ساعات العمل المسجّلة', en: 'Hours logged' },
      { ar: 'خطط تقليص حجم المهام', en: 'Plans to cut task volume' },
    ],
    reality: [
      { ar: 'غموض الدور يفسّر 80.7% من هبوط أداء المهام', en: 'Role ambiguity explains 80.7% of the drop in task performance' },
      { ar: 'ويفسّر 69.7% من تراجع الانخراط', en: 'It also explains 69.7% of the decline in engagement' },
      {
        ar: 'تضارب الأوامر هو المحرك الأقوى للاحتراق والاستقالة',
        en: 'Conflicting orders are the strongest driver of burnout and resignation',
      },
    ],
    evidence: {
      source: 'Sohi, McCord et al. (2026)',
      sourceDetail: {
        ar: 'Journal of Vocational Behavior / HBR · تحليل بعدي · 515 دراسة · 787,959 موظفاً',
        en: 'Journal of Vocational Behavior / HBR · meta-analysis · 515 studies · 787,959 employees',
      },
      summary: {
        ar: 'جمع تحليل بعدي 60 عاماً من الأبحاث في 515 دراسة شملت 787,959 موظفاً: غموض الدور يفسّر 80.7% من هبوط أداء المهام و69.7% من تراجع الانخراط، بينما يُعدّ تضارب الأوامر المحرك الأقوى للاحتراق والاستقالة.',
        en: 'A meta-analysis spanning 60 years — 515 studies covering 787,959 employees — finds role ambiguity explains 80.7% of the decline in task performance and 69.7% of the decline in engagement, while conflicting orders are the strongest driver of burnout and resignation.',
      },
      stats: [
        { value: '80.7%', label: { ar: 'من هبوط أداء المهام', en: 'of the drop in task performance' } },
        { value: '69.7%', label: { ar: 'من تراجع الانخراط', en: 'of the decline in engagement' } },
        { value: '515', label: { ar: 'دراسة على مدى 60 عاماً', en: 'studies across 60 years' } },
        { value: '787,959', label: { ar: 'موظفاً', en: 'employees' } },
      ],
      support: [],
    },
    saudi: {
      headline: { ar: 'في التحول: الوضوح قبل التقليص', en: 'In transformation, clarity beats cutbacks' },
      text: {
        ar: 'في مشاريع التحول والهيكلة المتسارعة، وضوح الأولويات يحمي الإنتاجية أكثر من تقليل حجم المهام وحده.',
        en: 'In fast-moving transformation and restructuring programs, clear priorities protect productivity more than cutting task volume alone.',
      },
      source: EDITORIAL,
    },
    decisions: [
      {
        title: { ar: '3 أولويات ومعيار إنجاز', en: 'Three priorities, one definition of done' },
        body: {
          ar: 'حدّد 3 أولويات أسبوعية، ومعيار إنجاز واضحاً لكل مهمة.',
          en: 'Set three weekly priorities and a clear definition of done for every task.',
        },
      },
      {
        title: { ar: 'احسم التضارب من المنبع', en: 'Settle conflicts upstream' },
        body: {
          ar: 'احسم تضارب التوجيهات بين الإدارات قبل وصولها إلى الموظف.',
          en: 'Resolve conflicting directives between departments before they reach the employee.',
        },
      },
      {
        title: { ar: 'حدّث الأدوار فوراً', en: 'Update roles the day things change' },
        body: {
          ar: 'حدّث الأدوار والصلاحيات فوراً عند أي تغيير تنظيمي.',
          en: 'Update roles and authorities immediately with any organizational change.',
        },
      },
    ],
    check: [
      {
        q: {
          ar: 'هل يتلقى موظفوك توجيهات متعارضة من أكثر من جهة؟',
          en: 'Do your people get conflicting instructions from more than one direction?',
        },
        risky: 'yes',
      },
      {
        q: { ar: 'هل لكل مهمة معيار إنجاز واضح ومكتوب؟', en: 'Does every task have a clear, written definition of done?' },
        risky: 'no',
      },
      {
        q: {
          ar: 'هل حُدّثت الأدوار والصلاحيات بعد آخر تغيير تنظيمي؟',
          en: 'Were roles and authorities updated after your last reorganization?',
        },
        risky: 'no',
      },
    ],
    visualTitle: { ar: 'قمع العبء: حين تتضارب الأوامر', en: 'The load funnel: when orders collide' },
    visualCaption: {
      ar: 'أوامر متضاربة من جهات متعددة تُصبّ في موظف واحد. الرسم توضيحي؛ الأرقام من التحليل البعدي: غموض الدور يفسّر 80.7% من هبوط أداء المهام و69.7% من تراجع الانخراط.',
      en: 'Conflicting orders from several directions pour into one employee. The drawing is illustrative; the figures come from the meta-analysis: role ambiguity explains 80.7% of the drop in task performance and 69.7% of the decline in engagement.',
    },
    refs: [
      {
        ar: 'Sohi, McCord et al. (2026) — Journal of Vocational Behavior / Harvard Business Review: تحليل بعدي لـ 515 دراسة و787,959 موظفاً على مدى 60 عاماً.',
        en: 'Sohi, McCord et al. (2026) — Journal of Vocational Behavior / Harvard Business Review: meta-analysis of 515 studies and 787,959 employees over 60 years.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── #06
  {
    n: '06',
    slug: 'rto-vs-hybrid',
    visual: 'spectrum',
    concerns: ['talent', 'backfire'],
    title: { ar: '«العودة الإلزامية للمكتب» مقابل الهجين المنظم', en: 'Mandatory RTO vs. Structured Hybrid' },
    kicker: { ar: 'سياسة الحضور', en: 'Office policy' },
    hook: {
      ar: 'الإلزام الكامل لم يرفع الأرباح… والهجين المنظم خفّض الاستقالات 33%.',
      en: "Full office mandates didn't lift profits. Structured hybrid cut resignations by 33%.",
    },
    paradox: {
      ar: 'أعدتَ الجميع إلى المكتب؟ بيانات شركات S&P 500 تقول: لا تحسّن في الأرباح، وسدّ الشواغر طال 23%.',
      en: 'Called everyone back? S&P 500 data: no profit gain — and vacancies took 23% longer to fill.',
    },
    question: {
      ar: 'هل تقيس الالتزام بساعات الجلوس… أم بالمخرجات؟',
      en: 'Are you measuring commitment in seat-hours — or in outcomes?',
    },
    hero: {
      value: '−33%',
      label: {
        ar: 'في الاستقالات مع العمل الهجين المنظم، دون ضرر للأداء',
        en: 'resignations with structured hybrid work — performance unharmed',
      },
    },
    lens: {
      kpi: { ar: 'الحضور في المكتب', en: 'Office attendance' },
      status: { ar: 'ملتزمون', en: 'Compliant' },
      value: '+23%',
      truth: { ar: 'أطول لسدّ الشواغر مع الإلزام الكامل', en: 'longer to fill vacancies under full mandates' },
    },
    dashboard: [
      { ar: 'نسبة الحضور في المكتب', en: 'Office attendance rate' },
      { ar: 'إشغال المكاتب والقاعات', en: 'Desk and floor occupancy' },
      { ar: 'الالتزام بسياسة الحضور', en: 'Attendance-policy compliance' },
    ],
    reality: [
      {
        ar: 'الهجين المنظم خفّض الاستقالات 33% دون ضرر للأداء (تجربة عشوائية محكّمة)',
        en: 'Structured hybrid cut resignations by 33% with no hit to performance (randomized controlled trial)',
      },
      {
        ar: 'الإلزام الكامل لم يحسّن الأرباح، وأطال سدّ الشواغر 23% (S&P 500)',
        en: "Full mandates didn't improve profits and stretched time-to-fill by 23% (S&P 500)",
      },
      {
        ar: 'تنبيه: العمل عن بُعد بالكامل دون هيكلة يُضعف توجيه الموظفين الجدد',
        en: 'Caveat: fully remote with no structure weakens how new hires are guided',
      },
    ],
    evidence: {
      source: 'Nature (RCT)',
      sourceDetail: {
        ar: 'تجربة عشوائية محكّمة منشورة في Nature · بيانات شركات S&P 500',
        en: 'Randomized controlled trial published in Nature · S&P 500 company data',
      },
      summary: {
        ar: 'أظهرت تجربة عشوائية محكّمة (Nature) انخفاض الاستقالات بنسبة 33% مع العمل الهجين المنظم دون ضرر للأداء، بينما أظهرت بيانات شركات S&P 500 أن الإلزام الكامل لم يحسّن الأرباح وأطال سدّ الشواغر بنسبة 23%. مع تنبيه: العمل عن بُعد بالكامل دون هيكلة يُضعف توجيه الجدد.',
        en: "A randomized controlled trial published in Nature found structured hybrid work cut resignations by 33% without hurting performance. S&P 500 data show full mandates didn't improve profits and lengthened time-to-fill by 23%. One caveat: fully remote work with no structure weakens how new hires are guided.",
      },
      stats: [
        { value: '−33%', label: { ar: 'الاستقالات مع الهجين المنظم', en: 'resignations under structured hybrid' } },
        { value: { ar: 'لا ضرر', en: 'No harm' }, label: { ar: 'للأداء مع الهجين المنظم', en: 'to performance under structured hybrid' } },
        { value: { ar: 'لا تحسّن', en: 'No gain' }, label: { ar: 'في الأرباح مع الإلزام الكامل', en: 'in profits under full mandates' } },
        { value: '+23%', label: { ar: 'مدة سدّ الشواغر مع الإلزام الكامل', en: 'time-to-fill under full mandates' } },
      ],
      support: [],
    },
    saudi: {
      headline: { ar: 'المرونة مدعومة نظاماً', en: 'Flexibility has regulatory backing' },
      text: {
        ar: 'تعديلات نظام العمل السعودي (2025) ومنصة «قوى» تدعم أنماط العمل المرن وعن بُعد رسمياً.',
        en: 'Saudi Labor Law amendments (2025) and the Qiwa platform formally support flexible and remote work arrangements.',
      },
      source: { ar: 'تعديلات نظام العمل السعودي (2025)؛ منصة «قوى»', en: 'Saudi Labor Law amendments (2025); Qiwa platform' },
    },
    decisions: [
      {
        title: { ar: 'قِس المخرجات لا المقاعد', en: 'Measure output, not occupancy' },
        body: {
          ar: 'قِس المخرجات والالتزام الفعلي، لا ساعات الجلوس.',
          en: 'Measure outputs and real commitment — not hours in a seat.',
        },
      },
      {
        title: { ar: 'اجعل أيام المكتب مقصودة', en: 'Make office days count' },
        body: {
          ar: 'خصّص أيام الحضور للتعاون وتوجيه الموظفين الجدد.',
          en: 'Reserve in-office days for collaboration and guiding new hires.',
        },
      },
      {
        title: { ar: 'استثمر الإطار النظامي', en: 'Use the regulatory framework' },
        body: {
          ar: 'استفد من الأطر النظامية المعتمدة للعمل المرن وعن بُعد.',
          en: 'Use the approved regulatory frameworks for flexible and remote work.',
        },
      },
    ],
    check: [
      {
        q: { ar: 'هل يُقاس الالتزام في فريقك بالوجود في المكتب؟', en: 'Is commitment on your team judged by time in the office?' },
        risky: 'yes',
      },
      {
        q: {
          ar: 'هل لأيام الحضور غاية واضحة: تعاون وتوجيه؟',
          en: 'Do in-office days have a clear purpose — collaboration and mentoring?',
        },
        risky: 'no',
      },
      {
        q: { ar: 'هل يحظى الموظفون الجدد بتوجيه منظّم وجهاً لوجه؟', en: 'Do new hires get structured, face-to-face guidance?' },
        risky: 'no',
      },
    ],
    visualTitle: { ar: 'طيف الحضور: أين تقع منظمتك؟', en: 'The attendance spectrum: where does your organization sit?' },
    visualCaption: {
      ar: 'ما تقوله الأدلة عن كل نمط حضور: الإلزام الكامل (بيانات S&P 500)، والهجين المنظم (تجربة عشوائية محكّمة)، والعمل عن بُعد دون هيكلة (تنبيه).',
      en: 'What the evidence says about each attendance model: full mandate (S&P 500 data), structured hybrid (randomized controlled trial), unstructured remote (caveat).',
    },
    refs: [
      {
        ar: 'تجربة عشوائية محكّمة حول العمل الهجين المنظم — مجلة Nature.',
        en: 'Randomized controlled trial on structured hybrid work — Nature.',
      },
      { ar: 'بيانات شركات S&P 500 حول سياسات العودة الإلزامية للمكتب.', en: 'S&P 500 company data on return-to-office mandates.' },
      { ar: 'تعديلات نظام العمل السعودي (2025)؛ منصة «قوى».', en: 'Saudi Labor Law amendments (2025); Qiwa platform.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────── #07
  {
    n: '07',
    slug: 'middle-manager-contagion',
    visual: 'network',
    concerns: ['talent', 'productivity'],
    title: { ar: '«عدوى المدير الأوسط» وفجوة الإدراك', en: 'Middle-Manager Contagion & the Perception Gap' },
    kicker: { ar: 'القيادة الوسطى', en: 'Middle management' },
    hook: {
      ar: '22% فقط من المدراء منخرطون… وإرهاقهم يصل الموظفين الجدد أولاً.',
      en: "Only 22% of managers are engaged — and a burned-out manager's exhaustion reaches new hires first.",
    },
    paradox: {
      ar: 'المدراء يفسّرون نحو 70% من تباين انخراط الفرق… لكن انخراطهم هبط عالمياً إلى 22% بعد أن كان 31% في 2022.',
      en: 'Managers account for about 70% of the variance in team engagement — yet their own engagement has fallen to 22% globally, down from 31% in 2022.',
    },
    question: {
      ar: 'هل تعرف كيف يرى فريقك صحته النفسية… أم كيف تراها أنت فقط؟',
      en: 'Do you know how your team rates its own wellbeing — or only how you rate it?',
    },
    hero: {
      value: '22%',
      label: { ar: 'فقط من المدراء منخرطون عالمياً (من 31% في 2022)', en: 'of managers are engaged globally (down from 31% in 2022)' },
    },
    lens: {
      kpi: { ar: 'تقدير الإدارة لصحة الفرق', en: "Leadership's read on team health" },
      status: { ar: 'إيجابي', en: 'Positive' },
      value: '59%',
      truth: {
        ar: 'من الموظفين يرون أن الإدارة تبالغ في تقييم صحتهم النفسية',
        en: 'of employees say leaders overestimate their mental health',
      },
    },
    dashboard: [
      { ar: 'المدراء يحققون مستهدفاتهم', en: 'Managers hitting their targets' },
      { ar: 'تقارير القيادة: الفرق بخير', en: 'Leadership reports: teams are fine' },
      { ar: 'اكتمال برامج تهيئة الموظفين الجدد', en: 'Onboarding checklists completed' },
    ],
    reality: [
      { ar: 'انخراط المدراء عالمياً هبط إلى 22% (من 31% في 2022)', en: 'Global manager engagement fell to 22% (from 31% in 2022)' },
      {
        ar: '59% من الموظفين يرون أن الإدارة تبالغ في تقييم صحتهم النفسية',
        en: '59% of employees say leadership overestimates their mental health',
      },
      { ar: 'إرهاق المدير المنهك ينتقل إلى الموظفين الجدد أولاً', en: "A depleted manager's exhaustion spreads to new hires first" },
    ],
    evidence: {
      source: 'Gallup (2026)',
      sourceDetail: {
        ar: 'تقرير غالوب 2026 · APA/PwC · Work & Stress 2025 / Frontiers 2026',
        en: 'Gallup 2026 report · APA/PwC · Work & Stress 2025 / Frontiers 2026',
      },
      summary: {
        ar: 'يكشف تقرير غالوب 2026 هبوط انخراط المدراء عالمياً إلى 22% (من 31% في 2022) رغم أنهم يفسّرون نحو 70% من تباين انخراط الفرق. ويرى 59% من الموظفين أن الإدارة تبالغ في تقييم صحتهم النفسية (APA/PwC)، فيما تُثبت دراسات الشبكات (Work & Stress 2025 / Frontiers 2026) انتقال إرهاق المدير المنهك إلى الموظفين الجدد أولاً.',
        en: "Gallup's 2026 report shows global manager engagement down to 22% (from 31% in 2022), even though managers account for about 70% of the variance in team engagement. 59% of employees say leadership overestimates their mental health (APA/PwC), and network studies (Work & Stress 2025; Frontiers 2026) show a depleted manager's exhaustion spreads to new hires first.",
      },
      stats: [
        { value: '22%', label: { ar: 'انخراط المدراء عالمياً (2026)', en: 'manager engagement, global (2026)' } },
        { value: '31%', label: { ar: 'انخراط المدراء في 2022', en: 'manager engagement in 2022' } },
        { value: '~70%', label: { ar: 'من تباين انخراط الفرق يفسّره المدراء', en: 'of the variance in team engagement explained by managers' } },
        { value: '59%', label: { ar: 'من الموظفين: الإدارة تبالغ في تقييم صحتهم النفسية', en: 'of employees: leaders overestimate their mental health' } },
      ],
      support: [],
    },
    saudi: {
      headline: { ar: 'القيادة الوسطى: خط الدفاع عن الفرق', en: 'Middle managers: the line that holds teams together' },
      text: {
        ar: 'تمكين الصف القيادي الأوسط في المنشآت السعودية يحمي استقرار الفرق والملتحقين الجدد.',
        en: 'Empowering the middle-management tier in Saudi organizations protects team stability — and the newest joiners.',
      },
      source: EDITORIAL,
    },
    decisions: [
      {
        title: { ar: 'خفّف قبل أن تكلّف', en: 'Lighten before you load' },
        body: {
          ar: 'خفّف الاجتماعات والتقارير الروتينية عن المدراء الوسطى قبل تكليفهم بمبادرات جديدة.',
          en: 'Cut routine meetings and reports for middle managers before handing them new initiatives.',
        },
      },
      {
        title: { ar: 'قِس فجوة الإدراك', en: 'Measure the perception gap' },
        body: {
          ar: 'قِس فجوة الإدراك بين القادة والفرق بشكل دوري.',
          en: 'Regularly measure the gap between how leaders and teams see things.',
        },
      },
      {
        title: { ar: 'احمِ الملتحقين الجدد', en: 'Shield your new joiners' },
        body: {
          ar: 'ادعم الموظفين الجدد ببرامج إرشاد ومساندة واضحة.',
          en: 'Back new hires with clear mentoring and support programs.',
        },
      },
    ],
    check: [
      {
        q: {
          ar: 'هل يقضي مدراؤك الوسطى معظم وقتهم في الاجتماعات والتقارير الروتينية؟',
          en: 'Do your middle managers spend most of their time in routine meetings and reports?',
        },
        risky: 'yes',
      },
      {
        q: {
          ar: 'هل قارنتم تقييم القادة بتقييم الفرق لصحتها النفسية؟',
          en: "Have you compared leaders' ratings of team wellbeing with the team's own?",
        },
        risky: 'no',
      },
      {
        q: { ar: 'هل لكل موظف جديد برنامج إرشاد ومساندة واضح؟', en: 'Does every new hire have a clear mentoring and support program?' },
        risky: 'no',
      },
    ],
    visualTitle: { ar: 'العدوى الشبكية: من يصله الإرهاق أولاً؟', en: 'Network contagion: who catches the exhaustion first?' },
    visualCaption: {
      ar: 'توضيح مفاهيمي لنتائج دراسات الشبكات (Work & Stress 2025 / Frontiers 2026): إرهاق المدير المنهك يصل الموظفين الجدد أولاً. الرسم ليس محاكاة بيانات.',
      en: "A conceptual illustration of the network-study findings (Work & Stress 2025; Frontiers 2026): a depleted manager's exhaustion reaches new hires first. Not a data simulation.",
    },
    refs: [
      { ar: 'تقرير غالوب 2026 — انخراط المدراء عالمياً.', en: 'Gallup 2026 report — global manager engagement.' },
      { ar: 'APA / PwC — فجوة الإدراك حول الصحة النفسية للموظفين.', en: 'APA / PwC — the perception gap on employee mental health.' },
      { ar: 'دراسات الشبكات: Work & Stress (2025)؛ Frontiers (2026).', en: 'Network studies: Work & Stress (2025); Frontiers (2026).' },
    ],
  },
];

export const getIssue = (n: string): Issue | undefined => ISSUES.find((i) => i.n === n);
