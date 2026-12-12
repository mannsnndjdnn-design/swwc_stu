import type { T } from '../i18n';

/**
 * «العدد في 90 ثانية» — the narrated explainer for each issue.
 *
 * Six beats, always in the same order, each mirroring a chapter of the report.
 * - `ar` / `en`: the on-screen captions. Figures appear exactly as published in issues.ts
 *   (scripts/check-narration.mjs fails the build if a figure here is not in that issue's data).
 * - `say`: what the Saudi narrator reads (white Saudi dialect, figures spelled out so the voice
 *   pronounces them naturally). It must say the same thing as `ar`.
 */
export type BeatId = 'hook' | 'blind' | 'proof' | 'saudi' | 'moves' | 'ask';

export interface Beat extends T {
  id: BeatId;
  say: string;
}

export const BEAT_ORDER: BeatId[] = ['hook', 'blind', 'proof', 'saudi', 'moves', 'ask'];

export const NARRATION: Record<string, Beat[]> = {
  // ─────────────────────────────────────────────────────────────── #01
  '01': [
    {
      id: 'hook',
      ar: 'ميزانية الرفاه انصرفت… والأثر الإحصائي الدالّ؟ صفر.',
      en: 'The wellbeing budget got spent. The statistically significant effect? Zero.',
      say: 'ميزانيّة الرّفاه انصرفت... والأثر الإحصائي الدّال؟ صِفر.',
    },
    {
      id: 'blind',
      ar: 'تطبيقات تأمّل، وورش لإدارة الضغوط، ونِسب اشتراك تبيّض الوجه في لوحة المؤشرات. بس السؤال الحقيقي: هل تغيّر شي في رفاه الموظف نفسه؟',
      en: 'Meditation apps, stress workshops, sign-up rates that look great on the dashboard. The real question: did anything change in how employees actually feel?',
      say: 'تطبيقات تأمّل، وورش لإدارة الضّغوط، ونِسَب اشتراك تبيّض الوجه في لوحة المؤشّرات. بس السّؤال الحقيقي: هل تغيّر شي في رفاه الموظّف نفسه؟',
    },
    {
      id: 'proof',
      ar: 'دراسة Fleming شملت 46,336 موظفاً في 233 منظمة: البرامج الفردية المعزولة ما أحدثت أي أثر إحصائي دال على الرفاه الذاتي. والاستثناء الإيجابي الوحيد؟ التطوع اللي له أثر مجتمعي.',
      en: "Fleming's study covered 46,336 employees in 233 organizations: isolated individual programs had no statistically significant effect on subjective wellbeing. The one positive exception? Volunteering with community impact.",
      say: 'دراسة فليمنغ شملت ستّة وأربعين ألف وثلاثميّة وستّة وثلاثين موظّف، في ميّة وثلاثة وثلاثين منظّمة: البرامج الفرديّة المعزولة ما أحدثت أي أثر إحصائي دال على الرّفاه الذّاتي. والاستثناء الإيجابي الوحيد؟ التّطوّع اللي له أثر مجتمعي.',
    },
    {
      id: 'saudi',
      ar: 'وعندنا في المملكة، نشرة «مسبار 2» من المجلس الوطني للسلامة والصحة المهنية توجّه المنشآت لتقييم المخاطر النفسية التنظيمية ضمن منظومة السلامة المهنية. يعني صار خطر مهني يُقيَّم… مو رفاهية اختيارية.',
      en: 'Here in the Kingdom, the NCOSH "Mesbar 2" bulletin steers organizations to assess organizational psychosocial risk within occupational safety. It is now an occupational risk to assess — not an optional perk.',
      say: 'وعندنا في المملكة، نشرة مِسبار اثنين من المجلس الوطني للسّلامة والصّحّة المهنيّة، توجّه المنشآت لتقييم المخاطر النّفسيّة التّنظيميّة ضمن منظومة السّلامة المهنيّة. يعني صار خطر مهني يُقيَّم... مو رفاهية اختياريّة.',
    },
    {
      id: 'moves',
      ar: 'ثلاث قرارات لصباح الأحد: أعد توجيه الميزانية، عامِل الضغط النفسي كخطر مهني، وصمّم مع الفريق… مو له.',
      en: 'Three decisions for Sunday morning: redirect the budget, treat psychosocial risk as a safety risk, and design with teams — not for them.',
      say: 'ثلاث قرارات لصباح الأحد: أعِد توجيه الميزانيّة، عامِل الضّغط النّفسي كخطر مهني، وصمّم مع الفريق... مو له.',
    },
    {
      id: 'ask',
      ar: 'والسؤال لك: هل تموّل منظمتك حلول فردية لمشكلة تنظيمية؟',
      en: 'So, over to you: is your organization buying individual fixes for an organizational problem?',
      say: 'والسّؤال لك: هل تموّل منظّمتك حلول فرديّة... لمشكلة تنظيميّة؟',
    },
  ],

  // ─────────────────────────────────────────────────────────────── #02
  '02': [
    {
      id: 'hook',
      ar: 'الموظف المُنهَك اللي حاضر بجسمه… يكلّف 25.2 ضعف الغياب.',
      en: 'The burned-out employee who is physically present costs 25.2× what absence does.',
      say: 'الموظّف المُنهَك اللي حاضر بجسمه... يكلّف خمسة وعشرين فاصلة اثنين ضعف الغياب.',
    },
    {
      id: 'blind',
      ar: 'لوحة المؤشرات تحتفل: نسبة حضور عالية، والبصمة منضبطة. بس اللي ما تشوفه: موظف حاضر… وطاقته غايبة.',
      en: 'The dashboard celebrates: high attendance, punctual badge-ins. What it cannot see: someone present — whose energy is gone.',
      say: 'لوحة المؤشّرات تحتفل: نسبة حضور عالية، والبصمة منضبطة. بس اللي ما تشوفه: موظّف حاضر... وطاقته غايبة.',
    },
    {
      id: 'proof',
      ar: 'دراسة يابانية تتبّعت 27,507 موظفين: خسائر الحضور المُنهَك وصلت 46.73 مليار دولار، مقابل 1.85 مليار دولار بس للغياب. يعني نراقب الغياب… والنزيف الحقيقي في الحضور.',
      en: 'A Japanese cohort study followed 27,507 employees: presenteeism losses reached $46.73B, against just $1.85B for absence. We watch absence — the real bleed is in presence.',
      say: 'دراسة يابانيّة تتبّعت سبعة وعشرين ألف وخمسميّة وسبعة موظّفين: خسائر الحضور المُنهَك وصلت ستّة وأربعين فاصلة ثلاثة وسبعين مليار دولار، مقابل واحد فاصلة خمسة وثمانين مليار دولار بس للغياب. يعني نراقب الغياب... والنّزيف الحقيقي في الحضور.',
    },
    {
      id: 'saudi',
      ar: 'وفي السعودية، حسب تقرير غالوب 2026: المنخرطين نفسياً 26% بس، مقابل 74% غير منخرطين أو منفصلين.',
      en: "In Saudi Arabia, Gallup's 2026 report finds only 26% engaged — against 74% not engaged or actively disengaged.",
      say: 'وفي السّعوديّة، حسب تقرير غالوب ألفين وستّة وعشرين: المنخرطين نفسيّاً ستّة وعشرين بالميّة بس، مقابل أربعة وسبعين بالميّة غير منخرطين أو منفصلين.',
    },
    {
      id: 'moves',
      ar: 'ثلاث قرارات: اقرأ ما وراء البصمة، خذ نبض الفريق مو الفرد، وتحرّك قبل مقابلة الخروج.',
      en: 'Three decisions: look past the badge-in, pulse the team rather than the individual, and act before the exit interview.',
      say: 'ثلاث قرارات: اقرأ ما ورا البصمة، خذ نبض الفريق مو الفرد، وتحرّك قبل مقابلة الخروج.',
    },
    {
      id: 'ask',
      ar: 'كم موظف في فريقك حاضر بالبصمة… وغايب بالطاقة؟',
      en: 'How many of your people are badged in — but running on empty?',
      say: 'كم موظّف في فريقك حاضر بالبصمة... وغايب بالطّاقة؟',
    },
  ],

  // ─────────────────────────────────────────────────────────────── #03
  '03': [
    {
      id: 'hook',
      ar: 'الأكثر حماساً في فريقك… يشيلون 69% من المهام الإضافية.',
      en: 'The most passionate people on your team carry 69% of the extra work.',
      say: 'الأكثر حماس في فريقك... يشيلون تسعة وستّين بالميّة من المهام الإضافيّة.',
    },
    {
      id: 'blind',
      ar: 'نفس الأداء، ونفس الأقدمية… بس العبء مو نفسه. ومؤشرات الأداء ما تشوف مين اللي يقول «أبشر» كل مرة.',
      en: 'Same performance, same seniority — not the same load. Performance metrics never show who says "on it" every single time.',
      say: 'نفس الأداء، ونفس الأقدميّة... بس العبء مو نفسه. ومؤشّرات الأداء ما تشوف مين اللي يقول: أبشر، كل مرّة.',
    },
    {
      id: 'proof',
      ar: 'خمس دراسات شملت أكثر من 4,300 مدير وموظف: 76% من المدراء يوزّعون مهام إضافية كل شهر، وأغلبها يروح للأكثر حماساً. والنتيجة؟ متعتهم بالعمل تنخفض أكثر من 3 أضعاف، ونيّتهم للمغادرة ترتفع.',
      en: 'Five studies, 4,300+ managers and employees: 76% of managers hand out extra tasks every month, and most go to the most passionate. The result? Their enjoyment of work drops by more than 3× — and their intent to leave rises.',
      say: 'خمس دراسات شملت أكثر من أربعة آلاف وثلاثميّة مدير وموظّف: ستّة وسبعين بالميّة من المدراء يوزّعون مهام إضافيّة كل شهر، وأغلبها يروح للأكثر حماس. والنّتيجة؟ متعتهم بالعمل تنخفض أكثر من ثلاث أضعاف، ونيّتهم للمغادرة ترتفع.',
    },
    {
      id: 'saudi',
      ar: 'وفي المملكة، بطالة السعوديين نزلت إلى 6.5% في الربع الثاني 2026. يعني الكفاءة الوطنية المبادرة عندها خيارات… واستبقاؤها صار أولوية قصوى.',
      en: 'In the Kingdom, Saudi unemployment fell to 6.5% in Q2 2026. Driven national talent has options — keeping it is now a top priority.',
      say: 'وفي المملكة، بطالة السّعوديّين نزلت إلى ستّة فاصلة خمسة بالميّة في الرّبع الثّاني من ألفين وستّة وعشرين. يعني الكفاءة الوطنيّة المبادرة عندها خيارات... واستبقاؤها صار أولويّة قصوى.',
    },
    {
      id: 'moves',
      ar: 'ثلاث قرارات: قاعدة مقايضة صريحة، دوّر المهام الجانبية بعدل، واحسب العمل غير المرئي.',
      en: 'Three decisions: an explicit trade-off rule, rotate the side work fairly, and count the invisible work.',
      say: 'ثلاث قرارات: قاعدة مقايضة صريحة، دوّر المهام الجانبيّة بعدل، واحسب العمل غير المرئي.',
    },
    {
      id: 'ask',
      ar: 'مين يقول «نعم» دايماً في فريقك… وإلى متى؟',
      en: 'Who always says yes on your team — and for how long?',
      say: 'مين يقول: نعم، دايماً في فريقك... وإلى متى؟',
    },
  ],

  // ─────────────────────────────────────────────────────────────── #04
  '04': [
    {
      id: 'hook',
      ar: 'نفس أداة الذكاء الاصطناعي… ممكن تطفي الاحتراق، وممكن تشعله.',
      en: 'The same AI tool can cool burnout — or set it on fire.',
      say: 'نفس أداة الذّكاء الاصطناعي... ممكن تطفي الاحتراق، وممكن تشعله.',
    },
    {
      id: 'blind',
      ar: 'لوحة المؤشرات تقيس عدد الرخص ونسب الاستخدام. بس ما تقيس: هل الأداة خففت العبء… ولا صارت عين تراقب الدقايق؟',
      en: 'The dashboard counts licences and usage. What it does not measure: did the tool lighten the load — or become an eye watching every minute?',
      say: 'لوحة المؤشّرات تقيس عدد الرّخص ونسب الاستخدام. بس ما تقيس: هل الأداة خفّفت العبء... ولّا صارت عين تراقب الدّقايق؟',
    },
    {
      id: 'proof',
      ar: 'مراجعة منهجية لـ 43 دراسة تجريبية محكّمة وصلت لنتيجة واضحة: التقنية محايدة. الرقابة الخوارزمية، وتسريع الوتيرة، وقلق الإحلال تضاعف الاحتراق. وبالمقابل: أتمتة التوثيق، والتدريب التطبيقي، ووضوح الدور البشري تخفض الإرهاق.',
      en: 'A systematic review of 43 peer-reviewed empirical studies is clear: the technology is neutral. Algorithmic monitoring, a faster pace and fear of replacement multiply burnout. Automated paperwork, hands-on training and a clear human role reduce exhaustion.',
      say: 'مراجعة منهجيّة لثلاثة وأربعين دراسة تجريبيّة محكّمة، وصلت لنتيجة واضحة: التّقنية محايدة. الرّقابة الخوارزميّة، وتسريع الوتيرة، وقلق الإحلال، تضاعف الاحتراق. وبالمقابل: أتمتة التّوثيق، والتّدريب التّطبيقي، ووضوح الدّور البشري، تخفض الإرهاق.',
    },
    {
      id: 'saudi',
      ar: 'ومع تسارع تبنّي الذكاء الاصطناعي في المنشآت السعودية، الأولوية: حوكمة الأعباء قبل شراء الرخص.',
      en: 'As Saudi organizations accelerate AI adoption, the priority is governing workloads — before buying licences.',
      say: 'ومع تسارع تبنّي الذّكاء الاصطناعي في المنشآت السّعوديّة، الأولويّة: حوكمة الأعباء... قبل شراء الرّخص.',
    },
    {
      id: 'moves',
      ar: 'ثلاث قرارات: خلّها أداة للتخفيف مو للمراقبة، درّب على العمل الحقيقي، وصارح بدري بمستقبل الأدوار.',
      en: 'Three decisions: relief, not surveillance; train on the real work; and talk about the future of roles early.',
      say: 'ثلاث قرارات: خلّها أداة للتّخفيف مو للمراقبة، درّب على العمل الحقيقي، وصارح بدري بمستقبل الأدوار.',
    },
    {
      id: 'ask',
      ar: 'هل اشتريت الذكاء الاصطناعي عشان يخفف العبء… وبعدين صرت تراقب فيه الدقايق؟',
      en: 'Did you buy AI to lighten the load — and then use it to watch the minutes?',
      say: 'هل اشتريت الذّكاء الاصطناعي عشان يخفّف العبء... وبعدين صرت تراقب فيه الدّقايق؟',
    },
  ],

  // ─────────────────────────────────────────────────────────────── #05
  '05': [
    {
      id: 'hook',
      ar: 'المشكلة مو كثرة المهام… المشكلة ضبابيتها.',
      en: "It's not the workload. It's the fog.",
      say: 'المشكلة مو كثرة المهام... المشكلة ضبابيّتها.',
    },
    {
      id: 'blind',
      ar: 'التقارير تقول: الفريق مضغوط، والحل نقلّل المهام. بس اللي ما يبان: كل واحد فاهم أولوياته بطريقة مختلفة.',
      en: 'The reports say the team is stretched, so cut the tasks. What does not show: everyone reads their priorities differently.',
      say: 'التّقارير تقول: الفريق مضغوط، والحل نقلّل المهام. بس اللي ما يبان: كل واحد فاهم أولويّاته بطريقة مختلفة.',
    },
    {
      id: 'proof',
      ar: 'تحليل بعدي جمع 60 سنة من الأبحاث، في 515 دراسة شملت 787,959 موظفاً: غموض الدور يفسّر 80.7% من هبوط أداء المهام، و69.7% من تراجع الانخراط. وتضارب الأوامر هو المحرك الأقوى للاحتراق والاستقالة.',
      en: 'A meta-analysis of 60 years of research — 515 studies, 787,959 employees: role ambiguity explains 80.7% of the drop in task performance and 69.7% of the decline in engagement. Conflicting orders are the strongest driver of burnout and resignation.',
      say: 'تحليل بعدي جمع ستّين سنة من الأبحاث، في خمسميّة وخمسطعش دراسة، شملت سبعميّة وسبعة وثمانين ألف وتسعميّة وتسعة وخمسين موظّف: غموض الدّور يفسّر ثمانين فاصلة سبعة بالميّة من هبوط أداء المهام، وتسعة وستّين فاصلة سبعة بالميّة من تراجع الانخراط. وتضارب الأوامر هو المحرّك الأقوى للاحتراق والاستقالة.',
    },
    {
      id: 'saudi',
      ar: 'وفي مشاريع التحول والهيكلة المتسارعة عندنا، وضوح الأولويات يحمي الإنتاجية أكثر من تقليل حجم المهام لحاله.',
      en: 'In our fast-moving transformation and restructuring projects, clear priorities protect productivity more than cutting the workload alone.',
      say: 'وفي مشاريع التّحوّل والهيكلة المتسارعة عندنا، وضوح الأولويّات يحمي الإنتاجيّة أكثر من تقليل حجم المهام لحاله.',
    },
    {
      id: 'moves',
      ar: 'ثلاث قرارات: 3 أولويات ومعيار إنجاز واضح، احسم التضارب من المنبع، وحدّث الأدوار أول ما يتغيّر شي.',
      en: 'Three decisions: three priorities and one definition of done, settle conflicts upstream, and update roles the day things change.',
      say: 'ثلاث قرارات: ثلاث أولويّات ومعيار إنجاز واضح، احسم التّضارب من المنبع، وحدّث الأدوار أوّل ما يتغيّر شي.',
    },
    {
      id: 'ask',
      ar: 'هل يقدر كل واحد في فريقك يسمّي أولوياته الثلاث هالأسبوع؟',
      en: 'Could everyone on your team name their top three priorities this week?',
      say: 'هل يقدر كل واحد في فريقك يسمّي أولويّاته الثّلاث هالأسبوع؟',
    },
  ],

  // ─────────────────────────────────────────────────────────────── #06
  '06': [
    {
      id: 'hook',
      ar: 'الإلزام الكامل ما رفع الأرباح… والهجين المنظم خفّض الاستقالات 33%.',
      en: "Full office mandates didn't lift profits. Structured hybrid cut resignations by 33%.",
      say: 'الإلزام الكامل ما رفع الأرباح... والهجين المنظّم خفّض الاستقالات ثلاثة وثلاثين بالميّة.',
    },
    {
      id: 'blind',
      ar: 'رجّعت الكل للمكتب، والمكاتب امتلت. بس هل امتلاء المقاعد يعني إنتاجية؟',
      en: 'You brought everyone back and the desks filled up. But do full seats mean productivity?',
      say: 'رجّعت الكل للمكتب، والمكاتب امتلت. بس هل امتلاء المقاعد يعني إنتاجيّة؟',
    },
    {
      id: 'proof',
      ar: 'تجربة عشوائية محكّمة منشورة في Nature: الهجين المنظم خفّض الاستقالات 33% بدون أي ضرر للأداء. وبيانات شركات S&P 500 تقول: الإلزام الكامل ما حسّن الأرباح، وطوّل مدة سدّ الشواغر 23%. مع تنبيه: العمل عن بُعد بالكامل بدون هيكلة يضعف توجيه الموظفين الجدد.',
      en: 'A randomized controlled trial in Nature: structured hybrid cut resignations by 33% with no harm to performance. S&P 500 data: full mandates did not improve profits and stretched time-to-fill by 23%. One caution: fully remote work without structure weakens onboarding.',
      say: 'تجربة عشوائيّة محكّمة منشورة في مجلّة نيتشر: الهجين المنظّم خفّض الاستقالات ثلاثة وثلاثين بالميّة، بدون أي ضرر للأداء. وبيانات شركات إس آند بي خمسميّة تقول: الإلزام الكامل ما حسّن الأرباح، وطوّل مدّة سدّ الشّواغر ثلاثة وعشرين بالميّة. مع تنبيه: العمل عن بُعد بالكامل بدون هيكلة، يضعف توجيه الموظّفين الجدد.',
    },
    {
      id: 'saudi',
      ar: 'والخبر الحلو: تعديلات نظام العمل السعودي في 2025 ومنصة «قوى» تدعم أنماط العمل المرن وعن بُعد رسمياً.',
      en: "The good news: the 2025 amendments to Saudi labour law and the Qiwa platform formally support flexible and remote work.",
      say: 'والخبر الحلو: تعديلات نظام العمل السّعودي في ألفين وخمسة وعشرين، ومنصّة قِوى، تدعم أنماط العمل المرن وعن بُعد رسميّاً.',
    },
    {
      id: 'moves',
      ar: 'ثلاث قرارات: قِس المخرجات مو المقاعد، خلّ أيام المكتب مقصودة، واستثمر الإطار النظامي.',
      en: 'Three decisions: measure output, not occupancy; make office days count; and use the regulatory framework.',
      say: 'ثلاث قرارات: قِس المخرجات مو المقاعد، خلّ أيّام المكتب مقصودة، واستثمر الإطار النّظامي.',
    },
    {
      id: 'ask',
      ar: 'هل تقيس الالتزام بساعات الجلوس… ولا بالمخرجات؟',
      en: 'Are you measuring commitment in seat-hours — or in outcomes?',
      say: 'هل تقيس الالتزام بساعات الجلوس... ولّا بالمخرجات؟',
    },
  ],

  // ─────────────────────────────────────────────────────────────── #07
  '07': [
    {
      id: 'hook',
      ar: '22% بس من المدراء منخرطين… وإرهاقهم يوصل للموظفين الجدد أول.',
      en: "Only 22% of managers are engaged — and a burned-out manager's exhaustion reaches new hires first.",
      say: 'اثنين وعشرين بالميّة بس من المدراء منخرطين... وإرهاقهم يوصل للموظّفين الجدد أوّل.',
    },
    {
      id: 'blind',
      ar: 'نقيس رضا الفرق ونتائجها. بس ننسى إن المدير الأوسط نفسه هو اللي يوصّل الضغط… أو يمتصّه.',
      en: 'We measure team satisfaction and results — and forget that the middle manager is the one who passes the pressure on, or absorbs it.',
      say: 'نقيس رضا الفرق ونتايجها. بس ننسى إنّ المدير الأوسط نفسه، هو اللي يوصّل الضّغط... أو يمتصّه.',
    },
    {
      id: 'proof',
      ar: 'تقرير غالوب 2026: المدراء يفسّرون حوالي 70% من تباين انخراط الفرق، لكن انخراطهم نزل عالمياً إلى 22%، بعد ما كان 31% في 2022. و59% من الموظفين يشوفون إن الإدارة تبالغ في تقييم صحتهم النفسية.',
      en: "Gallup 2026: managers account for about 70% of the variance in team engagement, yet their own engagement fell globally to 22%, from 31% in 2022. And 59% of employees say leaders overestimate their mental health.",
      say: 'تقرير غالوب ألفين وستّة وعشرين: المدراء يفسّرون حوالي سبعين بالميّة من تباين انخراط الفرق، لكن انخراطهم نزل عالميّاً إلى اثنين وعشرين بالميّة، بعد ما كان واحد وثلاثين بالميّة في ألفين واثنين وعشرين. وتسعة وخمسين بالميّة من الموظّفين يشوفون إنّ الإدارة تبالغ في تقييم صحّتهم النّفسيّة.',
    },
    {
      id: 'saudi',
      ar: 'وفي منشآتنا السعودية، تمكين الصف القيادي الأوسط يحمي استقرار الفرق… والملتحقين الجدد.',
      en: 'In Saudi organizations, empowering the middle layer of leadership protects team stability — and new joiners.',
      say: 'وفي منشآتنا السّعوديّة، تمكين الصّف القيادي الأوسط يحمي استقرار الفرق... والملتحقين الجدد.',
    },
    {
      id: 'moves',
      ar: 'ثلاث قرارات: خفّف قبل لا تكلّف، قِس فجوة الإدراك، واحمِ الملتحقين الجدد.',
      en: 'Three decisions: lighten before you load, measure the perception gap, and shield your new joiners.',
      say: 'ثلاث قرارات: خفّف قبل لا تكلّف، قِس فجوة الإدراك، واحمِ الملتحقين الجدد.',
    },
    {
      id: 'ask',
      ar: 'هل تعرف كيف يشوف فريقك صحته النفسية… ولا تعرف بس كيف تشوفها أنت؟',
      en: 'Do you know how your team rates its own wellbeing — or only how you rate it?',
      say: 'هل تعرف كيف يشوف فريقك صحّته النّفسيّة... ولّا تعرف بس كيف تشوفها أنت؟',
    },
  ],
};
