/**
 * Article text for the four guides the seed creates as drafts (outline only). Used by `npm run samples:publish`.
 * General information, written so the owner can review and publish it. Check the LDA steps and the rates
 * against current rules and SHRIM's real prices before launch.
 */
import type { L } from '../data'
import type { Block } from '../lexical'
import type { SAMPLE_GUIDE_SLUGS } from './registry'

export type GuideContent = {
  excerpt: L<string>; metaTitle: L<string>; metaDescription: L<string>
  cover: string; relatedService: string; publishedDaysAgo: number
  content: L<Block[]>
}

export const guideContent: Record<(typeof SAMPLE_GUIDE_SLUGS)[number], GuideContent> = {
  'lucknow-ghar-banwane-ka-kharcha-2026': {
    cover: 'guide-cost', relatedService: 'house-construction', publishedDaysAgo: 40,
    excerpt: {
      en: 'What really decides the cost per sq ft, typical ranges by quality tier, the extras people forget, and how to read an estimate.',
      hi: 'प्रति sq ft खर्चा असल में किन बातों से तय होता है, quality tier के हिसाब से आम रेट, भूले जाने वाले खर्चे, और estimate कैसे पढ़ें।',
    },
    metaTitle: { en: 'House construction cost in Lucknow 2026 – per sq ft guide', hi: 'लखनऊ में घर बनवाने का खर्चा 2026 – प्रति sq ft गाइड' },
    metaDescription: {
      en: 'Cost of building a house in Lucknow in 2026: rates per sq ft by quality tier, extras, hidden costs and how to read an estimate.',
      hi: '2026 में लखनऊ में घर बनवाने का खर्चा: quality tier के हिसाब से प्रति sq ft रेट, अलग से जुड़ने वाले खर्चे, छुपे खर्चे और estimate पढ़ने का तरीक़ा।',
    },
    content: {
      en: [
        ['p', '“Ghar banwane mein kitna kharcha aayega?” is the first question every plot owner asks. The honest answer: it depends on the size of the house, the number of floors and the finish you choose. This guide explains what drives the cost, so you can plan with confidence and read any estimate properly.'],
        ['h2', 'What decides the cost per sq ft'],
        ['ul', [
          '**Finish quality** – tiles, sanitaryware, doors, windows, paint and electrical fittings make the biggest difference between a basic and a premium house.',
          '**Structure** – soil condition, the number of floors and column spans decide how much cement and steel goes in.',
          '**Design** – a simple, compact plan costs less than one with many corners, cantilevers and projections.',
          '**Site conditions** – a narrow lane, a low-lying plot that needs filling, or no space to store material adds labour and time.',
        ]],
        ['h2', 'Typical ranges by quality tier'],
        ['p', 'For a complete house in Lucknow in 2026, construction usually costs within these bands (per sq ft of built-up area, all floors together):'],
        ['ul', [
          '**Basic: from about ₹1,800 per sq ft** – a sound structure with practical, budget-friendly finishing.',
          '**Standard: from about ₹2,100 per sq ft** – better tiles, fittings and paint for everyday comfort.',
          '**Premium: ₹2,600 per sq ft and above** – high-end finishes, a designer elevation and premium fittings.',
        ]],
        ['p', 'Example: a G+1 house on a 1,200 sq ft plot, with about 1,000 sq ft built on each floor, has 2,000 sq ft of built-up area. In the standard tier that is roughly 2,000 × ₹2,100 = ₹42 lakh before extras. Try your own numbers in our [cost calculator](/cost-calculator).'],
        ['h2', 'Extras people forget to budget for'],
        ['ul', ['Boundary wall and main gate', 'Car porch or parking', 'Basement – priced separately because of excavation and waterproofing', 'Map approval fees and the architect’s charges', 'Electricity and water connections', 'Modular kitchen, wardrobes and furniture, unless they are in the estimate']],
        ['h2', 'Hidden costs that cause most disputes'],
        ['p', 'Most fights are not about the rate per sq ft – they are about what the rate included. If an estimate does not name the brand of cement and steel, the size and rate of tiles, or the number of electrical points, assume those can change later. Keep 10–15% aside for changes you decide on during the work.'],
        ['h2', 'How to read an estimate'],
        ['ol', [
          'Check that every major item is listed with quantity, brand and rate.',
          'Ask what is **not** included, and compare the exclusions as well as the total.',
          'See how payments are linked to stages of work – plinth, each slab, plaster, finishing.',
          'Make sure the schedule and warranty terms are written in the agreement.',
        ]],
        ['h2', 'Next step'],
        ['p', 'Use the [cost calculator](/cost-calculator) for a quick range, then [book a free site visit](/site-visit). We will look at your plot and give you an item-wise estimate in writing.'],
      ],
      hi: [
        ['p', '“घर बनवाने में कितना खर्चा आएगा?” – हर प्लॉट मालिक का पहला सवाल यही होता है। सीधा जवाब है: यह घर के साइज़, मंज़िलों की संख्या और आपकी चुनी finishing पर निर्भर करता है। इस गाइड में समझिए कि खर्चा किन बातों से तय होता है, ताकि आप भरोसे से प्लान कर सकें और किसी भी estimate को ठीक से पढ़ सकें।'],
        ['h2', 'प्रति sq ft खर्चा किन बातों से तय होता है'],
        ['ul', [
          '**Finishing की क्वालिटी** – टाइल, सैनिटरी, दरवाज़े, खिड़कियाँ, पेंट और बिजली की फ़िटिंग से ही बेसिक और प्रीमियम घर में सबसे बड़ा फ़र्क़ आता है।',
          '**Structure** – मिट्टी कैसी है, कितनी मंज़िलें हैं और कॉलम के बीच कितनी दूरी है, इससे तय होता है कि कितना सीमेंट और सरिया लगेगा।',
          '**Design** – सीधा और compact नक्शा सस्ता पड़ता है, बहुत सारे कोनों, cantilever और बाहर निकले हिस्सों वाला design महँगा।',
          '**साइट की हालत** – पतली गली, नीचा प्लॉट जिसमें भराई करनी पड़े, या सामान रखने की जगह न हो, तो मज़दूरी और समय दोनों बढ़ते हैं।',
        ]],
        ['h2', 'Quality tier के हिसाब से आम रेट'],
        ['p', '2026 में लखनऊ में पूरा घर बनवाने का खर्चा आमतौर पर इन दायरों में आता है (बिल्ट-अप एरिया के प्रति sq ft, सारी मंज़िलें मिलाकर):'],
        ['ul', [
          '**बेसिक: लगभग ₹1,800 प्रति sq ft से** – मज़बूत structure और बजट के हिसाब से काम चलाऊ finishing।',
          '**स्टैंडर्ड: लगभग ₹2,100 प्रति sq ft से** – रोज़ के आराम के लिए बेहतर टाइल, फ़िटिंग और पेंट।',
          '**प्रीमियम: ₹2,600 प्रति sq ft और ऊपर** – ऊँचे दर्जे की finishing, designer elevation और प्रीमियम फ़िटिंग।',
        ]],
        ['p', 'उदाहरण: 1,200 sq ft के प्लॉट पर G+1 घर, हर मंज़िल पर लगभग 1,000 sq ft बना हुआ – यानी कुल 2,000 sq ft बिल्ट-अप। स्टैंडर्ड tier में यह लगभग 2,000 × ₹2,100 = ₹42 लाख होता है, अलग से जुड़ने वाले खर्चों के बिना। अपने आँकड़ों से हमारे [cost calculator](/hi/cost-calculator) में देखिए।'],
        ['h2', 'अलग से जुड़ने वाले खर्चे जो लोग भूल जाते हैं'],
        ['ul', ['बाउंड्री वॉल और मेन गेट', 'कार पोर्च या पार्किंग', 'बेसमेंट – खुदाई और वॉटरप्रूफ़िंग की वजह से इसका रेट अलग होता है', 'नक्शा पास कराने की फ़ीस और आर्किटेक्ट का चार्ज', 'बिजली और पानी का कनेक्शन', 'मॉड्यूलर किचन, अलमारियाँ और फ़र्नीचर – अगर estimate में शामिल न हों']],
        ['h2', 'छुपे खर्चे जिनसे सबसे ज़्यादा झगड़े होते हैं'],
        ['p', 'ज़्यादातर झगड़े प्रति sq ft रेट पर नहीं, इस बात पर होते हैं कि रेट में क्या-क्या शामिल था। अगर estimate में सीमेंट और सरिये का ब्रांड, टाइल का साइज़ और रेट, या बिजली के पॉइंट की गिनती नहीं लिखी, तो मानकर चलिए कि ये बाद में बदल सकते हैं। काम के दौरान आप जो बदलाव करेंगे, उनके लिए 10–15% अलग रखिए।'],
        ['h2', 'Estimate कैसे पढ़ें'],
        ['ol', [
          'देखिए कि हर बड़ी चीज़ मात्रा, ब्रांड और रेट के साथ लिखी है।',
          'पूछिए कि क्या-क्या **शामिल नहीं** है, और सिर्फ़ total नहीं, ये बातें भी मिलाइए।',
          'देखिए कि पेमेंट काम के stages से जुड़ा है – प्लिंथ, हर छत (slab), प्लास्टर, finishing।',
          'पक्का कीजिए कि schedule और warranty की शर्तें agreement में लिखी हैं।',
        ]],
        ['h2', 'अगला क़दम'],
        ['p', 'जल्दी अंदाज़े के लिए [cost calculator](/hi/cost-calculator) इस्तेमाल कीजिए, फिर [फ्री साइट विज़िट बुक कीजिए](/hi/site-visit)। हम आपका प्लॉट देखकर लिखित में एक-एक चीज़ का estimate देंगे।'],
      ],
    },
  },

  'lda-naksha-approval-process': {
    cover: 'guide-lda', relatedService: 'house-construction', publishedDaysAgo: 30,
    excerpt: {
      en: 'Who needs a sanctioned map, the documents to keep ready, the usual steps, and the common reasons for delay.',
      hi: 'किसे नक्शा पास कराना ज़रूरी है, कौन-से कागज़ात तैयार रखें, आम प्रक्रिया क्या है, और देरी अक्सर क्यों होती है।',
    },
    metaTitle: { en: 'LDA naksha approval in Lucknow – step by step', hi: 'लखनऊ में LDA से नक्शा पास कराना – step by step' },
    metaDescription: {
      en: 'How building plan (naksha) approval works in Lucknow: who needs it, documents, the step-by-step process and common reasons for delay.',
      hi: 'लखनऊ में नक्शा पास कैसे होता है: किसे ज़रूरी है, कागज़ात, step-by-step प्रक्रिया और देरी के आम कारण।',
    },
    content: {
      en: [
        ['p', 'Before you build in Lucknow, the building plan (naksha) for your plot has to be sanctioned by the authority for that area – for most of the city, the Lucknow Development Authority (LDA). Building without a sanctioned map can lead to notices or sealing, and to trouble later when you sell the house or apply for a home loan.'],
        ['p', 'Rules, fees and forms change from time to time. Use this guide to understand the process, and always confirm the current requirements with LDA or a registered architect before you apply.'],
        ['h2', 'Who needs approval'],
        ['p', 'Anyone building a new house, adding a floor or making major structural changes on a plot within LDA limits. Some colonies come under other bodies, such as the Awas Vikas Parishad or the municipal corporation, so first check which authority your plot falls under.'],
        ['h2', 'Documents to keep ready'],
        ['ul', [
          'Sale deed (registry) of the plot in the owner’s name',
          'Mutation (dakhil-kharij) or khatauni that shows ownership',
          'The latest house tax receipt, if one applies to the plot',
          'Site plan and building drawings made by a registered architect',
          'Structural drawings or a structural safety certificate, where required',
          'Identity proof and photographs of the owner',
          'No-objection certificates if your plot needs them – for example near a highway, an airport or a heritage site',
        ]],
        ['h2', 'Step-by-step process'],
        ['ol', [
          'Check the land use and the rules for your plot: setbacks, permitted coverage, number of floors and height.',
          'Get the drawings made by a registered architect according to the building bye-laws.',
          'Apply on the Uttar Pradesh online building plan approval portal and upload the documents.',
          'Pay the fees calculated for your application.',
          'Answer any objections, and allow the site inspection if one is scheduled.',
          'Download the sanctioned map once it is approved, and keep a copy at the site.',
        ]],
        ['h2', 'Common reasons for delay'],
        ['ul', ['Ownership papers that do not match – name spellings, khasra or plot numbers', 'Drawings that break the setback or height rules', 'Missing no-objection certificates', 'Incomplete uploads or unclear scans']],
        ['h2', 'When to start construction'],
        ['p', 'Start only after the map is sanctioned, and build exactly as per the approved drawing. Changes made on site without approval cause problems at completion, at sale or when you apply for a bank loan.'],
        ['h2', 'How SHRIM can help'],
        ['p', 'We work with registered architects and can guide you on the documents and the process. The approval itself is given by the authority, and its timing is in their hands. [Book a free site visit](/site-visit) and keep your plot papers ready – we will tell you what is missing.'],
      ],
      hi: [
        ['p', 'लखनऊ में घर बनाने से पहले आपके प्लॉट का नक्शा उस इलाक़े की अथॉरिटी से पास होना ज़रूरी है – शहर के ज़्यादातर हिस्से के लिए लखनऊ विकास प्राधिकरण (LDA)। बिना पास नक्शे के निर्माण पर नोटिस आ सकता है या सीलिंग हो सकती है, और बाद में घर बेचने या होम लोन लेने में दिक़्क़त आती है।'],
        ['p', 'नियम, फ़ीस और फ़ॉर्म समय-समय पर बदलते रहते हैं। इस गाइड से प्रक्रिया समझिए, और आवेदन से पहले मौजूदा नियम LDA या किसी रजिस्टर्ड आर्किटेक्ट से ज़रूर पक्के कर लीजिए।'],
        ['h2', 'किसे नक्शा पास कराना ज़रूरी है'],
        ['p', 'LDA की सीमा में नया घर बनाने, मंज़िल बढ़ाने या structure में बड़ा बदलाव करने वाले हर व्यक्ति को। कुछ कॉलोनियाँ आवास विकास परिषद या नगर निगम जैसी दूसरी संस्थाओं के अंदर आती हैं, इसलिए पहले पता कीजिए कि आपका प्लॉट किस अथॉरिटी में आता है।'],
        ['h2', 'कौन-से कागज़ात तैयार रखें'],
        ['ul', [
          'प्लॉट की रजिस्ट्री (सेल डीड) मालिक के नाम पर',
          'दाख़िल-ख़ारिज या खतौनी, जिससे मालिकाना हक़ दिखे',
          'हाउस टैक्स की ताज़ा रसीद, अगर प्लॉट पर लागू हो',
          'रजिस्टर्ड आर्किटेक्ट का बनाया साइट प्लान और बिल्डिंग ड्रॉइंग',
          'जहाँ ज़रूरी हो, structural ड्रॉइंग या structural safety सर्टिफ़िकेट',
          'मालिक का पहचान पत्र और फ़ोटो',
          'ज़रूरत हो तो NOC – जैसे हाईवे, एयरपोर्ट या धरोहर स्थल के पास',
        ]],
        ['h2', 'Step-by-step प्रक्रिया'],
        ['ol', [
          'अपने प्लॉट का land use और नियम देखिए: setback, कितना हिस्सा कवर कर सकते हैं, कितनी मंज़िलें और कितनी ऊँचाई।',
          'रजिस्टर्ड आर्किटेक्ट से building bye-laws के हिसाब से ड्रॉइंग बनवाइए।',
          'उत्तर प्रदेश के online building plan approval पोर्टल पर आवेदन कीजिए और कागज़ात अपलोड कीजिए।',
          'आपके आवेदन पर जो फ़ीस बने, वह जमा कीजिए।',
          'कोई आपत्ति आए तो उसका जवाब दीजिए, और साइट निरीक्षण हो तो उसमें सहयोग कीजिए।',
          'पास होने के बाद स्वीकृत नक्शा डाउनलोड कीजिए और उसकी एक कॉपी साइट पर रखिए।',
        ]],
        ['h2', 'देरी के आम कारण'],
        ['ul', ['मालिकाना कागज़ात में मेल न होना – नाम की स्पेलिंग, खसरा या प्लॉट नंबर', 'ड्रॉइंग में setback या ऊँचाई के नियम टूटना', 'ज़रूरी NOC न होना', 'अधूरे अपलोड या धुंधले स्कैन']],
        ['h2', 'निर्माण कब शुरू करें'],
        ['p', 'नक्शा पास होने के बाद ही काम शुरू कीजिए, और बिलकुल स्वीकृत ड्रॉइंग के हिसाब से बनवाइए। बिना मंज़ूरी साइट पर किए गए बदलाव काम पूरा होने पर, घर बेचते समय या बैंक लोन के समय परेशानी बनते हैं।'],
        ['h2', 'SHRIM कैसे मदद कर सकता है'],
        ['p', 'हम रजिस्टर्ड आर्किटेक्ट के साथ काम करते हैं और कागज़ात व प्रक्रिया में आपको रास्ता बता सकते हैं। नक्शा पास करना अथॉरिटी का काम है और उसका समय उनके हाथ में है। [फ्री साइट विज़िट बुक कीजिए](/hi/site-visit) और प्लॉट के कागज़ तैयार रखिए – हम बता देंगे कि क्या कमी है।'],
      ],
    },
  },

  'ghar-banwane-se-pehle-15-galtiyan': {
    cover: 'guide-mistakes', relatedService: 'house-construction', publishedDaysAgo: 18,
    excerpt: {
      en: 'From starting without a sanctioned map to choosing only on price – fifteen mistakes we see again and again, and how to avoid them.',
      hi: 'बिना पास नक्शे के काम शुरू करने से लेकर सिर्फ़ दाम देखकर ठेकेदार चुनने तक – पंद्रह गलतियाँ जो बार-बार होती हैं, और उनसे कैसे बचें।',
    },
    metaTitle: { en: '15 mistakes to avoid before building a house', hi: 'घर बनवाने से पहले 15 गलतियाँ जिनसे बचना चाहिए' },
    metaDescription: {
      en: 'Fifteen common mistakes in house construction – in planning, money and on site – and simple ways to avoid them.',
      hi: 'घर बनवाने में होने वाली 15 आम गलतियाँ – प्लानिंग, पैसे और साइट पर – और उनसे बचने के आसान तरीक़े।',
    },
    content: {
      en: [
        ['p', 'Most problems in house construction start before the first brick is laid. These are fifteen mistakes we see again and again on sites in Lucknow – and how to avoid them.'],
        ['h2', 'Planning mistakes'],
        ['ol', [
          '**Starting without a sanctioned map.** It can lead to notices, and to trouble with loans and resale later.',
          '**Skipping the soil and plot check.** Low-lying or filled-up plots need a different foundation.',
          '**Copying a design from the internet.** A plan must suit your plot’s size, direction and road side.',
          '**Not planning for future floors.** If you may add a floor later, the foundation and columns must be designed for it now.',
          '**Ignoring light and ventilation.** Rooms without cross-ventilation stay hot and damp for years.',
        ]],
        ['h2', 'Money mistakes'],
        ['ol', [
          '**Choosing only on the lowest rate.** A low rate per sq ft often hides a thin specification.',
          '**No written estimate or agreement.** Without one, every change becomes an argument.',
          '**Big advances not linked to work.** Tie each payment to a finished stage.',
          '**No buffer for changes.** Keep 10–15% aside for decisions you make during the work.',
          '**Forgetting the extras.** The boundary wall, gate, connections and approvals add up.',
        ], 6],
        ['h2', 'Mistakes on site'],
        ['ol', [
          '**Electrical and plumbing points planned too late.** Mark them on the drawings before plaster, not after.',
          '**Rushing the curing.** Concrete and plaster need proper watering to reach their strength.',
          '**Skipping waterproofing.** The roof, bathrooms and the kitchen sink area must be treated and tested.',
          '**Changing the design midway.** Late changes cost the most and delay everything after them.',
          '**Not following the work.** Visit the site, or insist on regular photo updates.',
        ], 11],
        ['h2', 'The short version'],
        ['p', 'Plan first, put everything in writing, and stay informed while the work goes on. If you would like a second opinion on your plan or estimate, [book a free site visit](/site-visit).'],
      ],
      hi: [
        ['p', 'घर बनवाने की ज़्यादातर दिक़्क़तें पहली ईंट रखने से पहले ही शुरू हो जाती हैं। ये पंद्रह गलतियाँ हम लखनऊ की साइटों पर बार-बार देखते हैं – और इनसे बचने के तरीक़े भी।'],
        ['h2', 'प्लानिंग की गलतियाँ'],
        ['ol', [
          '**बिना पास नक्शे के काम शुरू करना।** इससे नोटिस आ सकता है, और बाद में लोन व बिक्री में दिक़्क़त होती है।',
          '**मिट्टी और प्लॉट की जाँच न करवाना।** नीचे या भराई वाले प्लॉट के लिए अलग तरह की नींव चाहिए।',
          '**इंटरनेट से design कॉपी करना।** नक्शा आपके प्लॉट के साइज़, दिशा और सड़क की तरफ़ के हिसाब से होना चाहिए।',
          '**आगे की मंज़िलों का न सोचना।** अगर बाद में मंज़िल बढ़ानी है, तो नींव और कॉलम अभी से उसी हिसाब से बनने चाहिए।',
          '**रोशनी और हवा को नज़रअंदाज़ करना।** जिन कमरों में आर-पार हवा नहीं, वे सालों गर्म और सीलन भरे रहते हैं।',
        ]],
        ['h2', 'पैसे की गलतियाँ'],
        ['ol', [
          '**सिर्फ़ सबसे कम रेट देखकर चुनना।** कम प्रति sq ft रेट के पीछे अक्सर हल्की specification छुपी होती है।',
          '**लिखित estimate या agreement न होना।** इसके बिना हर बदलाव पर बहस होती है।',
          '**काम से न जुड़े बड़े एडवांस।** हर पेमेंट को पूरे हुए stage से जोड़िए।',
          '**बदलावों के लिए गुंजाइश न रखना।** काम के दौरान लिए गए फ़ैसलों के लिए 10–15% अलग रखिए।',
          '**अलग से जुड़ने वाले खर्चे भूल जाना।** बाउंड्री वॉल, गेट, कनेक्शन और मंज़ूरी – सब मिलकर बड़ी रक़म बनते हैं।',
        ], 6],
        ['h2', 'साइट पर होने वाली गलतियाँ'],
        ['ol', [
          '**बिजली और प्लंबिंग के पॉइंट देर से तय करना।** प्लास्टर से पहले ड्रॉइंग पर मार्क कीजिए, बाद में नहीं।',
          '**तराई (curing) में जल्दबाज़ी।** कंक्रीट और प्लास्टर को पूरी मज़बूती के लिए ठीक से पानी चाहिए।',
          '**वॉटरप्रूफ़िंग छोड़ देना।** छत, बाथरूम और किचन सिंक की जगह का इलाज और जाँच ज़रूरी है।',
          '**बीच में design बदलना।** देर से किए बदलाव सबसे महँगे पड़ते हैं और आगे का सारा काम रोकते हैं।',
          '**काम पर नज़र न रखना।** साइट पर जाइए, या नियमित फ़ोटो अपडेट माँगिए।',
        ], 11],
        ['h2', 'कम शब्दों में'],
        ['p', 'पहले प्लान, फिर सब कुछ लिखित में, और काम के दौरान पूरी जानकारी। अपने नक्शे या estimate पर दूसरी राय चाहिए तो [फ्री साइट विज़िट बुक कीजिए](/hi/site-visit)।'],
      ],
    },
  },

  'renovation-vs-naya-construction': {
    cover: 'guide-reno', relatedService: 'renovation', publishedDaysAgo: 7,
    excerpt: {
      en: 'How to decide between renovating an old house and rebuilding it: the structure, the cost, the time and the disturbance.',
      hi: 'पुराने घर का रेनोवेशन करवाएँ या नया बनवाएँ – structure, खर्चा, समय और परेशानी के हिसाब से कैसे तय करें।',
    },
    metaTitle: { en: 'Renovation or new construction – which is right for your house?', hi: 'रेनोवेशन या नया निर्माण – आपके घर के लिए क्या सही है?' },
    metaDescription: {
      en: 'Renovate or rebuild? Check the structure first, then compare cost, time and disturbance. A practical guide for older homes in Lucknow.',
      hi: 'रेनोवेशन करवाएँ या नया बनवाएँ? पहले structure जाँचिए, फिर खर्चा, समय और परेशानी मिलाइए। लखनऊ के पुराने घरों के लिए आसान गाइड।',
    },
    content: {
      en: [
        ['p', 'An older house often needs more than a coat of paint. The question is whether to renovate what is there or to demolish and build again. The answer depends mostly on one thing: the condition of the structure.'],
        ['h2', 'First, check the structure'],
        ['p', 'Look for these signs, and have an engineer or an experienced contractor inspect the house:'],
        ['ul', ['Cracks in beams or columns, not just in the plaster', 'Rusted steel showing in the slab or columns', 'A sagging slab, or doors and windows that no longer close', 'Seepage from the roof that keeps coming back']],
        ['p', 'If the frame is sound, renovation is usually possible. If the structure itself is weak, rebuilding is often the safer choice.'],
        ['h2', 'When renovation makes sense'],
        ['ul', ['The structure is sound and the layout mostly works for you', 'You need better bathrooms, a new kitchen, flooring, wiring or plumbing', 'You want to stay in the house while the work goes on', 'The budget is limited and can be spent in stages']],
        ['h2', 'When rebuilding makes sense'],
        ['ul', ['The structure has serious problems', 'You need a very different layout, or more floors than the old foundation can carry', 'Repair costs are approaching the cost of building new', 'You want a design that the current house cannot give you']],
        ['h2', 'Comparing the cost'],
        ['p', 'Get both options priced properly before you decide. Renovation can look cheaper at first, but hidden problems – old wiring, leaking concealed pipes, weak roof slabs – appear once walls are opened. A good estimate lists what will be checked and what each repair costs.'],
        ['h2', 'Time and disturbance'],
        ['p', 'A renovation planned in stages can often be done while you live in the house. Rebuilding means moving out, usually for several months. Count the cost of rent in your comparison.'],
        ['h2', 'Get an honest opinion'],
        ['p', 'We inspect first and tell you what is really needed – including when we think renovation is not worth it. [Book a free site visit](/site-visit) or read more about our [renovation work](/services/renovation).'],
      ],
      hi: [
        ['p', 'पुराने घर को अक्सर सिर्फ़ पेंट से ज़्यादा की ज़रूरत होती है। सवाल यह है कि जो है उसी का रेनोवेशन करवाएँ, या तोड़कर नया बनवाएँ। जवाब ज़्यादातर एक बात पर टिका है: structure की हालत।'],
        ['h2', 'पहले structure जाँचिए'],
        ['p', 'ये निशान देखिए, और किसी इंजीनियर या अनुभवी ठेकेदार से घर की जाँच करवाइए:'],
        ['ul', ['बीम या कॉलम में दरारें – सिर्फ़ प्लास्टर में नहीं', 'छत या कॉलम में जंग लगा सरिया दिखना', 'छत का बीच से झुकना, या दरवाज़े-खिड़कियाँ ठीक से बंद न होना', 'छत से सीलन जो बार-बार लौट आए']],
        ['p', 'अगर ढाँचा मज़बूत है, तो आमतौर पर रेनोवेशन हो सकता है। अगर structure ही कमज़ोर है, तो नया बनवाना अक्सर ज़्यादा सुरक्षित रहता है।'],
        ['h2', 'रेनोवेशन कब ठीक रहता है'],
        ['ul', ['structure मज़बूत है और layout आपके काम का है', 'बेहतर बाथरूम, नया किचन, फ़्लोरिंग, वायरिंग या प्लंबिंग चाहिए', 'काम के दौरान घर में ही रहना चाहते हैं', 'बजट सीमित है और हिस्सों में खर्च किया जा सकता है']],
        ['h2', 'नया बनवाना कब ठीक रहता है'],
        ['ul', ['structure में गंभीर दिक़्क़तें हैं', 'बिलकुल अलग layout चाहिए, या पुरानी नींव जितनी मंज़िलें नहीं उठा सकती उससे ज़्यादा', 'मरम्मत का खर्चा नया बनवाने के खर्चे के क़रीब पहुँच रहा है', 'ऐसा design चाहिए जो मौजूदा घर में बन ही नहीं सकता']],
        ['h2', 'खर्चे की तुलना कैसे करें'],
        ['p', 'फ़ैसले से पहले दोनों विकल्पों का ठीक से estimate लीजिए। रेनोवेशन शुरू में सस्ता लग सकता है, पर दीवारें खुलने पर छुपी दिक़्क़तें निकलती हैं – पुरानी वायरिंग, दीवार के अंदर लीक होते पाइप, कमज़ोर छत। अच्छे estimate में लिखा होता है कि क्या-क्या जाँचा जाएगा और हर मरम्मत का खर्चा कितना है।'],
        ['h2', 'समय और परेशानी'],
        ['p', 'हिस्सों में प्लान किया गया रेनोवेशन अक्सर घर में रहते हुए हो जाता है। नया बनवाने का मतलब है घर छोड़ना, आमतौर पर कई महीनों के लिए। तुलना करते समय किराये का खर्चा भी जोड़िए।'],
        ['h2', 'सच्ची राय लीजिए'],
        ['p', 'हम पहले जाँच करते हैं और बताते हैं कि असल में क्या ज़रूरी है – और अगर हमें लगे कि रेनोवेशन फ़ायदे का नहीं, तो वह भी। [फ्री साइट विज़िट बुक कीजिए](/hi/site-visit) या हमारे [रेनोवेशन के काम](/hi/services/renovation) के बारे में पढ़िए।'],
      ],
    },
  },
}
