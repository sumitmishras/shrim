/**
 * Demo content for local review (`npm run samples:publish`). English + Hindi.
 * Every project, client, testimonial, lead, number and picture here is invented to show how the site works.
 * None of it may go live: replace it with real content, or remove it with `npm run samples:unpublish`.
 */
import type { L } from '../data'
import * as A from './art'
import { SAMPLE_LEAD_PHONES, SAMPLE_PROJECT_SLUGS, SAMPLE_TESTIMONIAL_NAMES } from './registry'

export type ImgSpec = { svg: () => string; alt: L<string> }

const P = A.PAL

/** Every demo picture, by key. The key becomes the file name: sample-<key>.jpg */
export const images: Record<string, ImgSpec> = {
  // home + services
  'hero-home': { svg: () => A.heroScene(), alt: { en: 'Finished homes on a Lucknow street in the evening, with a building under construction behind', hi: 'शाम के समय लखनऊ की एक गली में बने हुए घर, पीछे एक निर्माणाधीन इमारत' } },
  'svc-house-construction': { svg: () => A.constructionScene(), alt: { en: 'Three-storey house under construction with a tower crane', hi: 'टावर क्रेन के साथ बनता हुआ तीन मंज़िला घर' } },
  'svc-interior': { svg: () => A.livingScene({ state: 'done', pal: P.charcoal }), alt: { en: 'Living room with a fluted wood wall, cove lighting and a sofa', hi: 'फ़्लूटेड लकड़ी की दीवार, कोव लाइट और सोफ़े वाला लिविंग रूम' } },
  'svc-renovation': { svg: () => A.renovationSplit(), alt: { en: 'The same house before and after renovation, side by side', hi: 'एक ही घर – रेनोवेशन से पहले और बाद में, साथ-साथ' } },
  'svc-fabrication': { svg: () => A.gateScene({ state: 'new', mode: 'dusk', seed: 12 }), alt: { en: 'Sliding main gate with a laser-cut panel and pillar lights in the evening', hi: 'शाम के समय लेज़र-कट पैनल वाला स्लाइडिंग मेन गेट और पिलर लाइट' } },
  'svc-turnkey': { svg: () => A.houseScene({ floors: 3, pal: P.terracotta, state: 'done', mode: 'dusk', seed: 9, W: 900 }), alt: { en: 'Three-storey turnkey home lit up in the evening', hi: 'शाम को रोशनी में जगमगाता तीन मंज़िला टर्नकी घर' } },
  // about
  'about-founder': { svg: () => A.portrait({ skin: '#c68e63', hair: 'side', shirt: '#f4f1ea', jacket: '#2f4058', beard: true, bg: ['#c8792b', '#9c5817'] }), alt: { en: 'Illustrated portrait of the founder', hi: 'संस्थापक का चित्र' } },
  'about-team-1': { svg: () => A.portrait({ skin: '#a86b45', hair: 'short', shirt: '#7b8b72', vest: true, hat: true, bg: ['#7b8b72', '#4f5d4a'] }), alt: { en: 'Site supervisor in a hard hat and safety vest', hi: 'हेलमेट और सेफ़्टी जैकेट पहने साइट सुपरवाइज़र' } },
  'about-team-2': { svg: () => A.portrait({ skin: '#d9a47a', hair: 'long', shirt: '#b3633e', glasses: true, bg: ['#efe6d6', '#d9c7a8'] }), alt: { en: 'Interior designer', hi: 'इंटीरियर डिज़ाइनर' } },
  'about-team-3': { svg: () => A.portrait({ skin: '#b47a52', hair: 'short', shirt: '#3a4a5c', beard: true, bg: ['#3a4a5c', '#24303d'] }), alt: { en: 'Fabrication workshop lead', hi: 'फैब्रिकेशन वर्कशॉप के प्रमुख' } },
  'about-team-4': { svg: () => A.portrait({ skin: '#c98e66', hair: 'bun', shirt: '#7b8b72', bg: ['#e9dcc6', '#cdb38c'] }), alt: { en: 'Client care and accounts', hi: 'क्लाइंट केयर और अकाउंट्स' } },
  // guides
  'guide-cost': { svg: () => A.guideCover('cost'), alt: { en: 'House outline, calculator and coins', hi: 'घर का चित्र, कैलकुलेटर और सिक्के' } },
  'guide-lda': { svg: () => A.guideCover('lda'), alt: { en: 'Building plan on a blueprint with an approval stamp', hi: 'ब्लूप्रिंट पर नक्शा और मंज़ूरी की मुहर' } },
  'guide-mistakes': { svg: () => A.guideCover('mistakes'), alt: { en: 'Checklist with ticks and crosses next to a warning sign', hi: 'सही-ग़लत के निशान वाली चेकलिस्ट और चेतावनी का चिह्न' } },
  'guide-reno': { svg: () => A.guideCover('reno-vs-new'), alt: { en: 'An old house and a new house with a swap arrow between them', hi: 'पुराना घर और नया घर, बीच में बदलाव का तीर' } },
  // 1. G+1 home, Gomti Nagar Extension
  'gnext-before': { svg: () => A.houseScene({ floors: 2, pal: P.charcoal, state: 'frame', seed: 3 }), alt: { en: 'Site during construction: RCC frame, brickwork and bamboo scaffolding', hi: 'निर्माण के दौरान साइट: RCC ढाँचा, ईंट की चिनाई और बाँस की मचान' } },
  'gnext-after': { svg: () => A.houseScene({ floors: 2, pal: P.charcoal, state: 'done', seed: 3 }), alt: { en: 'Finished G+1 house with a balcony, wood-finish fin and sliding gate', hi: 'बनकर तैयार G+1 घर – बालकनी, लकड़ी जैसी फ़िनिश और स्लाइडिंग गेट' } },
  'gnext-dusk': { svg: () => A.houseScene({ floors: 2, pal: P.charcoal, state: 'done', mode: 'dusk', seed: 3 }), alt: { en: 'The same house in the evening with the lights on', hi: 'शाम को रोशनी में वही घर' } },
  'gnext-living': { svg: () => A.livingScene({ state: 'done', pal: P.charcoal, sofa: '#cbb9a0', seed: 52 }), alt: { en: 'Living room with a fluted wood panel and cove lighting', hi: 'फ़्लूटेड लकड़ी के पैनल और कोव लाइट वाला लिविंग रूम' } },
  'gnext-kitchen': { svg: () => A.kitchenScene({ state: 'new', cab: '#e9e3d6', island: true, seed: 44 }), alt: { en: 'Modular kitchen with an island counter', hi: 'आइलैंड काउंटर वाला मॉड्यूलर किचन' } },
  'gnext-stairs': { svg: () => A.stairsScene({ pal: P.charcoal }), alt: { en: 'Staircase with wooden treads and a glass railing', hi: 'लकड़ी की पायदान और काँच की रेलिंग वाली सीढ़ी' } },
  // 2. Modular kitchen, Chinhat
  'chinhat-kitchen-before': { svg: () => A.kitchenScene({ state: 'old', seed: 41 }), alt: { en: 'Old kitchen with a concrete platform, open shelves and stained walls', hi: 'पुराना किचन – कंक्रीट का प्लेटफ़ॉर्म, खुली शेल्फ़ और दाग़दार दीवारें' } },
  'chinhat-kitchen-after': { svg: () => A.kitchenScene({ state: 'new', cab: '#8fa08a', seed: 41 }), alt: { en: 'New sage-green modular kitchen with a quartz top and chimney', hi: 'क्वार्ट्ज़ टॉप और चिमनी वाला नया सेज-ग्रीन मॉड्यूलर किचन' } },
  'chinhat-kitchen-evening': { svg: () => A.kitchenScene({ state: 'new', cab: '#8fa08a', seed: 41, mode: 'dusk' }), alt: { en: 'The new kitchen in the evening with the pendant and under-cabinet lights on', hi: 'शाम को पेंडेंट और कैबिनेट के नीचे की लाइट जलाकर नया किचन' } },
  // 3. Renovation, Faizabad Road
  'faizabad-before': { svg: () => A.oldHouseScene({ state: 'old', seed: 7 }), alt: { en: 'Old two-storey house with seepage marks, cracks and loose wires', hi: 'सीलन के निशान, दरारें और लटकते तारों वाला पुराना दो मंज़िला घर' } },
  'faizabad-after': { svg: () => A.oldHouseScene({ state: 'new', seed: 7 }), alt: { en: 'The same house after renovation with fresh paint, new windows and a new gate', hi: 'रेनोवेशन के बाद वही घर – नया पेंट, नई खिड़कियाँ और नया गेट' } },
  'faizabad-dusk': { svg: () => A.oldHouseScene({ state: 'new', seed: 7, mode: 'dusk' }), alt: { en: 'Renovated house in the evening', hi: 'शाम के समय रेनोवेट हुआ घर' } },
  'faizabad-bath': { svg: () => A.bathroomScene({ state: 'new', tile: '#e9e4dc', seed: 73 }), alt: { en: 'Renovated bathroom with a vanity, backlit mirror and glass partition', hi: 'वैनिटी, बैकलिट शीशे और काँच के पार्टीशन वाला नया बाथरूम' } },
  'faizabad-living': { svg: () => A.livingScene({ state: 'done', pal: P.sage, sofa: '#b9c2b0', seed: 53 }), alt: { en: 'Repainted living room with new lighting', hi: 'नए पेंट और नई लाइटिंग वाला लिविंग रूम' } },
  // 4. Gate, grills and railings, Matiyari
  'matiyari-gate-before': { svg: () => A.gateScene({ state: 'old', seed: 11 }), alt: { en: 'Old rusted gate with bent bars', hi: 'टेढ़ी छड़ों वाला पुराना जंग लगा गेट' } },
  'matiyari-gate-after': { svg: () => A.gateScene({ state: 'new', seed: 11 }), alt: { en: 'New sliding gate with a laser-cut panel and wood-finish band', hi: 'लेज़र-कट पैनल और लकड़ी जैसी पट्टी वाला नया स्लाइडिंग गेट' } },
  'matiyari-gate-dusk': { svg: () => A.gateScene({ state: 'new', seed: 11, mode: 'dusk' }), alt: { en: 'The new gate in the evening with pillar lights on', hi: 'शाम को पिलर लाइट के साथ नया गेट' } },
  'matiyari-grill': { svg: () => A.grillScene({ pal: P.terracotta }), alt: { en: 'Window grill with a ring pattern', hi: 'गोल डिज़ाइन वाली खिड़की की ग्रिल' } },
  'matiyari-railing': { svg: () => A.stairsScene({ pal: P.grey }), alt: { en: 'Stair railing with glass panels and a steel handrail', hi: 'काँच के पैनल और स्टील हैंडरेल वाली सीढ़ी की रेलिंग' } },
  // 5. Turnkey home, Shaheed Path
  'shaheed-before': { svg: () => A.houseScene({ floors: 3, pal: P.terracotta, state: 'frame', seed: 9, W: 900 }), alt: { en: 'Three-storey RCC frame under construction', hi: 'बनता हुआ तीन मंज़िला RCC ढाँचा' } },
  'shaheed-after': { svg: () => A.houseScene({ floors: 3, pal: P.terracotta, state: 'done', seed: 9, W: 900 }), alt: { en: 'Finished three-storey home with terracotta cladding and balconies', hi: 'टेराकोटा रंग और बालकनियों वाला बनकर तैयार तीन मंज़िला घर' } },
  'shaheed-dusk': { svg: () => A.houseScene({ floors: 3, pal: P.terracotta, state: 'done', mode: 'dusk', seed: 9, W: 900 }), alt: { en: 'The home in the evening with every floor lit', hi: 'शाम को हर मंज़िल पर रोशनी के साथ घर' } },
  'shaheed-living': { svg: () => A.livingScene({ state: 'done', pal: P.terracotta, sofa: '#d8cbb6', seed: 54 }), alt: { en: 'Living room with a wood wall, art and a floor lamp', hi: 'लकड़ी की दीवार, पेंटिंग और फ़्लोर लैंप वाला लिविंग रूम' } },
  'shaheed-bedroom': { svg: () => A.bedroomScene({ pal: P.terracotta, seed: 62 }), alt: { en: 'Bedroom with an upholstered headboard and sliding wardrobe', hi: 'गद्देदार हेडबोर्ड और स्लाइडिंग अलमारी वाला बेडरूम' } },
  'shaheed-kitchen': { svg: () => A.kitchenScene({ state: 'new', cab: '#2f4058', island: true, seed: 45 }), alt: { en: 'Navy-blue modular kitchen with an island and stools', hi: 'आइलैंड और स्टूल वाला नेवी-ब्लू मॉड्यूलर किचन' } },
  // 6. 2 BHK interiors, Gomti Nagar
  'gn2bhk-before': { svg: () => A.livingScene({ state: 'bare', seed: 55 }), alt: { en: 'Bare living room before interiors, with a ladder and paint buckets', hi: 'इंटीरियर से पहले ख़ाली लिविंग रूम – सीढ़ी और पेंट के डिब्बे' } },
  'gn2bhk-after': { svg: () => A.livingScene({ state: 'done', pal: P.navy, sofa: '#9db1a3', seed: 55 }), alt: { en: 'The same living room after interiors', hi: 'इंटीरियर के बाद वही लिविंग रूम' } },
  'gn2bhk-bedroom': { svg: () => A.bedroomScene({ pal: P.sage, seed: 63 }), alt: { en: 'Bedroom with a sliding mirror wardrobe', hi: 'शीशे वाली स्लाइडिंग अलमारी के साथ बेडरूम' } },
  'gn2bhk-kitchen': { svg: () => A.kitchenScene({ state: 'new', cab: '#e9e3d6', seed: 46 }), alt: { en: 'Straight modular kitchen with a tall unit', hi: 'टॉल यूनिट वाला सीधा मॉड्यूलर किचन' } },
  // 7. Bathroom, Indira Nagar
  'indira-bath-before': { svg: () => A.bathroomScene({ state: 'old', seed: 71 }), alt: { en: 'Old bathroom with cracked tiles and seepage stains', hi: 'टूटी टाइलों और सीलन के दाग़ वाला पुराना बाथरूम' } },
  'indira-bath-after': { svg: () => A.bathroomScene({ state: 'new', tile: '#e4e6e1', seed: 71 }), alt: { en: 'Renovated bathroom with large tiles, a vanity and a shower partition', hi: 'बड़ी टाइलें, वैनिटी और शावर पार्टीशन वाला नया बाथरूम' } },
  'indira-bath-2': { svg: () => A.bathroomScene({ state: 'new', tile: '#efe5d8', seed: 74 }), alt: { en: 'Second bathroom in warm beige tiles', hi: 'हल्की बेज टाइलों वाला दूसरा बाथरूम' } },
  // 8. Showroom, Kamta
  'kamta-shop-before': { svg: () => A.shopScene({ state: 'bare', seed: 31 }), alt: { en: 'Bare shop with a half-open shutter before the fit-out', hi: 'काम से पहले आधा खुला शटर और ख़ाली दुकान' } },
  'kamta-shop-after': { svg: () => A.shopScene({ state: 'done', seed: 31 }), alt: { en: 'Finished showroom with a glass front and signboard', hi: 'काँच के फ़्रंट और साइनबोर्ड वाला तैयार शोरूम' } },
  'kamta-shop-dusk': { svg: () => A.shopScene({ state: 'done', seed: 31, mode: 'dusk' }), alt: { en: 'The showroom lit up in the evening', hi: 'शाम को रोशनी में शोरूम' } },
  'kamta-shop-inside': { svg: () => A.showroomInside(), alt: { en: 'Inside the showroom: track lights, display walls and furniture', hi: 'शोरूम के अंदर: ट्रैक लाइट, डिस्प्ले दीवारें और फ़र्नीचर' } },
  // 9. Warehouse shed, Sultanpur Road
  'sultanpur-before': { svg: () => A.shedScene({ state: 'plot', seed: 21 }), alt: { en: 'Empty plot marked out with pegs and string, steel stacked on site', hi: 'खूँटी और रस्सी से नापा गया ख़ाली प्लॉट, साइट पर रखा स्टील' } },
  'sultanpur-after': { svg: () => A.shedScene({ state: 'done', seed: 21 }), alt: { en: 'Finished steel warehouse shed with a roller shutter', hi: 'रोलर शटर वाला तैयार स्टील गोदाम शेड' } },
  'sultanpur-inside': { svg: () => A.shedInside(), alt: { en: 'Inside the shed: steel trusses with no columns in the middle', hi: 'शेड के अंदर: बीच में बिना कॉलम के स्टील ट्रस' } },
}

export const serviceImages: Record<string, string> = {
  'house-construction': 'svc-house-construction', interior: 'svc-interior', renovation: 'svc-renovation', fabrication: 'svc-fabrication', turnkey: 'svc-turnkey',
}

type Slug = (typeof SAMPLE_PROJECT_SLUGS)[number]
export type SampleProject = {
  slug: Slug; service: string; area: string; featured: boolean
  plotSize?: string; builtUpArea?: string; duration: string; budgetRange: string; showBudgetPublicly: boolean
  title: L<string>; challenge: L<string>; solution: L<string>; result: L<string>
  before: string; after: string; gallery: string[]
  /** Days ago, so the newest projects show first. */
  age: number
}

export const projects: SampleProject[] = [
  {
    slug: 'g-plus-1-home-gomti-nagar-extension', service: 'house-construction', area: 'Gomti Nagar Extension', featured: true, age: 30,
    plotSize: '1,200 sq ft', builtUpArea: '2,150 sq ft', duration: '9 months', budgetRange: '₹40–44 lakh', showBudgetPublicly: true,
    title: { en: 'G+1 family home in Gomti Nagar Extension', hi: 'गोमती नगर एक्सटेंशन में G+1 फ़ैमिली घर' },
    challenge: {
      en: 'The family had a 1,200 sq ft plot and wanted two independent floors – the ground floor for the parents and the first floor for their son’s family – without the budget running away midway.',
      hi: 'परिवार के पास 1,200 sq ft का प्लॉट था। उन्हें दो अलग-अलग फ़्लोर चाहिए थे – नीचे माता-पिता के लिए और ऊपर बेटे के परिवार के लिए – और डर था कि बीच में बजट हाथ से न निकल जाए।',
    },
    solution: {
      en: 'We fixed the floor plan and an item-wise estimate before starting. Electrical and plumbing points were marked on the drawings before plaster, a supervisor was on site every day, and the family got photo updates every Saturday.',
      hi: 'काम शुरू करने से पहले नक्शा और एक-एक चीज़ का estimate तय किया। प्लास्टर से पहले बिजली और प्लंबिंग के पॉइंट ड्रॉइंग पर मार्क किए, साइट पर रोज़ supervisor रहा, और परिवार को हर शनिवार फ़ोटो अपडेट मिलता रहा।',
    },
    result: {
      en: 'Handed over in 9 months, within 4% of the agreed estimate. Each floor has its own entrance, kitchen and terrace access.',
      hi: '9 महीने में हैंडओवर, तय estimate से 4% के अंदर। दोनों फ़्लोर का अलग entrance, अलग किचन और छत तक अपना रास्ता।',
    },
    before: 'gnext-before', after: 'gnext-after', gallery: ['gnext-dusk', 'gnext-living', 'gnext-kitchen', 'gnext-stairs'],
  },
  {
    slug: 'modular-kitchen-chinhat', service: 'interior', area: 'Chinhat', featured: true, age: 12,
    builtUpArea: '110 sq ft kitchen', duration: '3 weeks', budgetRange: '₹2.8 lakh', showBudgetPublicly: true,
    title: { en: 'Modular kitchen makeover in Chinhat', hi: 'चिनहट में मॉड्यूलर किचन' },
    challenge: {
      en: 'An old concrete platform with open shelves, a leaking sink and almost no storage. The family needed the kitchen back in use quickly.',
      hi: 'पुराना कंक्रीट का प्लेटफ़ॉर्म, खुली शेल्फ़, टपकता सिंक और सामान रखने की जगह लगभग नहीं। परिवार को किचन जल्दी वापस चाहिए था।',
    },
    solution: {
      en: 'We measured on site and planned a straight run with a tall unit, waterproof plywood cabinets, a quartz top, a chimney and under-cabinet lights. The leak and the old pipes were fixed before anything was fitted.',
      hi: 'साइट पर नाप लेकर सीधी लाइन का किचन प्लान किया – tall unit, वॉटरप्रूफ़ प्लाई के कैबिनेट, क्वार्ट्ज़ टॉप, चिमनी और कैबिनेट के नीचे लाइट। कुछ भी लगाने से पहले लीकेज और पुराने पाइप ठीक किए।',
    },
    result: { en: 'Ready in 3 weeks. Storage nearly doubled and the sink area stays dry.', hi: '3 हफ़्ते में तैयार। सामान रखने की जगह लगभग दोगुनी, और सिंक के पास अब सीलन नहीं।' },
    before: 'chinhat-kitchen-before', after: 'chinhat-kitchen-after', gallery: ['chinhat-kitchen-evening'],
  },
  {
    slug: 'house-renovation-faizabad-road', service: 'renovation', area: 'Faizabad Road', featured: true, age: 20,
    plotSize: '1,500 sq ft', builtUpArea: '1,850 sq ft', duration: '14 weeks', budgetRange: '₹11–12 lakh', showBudgetPublicly: false,
    title: { en: '25-year-old house renovated on Faizabad Road', hi: 'फ़ैज़ाबाद रोड पर 25 साल पुराने घर का रेनोवेशन' },
    challenge: {
      en: 'Seepage on two walls, cracked plaster, old wiring and two dated bathrooms – and the family wanted to keep living in the house during the work.',
      hi: 'दो दीवारों पर सीलन, टूटा प्लास्टर, पुरानी वायरिंग और दो पुराने बाथरूम – और परिवार काम के दौरान घर में ही रहना चाहता था।',
    },
    solution: {
      en: 'We traced the seepage to the roof and a leaking concealed pipe and fixed both first. Then we re-plastered, rewired the house room by room, redid both bathrooms and repainted inside and out.',
      hi: 'जाँच में पता चला कि सीलन छत और दीवार के अंदर लीक हो रहे पाइप से थी, तो पहले वही ठीक किया। फिर प्लास्टर दोबारा किया, एक-एक कमरा करके वायरिंग बदली, दोनों बाथरूम नए बनाए और अंदर-बाहर पेंट किया।',
    },
    result: { en: 'No seepage through the monsoon, safer wiring, and the family stayed at home throughout.', hi: 'पूरी बारिश में सीलन नहीं आई, वायरिंग सुरक्षित हुई, और परिवार पूरे समय घर में ही रहा।' },
    before: 'faizabad-before', after: 'faizabad-after', gallery: ['faizabad-dusk', 'faizabad-bath', 'faizabad-living'],
  },
  {
    slug: 'gate-grills-railings-matiyari', service: 'fabrication', area: 'Matiyari', featured: false, age: 8,
    duration: '12 days', budgetRange: '₹1.6 lakh', showBudgetPublicly: true,
    title: { en: 'Main gate, grills and railings in Matiyari', hi: 'मटियारी में मेन गेट, ग्रिल और रेलिंग' },
    challenge: {
      en: 'The old gate had rusted through at the bottom and no longer closed properly, and the window grills and stair railing did not match.',
      hi: 'पुराना गेट नीचे से जंग खाकर गल चुका था और ठीक से बंद नहीं होता था। खिड़कियों की ग्रिल और सीढ़ी की रेलिंग भी आपस में मेल नहीं खाती थीं।',
    },
    solution: {
      en: 'We measured on site, then made a new sliding gate with a laser-cut panel, matching window grills and a stair railing. Every piece got an anti-rust primer and a PU paint finish before fixing.',
      hi: 'साइट पर नाप लेकर लेज़र-कट पैनल वाला नया स्लाइडिंग गेट, उसी डिज़ाइन की खिड़की ग्रिल और सीढ़ी की रेलिंग बनाई। लगाने से पहले हर हिस्से पर एंटी-रस्ट प्राइमर और PU पेंट किया।',
    },
    result: { en: 'The gate slides smoothly, everything matches, and the finish is protected against rust.', hi: 'गेट आराम से खिसकता है, सब कुछ एक जैसा दिखता है, और फ़िनिश जंग से सुरक्षित है।' },
    before: 'matiyari-gate-before', after: 'matiyari-gate-after', gallery: ['matiyari-gate-dusk', 'matiyari-grill', 'matiyari-railing'],
  },
  {
    slug: 'turnkey-4bhk-home-shaheed-path', service: 'turnkey', area: 'Shaheed Path', featured: true, age: 45,
    plotSize: '2,400 sq ft', builtUpArea: '3,600 sq ft', duration: '12 months', budgetRange: '₹95 lakh – 1 crore', showBudgetPublicly: false,
    title: { en: 'Turnkey 4 BHK home near Shaheed Path', hi: 'शहीद पथ के पास टर्नकी 4 BHK घर' },
    challenge: {
      en: 'The owners live in Pune and could come to Lucknow only a few times a year. They wanted one team to handle civil work, interiors and fabrication.',
      hi: 'मालिक पुणे में रहते हैं और साल में कुछ ही बार लखनऊ आ पाते थे। उन्हें सिविल, इंटीरियर और फैब्रिकेशन – सब एक ही टीम से करवाना था।',
    },
    solution: {
      en: 'One turnkey agreement with a single schedule. Weekly photo and video updates on WhatsApp, a monthly video-call walkthrough, and stage-wise quality checks signed off before each payment.',
      hi: 'एक ही टर्नकी agreement और एक ही schedule। हर हफ़्ते WhatsApp पर फ़ोटो और वीडियो, हर महीने वीडियो कॉल पर पूरी साइट दिखाना, और हर पेमेंट से पहले उस stage की क्वालिटी जाँच।',
    },
    result: { en: 'They moved in on the planned date and visited the site only four times in twelve months.', hi: 'तय तारीख़ पर गृह-प्रवेश हुआ, और बारह महीनों में उन्हें सिर्फ़ चार बार साइट पर आना पड़ा।' },
    before: 'shaheed-before', after: 'shaheed-after', gallery: ['shaheed-dusk', 'shaheed-living', 'shaheed-bedroom', 'shaheed-kitchen'],
  },
  {
    slug: '2bhk-interiors-gomti-nagar', service: 'interior', area: 'Gomti Nagar', featured: false, age: 25,
    builtUpArea: '1,150 sq ft', duration: '7 weeks', budgetRange: '₹9.5 lakh', showBudgetPublicly: true,
    title: { en: 'Complete 2 BHK interiors in Gomti Nagar', hi: 'गोमती नगर में पूरे 2 BHK का इंटीरियर' },
    challenge: {
      en: 'A newly bought flat with bare walls. The couple wanted a warm, practical home without wasting space in the smaller second bedroom.',
      hi: 'नया ख़रीदा फ़्लैट, बिलकुल ख़ाली दीवारें। पति-पत्नी को आरामदायक और काम का घर चाहिए था, और छोटे दूसरे बेडरूम में जगह बर्बाद नहीं होनी चाहिए थी।',
    },
    solution: {
      en: 'A false ceiling with cove lighting in the living room, a fluted wood wall behind the sofa, sliding wardrobes in both bedrooms, a modular kitchen and a study corner.',
      hi: 'लिविंग रूम में कोव लाइट वाली फॉल्स सीलिंग, सोफ़े के पीछे फ़्लूटेड लकड़ी की दीवार, दोनों बेडरूम में स्लाइडिंग अलमारी, मॉड्यूलर किचन और पढ़ाई का एक कोना।',
    },
    result: { en: 'Handed over in 7 weeks, ready to move in.', hi: '7 हफ़्ते में हैंडओवर, सामान लेकर सीधे रहने लायक।' },
    before: 'gn2bhk-before', after: 'gn2bhk-after', gallery: ['gn2bhk-bedroom', 'gn2bhk-kitchen'],
  },
  {
    slug: 'bathroom-renovation-indira-nagar', service: 'renovation', area: 'Indira Nagar', featured: false, age: 15,
    builtUpArea: '2 bathrooms', duration: '3 weeks', budgetRange: '₹3.4 lakh', showBudgetPublicly: true,
    title: { en: 'Bathroom renovation and seepage repair in Indira Nagar', hi: 'इंदिरा नगर में बाथरूम रेनोवेशन और सीलन की मरम्मत' },
    challenge: { en: 'Water was seeping into the bedroom wall next to the bathroom, and the old tiles had cracked.', hi: 'बाथरूम से लगी बेडरूम की दीवार में पानी रिस रहा था, और पुरानी टाइलें चटक चुकी थीं।' },
    solution: {
      en: 'We removed the tiles down to the base, replaced the concealed pipes, applied waterproofing and water-tested it for 48 hours before tiling. Then came new sanitaryware, a vanity and a glass partition.',
      hi: 'टाइलें नीचे तक हटाईं, दीवार के अंदर के पाइप बदले, वॉटरप्रूफ़िंग की और टाइल लगाने से पहले 48 घंटे पानी भरकर जाँच की। फिर नई सैनिटरी फ़िटिंग, वैनिटी और काँच का पार्टीशन लगाया।',
    },
    result: { en: 'The bedroom wall has dried out and both bathrooms are easier to keep clean.', hi: 'बेडरूम की दीवार सूख गई, और दोनों बाथरूम साफ़ रखना अब आसान है।' },
    before: 'indira-bath-before', after: 'indira-bath-after', gallery: ['indira-bath-2'],
  },
  {
    slug: 'showroom-fit-out-kamta', service: 'interior', area: 'Kamta', featured: false, age: 35,
    builtUpArea: '900 sq ft', duration: '5 weeks', budgetRange: '₹7 lakh', showBudgetPublicly: false,
    title: { en: 'Furniture showroom fit-out in Kamta', hi: 'कामता में फ़र्नीचर शोरूम का इंटीरियर' },
    challenge: {
      en: 'A furniture dealer needed the showroom ready before the festive season, with display areas and good lighting, while part of the shop stayed open.',
      hi: 'एक फ़र्नीचर व्यापारी को त्योहारों से पहले शोरूम तैयार चाहिए था – डिस्प्ले की जगह और अच्छी लाइटिंग के साथ – और दुकान का कुछ हिस्सा खुला भी रखना था।',
    },
    solution: {
      en: 'A gypsum false ceiling with track lights, display wall panels, a billing counter and a full glass shopfront, done in two phases so the shop never fully closed.',
      hi: 'ट्रैक लाइट वाली जिप्सम फॉल्स सीलिंग, डिस्प्ले वॉल पैनल, बिलिंग काउंटर और पूरा काँच का शॉपफ़्रंट – दो हिस्सों में काम किया ताकि दुकान पूरी तरह बंद न करनी पड़े।',
    },
    result: { en: 'The showroom opened two weeks before Dussehra.', hi: 'शोरूम दशहरे से दो हफ़्ते पहले खुल गया।' },
    before: 'kamta-shop-before', after: 'kamta-shop-after', gallery: ['kamta-shop-dusk', 'kamta-shop-inside'],
  },
  {
    slug: 'warehouse-shed-sultanpur-road', service: 'fabrication', area: 'Sultanpur Road', featured: false, age: 60,
    plotSize: '6,000 sq ft', builtUpArea: '4,500 sq ft shed', duration: '6 weeks', budgetRange: '₹18 lakh', showBudgetPublicly: false,
    title: { en: 'Steel warehouse shed on Sultanpur Road', hi: 'सुल्तानपुर रोड पर स्टील का गोदाम शेड' },
    challenge: {
      en: 'A distributor needed covered storage quickly, with a clear span and no columns in the middle, so that forklifts could move freely.',
      hi: 'एक डिस्ट्रीब्यूटर को जल्दी ढका हुआ गोदाम चाहिए था – बीच में कोई कॉलम नहीं, ताकि फ़ोर्कलिफ़्ट आराम से चल सके।',
    },
    solution: {
      en: 'A portal-frame shed with steel trusses and colour-coated roof sheets. The steel was fabricated in our workshop while the foundations cured, then erected on site in ten days.',
      hi: 'स्टील ट्रस और कलर-कोटेड छत वाली पोर्टल-फ़्रेम शेड। जब तक नींव पक रही थी, स्टील हमारी वर्कशॉप में तैयार होता रहा, फिर साइट पर दस दिन में खड़ा किया।',
    },
    result: { en: 'Column-free storage, ready six weeks after the first site visit.', hi: 'बीच में बिना कॉलम का गोदाम, पहली साइट विज़िट के छह हफ़्ते बाद तैयार।' },
    before: 'sultanpur-before', after: 'sultanpur-after', gallery: ['sultanpur-inside'],
  },
]

type Name = (typeof SAMPLE_TESTIMONIAL_NAMES)[number]
export const testimonials: { clientName: Name; area: string; service: string; project: Slug; rating?: number; text: L<string> }[] = [
  {
    clientName: 'Anil Srivastava', area: 'Gomti Nagar Extension', service: 'house-construction', project: 'g-plus-1-home-gomti-nagar-extension', rating: 5,
    text: {
      en: 'We were worried the budget would run away, but the item-wise estimate held till the end. Photos came every Saturday, so even in the weeks we could not visit, we knew exactly where the work stood.',
      hi: 'हमें डर था कि बजट हाथ से निकल जाएगा, पर एक-एक चीज़ वाला estimate आख़िर तक टिका रहा। हर शनिवार फ़ोटो आती थी, इसलिए जिस हफ़्ते हम साइट नहीं जा पाते थे, तब भी पता रहता था कि काम कहाँ तक पहुँचा।',
    },
  },
  {
    clientName: 'Pooja Shukla', area: 'Chinhat', service: 'interior', project: 'modular-kitchen-chinhat', rating: 5,
    text: {
      en: 'The kitchen was ready in three weeks, as promised. They fixed the old leak before fitting anything – something nobody else had even noticed.',
      hi: 'जैसा कहा था, तीन हफ़्ते में किचन तैयार हो गया। कुछ भी लगाने से पहले उन्होंने पुराना लीकेज ठीक किया, जिस पर पहले किसी का ध्यान ही नहीं गया था।',
    },
  },
  {
    clientName: 'Rakesh Verma', area: 'Faizabad Road', service: 'renovation', project: 'house-renovation-faizabad-road',
    text: {
      en: 'We lived in the house through the whole renovation. The team worked room by room, cleaned up every evening, and the seepage has not come back even after the rains.',
      hi: 'पूरे रेनोवेशन के दौरान हम घर में ही रहे। टीम ने एक-एक कमरा करके काम किया, हर शाम सफ़ाई करके गई, और बारिश के बाद भी सीलन वापस नहीं आई।',
    },
  },
  {
    clientName: 'Imran Siddiqui', area: 'Matiyari', service: 'fabrication', project: 'gate-grills-railings-matiyari', rating: 5,
    text: {
      en: 'They measured twice and the gate fitted the first time. Strong welding, a neat finish, and the whole job was done in under two weeks.',
      hi: 'उन्होंने दो बार नाप ली और गेट पहली बार में ही फ़िट हो गया। मज़बूत वेल्डिंग, साफ़ फ़िनिश, और पूरा काम दो हफ़्ते से कम में।',
    },
  },
  {
    clientName: 'Neha Agarwal', area: 'Shaheed Path', service: 'turnkey', project: 'turnkey-4bhk-home-shaheed-path', rating: 5,
    text: {
      en: 'We live in Pune, so we needed people we could trust. One point of contact, weekly videos and clear payment stages made it possible to build our home from another city.',
      hi: 'हम पुणे में रहते हैं, इसलिए ऐसे लोग चाहिए थे जिन पर भरोसा कर सकें। एक ही संपर्क, हर हफ़्ते वीडियो और साफ़ पेमेंट stages की वजह से हम दूसरे शहर से अपना घर बनवा पाए।',
    },
  },
  {
    clientName: 'Saurabh & Ritika Tiwari', area: 'Gomti Nagar', service: 'interior', project: '2bhk-interiors-gomti-nagar',
    text: {
      en: 'They suggested sliding wardrobes that saved a lot of space in the small bedroom. Everything was ready in seven weeks and the finishing is neat.',
      hi: 'छोटे बेडरूम में जगह बचाने के लिए उन्होंने स्लाइडिंग अलमारी सुझाई, बहुत जगह बची। सात हफ़्ते में सब तैयार हो गया और finishing बढ़िया है।',
    },
  },
]

export const about = {
  story: {
    en: 'SHRIM Enterprises is a Lucknow-based construction, interiors and fabrication business run by Rahul Tripathi, with 7+ years of execution experience. Our office is in Chinhat and we work mainly in east Lucknow.\n\nRahul learned the trade on site – first looking after labour and materials, then running complete projects from foundation to handover. Again and again he saw the same problems: estimates that kept growing, work that stopped midway, and owners who never knew what was happening on their own plot. SHRIM was set up to fix exactly that.\n\nSo we keep things simple. You get an item-wise estimate before you sign, one person to call, and photos of the work every week. We would rather lose a job by being honest about the cost than win it with a number we cannot keep.',
    hi: 'SHRIM Enterprises लखनऊ की कंस्ट्रक्शन, इंटीरियर और फैब्रिकेशन फ़र्म है, जिसे राहुल त्रिपाठी चलाते हैं। उन्हें काम करवाने का 7+ साल का अनुभव है। हमारा ऑफ़िस चिनहट में है और हम ज़्यादातर पूर्वी लखनऊ में काम करते हैं।\n\nराहुल ने यह काम साइट पर रहकर सीखा – पहले मज़दूरों और सामान की देखरेख, फिर नींव से हैंडओवर तक पूरे प्रोजेक्ट। बार-बार एक जैसी दिक़्क़तें दिखीं: estimate बढ़ता ही जाता है, काम बीच में रुक जाता है, और मालिक को पता ही नहीं होता कि उसके अपने प्लॉट पर क्या चल रहा है। SHRIM इन्हीं दिक़्क़तों को दूर करने के लिए शुरू हुई।\n\nइसलिए हम बात सीधी रखते हैं। साइन करने से पहले एक-एक चीज़ का estimate, बात करने के लिए एक ही आदमी, और हर हफ़्ते काम की फ़ोटो। ऐसा आँकड़ा देकर काम लेने से अच्छा है कि खर्चे के बारे में सच बोलकर काम छोड़ दें।',
  },
  founder: 'about-founder',
  team: [
    { image: 'about-team-1', caption: { en: 'Site supervision', hi: 'साइट सुपरविज़न' } },
    { image: 'about-team-2', caption: { en: 'Interior design', hi: 'इंटीरियर डिज़ाइन' } },
    { image: 'about-team-3', caption: { en: 'Fabrication workshop', hi: 'फैब्रिकेशन वर्कशॉप' } },
    { image: 'about-team-4', caption: { en: 'Client care', hi: 'क्लाइंट केयर' } },
  ],
}

// ---------------------------------------------------------------- CRM demo leads
type Status = 'new' | 'contacted' | 'qualified' | 'site-visit' | 'quotation-sent' | 'negotiation' | 'won' | 'lost'
type Attr = { utm_source?: string; utm_medium?: string; utm_campaign?: string; gclid?: string; fbclid?: string; referrer?: string; landingPage: string; device: 'mobile' | 'desktop' | 'tablet' }
export type SampleLead = {
  name: string; daysAgo: number; hour: number; status: Status
  service: string; locality?: string; areaSize?: string; floors?: string; plotStatus?: string; budgetBand?: string; timeline?: string
  source: 'site-visit' | 'calculator' | 'contact' | 'service-page' | 'home' | 'manual'; sourceDetail?: string
  attr?: Attr; message?: string; visit?: { inDays: number; slot: 'morning' | 'afternoon' | 'evening' }
  followUp?: number; quotation?: number; won?: { amount: number; daysAgo: number }; lostReason?: string
  calc?: { service: 'new-construction' | 'renovation' | 'interior'; area: number; floors: number; tier: 'basic' | 'standard' | 'premium'; extras: ('parking' | 'boundaryWall' | 'basement')[] }
  notes?: { text: string; daysAgo: number }[]
}
const google = (landingPage: string, campaign = 'house-construction-lucknow', device: Attr['device'] = 'mobile'): Attr => ({ utm_source: 'google', utm_medium: 'cpc', utm_campaign: campaign, gclid: 'EAIaIQobChMI-demo', landingPage, device })
const meta = (landingPage: string, campaign = 'interiors-winter', device: Attr['device'] = 'mobile'): Attr => ({ utm_source: 'facebook', utm_medium: 'paid_social', utm_campaign: campaign, fbclid: 'IwAR-demo', landingPage, device })
const organic = (landingPage: string, device: Attr['device'] = 'mobile'): Attr => ({ referrer: 'https://www.google.com/', landingPage, device })
const gbp = (device: Attr['device'] = 'mobile'): Attr => ({ utm_source: 'gbp', utm_medium: 'organic', utm_campaign: 'google-business-profile', landingPage: '/', device })
const whatsapp = (landingPage: string): Attr => ({ utm_source: 'whatsapp', utm_medium: 'share', landingPage, device: 'mobile' })

const leadsData: Omit<SampleLead, never>[] = [
  { name: 'Mohd. Arif', daysAgo: 80, hour: 11, status: 'won', service: 'house-construction', locality: 'Chinhat', areaSize: '1700 sq ft', floors: '2', plotStatus: 'ready', budgetBand: '25-50', timeline: 'immediately', source: 'site-visit', attr: gbp(), quotation: 3800000, won: { amount: 3650000, daysAgo: 60 }, notes: [{ text: 'Agreement signed for G+1. Work starts after the registry copy is verified.', daysAgo: 60 }] },
  { name: 'Ritu Sharma', daysAgo: 60, hour: 16, status: 'lost', service: 'not-sure', locality: 'Indira Nagar', source: 'home', attr: organic('/'), lostReason: 'no-response', notes: [{ text: 'Called three times, no answer. Sent a WhatsApp message.', daysAgo: 55 }] },
  { name: 'Swati Mehrotra', daysAgo: 50, hour: 13, status: 'lost', service: 'interior', locality: 'Vrindavan Yojana', source: 'contact', attr: { utm_source: 'newsletter', utm_medium: 'email', landingPage: '/contact', device: 'desktop' }, lostReason: 'timeline', notes: [{ text: 'Needs the flat ready in 2 weeks. Not possible for full interiors.', daysAgo: 48 }] },
  { name: 'Manoj Tripathi', daysAgo: 48, hour: 10, status: 'won', service: 'fabrication', locality: 'Chinhat', source: 'service-page', sourceDetail: 'fabrication', attr: { landingPage: '/services/fabrication', device: 'mobile' }, quotation: 150000, won: { amount: 145000, daysAgo: 30 } },
  { name: 'Neeraj Bhatt', daysAgo: 45, hour: 19, status: 'lost', service: 'house-construction', locality: 'Sultanpur Road', source: 'home', attr: google('/'), lostReason: 'price', notes: [{ text: 'Went with a cheaper local contractor.', daysAgo: 30 }] },
  { name: 'Kavita Rawat', daysAgo: 35, hour: 12, status: 'won', service: 'interior', locality: 'Gomti Nagar Extension', source: 'calculator', attr: meta('/cost-calculator'), calc: { service: 'interior', area: 1100, floors: 1, tier: 'standard', extras: [] }, quotation: 820000, won: { amount: 780000, daysAgo: 3 }, notes: [{ text: 'Advance received. Work starts next week.', daysAgo: 3 }] },
  { name: 'Deepak Chaurasia', daysAgo: 32, hour: 18, status: 'won', service: 'house-construction', locality: 'Sushant Golf City', areaSize: '2000 sq ft', floors: '2', plotStatus: 'ready', budgetBand: '25-50', timeline: 'immediately', source: 'site-visit', attr: google('/services/house-construction'), quotation: 4200000, won: { amount: 4100000, daysAgo: 6 }, notes: [{ text: 'Agreement signed. Bhoomi pujan on Monday.', daysAgo: 6 }] },
  { name: 'Alok Bajpai', daysAgo: 22, hour: 15, status: 'quotation-sent', service: 'fabrication', locality: 'Shaheed Path', source: 'service-page', sourceDetail: 'fabrication', attr: google('/services/fabrication', 'fabrication-lucknow'), followUp: 3, quotation: 220000, notes: [{ text: 'Quote for main gate + stair railing sent. Comparing with one more vendor.', daysAgo: 9 }] },
  { name: 'Sanjay Rastogi', daysAgo: 20, hour: 21, status: 'contacted', service: 'house-construction', locality: 'Matiyari', source: 'calculator', attr: organic('/cost-calculator'), calc: { service: 'new-construction', area: 1000, floors: 2, tier: 'basic', extras: [] }, followUp: -6, notes: [{ text: 'Not picking up. Try again in the evening.', daysAgo: 8 }] },
  { name: 'Priya Saxena', daysAgo: 18, hour: 11, status: 'negotiation', service: 'renovation', locality: 'Gomti Nagar', source: 'contact', attr: organic('/services/renovation', 'desktop'), message: 'Two bathrooms and kitchen to be redone. House is 20 years old.', followUp: 1, quotation: 650000, notes: [{ text: 'Asked for ₹50k less. Offered to phase the painting work.', daysAgo: 3 }] },
  { name: 'Gaurav Pal', daysAgo: 16, hour: 12, status: 'qualified', service: 'commercial', locality: 'Faizabad Road', source: 'manual', message: 'Walk-in at the office. Shop renovation, 600 sq ft, ground floor.', followUp: 0, notes: [{ text: 'Wants a quote for shop front + false ceiling. Measurements taken.', daysAgo: 10 }] },
  { name: 'Ajay Maurya', daysAgo: 14, hour: 9, status: 'quotation-sent', service: 'house-construction', locality: 'Kamta', areaSize: '1600 sq ft', floors: '2', plotStatus: 'ready', budgetBand: '25-50', timeline: '1-3-months', source: 'site-visit', attr: google('/'), followUp: 2, quotation: 3850000, notes: [{ text: 'Quotation sent: ₹38.5 lakh, standard tier.', daysAgo: 4 }] },
  { name: 'Harish Chandra', daysAgo: 12, hour: 17, status: 'site-visit', service: 'turnkey', locality: 'Faizabad Road', areaSize: '1800 sq ft', floors: '2', plotStatus: 'ready', budgetBand: '50-100', timeline: 'exploring', source: 'site-visit', attr: gbp('desktop'), followUp: 4, notes: [{ text: 'Plot visited. Architect drawings pending from the client.', daysAgo: 7 }] },
  { name: 'Sunita Dwivedi', daysAgo: 9, hour: 14, status: 'site-visit', service: 'interior', locality: 'Faizabad Road', plotStatus: 'existing-building', budgetBand: '10-25', timeline: '3-6-months', source: 'site-visit', attr: meta('/services/interior'), followUp: -1, notes: [{ text: 'Site visit done. Kitchen 10×8 ft + 2 wardrobes. Prepare the estimate.', daysAgo: 3 }] },
  { name: 'Rashmi Kapoor', daysAgo: 8, hour: 20, status: 'qualified', service: 'interior', locality: 'Gomti Nagar', plotStatus: 'existing-building', budgetBand: '10-25', timeline: 'immediately', source: 'site-visit', attr: google('/services/interior', 'interiors-lucknow'), followUp: 1, notes: [{ text: 'Wants full 3 BHK interiors. Sharing reference photos on WhatsApp.', daysAgo: 6 }] },
  { name: 'Farhan Ahmed', daysAgo: 6, hour: 10, status: 'contacted', service: 'fabrication', locality: 'Matiyari', source: 'home', attr: whatsapp('/'), followUp: -3, notes: [{ text: 'Needs a 12 ft main gate and 3 window grills. Design photos sent.', daysAgo: 5 }] },
  { name: 'Ankit Jaiswal', daysAgo: 5, hour: 13, status: 'contacted', service: 'renovation', locality: 'Chinhat', source: 'service-page', sourceDetail: 'renovation', attr: whatsapp('/services/renovation'), followUp: -2, notes: [{ text: 'Asked us to call on the weekend.', daysAgo: 4 }] },
  { name: 'Rohit Singh', daysAgo: 4, hour: 19, status: 'qualified', service: 'turnkey', locality: 'Shaheed Path', areaSize: '2400 sq ft', floors: '3', plotStatus: 'ready', budgetBand: '50-100', timeline: '1-3-months', source: 'site-visit', attr: gbp(), visit: { inDays: 2, slot: 'morning' }, followUp: 0, notes: [{ text: 'Budget confirmed. Site visit fixed for Saturday, 11 AM.', daysAgo: 2 }] },
  { name: 'Nidhi Awasthi', daysAgo: 3, hour: 22, status: 'new', service: 'interior', locality: 'Kamta', source: 'home', attr: { ...meta('/'), utm_source: 'instagram' } },
  { name: 'Meenakshi Pandey', daysAgo: 2, hour: 12, status: 'contacted', service: 'house-construction', locality: 'Gomti Nagar Extension', source: 'calculator', attr: google('/cost-calculator?area=1200&floors=2'), calc: { service: 'new-construction', area: 1200, floors: 2, tier: 'standard', extras: ['parking'] }, followUp: 0, notes: [{ text: 'Called. 1200 sq ft plot, wants G+1. Will share the registry copy on WhatsApp.', daysAgo: 1 }] },
  { name: 'Arvind Kumar', daysAgo: 1, hour: 18, status: 'new', service: 'renovation', locality: 'Indira Nagar', source: 'contact', attr: organic('/contact', 'desktop'), message: 'Seepage in the bathroom wall, upstairs bedroom.' },
  { name: 'Pankaj Verma', daysAgo: 0, hour: 8, status: 'new', service: 'renovation', locality: 'Gomti Nagar Extension', areaSize: '1400 sq ft', floors: '2', plotStatus: 'existing-building', budgetBand: '10-25', timeline: '3-6-months', source: 'site-visit', attr: organic('/guides/renovation-vs-naya-construction'), visit: { inDays: 3, slot: 'evening' } },
  { name: 'Shalini Gupta', daysAgo: 0, hour: 9, status: 'new', service: 'interior', locality: 'Gomti Nagar', source: 'service-page', sourceDetail: 'interior', attr: meta('/services/interior'), message: '2 BHK flat – kitchen and wardrobes.' },
  { name: 'Vikas Yadav', daysAgo: 0, hour: 10, status: 'new', service: 'house-construction', locality: 'Chinhat', areaSize: '1500 sq ft', floors: '2', plotStatus: 'ready', budgetBand: '25-50', timeline: 'immediately', source: 'site-visit', attr: google('/services/house-construction'), visit: { inDays: 2, slot: 'morning' }, message: 'Plot near Chinhat crossing. Want to start in January.' },
]

/** Oldest first, so the reference numbers (SHR-YYYY-NNNN) follow the dates. Each lead gets one of the demo phone numbers. */
export const leads: (SampleLead & { phone: string })[] = leadsData.map((l, i) => ({ ...l, phone: SAMPLE_LEAD_PHONES[i] }))
