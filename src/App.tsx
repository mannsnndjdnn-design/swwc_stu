import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Sparkles,
  Smartphone,
  Edit3,
  Download,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  LayoutGrid,
  Layers,
  Copy,
  Trash2,
  RotateCcw,
  Undo2,
  Redo2,
  Check,
  FileText,
  Image as ImageIcon,
  Archive,
  Upload,
  X,
  Menu,
  AlertCircle,
  Loader2,
  Share2,
  Briefcase,
  BookOpen,
  BarChart3,
  CheckSquare,
  MessageSquare,
  Moon,
  Sun,
  Users
} from 'lucide-react';

// ============================================================================
// 1. UNIFIED DATA SCHEMA (TypeScript Interfaces)
// ============================================================================

export type Slide4Template =
  | 'comparison-matrix'
  | 'iceberg'
  | 'triad-breakdown'
  | 'step-pathway'
  | 'qualitative-themes';

export type Slide5ChartType =
  | 'horizontal-bars'
  | 'stacked-bar'
  | 'vertical-timeline';

export type StudyMethodology = 'prisma' | 'qualitative' | 'survey';

export type ClosingSpotlightMode = 'standard' | 'community-voice' | 'guest-expert';

export type ChartColor = 'navy' | 'emerald' | 'amber' | 'crimson';

export type ExportQuality = 1.5 | 2;

export interface ChartDataPoint {
  label: string;
  value: number;
  unit?: string;
  highlight?: boolean;
  color?: ChartColor;
}

export interface ImpactLog {
  id: string;
  issueNumber: string;
  topic: string;
  impressions: number;
  saves: number;
  completionRate: number;
  deepComments: number;
  vipCount: number;
  vipSector: string;
  pollVotes: number;
  pollWinner: string;
}

export interface IssueData {
  id: string;
  issueNumber: string;
  title: string;
  subtitle: string;
  seriesTag: string;
  studyType?: StudyMethodology;
  createdAt: string;
  isModified?: boolean;
  originalSnapshot?: string;
  slideScales?: Record<number, number>;

  slide1: {
    badge: string;
    headline: string;
    subtitle: string;
    evidenceBadge: string;
    visibleInReportsLabel: string;
    visibleInReports: string;
    blindSpotRealityLabel: string;
    blindSpotReality: string;
    swipeCue: string;
  };
  slide2: {
    eyebrow: string;
    headline: string;
    commonAssumptionLabel: string;
    commonAssumption: string;
    blindSpotLabel: string;
    blindSpot: string;
    callout: string;
  };
  slide3: {
    eyebrow: string;
    headline: string;
    methodBadge: string;
    kpiValue: string;
    kpiLabel: string;
    keyFindings: string[];
    body: string;
    contextNote: string;
  };
  slide4: {
    eyebrow: string;
    headline: string;
    template: Slide4Template;
    leftTitle: string;
    leftItems: string[];
    rightTitle: string;
    rightItems: string[];
    cards: {
      title: string;
      description: string;
    }[];
  };
  slide5: {
    eyebrow: string;
    headline: string;
    chartType: Slide5ChartType;
    chartTitle: string;
    data: ChartDataPoint[];
    insight: string;
    source: string;
  };
  slide6: {
    eyebrow: string;
    headline: string;
    recommendations: {
      title: string;
      action: string;
    }[];
    roiLabel: string;
    roiStatement: string;
  };
  slide7: {
    eyebrow: string;
    quote: string;
    discussionQuestion: string;
    ctaLabel: string;
    referenceLabel: string;
    referenceText: string;
    attribution: string;
    closingMode?: ClosingSpotlightMode;
    communityVoiceHeadline?: string;
    communityVoiceInsight?: string;
    guestExpertName?: string;
    guestExpertRole?: string;
    guestExpertQuote?: string;
  };
  whatsappSummary: {
    headline: string;
    keyStat: string;
    keyStatLabel: string;
    blindSpotSummary: string;
    threeTakeaways: string[];
    saudiContextLabel: string;
    saudiContext: string;
    reference: string;
    footerNote: string;
  };
  publishingKit: {
    linkedinOfficial: string;
    firstComment: string;
    leadershipPost: string;
    seoFileName: string;
    xThread: string[];
    linkedinPoll: {
      question: string;
      options: string[];
    };
    managerPitch: {
      opening30s: string;
      pilotProposal: string;
      kpis: string;
    };
  };
}

// ============================================================================
// 2. PRESET ISSUES LIBRARY (#01, #02, #03) & HYDRATION HELPER
// ============================================================================

const withSnapshot = (base: Omit<IssueData, 'originalSnapshot' | 'isModified'>): IssueData => ({
  ...base,
  isModified: false,
  originalSnapshot: JSON.stringify(base)
});

const createIssue01AI = (): IssueData =>
  withSnapshot({
    id: 'issue-01-ai-burnout-blindspot',
    issueNumber: '#01',
    title: 'الذكاء الاصطناعي والاحتراق الوظيفي',
    subtitle: 'التقنية محايدة؛ وطريقة إدارتها تحدّد ما إذا كانت درعاً واقياً أم عبئاً صامتاً.',
    seriesTag: 'سلسلة النقطة العمياء',
    studyType: 'prisma',
    createdAt: '2026-12-01T09:00:00.000Z',
    slide1: {
      badge: 'سلسلة النقطة العمياء • مراجعة منهجية PRISMA',
      headline: 'الذكاء الاصطناعي في العمل: تمكين أم احتراق صامت؟',
      subtitle: 'في الاجتماعات تبدو الأدوات الذكية وصفةً سريعة للإنجاز، لكن الأثر الحقيقي يتشكّل في النقطة العمياء.',
      evidenceBadge: 'دليل علمي محكّم • مراجعة منهجية لـ 43 دراسة تجريبية (Frontiers 2026)',
      visibleInReportsLabel: 'ما يظهر في تقارير المدير',
      visibleInReports: 'ارتفاع نسب تفعيل رخص الذكاء الاصطناعي وتسارع إنجاز المسودات والتقارير.',
      blindSpotRealityLabel: 'ما يحدث في النقطة العمياء',
      blindSpotReality: 'تضخم التوقعات اليومية وقلق الإحلال الوظيفي وتداخل ساعات العمل مع الراحة.',
      swipeCue: 'اسحب لقراءة التشخيص التنفيذي'
    },
    slide2: {
      eyebrow: '01 • النقطة العمياء',
      headline: 'التقنية محايدة؛ وطريقة إدارتها تصنع الفارق',
      commonAssumptionLabel: 'الافتراض السائد',
      commonAssumption: 'شراء أدوات الذكاء الاصطناعي وتوزيعها على الفرق يخفض العبء اليومي ويمنع الإرهاق تلقائياً.',
      blindSpotLabel: 'النقطة العمياء الحقيقية',
      blindSpot: 'الأداة نفسها تخفض الاحتراق حين تُصمّم لتقليص الروتين، وتضاعفه حين تتحول إلى رقابة خوارزمية وتسريع بلا حدود.',
      callout: 'الذكاء الاصطناعي لا يُصلح بيئة العمل وحده، بل يعكس طريقة إدارتها.'
    },
    slide3: {
      eyebrow: '02 • حجم الدليل والواقع السعودي',
      headline: '43 دراسة محكّمة تكشف 3 مسارات للاستنزاف',
      methodBadge: 'ضبط منهجي • مراجعة منهجية PRISMA 2020 — تمييز بين الدليل التجريبي والرصدي',
      kpiValue: '43',
      kpiLabel: 'دراسة تجريبية محكّمة رصدت أثر توظيف الذكاء الاصطناعي على الإجهاد والاحتراق الوظيفي',
      keyFindings: [
        'تسارع وتيرة العمل وتضخم التوقعات اليومية عند غياب حوكمة الأعباء.',
        'قلق الإحلال الوظيفي وغموض الدور البشري المستقبلي داخل الفريق.',
        'تداخل ساعات العمل مع الحياة الشخصية بفعل التوفر الرقمي المستمر.'
      ],
      body: 'في سوق العمل السعودي المتسارع رقمياً: الرهان القيادي ليس في شراء أحدث الرخص، بل في نضج الثقافة الإدارية التي تحمي طاقة الكفاءات.',
      contextNote: 'رصد تنفيذي • التحول الرقمي في المنظمات السعودية'
    },
    slide4: {
      eyebrow: '03 • التشخيص البصري والضبط العلمي',
      headline: 'الأداة نفسها قد تكون درعاً واقياً أو عبئاً صامتاً',
      template: 'comparison-matrix',
      leftTitle: 'تحكّم خوارزمي رقابي (ارتباط رصدي)',
      leftItems: [
        'يراقب الدقائق ومؤشرات النشاط بصرامة دون مرونة تشغيلية',
        'يرفع سقف المخرجات المطلوبة بمجرد توفير الوقت بالأتمتة',
        'يُنتج إجهاداً نفسياً متصاعداً وتآكلاً صامتاً في الأمان الوظيفي'
      ],
      rightTitle: 'ذكاء اصطناعي مساعِد (دليل تجريبي)',
      rightItems: [
        'يختصر التوثيق المتكرر والمهام الروتينية منخفضة القيمة',
        'يُدعم بتدريب تطبيقي ووضوح كامل للدور البشري المكمّل',
        'يخفض الإرهاق الذهني ويفتح مساحة أوسع للتركيز النوعي'
      ],
      cards: [
        { title: 'تسارع الوتيرة', description: 'تضخم التوقعات اليومية يلتهم الوقت الذي وفّرته الأداة.' },
        { title: 'قلق الإحلال', description: 'غياب المصارحة حول مستقبل الأدوار يرفع التوتر الصامت.' },
        { title: 'تداخل الساعات', description: 'التوفر الرقمي المستمر يُضعف فرص التعافي الذهني.' },
        { title: 'وضوح الحوكمة', description: 'سياسة استخدام واضحة تحول التقنية إلى ميزة مستدامة.' }
      ]
    },
    slide5: {
      eyebrow: '04 • لغة الأرقام',
      headline: 'التصميم التمكيني يخفض الإرهاق بينما تضاعفه الرقابة',
      chartType: 'horizontal-bars',
      chartTitle: 'نسبة الدراسات التي رصدت أثراً إيجابياً أو ضاغطاً حسب نمط الإدارة (%)',
      data: [
        { label: 'أتمتة التوثيق والمهام الروتينية (تمكين)', value: 78, unit: '%', highlight: true, color: 'emerald' },
        { label: 'التدريب التطبيقي ووضوح الدور البشري', value: 71, unit: '%', color: 'navy' },
        { label: 'غياب الحوكمة وتداخل ساعات العمل', value: 64, unit: '%', color: 'amber' },
        { label: 'الرقابة الخوارزمية الصارمة على الدقائق', value: 82, unit: '%', color: 'crimson' }
      ],
      insight: 'التمييز العلمي واضح: النتيجة لا تتحدد بنوع الأداة بل بهدف توظيفها الإداري.',
      source: 'المصدر: Fang, Han, & Ma (Oct 2026) • Frontiers in Psychology (43 دراسة)'
    },
    slide6: {
      eyebrow: '05 • التوصيات التنفيذية',
      headline: '3 قرارات تحوّل التقنية إلى تمكين حقيقي',
      recommendations: [
        {
          title: 'صمّم الأداة للتخفيف لا للمراقبة',
          action: 'وجّه الذكاء الاصطناعي لإزالة الروتين والتوثيق اليومي لا لمحاسبة الدقائق.'
        },
        {
          title: 'ارفع الكفاءة بالتدريب التطبيقي',
          action: 'مكّن الفريق بورش عملية على مهامهم الفعلية لخفض رهبة الأداة وبناء الثقة.'
        },
        {
          title: 'صارح فريقك بمستقبل أدوارهم',
          action: 'الشفافية المبكرة حول تطوير المهارات تقطع الطريق على قلق الإحلال الصامت.'
        }
      ],
      roiLabel: 'الأثر المتوقع للمنظمة (ROI)',
      roiStatement: 'تبنٍّ أسرع للتقنية + حماية الكفاءات من الاستنزاف + استدامة جودة المخرجات دون تكاليف دوران وظيفي.'
    },
    slide7: {
      eyebrow: 'خلاصة العدد #01',
      quote: 'الذكاء الاصطناعي لا يصلح بيئة العمل وحده، بل يعكس طريقة إدارتها.',
      discussionQuestion: 'ما المهمة الروتينية التي تتمنى أن يتولاها الذكاء الاصطناعي اليوم ليخفّف عنك ضغط العمل؟',
      ctaLabel: 'سؤال المجتمع لهذا الأسبوع',
      referenceLabel: 'المصدر والتوثيق العلمي (Ref)',
      referenceText: 'Fang, Han, & Ma (Oct 2026). Artificial Intelligence and Workplace Burnout: A PRISMA Systematic Review of 43 Empirical Studies. Frontiers in Psychology, 17:1922281.',
      attribution: 'المجتمع المستمر • المؤتمر السعودي للرفاه في بيئة العمل SWWC',
      closingMode: 'standard',
      communityVoiceHeadline: '44% من المشاركين أشاروا إلى «تسارع الوتيرة والتوقعات» كأبرز تحدٍّ.',
      communityVoiceInsight: 'أبرز توصية من القادة: ربط إدخال أي أداة ذكية بحذف مهمة روتينية مقابلة.',
      guestExpertName: 'د. مشعل الغامدي',
      guestExpertRole: 'أكاديمي وباحث في السلوك التنظيمي',
      guestExpertQuote: 'نجاح التحول الرقمي يبدأ حين يشعر الموظف أن الأداة صُممت لحماية طاقته الذهنية لا لمراقبتها.'
    },
    whatsappSummary: {
      headline: 'الذكاء الاصطناعي والاحتراق: درع واقٍ أم عبء صامت؟',
      keyStat: '43',
      keyStatLabel: 'دراسة تجريبية محكّمة تؤكد أن طريقة الإدارة تحسم الأثر',
      blindSpotSummary: 'الأداة نفسها تخفف الإرهاق حين تزيل الروتين، وتضاعفه حين تتحول إلى رقابة خوارزمية وتسريع بلا حدود.',
      threeTakeaways: [
        'وجّه الأدوات الذكية لتخفيف التوثيق والروتين لا لمحاسبة الدقائق.',
        'قدّم تدريباً تطبيقياً عملياً يزيل رهبة الأداة ويرفع الثقة.',
        'صارح فريقك بمستقبل أدوارهم لقطع الطريق على قلق الإحلال.'
      ],
      saudiContextLabel: 'السياق السعودي',
      saudiContext: 'في سوق العمل السعودي المتسارع رقمياً: الرهان الحقيقي في نضج الثقافة الإدارية لا في عدد الرخص المشتراة.',
      reference: 'المرجع: Fang, Han, & Ma (Oct 2026) • Frontiers in Psychology',
      footerNote: 'ملخص تنفيذي • سلسلة النقطة العمياء #01'
    },
    publishingKit: {
      linkedinOfficial: `في الاجتماعات، تبدو أدوات الذكاء الاصطناعي وسيلةً تختصر الوقت وتسرّع الإنجاز... لكن ماذا يحدث في «النقطة العمياء»؟

نطلق العدد #01 من سلسلة «النقطة العمياء» من المجتمع المستمر للمؤتمر السعودي للرفاه في بيئة العمل (SWWC)؛ بقراءة تطبيقية في مراجعة علمية محكّمة شملت 43 دراسة تجريبية.

تؤكد النتائج أن التقنية محايدة تماماً؛ وطريقة إدارتها تحدّد ما إذا كانت ستصبح درعاً يختصر الروتين ويحمي الفريق، أو عبئاً خفياً يضاعف الاحتراق الصامت.

تصفّح الشرائح الـ 7 لمعرفة المسارات الخفية للاستنزاف والقرارات الإدارية الثلاثة لحماية كفاءات منظمتك.
*(رابط الدراسة المحكّمة الكامل في التعليق الأول)*

سؤالنا لكم: ما المهمة الروتينية التي تتمنى أن يتولاها الذكاء الاصطناعي اليوم ليخفّف عنك ضغط العمل؟

#النقطة_العمياء #مجتمع_SWWC #الرفاه_الوظيفي`,
      firstComment: `للمهتمين بالاطلاع على المراجعة المنهجية الكاملة (43 دراسة تجريبية — PRISMA 2020):
Fang, Han, & Ma (Oct 2026) — Frontiers in Psychology
https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1922281/full`,
      leadershipPost: `كقادة موارد بشرية وتنفيذيين، نفترض غالباً أن شراء أدوات الذكاء الاصطناعي يعني تلقائياً تخفيف العبء عن فرقنا.

لكن المراجعة المحكّمة لـ 43 دراسة التي لخّصها مجتمع SWWC في العدد #01 من «النقطة العمياء» تكشف مفارقة جوهرية: الأداة نفسها قد تخفف الإرهاق أو تضاعفه تبعاً لطريقة إدارتها.

أنصح بحفظ الشريحة السادسة ومناقشتها مع فريقكم هذا الأسبوع 👇
#مجتمع_SWWC #الرفاه_الوظيفي`,
      seoFileName: 'SWWC-BlindSpot-01-AI-and-Workplace-Burnout-PRISMA-Review.pdf',
      xThread: [
        '1/5 في الاجتماعات تبدو أدوات الذكاء الاصطناعي وصفةً سريعة للإنجاز.. لكن ماذا يحدث في «النقطة العمياء» لرفاه الموظفين؟ قراءة في مراجعة محكّمة لـ 43 دراسة ضمن العدد #01 من مجتمع SWWC 🧵👇',
        '2/5 الخلاصة الحاسمة: التقنية محايدة تماماً؛ وطريقة إدارتها هي التي تحدّد ما إذا كانت ستكون درعاً يحمي الفريق من الروتين أو عبئاً صامتاً يرفع الاحتراق.',
        '3/5 رصدت الـ 43 دراسة 3 مسارات خفية للاستنزاف:\n• تسارع الوتيرة وتضخم التوقعات\n• قلق الإحلال وغموض الدور المستقبلي\n• تداخل ساعات العمل مع الحياة الشخصية',
        '4/5 3 قرارات تحمي كفاءات منظمتك:\n1) صمّم الأداة لتخفيف التوثيق لا لمحاسبة الدقائق\n2) ارفع الكفاءة بالتدريب التطبيقي\n3) صارح فريقك بمستقبل أدوارهم بشفافية',
        '5/5 برأيك: ما المهمة الروتينية التي تتمنى أن يتولاها الذكاء الاصطناعي اليوم ليخفف ضغط عملك؟\n#النقطة_العمياء #مجتمع_SWWC'
      ],
      linkedinPoll: {
        question: 'عند إدخال أدوات الذكاء الاصطناعي في العمل، ما التحدي الأبرز الذي يواجه الموظفين حالياً؟',
        options: ['قلق الإحلال الوظيفي', 'نقص التدريب التطبيقي', 'تسارع الوتيرة والتوقعات', 'لم نرصد أثراً سلبياً بعد']
      },
      managerPitch: {
        opening30s:
          'ندخل أدوات الذكاء الاصطناعي لرفع الإنتاجية، لكن الأبحاث المحكّمة (43 دراسة) تحذّر من أن غياب حوكمة العبء يرفع الاحتراق الصامت. أقترح ميثاق استخدام تمكيني لفريقنا لمدة 90 يوماً.',
        pilotProposal:
          'الأيام 1–30: حصر 3 مهام توثيق روتينية لأتمتتها بالكامل.\nالأيام 31–60: جلسات تدريب تطبيقي أسبوعية ومنع ربط الأداة بمراقبة الدقائق.\nالأيام 61–90: قياس الوقت المستعاد ومؤشر الإرهاق وتعميم النموذج.',
        kpis:
          '1. نسبة تبنّي الأداة في المهام الروتينية.\n2. انخفاض ساعات التوثيق الأسبوعية بنسبة 20–30%.\n3. استقرار أو تحسّن مؤشر الإرهاق والأمان الوظيفي.'
      }
    }
  });

const createSampleIssue = (): IssueData =>
  withSnapshot({
    id: 'issue-02-individual-wellbeing-illusion',
    issueNumber: '#02',
    title: 'وهم الرفاه الفردي',
    subtitle: 'لماذا تفشل مبادرات الرفاهية في بيئة عمل مُرهِقة تنظيمياً؟',
    seriesTag: 'سلسلة النقطة العمياء',
    studyType: 'survey',
    createdAt: '2026-12-03T09:00:00.000Z',
    slide1: {
      badge: 'سلسلة النقطة العمياء • إصدار تنفيذي',
      headline: 'وهم الرفاه الفردي في بيئة العمل',
      subtitle: 'حين تتحول تطبيقات التأمل وخصومات النوادي إلى مسكّن مؤقت لخلل تشغيلي عميق.',
      evidenceBadge: 'دليل علمي محكّم • مراجعة منهجية لأكثر من 46,000 موظف (Oxford 2024)',
      visibleInReportsLabel: 'ما يظهر في تقارير المدير',
      visibleInReports: 'نسب تسجيل عالية في ورش إدارة الضغوط، وتفعيل 70% من خصومات الأندية الصحية.',
      blindSpotRealityLabel: 'ما يحدث في النقطة العمياء',
      blindSpotReality: 'احتراق صامت متصاعد، وتآكل جودة القرارات بسبب تضخم الاجتماعات وتداخل ساعات العمل.',
      swipeCue: 'اسحب لقراءة التشخيص التنفيذي'
    },
    slide2: {
      eyebrow: '01 • النقطة العمياء',
      headline: 'نُصلح الفرد بينما النظام هو المُرهَق',
      commonAssumptionLabel: 'الافتراض السائد',
      commonAssumption: 'توفير ورش إدارة الضغوط واشتراكات الرياضة كافٍ لرفع رضا الموظفين وتقليل الاحتراق.',
      blindSpotLabel: 'النقطة العمياء الحقيقية',
      blindSpot: 'الاحتراق الوظيفي ليس ضعفاً في مرونة الموظف، بل نتيجة مباشرة لتضارب الأولويات وغياب الحدود التشغيلية.',
      callout: 'لا يمكنك حل مشكلة تصميم عمل عبر تطبيق استرخاء.'
    },
    slide3: {
      eyebrow: '02 • الواقع السعودي',
      headline: 'تسارع التحول يرفع سقف الضغط الخفي',
      methodBadge: 'ضبط منهجي • دراسة طولية ومقارنة قطاعية لبيئات التحول (N = 46,336)',
      kpiValue: '64%',
      kpiLabel: 'من الكفاءات الشابة في بيئات التحول السريع تشير إلى تداخل ساعات العمل كأبرز مصدر للإرهاق',
      keyFindings: [
        'عدم وجود أثر إحصائي دالّ لبرامج الرفاه الفردية المنعزلة على خفض الاحتراق.',
        'تداخل ساعات العمل المسائية يرفع نية الاستقالة الصامتة خلال 12 شهراً.',
        'إعادة تصميم عبء العمل وتوضيح الأولويات تحقق الأثر المستدام الأعلى.'
      ],
      body: 'في خضم مشاريع رؤية 2030 المتسارعة، تتنافس المنظمات السعودية على تقديم مزايا رفاهية لافتة، لكن غياب وضوح الصلاحيات وتضخم الاجتماعات يُفرغ هذه المزايا من أثرها الفعلي.',
      contextNote: 'رصد تنفيذي • سوق العمل السعودي والقطاع شبه الحكومي'
    },
    slide4: {
      eyebrow: '03 • التشخيص البصري',
      headline: 'الفجوة بين الرفاه السطحي والرفاه المؤسسي',
      template: 'comparison-matrix',
      leftTitle: 'النهج الشائع (السطحي)',
      leftItems: [
        'توزيع المسؤولية على الموظف ليدير توتره بنفسه',
        'مبادرات موسمية منفصلة عن واقع العمل اليومي',
        'قياس النجاح بعدد المسجلين في ورش الرفاهية'
      ],
      rightTitle: 'النهج المؤسسي (الفعّال)',
      rightItems: [
        'إعادة تصميم عبء العمل وتقليص الاجتماعات غير الضرورية',
        'حماية ساعات التركيز ومنع التواصل خارج أوقات الدوام',
        'قياس الأثر عبر معدل الاستبقاء وجودة القرارات'
      ],
      cards: [
        {
          title: 'تضخم الاجتماعات',
          description: 'تستهلك أكثر من نصف اليوم وتدفع العمل الفعلي لساعات المساء.'
        },
        {
          title: 'ضبابية الأولويات',
          description: 'عندما يصبح كل طلب عاجلاً، يفقد الفريق القدرة على الإنجاز العميق.'
        },
        {
          title: 'قدوة القيادة',
          description: 'رسالة بريد واحدة منتصف الليل تلغي أثر عشر سياسات للرفاه.'
        },
        {
          title: 'غياب القياس الحقيقي',
          description: 'قياس عدد الحضور في الورش بدل قياس الاستبقاء ومستوى الإرهاق.'
        }
      ]
    },
    slide5: {
      eyebrow: '04 • لغة الأرقام',
      headline: 'أين يذهب استثمار الرفاهية مقارنة بالأثر؟',
      chartType: 'horizontal-bars',
      chartTitle: 'تأثير العوامل التنظيمية على خفض الاحتراق الوظيفي (%)',
      data: [
        { label: 'إعادة تصميم عبء العمل والأولويات', value: 78, unit: '%', highlight: true, color: 'emerald' },
        { label: 'تمكين المدير المباشر وتدريبه', value: 65, unit: '%', color: 'navy' },
        { label: 'حماية ساعات التركيز والمرونة', value: 59, unit: '%', color: 'navy' },
        { label: 'تطبيقات التأمل والخصومات الفردية', value: 18, unit: '%', color: 'crimson' }
      ],
      insight: 'التدخلات الهيكلية في تصميم العمل تحقق أثراً يفوق أربعة أضعاف البرامج الفردية المنعزلة.',
      source: 'المصدر: تحليل مقارن لدراسات الرفاه المؤسسي وأداء الفرق التنفيذية 2025–2026'
    },
    slide6: {
      eyebrow: '05 • التوصيات التنفيذية',
      headline: 'ثلاثة تحولات عملية للقيادة والموارد البشرية',
      recommendations: [
        {
          title: 'تدقيق الاجتماعات ربع السنوي',
          action: 'إلغاء 25% من الاجتماعات الدورية واستبدالها بتحديثات مكتوبة مختصرة.'
        },
        {
          title: 'ميثاق التواصل الهادئ',
          action: 'اعتماد سياسة واضحة تحظر إرسال المهام غير الطارئة بعد انتهاء الدوام.'
        },
        {
          title: 'ربط الرفاه بمؤشرات المديرين',
          action: 'تضمين استدامة الفريق ومعدل الإرهاق ضمن تقييم الأداء القيادي السنوي.'
        }
      ],
      roiLabel: 'الأثر المتوقع للمنظمة (ROI)',
      roiStatement: 'استعادة 4 إلى 6 ساعات تركيز أسبوعياً لكل موظف، وخفض الدوران الوظيفي غير المرغوب بنسبة 18–25% خلال 90 يوماً دون ميزانية إضافية.'
    },
    slide7: {
      eyebrow: 'خلاصة العدد #02',
      quote: 'الرفاهية ليست ميزة إضافية تُمنح بعد الإرهاق، بل هي طريقة ذكية لتصميم العمل قبل حدوثه.',
      discussionQuestion: 'في منظمتك اليوم: ما الإجراء التشغيلي الواحد الذي لو أُلغي سيتنفس الفريق فوراً؟',
      ctaLabel: 'شاركنا رأيك في التعليقات',
      referenceLabel: 'المصدر والتوثيق العلمي (Ref)',
      referenceText: 'Fleming, W. J. (2024). Employee well-being outcomes from individual-level mental health interventions: Cross-sectional evidence from the UK. Industrial Relations Journal (University of Oxford).',
      attribution: 'مؤتمر الرفاهية في بيئة العمل • SWWC',
      closingMode: 'standard',
      communityVoiceHeadline: '52% من المشاركين أكدوا أن تقليص الاجتماعات يسبق أي مبادرة رفاهية.',
      communityVoiceInsight: 'خلاصة آراء القيادات: الموظف يصدّق ما يختبره في يوم عمله أكثر مما يقرؤه في اللوحات.',
      guestExpertName: 'فريق أبحاث SWWC',
      guestExpertRole: 'المجتمع المستمر للرفاه في بيئة العمل',
      guestExpertQuote: 'حين نربط مؤشرات الرفاه بتصميم العمل الفعلي، يتحول الرفاه إلى رافعة أداء استراتيجية.'
    },
    whatsappSummary: {
      headline: 'وهم الرفاه الفردي: لماذا لا تكفي المسكّنات؟',
      keyStat: '4×',
      keyStatLabel: 'أثر أعلى لإعادة تصميم العمل مقارنة ببرامج الرفاهية الفردية',
      blindSpotSummary: 'الاحتراق الوظيفي خلل في تصميم النظام وتضارب الأولويات، وليس نقصاً في مرونة الموظف الفردية.',
      threeTakeaways: [
        'قلّص الاجتماعات الدورية بنسبة 25% لحماية وقت الإنجاز العميق.',
        'ضع ميثاقاً واضحاً لحدود التواصل خارج ساعات العمل الرسمية.',
        'اجعل استدامة الفريق مؤشراً أساسياً في تقييم القيادات المباشرة.'
      ],
      saudiContextLabel: 'السياق السعودي',
      saudiContext: 'في بيئات مشاريع رؤية 2030 عالية الوتيرة، حماية ساعات التركيز ووضوح الصلاحيات هما خط الدفاع الحقيقي لاستبقاء الكفاءات الوطنية.',
      reference: 'المرجع: Fleming (2024), University of Oxford • Industrial Relations Journal',
      footerNote: 'ملخص تنفيذي • سلسلة النقطة العمياء #02'
    },
    publishingKit: {
      linkedinOfficial: `هل تحلّ اشتراكات النوادي وتطبيقات التأمل أزمة الاحتراق الوظيفي؟
البيانات تقول لا: أنت لا تستطيع حل خلل في تصميم العمل عبر تطبيق استرخاء.

في العدد #02 من سلسلة «النقطة العمياء»، نضع أيدينا على فجوة صامتة في كثير من المنظمات:
نحن نطلب من الموظف أن يكون أكثر مرونة نفسية، بينما نُبقي على بيئة عمل مُثقلة بالاجتماعات وتضارب الأولويات.

الأرقام واضحة:
إعادة تصميم عبء العمل وتوضيح الأولويات تحقق أثراً يفوق 4 أضعاف برامج الرفاهية الفردية المنعزلة.

الرفاه الحقيقي يبدأ من:
1. تدقيق الاجتماعات وإلغاء غير الضروري منها.
2. احترام حدود التواصل خارج أوقات العمل.
3. تمكين المدير المباشر ليكون خط الدفاع الأول عن استدامة فريقه.
*(المرجع العلمي الكامل في التعليق الأول)*

في بيئة عملك اليوم: ما الإجراء التشغيلي الواحد الذي لو أُلغي سيتنفس الفريق فوراً؟

#النقطة_العمياء #مجتمع_SWWC #الرفاه_الوظيفي`,
      firstComment: `المرجع العلمي الكامل للعدد #02 (دراسة جامعة أكسفورد على 46,336 موظفاً):
Fleming, W. J. (2024). Industrial Relations Journal.
https://onlinelibrary.wiley.com/doi/10.1111/irj.12418`,
      leadershipPost: `ملاحظة سريعة لكل قائد تنفيذي يستثمر في «الرفاهية»:

رسالة بريد واحدة تُرسلها لفريقك الساعة 10 مساءً بعنوان «عاجل للغد» كفيلة بإلغاء أثر ميزانية كاملة لورش إدارة الضغوط.

الفرق عالية الأداء لا تحتاج مزيداً من المحاضرات عن التوازن، بل تحتاج قيادة تحمي تركيزها، وتقول «لا» للأولويات المتزاحمة.

تصفّح شرائح العدد #02 من «النقطة العمياء» لتعرف كيف ننتقل من الرفاه الشكلي إلى الرفاه المؤسسي المستدام.
#مجتمع_SWWC #الرفاه_الوظيفي`,
      seoFileName: 'SWWC-BlindSpot-02-Individual-Wellbeing-Illusion-Executive-Brief.pdf',
      xThread: [
        '1/5 هل تحل اشتراكات النوادي وتطبيقات التأمل أزمة الاحتراق الوظيفي؟ دراسة جامعة أكسفورد على +46 ألف موظف تكشف «وهم الرفاه الفردي» في العدد #02 من مجتمع SWWC 🧵👇',
        '2/5 النقطة العمياء: الاحتراق الوظيفي ليس ضعفاً في مرونة الموظف، بل نتيجة مباشرة لتضخم الاجتماعات وتضارب الأولويات وغياب حدود التواصل.',
        '3/5 الأرقام واضحة: إعادة تصميم عبء العمل وتوضيح الأولويات تحقق أثراً يفوق 4 أضعاف برامج الرفاهية الفردية المنعزلة.',
        '4/5 3 تحولات عملية بلا ميزانية إضافية:\n1) إلغاء 25% من الاجتماعات الدورية\n2) ميثاق تواصل هادئ بعد الدوام\n3) ربط استدامة الفريق بتقييم المدير المباشر',
        '5/5 في بيئة عملك اليوم: ما الإجراء التشغيلي الواحد الذي لو أُلغي سيتنفس الفريق فوراً؟\n#النقطة_العمياء #مجتمع_SWWC'
      ],
      linkedinPoll: {
        question: 'برأيك، ما السبب الأول لاتساع الفجوة بين مبادرات الرفاه المعلنة وشعور الموظف الفعلي؟',
        options: ['بقاء ضغط العمل دون معالجة', 'ضعف تمكين المدير المباشر', 'مبادرات موسمية غير مستمرة', 'غياب قياس الأثر بعد التنفيذ']
      },
      managerPitch: {
        opening30s:
          'نستثمر حالياً في مبادرات رفاهية جيدة، لكن مؤشرات الإرهاق لا تنخفض بالقدر المطلوب لأننا نعالج الأعراض لا الأسباب التنظيمية. أقترح اختبار نموذج «الرفاه المؤسسي» في إدارة واحدة لمدة 90 يوماً دون أي ميزانية إضافية.',
        pilotProposal:
          'الأيام 1–30: مسح سريع من 5 أسئلة لرصد أكبر مسببات الهدر وتنفيذ «أسبوع تدقيق الاجتماعات» لتقليصها بنسبة 25%.\nالأيام 31–60: اعتماد ساعات تركيز محمية (No-Meeting Blocks) مرتين أسبوعياً، وتفعيل جدولة الرسائل لمنع التواصل غير الطارئ بعد الدوام.\nالأيام 61–90: مراجعة النتائج وتقديم تقرير تنفيذي للتعميم.',
        kpis:
          '1. استعادة 4–6 ساعات تركيز أسبوعياً لكل موظف.\n2. انخفاض ساعات الاجتماعات الدورية بنسبة 20–25%.\n3. تحسن مؤشر الإرهاق الوظيفي وسرعة تسليم المشاريع قبل وبعد الـ 90 يوماً.'
      }
    }
  });

const createIssue03Qualitative = (): IssueData =>
  withSnapshot({
    id: 'issue-03-riyadh-er-resilience',
    issueNumber: '#03',
    title: 'المرونة الفردية وضغوط المناوبات',
    subtitle: 'لماذا لا تكفي نصائح التحمّل الفردي في بيئات العمل عالية الضغط؟ (دراسة نوعية بالرياض)',
    seriesTag: 'سلسلة النقطة العمياء',
    studyType: 'qualitative',
    createdAt: '2026-12-06T09:00:00.000Z',
    slide1: {
      badge: 'سلسلة النقطة العمياء • دراسة نوعية ميدانية',
      headline: 'نطالب الممارس بمرونة نفسية أعلى... لكن ماذا عن تصميم المناوبة؟',
      subtitle: 'شهادات معمّقة من قلب أقسام الطوارئ بالرياض تكشف أين تقف حدود «المرونة الفردية».',
      evidenceBadge: 'دراسة نوعية سعودية • 17 مقابلة معمّقة (لفهم العمق السياقي لا التعميم الإحصائي)',
      visibleInReportsLabel: 'ما يظهر في تقارير المدير',
      visibleInReports: 'جداول تغطية مكتملة للمناوبات وورش تحفيزية متكررة حول الصمود النفسي.',
      blindSpotRealityLabel: 'ما يحدث في النقطة العمياء',
      blindSpotReality: 'تراكم الإجهاد العاطفي بسبب غياب نوافذ التعافي القصيرة بعد الحالات الحرجة.',
      swipeCue: 'اسحب لقراءة خلاصة الميدان'
    },
    slide2: {
      eyebrow: '01 • النقطة العمياء',
      headline: 'المرونة الفردية لا تعوّض غياب الدعم النظامي',
      commonAssumptionLabel: 'الافتراض السائد',
      commonAssumption: 'تدريب العاملين في بيئات الضغط العالي على تقنيات التحمّل كافٍ لحمايتهم من الاستنزاف.',
      blindSpotLabel: 'النقطة العمياء الحقيقية',
      blindSpot: 'الممارسون يحبون رسالتهم المهنية، لكن استمرار تكدّس المناوبات دون نوافذ تعافٍ ومساندة إشرافية يستنزف أقوى الكفاءات.',
      callout: 'المرونة الحقيقية لا تُطلب من الموظف وحده، بل تُبنى في تصميم النظام من حوله.'
    },
    slide3: {
      eyebrow: '02 • عمق العينة الميدانية (الرياض)',
      headline: '17 مقابلة معمّقة ترصد 3 ضواغط تشغيلية',
      methodBadge: 'ضبط منهجي • دراسة نوعية (التحليل الموضوعي) — لفهم العمق السياقي لا التعميم الإحصائي',
      kpiValue: '17',
      kpiLabel: 'مقابلة معمّقة مع ممرضي طوارئ في مستشفيات الرياض لرصد عوامل الصمود والاستنزاف',
      keyFindings: [
        'تلاحق الحالات الحرجة دون نافذة تعافٍ ذهني قصيرة بين الحالات.',
        'العبء العاطفي المتراكم أمام توقعات المراجعين وذويهم وقت الذروة.',
        'الأثر الفوري لحضور المشرف المباشر ومساندته اللحظية في خفض التوتر.'
      ],
      body: 'في المنشآت الصحية والخدمية السعودية عالية الكثافة: استبقاء الكفاءات يبدأ من عدالة الجدولة ومساندة المشرفين قبل المحاضرات التوعوية.',
      contextNote: 'دراسة ميدانية سعودية • القطاع الصحي والبيئات عالية الضغط بالرياض'
    },
    slide4: {
      eyebrow: '03 • خريطة المحاور النوعية (Qualitative Map)',
      headline: '4 محاور تفسّر كيف يصمد الممارسون ومتى يُستنزفون',
      template: 'qualitative-themes',
      leftTitle: 'عوامل الصمود الميداني',
      leftItems: ['مساندة الزملاء كخط دفاع أول', 'المعنى الإنساني للرسالة المهنية'],
      rightTitle: 'فجوات التصميم التنظيمي',
      rightItems: ['غياب نوافذ التعافي بين النوبات', 'الحاجة لحضور المشرف وقت الذروة'],
      cards: [
        { title: '1. مساندة الزملاء خط دفاع أول', description: 'التكاتف اللحظي داخل الفريق يخفف صدمة الحالات الحرجة.' },
        { title: '2. فجوة التعافي بين النوبات', description: 'طول المناوبة بلا استراحة قصيرة محمية يضاعف الإجهاد الذهني.' },
        { title: '3. أثر حضور القائد الميداني', description: 'تفهّم المشرف المباشر يمنح الفريق أماناً نفسياً فورياً.' },
        { title: '4. المعنى الإنساني للمهنة', description: 'الشعور بالأثر يحمي الدافعية لكنه لا يلغي الإرهاق الجسدي.' }
      ]
    },
    slide5: {
      eyebrow: '04 • تكرار المحاور في الشهادات الميدانية',
      headline: 'تنظيم العبء وحضور المشرف يتصدران احتياجات الميدان',
      chartType: 'horizontal-bars',
      chartTitle: 'تكرار المحاور المذكورة في المقابلات النوعية (قراءة سياقية استرشادية %)',
      data: [
        { label: 'الحاجة لنوافذ تعافٍ قصيرة وجدولة عادلة', value: 88, unit: '%', highlight: true, color: 'emerald' },
        { label: 'مساندة المشرف المباشر وقت الذروة', value: 82, unit: '%', color: 'navy' },
        { label: 'تكاتف الزملاء داخل القسم', value: 76, unit: '%', color: 'navy' },
        { label: 'جدوى المحاضرات التحفيزية العامة وحدها', value: 24, unit: '%', color: 'crimson' }
      ],
      insight: 'ملاحظة منهجية: النسب تمثل تكرار المحاور داخل العينة النوعية (n=17) لفهم الأولويات الميدانية ولا تُعمّم إحصائياً.',
      source: 'المصدر: قراءة تحليلية في دراسة نوعية ميدانية على ممرضي الطوارئ بالرياض'
    },
    slide6: {
      eyebrow: '05 • التوصيات التنفيذية',
      headline: '3 قرارات تحوّل الرفاه إلى منظومة عمل مستدامة',
      recommendations: [
        {
          title: 'أدمج نوافذ تعافٍ قصيرة ومحمية',
          action: 'تخصيص 15 دقيقة هادئة بعد الحالات الحرجة لاستعادة التركيز ومنع تراكم الإجهاد.'
        },
        {
          title: 'درّب المشرفين على التفريغ الآمن',
          action: 'جلسة مساندة سريعة (5 دقائق) نهاية المناوبة تخفض الاحتراق العاطفي المتراكم.'
        },
        {
          title: 'راجع اختناقات الجدولة والتوثيق',
          action: 'معالجة عبء التوثيق وتوزيع النوبات أجدى من محاضرات التحمل الفردية.'
        }
      ],
      roiLabel: 'الأثر المتوقع للمنظمة (ROI)',
      roiStatement: 'خفض الدوران الوظيفي في الأقسام الحرجة + تقليل الأخطاء التشغيلية + استدامة جودة الخدمة والرعاية.'
    },
    slide7: {
      eyebrow: 'خلاصة العدد #03',
      quote: 'المرونة الحقيقية لا تُطلب من الموظف وحده، بل تُبنى في تصميم النظام من حوله.',
      discussionQuestion: 'في بيئات العمل عالية الضغط، ما الإجراء التنظيمي البسيط الذي لمست أثره الفعلي في حماية طاقة الفريق؟',
      ctaLabel: 'سؤال المجتمع لهذا الأسبوع',
      referenceLabel: 'الأمانة المنهجية والتوثيق (Ref)',
      referenceText: 'دراسة نوعية ميدانية على ممرضي أقسام الطوارئ في الرياض (n = 17) • منهجية التحليل الموضوعي (Thematic Analysis).',
      attribution: 'المجتمع المستمر • المؤتمر السعودي للرفاه في بيئة العمل SWWC',
      closingMode: 'guest-expert',
      communityVoiceHeadline: '52% صوتوا لـ «عدالة الجدولة ودعم المشرف» كأهم عامل واقٍ من الاحتراق.',
      communityVoiceInsight: 'خلاصة النقاش: برامج الرفاه تنجح حين تبدأ بتحسين سير العمل اليومي.',
      guestExpertName: 'د. مشعل الغامدي',
      guestExpertRole: 'أكاديمي وباحث — جامعة الملك سعود',
      guestExpertQuote: 'الدراسات النوعية المحلية تمنحنا صوت الميدان الحقيقي لنبني تدخلات رفاه تناسب واقع منشآتنا السعودية.'
    },
    whatsappSummary: {
      headline: 'المرونة الفردية وضغوط المناوبات (قراءة ميدانية من الرياض)',
      keyStat: '17',
      keyStatLabel: 'مقابلة نوعية معمّقة تكشف حدود «المرونة الفردية»',
      blindSpotSummary: 'تحميل الموظف مسؤولية الصمود مع بقاء اختناقات الجدولة وغياب نوافذ التعافي يستنزف أقوى الكفاءات.',
      threeTakeaways: [
        'خصص 15 دقيقة تعافٍ محمية بعد الحالات أو المهام الحرجة.',
        'مكّن المشرف المباشر من جلسة تفريغ ومساندة سريعة نهاية المناوبة.',
        'عالج اختناقات الجدولة والتوثيق قبل إطلاق محاضرات تحفيزية عامة.'
      ],
      saudiContextLabel: 'السياق السعودي',
      saudiContext: 'في المنشآت الصحية والخدمية السعودية عالية الكثافة: استبقاء الكفاءات يبدأ بتصميم المناوبة العادل.',
      reference: 'المرجع: دراسة نوعية ميدانية على ممرضي الطوارئ بالرياض (n=17)',
      footerNote: 'ملخص تنفيذي • سلسلة النقطة العمياء #03'
    },
    publishingKit: {
      linkedinOfficial: `حين يرتفع الضغط في بيئات العمل الحرجة، تتجه كثير من المبادرات إلى مطالبة الموظف بـ «مرونة نفسية أعلى»... لكن ماذا لو كان الخلل في تصميم المناوبة نفسها؟

في العدد #03 من سلسلة «النقطة العمياء» من المجتمع المستمر لـ SWWC، نقترب من واقع الميدان السعودي عبر قراءة في دراسة نوعية معمّقة شملت 17 ممرض طوارئ في الرياض.

مع التزامنا التام بعدم التعميم الإحصائي للدراسات النوعية، تكشف الشهادات بوضوح كيف تتكامل مساندة الزملاء وحضور المشرف المباشر وعدالة الجدولة في حماية الكفاءات من الاستنزاف.
*(تفاصيل المنهجية والمصدر في التعليق الأول)*

سؤالنا لكم: في بيئات العمل عالية الضغط، ما الإجراء التنظيمي البسيط الذي لمست أثره الفعلي في حماية طاقة الفريق؟

#النقطة_العمياء #مجتمع_SWWC #الرفاه_الوظيفي`,
      firstComment: `ملاحظة منهجية: هذه القراءة تستند إلى دراسة نوعية ميدانية (Thematic Analysis، عينة n=17 في مستشفيات الرياض) بهدف فهم العمق السياقي والتجربة اليومية للممارسين، ولا تُستخدم للتعميم الإحصائي.`,
      leadershipPost: `من أخطر النقاط العمياء في الإدارة أن نلقي مسؤولية «تحمّل الضغط» كاملةً على الفرد، ونتجاهل إعادة تصميم المناوبات ونوافذ التعافي.

العدد #03 من سلسلة «النقطة العمياء» لمجتمع SWWC يستعرض قراءة نوعية ميدانية من الرياض تضع 3 قرارات عملية أمام قادة المنشآت عالية الضغط 👇
#مجتمع_SWWC #الرفاه_الوظيفي`,
      seoFileName: 'SWWC-BlindSpot-03-Riyadh-Shift-Resilience-Qualitative-Brief.pdf',
      xThread: [
        '1/5 نطالب الممارس الصحي بمرونة نفسية أعلى.. لكن ماذا لو كان الخلل في تصميم المناوبة نفسها؟ قراءة نوعية ميدانية من الرياض ضمن العدد #03 من مجتمع SWWC 🧵👇',
        '2/5 الخلاصة: المرونة الفردية لا تعوّض غياب الدعم النظامي؛ فتدريب الأفراد على التحمّل يفقد أثره حين تستمر الضغوط الهيكلية ونقص التعافي.',
        '3/5 عبر 17 مقابلة معمّقة بالرياض، برزت 4 محاور:\n• مساندة الزملاء خط دفاع أول\n• فجوة التعافي بين النوبات\n• حضور القائد الميداني\n• المعنى الإنساني للمهنة',
        '4/5 3 قرارات تحوّل الرفاه إلى منظومة عمل:\n1) نوافذ تعافٍ قصيرة ومحمية (15 دقيقة)\n2) تدريب المشرفين على التفريغ الآمن\n3) مراجعة عبء التوثيق وتوزيع النوبات',
        '5/5 شاركنا: ما الإجراء التنظيمي البسيط الذي لمست أثره في حماية طاقة الفريق ببيئات الضغط العالي؟\n#النقطة_العمياء #مجتمع_SWWC'
      ],
      linkedinPoll: {
        question: 'في بيئات العمل عالية الضغط، أي عامل يصنع الفارق الأكبر في حماية الفريق من الاحتراق؟',
        options: ['عدالة الجدولة والمناوبات', 'تفهم ودعم المشرف المباشر', 'نوافذ تعافٍ قصيرة بالدوام', 'برامج المساندة النفسية']
      },
      managerPitch: {
        opening30s:
          'الأقسام عالية الضغط تفقد كفاءاتها بسبب غياب نوافذ التعافي وليس نقص الدافعية. أقترح تجربة 3 تعديلات تنظيمية خفيفة لمدة 90 يوماً في قسم واحد.',
        pilotProposal:
          'الأيام 1–30: تطبيق نافذة تعافٍ 15 دقيقة بعد المهام أو الحالات الحرجة.\nالأيام 31–60: تفعيل جلسة تفريغ 5 دقائق مع المشرف المباشر نهاية الوردية.\nالأيام 61–90: مراجعة اختناقات الجدولة وقياس أثرها على الغياب والرضا.',
        kpis:
          '1. انخفاض معدل الغياب الطارئ بنسبة 15–20%.\n2. تحسّن مؤشر المساندة الإشرافية في نبض الفريق.\n3. استقرار جودة الأداء خلال ساعات الذروة.'
      }
    }
  });

const createPresetLibrary = (): IssueData[] => [
  createIssue01AI(),
  createSampleIssue(),
  createIssue03Qualitative()
];

const createDefaultImpactLogs = (): ImpactLog[] => [
  {
    id: 'impact-01',
    issueNumber: '#01',
    topic: 'الذكاء الاصطناعي والاحتراق الوظيفي (43 دراسة)',
    impressions: 5420,
    saves: 186,
    completionRate: 72,
    deepComments: 34,
    vipCount: 21,
    vipSector: 'التقنية والاتصالات',
    pollVotes: 240,
    pollWinner: '44% أشاروا إلى «تسارع الوتيرة والتوقعات» كأبرز تحدٍّ عند إدخال الذكاء الاصطناعي'
  },
  {
    id: 'impact-02',
    issueNumber: '#02',
    topic: 'وهم الرفاه الفردي (أكسفورد +46 ألف موظف)',
    impressions: 4890,
    saves: 164,
    completionRate: 70,
    deepComments: 29,
    vipCount: 18,
    vipSector: 'جهات حكومية وشبه حكومية',
    pollVotes: 210,
    pollWinner: '49% رأوا أن «بقاء ضغط العمل دون معالجة» هو سبب فتور مبادرات الرفاه'
  },
  {
    id: 'impact-03',
    issueNumber: '#03',
    topic: 'المرونة الفردية وضغوط المناوبات (دراسة الرياض)',
    impressions: 4310,
    saves: 142,
    completionRate: 68,
    deepComments: 26,
    vipCount: 16,
    vipSector: 'القطاع الصحي والطبي',
    pollVotes: 195,
    pollWinner: '52% صوتوا لـ «عدالة الجدولة ودعم المشرف المباشر» كأهم عامل واقٍ من الاحتراق'
  }
];

const PRE_PUBLISH_CHECKLIST = [
  'كل شريحة ≤ 45 كلمة ومقروءة بوضوح في محاكاة الجوال (390px).',
  'الأمانة العلمية مضبوطة (التمييز بين التجريبي والرصدي والنوعي).',
  'اسم ملف الـ PDF محسّن لـ SEO (بين 5 و 90 حرفاً).',
  'أول 120 حرفاً من منشور LinkedIn قوية وتوقف التمرير قبل «عرض المزيد».',
  'الاكتفاء بـ 2 إلى 3 هاشتاقات فقط، ووضع رابط الدراسة في التعليق الأول.',
  'تجهيز منشور القادة للنشر خلال الساعة الذهبية الأولى (60–90 دقيقة).',
  'تجهيز استطلاع الـ 48 ساعة (خيارات ≤ 30 حرفاً) لتفعيل نقاش المجتمع.'
];

/** Ensures older localStorage entries gracefully adopt newly added executive fields */
const hydrateIssue = (raw: Partial<IssueData>): IssueData => {
  const fallback = createSampleIssue();
  const legacyPitch = (raw.publishingKit as unknown as { managerPitch90Days?: string })?.managerPitch90Days;

  return {
    ...fallback,
    ...raw,
    studyType: raw.studyType || fallback.studyType,
    slideScales: raw.slideScales || {},
    slide1: { ...fallback.slide1, ...(raw.slide1 || {}) },
    slide2: { ...fallback.slide2, ...(raw.slide2 || {}) },
    slide3: {
      ...fallback.slide3,
      ...(raw.slide3 || {}),
      keyFindings:
        Array.isArray(raw.slide3?.keyFindings) && raw.slide3.keyFindings.length > 0
          ? raw.slide3.keyFindings
          : fallback.slide3.keyFindings
    },
    slide4: { ...fallback.slide4, ...(raw.slide4 || {}) },
    slide5: { ...fallback.slide5, ...(raw.slide5 || {}) },
    slide6: { ...fallback.slide6, ...(raw.slide6 || {}) },
    slide7: { ...fallback.slide7, ...(raw.slide7 || {}) },
    whatsappSummary: { ...fallback.whatsappSummary, ...(raw.whatsappSummary || {}) },
    publishingKit: {
      linkedinOfficial: raw.publishingKit?.linkedinOfficial ?? fallback.publishingKit.linkedinOfficial,
      firstComment: raw.publishingKit?.firstComment ?? fallback.publishingKit.firstComment,
      leadershipPost: raw.publishingKit?.leadershipPost ?? fallback.publishingKit.leadershipPost,
      seoFileName:
        raw.publishingKit?.seoFileName ||
        `SWWC-BlindSpot-${(raw.issueNumber || '02').replace('#', '')}-Executive-Brief.pdf`,
      xThread:
        Array.isArray(raw.publishingKit?.xThread) && raw.publishingKit.xThread.length > 0
          ? raw.publishingKit.xThread
          : fallback.publishingKit.xThread,
      linkedinPoll: raw.publishingKit?.linkedinPoll
        ? {
            question: raw.publishingKit.linkedinPoll.question || fallback.publishingKit.linkedinPoll.question,
            options:
              Array.isArray(raw.publishingKit.linkedinPoll.options) &&
              raw.publishingKit.linkedinPoll.options.length > 0
                ? raw.publishingKit.linkedinPoll.options
                : fallback.publishingKit.linkedinPoll.options
          }
        : fallback.publishingKit.linkedinPoll,
      managerPitch: raw.publishingKit?.managerPitch
        ? { ...fallback.publishingKit.managerPitch, ...raw.publishingKit.managerPitch }
        : legacyPitch
        ? {
            opening30s: fallback.publishingKit.managerPitch.opening30s,
            pilotProposal: legacyPitch,
            kpis: fallback.publishingKit.managerPitch.kpis
          }
        : fallback.publishingKit.managerPitch
    }
  };
};

/** Computes the next sequential issue number from the maximum existing issue number + 1 */
const computeNextIssueNumber = (list: IssueData[]): string => {
  const maxNum = list.reduce((max, item) => {
    const parsed = parseInt(String(item.issueNumber || '').replace(/\D/g, ''), 10);
    return Number.isFinite(parsed) && parsed > max ? parsed : max;
  }, 0);
  return `#${String(maxNum + 1).padStart(2, '0')}`;
};

// ============================================================================
// 3. HELPERS: PATH UPDATER, BiDi ISOLATION, FONT EMBEDDING, EXPORT UTILS
// ============================================================================

const STORAGE_KEY = 'swwc_blindspot_studio_v1';
const IMPACT_STORAGE_KEY = 'swwc_blindspot_impact_logs_v1';
const CHECKLIST_STORAGE_KEY = 'swwc_blindspot_checklist_v1';
const APP_SECRET_SESSION_KEY = 'swwc_app_shared_secret';
const MAX_HISTORY = 50;
const IBM_PLEX_ARABIC_CSS_URL =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';

const SLIDE_LABELS = [
  'الشريحة 1 — الغلاف',
  'الشريحة 2 — النقطة العمياء',
  'الشريحة 3 — الواقع السعودي',
  'الشريحة 4 — التشخيص البصري',
  'الشريحة 5 — لغة الأرقام',
  'الشريحة 6 — التوصيات التنفيذية',
  'الشريحة 7 — الخلاصة والتوثيق'
];

/** Parses dot & bracket paths like "slide4.cards[1].title" or "slide3.keyFindings[0]" */
const parseFieldPath = (path: string): (string | number)[] => {
  const tokens: (string | number)[] = [];
  const regex = /([^.[\]]+)|\[(\d+)\]/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(path)) !== null) {
    if (match[1] !== undefined) {
      tokens.push(match[1]);
    } else if (match[2] !== undefined) {
      tokens.push(Number(match[2]));
    }
  }
  return tokens;
};

/** Immutably updates a nested object/array value by path */
const setByPath = <T,>(obj: T, path: string, value: unknown): T => {
  const keys = parseFieldPath(path);
  if (keys.length === 0) return obj;

  const apply = (current: unknown, depth: number): unknown => {
    const key = keys[depth];
    const isLast = depth === keys.length - 1;

    if (typeof key === 'number') {
      const arr = Array.isArray(current) ? [...current] : [];
      arr[key] = isLast ? value : apply(arr[key], depth + 1);
      return arr;
    }

    const rec =
      current && typeof current === 'object' && !Array.isArray(current)
        ? { ...(current as Record<string, unknown>) }
        : {};
    rec[key] = isLast ? value : apply(rec[key], depth + 1);
    return rec;
  };

  return apply(obj, 0) as T;
};

export type SetFieldFn = (path: string, value: unknown) => void;

const BIDI_REGEX =
  /([A-Za-z](?:[A-Za-z0-9\-_.:/#+&=, ]|\([A-Za-z0-9\-_.:/#+&=, ]+\))*(?:[A-Za-z0-9%]|\([A-Za-z0-9\-_.:/#+&=, ]+\))|[A-Za-z]|[#]?\d+(?:[.,:–-]\d+)*(?:%|×)?)/g;

const BidiText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  if (!text) return null;
  const parts = text.split(BIDI_REGEX);
  return (
    <span className={className}>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <bdi key={idx} dir="ltr">
            {part}
          </bdi>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </span>
  );
};

/** Counts words across an array of strings */
const countWords = (texts: string[]): number => {
  const joined = texts.filter(Boolean).join(' ').trim();
  if (!joined) return 0;
  return joined.split(/\s+/).filter(Boolean).length;
};

/** Dynamically loads UMD libraries from CDN for bulletproof browser export */
const loadedScripts: Record<string, Promise<void>> = {};
const loadScript = (src: string): Promise<void> => {
  if (!loadedScripts[src]) {
    loadedScripts[src] = new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`تعذّر تحميل المكتبة: ${src}`));
      document.head.appendChild(script);
    });
  }
  return loadedScripts[src];
};

const ensureExportLibraries = async () => {
  await Promise.all([
    loadScript('https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js'),
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'),
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js')
  ]);
};

/** Converts a Blob to a base64 data URI */
const blobToDataURL = (blob: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to encode font blob'));
      }
    };
    reader.onerror = () => reject(new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });

/**
 * Fetches IBM Plex Sans Arabic (400/500/600/700) CSS and inlines all font files as base64 once.
 */
let cachedFontEmbedCSS: string | null = null;
let fontEmbedPromise: Promise<string | undefined> | null = null;

const getEmbeddedFontCSS = (): Promise<string | undefined> => {
  if (cachedFontEmbedCSS) {
    return Promise.resolve(cachedFontEmbedCSS);
  }
  if (fontEmbedPromise) {
    return fontEmbedPromise;
  }

  fontEmbedPromise = (async () => {
    try {
      const cssRes = await fetch(IBM_PLEX_ARABIC_CSS_URL, { mode: 'cors' });
      if (!cssRes.ok) {
        throw new Error(`Font CSS HTTP ${cssRes.status}`);
      }
      const cssText = await cssRes.text();

      const urlRegex = /url\((['"]?)(https?:\/\/[^)'"]+)\1\)/g;
      const uniqueUrls = new Set<string>();
      let match: RegExpExecArray | null;
      while ((match = urlRegex.exec(cssText)) !== null) {
        uniqueUrls.add(match[2]);
      }

      if (uniqueUrls.size === 0) {
        cachedFontEmbedCSS = cssText;
        return cachedFontEmbedCSS;
      }

      const urlToDataUri = new Map<string, string>();
      await Promise.all(
        Array.from(uniqueUrls).map(async (fontUrl) => {
          const fontRes = await fetch(fontUrl, { mode: 'cors' });
          if (!fontRes.ok) {
            throw new Error(`Font file HTTP ${fontRes.status}`);
          }
          const blob = await fontRes.blob();
          const dataUri = await blobToDataURL(blob);
          urlToDataUri.set(fontUrl, dataUri);
        })
      );

      const embeddedCss = cssText.replace(urlRegex, (_full, _quote, url) => {
        const inlined = urlToDataUri.get(url);
        return inlined ? `url("${inlined}")` : `url("${url}")`;
      });

      cachedFontEmbedCSS = embeddedCss;
      return cachedFontEmbedCSS;
    } catch (err) {
      console.warn('[Export] Font embedding failed, falling back to default behavior:', err);
      fontEmbedPromise = null;
      return undefined;
    }
  })();

  return fontEmbedPromise;
};

/** Clean Blob download without target="_blank" */
const triggerBlobDownload = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

// ============================================================================
// 4. OFFICIAL SWWC CONFERENCE LOGO (CRISP INLINE SVG)
// ============================================================================

interface SWWCLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

const SWWCLogo: React.FC<SWWCLogoProps> = ({ variant = 'light', size = 'md' }) => {
  const iconHeight = size === 'sm' ? 26 : size === 'lg' ? 42 : 32;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-xl';
  const textColor = variant === 'dark' ? '#FFFFFF' : '#0F172A';

  return (
    <div dir="ltr" className="inline-flex items-center gap-2.5 select-none">
      <svg
        height={iconHeight}
        viewBox="0 0 82 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="SWWC Logo"
      >
        <polygon points="0,0 16,0 24,10 14,24 0,16" fill="#0038B8" transform="translate(0, 0)" />
        <polygon points="0,0 16,0 24,10 14,24 0,16" fill="#F59E0B" transform="translate(27, 0)" />
        <polygon points="0,0 16,0 24,10 14,24 0,16" fill="#7AB3F0" transform="translate(54, 0)" />
        <polygon points="0,0 16,0 24,10 14,24 0,16" fill="#990B5B" transform="translate(0, 27)" />
        <polygon points="0,0 16,0 24,10 14,24 0,16" fill="#00862B" transform="translate(27, 27)" />
        <polygon points="0,0 16,0 24,10 14,24 0,16" fill="#F26522" transform="translate(54, 27)" />
      </svg>
      <span
        className={`${textSize} font-normal tracking-normal leading-none`}
        style={{
          color: textColor,
          fontFamily: "'IBM Plex Sans Arabic', system-ui, sans-serif",
          letterSpacing: '0.02em'
        }}
      >
        SWWC
      </span>
    </div>
  );
};

// ============================================================================
// 5. INLINE EDITABLE TEXT COMPONENT
// ============================================================================

interface EditableTextProps {
  value: string;
  onChange: (newVal: string) => void;
  editable: boolean;
  className?: string;
  style?: React.CSSProperties;
  multiline?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  editable,
  className = '',
  style,
  multiline = false,
  as = 'div'
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const commit = () => {
    setIsEditing(false);
    if (draft.trim() !== value.trim()) {
      onChange(draft);
    }
  };

  if (editable && isEditing) {
    return multiline ? (
      <textarea
        autoFocus
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setDraft(value);
            setIsEditing(false);
          }
        }}
        rows={Math.max(2, Math.ceil(draft.length / 36))}
        className={`w-full rounded-lg border-2 border-[#D97706] bg-white/95 text-[#0F172A] p-2 outline-none resize-none ${className}`}
        style={{ ...style, color: '#0F172A' }}
      />
    ) : (
      <input
        autoFocus
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') {
            setDraft(value);
            setIsEditing(false);
          }
        }}
        className={`w-full rounded-lg border-2 border-[#D97706] bg-white/95 text-[#0F172A] px-2 py-1 outline-none ${className}`}
        style={{ ...style, color: '#0F172A' }}
      />
    );
  }

  const Tag = as;
  return (
    <Tag
      onClick={(e) => {
        if (editable) {
          e.stopPropagation();
          setIsEditing(true);
        }
      }}
      className={`${className} ${
        editable
          ? 'cursor-text rounded-md transition-colors hover:outline hover:outline-2 hover:outline-dashed hover:outline-[#D97706]/80 hover:bg-[#D97706]/10'
          : ''
      }`}
      style={style}
      title={editable ? 'انقر للتعديل المباشر' : undefined}
    >
      <BidiText text={value} />
    </Tag>
  );
};

// ============================================================================
// 6. RESPONSIVE SCALED CANVAS WRAPPER (1080x1350 via ResizeObserver)
// ============================================================================

interface ScaledCanvasProps {
  children: React.ReactNode;
  className?: string;
}

const ScaledCanvas: React.FC<ScaledCanvasProps> = ({ children, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 1080);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-xl shadow-lg bg-[#F8F7F3] ${className}`}
      style={{ height: `${1350 * scale}px` }}
    >
      <div
        style={{
          width: '1080px',
          height: '1350px',
          transform: `scale(${scale})`,
          transformOrigin: 'top right',
          position: 'absolute',
          top: 0,
          right: 0
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ============================================================================
// 7. SLIDE RENDERER (1080 x 1350 FIXED EXECUTIVE CANVAS)
// ============================================================================

interface SlideCanvasProps {
  issue: IssueData;
  slideIndex: number; // 0 to 6
  editable: boolean;
  setField: SetFieldFn;
  hideNavigationCue?: boolean;
  onOverflowChange?: (isOverflowing: boolean) => void;
}

const CHART_COLOR_MAP: Record<ChartColor, string> = {
  navy: '#0B132B',
  emerald: '#0F766E',
  amber: '#D97706',
  crimson: '#B91C1C'
};

const SlideCanvas: React.FC<SlideCanvasProps> = ({
  issue,
  slideIndex,
  editable,
  setField,
  hideNavigationCue = false,
  onOverflowChange
}) => {
  const isDarkSlide = slideIndex === 0 || slideIndex === 6;
  const slideScale = issue.slideScales?.[slideIndex] ?? 1;
  const scaleStyle: React.CSSProperties | undefined =
    slideScale < 1 ? { transform: `scale(${slideScale})`, transformOrigin: 'top center' } : undefined;
  const slideRootRef = useRef<HTMLDivElement>(null);
  const slideBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!onOverflowChange) return;
    if (!editable) {
      onOverflowChange(false);
      return;
    }

    const measure = () => {
      const rootEl = slideRootRef.current;
      const bodyEl = slideBodyRef.current;
      if (!rootEl) return;
      const rootOverflows = rootEl.scrollHeight > rootEl.clientHeight + 2;
      const bodyOverflows = bodyEl ? bodyEl.scrollHeight > bodyEl.clientHeight + 2 : false;
      onOverflowChange(rootOverflows || bodyOverflows);
    };

    const rafId = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    if (slideRootRef.current) observer.observe(slideRootRef.current);
    if (slideBodyRef.current) observer.observe(slideBodyRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [editable, issue, slideIndex, onOverflowChange]);

  const renderSlideHeader = () => (
    <div
      className="flex items-center justify-between w-full pb-6 border-b shrink-0"
      style={{ borderColor: isDarkSlide ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.1)' }}
    >
      <div className="flex items-center gap-4">
        <span
          className="px-4 py-1.5 rounded-full text-2xl font-semibold"
          style={{
            backgroundColor: isDarkSlide ? 'rgba(255,255,255,0.1)' : '#0B132B',
            color: '#FFFFFF'
          }}
        >
          <BidiText text={issue.issueNumber} />
        </span>
        <span
          className="text-2xl font-medium"
          style={{ color: isDarkSlide ? 'rgba(248,247,243,0.8)' : '#475569' }}
        >
          {issue.seriesTag}
        </span>
      </div>
      <SWWCLogo variant={isDarkSlide ? 'dark' : 'light'} size="lg" />
    </div>
  );

  const renderSlideFooter = () => (
    <div
      className="flex items-center justify-between w-full pt-6 border-t mt-auto shrink-0"
      style={{ borderColor: isDarkSlide ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.1)' }}
    >
      <span
        className="text-xl font-medium"
        style={{ color: isDarkSlide ? 'rgba(248,247,243,0.7)' : '#475569' }}
      >
        <BidiText text={`${issue.title} • ${issue.issueNumber}`} />
      </span>
      <div className="flex items-center gap-3">
        {!hideNavigationCue && (
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3, 4, 5, 6].map((dot) => (
              <span
                key={dot}
                className="h-2.5 rounded-full transition-all"
                style={{
                  width: dot === slideIndex ? '32px' : '10px',
                  backgroundColor:
                    dot === slideIndex
                      ? isDarkSlide
                        ? '#D97706'
                        : '#0B132B'
                      : isDarkSlide
                      ? 'rgba(255,255,255,0.25)'
                      : 'rgba(15,23,42,0.18)'
                }}
              />
            ))}
          </div>
        )}
        <span
          className="text-xl font-semibold ms-3"
          style={{ color: isDarkSlide ? '#F8F7F3' : '#0B132B' }}
        >
          <bdi dir="ltr">{slideIndex + 1} / 7</bdi>
        </span>
      </div>
    </div>
  );

  // SLIDE 1: COVER (NAVY)
  if (slideIndex === 0) {
    return (
      <div
        ref={slideRootRef}
        dir="rtl"
        className="w-[1080px] h-[1350px] flex flex-col p-[72px] text-start relative overflow-hidden"
        style={{ backgroundColor: '#0B132B', color: '#F8F7F3' }}
      >
        <div
          className="absolute -bottom-32 -end-32 w-[520px] h-[520px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(217,119,6,0.14) 0%, rgba(11,19,43,0) 70%)' }}
        />
        {renderSlideHeader()}

        <div ref={slideBodyRef} className="flex-1 flex flex-col justify-center gap-7 py-8 z-10" style={scaleStyle}>
          <div
            className="inline-flex self-start items-center gap-3 px-5 py-2 rounded-lg border"
            style={{ backgroundColor: '#131F42', borderColor: 'rgba(217,119,6,0.45)' }}
          >
            <span className="w-3 h-3 rounded-full bg-[#D97706]" />
            <EditableText
              value={issue.slide1.badge}
              onChange={(v) => setField('slide1.badge', v)}
              editable={editable}
              className="text-2xl font-semibold text-[#F8F7F3]"
            />
          </div>

          <EditableText
            as="h1"
            value={issue.slide1.headline}
            onChange={(v) => setField('slide1.headline', v)}
            editable={editable}
            multiline
            className="text-[64px] font-bold text-white"
            style={{ lineHeight: 1.32 }}
          />

          <div
            className="inline-flex self-start items-center gap-3 px-5 py-2.5 rounded-xl border"
            style={{ backgroundColor: 'rgba(15, 118, 110, 0.22)', borderColor: 'rgba(15, 118, 110, 0.55)' }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] shrink-0" />
            <EditableText
              value={issue.slide1.evidenceBadge}
              onChange={(v) => setField('slide1.evidenceBadge', v)}
              editable={editable}
              className="text-[22px] font-semibold text-[#ECFDF5]"
            />
          </div>

          <EditableText
            as="p"
            value={issue.slide1.subtitle}
            onChange={(v) => setField('slide1.subtitle', v)}
            editable={editable}
            multiline
            className="text-[30px] font-normal text-[#E2E8F0] max-w-[900px]"
            style={{ lineHeight: 1.65 }}
          />

          <div className="grid grid-cols-2 gap-5 mt-2">
            <div className="p-6 rounded-2xl bg-[#131F42] border border-white/15 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-[#94A3B8] shrink-0" />
                <EditableText
                  value={issue.slide1.visibleInReportsLabel}
                  onChange={(v) => setField('slide1.visibleInReportsLabel', v)}
                  editable={editable}
                  className="text-[22px] font-bold text-[#CBD5E1]"
                />
              </div>
              <EditableText
                as="p"
                value={issue.slide1.visibleInReports}
                onChange={(v) => setField('slide1.visibleInReports', v)}
                editable={editable}
                multiline
                className="text-[23px] text-[#E2E8F0]"
                style={{ lineHeight: 1.6 }}
              />
            </div>

            <div
              className="p-6 rounded-2xl border flex flex-col gap-3"
              style={{ backgroundColor: 'rgba(185, 28, 28, 0.18)', borderColor: 'rgba(248, 113, 113, 0.45)' }}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-[#F87171] shrink-0" />
                <EditableText
                  value={issue.slide1.blindSpotRealityLabel}
                  onChange={(v) => setField('slide1.blindSpotRealityLabel', v)}
                  editable={editable}
                  className="text-[22px] font-bold text-[#FECACA]"
                />
              </div>
              <EditableText
                as="p"
                value={issue.slide1.blindSpotReality}
                onChange={(v) => setField('slide1.blindSpotReality', v)}
                editable={editable}
                multiline
                className="text-[23px] font-medium text-white"
                style={{ lineHeight: 1.6 }}
              />
            </div>
          </div>
        </div>

        {!hideNavigationCue && (
          <div className="flex items-center gap-3 mb-6 text-[#D97706] shrink-0">
            <EditableText
              value={issue.slide1.swipeCue}
              onChange={(v) => setField('slide1.swipeCue', v)}
              editable={editable}
              className="text-2xl font-semibold"
            />
            <ChevronLeft className="w-7 h-7" />
          </div>
        )}

        {renderSlideFooter()}
      </div>
    );
  }

  // SLIDE 2: THE BLIND SPOT (IVORY + CRIMSON)
  if (slideIndex === 1) {
    return (
      <div
        ref={slideRootRef}
        dir="rtl"
        className="w-[1080px] h-[1350px] flex flex-col p-[76px] text-start overflow-hidden"
        style={{ backgroundColor: '#F8F7F3', color: '#0F172A' }}
      >
        {renderSlideHeader()}

        <div ref={slideBodyRef} className="flex-1 flex flex-col justify-center gap-8 py-8" style={scaleStyle}>
          <EditableText
            value={issue.slide2.eyebrow}
            onChange={(v) => setField('slide2.eyebrow', v)}
            editable={editable}
            className="text-2xl font-bold text-[#B91C1C]"
          />

          <EditableText
            as="h2"
            value={issue.slide2.headline}
            onChange={(v) => setField('slide2.headline', v)}
            editable={editable}
            multiline
            className="text-[54px] font-bold text-[#0F172A]"
            style={{ lineHeight: 1.32 }}
          />

          <div className="grid grid-cols-1 gap-6 mt-2">
            <div className="p-8 rounded-2xl bg-white border border-[#0F172A]/10 shadow-sm">
              <EditableText
                value={issue.slide2.commonAssumptionLabel}
                onChange={(v) => setField('slide2.commonAssumptionLabel', v)}
                editable={editable}
                className="text-2xl font-bold text-[#475569] mb-3"
              />
              <EditableText
                as="p"
                value={issue.slide2.commonAssumption}
                onChange={(v) => setField('slide2.commonAssumption', v)}
                editable={editable}
                multiline
                className="text-[31px] text-[#475569]"
                style={{ lineHeight: 1.7 }}
              />
            </div>

            <div className="p-8 rounded-2xl border-s-8 border-[#B91C1C]" style={{ backgroundColor: '#FEF2F2' }}>
              <EditableText
                value={issue.slide2.blindSpotLabel}
                onChange={(v) => setField('slide2.blindSpotLabel', v)}
                editable={editable}
                className="text-2xl font-bold text-[#B91C1C] mb-3"
              />
              <EditableText
                as="p"
                value={issue.slide2.blindSpot}
                onChange={(v) => setField('slide2.blindSpot', v)}
                editable={editable}
                multiline
                className="text-[32px] font-semibold text-[#0F172A]"
                style={{ lineHeight: 1.7 }}
              />
            </div>
          </div>

          <div className="mt-2 p-6 rounded-xl bg-[#0B132B] text-white flex items-center gap-4">
            <span className="w-3 h-12 rounded-full bg-[#D97706] shrink-0" />
            <EditableText
              value={issue.slide2.callout}
              onChange={(v) => setField('slide2.callout', v)}
              editable={editable}
              multiline
              className="text-[28px] font-semibold text-[#F8F7F3]"
              style={{ lineHeight: 1.5 }}
            />
          </div>
        </div>

        {renderSlideFooter()}
      </div>
    );
  }

  // SLIDE 3: SAUDI CONTEXT (IVORY + NAVY/AMBER)
  if (slideIndex === 2) {
    return (
      <div
        ref={slideRootRef}
        dir="rtl"
        className="w-[1080px] h-[1350px] flex flex-col p-[72px] text-start overflow-hidden"
        style={{ backgroundColor: '#F8F7F3', color: '#0F172A' }}
      >
        {renderSlideHeader()}

        <div ref={slideBodyRef} className="flex-1 flex flex-col justify-center gap-6 py-6" style={scaleStyle}>
          <EditableText
            value={issue.slide3.eyebrow}
            onChange={(v) => setField('slide3.eyebrow', v)}
            editable={editable}
            className="text-2xl font-bold text-[#8A5E14]"
          />

          <EditableText
            as="h2"
            value={issue.slide3.headline}
            onChange={(v) => setField('slide3.headline', v)}
            editable={editable}
            multiline
            className="text-[48px] font-bold text-[#0F172A]"
            style={{ lineHeight: 1.32 }}
          />

          <div className="inline-flex self-start items-center gap-2.5 px-4 py-2 rounded-lg bg-[#ECEBE6] border border-[#0F172A]/12">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0B132B] shrink-0" />
            <EditableText
              value={issue.slide3.methodBadge}
              onChange={(v) => setField('slide3.methodBadge', v)}
              editable={editable}
              className="text-[21px] font-semibold text-[#0B132B]"
            />
          </div>

          <div className="p-8 rounded-2xl bg-[#0B132B] text-white flex items-center gap-8 shadow-md">
            <EditableText
              value={issue.slide3.kpiValue}
              onChange={(v) => setField('slide3.kpiValue', v)}
              editable={editable}
              className="text-[90px] font-bold text-[#D97706] shrink-0 leading-none"
            />
            <div className="h-24 w-px bg-white/20 shrink-0" />
            <EditableText
              as="p"
              value={issue.slide3.kpiLabel}
              onChange={(v) => setField('slide3.kpiLabel', v)}
              editable={editable}
              multiline
              className="text-[28px] font-medium text-[#F8F7F3]"
              style={{ lineHeight: 1.55 }}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            {issue.slide3.keyFindings.slice(0, 3).map((finding, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-[#0F172A]/10 shadow-sm flex flex-col gap-3"
              >
                <span className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#0F766E] border border-[#0F766E]/20 flex items-center justify-center text-xl font-bold">
                  <bdi dir="ltr">0{idx + 1}</bdi>
                </span>
                <EditableText
                  as="p"
                  value={finding}
                  onChange={(v) => setField(`slide3.keyFindings[${idx}]`, v)}
                  editable={editable}
                  multiline
                  className="text-[21px] font-medium text-[#0F172A]"
                  style={{ lineHeight: 1.6 }}
                />
              </div>
            ))}
          </div>

          <EditableText
            as="p"
            value={issue.slide3.body}
            onChange={(v) => setField('slide3.body', v)}
            editable={editable}
            multiline
            className="text-[25px] text-[#475569]"
            style={{ lineHeight: 1.65 }}
          />

          <div className="inline-flex self-start items-center gap-3 px-5 py-2.5 rounded-xl bg-white border border-[#0F172A]/10">
            <span className="w-3 h-3 rounded-full bg-[#0F766E]" />
            <EditableText
              value={issue.slide3.contextNote}
              onChange={(v) => setField('slide3.contextNote', v)}
              editable={editable}
              className="text-xl font-medium text-[#475569]"
            />
          </div>
        </div>

        {renderSlideFooter()}
      </div>
    );
  }

  // SLIDE 4: VISUAL DIAGNOSIS (5 DYNAMIC TEMPLATES)
  if (slideIndex === 3) {
    const { template, leftTitle, leftItems, rightTitle, rightItems, cards } = issue.slide4;

    return (
      <div
        ref={slideRootRef}
        dir="rtl"
        className="w-[1080px] h-[1350px] flex flex-col p-[76px] text-start overflow-hidden"
        style={{ backgroundColor: '#F8F7F3', color: '#0F172A' }}
      >
        {renderSlideHeader()}

        <div ref={slideBodyRef} className="flex-1 flex flex-col justify-center gap-8 py-6" style={scaleStyle}>
          <EditableText
            value={issue.slide4.eyebrow}
            onChange={(v) => setField('slide4.eyebrow', v)}
            editable={editable}
            className="text-2xl font-bold text-[#0F766E]"
          />

          <EditableText
            as="h2"
            value={issue.slide4.headline}
            onChange={(v) => setField('slide4.headline', v)}
            editable={editable}
            multiline
            className="text-[50px] font-bold text-[#0F172A]"
            style={{ lineHeight: 1.32 }}
          />

          {template === 'comparison-matrix' && (
            <div className="grid grid-cols-2 gap-6 mt-2">
              <div className="p-8 rounded-2xl bg-[#FEF2F2] border-t-8 border-[#B91C1C] flex flex-col gap-6">
                <EditableText
                  value={leftTitle}
                  onChange={(v) => setField('slide4.leftTitle', v)}
                  editable={editable}
                  className="text-[30px] font-bold text-[#B91C1C]"
                />
                <div className="flex flex-col gap-5">
                  {leftItems.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="w-3 h-3 rounded-full bg-[#B91C1C] mt-3.5 shrink-0" />
                      <EditableText
                        value={item}
                        onChange={(v) => setField(`slide4.leftItems[${idx}]`, v)}
                        editable={editable}
                        multiline
                        className="text-[26px] text-[#0F172A]"
                        style={{ lineHeight: 1.65 }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-[#ECFDF5] border-t-8 border-[#0F766E] flex flex-col gap-6">
                <EditableText
                  value={rightTitle}
                  onChange={(v) => setField('slide4.rightTitle', v)}
                  editable={editable}
                  className="text-[30px] font-bold text-[#0F766E]"
                />
                <div className="flex flex-col gap-5">
                  {rightItems.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="w-3 h-3 rounded-full bg-[#0F766E] mt-3.5 shrink-0" />
                      <EditableText
                        value={item}
                        onChange={(v) => setField(`slide4.rightItems[${idx}]`, v)}
                        editable={editable}
                        multiline
                        className="text-[26px] text-[#0F172A] font-medium"
                        style={{ lineHeight: 1.65 }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {template === 'iceberg' && (
            <div className="flex flex-col gap-4 mt-2">
              <div className="p-7 rounded-2xl bg-white border-2 border-[#0F172A]/10">
                <div className="flex items-center justify-between mb-4">
                  <EditableText
                    value={leftTitle}
                    onChange={(v) => setField('slide4.leftTitle', v)}
                    editable={editable}
                    className="text-[28px] font-bold text-[#475569]"
                  />
                  <span className="px-4 py-1 rounded-full bg-[#ECEBE6] text-[#475569] text-xl font-semibold">
                    فوق السطح
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {leftItems.slice(0, 2).map((item, idx) => (
                    <EditableText
                      key={idx}
                      value={`• ${item}`}
                      onChange={(v) => setField(`slide4.leftItems[${idx}]`, v.replace(/^•\s*/, ''))}
                      editable={editable}
                      className="text-[26px] text-[#475569]"
                      style={{ lineHeight: 1.6 }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 px-2">
                <div className="h-1 flex-1 bg-[#D97706]" />
                <span className="text-xl font-bold text-[#8A5E14]">خط الرؤية التنظيمي</span>
                <div className="h-1 flex-1 bg-[#D97706]" />
              </div>

              <div className="p-8 rounded-2xl bg-[#0B132B] text-white">
                <div className="flex items-center justify-between mb-5">
                  <EditableText
                    value={rightTitle}
                    onChange={(v) => setField('slide4.rightTitle', v)}
                    editable={editable}
                    className="text-[30px] font-bold text-[#D97706]"
                  />
                  <span className="px-4 py-1 rounded-full bg-[#131F42] text-[#F8F7F3] text-xl font-semibold">
                    الجذور الخفية
                  </span>
                </div>
                <div className="flex flex-col gap-4">
                  {rightItems.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="w-3 h-3 rounded-full bg-[#D97706] mt-3.5 shrink-0" />
                      <EditableText
                        value={item}
                        onChange={(v) => setField(`slide4.rightItems[${idx}]`, v)}
                        editable={editable}
                        multiline
                        className="text-[27px] text-[#F8F7F3]"
                        style={{ lineHeight: 1.6 }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {template === 'triad-breakdown' && (
            <div className="grid grid-cols-3 gap-6 mt-4">
              {cards.slice(0, 3).map((card, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-2xl bg-white border border-[#0F172A]/10 shadow-sm flex flex-col gap-5"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#0B132B] text-[#D97706] flex items-center justify-center text-3xl font-bold">
                    <bdi dir="ltr">0{idx + 1}</bdi>
                  </div>
                  <EditableText
                    value={card.title}
                    onChange={(v) => setField(`slide4.cards[${idx}].title`, v)}
                    editable={editable}
                    className="text-[29px] font-bold text-[#0F172A]"
                    style={{ lineHeight: 1.35 }}
                  />
                  <EditableText
                    value={card.description}
                    onChange={(v) => setField(`slide4.cards[${idx}].description`, v)}
                    editable={editable}
                    multiline
                    className="text-[24px] text-[#475569]"
                    style={{ lineHeight: 1.7 }}
                  />
                </div>
              ))}
            </div>
          )}

          {template === 'step-pathway' && (
            <div className="flex flex-col gap-5 mt-2">
              {cards.slice(0, 4).map((card, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-[#0F172A]/10 flex items-center gap-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#0B132B] text-white flex items-center justify-center text-2xl font-bold shrink-0">
                    <bdi dir="ltr">{idx + 1}</bdi>
                  </div>
                  <div className="flex-1">
                    <EditableText
                      value={card.title}
                      onChange={(v) => setField(`slide4.cards[${idx}].title`, v)}
                      editable={editable}
                      className="text-[28px] font-bold text-[#0F172A] mb-1"
                    />
                    <EditableText
                      value={card.description}
                      onChange={(v) => setField(`slide4.cards[${idx}].description`, v)}
                      editable={editable}
                      className="text-[24px] text-[#475569]"
                      style={{ lineHeight: 1.55 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {template === 'qualitative-themes' && (
            <div className="flex flex-col gap-5 mt-1">
              <div className="inline-flex self-start items-center gap-2.5 px-4 py-2 rounded-xl bg-[#D97706]/15 border border-[#D97706]/40 text-[#8A5E14] text-xl font-bold">
                <span>دراسة نوعية — لفهم العمق السياقي لا التعميم الإحصائي</span>
              </div>
              <div className="grid grid-cols-2 gap-5">
                {cards.slice(0, 4).map((card, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white border border-[#0F172A]/10 border-s-8 border-s-[#0B132B] shadow-sm flex flex-col gap-2.5"
                  >
                    <EditableText
                      value={card.title}
                      onChange={(v) => setField(`slide4.cards[${idx}].title`, v)}
                      editable={editable}
                      className="text-[26px] font-bold text-[#0B132B]"
                      style={{ lineHeight: 1.35 }}
                    />
                    <EditableText
                      value={card.description}
                      onChange={(v) => setField(`slide4.cards[${idx}].description`, v)}
                      editable={editable}
                      multiline
                      className="text-[23px] text-[#475569]"
                      style={{ lineHeight: 1.6 }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {renderSlideFooter()}
      </div>
    );
  }

  // SLIDE 5: DATA CHART (3 PURE HTML/CSS RTL-COMPATIBLE CHARTS)
  if (slideIndex === 4) {
    const { chartType, chartTitle, data, insight, source } = issue.slide5;
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const totalVal = data.reduce((sum, d) => sum + d.value, 0) || 1;

    return (
      <div
        ref={slideRootRef}
        dir="rtl"
        className="w-[1080px] h-[1350px] flex flex-col p-[76px] text-start overflow-hidden"
        style={{ backgroundColor: '#F8F7F3', color: '#0F172A' }}
      >
        {renderSlideHeader()}

        <div ref={slideBodyRef} className="flex-1 flex flex-col justify-center gap-7 py-6" style={scaleStyle}>
          <EditableText
            value={issue.slide5.eyebrow}
            onChange={(v) => setField('slide5.eyebrow', v)}
            editable={editable}
            className="text-2xl font-bold text-[#0B132B]"
          />

          <EditableText
            as="h2"
            value={issue.slide5.headline}
            onChange={(v) => setField('slide5.headline', v)}
            editable={editable}
            multiline
            className="text-[48px] font-bold text-[#0F172A]"
            style={{ lineHeight: 1.32 }}
          />

          <div className="p-8 rounded-2xl bg-white border border-[#0F172A]/10 shadow-sm flex flex-col gap-6">
            <EditableText
              value={chartTitle}
              onChange={(v) => setField('slide5.chartTitle', v)}
              editable={editable}
              className="text-[26px] font-bold text-[#475569]"
            />

            {chartType === 'horizontal-bars' && (
              <div className="flex flex-col gap-6">
                {data.map((item, idx) => {
                  const pct = Math.min(100, Math.round((item.value / maxVal) * 100));
                  const barColor = CHART_COLOR_MAP[item.color || (item.highlight ? 'emerald' : 'navy')];
                  return (
                    <div key={idx} className="flex flex-col gap-2">
                      <div className="flex items-center justify-between text-[24px] font-semibold">
                        <EditableText
                          value={item.label}
                          onChange={(v) => setField(`slide5.data[${idx}].label`, v)}
                          editable={editable}
                          className="text-[#0F172A]"
                        />
                        <span style={{ color: barColor }} className="font-bold">
                          <bdi dir="ltr">{item.value}{item.unit || '%'}</bdi>
                        </span>
                      </div>
                      <div className="w-full h-9 rounded-lg bg-[#ECEBE6] overflow-hidden">
                        <div
                          className="h-full rounded-lg transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: barColor }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {chartType === 'stacked-bar' && (
              <div className="flex flex-col gap-8 py-4">
                <div className="w-full h-24 rounded-xl overflow-hidden flex shadow-inner">
                  {data.map((item, idx) => {
                    const pct = (item.value / totalVal) * 100;
                    const barColor = CHART_COLOR_MAP[item.color || 'navy'];
                    return (
                      <div
                        key={idx}
                        className="h-full flex items-center justify-center text-white font-bold text-2xl px-2"
                        style={{ width: `${pct}%`, backgroundColor: barColor }}
                      >
                        {pct >= 12 && <bdi dir="ltr">{Math.round(pct)}%</bdi>}
                      </div>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {data.map((item, idx) => {
                    const barColor = CHART_COLOR_MAP[item.color || 'navy'];
                    return (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F7F3]">
                        <span className="w-5 h-5 rounded-md shrink-0" style={{ backgroundColor: barColor }} />
                        <span className="text-[22px] font-medium text-[#0F172A] flex-1">
                          <BidiText text={item.label} />
                        </span>
                        <span className="text-[22px] font-bold" style={{ color: barColor }}>
                          <bdi dir="ltr">{item.value}{item.unit || '%'}</bdi>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {chartType === 'vertical-timeline' && (
              <div className="flex items-end justify-around gap-6 h-[340px] pt-8 pb-2 border-b-2 border-[#0F172A]/15">
                {data.map((item, idx) => {
                  const pct = Math.max(15, Math.round((item.value / maxVal) * 100));
                  const barColor = CHART_COLOR_MAP[item.color || (item.highlight ? 'emerald' : 'navy')];
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end gap-3">
                      <span className="text-[26px] font-bold" style={{ color: barColor }}>
                        <bdi dir="ltr">{item.value}{item.unit || '%'}</bdi>
                      </span>
                      <div
                        className="w-24 rounded-t-xl transition-all duration-300"
                        style={{ height: `${pct}%`, backgroundColor: barColor }}
                      />
                      <span className="text-[20px] font-semibold text-[#0F172A] text-center leading-snug h-14 flex items-center">
                        <BidiText text={item.label} />
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="p-6 rounded-2xl bg-[#ECFDF5] border-s-8 border-[#0F766E]">
            <EditableText
              value={insight}
              onChange={(v) => setField('slide5.insight', v)}
              editable={editable}
              multiline
              className="text-[27px] font-semibold text-[#0F172A]"
              style={{ lineHeight: 1.6 }}
            />
          </div>

          <EditableText
            value={source}
            onChange={(v) => setField('slide5.source', v)}
            editable={editable}
            className="text-[20px] text-[#475569]"
          />
        </div>

        {renderSlideFooter()}
      </div>
    );
  }

  // SLIDE 6: EXECUTIVE RECOMMENDATIONS (IVORY + EMERALD)
  if (slideIndex === 5) {
    return (
      <div
        ref={slideRootRef}
        dir="rtl"
        className="w-[1080px] h-[1350px] flex flex-col p-[72px] text-start overflow-hidden"
        style={{ backgroundColor: '#F8F7F3', color: '#0F172A' }}
      >
        {renderSlideHeader()}

        <div ref={slideBodyRef} className="flex-1 flex flex-col justify-center gap-6 py-5" style={scaleStyle}>
          <EditableText
            value={issue.slide6.eyebrow}
            onChange={(v) => setField('slide6.eyebrow', v)}
            editable={editable}
            className="text-2xl font-bold text-[#0F766E]"
          />

          <EditableText
            as="h2"
            value={issue.slide6.headline}
            onChange={(v) => setField('slide6.headline', v)}
            editable={editable}
            multiline
            className="text-[48px] font-bold text-[#0F172A]"
            style={{ lineHeight: 1.32 }}
          />

          <div className="flex flex-col gap-5 mt-1">
            {issue.slide6.recommendations.map((rec, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-[#0F766E]/20 shadow-sm flex items-start gap-5"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] text-[#0F766E] border border-[#0F766E]/25 flex items-center justify-center text-2xl font-bold shrink-0">
                  <bdi dir="ltr">0{idx + 1}</bdi>
                </div>
                <div className="flex-1 flex flex-col gap-1.5">
                  <EditableText
                    value={rec.title}
                    onChange={(v) => setField(`slide6.recommendations[${idx}].title`, v)}
                    editable={editable}
                    className="text-[28px] font-bold text-[#0F766E]"
                    style={{ lineHeight: 1.35 }}
                  />
                  <EditableText
                    value={rec.action}
                    onChange={(v) => setField(`slide6.recommendations[${idx}].action`, v)}
                    editable={editable}
                    multiline
                    className="text-[25px] text-[#0F172A]"
                    style={{ lineHeight: 1.6 }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 p-6 rounded-2xl bg-[#0B132B] text-white border-s-8 border-[#D97706] flex flex-col gap-2">
            <EditableText
              value={issue.slide6.roiLabel}
              onChange={(v) => setField('slide6.roiLabel', v)}
              editable={editable}
              className="text-[22px] font-bold text-[#D97706]"
            />
            <EditableText
              as="p"
              value={issue.slide6.roiStatement}
              onChange={(v) => setField('slide6.roiStatement', v)}
              editable={editable}
              multiline
              className="text-[24px] font-medium text-[#F8F7F3]"
              style={{ lineHeight: 1.6 }}
            />
          </div>
        </div>

        {renderSlideFooter()}
      </div>
    );
  }

  // SLIDE 7: CLOSING & CTA (NAVY)
  const closingMode = issue.slide7.closingMode || 'standard';
  return (
    <div
      ref={slideRootRef}
      dir="rtl"
      className="w-[1080px] h-[1350px] flex flex-col p-[72px] text-start relative overflow-hidden"
      style={{ backgroundColor: '#0B132B', color: '#F8F7F3' }}
    >
      {renderSlideHeader()}

      <div ref={slideBodyRef} className="flex-1 flex flex-col justify-center gap-6 py-5" style={scaleStyle}>
        <EditableText
          value={issue.slide7.eyebrow}
          onChange={(v) => setField('slide7.eyebrow', v)}
          editable={editable}
          className="text-2xl font-bold text-[#D97706]"
        />

        <div className="p-7 rounded-3xl bg-[#131F42] border border-white/10">
          <EditableText
            as="h2"
            value={`«${issue.slide7.quote}»`}
            onChange={(v) => setField('slide7.quote', v.replace(/^[«"]|[»"]$/g, ''))}
            editable={editable}
            multiline
            className="text-[38px] font-bold text-white"
            style={{ lineHeight: 1.4 }}
          />
        </div>

        <div className="p-7 rounded-3xl bg-[#F8F7F3] text-[#0F172A] flex flex-col gap-2.5">
          <EditableText
            value={issue.slide7.ctaLabel}
            onChange={(v) => setField('slide7.ctaLabel', v)}
            editable={editable}
            className="text-2xl font-bold text-[#0F766E]"
          />
          <EditableText
            as="p"
            value={issue.slide7.discussionQuestion}
            onChange={(v) => setField('slide7.discussionQuestion', v)}
            editable={editable}
            multiline
            className="text-[29px] font-bold text-[#0B132B]"
            style={{ lineHeight: 1.5 }}
          />
        </div>

        {closingMode === 'community-voice' && (
          <div className="p-6 rounded-2xl bg-[#131F42] border border-[#D97706]/50 flex flex-col gap-2">
            <span className="text-[20px] font-bold text-[#D97706]">صوت مجتمع SWWC • نتائج الاستطلاع السابق</span>
            <EditableText
              value={issue.slide7.communityVoiceHeadline || ''}
              onChange={(v) => setField('slide7.communityVoiceHeadline', v)}
              editable={editable}
              multiline
              className="text-[23px] font-bold text-white"
              style={{ lineHeight: 1.45 }}
            />
            <EditableText
              value={issue.slide7.communityVoiceInsight || ''}
              onChange={(v) => setField('slide7.communityVoiceInsight', v)}
              editable={editable}
              multiline
              className="text-[20px] text-[#CBD5E1]"
              style={{ lineHeight: 1.5 }}
            />
          </div>
        )}

        {closingMode === 'guest-expert' && (
          <div className="p-6 rounded-2xl bg-[#131F42] border border-[#0F766E]/60 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <EditableText
                value={issue.slide7.guestExpertName || 'خبير ضيف'}
                onChange={(v) => setField('slide7.guestExpertName', v)}
                editable={editable}
                className="text-[22px] font-bold text-[#D97706]"
              />
              <EditableText
                value={issue.slide7.guestExpertRole || ''}
                onChange={(v) => setField('slide7.guestExpertRole', v)}
                editable={editable}
                className="text-[19px] text-[#CBD5E1]"
              />
            </div>
            <EditableText
              value={`«${issue.slide7.guestExpertQuote || ''}»`}
              onChange={(v) => setField('slide7.guestExpertQuote', v.replace(/^[«"]|[»"]$/g, ''))}
              editable={editable}
              multiline
              className="text-[22px] font-medium text-white"
              style={{ lineHeight: 1.5 }}
            />
          </div>
        )}

        <div className="p-5 rounded-2xl bg-[#131F42]/85 border border-white/15 flex flex-col gap-1.5">
          <EditableText
            value={issue.slide7.referenceLabel}
            onChange={(v) => setField('slide7.referenceLabel', v)}
            editable={editable}
            className="text-[19px] font-bold text-[#D97706]"
          />
          <EditableText
            as="p"
            value={issue.slide7.referenceText}
            onChange={(v) => setField('slide7.referenceText', v)}
            editable={editable}
            multiline
            className="text-[19px] text-[#CBD5E1]"
            style={{ lineHeight: 1.55 }}
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <EditableText
            value={issue.slide7.attribution}
            onChange={(v) => setField('slide7.attribution', v)}
            editable={editable}
            className="text-2xl text-[#CBD5E1]"
          />
          <SWWCLogo variant="dark" size="lg" />
        </div>
      </div>

      {renderSlideFooter()}
    </div>
  );
};

// ============================================================================
// 8. WHATSAPP EXECUTIVE SUMMARY CARD (1080 x 1350)
// ============================================================================

interface WhatsAppCardCanvasProps {
  issue: IssueData;
  editable: boolean;
  setField: SetFieldFn;
}

const WhatsAppCardCanvas: React.FC<WhatsAppCardCanvasProps> = ({ issue, editable, setField }) => {
  const { whatsappSummary } = issue;
  return (
    <div
      dir="rtl"
      className="w-[1080px] h-[1350px] flex flex-col p-[68px] text-start"
      style={{ backgroundColor: '#F8F7F3', color: '#0F172A' }}
    >
      <div className="flex items-center justify-between pb-5 border-b-2 border-[#0B132B]/15">
        <div className="flex items-center gap-4">
          <span className="px-5 py-2 rounded-xl bg-[#0B132B] text-white text-2xl font-bold">
            <BidiText text={`ملخص تنفيذي ${issue.issueNumber}`} />
          </span>
          <span className="text-2xl font-medium text-[#475569]">{issue.seriesTag}</span>
        </div>
        <SWWCLogo variant="light" size="lg" />
      </div>

      <div className="flex-1 flex flex-col justify-center gap-5 py-5">
        <EditableText
          as="h1"
          value={whatsappSummary.headline}
          onChange={(v) => setField('whatsappSummary.headline', v)}
          editable={editable}
          multiline
          className="text-[46px] font-bold text-[#0B132B]"
          style={{ lineHeight: 1.32 }}
        />

        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-5 p-6 rounded-2xl bg-[#0B132B] text-white flex flex-col justify-center gap-2.5">
            <EditableText
              value={whatsappSummary.keyStat}
              onChange={(v) => setField('whatsappSummary.keyStat', v)}
              editable={editable}
              className="text-[76px] font-bold text-[#D97706] leading-none"
            />
            <EditableText
              value={whatsappSummary.keyStatLabel}
              onChange={(v) => setField('whatsappSummary.keyStatLabel', v)}
              editable={editable}
              multiline
              className="text-[22px] text-[#E2E8F0]"
              style={{ lineHeight: 1.5 }}
            />
          </div>
          <div className="col-span-7 p-6 rounded-2xl bg-[#FEF2F2] border-s-8 border-[#B91C1C] flex flex-col justify-center gap-2.5">
            <span className="text-2xl font-bold text-[#B91C1C]">النقطة العمياء</span>
            <EditableText
              value={whatsappSummary.blindSpotSummary}
              onChange={(v) => setField('whatsappSummary.blindSpotSummary', v)}
              editable={editable}
              multiline
              className="text-[25px] font-semibold text-[#0F172A]"
              style={{ lineHeight: 1.6 }}
            />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#0F766E]/25 flex flex-col gap-4">
          <span className="text-2xl font-bold text-[#0F766E]">ثلاث خطوات تنفيذية فورية</span>
          {whatsappSummary.threeTakeaways.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3.5">
              <span className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#0F766E] font-bold text-xl flex items-center justify-center shrink-0">
                <bdi dir="ltr">{idx + 1}</bdi>
              </span>
              <EditableText
                value={item}
                onChange={(v) => setField(`whatsappSummary.threeTakeaways[${idx}]`, v)}
                editable={editable}
                multiline
                className="text-[24px] text-[#0F172A] font-medium"
                style={{ lineHeight: 1.55 }}
              />
            </div>
          ))}
        </div>

        <div className="p-5 rounded-2xl bg-[#ECFDF5] border-s-8 border-[#0F766E] flex flex-col gap-1.5">
          <EditableText
            value={whatsappSummary.saudiContextLabel}
            onChange={(v) => setField('whatsappSummary.saudiContextLabel', v)}
            editable={editable}
            className="text-[21px] font-bold text-[#0F766E]"
          />
          <EditableText
            as="p"
            value={whatsappSummary.saudiContext}
            onChange={(v) => setField('whatsappSummary.saudiContext', v)}
            editable={editable}
            multiline
            className="text-[22px] text-[#0F172A] font-medium"
            style={{ lineHeight: 1.55 }}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-4 border-t border-[#0F172A]/10">
        <EditableText
          value={whatsappSummary.reference}
          onChange={(v) => setField('whatsappSummary.reference', v)}
          editable={editable}
          className="text-[18px] text-[#475569]"
        />
        <div className="flex items-center justify-between">
          <EditableText
            value={whatsappSummary.footerNote}
            onChange={(v) => setField('whatsappSummary.footerNote', v)}
            editable={editable}
            className="text-xl font-medium text-[#475569]"
          />
          <span className="text-xl font-semibold text-[#0F766E]">جاهز للمشاركة التنفيذية عبر WhatsApp</span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 9. AI ISSUE GENERATOR MODAL (SECURE BACKEND PROXY: POST /api/generate)
// ============================================================================

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  nextIssueNumber: string;
  onGenerated: (newIssue: IssueData) => void;
}

const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({
  isOpen,
  onClose,
  nextIssueNumber,
  onGenerated
}) => {
  const [topic, setTopic] = useState('');
  const [studySummary, setStudySummary] = useState('');
  const [studyType, setStudyType] = useState<StudyMethodology>('prisma');
  const [slide4Template, setSlide4Template] = useState<Slide4Template>('comparison-matrix');
  const [slide5ChartType, setSlide5ChartType] = useState<Slide5ChartType>('horizontal-bars');
  const [appSecret, setAppSecret] = useState<string>(() => {
    try {
      return sessionStorage.getItem(APP_SECRET_SESSION_KEY) || '';
    } catch {
      return '';
    }
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTopic = topic.trim();
    const trimmedSummary = studySummary.trim();
    const trimmedSecret = appSecret.trim();

    if (!trimmedTopic) {
      setErrorMsg('يرجى إدخال عنوان أو فكرة العدد أولاً.');
      return;
    }
    if (trimmedTopic.length > 200) {
      setErrorMsg('عنوان العدد يجب ألا يتجاوز 200 حرف.');
      return;
    }
    if (trimmedSummary.length > 4000) {
      setErrorMsg('ملخص الدراسة يجب ألا يتجاوز 4000 حرف.');
      return;
    }

    try {
      if (trimmedSecret) {
        sessionStorage.setItem(APP_SECRET_SESSION_KEY, trimmedSecret);
      }
    } catch {
      // ignore sessionStorage errors
    }

    setIsGenerating(true);
    setErrorMsg(null);

    const requestBody = {
      topic: trimmedTopic,
      studySummary: trimmedSummary,
      studyType,
      slide4Template,
      slide5ChartType,
      nextIssueNumber
    };

    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };
    if (trimmedSecret) {
      headers['x-app-secret'] = trimmedSecret;
    }

    let lastError: Error | null = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch('/api/generate', {
          method: 'POST',
          headers,
          body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
          const errJson = await response.json().catch(() => null);
          const msg = errJson?.error || `HTTP ${response.status}`;
          throw new Error(msg);
        }

        const result = await response.json();
        const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) throw new Error('لم يُرجع النموذج محتوى صالحاً.');

        const parsed = JSON.parse(rawText);
        const validColors: ChartColor[] = ['navy', 'emerald', 'amber', 'crimson'];

        const normalizedBase: Omit<IssueData, 'originalSnapshot' | 'isModified'> = hydrateIssue({
          id: `issue-${Date.now()}`,
          issueNumber: nextIssueNumber,
          title: parsed.title || trimmedTopic,
          subtitle: parsed.subtitle || '',
          seriesTag: 'سلسلة النقطة العمياء',
          studyType,
          createdAt: new Date().toISOString(),
          slide1: parsed.slide1,
          slide2: parsed.slide2,
          slide3: parsed.slide3,
          slide4: {
            ...parsed.slide4,
            template: slide4Template
          },
          slide5: {
            ...parsed.slide5,
            chartType: slide5ChartType,
            data: (parsed.slide5?.data || []).map((d: ChartDataPoint, i: number) => ({
              label: d.label,
              value: Number(d.value) || 0,
              unit: d.unit || '%',
              color: validColors.includes(d.color as ChartColor)
                ? (d.color as ChartColor)
                : i === 0
                ? 'emerald'
                : i === (parsed.slide5?.data?.length || 1) - 1
                ? 'crimson'
                : 'navy'
            }))
          },
          slide6: parsed.slide6,
          slide7: parsed.slide7,
          whatsappSummary: parsed.whatsappSummary,
          publishingKit: parsed.publishingKit
        });

        const fullIssue: IssueData = {
          ...normalizedBase,
          isModified: false,
          originalSnapshot: JSON.stringify(normalizedBase)
        };

        onGenerated(fullIssue);
        setTopic('');
        setStudySummary('');
        setIsGenerating(false);
        onClose();
        return;
      } catch (err) {
        lastError = err instanceof Error ? err : new Error('حدث خطأ غير متوقع');
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, Math.pow(2, attempt) * 1000));
        }
      }
    }

    setErrorMsg(
      `تعذّر توليد العدد حالياً (${lastError?.message || 'خطأ اتصال'}). يرجى التأكد من تفعيل نقطة النهاية /api/generate ورمز الحماية.`
    );
    setIsGenerating(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/15 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0B132B] text-white">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#D97706]" />
            <h2 className="text-lg font-bold">توليد عدد جديد بالذكاء الاصطناعي</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-xs font-semibold">
              <bdi dir="ltr">{nextIssueNumber}</bdi>
            </span>
          </div>
          <button
            onClick={onClose}
            disabled={isGenerating}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleGenerate} className="p-6 flex flex-col gap-5">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#B91C1C]/30 text-[#B91C1C] text-sm flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-[#0F172A]">عنوان أو فكرة العدد</label>
              <span className="text-xs text-[#475569]">
                <bdi dir="ltr">{topic.length} / 200</bdi>
              </span>
            </div>
            <input
              type="text"
              required
              maxLength={200}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="مثال: فخ الحضور الصوري وتآكل الثقة في العمل الهجين"
              className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-[#0F172A]">
                ملخص الدراسة أو الأرقام والإحصائيات (اختياري)
              </label>
              <span className="text-xs text-[#475569]">
                <bdi dir="ltr">{studySummary.length} / 4000</bdi>
              </span>
            </div>
            <textarea
              rows={4}
              maxLength={4000}
              value={studySummary}
              onChange={(e) => setStudySummary(e.target.value)}
              placeholder="الصق هنا أبرز نتائج الدراسة أو النسب المئوية التي ترغب في بنائها داخل الشرائح والمخطط البياني..."
              className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-[#0F172A]">المنهجية العلمية</label>
              <select
                value={studyType}
                onChange={(e) => {
                  const nextType = e.target.value as StudyMethodology;
                  setStudyType(nextType);
                  if (nextType === 'qualitative') setSlide4Template('qualitative-themes');
                }}
                className="rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:outline-none"
              >
                <option value="prisma">مراجعة منهجية (PRISMA)</option>
                <option value="qualitative">دراسة نوعية (Qualitative)</option>
                <option value="survey">مسح ومقارنة معيارية</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-[#0F172A]">قالب الشريحة 4</label>
              <select
                value={slide4Template}
                onChange={(e) => setSlide4Template(e.target.value as Slide4Template)}
                className="rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:outline-none"
              >
                <option value="comparison-matrix">مصفوفة مقارنة عمودين</option>
                <option value="qualitative-themes">خريطة محاور نوعية (4 محاور)</option>
                <option value="iceberg">جبل جليد (ظاهر وخفي)</option>
                <option value="triad-breakdown">تفكيك ثلاثي</option>
                <option value="step-pathway">مسار خطوات متسلسلة</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-[#0F172A]">قالب الرسم البياني (5)</label>
              <select
                value={slide5ChartType}
                onChange={(e) => setSlide5ChartType(e.target.value as Slide5ChartType)}
                className="rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:outline-none"
              >
                <option value="horizontal-bars">أعمدة أفقية مقارنة</option>
                <option value="stacked-bar">شريط نسبي مكدّس</option>
                <option value="vertical-timeline">أعمدة رأسية زمنية</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#475569]">
              <BidiText text="رمز الوصول السري للخادم (x-app-secret) — يُحفظ للجلسة فقط" />
            </label>
            <input
              type="password"
              dir="ltr"
              value={appSecret}
              onChange={(e) => setAppSecret(e.target.value)}
              placeholder="APP_SHARED_SECRET"
              className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-2 text-xs text-[#0F172A] text-start focus:border-[#0B132B] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#0F172A]/10">
            <button
              type="button"
              onClick={onClose}
              disabled={isGenerating}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] hover:bg-[#ECEBE6] transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isGenerating}
              className="px-6 py-2.5 rounded-xl bg-[#0B132B] text-white text-sm font-semibold hover:bg-[#131F42] disabled:opacity-60 transition-colors flex items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#D97706]" />
                  <span>جارٍ صياغة العدد بالكامل...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#D97706]" />
                  <span>توليد العدد الآن</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ============================================================================
// 10. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  useEffect(() => {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';

    if (!document.getElementById('ibm-plex-arabic-font')) {
      const link = document.createElement('link');
      link.id = 'ibm-plex-arabic-font';
      link.rel = 'stylesheet';
      link.crossOrigin = 'anonymous';
      link.href = IBM_PLEX_ARABIC_CSS_URL;
      document.head.appendChild(link);
    }

    if (!document.getElementById('swwc-rtl-rules')) {
      const style = document.createElement('style');
      style.id = 'swwc-rtl-rules';
      style.textContent = `
        html, body {
          font-family: 'IBM Plex Sans Arabic', system-ui, -apple-system, sans-serif;
          letter-spacing: 0 !important;
          text-transform: none !important;
          background-color: #ECEBE6;
          color: #0F172A;
        }
        * {
          letter-spacing: 0 !important;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const [issues, setIssues] = useState<IssueData[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hydrated = parsed.map((item) => hydrateIssue(item));
          const existingIds = new Set(hydrated.map((i) => i.id));
          const missingPresets = createPresetLibrary().filter((p) => !existingIds.has(p.id));
          return [...hydrated, ...missingPresets];
        }
      }
    } catch {
      // fallback to preset library
    }
    return createPresetLibrary();
  });

  const [impactLogs, setImpactLogs] = useState<ImpactLog[]>(() => {
    try {
      const saved = localStorage.getItem(IMPACT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return createDefaultImpactLogs();
  });

  const [checklistStates, setChecklistStates] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === PRE_PUBLISH_CHECKLIST.length) return parsed;
      }
    } catch {
      // ignore
    }
    return PRE_PUBLISH_CHECKLIST.map(() => false);
  });

  const [ramadanMode, setRamadanMode] = useState<boolean>(false);
  const [newLogForm, setNewLogForm] = useState({
    issueNumber: '#04',
    topic: '',
    impressions: 3500,
    saves: 120,
    completionRate: 70,
    deepComments: 22,
    vipCount: 15,
    vipSector: 'جهات حكومية وشبه حكومية',
    pollVotes: 160,
    pollWinner: ''
  });
  const [selectedLoopLogId, setSelectedLoopLogId] = useState<string>('');

  const [activeIssueId, setActiveIssueId] = useState<string>(() => issues[0]?.id || '');
  const [viewMode, setViewMode] = useState<'slides' | 'summary' | 'kit' | 'impact'>('slides');
  const [slideLayout, setSlideLayout] = useState<'carousel' | 'grid'>('carousel');
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [mobilePreview, setMobilePreview] = useState<boolean>(false);
  const [editMode, setEditMode] = useState<boolean>(false);
  const [exportMenuOpen, setExportMenuOpen] = useState<boolean>(false);
  const [aiModalOpen, setAiModalOpen] = useState<boolean>(false);
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [history, setHistory] = useState<{ past: IssueData[]; future: IssueData[] }>({
    past: [],
    future: []
  });

  const [deleteConfirmIssue, setDeleteConfirmIssue] = useState<IssueData | null>(null);
  const [isSlideOverflowing, setIsSlideOverflowing] = useState<boolean>(false);

  const [exportSelectModal, setExportSelectModal] = useState<'pdf' | 'zip' | null>(null);
  const [selectedExportSlides, setSelectedExportSlides] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [includeWhatsAppInZip, setIncludeWhatsAppInZip] = useState<boolean>(true);
  const [exportQuality, setExportQuality] = useState<ExportQuality>(2);

  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<{ label: string; percent: number } | null>(null);
  const [captureTarget, setCaptureTarget] = useState<{ type: 'slide' | 'whatsapp'; slideIndex?: number } | null>(
    null
  );

  const captureContainerRef = useRef<HTMLDivElement>(null);
  const jsonInputRef = useRef<HTMLInputElement>(null);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
    } catch {
      // ignore quota errors
    }
  }, [issues]);

  useEffect(() => {
    try {
      localStorage.setItem(IMPACT_STORAGE_KEY, JSON.stringify(impactLogs));
    } catch {
      // ignore
    }
  }, [impactLogs]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklistStates));
    } catch {
      // ignore
    }
  }, [checklistStates]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const activeIssue: IssueData | undefined = useMemo(
    () => issues.find((i) => i.id === activeIssueId) ?? issues[0],
    [issues, activeIssueId]
  );

  useEffect(() => {
    if (activeIssue && activeIssue.id !== activeIssueId) {
      setActiveIssueId(activeIssue.id);
    }
  }, [activeIssue, activeIssueId]);

  useEffect(() => {
    setHistory({ past: [], future: [] });
  }, [activeIssueId]);

  useEffect(() => {
    if (!editMode || viewMode !== 'slides' || slideLayout !== 'carousel') {
      setIsSlideOverflowing(false);
    }
  }, [editMode, viewMode, slideLayout, activeSlideIdx, activeIssueId]);

  const setField: SetFieldFn = useCallback(
    (path: string, value: unknown) => {
      if (!activeIssue || isExporting) return;
      const snapshot = activeIssue;
      setHistory((h) => ({
        past: [...h.past.slice(-(MAX_HISTORY - 1)), snapshot],
        future: []
      }));
      setIssues((prevList) =>
        prevList.map((item) => {
          if (item.id !== snapshot.id) return item;
          const updated = setByPath(item, path, value);
          return { ...updated, isModified: true };
        })
      );
    },
    [activeIssue, isExporting]
  );

  const handleUndo = useCallback(() => {
    if (!activeIssue || isExporting || history.past.length === 0) return;
    const previous = history.past[history.past.length - 1];
    setHistory((h) => ({
      past: h.past.slice(0, -1),
      future: [activeIssue, ...h.future].slice(0, MAX_HISTORY)
    }));
    setIssues((prevList) =>
      prevList.map((item) => (item.id === activeIssue.id ? previous : item))
    );
  }, [activeIssue, isExporting, history.past]);

  const handleRedo = useCallback(() => {
    if (!activeIssue || isExporting || history.future.length === 0) return;
    const next = history.future[0];
    setHistory((h) => ({
      past: [...h.past.slice(-(MAX_HISTORY - 1)), activeIssue],
      future: h.future.slice(1)
    }));
    setIssues((prevList) =>
      prevList.map((item) => (item.id === activeIssue.id ? next : item))
    );
  }, [activeIssue, isExporting, history.future]);

  useEffect(() => {
    const onUndoRedoKeyDown = (e: KeyboardEvent) => {
      if (isExporting || aiModalOpen || deleteConfirmIssue || exportSelectModal) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      }
    };
    window.addEventListener('keydown', onUndoRedoKeyDown);
    return () => window.removeEventListener('keydown', onUndoRedoKeyDown);
  }, [isExporting, aiModalOpen, deleteConfirmIssue, exportSelectModal, handleUndo, handleRedo]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        viewMode !== 'slides' ||
        slideLayout !== 'carousel' ||
        editMode ||
        aiModalOpen ||
        deleteConfirmIssue ||
        exportSelectModal
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        setActiveSlideIdx((prev) => Math.min(6, prev + 1));
      } else if (e.key === 'ArrowRight') {
        setActiveSlideIdx((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, slideLayout, editMode, aiModalOpen, deleteConfirmIssue, exportSelectModal]);

  const handleRestoreOriginal = () => {
    if (isExporting) return;
    const targetId = activeIssue?.id;
    const snapshot = activeIssue?.originalSnapshot;
    if (!targetId || !snapshot) return;
    try {
      const restored = JSON.parse(snapshot);
      setHistory({ past: [], future: [] });
      setIssues((prev) =>
        prev.map((item) =>
          item.id === targetId
            ? { ...restored, isModified: false, originalSnapshot: snapshot }
            : item
        )
      );
    } catch {
      // ignore
    }
  };

  const handleDuplicateIssue = (issueToDup: IssueData, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isExporting) return;
    const nextNum = computeNextIssueNumber(issues);
    const copyBase = {
      ...JSON.parse(JSON.stringify(issueToDup)),
      id: `issue-${Date.now()}`,
      issueNumber: nextNum,
      title: `${issueToDup.title} (نسخة)`,
      createdAt: new Date().toISOString(),
      isModified: false
    };
    delete copyBase.originalSnapshot;
    const newIssue: IssueData = {
      ...copyBase,
      originalSnapshot: JSON.stringify(copyBase)
    };
    setIssues((prev) => [newIssue, ...prev]);
    setActiveIssueId(newIssue.id);
    setActiveSlideIdx(0);
  };

  const handleRequestDeleteIssue = (issueToDelete: IssueData, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isExporting || issues.length <= 1) return;
    setDeleteConfirmIssue(issueToDelete);
  };

  const handleConfirmDeleteIssue = () => {
    if (isExporting || !deleteConfirmIssue || issues.length <= 1) {
      setDeleteConfirmIssue(null);
      return;
    }
    const id = deleteConfirmIssue.id;
    const filtered = issues.filter((i) => i.id !== id);
    if (filtered.length > 0) {
      setIssues(filtered);
      if (activeIssue?.id === id || activeIssueId === id) {
        setActiveIssueId(filtered[0].id);
        setActiveSlideIdx(0);
      }
    }
    setDeleteConfirmIssue(null);
  };

  const activeSlideWordCount = useMemo(() => {
    if (!activeIssue) return 0;
    switch (activeSlideIdx) {
      case 0:
        return countWords([
          activeIssue.slide1.headline,
          activeIssue.slide1.subtitle,
          activeIssue.slide1.visibleInReports,
          activeIssue.slide1.blindSpotReality
        ]);
      case 1:
        return countWords([
          activeIssue.slide2.headline,
          activeIssue.slide2.commonAssumption,
          activeIssue.slide2.blindSpot,
          activeIssue.slide2.callout
        ]);
      case 2:
        return countWords([
          activeIssue.slide3.headline,
          activeIssue.slide3.kpiLabel,
          ...activeIssue.slide3.keyFindings,
          activeIssue.slide3.body
        ]);
      case 3:
        return countWords([
          activeIssue.slide4.headline,
          ...activeIssue.slide4.leftItems,
          ...activeIssue.slide4.rightItems
        ]);
      case 4:
        return countWords([
          activeIssue.slide5.headline,
          activeIssue.slide5.chartTitle,
          activeIssue.slide5.insight
        ]);
      case 5:
        return countWords([
          activeIssue.slide6.headline,
          ...activeIssue.slide6.recommendations.flatMap((r) => [r.title, r.action]),
          activeIssue.slide6.roiStatement
        ]);
      case 6:
        return countWords([activeIssue.slide7.quote, activeIssue.slide7.discussionQuestion]);
      default:
        return 0;
    }
  }, [activeIssue, activeSlideIdx]);

  // ============================================================================
  // 11. BULLETPROOF EXPORT ENGINE
  // ============================================================================

  const openExportSelector = (mode: 'pdf' | 'zip') => {
    setExportMenuOpen(false);
    setSelectedExportSlides([0, 1, 2, 3, 4, 5, 6]);
    setIncludeWhatsAppInZip(true);
    setExportSelectModal(mode);
  };

  const toggleExportSlide = (idx: number) => {
    setSelectedExportSlides((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx].sort((a, b) => a - b)
    );
  };

  const renderAndCapture = async (
    target: { type: 'slide' | 'whatsapp'; slideIndex?: number },
    format: 'png' | 'jpeg',
    pixelRatio: number,
    fontEmbedCSS?: string
  ): Promise<string> => {
    setCaptureTarget(target);
    await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    await new Promise((r) => setTimeout(r, 80));

    const node = captureContainerRef.current;
    if (!node) throw new Error('حاوية الالتقاط غير جاهزة');

    const htmlToImage = (window as unknown as { htmlToImage: { toPng: Function; toJpeg: Function } }).htmlToImage;
    if (!htmlToImage) throw new Error('مكتبة التقاط الصور غير محمّلة');

    const baseOpts: Record<string, unknown> = {
      width: 1080,
      height: 1350,
      pixelRatio,
      ...(fontEmbedCSS ? { fontEmbedCSS } : {})
    };

    if (format === 'jpeg') {
      return await htmlToImage.toJpeg(node, {
        ...baseOpts,
        quality: 0.92,
        backgroundColor: '#F8F7F3'
      });
    }
    return await htmlToImage.toPng(node, baseOpts);
  };

  const handleExportPDF = async (slideIndices: number[], quality: ExportQuality) => {
    if (!activeIssue || slideIndices.length === 0) return;
    const sortedIndices = [...slideIndices].sort((a, b) => a - b);
    setExportSelectModal(null);
    setIsExporting(true);
    setExportProgress({ label: 'جارٍ تجهيز محرك التصدير وتضمين الخط...', percent: 5 });

    try {
      const [, fontEmbedCSS] = await Promise.all([ensureExportLibraries(), getEmbeddedFontCSS()]);
      const { jsPDF } = (window as unknown as {
        jspdf: { jsPDF: new (opts: object) => { addImage: Function; addPage: Function; output: Function } };
      }).jspdf;
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [1080, 1350],
        hotfixes: ['px_scaling']
      });

      for (let idx = 0; idx < sortedIndices.length; idx++) {
        const slideIndex = sortedIndices[idx];
        setExportProgress({
          label: `جارٍ التقاط الشريحة ${slideIndex + 1} (${idx + 1} من ${sortedIndices.length})...`,
          percent: Math.round(((idx + 1) / (sortedIndices.length + 1)) * 100)
        });
        let dataUrl: string | null = await renderAndCapture(
          { type: 'slide', slideIndex },
          'jpeg',
          quality,
          fontEmbedCSS
        );
        if (idx > 0) pdf.addPage([1080, 1350], 'portrait');
        pdf.addImage(dataUrl, 'JPEG', 0, 0, 1080, 1350);
        dataUrl = null;
        await new Promise((r) => setTimeout(r, 30));
      }

      setExportProgress({ label: 'جارٍ حفظ ملف PDF...', percent: 95 });
      const blob = pdf.output('blob');
      triggerBlobDownload(blob, `SWWC-${activeIssue.issueNumber.replace('#', '')}-${activeIssue.title}.pdf`);
      setExportProgress({ label: 'تم تصدير ملف PDF بنجاح', percent: 100 });
    } catch (err) {
      setExportProgress({
        label: `تعذّر التصدير: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`,
        percent: 0
      });
    } finally {
      setCaptureTarget(null);
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(null);
      }, 2200);
    }
  };

  const handleExportSinglePNG = async () => {
    if (!activeIssue) return;
    setExportMenuOpen(false);
    setIsExporting(true);
    const isSummary = viewMode === 'summary';
    setExportProgress({
      label: isSummary
        ? `جارٍ تصدير بطاقة الملخص (${exportQuality}x)...`
        : `جارٍ تصدير الشريحة ${activeSlideIdx + 1} (${exportQuality}x)...`,
      percent: 30
    });

    try {
      const [, fontEmbedCSS] = await Promise.all([ensureExportLibraries(), getEmbeddedFontCSS()]);
      let dataUrl: string | null = await renderAndCapture(
        isSummary ? { type: 'whatsapp' } : { type: 'slide', slideIndex: activeSlideIdx },
        'png',
        exportQuality,
        fontEmbedCSS
      );
      setExportProgress({ label: 'جارٍ تنزيل الصورة...', percent: 90 });
      const res = await fetch(dataUrl);
      dataUrl = null;
      const blob = await res.blob();
      const suffix = isSummary ? 'whatsapp-summary' : `slide-${activeSlideIdx + 1}`;
      triggerBlobDownload(blob, `SWWC-${activeIssue.issueNumber.replace('#', '')}-${suffix}.png`);
      setExportProgress({ label: 'تم حفظ الصورة بنجاح', percent: 100 });
    } catch (err) {
      setExportProgress({
        label: `تعذّر الحفظ: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`,
        percent: 0
      });
    } finally {
      setCaptureTarget(null);
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(null);
      }, 2000);
    }
  };

  const handleExportZIP = async (
    slideIndices: number[],
    includeWhatsApp: boolean,
    quality: ExportQuality
  ) => {
    if (!activeIssue || (slideIndices.length === 0 && !includeWhatsApp)) return;
    const sortedIndices = [...slideIndices].sort((a, b) => a - b);
    const totalSteps = sortedIndices.length + (includeWhatsApp ? 1 : 0) + 2;
    let completedSteps = 0;

    setExportSelectModal(null);
    setIsExporting(true);
    setExportProgress({ label: 'جارٍ تجهيز الحزمة الكاملة وتضمين الخط...', percent: 5 });

    try {
      const [, fontEmbedCSS] = await Promise.all([ensureExportLibraries(), getEmbeddedFontCSS()]);
      const JSZip = (window as unknown as { JSZip: new () => { file: Function; generateAsync: Function } }).JSZip;
      const zip = new JSZip();

      for (let idx = 0; idx < sortedIndices.length; idx++) {
        const slideIndex = sortedIndices[idx];
        completedSteps += 1;
        setExportProgress({
          label: `جارٍ التقاط الشريحة ${slideIndex + 1} (${idx + 1} من ${sortedIndices.length})...`,
          percent: Math.round((completedSteps / totalSteps) * 100)
        });
        let dataUrl: string | null = await renderAndCapture(
          { type: 'slide', slideIndex },
          'png',
          quality,
          fontEmbedCSS
        );
        let base64: string | null = dataUrl.split(',')[1];
        dataUrl = null;
        zip.file(`slide-0${slideIndex + 1}.png`, base64, { base64: true });
        base64 = null;
        await new Promise((r) => setTimeout(r, 30));
      }

      if (includeWhatsApp) {
        completedSteps += 1;
        setExportProgress({
          label: 'جارٍ التقاط بطاقة ملخص واتساب...',
          percent: Math.round((completedSteps / totalSteps) * 100)
        });
        let waDataUrl: string | null = await renderAndCapture(
          { type: 'whatsapp' },
          'png',
          quality,
          fontEmbedCSS
        );
        let waBase64: string | null = waDataUrl.split(',')[1];
        waDataUrl = null;
        zip.file('whatsapp-summary.png', waBase64, { base64: true });
        waBase64 = null;
        await new Promise((r) => setTimeout(r, 30));
      }

      completedSteps += 1;
      setExportProgress({
        label: 'جارٍ تضمين حقيبة النشر...',
        percent: Math.min(95, Math.round((completedSteps / totalSteps) * 100))
      });
      const kitText = `حقيبة النشر التنفيذية — ${activeIssue.seriesTag} ${activeIssue.issueNumber}: ${activeIssue.title}
اسم ملف PDF المقترح لمحركات البحث: ${activeIssue.publishingKit.seoFileName}
التوقيت المقترح للنشر: ${ramadanMode ? 'رمضان: 10:00 م – 1:00 ص بتوقيت الرياض' : 'الأحد – الثلاثاء • 8:00–10:30 ص بتوقيت الرياض'}
============================================================

[1] منشور LinkedIn الرسمي:
------------------------------------------------------------
${activeIssue.publishingKit.linkedinOfficial}

[2] التعليق الأول المثبّت (رابط المرجع العلمي):
------------------------------------------------------------
${activeIssue.publishingKit.firstComment}

[3] منشور القادة والتنفيذيين (الساعة الذهبية الأولى):
------------------------------------------------------------
${activeIssue.publishingKit.leadershipPost}

[4] استطلاع الرأي بعد 48 ساعة (LinkedIn Poll):
------------------------------------------------------------
السؤال: ${activeIssue.publishingKit.linkedinPoll.question}
${activeIssue.publishingKit.linkedinPoll.options.map((o, i) => `${i + 1}. ${o}`).join('\n')}

[5] سلسلة منصة X (5 تغريدات):
------------------------------------------------------------
${activeIssue.publishingKit.xThread.join('\n\n---\n\n')}

[6] سيناريو العرض على المدير (خطة 90 يوماً):
------------------------------------------------------------
• الافتتاحية (30 ثانية):
${activeIssue.publishingKit.managerPitch.opening30s}

• مقترح التجربة:
${activeIssue.publishingKit.managerPitch.pilotProposal}

• مؤشرات القياس (KPIs):
${activeIssue.publishingKit.managerPitch.kpis}
`;
      zip.file('حقيبة-النشر.txt', kitText);

      const blob = await zip.generateAsync({ type: 'blob' });
      triggerBlobDownload(blob, `SWWC-Bundle-${activeIssue.issueNumber.replace('#', '')}.zip`);
      setExportProgress({ label: 'تم تنزيل الحزمة الكاملة بنجاح', percent: 100 });
    } catch (err) {
      setExportProgress({
        label: `تعذّر إنشاء الحزمة: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`,
        percent: 0
      });
    } finally {
      setCaptureTarget(null);
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(null);
      }, 2200);
    }
  };

  const handleExportJSON = () => {
    setExportMenuOpen(false);
    const blob = new Blob([JSON.stringify(issues, null, 2)], { type: 'application/json;charset=utf-8' });
    triggerBlobDownload(blob, `swwc-blindspot-backup-${new Date().toISOString().slice(0, 10)}.json`);
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isExporting) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].slide1) {
          const hydrated = parsed.map((item) => hydrateIssue(item));
          setIssues(hydrated);
          setActiveIssueId(hydrated[0].id);
          setActiveSlideIdx(0);
          setExportProgress({ label: `تم استيراد ${hydrated.length} عدد بنجاح`, percent: 100 });
          setTimeout(() => setExportProgress(null), 2500);
        }
      } catch {
        setExportProgress({ label: 'ملف JSON غير صالح', percent: 0 });
        setTimeout(() => setExportProgress(null), 2500);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCopyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const nextIssueNumber = useMemo(() => computeNextIssueNumber(issues), [issues]);

  const linkedinHookLines = useMemo(() => {
    const lines = (activeIssue?.publishingKit.linkedinOfficial || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 2);
    return lines.join('\n');
  }, [activeIssue?.publishingKit.linkedinOfficial]);

  const linkedinDiagnostics = useMemo(() => {
    const text = activeIssue?.publishingKit.linkedinOfficial || '';
    const words = countWords([text]);
    const hashtags = text.match(/#[\w\u0600-\u06FF_]+/g) || [];
    const seoLen = (activeIssue?.publishingKit.seoFileName || '').length;
    const hasLinkInBody = /https?:\/\//i.test(text);
    return {
      words,
      hashtagsCount: hashtags.length,
      seoLen,
      hasLinkInBody,
      hook120: text.replace(/\s+/g, ' ').trim().slice(0, 120)
    };
  }, [activeIssue?.publishingKit.linkedinOfficial, activeIssue?.publishingKit.seoFileName]);

  const impactSummary = useMemo(() => {
    const totalIssues = impactLogs.length;
    const totalSaves = impactLogs.reduce((s, l) => s + (l.saves || 0), 0);
    const avgCompletion = totalIssues
      ? Math.round(impactLogs.reduce((s, l) => s + (l.completionRate || 0), 0) / totalIssues)
      : 0;
    const totalVip = impactLogs.reduce((s, l) => s + (l.vipCount || 0), 0);
    return { totalIssues, totalSaves, avgCompletion, totalVip };
  }, [impactLogs]);

  const handleExportImpactCSV = () => {
    const headers = [
      'Issue',
      'Topic',
      'Impressions',
      'Saves_4x',
      'Completion_Pct',
      'Deep_Comments',
      'VIP_Count_PDPL',
      'Top_VIP_Sector',
      'Poll_Votes',
      'Poll_Winner',
      'Weighted_Score'
    ];
    const rows = impactLogs.map((l) => {
      const score = l.saves * 4 + l.deepComments * 3 + l.vipCount * 5 + l.completionRate;
      return [
        l.issueNumber,
        `"${l.topic.replace(/"/g, '""')}"`,
        l.impressions,
        l.saves,
        l.completionRate,
        l.deepComments,
        l.vipCount,
        `"${l.vipSector.replace(/"/g, '""')}"`,
        l.pollVotes,
        `"${l.pollWinner.replace(/"/g, '""')}"`,
        score
      ].join(',');
    });
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    triggerBlobDownload(
      new Blob([csv], { type: 'text/csv;charset=utf-8;' }),
      `SWWC-Community-Impact-ROI-${new Date().toISOString().slice(0, 10)}.csv`
    );
  };

  const handleCloseTheLoop = (log: ImpactLog) => {
    if (!activeIssue) return;
    setField('slide7.closingMode', 'community-voice');
    setField('slide7.communityVoiceHeadline', log.pollWinner || `نتيجة العدد ${log.issueNumber}: ${log.pollVotes} صوتاً`);
    setField(
      'slide7.communityVoiceInsight',
      `خلاصة تفاعل ${log.vipCount} من القيادات والمختصين (${log.vipSector}) • ${log.saves} عملية حفظ.`
    );
    setViewMode('slides');
    setSlideLayout('carousel');
    setActiveSlideIdx(6);
  };

  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-[#ECEBE6] text-[#0F172A] selection:bg-[#D97706]/20">
      {/* ZONE 1: STICKY HEADER (60px) */}
      <header className="sticky top-0 z-30 h-[60px] bg-[#F8F7F3] border-b border-[#0F172A]/10 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setSidebarOpenMobile(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-[#ECEBE6] text-[#0B132B]"
            aria-label="القائمة الجانبية"
          >
            <Menu className="w-5 h-5" />
          </button>
          <SWWCLogo variant="light" size="sm" />
          <div className="h-5 w-px bg-[#0F172A]/15 hidden sm:block" />
          <span className="font-bold text-sm sm:text-base text-[#0B132B] truncate hidden sm:inline">
            استوديو النقطة العمياء
          </span>
          <span className="hidden xl:inline-flex items-center gap-1.5 text-xs text-[#475569] bg-[#ECFDF5] border border-[#0F766E]/20 px-2.5 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#0F766E]" />
            تم الحفظ محلياً
          </span>
        </div>

        <nav className="flex items-center bg-[#ECEBE6] p-1 rounded-xl">
          {[
            { id: 'slides', label: 'الشرائح الـ 7', icon: Layers },
            { id: 'summary', label: 'بطاقة الملخص', icon: Share2 },
            { id: 'kit', label: 'حقيبة النشر', icon: Briefcase },
            { id: 'impact', label: 'الأثر والمجتمع', icon: BarChart3 }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setViewMode(tab.id as 'slides' | 'summary' | 'kit' | 'impact')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#0B132B] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Icon className="w-4 h-4 hidden sm:block" />
                <span><BidiText text={tab.label} /></span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white rounded-xl border border-[#0F172A]/15 p-0.5">
            <button
              onClick={handleUndo}
              disabled={isExporting || history.past.length === 0}
              className="p-1.5 rounded-lg text-[#0F172A] hover:bg-[#ECEBE6] disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
              title="تراجع (Ctrl/Cmd+Z)"
              aria-label="تراجع"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleRedo}
              disabled={isExporting || history.future.length === 0}
              className="p-1.5 rounded-lg text-[#0F172A] hover:bg-[#ECEBE6] disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
              title="إعادة (Ctrl/Cmd+Shift+Z)"
              aria-label="إعادة"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setMobilePreview((p) => !p)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
              mobilePreview
                ? 'bg-[#0B132B] text-white border-[#0B132B]'
                : 'bg-white text-[#0F172A] border-[#0F172A]/15 hover:bg-[#ECEBE6]'
            }`}
            title="محاكاة الجوال (390px)"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden md:inline">محاكاة الجوال</span>
          </button>

          <button
            onClick={() => setEditMode((p) => !p)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
              editMode
                ? 'bg-[#D97706] text-white border-[#D97706]'
                : 'bg-white text-[#0F172A] border-[#0F172A]/15 hover:bg-[#ECEBE6]'
            }`}
            title="التحرير المباشر للنصوص"
          >
            <Edit3 className="w-4 h-4" />
            <span className="hidden md:inline">التحرير المباشر</span>
          </button>

          <div className="relative" ref={exportMenuRef}>
            <button
              onClick={() => setExportMenuOpen((p) => !p)}
              disabled={isExporting || !activeIssue}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#0B132B] text-white hover:bg-[#131F42] disabled:opacity-60 transition-colors"
            >
              <Download className="w-4 h-4 text-[#D97706]" />
              <span>تصدير</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {exportMenuOpen && (
              <div className="absolute end-0 mt-2 w-64 rounded-xl bg-white border border-[#0F172A]/15 shadow-xl py-1.5 z-40 text-start">
                <button
                  onClick={() => openExportSelector('pdf')}
                  className="w-full px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-[#F8F7F3] flex items-center gap-2.5"
                >
                  <FileText className="w-4 h-4 text-[#B91C1C]" />
                  <span><BidiText text="تصدير PDF كامل 4:5" /></span>
                </button>
                <button
                  onClick={handleExportSinglePNG}
                  className="w-full px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-[#F8F7F3] flex items-center justify-between gap-2"
                >
                  <span className="flex items-center gap-2.5">
                    <ImageIcon className="w-4 h-4 text-[#0F766E]" />
                    <span>
                      <BidiText text={viewMode === 'summary' ? 'حفظ بطاقة الملخص PNG' : 'حفظ الشريحة الحالية PNG'} />
                    </span>
                  </span>
                  <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#ECEBE6] text-[#475569]">
                    <bdi dir="ltr">{exportQuality}x</bdi>
                  </span>
                </button>
                <button
                  onClick={() => openExportSelector('zip')}
                  className="w-full px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-[#F8F7F3] flex items-center gap-2.5"
                >
                  <Archive className="w-4 h-4 text-[#D97706]" />
                  <span><BidiText text="تنزيل الحزمة الكاملة ZIP" /></span>
                </button>
                <div className="my-1.5 border-t border-[#0F172A]/10" />
                <button
                  onClick={handleExportJSON}
                  className="w-full px-4 py-2 text-xs font-medium text-[#475569] hover:bg-[#F8F7F3] flex items-center gap-2.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span><BidiText text="تصدير نسخة احتياطية JSON" /></span>
                </button>
                <button
                  onClick={() => {
                    setExportMenuOpen(false);
                    jsonInputRef.current?.click();
                  }}
                  disabled={isExporting}
                  className="w-full px-4 py-2 text-xs font-medium text-[#475569] hover:bg-[#F8F7F3] disabled:opacity-45 flex items-center gap-2.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span><BidiText text="استيراد نسخة احتياطية JSON" /></span>
                </button>
              </div>
            )}
            <input
              ref={jsonInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJSON}
              className="hidden"
            />
          </div>
        </div>
      </header>

      {/* BODY: SIDEBAR (300px) + MAIN STAGE */}
      <div className="flex-1 flex min-h-[calc(100vh-60px)] relative">
        {sidebarOpenMobile && (
          <div
            onClick={() => setSidebarOpenMobile(false)}
            className="fixed inset-0 bg-[#0B132B]/50 z-40 lg:hidden"
          />
        )}

        <aside
          className={`fixed lg:static inset-y-0 start-0 z-40 w-[300px] shrink-0 bg-[#F8F7F3] border-e border-[#0F172A]/10 flex flex-col transition-transform duration-200 ${
            sidebarOpenMobile ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="p-4 border-b border-[#0F172A]/10 flex flex-col gap-3">
            <div className="flex items-center justify-between lg:hidden">
              <span className="font-bold text-sm text-[#0B132B]">الأعداد المحفوظة</span>
              <button onClick={() => setSidebarOpenMobile(false)} className="p-1.5 rounded-lg hover:bg-[#ECEBE6]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => {
                if (isExporting) return;
                setAiModalOpen(true);
                setSidebarOpenMobile(false);
              }}
              disabled={isExporting}
              className="w-full py-3 px-4 rounded-xl bg-[#0B132B] text-white font-semibold text-sm hover:bg-[#131F42] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              <span>+ توليد عدد جديد بالذكاء الاصطناعي</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
            <div className="px-2 py-1 text-xs font-bold text-[#475569] flex items-center justify-between">
              <span>الأعداد المحفوظة</span>
              <span className="bg-[#ECEBE6] px-2 py-0.5 rounded-full text-[#0F172A]">
                <bdi dir="ltr">{issues.length}</bdi>
              </span>
            </div>

            {issues.map((issue) => {
              const isActive = issue.id === activeIssue?.id;
              return (
                <div
                  key={issue.id}
                  onClick={() => {
                    if (isExporting) return;
                    setActiveIssueId(issue.id);
                    setActiveSlideIdx(0);
                    setSidebarOpenMobile(false);
                  }}
                  aria-disabled={isExporting}
                  className={`group p-3.5 rounded-xl border transition-all text-start ${
                    isExporting ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                  } ${
                    isActive
                      ? 'bg-white border-[#0B132B] shadow-sm'
                      : 'bg-transparent border-transparent hover:bg-white/70 hover:border-[#0F172A]/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-bold shrink-0 ${
                          isActive ? 'bg-[#0B132B] text-white' : 'bg-[#ECEBE6] text-[#0B132B]'
                        }`}
                      >
                        <bdi dir="ltr">{issue.issueNumber}</bdi>
                      </span>
                      <h3 className="font-bold text-sm text-[#0F172A] truncate">{issue.title}</h3>
                    </div>

                    <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100">
                      <button
                        onClick={(e) => handleDuplicateIssue(issue, e)}
                        disabled={isExporting}
                        className="p-1 rounded-md hover:bg-[#ECEBE6] disabled:opacity-40 disabled:cursor-not-allowed text-[#475569]"
                        title="تكرار العدد"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      {issues.length > 1 && (
                        <button
                          onClick={(e) => handleRequestDeleteIssue(issue, e)}
                          disabled={isExporting}
                          className="p-1 rounded-md hover:bg-[#FEF2F2] disabled:opacity-40 disabled:cursor-not-allowed text-[#B91C1C]"
                          title="حذف العدد"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-[#475569] mt-1.5 line-clamp-2 leading-relaxed">
                    <BidiText text={issue.subtitle || issue.slide1.subtitle} />
                  </p>

                  {issue.isModified && (
                    <span className="inline-block mt-2 text-[11px] font-semibold text-[#8A5E14] bg-[#D97706]/15 px-2 py-0.5 rounded-md">
                      معدّل محلياً
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* ZONE 3: MAIN STAGE */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center">
          {!activeIssue ? (
            <div className="my-auto text-center text-[#475569] text-sm">
              لا يوجد عدد محدد حالياً.
            </div>
          ) : (
            <>
              {viewMode === 'slides' && (
                <div className="w-full max-w-5xl flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F8F7F3] px-4 py-2.5 rounded-2xl border border-[#0F172A]/10">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSlideLayout('carousel')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          slideLayout === 'carousel'
                            ? 'bg-[#0B132B] text-white'
                            : 'text-[#475569] hover:bg-[#ECEBE6]'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>معاينة السحب التفاعلي</span>
                      </button>
                      <button
                        onClick={() => setSlideLayout('grid')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          slideLayout === 'grid'
                            ? 'bg-[#0B132B] text-white'
                            : 'text-[#475569] hover:bg-[#ECEBE6]'
                        }`}
                      >
                        <LayoutGrid className="w-3.5 h-3.5" />
                        <span>عرض الشبكة</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      {slideLayout === 'carousel' && (
                        <>
                          <span
                            className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                              activeSlideWordCount <= 45
                                ? 'bg-[#ECFDF5] text-[#0F766E] border-[#0F766E]/25'
                                : 'bg-[#FEF2F2] text-[#B91C1C] border-[#B91C1C]/25'
                            }`}
                          >
                            <BidiText text={`عدّاد الشريحة: ${activeSlideWordCount} كلمة`} />
                          </span>

                          {editMode && isSlideOverflowing && (
                            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] border border-[#B91C1C]/35">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>النص طويل</span>
                              <button
                                type="button"
                                onClick={() => {
                                  const cur = activeIssue.slideScales?.[activeSlideIdx] ?? 1;
                                  setField(
                                    `slideScales.${activeSlideIdx}`,
                                    Math.max(0.84, Number((cur - 0.05).toFixed(2)))
                                  );
                                }}
                                className="ms-1 px-2 py-0.5 rounded-md bg-[#B91C1C] text-white text-[11px] hover:bg-[#991B1B]"
                              >
                                تقليص ذكي
                              </button>
                            </div>
                          )}

                          {(activeIssue.slideScales?.[activeSlideIdx] ?? 1) < 1 && (
                            <button
                              type="button"
                              onClick={() => setField(`slideScales.${activeSlideIdx}`, 1)}
                              className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#ECEBE6] text-[#475569] hover:bg-[#0B132B] hover:text-white transition-colors"
                            >
                              حجم 100%
                            </button>
                          )}
                        </>
                      )}

                      {activeIssue.isModified && (
                        <button
                          onClick={handleRestoreOriginal}
                          disabled={isExporting}
                          className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-[#8A5E14] bg-[#D97706]/15 hover:bg-[#D97706]/25 disabled:opacity-45 transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>استعادة الأصل</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {editMode && (
                    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#D97706]/15 border border-[#D97706]/40 text-xs sm:text-sm text-[#8A5E14]">
                      <span className="font-semibold">
                        وضع التحرير المباشر نشط — انقر على أي نص داخل الشريحة لتعديله وحفظه تلقائياً.
                      </span>
                      {slideLayout === 'carousel' && activeSlideIdx === 3 && (
                        <div className="flex items-center gap-2">
                          <span className="font-bold">قالب الشريحة 4:</span>
                          <select
                            value={activeIssue.slide4.template}
                            onChange={(e) => setField('slide4.template', e.target.value as Slide4Template)}
                            className="rounded-lg bg-white border border-[#D97706]/40 px-2.5 py-1 text-xs text-[#0F172A] font-semibold"
                          >
                            <option value="comparison-matrix">مصفوفة مقارنة عمودين</option>
                            <option value="qualitative-themes">خريطة محاور نوعية (4 محاور)</option>
                            <option value="iceberg">جبل جليد</option>
                            <option value="triad-breakdown">تفكيك ثلاثي</option>
                            <option value="step-pathway">مسار خطوات</option>
                          </select>
                        </div>
                      )}
                      {slideLayout === 'carousel' && activeSlideIdx === 4 && (
                        <div className="flex items-center gap-2">
                          <span className="font-bold">قالب الرسم البياني:</span>
                          <select
                            value={activeIssue.slide5.chartType}
                            onChange={(e) => setField('slide5.chartType', e.target.value as Slide5ChartType)}
                            className="rounded-lg bg-white border border-[#D97706]/40 px-2.5 py-1 text-xs text-[#0F172A] font-semibold"
                          >
                            <option value="horizontal-bars">أعمدة أفقية مقارنة</option>
                            <option value="stacked-bar">شريط نسبي مكدّس</option>
                            <option value="vertical-timeline">أعمدة رأسية زمنية</option>
                          </select>
                        </div>
                      )}
                      {slideLayout === 'carousel' && activeSlideIdx === 6 && (
                        <div className="flex items-center gap-2">
                          <span className="font-bold">بطاقة الخاتمة:</span>
                          <select
                            value={activeIssue.slide7.closingMode || 'standard'}
                            onChange={(e) => setField('slide7.closingMode', e.target.value as ClosingSpotlightMode)}
                            className="rounded-lg bg-white border border-[#D97706]/40 px-2.5 py-1 text-xs text-[#0F172A] font-semibold"
                          >
                            <option value="standard">قياسية (المرجع فقط)</option>
                            <option value="community-voice">صوت المجتمع (نتائج الاستطلاع)</option>
                            <option value="guest-expert">الخبير الضيف</option>
                          </select>
                        </div>
                      )}
                    </div>
                  )}

                  {slideLayout === 'carousel' ? (
                    <div className="flex flex-col items-center gap-5">
                      <div
                        className="flex items-center justify-center gap-4 w-full"
                        onTouchStart={(e) => {
                          touchStartRef.current = {
                            x: e.touches[0].clientX,
                            y: e.touches[0].clientY
                          };
                        }}
                        onTouchEnd={(e) => {
                          if (!touchStartRef.current) return;
                          const diffX = e.changedTouches[0].clientX - touchStartRef.current.x;
                          const diffY = e.changedTouches[0].clientY - touchStartRef.current.y;
                          if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                            if (diffX > 0) {
                              setActiveSlideIdx((p) => Math.min(6, p + 1));
                            } else {
                              setActiveSlideIdx((p) => Math.max(0, p - 1));
                            }
                          }
                          touchStartRef.current = null;
                        }}
                      >
                        <button
                          onClick={() => setActiveSlideIdx((p) => Math.max(0, p - 1))}
                          disabled={activeSlideIdx === 0}
                          className="p-3 rounded-full bg-white border border-[#0F172A]/10 shadow-sm hover:bg-[#F8F7F3] disabled:opacity-35 transition-colors shrink-0"
                          aria-label="الشريحة السابقة"
                        >
                          <ChevronRight className="w-5 h-5 text-[#0B132B]" />
                        </button>

                        <div
                          className={`transition-all duration-300 ${
                            mobilePreview
                              ? 'w-[390px] max-w-full p-3 rounded-[36px] bg-[#0B132B] shadow-2xl border-4 border-[#131F42]'
                              : 'w-full max-w-[540px]'
                          }`}
                        >
                          <ScaledCanvas>
                            <SlideCanvas
                              issue={activeIssue}
                              slideIndex={activeSlideIdx}
                              editable={editMode}
                              setField={setField}
                              onOverflowChange={setIsSlideOverflowing}
                            />
                          </ScaledCanvas>
                        </div>

                        <button
                          onClick={() => setActiveSlideIdx((p) => Math.min(6, p + 1))}
                          disabled={activeSlideIdx === 6}
                          className="p-3 rounded-full bg-white border border-[#0F172A]/10 shadow-sm hover:bg-[#F8F7F3] disabled:opacity-35 transition-colors shrink-0"
                          aria-label="الشريحة التالية"
                        >
                          <ChevronLeft className="w-5 h-5 text-[#0B132B]" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap justify-center">
                        {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveSlideIdx(idx)}
                            className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                              activeSlideIdx === idx
                                ? 'bg-[#0B132B] text-white shadow-md scale-105'
                                : 'bg-white text-[#475569] border border-[#0F172A]/10 hover:bg-[#F8F7F3]'
                            }`}
                          >
                            <bdi dir="ltr">{idx + 1}</bdi>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setActiveSlideIdx(idx);
                            setSlideLayout('carousel');
                          }}
                          className="cursor-pointer group flex flex-col gap-2"
                        >
                          <div className="rounded-xl overflow-hidden ring-2 ring-transparent group-hover:ring-[#0B132B] transition-all">
                            <ScaledCanvas>
                              <SlideCanvas
                                issue={activeIssue}
                                slideIndex={idx}
                                editable={false}
                                setField={setField}
                              />
                            </ScaledCanvas>
                          </div>
                          <span className="text-xs font-bold text-[#475569] text-center">
                            <BidiText text={`الشريحة ${idx + 1}`} />
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {viewMode === 'summary' && (
                <div className="w-full max-w-3xl flex flex-col items-center gap-5">
                  <div className="w-full flex items-center justify-between bg-[#F8F7F3] px-4 py-2.5 rounded-2xl border border-[#0F172A]/10">
                    <span className="text-sm font-bold text-[#0B132B]">
                      <BidiText text="بطاقة الملخص التنفيذي لمشاركة WhatsApp" />
                    </span>
                    <button
                      onClick={handleExportSinglePNG}
                      disabled={isExporting}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#0F766E]/90 disabled:opacity-50 transition-colors"
                    >
                      <ImageIcon className="w-4 h-4" />
                      <span><BidiText text={`حفظ البطاقة PNG (${exportQuality}x)`} /></span>
                    </button>
                  </div>

                  <div
                    className={`transition-all duration-300 ${
                      mobilePreview
                        ? 'w-[390px] max-w-full p-3 rounded-[36px] bg-[#0B132B] shadow-2xl border-4 border-[#131F42]'
                        : 'w-full max-w-[540px]'
                    }`}
                  >
                    <ScaledCanvas>
                      <WhatsAppCardCanvas
                        issue={activeIssue}
                        editable={editMode}
                        setField={setField}
                      />
                    </ScaledCanvas>
                  </div>
                </div>
              )}

              {viewMode === 'kit' && (
                <div className="w-full max-w-4xl flex flex-col gap-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 p-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0F766E]">نوافذ النشر المثلى (الرياض UTC+3)</span>
                        <button
                          type="button"
                          onClick={() => setRamadanMode((r) => !r)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                            ramadanMode
                              ? 'bg-[#0B132B] text-[#D97706] border-[#0B132B]'
                              : 'bg-white text-[#475569] border-[#0F172A]/15 hover:bg-[#ECEBE6]'
                          }`}
                        >
                          {ramadanMode ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
                          <span>{ramadanMode ? 'وضع رمضان مفعّل' : 'وضع رمضان'}</span>
                        </button>
                      </div>
                      {ramadanMode ? (
                        <div className="text-xs text-[#0B132B] leading-relaxed font-semibold">
                          <BidiText text="الذروة الذهبية: 10:00 م – 1:00 ص (بعد التراويح) • تجنّب 3:00 ع – 8:30 م." />
                        </div>
                      ) : (
                        <div className="text-xs text-[#0B132B] leading-relaxed font-semibold">
                          <BidiText text="LinkedIn: الأحد–الثلاثاء (8:00–10:30 ص) • منصة X وواتساب: 9:00–11:00 م." />
                        </div>
                      )}
                    </div>

                    <div className="rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 p-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#475569]">
                          <BidiText text="اسم ملف PDF المحسّن لمحركات البحث (SEO)" />
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                              linkedinDiagnostics.seoLen >= 5 && linkedinDiagnostics.seoLen <= 90
                                ? 'bg-[#ECFDF5] text-[#0F766E]'
                                : 'bg-[#FEF2F2] text-[#B91C1C]'
                            }`}
                          >
                            <bdi dir="ltr">{linkedinDiagnostics.seoLen}/90</bdi>
                          </span>
                          <button
                            onClick={() => handleCopyText('seoFileName', activeIssue.publishingKit.seoFileName)}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                              copiedKey === 'seoFileName'
                                ? 'bg-[#ECFDF5] text-[#0F766E]'
                                : 'bg-[#ECEBE6] text-[#0F172A] hover:bg-[#0B132B] hover:text-white'
                            }`}
                          >
                            {copiedKey === 'seoFileName' ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>{copiedKey === 'seoFileName' ? 'تم النسخ' : 'نسخ'}</span>
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        dir="ltr"
                        value={activeIssue.publishingKit.seoFileName}
                        onChange={(e) => setField('publishingKit.seoFileName', e.target.value)}
                        className="w-full rounded-lg border border-[#0F172A]/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B132B] text-start focus:border-[#0B132B] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* LINKEDIN ALGORITHM GUARDRAILS & HOOK PREVIEW */}
                  <div className="rounded-2xl bg-white border border-[#D97706]/40 shadow-sm p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#8A5E14]">
                        <BidiText text="فاحص خوارزمية LinkedIn ومعاينة أول 120 حرفاً قبل «عرض المزيد»" />
                      </span>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            linkedinDiagnostics.words >= 80 && linkedinDiagnostics.words <= 210
                              ? 'bg-[#ECFDF5] text-[#0F766E]'
                              : 'bg-[#D97706]/15 text-[#8A5E14]'
                          }`}
                        >
                          <BidiText text={`${linkedinDiagnostics.words} كلمة (المثالي 100–200)`} />
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            linkedinDiagnostics.hashtagsCount >= 2 && linkedinDiagnostics.hashtagsCount <= 3
                              ? 'bg-[#ECFDF5] text-[#0F766E]'
                              : 'bg-[#FEF2F2] text-[#B91C1C]'
                          }`}
                        >
                          <BidiText text={`${linkedinDiagnostics.hashtagsCount} هاشتاقات (المثالي 2–3)`} />
                        </span>
                        {linkedinDiagnostics.hasLinkInBody && (
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
                            انقل الرابط للتعليق الأول لحماية الوصول
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#F8F7F3] border border-[#0F172A]/10 p-3.5 text-sm text-[#0F172A] whitespace-pre-line leading-relaxed">
                      {linkedinHookLines || linkedinDiagnostics.hook120 || 'اكتب السطرين الأولين في منشور LinkedIn أدناه للمعاينة الفورية...'}
                      <span className="text-xs font-semibold text-[#475569] ms-1">...عرض المزيد</span>
                    </div>
                  </div>

                  {[
                    {
                      key: 'linkedinOfficial' as const,
                      title: 'منشور LinkedIn الرسمي',
                      icon: BookOpen,
                      value: activeIssue.publishingKit.linkedinOfficial,
                      rows: 10
                    },
                    {
                      key: 'firstComment' as const,
                      title: 'التعليق الأول المثبّت (رابط المرجع العلمي — يحمي وصول المنشور)',
                      icon: MessageSquare,
                      value: activeIssue.publishingKit.firstComment,
                      rows: 3
                    },
                    {
                      key: 'leadershipPost' as const,
                      title: 'منشور القادة والتنفيذيين (للساعة الذهبية الأولى)',
                      icon: Briefcase,
                      value: activeIssue.publishingKit.leadershipPost,
                      rows: 6
                    }
                  ].map((item) => {
                    const Icon = item.icon;
                    const isCopied = copiedKey === item.key;
                    return (
                      <div
                        key={item.key}
                        className="rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 shadow-sm overflow-hidden"
                      >
                        <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#0F172A]/10">
                          <div className="flex items-center gap-2.5">
                            <Icon className="w-4 h-4 text-[#0B132B]" />
                            <h3 className="font-bold text-sm sm:text-base text-[#0B132B]">
                              <BidiText text={item.title} />
                            </h3>
                          </div>
                          <button
                            onClick={() => handleCopyText(item.key, item.value)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                              isCopied
                                ? 'bg-[#ECFDF5] text-[#0F766E]'
                                : 'bg-[#ECEBE6] text-[#0F172A] hover:bg-[#0B132B] hover:text-white'
                            }`}
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{isCopied ? 'تم النسخ' : 'نسخ النص'}</span>
                          </button>
                        </div>
                        <div className="p-4">
                          <textarea
                            rows={item.rows}
                            value={item.value}
                            onChange={(e) => setField(`publishingKit.${item.key}`, e.target.value)}
                            className="w-full rounded-xl border border-[#0F172A]/10 bg-white p-4 text-sm text-[#0F172A] leading-relaxed focus:border-[#0B132B] focus:outline-none resize-y"
                          />
                        </div>
                      </div>
                    );
                  })}

                  {/* 48-HOUR LINKEDIN POLL + PRE-PUBLISH CHECKLIST */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 shadow-sm overflow-hidden flex flex-col">
                      <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#0F172A]/10">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#0F766E]" />
                          <h3 className="font-bold text-sm text-[#0B132B]">استطلاع الرأي بعد 48 ساعة (LinkedIn Poll)</h3>
                        </div>
                        <button
                          onClick={() =>
                            handleCopyText(
                              'pollAll',
                              `${activeIssue.publishingKit.linkedinPoll.question}\n\n${activeIssue.publishingKit.linkedinPoll.options
                                .map((o, i) => `${i + 1}. ${o}`)
                                .join('\n')}`
                            )
                          }
                          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                            copiedKey === 'pollAll'
                              ? 'bg-[#ECFDF5] text-[#0F766E]'
                              : 'bg-[#ECEBE6] text-[#0F172A] hover:bg-[#0B132B] hover:text-white'
                          }`}
                        >
                          {copiedKey === 'pollAll' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === 'pollAll' ? 'تم النسخ' : 'نسخ'}</span>
                        </button>
                      </div>
                      <div className="p-4 flex flex-col gap-3">
                        <textarea
                          rows={2}
                          value={activeIssue.publishingKit.linkedinPoll.question}
                          onChange={(e) => setField('publishingKit.linkedinPoll.question', e.target.value)}
                          className="w-full rounded-xl border border-[#0F172A]/10 bg-white p-3 text-xs font-bold text-[#0B132B] focus:border-[#0B132B] focus:outline-none resize-none"
                        />
                        <div className="flex flex-col gap-2">
                          {activeIssue.publishingKit.linkedinPoll.options.map((opt, idx) => {
                            const ok = opt.length > 0 && opt.length <= 30;
                            return (
                              <div key={idx} className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={opt}
                                  onChange={(e) => setField(`publishingKit.linkedinPoll.options[${idx}]`, e.target.value)}
                                  className="flex-1 rounded-lg border border-[#0F172A]/10 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#0B132B] focus:outline-none"
                                />
                                <span
                                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                    ok ? 'bg-[#ECFDF5] text-[#0F766E]' : 'bg-[#FEF2F2] text-[#B91C1C]'
                                  }`}
                                >
                                  <bdi dir="ltr">{opt.length}/30</bdi>
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 shadow-sm overflow-hidden flex flex-col">
                      <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#0F172A]/10">
                        <div className="flex items-center gap-2">
                          <CheckSquare className="w-4 h-4 text-[#0F766E]" />
                          <h3 className="font-bold text-sm text-[#0B132B]">قائمة التحقق قبل النشر في LinkedIn</h3>
                        </div>
                        <span className="text-xs font-bold text-[#0F766E]">
                          <bdi dir="ltr">
                            {checklistStates.filter(Boolean).length}/{PRE_PUBLISH_CHECKLIST.length}
                          </bdi>
                        </span>
                      </div>
                      <div className="p-4 flex flex-col gap-2">
                        {PRE_PUBLISH_CHECKLIST.map((item, idx) => (
                          <label
                            key={idx}
                            className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer text-xs transition-colors ${
                              checklistStates[idx]
                                ? 'bg-[#ECFDF5] border-[#0F766E]/30 text-[#0F172A]'
                                : 'bg-white border-[#0F172A]/10 text-[#475569]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={!!checklistStates[idx]}
                              onChange={(e) => {
                                const next = [...checklistStates];
                                next[idx] = e.target.checked;
                                setChecklistStates(next);
                              }}
                              className="mt-0.5 w-4 h-4 accent-[#0F766E] shrink-0"
                            />
                            <span className="leading-relaxed font-medium">
                              <BidiText text={item} />
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* X THREAD (5 TWEETS) */}
                  <div className="rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#0F172A]/10">
                      <div className="flex items-center gap-2.5">
                        <Share2 className="w-4 h-4 text-[#0B132B]" />
                        <h3 className="font-bold text-sm sm:text-base text-[#0B132B]">
                          <BidiText text="سلسلة منصة X (5 تغريدات ≤ 280 حرفاً)" />
                        </h3>
                      </div>
                      <button
                        onClick={() =>
                          handleCopyText('xThreadAll', activeIssue.publishingKit.xThread.join('\n\n---\n\n'))
                        }
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          copiedKey === 'xThreadAll'
                            ? 'bg-[#ECFDF5] text-[#0F766E]'
                            : 'bg-[#ECEBE6] text-[#0F172A] hover:bg-[#0B132B] hover:text-white'
                        }`}
                      >
                        {copiedKey === 'xThreadAll' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === 'xThreadAll' ? 'تم نسخ الثريد' : 'نسخ الثريد كاملاً'}</span>
                      </button>
                    </div>
                    <div className="p-4 grid grid-cols-1 gap-3">
                      {activeIssue.publishingKit.xThread.map((tweet, idx) => (
                        <div key={idx} className="rounded-xl bg-white border border-[#0F172A]/10 p-3 flex flex-col gap-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#0B132B]">
                              <BidiText text={`تغريدة ${idx + 1} من ${activeIssue.publishingKit.xThread.length}`} />
                            </span>
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                  tweet.length <= 280
                                    ? 'bg-[#ECFDF5] text-[#0F766E]'
                                    : 'bg-[#FEF2F2] text-[#B91C1C]'
                                }`}
                              >
                                <bdi dir="ltr">{tweet.length}/280</bdi>
                              </span>
                              <button
                                onClick={() => handleCopyText(`tweet-${idx}`, tweet)}
                                className="px-2 py-0.5 rounded-md bg-[#ECEBE6] hover:bg-[#0B132B] hover:text-white text-[11px] font-semibold transition-colors"
                              >
                                {copiedKey === `tweet-${idx}` ? 'تم' : 'نسخ'}
                              </button>
                            </div>
                          </div>
                          <textarea
                            rows={2}
                            value={tweet}
                            onChange={(e) => setField(`publishingKit.xThread[${idx}]`, e.target.value)}
                            className="w-full rounded-lg border border-[#0F172A]/10 bg-[#F8F7F3] p-2.5 text-xs text-[#0F172A] leading-relaxed focus:bg-white focus:border-[#0B132B] focus:outline-none resize-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* MANAGER PITCH */}
                  <div className="rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#0F172A]/10">
                      <div className="flex items-center gap-2.5">
                        <Sparkles className="w-4 h-4 text-[#D97706]" />
                        <h3 className="font-bold text-sm sm:text-base text-[#0B132B]">
                          <BidiText text="سيناريو العرض على المدير (خطة 90 يوماً)" />
                        </h3>
                      </div>
                      <button
                        onClick={() =>
                          handleCopyText(
                            'managerPitchAll',
                            `الافتتاحية (30 ثانية):\n${activeIssue.publishingKit.managerPitch.opening30s}\n\nمقترح التجربة:\n${activeIssue.publishingKit.managerPitch.pilotProposal}\n\nمؤشرات القياس (KPIs):\n${activeIssue.publishingKit.managerPitch.kpis}`
                          )
                        }
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          copiedKey === 'managerPitchAll'
                            ? 'bg-[#ECFDF5] text-[#0F766E]'
                            : 'bg-[#ECEBE6] text-[#0F172A] hover:bg-[#0B132B] hover:text-white'
                        }`}
                      >
                        {copiedKey === 'managerPitchAll' ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedKey === 'managerPitchAll' ? 'تم نسخ السيناريو' : 'نسخ السيناريو كاملاً'}</span>
                      </button>
                    </div>

                    <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        {
                          field: 'opening30s' as const,
                          num: '01',
                          title: 'الافتتاحية (30 ثانية)',
                          accent: 'border-t-[#0B132B]'
                        },
                        {
                          field: 'pilotProposal' as const,
                          num: '02',
                          title: 'مقترح التجربة (90 يوماً)',
                          accent: 'border-t-[#D97706]'
                        },
                        {
                          field: 'kpis' as const,
                          num: '03',
                          title: 'مؤشرات القياس (KPIs)',
                          accent: 'border-t-[#0F766E]'
                        }
                      ].map((card) => (
                        <div
                          key={card.field}
                          className={`rounded-xl bg-white border border-[#0F172A]/10 border-t-4 ${card.accent} p-4 flex flex-col gap-2.5`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#0B132B]">
                              <BidiText text={`${card.num} • ${card.title}`} />
                            </span>
                            <button
                              onClick={() =>
                                handleCopyText(`pitch-${card.field}`, activeIssue.publishingKit.managerPitch[card.field])
                              }
                              className="p-1 rounded-md hover:bg-[#ECEBE6] text-[#475569]"
                              title="نسخ البطاقة"
                            >
                              {copiedKey === `pitch-${card.field}` ? (
                                <Check className="w-3.5 h-3.5 text-[#0F766E]" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                          <textarea
                            rows={7}
                            value={activeIssue.publishingKit.managerPitch[card.field]}
                            onChange={(e) => setField(`publishingKit.managerPitch.${card.field}`, e.target.value)}
                            className="w-full rounded-lg border border-[#0F172A]/10 bg-[#F8F7F3] p-3 text-xs text-[#0F172A] leading-relaxed focus:bg-white focus:border-[#0B132B] focus:outline-none resize-y"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {viewMode === 'impact' && (
                <div className="w-full max-w-5xl flex flex-col gap-5">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'الأعداد الموثّقة', value: String(impactSummary.totalIssues), accent: 'text-[#0B132B]' },
                      { label: 'مرات الحفظ Saves (وزن 4x)', value: String(impactSummary.totalSaves), accent: 'text-[#0F766E]' },
                      { label: 'متوسط إكمال الشرائح', value: `${impactSummary.avgCompletion}%`, accent: 'text-[#0B132B]' },
                      { label: 'تفاعل قيادات VIP (مجمّع PDPL)', value: String(impactSummary.totalVip), accent: 'text-[#D97706]' }
                    ].map((kpi, idx) => (
                      <div key={idx} className="rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 p-4 shadow-sm">
                        <div className={`text-3xl font-bold ${kpi.accent}`}>
                          <bdi dir="ltr">{kpi.value}</bdi>
                        </div>
                        <div className="text-xs font-semibold text-[#475569] mt-1">
                          <BidiText text={kpi.label} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newLogForm.topic.trim()) return;
                        const created: ImpactLog = {
                          id: `impact-${Date.now()}`,
                          ...newLogForm,
                          topic: newLogForm.topic.trim(),
                          pollWinner: newLogForm.pollWinner.trim() || 'نتائج تفاعل المجتمع قيد التحديث'
                        };
                        setImpactLogs((prev) => [created, ...prev]);
                        setNewLogForm((f) => ({
                          ...f,
                          issueNumber: `#${String(impactLogs.length + 2).padStart(2, '0')}`,
                          topic: '',
                          pollWinner: ''
                        }));
                      }}
                      className="lg:col-span-7 rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 p-5 shadow-sm flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between border-b border-[#0F172A]/10 pb-3">
                        <h3 className="font-bold text-sm sm:text-base text-[#0B132B]">تسجيل أثر عدد منشور (متوافق مع PDPL)</h3>
                        <span className="text-[11px] font-semibold text-[#0F766E] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full">
                          بيانات قطاعية مجمّعة فقط
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div>
                          <label className="block font-bold text-[#475569] mb-1">رقم العدد</label>
                          <input
                            type="text"
                            dir="ltr"
                            value={newLogForm.issueNumber}
                            onChange={(e) => setNewLogForm({ ...newLogForm, issueNumber: e.target.value })}
                            className="w-full rounded-lg border border-[#0F172A]/15 bg-white px-3 py-2 font-bold text-start"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block font-bold text-[#475569] mb-1">موضوع العدد</label>
                          <input
                            type="text"
                            required
                            placeholder="مثال: فخ الحضور الصوري في العمل الهجين"
                            value={newLogForm.topic}
                            onChange={(e) => setNewLogForm({ ...newLogForm, topic: e.target.value })}
                            className="w-full rounded-lg border border-[#0F172A]/15 bg-white px-3 py-2"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-[#475569] mb-1">المشاهدات</label>
                          <input
                            type="number"
                            min={0}
                            value={newLogForm.impressions}
                            onChange={(e) => setNewLogForm({ ...newLogForm, impressions: Number(e.target.value) || 0 })}
                            className="w-full rounded-lg border border-[#0F172A]/15 bg-white px-3 py-2"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-[#0F766E] mb-1">الحفظ Saves (4x)</label>
                          <input
                            type="number"
                            min={0}
                            value={newLogForm.saves}
                            onChange={(e) => setNewLogForm({ ...newLogForm, saves: Number(e.target.value) || 0 })}
                            className="w-full rounded-lg border border-[#0F766E]/40 bg-white px-3 py-2 font-bold"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-[#475569] mb-1">إكمال الشرائح (%)</label>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={newLogForm.completionRate}
                            onChange={(e) => setNewLogForm({ ...newLogForm, completionRate: Number(e.target.value) || 0 })}
                            className="w-full rounded-lg border border-[#0F172A]/15 bg-white px-3 py-2"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-[#475569] mb-1">تعليقات عميقة</label>
                          <input
                            type="number"
                            min={0}
                            value={newLogForm.deepComments}
                            onChange={(e) => setNewLogForm({ ...newLogForm, deepComments: Number(e.target.value) || 0 })}
                            className="w-full rounded-lg border border-[#0F172A]/15 bg-white px-3 py-2"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-[#475569] mb-1">تفاعل VIP (مجمّع)</label>
                          <input
                            type="number"
                            min={0}
                            value={newLogForm.vipCount}
                            onChange={(e) => setNewLogForm({ ...newLogForm, vipCount: Number(e.target.value) || 0 })}
                            className="w-full rounded-lg border border-[#0F172A]/15 bg-white px-3 py-2"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-[#475569] mb-1">القطاع الأبرز</label>
                          <select
                            value={newLogForm.vipSector}
                            onChange={(e) => setNewLogForm({ ...newLogForm, vipSector: e.target.value })}
                            className="w-full rounded-lg border border-[#0F172A]/15 bg-white px-2.5 py-2"
                          >
                            <option value="جهات حكومية وشبه حكومية">جهات حكومية وشبه حكومية</option>
                            <option value="القطاع الصحي والطبي">القطاع الصحي والطبي</option>
                            <option value="التقنية والاتصالات">التقنية والاتصالات</option>
                            <option value="المالية والمصارف">المالية والمصارف</option>
                            <option value="المقرات الإقليمية والشركات الكبرى">المقرات الإقليمية والشركات الكبرى</option>
                          </select>
                        </div>
                        <div className="sm:col-span-3">
                          <label className="block font-bold text-[#475569] mb-1">النتيجة الفائزة في استطلاع الـ 48 ساعة</label>
                          <input
                            type="text"
                            placeholder="مثال: 46% اختاروا تقليص الاجتماعات كأولوية فورية"
                            value={newLogForm.pollWinner}
                            onChange={(e) => setNewLogForm({ ...newLogForm, pollWinner: e.target.value })}
                            className="w-full rounded-lg border border-[#0F172A]/15 bg-white px-3 py-2"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-[#0B132B] text-white text-xs font-bold hover:bg-[#131F42] transition-colors"
                        >
                          + حفظ في سجل الأثر
                        </button>
                      </div>
                    </form>

                    <div className="lg:col-span-5 rounded-2xl bg-[#0B132B] text-white p-5 shadow-sm flex flex-col justify-between gap-4">
                      <div className="flex flex-col gap-2">
                        <span className="self-start text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#D97706]/20 text-[#D97706] border border-[#D97706]/40">
                          إغلاق الحلقة مع المجتمع
                        </span>
                        <h3 className="text-base font-bold">ضخ نتيجة الاستطلاع في شريحة الخاتمة</h3>
                        <p className="text-xs text-[#CBD5E1] leading-relaxed">
                          اختر عدداً من السجل لضخ نتيجة تصويت المجتمع مباشرة داخل بطاقة «صوت المجتمع» في الشريحة 7 للعدد النشط حالياً ({activeIssue.issueNumber}).
                        </p>
                        <select
                          value={selectedLoopLogId || impactLogs[0]?.id || ''}
                          onChange={(e) => setSelectedLoopLogId(e.target.value)}
                          className="mt-2 w-full rounded-xl bg-[#131F42] border border-white/15 px-3 py-2.5 text-xs font-semibold text-white"
                        >
                          {impactLogs.map((l) => (
                            <option key={l.id} value={l.id}>
                              {l.issueNumber} — {l.topic}
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="button"
                        disabled={impactLogs.length === 0}
                        onClick={() => {
                          const target =
                            impactLogs.find((l) => l.id === selectedLoopLogId) || impactLogs[0];
                          if (target) handleCloseTheLoop(target);
                        }}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#D97706] text-[#0B132B] font-bold text-xs hover:bg-[#D97706]/90 disabled:opacity-50 transition-colors"
                      >
                        ضخ النتيجة في الشريحة 7 ومعاينتها
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/10 p-5 shadow-sm overflow-x-auto">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#0F172A]/10">
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-[#0B132B]">سجل الأثر الموثّق للإدارة العليا والرعاة</h3>
                        <p className="text-xs text-[#475569]">
                          <BidiText text="نقاط المرجعية = (الحفظ × 4) + (التعليقات × 3) + (VIP × 5) + نسبة الإكمال" />
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleExportImpactCSV}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0F766E]/90 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>تصدير تقرير الرعاة CSV</span>
                      </button>
                    </div>

                    <table className="w-full text-xs text-start border-collapse">
                      <thead>
                        <tr className="bg-white text-[#0B132B] border-b border-[#0F172A]/10">
                          <th className="p-3 text-start">العدد والموضوع</th>
                          <th className="p-3 text-start">المشاهدات</th>
                          <th className="p-3 text-start">الحفظ (4x)</th>
                          <th className="p-3 text-start">إكمال %</th>
                          <th className="p-3 text-start">VIP (مجمّع)</th>
                          <th className="p-3 text-start">نقاط المرجعية</th>
                          <th className="p-3 text-start">إجراء</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#0F172A]/10">
                        {impactLogs.map((log) => {
                          const score = log.saves * 4 + log.deepComments * 3 + log.vipCount * 5 + log.completionRate;
                          return (
                            <tr key={log.id} className="hover:bg-white/70">
                              <td className="p-3 font-bold text-[#0B132B]">
                                <BidiText text={`${log.issueNumber} • ${log.topic}`} />
                              </td>
                              <td className="p-3">
                                <bdi dir="ltr">{log.impressions.toLocaleString('en-US')}</bdi>
                              </td>
                              <td className="p-3 font-bold text-[#0F766E]">
                                <bdi dir="ltr">{log.saves}</bdi>
                              </td>
                              <td className="p-3">
                                <bdi dir="ltr">{log.completionRate}%</bdi>
                              </td>
                              <td className="p-3">
                                <strong className="text-[#8A5E14]">{log.vipCount}</strong> • {log.vipSector}
                              </td>
                              <td className="p-3 font-bold text-[#0B132B]">
                                <bdi dir="ltr">{score}</bdi>
                              </td>
                              <td className="p-3">
                                <button
                                  type="button"
                                  onClick={() => setImpactLogs((prev) => prev.filter((x) => x.id !== log.id))}
                                  className="px-2 py-1 rounded-md bg-[#FEF2F2] text-[#B91C1C] font-bold hover:bg-[#B91C1C] hover:text-white transition-colors"
                                >
                                  حذف
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* OFF-SCREEN REAL-DIMENSION CAPTURE CONTAINER (1080 x 1350) */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          width: '1080px',
          height: '1350px',
          pointerEvents: 'none',
          zIndex: -1
        }}
      >
        <div ref={captureContainerRef} style={{ width: '1080px', height: '1350px' }}>
          {activeIssue && captureTarget?.type === 'slide' && (
            <SlideCanvas
              issue={activeIssue}
              slideIndex={captureTarget.slideIndex ?? 0}
              editable={false}
              setField={() => {}}
              hideNavigationCue={true}
            />
          )}
          {activeIssue && captureTarget?.type === 'whatsapp' && (
            <WhatsAppCardCanvas
              issue={activeIssue}
              editable={false}
              setField={() => {}}
            />
          )}
        </div>
      </div>

      {/* FLOATING PROGRESS TOAST */}
      {exportProgress && (
        <div className="fixed bottom-5 start-5 z-50 w-80 rounded-2xl bg-[#0B132B] text-white p-4 shadow-2xl border border-white/15">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span>{exportProgress.label}</span>
            <span className="text-[#D97706]">
              <bdi dir="ltr">{exportProgress.percent}%</bdi>
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-[#D97706] transition-all duration-200"
              style={{ width: `${exportProgress.percent}%` }}
            />
          </div>
        </div>
      )}

      {/* IN-PAGE DELETE CONFIRMATION MODAL */}
      {deleteConfirmIssue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/15 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#0F172A]/10">
              <div className="flex items-center gap-2 text-[#B91C1C]">
                <Trash2 className="w-5 h-5" />
                <h2 className="text-base font-bold">تأكيد حذف العدد</h2>
              </div>
              <button
                onClick={() => setDeleteConfirmIssue(null)}
                className="p-1.5 rounded-lg hover:bg-[#ECEBE6] text-[#475569]"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-[#0F172A] leading-relaxed">
                هل أنت متأكد من حذف العدد{' '}
                <strong className="text-[#0B132B]">
                  <BidiText text={`${deleteConfirmIssue.issueNumber} — ${deleteConfirmIssue.title}`} />
                </strong>
                ؟ لا يمكن التراجع عن هذه العملية بعد الحذف.
              </p>
              <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#0F172A]/10">
                <button
                  onClick={() => setDeleteConfirmIssue(null)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-[#475569] hover:bg-[#ECEBE6] transition-colors"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleConfirmDeleteIssue}
                  disabled={isExporting}
                  className="px-5 py-2 rounded-xl bg-[#B91C1C] text-white text-sm font-semibold hover:bg-[#B91C1C]/90 disabled:opacity-50 transition-colors"
                >
                  تأكيد الحذف
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EXPORT SLIDE SELECTION & QUALITY MODAL (PDF & ZIP) */}
      {exportSelectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#F8F7F3] border border-[#0F172A]/15 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-[#0B132B] text-white">
              <div className="flex items-center gap-2">
                {exportSelectModal === 'pdf' ? (
                  <FileText className="w-5 h-5 text-[#D97706]" />
                ) : (
                  <Archive className="w-5 h-5 text-[#D97706]" />
                )}
                <h2 className="text-base font-bold">
                  <BidiText
                    text={
                      exportSelectModal === 'pdf'
                        ? 'اختيار الشرائح لتصدير PDF'
                        : 'اختيار عناصر الحزمة لتصدير ZIP'
                    }
                  />
                </h2>
              </div>
              <button
                onClick={() => setExportSelectModal(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-2 p-3 rounded-xl bg-white border border-[#0F172A]/10">
                <span className="text-xs font-bold text-[#475569]">
                  <BidiText text="جودة التصدير (تُطبَّق على PDF و ZIP و PNG)" />
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 1.5 as ExportQuality, label: 'عادية 1.5x' },
                    { value: 2 as ExportQuality, label: 'عالية 2x' }
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setExportQuality(opt.value)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors ${
                        exportQuality === opt.value
                          ? 'bg-[#0B132B] text-white border-[#0B132B]'
                          : 'bg-[#F8F7F3] text-[#0F172A] border-[#0F172A]/10 hover:bg-[#ECEBE6]'
                      }`}
                    >
                      <BidiText text={opt.label} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#475569]">
                  <BidiText text={`المحدد: ${selectedExportSlides.length} من 7 شرائح`} />
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedExportSlides([0, 1, 2, 3, 4, 5, 6])}
                    className="font-semibold text-[#0F766E] hover:underline"
                  >
                    تحديد الكل
                  </button>
                  <span className="text-[#475569]">•</span>
                  <button
                    type="button"
                    onClick={() => setSelectedExportSlides([])}
                    className="font-semibold text-[#475569] hover:underline"
                  >
                    إلغاء الكل
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {SLIDE_LABELS.map((label, idx) => {
                  const checked = selectedExportSlides.includes(idx);
                  return (
                    <label
                      key={idx}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-white border-[#0B132B]/40'
                          : 'bg-transparent border-[#0F172A]/10 hover:bg-white/60'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleExportSlide(idx)}
                        className="w-4 h-4 accent-[#0B132B] rounded"
                      />
                      <span className="text-sm font-medium text-[#0F172A]">
                        <BidiText text={label} />
                      </span>
                    </label>
                  );
                })}
              </div>

              {exportSelectModal === 'zip' && (
                <div className="pt-2 border-t border-[#0F172A]/10">
                  <label className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#ECFDF5] border border-[#0F766E]/25 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeWhatsAppInZip}
                      onChange={(e) => setIncludeWhatsAppInZip(e.target.checked)}
                      className="w-4 h-4 accent-[#0F766E] rounded"
                    />
                    <span className="text-sm font-semibold text-[#0F766E]">
                      <BidiText text="تضمين بطاقة ملخص واتساب (WhatsApp)" />
                    </span>
                  </label>
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#0F172A]/10">
                <button
                  type="button"
                  onClick={() => setExportSelectModal(null)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-[#475569] hover:bg-[#ECEBE6] transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  disabled={
                    selectedExportSlides.length === 0 &&
                    !(exportSelectModal === 'zip' && includeWhatsAppInZip)
                  }
                  onClick={() => {
                    if (exportSelectModal === 'pdf') {
                      handleExportPDF(selectedExportSlides, exportQuality);
                    } else {
                      handleExportZIP(selectedExportSlides, includeWhatsAppInZip, exportQuality);
                    }
                  }}
                  className="px-5 py-2 rounded-xl bg-[#0B132B] text-white text-sm font-semibold hover:bg-[#131F42] disabled:opacity-45 transition-colors"
                >
                  {exportSelectModal === 'pdf' ? 'بدء تصدير PDF' : 'بدء تنزيل ZIP'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI ISSUE GENERATOR MODAL */}
      <AIGeneratorModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        nextIssueNumber={nextIssueNumber}
        onGenerated={(newIssue) => {
          setIssues((prev) => [newIssue, ...prev]);
          setActiveIssueId(newIssue.id);
          setActiveSlideIdx(0);
          setViewMode('slides');
        }}
      />
    </div>
  );
}
