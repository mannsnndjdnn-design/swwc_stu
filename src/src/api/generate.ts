import crypto from 'crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const ALLOWED_SLIDE4_TEMPLATES = new Set([
  'comparison-matrix',
  'iceberg',
  'triad-breakdown',
  'step-pathway'
]);

const ALLOWED_SLIDE5_CHARTS = new Set([
  'horizontal-bars',
  'stacked-bar',
  'vertical-timeline'
]);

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
            required: ['label', 'value']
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
        leadershipPost: { type: 'STRING' },
        seoFileName: { type: 'STRING' },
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
      required: ['linkedinOfficial', 'leadershipPost', 'seoFileName', 'managerPitch']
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

/** Constant-time secret comparison to prevent timing attacks */
function isValidSharedSecret(provided: string | string[] | undefined, expected: string): boolean {
  if (typeof provided !== 'string' || !provided) return false;
  const providedBuf = Buffer.from(provided, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');
  if (providedBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Require shared secret header to protect endpoint from abuse
  const expectedSecret = process.env.APP_SHARED_SECRET;
  if (!expectedSecret) {
    console.error('[api/generate] APP_SHARED_SECRET is not configured on the server.');
    return res.status(500).json({ error: 'إعدادات الحماية على الخادم غير مكتملة.' });
  }

  const providedSecret = req.headers['x-app-secret'];
  if (!isValidSharedSecret(providedSecret, expectedSecret)) {
    return res.status(401).json({ error: 'غير مصرح بالوصول.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('[api/generate] GEMINI_API_KEY is not configured on the server.');
    return res.status(500).json({ error: 'إعدادات الخدمة على الخادم غير مكتملة.' });
  }

  const { topic, studySummary = '', slide4Template, slide5ChartType, nextIssueNumber } = req.body || {};

  if (typeof topic !== 'string' || !topic.trim() || topic.trim().length > 200) {
    return res.status(400).json({ error: 'عنوان العدد مطلوب ويجب ألا يتجاوز 200 حرف.' });
  }
  if (typeof studySummary !== 'string' || studySummary.length > 4000) {
    return res.status(400).json({ error: 'ملخص الدراسة يجب ألا يتجاوز 4000 حرف.' });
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

  const systemInstruction = `أنت رئيس تحرير تنفيذي ومستشار قيادة وموارد بشرية متخصص في سوق العمل السعودي ومؤتمر SWWC للرفاهية في بيئة العمل.
مهمتك: توليد عدد كامل وجاهز للنشر من سلسلة «النقطة العمياء» بصيغة JSON مطابقة تماماً للـ Schema.
قواعد صارمة:
- اللغة: عربية تنفيذية راقية، حادة، واضحة، خالية من الحشو الإنشائي والمبالغات.
- طول النص: حافظ على كل شريحة مركزة (أقل من 45 كلمة للشريحة الواحدة).
- الأمانة العلمية: لا تختلق مراجع علمية أو إحصاءات؛ إن لم تتوفر بيانات موثوقة اكتب [يحتاج مصدر] مكان الرقم أو المرجع.
- الشريحة 1: أضف شارة دليل علمي دقيقة ومقارنة سريعة (ما يظهر في تقارير المدير مقابل ما يحدث في النقطة العمياء).
- الشريحة 3: اربطها بواقع بيئة العمل السعودية ورؤية 2030، وأضف شارة ضبط منهجي (methodBadge) و3 نتائج مرقمة مركزة (keyFindings).
- الشريحة 4: استخدم القالب المطلوب (${slide4Template}) واملأ جميع الحقول المناسبة له.
- الشريحة 5: استخدم الرسم البياني المطلوب (${slide5ChartType}) بأرقام منطقية دقيقة بين 10 و 95 مستندة إلى البيانات المقدمة أو الموثوقة فقط.
- الشريحة 6: أضف شريط الأثر المتوقع للمنظمة (ROI).
- الشريحة 7: أضف توثيقاً علمياً دقيقاً (referenceText)، وإلا اكتب [يحتاج مصدر].
- بطاقة واتساب: أضف شريط السياق السعودي والمرجع العلمي.
- حقيبة النشر: أضف منشور LinkedIn الرسمي، منشور القادة، اسم ملف PDF محسّن لمحركات البحث باللغة الإنجليزية (seoFileName)، وسيناريو عرض المدير مقسّماً إلى 3 أجزاء (opening30s، pilotProposal، kpis).`;

  const userPrompt = `رقم العدد: ${nextIssueNumber.trim()}
عنوان أو فكرة العدد: ${topic.trim()}
ملخص الدراسة أو الأرقام والإحصائيات المقدمة: ${studySummary.trim() || 'لم تُرفق دراسة محددة؛ التزم بعدم اختلاق مراجع أو إحصاءات واكتب [يحتاج مصدر] مكان أي رقم أو مرجع غير موثوق.'}
قالب الشريحة 4 المطلوب: ${slide4Template}
قالب الرسم البياني للشريحة 5 المطلوب: ${slide5ChartType}`;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA
    }
  };

  try {
    const geminiUrl =
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent';
    const upstream = await fetch(geminiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(payload)
    });

    if (!upstream.ok) {
      const errorText = await upstream.text().catch(() => '');
      console.error('[api/generate] Gemini upstream error:', {
        status: upstream.status,
        body: errorText
      });
      return res.status(502).json({
        error: 'تعذّر توليد العدد من خدمة الذكاء الاصطناعي حالياً. يرجى المحاولة لاحقاً.'
      });
    }

    const data = await upstream.json();
    return res.status(200).json(data);
  } catch (err) {
    console.error('[api/generate] Unexpected server error:', err);
    return res.status(502).json({
      error: 'حدث خطأ أثناء الاتصال بخدمة الذكاء الاصطناعي. يرجى المحاولة لاحقاً.'
    });
  }
}
