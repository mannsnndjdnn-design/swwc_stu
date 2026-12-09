import crypto from 'crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const ALLOWED_SLIDE4_TEMPLATES = new Set([
  'comparison-matrix',
  'iceberg',
  'triad-breakdown',
  'step-pathway',
  'qualitative-themes'
]);

const ALLOWED_SLIDE5_CHARTS = new Set([
  'horizontal-bars',
  'stacked-bar',
  'vertical-timeline'
]);

const ALLOWED_STUDY_TYPES = new Set(['prisma', 'qualitative', 'survey']);

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    subtitle: { type: 'STRING' },
    slide1: {
      type: 'OBJECT',
      properties: {
        badge: { type: 'STRING' },
        headline: { type: 'STRING' },
        subtitle: { type: 'STRING' },
        evidenceBadge: { type: 'STRING' },
        visibleInReportsLabel: { type: 'STRING' },
        visibleInReports: { type: 'STRING' },
        blindSpotRealityLabel: { type: 'STRING' },
        blindSpotReality: { type: 'STRING' },
        swipeCue: { type: 'STRING' }
      },
      required: [
        'badge',
        'headline',
        'subtitle',
        'evidenceBadge',
        'visibleInReportsLabel',
        'visibleInReports',
        'blindSpotRealityLabel',
        'blindSpotReality',
        'swipeCue'
      ]
    },
    slide2: {
      type: 'OBJECT',
      properties: {
        eyebrow: { type: 'STRING' },
        headline: { type: 'STRING' },
        commonAssumptionLabel: { type: 'STRING' },
        commonAssumption: { type: 'STRING' },
        blindSpotLabel: { type: 'STRING' },
        blindSpot: { type: 'STRING' },
        callout: { type: 'STRING' }
      },
      required: [
        'eyebrow',
        'headline',
        'commonAssumptionLabel',
        'commonAssumption',
        'blindSpotLabel',
        'blindSpot',
        'callout'
      ]
    },
    slide3: {
      type: 'OBJECT',
      properties: {
        eyebrow: { type: 'STRING' },
        headline: { type: 'STRING' },
        methodBadge: { type: 'STRING' },
        kpiValue: { type: 'STRING' },
        kpiLabel: { type: 'STRING' },
        keyFindings: { type: 'ARRAY', items: { type: 'STRING' } },
        body: { type: 'STRING' },
        contextNote: { type: 'STRING' }
      },
      required: [
        'eyebrow',
        'headline',
        'methodBadge',
        'kpiValue',
        'kpiLabel',
        'keyFindings',
        'body',
        'contextNote'
      ]
    },
    slide4: {
      type: 'OBJECT',
      properties: {
        eyebrow: { type: 'STRING' },
        headline: { type: 'STRING' },
        leftTitle: { type: 'STRING' },
        leftItems: { type: 'ARRAY', items: { type: 'STRING' } },
        rightTitle: { type: 'STRING' },
        rightItems: { type: 'ARRAY', items: { type: 'STRING' } },
        cards: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              description: { type: 'STRING' }
            },
            required: ['title', 'description']
          }
        }
      },
      required: ['eyebrow', 'headline', 'leftTitle', 'leftItems', 'rightTitle', 'rightItems', 'cards']
    },
    slide5: {
      type: 'OBJECT',
      properties: {
        eyebrow: { type: 'STRING' },
        headline: { type: 'STRING' },
        chartTitle: { type: 'STRING' },
        data: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              label: { type: 'STRING' },
              value: { type: 'NUMBER' },
              unit: { type: 'STRING' },
              color: { type: 'STRING' }
            },
            required: ['label', 'value', 'unit', 'color']
          }
        },
        insight: { type: 'STRING' },
        source: { type: 'STRING' }
      },
      required: ['eyebrow', 'headline', 'chartTitle', 'data', 'insight', 'source']
    },
    slide6: {
      type: 'OBJECT',
      properties: {
        eyebrow: { type: 'STRING' },
        headline: { type: 'STRING' },
        recommendations: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              action: { type: 'STRING' }
            },
            required: ['title', 'action']
          }
        },
        roiLabel: { type: 'STRING' },
        roiStatement: { type: 'STRING' }
      },
      required: ['eyebrow', 'headline', 'recommendations', 'roiLabel', 'roiStatement']
    },
    slide7: {
      type: 'OBJECT',
      properties: {
        eyebrow: { type: 'STRING' },
        quote: { type: 'STRING' },
        discussionQuestion: { type: 'STRING' },
        ctaLabel: { type: 'STRING' },
        referenceLabel: { type: 'STRING' },
        referenceText: { type: 'STRING' },
        attribution: { type: 'STRING' }
      },
      required: [
        'eyebrow',
        'quote',
        'discussionQuestion',
        'ctaLabel',
        'referenceLabel',
        'referenceText',
        'attribution'
      ]
    },
    whatsappSummary: {
      type: 'OBJECT',
      properties: {
        headline: { type: 'STRING' },
        keyStat: { type: 'STRING' },
        keyStatLabel: { type: 'STRING' },
        blindSpotSummary: { type: 'STRING' },
        threeTakeaways: { type: 'ARRAY', items: { type: 'STRING' } },
        saudiContextLabel: { type: 'STRING' },
        saudiContext: { type: 'STRING' },
        reference: { type: 'STRING' },
        footerNote: { type: 'STRING' }
      },
      required: [
        'headline',
        'keyStat',
        'keyStatLabel',
        'blindSpotSummary',
        'threeTakeaways',
        'saudiContextLabel',
        'saudiContext',
        'reference',
        'footerNote'
      ]
    },
    publishingKit: {
      type: 'OBJECT',
      properties: {
        linkedinOfficial: { type: 'STRING' },
        firstComment: { type: 'STRING' },
        leadershipPost: { type: 'STRING' },
        seoFileName: { type: 'STRING' },
        xThread: { type: 'ARRAY', items: { type: 'STRING' } },
        linkedinPoll: {
          type: 'OBJECT',
          properties: {
            question: { type: 'STRING' },
            options: { type: 'ARRAY', items: { type: 'STRING' } }
          },
          required: ['question', 'options']
        },
        managerPitch: {
          type: 'OBJECT',
          properties: {
            opening30s: { type: 'STRING' },
            pilotProposal: { type: 'STRING' },
            kpis: { type: 'STRING' }
          },
          required: ['opening30s', 'pilotProposal', 'kpis']
        }
      },
      required: [
        'linkedinOfficial',
        'firstComment',
        'leadershipPost',
        'seoFileName',
        'xThread',
        'linkedinPoll',
        'managerPitch'
      ]
    }
  },
  required: [
    'title',
    'subtitle',
    'slide1',
    'slide2',
    'slide3',
    'slide4',
    'slide5',
    'slide6',
    'slide7',
    'whatsappSummary',
    'publishingKit'
  ]
};

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'الطريقة غير مسموح بها. استخدم POST فقط.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('[api/generate] Missing GEMINI_API_KEY environment variable');
    return res.status(500).json({ error: 'إعدادات الخادم غير مكتملة (مفتاح الذكاء الاصطناعي مفقود).' });
  }

  const expectedSecret = process.env.APP_SHARED_SECRET;
  if (expectedSecret) {
    const provided = Array.isArray(req.headers['x-app-secret'])
      ? req.headers['x-app-secret'][0]
      : req.headers['x-app-secret'] || '';
    if (!provided || !safeEqual(provided, expectedSecret)) {
      return res.status(401).json({ error: 'غير مصرّح بالوصول. يرجى التحقق من رمز الحماية (x-app-secret).' });
    }
  }

  const {
    topic,
    studySummary = '',
    studyType = 'prisma',
    slide4Template,
    slide5ChartType,
    nextIssueNumber
  } = req.body || {};

  if (typeof topic !== 'string' || !topic.trim() || topic.trim().length > 200) {
    return res.status(400).json({ error: 'عنوان العدد مطلوب ويجب ألا يتجاوز 200 حرف.' });
  }
  if (typeof studySummary !== 'string' || studySummary.length > 4000) {
    return res.status(400).json({ error: 'ملخص الدراسة يجب ألا يتجاوز 4000 حرف.' });
  }
  if (!ALLOWED_STUDY_TYPES.has(studyType)) {
    return res.status(400).json({ error: 'نوع المنهجية العلمية غير صالح.' });
  }
  if (!ALLOWED_SLIDE4_TEMPLATES.has(slide4Template)) {
    return res.status(400).json({ error: 'قالب الشريحة 4 غير صالح.' });
  }
  if (!ALLOWED_SLIDE5_CHARTS.has(slide5ChartType)) {
    return res.status(400).json({ error: 'قالب الرسم البياني للشريحة 5 غير صالح.' });
  }
  if (typeof nextIssueNumber !== 'string' || !/^#\d{1,4}$/.test(nextIssueNumber.trim())) {
    return res.status(400).json({ error: 'رقم العدد غير صالح.' });
  }

  const methodologyGuidance =
    studyType === 'qualitative'
‎      ? 'الدراسة نوعية (Qualitative): التزم بعدم التعميم الإحصائي، وأوضح أن النتائج لفهم العمق السياقي والميداني، واملأ 4 محاور في slide4.cards.'
      : studyType === 'survey'
‎      ? 'الدراسة مسح ميداني/مقارنة معيارية (Survey): وضّح الفجوة المقارنة والارتباط الرصدي دون ادعاء سببية تجريبية غير مثبتة.'
‎      : 'الدراسة مراجعة منهجية (PRISMA): ميّز بوضوح بين الدليل التجريبي المباشر والارتباط الرصدي.';

  const systemInstruction = `أنت رئيس تحرير تنفيذي ومستشار قيادة وموارد بشرية متخصص في سوق العمل السعودي ومؤتمر SWWC للرفاهية في بيئة العمل.
‎مهمتك: توليد عدد كامل وجاهز للنشر من سلسلة «النقطة العمياء» بصيغة JSON مطابقة تماماً للـ Schema.
‎قواعد صارمة:
‎- اللغة: عربية تنفيذية راقية، حادة، واضحة، خالية من الحشو الإنشائي والمبالغات.
‎- طول النص: حافظ على كل شريحة مركزة (أقل من 45 كلمة للشريحة الواحدة).
‎- الأمانة العلمية: لا تختلق مراجع علمية أو إحصاءات؛ إن لم تتوفر بيانات موثوقة اكتب [يحتاج مصدر] مكان الرقم أو المرجع.
‎- المنهجية المختارة (${studyType}): ${methodologyGuidance}
‎- الشريحة 1: أضف شارة دليل علمي دقيقة ومقارنة سريعة (ما يظهر في تقارير المدير مقابل ما يحدث في النقطة العمياء).
‎- الشريحة 3: اربطها بواقع بيئة العمل السعودية ورؤية 2030، وأضف شارة ضبط منهجي (methodBadge) و3 نتائج مرقمة مركزة (keyFindings).
‎- الشريحة 4: استخدم القالب المطلوب (${slide4Template}) واملأ جميع الحقول المناسبة له (4 بطاقات في cards إذا كان qualitative-themes).
‎- الشريحة 5: استخدم الرسم البياني المطلوب (${slide5ChartType}) بأرقام منطقية دقيقة بين 10 و 95 مستندة إلى البيانات المقدمة أو الموثوقة فقط.
‎- الشريحة 6: أضف شريط الأثر المتوقع للمنظمة (ROI).
‎- الشريحة 7: أضف توثيقاً علمياً دقيقاً (referenceText)، وإلا اكتب [يحتاج مصدر].
‎- بطاقة واتساب: أضف شريط السياق السعودي والمرجع العلمي.
‎- حقيبة النشر (وفق أفضل ممارسات LinkedIn 2026):
  1. linkedinOfficial: بين 100 و 180 كلمة، أول 120 حرفاً خطّاف قوي، 2 إلى 3 هاشتاقات فقط (#النقطة_العمياء #مجتمع_SWWC #الرفاه_الوظيفي)، وبدون روابط خارجية في المتن (أشر إلى وجود الرابط في التعليق الأول).
  2. firstComment: نص قصير للتعليق الأول المثبّت يحتوي المرجع والرابط (أو [أضف رابط الدراسة]).
  3. leadershipPost: منشور مختصر من منظور قائد تنفيذي للنشر في الساعة الذهبية الأولى.
  4. seoFileName: اسم ملف PDF بالإنجليزية بين 15 و 85 حرفاً.
  5. xThread: مصفوفة من 5 تغريدات مرقمة (1/5 إلى 5/5)، كل تغريدة أقل من 260 حرفاً.
  6. linkedinPoll: سؤال استطلاع بعد 48 ساعة + 4 خيارات بالضبط، كل خيار 30 حرفاً أو أقل.
  7. managerPitch: مقسّم إلى 3 أجزاء (opening30s، pilotProposal، kpis).`;

  const userPrompt = `رقم العدد: ${nextIssueNumber.trim()}
‎نوع المنهجية العلمية: ${studyType}
‎عنوان أو فكرة العدد: ${topic.trim()}
‎ملخص الدراسة أو الأرقام والإحصائيات المقدمة: ${studySummary.trim() || 'لم تُرفق دراسة محددة؛ التزم بعدم اختلاق مراجع أو إحصاءات واكتب [يحتاج مصدر] مكان أي رقم أو مرجع غير موثوق.'}
‎قالب الشريحة 4 المطلوب: ${slide4Template}
‎قالب الرسم البياني للشريحة 5 المطلوب: ${slide5ChartType}`;

  const payload = {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA,
      temperature: 0.4
    }
  };

  try {
    const upstream = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify(payload)
      }
    );

    if (!upstream.ok) {
      const errorText = await upstream.text();
      console.error('[api/generate] Gemini API error:', {
        status: upstream.status,
        body: errorText
      });
      return res.status(502).json({
        error: 'تعذّر الاتصال بخدمة الذكاء الاصطناعي حالياً. يرجى المحاولة لاحقاً.'
      });
    }

    const data = await upstream.json();
    return res.status(200).json(data);
  } catch (err) {
    console.error('[api/generate] Unexpected error:', err);
    return res.status(502).json({
      error: 'حدث خطأ غير متوقع أثناء الاتصال بخدمة الذكاء الاصطناعي. يرجى المحاولة لاحقاً.'
    });
  }
}
