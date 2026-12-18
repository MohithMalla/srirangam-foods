import prodAriseluImg from '../assets/images/prod-ariselu.jpg';
import prodBadamPaluImg from '../assets/images/prod-badam-palu.jpg';
import prodBandarLadduImg from '../assets/images/prod-bandar-laddu.jpg';
import prodBobbatluImg from '../assets/images/prod-bobbatlu.jpg';
import prodBoondiLadduImg from '../assets/images/prod-boondi-laddu.jpg';
import prodCarrotHalwaImg from '../assets/images/prod-carrot-halwa.jpg';
import prodChekkinaluImg from '../assets/images/prod-chekkinalu.jpg';
import prodDryFruitsImg from '../assets/images/prod-dry-fruits.jpg';
import prodGulabJamunImg from '../assets/images/prod-gulab-jamun.jpg';
import prodJantikaluImg from '../assets/images/prod-jantikalu.jpg';
import prodJilebiImg from '../assets/images/prod-jilebi.jpg';
import prodKajuKatliImg from '../assets/images/prod-kaju-katli.jpg';
import prodKakinadaKajaImg from '../assets/images/prod-kakinada-kaja.jpg';
import prodKesarPaluImg from '../assets/images/prod-kesar-palu.jpg';
import prodLadduluImg from '../assets/images/prod-laddulu.jpg';
import prodMysorePakImg from '../assets/images/prod-mysore-pak.jpg';
import prodPistaPaluImg from '../assets/images/prod-pista-palu.jpg';
import prodPootharekuluImg from '../assets/images/prod-pootharekulu.jpg';
import prodRasagullaImg from '../assets/images/prod-rasagulla.jpg';
import prodSunnundaluImg from '../assets/images/prod-sunnundalu.jpg';
import type { Product } from '../types';

const STANDARD_WEIGHT_PACKS = ['250g', '500g', '1kg'];
const PAKODI_PACKS = ['1 Plate', '250g', '500g'];
const SNACK_PLATE_PACKS = ['1 Plate', '2 Plates', 'Family Pack'];
const DRINK_PACKS = ['Per Glass', 'Per Pack'];

export const PRODUCTS: Product[] = [
  // =========================================================================
  // 1. TRADITIONAL SWEETS / సంప్రదాయ స్వీట్లు (01 – 24)
  // =========================================================================
  {
    id: 'bellam-ariselu',
    catalogNumber: '01',
    nameEn: 'Bellam Ariselu',
    nameTe: 'బెల్లం అరిసెలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Classic Andhra & Telangana rice-flour and pure jaggery discs with a soft, rich traditional bite.',
    descriptionTe:
      'బియ్యపు పిండి మరియు స్వచ్ఛమైన బెల్లంతో మృదువుగా, రుచికరంగా చేసే సంప్రదాయ బెల్లం అరిసెలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodAriseluImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'nuvvula-ariselu',
    catalogNumber: '02',
    nameEn: 'Nuvvula Ariselu',
    nameTe: 'నువ్వుల అరిసెలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Traditional jaggery ariselu generously coated with roasted sesame seeds for extra crunch and aroma.',
    descriptionTe:
      'వేయించిన నువ్వుల అలంకరణతో కమ్మని రుచి మరియు సువాసన అందించే నువ్వుల అరిసెలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodAriseluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'nethi-ariselu',
    catalogNumber: '03',
    nameEn: 'Nethi Ariselu',
    nameTe: 'నేతి అరిసెలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Festive ariselu fried in pure aromatic ghee for an indulgent, melt-in-mouth texture.',
    descriptionTe:
      'స్వచ్ఛమైన నేతిలో కాల్చి, పండుగలకు ప్రత్యేకంగా తయారు చేసే కమ్మని నేతి అరిసెలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodAriseluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bellam-sunnundalu',
    catalogNumber: '04',
    nameEn: 'Bellam Sunnundalu',
    nameTe: 'బెల్లం సున్నుండలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Slow-roasted urad dal flour laddus blended with jaggery and pure ghee for wholesome nourishment.',
    descriptionTe:
      'దోరగా వేయించిన మినపప్పు, బెల్లం మరియు స్వచ్ఛమైన నెయ్యితో చేసిన కమ్మని బెల్లం సున్నుండలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodSunnundaluImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'panchadara-sunnundalu',
    catalogNumber: '05',
    nameEn: 'Panchadara Sunnundalu',
    nameTe: 'పంచదార సున్నుండలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Delicate roasted urad dal sweet balls crafted with fine sugar, cardamom, and fragrant ghee.',
    descriptionTe:
      'వేయించిన మినప పిండి, పంచదార, యాలకులు మరియు నెయ్యితో తయారు చేసిన పంచదార సున్నుండలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodSunnundaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'nuvvula-undalu',
    catalogNumber: '06',
    nameEn: 'Nuvvula Undalu',
    nameTe: 'నువ్వుల ఉండలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Nutritious sesame seed and jaggery balls rich in traditional flavour and natural energy.',
    descriptionTe:
      'వేయించిన నువ్వులు మరియు బెల్లం పాకంతో తయారు చేసిన ఆరోగ్యకరమైన నువ్వుల ఉండలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodSunnundaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bellam-gavvalu',
    catalogNumber: '07',
    nameEn: 'Bellam Gavvalu',
    nameTe: 'బెల్లం గవ్వలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Crisp shell-shaped sweet bites glazed in rich jaggery and cardamom syrup.',
    descriptionTe:
      'కరకరలాడే గవ్వల ఆకారంలో బెల్లం మరియు యాలకుల పాకంతో చేసిన తీయని బెల్లం గవ్వలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodLadduluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'panchadara-gavvalu',
    catalogNumber: '08',
    nameEn: 'Panchadara Gavvalu',
    nameTe: 'పంచదార గవ్వలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Crunchy golden shell-shaped pastries lightly coated in aromatic sugar syrup.',
    descriptionTe:
      'సువాసనభరితమైన పంచదార పాకంలో ముంచి చేసిన కరకరలాడే పంచదార గవ్వలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodLadduluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'kajjikayalu',
    catalogNumber: '09',
    nameEn: 'Kajjikayalu',
    nameTe: 'కజ్జికాయలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Crescent-shaped crisp pastry pockets filled with roasted coconut, semolina, and jaggery or sugar.',
    descriptionTe:
      'ఎండు కొబ్బరి, రవ్వ మరియు బెల్లం/పంచదార పూరణంతో కరకరలాడేలా చేసిన సంప్రదాయ కజ్జికాయలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBobbatluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bobbatlu',
    catalogNumber: '10',
    nameEn: 'Bobbatlu',
    nameTe: 'బొబ్బట్లు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Traditional soft sweet flatbread stuffed with rich chana dal, jaggery, and cardamom filling.',
    descriptionTe:
      'శనగపప్పు మరియు బెల్లం పూర్ణంతో నెయ్యిలో కాల్చిన మృదువైన సంప్రదాయ బొబ్బట్లు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBobbatluImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'poornam-boorelu',
    catalogNumber: '11',
    nameEn: 'Poornam Boorelu',
    nameTe: 'పూర్ణం బూరెలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Golden festive dumplings with sweet chana dal and jaggery poornam inside a crisp urad-rice batter.',
    descriptionTe:
      'శనగపప్పు, బెల్లం పూర్ణాన్ని మినప పిండిలో ముంచి బంగారు రంగులో వేయించిన పూర్ణం బూరెలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBobbatluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bellam-garelu',
    catalogNumber: '12',
    nameEn: 'Bellam Garelu',
    nameTe: 'బెల్లం గారెలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Soft urad dal vadas soaked in warm, cardamom-scented jaggery syrup.',
    descriptionTe:
      'మినప గారెలను యాలకుల సువాసనతో కూడిన బెల్లం పాకంలో నానబెట్టి చేసే పాకం గారెలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBobbatluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bellam-appalu',
    catalogNumber: '13',
    nameEn: 'Bellam Appalu',
    nameTe: 'బెల్లం అప్పాలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Traditional golden fried sweet discs made with wheat or rice flour, jaggery, and cardamom.',
    descriptionTe:
      'పిండి, బెల్లం మరియు యాలకులతో సంప్రదాయ పద్ధతిలో తయారు చేసే తీయని బెల్లం అప్పాలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodAriseluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pakundalu',
    catalogNumber: '14',
    nameEn: 'Pakundalu',
    nameTe: 'పాకుండలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Authentic Sankranti sweet bites crafted from rice flour, grated coconut, sesame, and jaggery syrup.',
    descriptionTe:
      'బియ్యపు పిండి, కొబ్బరి, నువ్వులు మరియు బెల్లం పాకంతో చేసే పండుగ ప్రత్యేకత పాకుండలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodAriseluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'kobbari-undalu',
    catalogNumber: '15',
    nameEn: 'Kobbari Undalu',
    nameTe: 'కొబ్బరి ఉండలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Juicy fresh grated coconut and jaggery sweet balls flavoured with aromatic cardamom.',
    descriptionTe:
      'పచ్చి కొబ్బరి తురుము, బెల్లం మరియు యాలకులతో కమ్మగా చేసే సంప్రదాయ కొబ్బరి ఉండలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodSunnundaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'ravva-laddu',
    catalogNumber: '16',
    nameEn: 'Ravva Laddu',
    nameTe: 'రవ్వ లడ్డూ',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Ghee-roasted Bombay rava and coconut laddus studded with cashews, raisins, and cardamom.',
    descriptionTe:
      'నేతిలో వేయించిన రవ్వ, కొబ్బరి, జీడిపప్పు మరియు కిస్మిస్‌తో చేసే కమ్మని రవ్వ లడ్డూ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodLadduluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bellam-boondi-laddu',
    catalogNumber: '17',
    nameEn: 'Bellam Boondi Laddu',
    nameTe: 'బెల్లం బూందీ లడ్డూ',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Golden sweet boondi pearls bound with pure jaggery syrup, ghee, cashews, and cardamom.',
    descriptionTe:
      'బెల్లం పాకంతో జీడిపప్పు, కిస్మిస్ మరియు యాలకుల సువాసనతో తయారైన బెల్లం బూందీ లడ్డూ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBoondiLadduImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'panchadara-boondi-laddu',
    catalogNumber: '18',
    nameEn: 'Panchadara Boondi Laddu',
    nameTe: 'పంచదార బూందీ లడ్డూ',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Classic celebratory boondi laddus crafted with fine sugar syrup, cashews, raisins, and cloves.',
    descriptionTe:
      'శుభకార్యాలకు ప్రత్యేకంగా పంచదార పాకం, జీడిపప్పు మరియు కిస్మిస్‌తో చేసే బూందీ లడ్డూ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBoondiLadduImg,
    isPlaceholderImage: true,
  },
  {
    id: 'sweet-boondi',
    catalogNumber: '19',
    nameEn: 'Sweet Boondi',
    nameTe: 'స్వీట్ బూందీ',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Juicy, jewel-like gram-flour pearls steeped in fragrant cardamom sugar syrup with nuts.',
    descriptionTe:
      'యాలకుల సువాసనతో కూడిన పాకంలో ఊరిన తీయని, రసభరితమైన స్వీట్ బూందీ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBoondiLadduImg,
    isPlaceholderImage: true,
  },
  {
    id: 'boondi-acchu',
    catalogNumber: '20',
    nameEn: 'Boondi Acchu',
    nameTe: 'బూందీ అచ్చు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Traditional pressed sweet boondi squares set in rich jaggery or sugar syrup.',
    descriptionTe:
      'బూందీని పాకంలో కలిపి చతురస్రాకార ముక్కలుగా కత్తిరించి చేసే బూందీ అచ్చు (మిఠాయి).',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBoondiLadduImg,
    isPlaceholderImage: true,
  },
  {
    id: 'gorumiteelu',
    catalogNumber: '21',
    nameEn: 'Gorumiteelu',
    nameTe: 'గోరుమిటీలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Hand-pinched crisp traditional twists lightly glazed in sweet syrup with a nostalgic crunch.',
    descriptionTe:
      'చేతితో మెలికలు తిప్పి, పాకంలో ముంచి కరకరలాడేలా చేసే సంప్రదాయ గోరుమిటీలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodLadduluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'gulabi-puvvulu',
    catalogNumber: '22',
    nameEn: 'Gulabi Puvvulu',
    nameTe: 'గులాబీ పువ్వులు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Delicate rose-shaped crisp cookies lightly sweetened for festive snacking and gifting.',
    descriptionTe:
      'అందమైన గులాబీ పువ్వు ఆకారంలో, కరకరలాడుతూ తీయగా ఉండే సంప్రదాయ గులాబీ పువ్వులు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodAriseluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'maramarala-undalu',
    catalogNumber: '23',
    nameEn: 'Maramarala Undalu',
    nameTe: 'మరమరాల ఉండలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Light and crunchy puffed rice balls bound together with pure, golden jaggery syrup.',
    descriptionTe:
      'కరకరలాడే మరమరాలు మరియు స్వచ్ఛమైన బెల్లం పాకంతో చేసే తేలికపాటి మరమరాల ఉండలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodSunnundaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pallila-undalu',
    catalogNumber: '24',
    nameEn: 'Pallila Undalu',
    nameTe: 'పల్లీల ఉండలు',
    category: 'traditional-sweets',
    subCategory: 'traditional-sweets',
    descriptionEn:
      'Wholesome roasted peanut laddus bound in aromatic jaggery syrup for everyday energy.',
    descriptionTe:
      'వేయించిన పల్లీలు మరియు బెల్లం పాకంతో తయారు చేసే కమ్మని, పోషకమైన పల్లీల ఉండలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodSunnundaluImg,
    isPlaceholderImage: true,
  },

  // =========================================================================
  // 2. REGIONAL & CLASSIC SWEETS / ప్రాంతీయ ప్రత్యేక & క్లాసిక్ స్వీట్లు (25 – 39 + Classics)
  // =========================================================================
  {
    id: 'kakinada-gottam-kaja',
    catalogNumber: '25',
    nameEn: 'Kakinada Gottam Kaja',
    nameTe: 'కాకినాడ గొట్టం కాజా',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Iconic hollow-layered coastal Andhra sweet soaked to juicy perfection in warm sugar syrup.',
    descriptionTe:
      'బయట కరకరలాడుతూ లోపల పాకంతో నిండి నోట్లో కరిగిపోయే అసలైన కాకినాడ గొట్టం కాజా.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodKakinadaKajaImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'tapeswaram-madatha-kaja',
    catalogNumber: '26',
    nameEn: 'Tapeswaram Madatha Kaja',
    nameTe: 'తాపేశ్వరం మడత కాజా',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Multi-layered folded pastry delicacy famed across Andhra for its flaky layers and rich syrup.',
    descriptionTe:
      'పొరలు పొరలుగా మడతపెట్టి, తీయని పాకంతో తయారయ్యే ప్రసిద్ధ తాపేశ్వరం మడత కాజా.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodKakinadaKajaImg,
    isPlaceholderImage: true,
  },
  {
    id: 'atreyapuram-pootharekulu',
    catalogNumber: '27',
    nameEn: 'Atreyapuram Pootharekulu',
    nameTe: 'ఆత్రేయపురం పూతరేకులు',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Paper-thin rice starch wafers layered with pure ghee and jaggery or sugar in authentic Atreyapuram style.',
    descriptionTe:
      'పలుచని రేకులలో స్వచ్ఛమైన నెయ్యి, బెల్లం/పంచదారతో చుట్టే అసలైన ఆత్రేయపురం పూతరేకులు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodPootharekuluImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'dry-fruit-pootharekulu',
    catalogNumber: '28',
    nameEn: 'Dry Fruit Pootharekulu',
    nameTe: 'డ్రైఫ్రూట్ పూతరేకులు',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Delicate pootharekulu enriched with generous crushed cashews, almonds, pistachios, and ghee.',
    descriptionTe:
      'జీడిపప్పు, బాదం, పిస్తా పలుకులు మరియు స్వచ్ఛమైన నెయ్యితో తయారు చేసిన డ్రైఫ్రూట్ పూతరేకులు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodPootharekuluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bandar-laddu',
    catalogNumber: '29',
    nameEn: 'Bandar Laddu',
    nameTe: 'బందరు లడ్డూ',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Rich Machilipatnam speciality made from roasted besan sev, pure ghee, jaggery, and cardamom.',
    descriptionTe:
      'వేయించిన శనగపిండి, నెయ్యి, బెల్లం మరియు యాలకులతో నోట్లో కరిగిపోయే బందరు లడ్డూ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBandarLadduImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bandar-halwa',
    catalogNumber: '30',
    nameEn: 'Bandar Halwa',
    nameTe: 'బందరు హల్వా',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Glossy, slow-cooked wheat-milk halwa studded with ghee-roasted cashews and aromatic spices.',
    descriptionTe:
      'గోధుమ పాలు, నెయ్యి మరియు జీడిపప్పుతో నెమ్మదిగా ఉడికించిన మృదువైన బందరు హల్వా.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodCarrotHalwaImg,
    isPlaceholderImage: true,
  },
  {
    id: 'madugula-halwa',
    catalogNumber: '31',
    nameEn: 'Madugula Halwa',
    nameTe: 'మాడుగుల హల్వా',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Heritage Visakhapatnam wheat-milk halwa slow-simmered with ghee, jaggery, and dry fruits.',
    descriptionTe:
      'గోధుమ పాలు, నెయ్యి, బెల్లం మరియు డ్రైఫ్రూట్స్‌తో తయారయ్యే ప్రసిద్ధ మాడుగుల హల్వా.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodCarrotHalwaImg,
    isPlaceholderImage: true,
  },
  {
    id: 'malai-kaja',
    catalogNumber: '32',
    nameEn: 'Malai Kaja',
    nameTe: 'మలై కాజా',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Flaky layered kaja filled and topped with rich creamy khoya/malai and mild cardamom syrup.',
    descriptionTe:
      'క్రీమీ కోవా మరియు మృదువైన పొరలతో నోట్లో కరిగిపోయే రుచికరమైన మలై కాజా.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodKakinadaKajaImg,
    isPlaceholderImage: true,
  },
  {
    id: 'kobbari-louzu',
    catalogNumber: '33',
    nameEn: 'Kobbari Louzu',
    nameTe: 'కొబ్బరి లౌజు',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Traditional coastal coconut fudge slow-cooked with jaggery or sugar and fragrant cardamom.',
    descriptionTe:
      'పచ్చి కొబ్బరి తురుము, బెల్లం/పంచదార మరియు యాలకులతో చేసే రుచికరమైన కొబ్బరి లౌజు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodLadduluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'palakova',
    catalogNumber: '34',
    nameEn: 'Palakova',
    nameTe: 'పాలకోవా',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Rich, creamy milk fudge prepared by slow-reducing pure farm milk with gentle sweetness.',
    descriptionTe:
      'స్వచ్ఛమైన పాలను చిక్కగా మరిగించి తయారు చేసే కమ్మని, మృదువైన సంప్రదాయ పాలకోవా.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodCarrotHalwaImg,
    isPlaceholderImage: true,
  },
  {
    id: 'kova-kajjikayalu',
    catalogNumber: '35',
    nameEn: 'Kova Kajjikayalu',
    nameTe: 'కోవా కజ్జికాయలు',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Crisp golden gujiya-style pastries generously stuffed with sweetened khoya and dry fruits.',
    descriptionTe:
      'తీయని కోవా మరియు డ్రైఫ్రూట్స్ పూరణంతో తయారు చేసే ప్రత్యేక కోవా కజ్జికాయలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBobbatluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bellam-jilebi',
    catalogNumber: '36',
    nameEn: 'Bellam Jilebi',
    nameTe: 'బెల్లం జిలేబి',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Crisp golden spirals steeped in warm, aromatic pure jaggery syrup.',
    descriptionTe:
      'కరకరలాడుతూ స్వచ్ఛమైన బెల్లం పాకంలో ముంచిన వేడివేడి, ఆరోగ్యకరమైన బెల్లం జిలేబి.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJilebiImg,
    isPlaceholderImage: true,
  },
  {
    id: 'jangri',
    catalogNumber: '37',
    nameEn: 'Jangri',
    nameTe: 'జాంగ్రీ',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Traditional urad-dal floral spirals fried in ghee and soaked in saffron-cardamom syrup.',
    descriptionTe:
      'మినప పిండితో పువ్వు ఆకారంలో వేయించి, పాకంలో నానబెట్టిన రసభరితమైన జాంగ్రీ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJilebiImg,
    isPlaceholderImage: true,
  },
  {
    id: 'badusha',
    catalogNumber: '38',
    nameEn: 'Badusha',
    nameTe: 'బాదుషా',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Flaky outside and tender inside, these classic ghee pastries are dipped in delicate sugar syrup.',
    descriptionTe:
      'బయట పొరలుగా, లోపల మృదువుగా ఉండి తీయని పాకంలో ఊరిన అసలైన బాదుషా.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodKakinadaKajaImg,
    isPlaceholderImage: true,
  },
  {
    id: 'mamidi-tandra',
    catalogNumber: '39',
    nameEn: 'Mamidi Tandra',
    nameTe: 'మామిడి తాండ్ర',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Sun-dried ripe Andhra mango fruit leather layered into soft, tangy-sweet slices.',
    descriptionTe:
      'పండిన మామిడి పండ్ల రసంతో ఎండలో ఎండబెట్టి చేసిన పుల్లని-తీయని మామిడి తాండ్ర.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodCarrotHalwaImg,
    isPlaceholderImage: true,
  },
  // Classic Sweets already offered by the store
  {
    id: 'mysore-pak',
    nameEn: 'Mysore Pak',
    nameTe: 'మైసూర్ పాక్',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Classic South Indian gram-flour fudge crafted with fragrant ghee for a delicate melt-in-mouth finish.',
    descriptionTe:
      'శనగపిండి మరియు నెయ్యితో నోట్లో కరిగిపోయేలా తయారు చేసిన సంప్రదాయ మైసూర్ పాక్.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodMysorePakImg,
    isPlaceholderImage: true,
  },
  {
    id: 'gulab-jamun',
    nameEn: 'Gulab Jamun',
    nameTe: 'గులాబ్ జామూన్',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Soft, golden milk-solid dumplings steeped in fragrant rose and cardamom sugar syrup.',
    descriptionTe:
      'గులాబీ మరియు యాలకుల పాకంలో ఊరిన మృదువైన, రుచికరమైన గులాబ్ జామూన్.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodGulabJamunImg,
    isPlaceholderImage: true,
  },
  {
    id: 'rasagulla',
    nameEn: 'Rasagulla',
    nameTe: 'రసగుల్లా',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Light, spongy cottage-cheese spheres gently simmered in a clear, delicate sugar syrup.',
    descriptionTe:
      'లేత చక్కెర పాకంలో తయారైన మృదువైన మరియు రసభరితమైన రసగుల్లా.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodRasagullaImg,
    isPlaceholderImage: true,
  },
  {
    id: 'kaju-katli',
    nameEn: 'Kaju Katli',
    nameTe: 'కాజు కట్లీ',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Smooth, diamond-cut cashew fudge made from finely ground cashews and pure sugar syrup.',
    descriptionTe:
      'నాణ్యమైన జీడిపప్పుతో సున్నితంగా, డైమండ్ ఆకారంలో తయారు చేసిన కాజు కట్లీ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodKajuKatliImg,
    isPlaceholderImage: true,
  },
  {
    id: 'carrot-halwa',
    nameEn: 'Carrot Halwa',
    nameTe: 'క్యారెట్ హల్వా',
    category: 'regional-sweets',
    subCategory: 'regional-sweets',
    descriptionEn:
      'Slow-simmered grated carrot dessert enriched with milk, ghee, cardamom, and roasted nuts.',
    descriptionTe:
      'పాలు, నెయ్యి, యాలకులు మరియు డ్రై ఫ్రూట్స్‌తో నెమ్మదిగా ఉడికించిన క్యారెట్ హల్వా.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodCarrotHalwaImg,
    isPlaceholderImage: true,
  },

  // =========================================================================
  // 3. HOT ITEMS / హాట్ ఐటమ్స్ (40 – 69)
  // =========================================================================
  {
    id: 'jantikalu',
    catalogNumber: '40',
    nameEn: 'Jantikalu',
    nameTe: 'జంతికలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crispy traditional Telugu savoury spirals prepared with rice flour, gram flour, and carom seeds.',
    descriptionTe:
      'బియ్యపు పిండి, శనగపిండి మరియు వాముతో కరకరలాడేలా తయారు చేసిన సంప్రదాయ జంతికలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'pesarapappu-jantikalu',
    catalogNumber: '41',
    nameEn: 'Pesarapappu Jantikalu',
    nameTe: 'పెసరపప్పు జంతికలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Light, melt-in-mouth crunchy jantikalu crafted with roasted yellow moong dal and rice flour.',
    descriptionTe:
      'పెసరపప్పు మరియు బియ్యపు పిండితో తేలికగా, కరకరలాడేలా చేసే పెసరపప్పు జంతికలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'challa-murukulu',
    catalogNumber: '42',
    nameEn: 'Challa Murukulu',
    nameTe: 'చల్ల మురుకులు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Buttermilk-kneaded crisp murukulu with subtle tanginess, sesame, and mild spices.',
    descriptionTe:
      'మజ్జిగ, నువ్వులు మరియు మసాలాతో కమ్మగా కరకరలాడేలా తయారు చేసే చల్ల మురుకులు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'mulla-murukulu',
    catalogNumber: '43',
    nameEn: 'Mulla Murukulu',
    nameTe: 'ముళ్ల మురుకులు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Star-ridged crunchy spiral murukulu seasoned with cumin, sesame, and butter.',
    descriptionTe:
      'వెన్న, జీలకర్ర మరియు నువ్వులతో ముళ్ల ఆకారంలో కరకరలాడే ముళ్ల మురుకులు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'cheti-chuttalu',
    catalogNumber: '44',
    nameEn: 'Cheti Chuttalu',
    nameTe: 'చేతి చుట్టలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Handmade spiral rice-flour rings rolled with patient home skill for an authentic crunch.',
    descriptionTe:
      'చేతితో శ్రద్ధగా చుట్టి వేయించిన కమ్మని, కరకరలాడే సంప్రదాయ చేతి చుట్టలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pedda-chegodilu',
    catalogNumber: '45',
    nameEn: 'Pedda Chegodilu',
    nameTe: 'పెద్ద చేగోడీలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Thick, golden crunchy rings seasoned with ajwain, sesame, and mild red chilli.',
    descriptionTe:
      'వాము, నువ్వులు మరియు కారం రుచితో కరకరలాడే పెద్ద చేగోడీలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pappu-chegodilu',
    catalogNumber: '46',
    nameEn: 'Pappu Chegodilu',
    nameTe: 'పప్పు చేగోడీలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crisp savoury rings studded with soaked moong dal for added crunch in every bite.',
    descriptionTe:
      'నానబెట్టిన పెసరపప్పు కలిపి కరకరలాడేలా చేసే రుచికరమైన పప్పు చేగోడీలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'chitti-chegodilu',
    catalogNumber: '47',
    nameEn: 'Chitti Chegodilu',
    nameTe: 'చిట్టి చేగోడీలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Bite-sized crunchy mini chegodilu perfect for tea-time munching and travel.',
    descriptionTe:
      'సాయంత్రం టీతో నంజుకోవడానికి అద్భుతంగా ఉండే చిట్టి కరకరలాడే చేగోడీలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'nuvvula-chegodilu',
    catalogNumber: '48',
    nameEn: 'Nuvvula Chegodilu',
    nameTe: 'నువ్వుల చేగోడీలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crisp savoury rings coated generously with toasted white sesame seeds.',
    descriptionTe:
      'వేయించిన తెల్ల నువ్వుల సువాసనతో కరకరలాడేలా చేసిన నువ్వుల చేగోడీలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pappu-chekkalu',
    catalogNumber: '49',
    nameEn: 'Pappu Chekkalu',
    nameTe: 'పప్పు చెక్కలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crisp rice-flour crackers flattened with chana dal, curry leaves, green chilli, and ginger.',
    descriptionTe:
      'శనగపప్పు, కరివేపాకు, పచ్చిమిర్చి మరియు అల్లంతో కరకరలాడే పప్పు చెక్కలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodChekkinaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'cheti-chekkalu',
    catalogNumber: '50',
    nameEn: 'Cheti Chekkalu',
    nameTe: 'చేతి చెక్కలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Hand-pressed homestyle rice crackers with authentic Andhra spice blend and crispness.',
    descriptionTe:
      'ఇంటి పద్ధతిలో చేతితో ఒత్తి, కరకరలాడేలా వేయించిన సంప్రదాయ చేతి చెక్కలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodChekkinaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'palakura-chekkalu',
    catalogNumber: '51',
    nameEn: 'Palakura Chekkalu',
    nameTe: 'పాలకూర చెక్కలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Wholesome crispy rice crackers blended with fresh spinach puree, spices, and lentils.',
    descriptionTe:
      'తాజా పాలకూర, పప్పు మరియు సుగంధ ద్రవ్యాలతో తయారు చేసే పోషకమైన పాలకూర చెక్కలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodChekkinaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pedda-karapusa',
    catalogNumber: '52',
    nameEn: 'Pedda Karapusa',
    nameTe: 'పెద్ద కారపూస',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Thick, crunchy spiced besan sev strands ideal for snacking or topping chaat.',
    descriptionTe:
      'శనగపిండి మరియు మసాలాలతో కరకరలాడేలా తయారు చేసిన పెద్ద కారపూస.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'sanna-karapusa',
    catalogNumber: '53',
    nameEn: 'Sanna Karapusa',
    nameTe: 'సన్న కారపూస',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Fine, delicate golden gram-flour sev lightly spiced for crisp everyday snacking.',
    descriptionTe:
      'సన్నని, మృదువుగా కరకరలాడేలా వేయించిన సంప్రదాయ సన్న కారపూస.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'vamupusa',
    catalogNumber: '54',
    nameEn: 'Vamupusa',
    nameTe: 'వాముపూస',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Aromatic gram-flour sev infused with crushed carom seeds (ajwain) for a soothing flavour.',
    descriptionTe:
      'వాము సువాసనతో శనగపిండితో తయారు చేసిన ఆరోగ్యకరమైన, కరకరలాడే వాముపూస.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'ribbon-pakodi',
    catalogNumber: '55',
    nameEn: 'Ribbon Pakodi',
    nameTe: 'రిబ్బన్ పకోడీ',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Flat, crisp ribbon-shaped savoury strips seasoned with sesame, garlic, and red chilli.',
    descriptionTe:
      'రిబ్బన్ ఆకారంలో వెన్న, నువ్వులు మరియు కారం రుచితో కరకరలాడే రిబ్బన్ పకోడీ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'karapu-gavvalu',
    catalogNumber: '56',
    nameEn: 'Karapu Gavvalu',
    nameTe: 'కారపు గవ్వలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Spicy shell-shaped savoury bites flavoured with red chilli, cumin, and curry leaves.',
    descriptionTe:
      'కారం, జీలకర్ర మరియు కరివేపాకు రుచితో కరకరలాడేలా చేసే కారపు గవ్వలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodChekkinaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'karapu-maida-billalu',
    catalogNumber: '57',
    nameEn: 'Karapu Maida Billalu',
    nameTe: 'కారపు మైదా బిళ్లలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Diamond and round crisp maida wafers seasoned with pepper, cumin, and butter.',
    descriptionTe:
      'మిరియాలు, జీలకర్ర మరియు వెన్నతో కరకరలాడేలా చేసే కారపు మైదా బిళ్లలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodChekkinaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'karapu-boondi',
    catalogNumber: '58',
    nameEn: 'Karapu Boondi',
    nameTe: 'కారపు బూందీ',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crunchy spiced gram-flour pearls tossed with roasted peanuts, curry leaves, and garlic.',
    descriptionTe:
      'వేయించిన పల్లీలు, కరివేపాకు మరియు మసాలా కారం కలిపిన కరకరలాడే కారపు బూందీ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'boondi-mixture',
    catalogNumber: '59',
    nameEn: 'Boondi Mixture',
    nameTe: 'బూందీ మిక్చర్',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Classic savoury blend of crisp boondi, fine sev, roasted peanuts, cashews, and curry leaves.',
    descriptionTe:
      'కారపు బూందీ, కారపూస, వేయించిన పల్లీలు, జీడిపప్పు మరియు కరివేపాకుతో చేసిన బూందీ మిక్చర్.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'atukula-mixture',
    catalogNumber: '60',
    nameEn: 'Atukula Mixture',
    nameTe: 'అటుకుల మిక్చర్',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Light and crunchy poha chivda tossed with roasted peanuts, chana dal, cashews, and spices.',
    descriptionTe:
      'పలుచని అటుకులు, పల్లీలు, పుట్నాల పప్పు మరియు కరివేపాకుతో చేసిన అటుకుల మిక్చర్.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'cornflakes-mixture',
    catalogNumber: '61',
    nameEn: 'Cornflakes Mixture',
    nameTe: 'కార్న్‌ఫ్లేక్స్ మిక్చర్',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crisp golden cornflakes tossed with roasted nuts, raisins, sev, and chatpata spices.',
    descriptionTe:
      'కరకరలాడే కార్న్‌ఫ్లేక్స్, పల్లీలు, జీడిపప్పు మరియు మసాలాలతో చేసే కార్న్‌ఫ్లేక్స్ మిక్చర్.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'karapu-sanagapappu',
    catalogNumber: '62',
    nameEn: 'Karapu Sanagapappu',
    nameTe: 'కారపు శనగపప్పు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crisp fried Bengal gram lentils coated in tangy red chilli, cumin, and black salt.',
    descriptionTe:
      'కారం, జీలకర్ర మరియు మసాలాతో కరకరలాడేలా వేయించిన రుచికరమైన కారపు శనగపప్పు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'karapu-pesarapappu',
    catalogNumber: '63',
    nameEn: 'Karapu Pesarapappu',
    nameTe: 'కారపు పెసరపప్పు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Light, crispy fried yellow moong dal delicately spiced for anytime munching.',
    descriptionTe:
      'తేలికగా, కరకరలాడేలా వేయించి మసాలా కారం కలిపిన కారపు పెసరపప్పు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pallila-pakodi',
    catalogNumber: '64',
    nameEn: 'Pallila Pakodi',
    nameTe: 'పల్లీల పకోడీ',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crunchy spice-crusted masala peanuts coated in seasoned besan and rice flour.',
    descriptionTe:
      'శనగపిండి, బియ్యపు పిండి మరియు మసాలాలతో వేరుశనగ గింజలకు పట్టించి వేయించిన పల్లీల పకోడీ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'jeedipappu-pakodi',
    catalogNumber: '65',
    nameEn: 'Jeedipappu Pakodi',
    nameTe: 'జీడిపప్పు పకోడీ',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Whole cashews wrapped in a crisp, aromatic spiced gram-flour coating and fried golden.',
    descriptionTe:
      'నాణ్యమైన జీడిపప్పును మసాలా పిండిలో కలిపి కరకరలాడేలా వేయించిన జీడిపప్పు పకోడీ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '250g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'masala-pallilu',
    catalogNumber: '66',
    nameEn: 'Masala Pallilu',
    nameTe: 'మసాలా పల్లీలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Roasted peanuts tossed with zesty Andhra spice mix, curry leaves, and crisp texture.',
    descriptionTe:
      'కారపు మసాలా, కరివేపాకుతో కమ్మగా వేయించిన కరకరలాడే మసాలా పల్లీలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'masala-maramaralu',
    catalogNumber: '67',
    nameEn: 'Masala Maramaralu',
    nameTe: 'మసాలా మరమరాలు',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crisp puffed rice tempered with garlic, peanuts, curry leaves, turmeric, and red chilli.',
    descriptionTe:
      'వెల్లుల్లి, పల్లీలు, కరివేపాకు మరియు కారం తాలింపుతో చేసిన మసాలా మరమరాలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'aratikaya-chips',
    catalogNumber: '68',
    nameEn: 'Aratikaya Chips',
    nameTe: 'అరటికాయ చిప్స్',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Thinly sliced raw banana wafers fried crisp and dusted with pepper-chilli masala or salt.',
    descriptionTe:
      'పలుచని పచ్చి అరటికాయ ముక్కలను కరకరలాడేలా వేయించి ఉప్పు/కారం చల్లిన అరటికాయ చిప్స్.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '250g',
    image: prodChekkinaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'chamadumpa-chips',
    catalogNumber: '69',
    nameEn: 'Chamadumpa Chips',
    nameTe: 'చామదుంప చిప్స్',
    category: 'hot-items',
    subCategory: 'hot-items',
    descriptionEn:
      'Crisp colocasia (taro root) chips delicately spiced with curry leaf and chilli seasoning.',
    descriptionTe:
      'చామదుంప ముక్కలను కరకరలాడేలా వేయించి, మసాలా కారం కలిపిన చామదుంప చిప్స్.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '250g',
    image: prodChekkinaluImg,
    isPlaceholderImage: true,
  },

  // =========================================================================
  // 4. HOT EVENING SNACKS / వేడివేడి సాయంత్రం స్నాక్స్ (70 – 84)
  // =========================================================================
  {
    id: 'ullipaya-pakodi',
    catalogNumber: '70',
    nameEn: 'Ullipaya Pakodi',
    nameTe: 'ఉల్లిపాయ పకోడీ',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Hot, crispy onion fritters tossed with green chillies, ginger, curry leaves, and besan.',
    descriptionTe:
      'ఉల్లిపాయ ముక్కలు, పచ్చిమిర్చి, అల్లం మరియు కరివేపాకుతో వేడివేడిగా వేయించిన ఉల్లిపాయ పకోడీ.',
    packOptions: PAKODI_PACKS,
    defaultPack: '250g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'gatti-pakodi',
    catalogNumber: '71',
    nameEn: 'Gatti Pakodi',
    nameTe: 'గట్టి పకోడీ',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Extra-crunchy Andhra street-style thick gram-flour and onion fritters with bold spice.',
    descriptionTe:
      'బయట గట్టిగా కరకరలాడుతూ, మసాలా రుచితో నోరూరించే వేడివేడి గట్టి పకోడీ.',
    packOptions: PAKODI_PACKS,
    defaultPack: '250g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'palakura-pakodi',
    catalogNumber: '72',
    nameEn: 'Palakura Pakodi',
    nameTe: 'పాలకూర పకోడీ',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Fresh spinach leaves and sliced onions crisped in spiced gram-flour batter.',
    descriptionTe:
      'తాజా పాలకూర ఆకులు, ఉల్లిపాయ మరియు శనగపిండితో కరకరలాడే పాలకూర పకోడీ.',
    packOptions: PAKODI_PACKS,
    defaultPack: '250g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'nellore-style-karapu-punugulu',
    catalogNumber: '73',
    nameEn: 'Nellore Style Karapu Punugulu',
    nameTe: 'నెల్లూరు స్టైల్ కారపు పునుగులు',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Crispy-outside, fluffy-inside Nellore-style punugulu served with fiery red kara chutney.',
    descriptionTe:
      'వేడివేడి నెల్లూరు స్టైల్ కరకరలాడే పునుగులు మరియు కమ్మని ఎర్ర కారం చట్నీ.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'vijayawada-punugulu',
    catalogNumber: '74',
    nameEn: 'Vijayawada Punugulu',
    nameTe: 'విజయవాడ పునుగులు',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Classic Vijayawada-style crisp dosa-batter fritters served piping hot with peanut & ginger chutneys.',
    descriptionTe:
      'పల్లీ మరియు అల్లం చట్నీతో వడ్డించే కరకరలాడే ప్రసిద్ధ విజయవాడ పునుగులు.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'guntur-mirapakaya-bajji',
    catalogNumber: '75',
    nameEn: 'Guntur Mirapakaya Bajji',
    nameTe: 'గుంటూరు మిరపకాయ బజ్జీ',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Plump bajji chillies stuffed with tangy ajwain-tamarind masala and fried in golden besan.',
    descriptionTe:
      'వాము-చింతపండు మసాలా స్టఫింగ్‌తో వేడివేడిగా వేయించిన గుంటూరు మిరపకాయ బజ్జీ.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'cut-mirchi',
    catalogNumber: '76',
    nameEn: 'Cut Mirchi',
    nameTe: 'కట్ మిర్చి',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Double-fried sliced chilli bajji bites topped with fresh onions, coriander, lemon, and chat masala.',
    descriptionTe:
      'మిరపకాయ బజ్జీలను ముక్కలుగా కట్ చేసి ఉల్లిపాయ, నిమ్మరసం, మసాలాతో వడ్డించే కట్ మిర్చి.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'aratikaya-bajji',
    catalogNumber: '77',
    nameEn: 'Aratikaya Bajji',
    nameTe: 'అరటికాయ బజ్జీ',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Tender raw banana slices dipped in spiced gram-flour batter and fried to golden crispness.',
    descriptionTe:
      'పచ్చి అరటికాయ ముక్కలను శనగపిండిలో ముంచి వేడివేడిగా వేయించిన అరటికాయ బజ్జీ.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'vankaya-bajji',
    catalogNumber: '78',
    nameEn: 'Vankaya Bajji',
    nameTe: 'వంకాయ బజ్జీ',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Succulent brinjal slices coated in seasoned besan batter and fried golden hot.',
    descriptionTe:
      'లేత వంకాయ ముక్కలను మసాలా శనగపిండిలో ముంచి వేయించిన రుచికరమైన వంకాయ బజ్జీ.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'minapa-garelu',
    catalogNumber: '79',
    nameEn: 'Minapa Garelu',
    nameTe: 'మినప గారెలు',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Crisp golden urad dal vadas with a fluffy centre, seasoned with peppercorns, ginger, and curry leaves.',
    descriptionTe:
      'బయట కరకరలాడుతూ లోపల మృదువుగా ఉండే వేడివేడి సంప్రదాయ మినప గారెలు.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodBobbatluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'masala-vadalu',
    catalogNumber: '80',
    nameEn: 'Masala Vadalu',
    nameTe: 'మసాలా వడలు',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Coarsely ground chana dal patties spiced with onions, green chillies, ginger, and fresh herbs.',
    descriptionTe:
      'శనగపప్పు, ఉల్లిపాయ, అల్లం మరియు పచ్చిమిర్చితో కరకరలాడేలా వేయించిన మసాలా వడలు.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodBobbatluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'rayalaseema-uggani-bajji',
    catalogNumber: '81',
    nameEn: 'Rayalaseema Uggani Bajji',
    nameTe: 'రాయలసీమ ఉగ్గాని బజ్జీ',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Classic Rayalaseema tempered puffed-rice uggani served alongside hot mirapakaya bajji.',
    descriptionTe:
      'వేడివేడి మిరపకాయ బజ్జీతో వడ్డించే అసలైన రాయలసీమ ఉగ్గాని బజ్జీ కాంబినేషన్.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'gunta-ponganalu',
    catalogNumber: '82',
    nameEn: 'Gunta Ponganalu',
    nameTe: 'గుంట పొంగనాలు',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Golden pan-griddled savoury batter dumplings tempered with mustard, onions, chillies, and chana dal.',
    descriptionTe:
      'తాలింపు, ఉల్లిపాయలు మరియు పచ్చిమిర్చితో పొంగనాల పెనంపై కాల్చిన గుంట పొంగనాలు.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodBobbatluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'perugu-garelu',
    catalogNumber: '83',
    nameEn: 'Perugu Garelu',
    nameTe: 'పెరుగు గారెలు',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Soft urad dal vadas soaked in cool, creamy tempered curd garnished with boondi and coriander.',
    descriptionTe:
      'తాలింపు పెట్టిన కమ్మని పెరుగులో నానబెట్టి బూందీతో వడ్డించే చల్లని పెరుగు గారెలు.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodRasagullaImg,
    isPlaceholderImage: true,
  },
  {
    id: 'mysore-bonda',
    catalogNumber: '84',
    nameEn: 'Mysore Bonda',
    nameTe: 'మైసూర్ బోండా',
    category: 'evening-snacks',
    subCategory: 'evening-snacks',
    descriptionEn:
      'Fluffy, golden deep-fried batter spheres studded with cumin, ginger, and curry leaves.',
    descriptionTe:
      'జీలకర్ర, అల్లం మరియు కరివేపాకుతో మృదువుగా, గుండ్రంగా వేయించిన వేడివేడి మైసూర్ బోండా.',
    packOptions: SNACK_PLATE_PACKS,
    defaultPack: '1 Plate',
    image: prodBobbatluImg,
    isPlaceholderImage: true,
  },

  // =========================================================================
  // 5. OTHER SPECIAL DISHES / ఇతర ప్రత్యేక వంటలు (85 – 96)
  // =========================================================================
  {
    id: 'ragi-laddu',
    catalogNumber: '85',
    nameEn: 'Ragi Laddu',
    nameTe: 'రాగి లడ్డూ',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Calcium-rich roasted finger millet flour laddus sweetened with jaggery and pure ghee.',
    descriptionTe:
      'వేయించిన రాగి పిండి, బెల్లం మరియు స్వచ్ఛమైన నెయ్యితో చేసిన పోషకభరితమైన రాగి లడ్డూ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodSunnundaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'sajja-laddu',
    catalogNumber: '86',
    nameEn: 'Sajja Laddu',
    nameTe: 'సజ్జ లడ్డూ',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Wholesome pearl millet (bajra) laddus prepared with jaggery, ghee, and aromatic cardamom.',
    descriptionTe:
      'సజ్జ పిండి, బెల్లం, నెయ్యి మరియు యాలకులతో సంప్రదాయ పద్ధతిలో చేసే ఆరోగ్యకరమైన సజ్జ లడ్డూ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodSunnundaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pesara-sunnundalu',
    catalogNumber: '87',
    nameEn: 'Pesara Sunnundalu',
    nameTe: 'పెసర సున్నుండలు',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Light, nutty roasted green-gram laddus crafted with jaggery and pure ghee.',
    descriptionTe:
      'దోరగా వేయించిన పెసరపప్పు, బెల్లం మరియు నెయ్యితో తయారు చేసిన కమ్మని పెసర సున్నుండలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodSunnundaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'dry-fruit-laddu',
    catalogNumber: '88',
    nameEn: 'Dry Fruit Laddu',
    nameTe: 'డ్రైఫ్రూట్ లడ్డూ',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Sugar-free energy laddus packed with dates, figs, almonds, cashews, pistachios, and ghee.',
    descriptionTe:
      'ఖర్జూరం, అంజీర్, బాదం, జీడిపప్పు మరియు పిస్తాతో తయారు చేసిన ఆరోగ్యకరమైన డ్రైఫ్రూట్ లడ్డూ.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodBandarLadduImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'pallila-acchu',
    catalogNumber: '89',
    nameEn: 'Pallila Acchu',
    nameTe: 'పల్లీల అచ్చు',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Crunchy golden peanut chikki bars crafted with roasted peanuts and pure jaggery.',
    descriptionTe:
      'వేయించిన పల్లీలు మరియు బెల్లం పాకంతో కరకరలాడేలా చేసే సంప్రదాయ పల్లీల అచ్చు (చిక్కీ).',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodLadduluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'nuvvula-acchu',
    catalogNumber: '90',
    nameEn: 'Nuvvula Acchu',
    nameTe: 'నువ్వుల అచ్చు',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Crisp, aromatic sesame seed chikki squares set in rich jaggery syrup.',
    descriptionTe:
      'వేయించిన నువ్వులు మరియు బెల్లం పాకంతో చేసే కమ్మని, పోషకమైన నువ్వుల అచ్చు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodLadduluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'dry-fruit-acchu',
    catalogNumber: '91',
    nameEn: 'Dry Fruit Acchu',
    nameTe: 'డ్రైఫ్రూట్ అచ్చు',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Crunchy assorted nut brittle packed with roasted almonds, cashews, pistachios, and jaggery.',
    descriptionTe:
      'బాదం, జీడిపప్పు, పిస్తా మరియు బెల్లం పాకంతో తయారు చేసే రుచికరమైన డ్రైఫ్రూట్ అచ్చు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '250g',
    image: prodDryFruitsImg,
    isPlaceholderImage: true,
  },
  {
    id: 'bellam-kudumulu',
    catalogNumber: '92',
    nameEn: 'Bellam Kudumulu',
    nameTe: 'బెల్లం కుడుములు',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Steamed traditional rice-flour dumplings filled with sweet coconut and jaggery.',
    descriptionTe:
      'బియ్యపు పిండిలో కొబ్బరి, బెల్లం పూర్ణం ఉంచి ఆవిరిపై ఉడికించే సంప్రదాయ బెల్లం కుడుములు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodAriseluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pala-talikalu',
    catalogNumber: '93',
    nameEn: 'Pala Talikalu',
    nameTe: 'పాల తాలికలు',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Auspicious festive dessert of handmade rice-flour noodles simmered in sweet cardamom milk and jaggery.',
    descriptionTe:
      'బియ్యపు పిండి తాలికలను పాలు, బెల్లం మరియు యాలకులతో ఉడికించే శుభకార్యాల పాల తాలికలు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodCarrotHalwaImg,
    isPlaceholderImage: true,
  },
  {
    id: 'sakinalu-telangana',
    catalogNumber: '94',
    nameEn: 'Sakinalu (Telangana)',
    nameTe: 'సకినాలు (తెలంగాణ)',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Authentic Telangana Sankranti delicacy of concentric rice-flour spirals rich with sesame and ajwain (Chekkinalu).',
    descriptionTe:
      'నువ్వులు, వాముతో బియ్యపు పిండిని వలయాకారంలో చేతితో పోసి వేయించే అసలైన తెలంగాణ సకినాలు (చక్కినాలు).',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodChekkinaluImg,
    isPlaceholderImage: true,
    featured: true,
  },
  {
    id: 'ragi-murukulu',
    catalogNumber: '95',
    nameEn: 'Ragi Murukulu',
    nameTe: 'రాగి మురుకులు',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Crunchy millet spirals crafted from nutritious finger millet (ragi), sesame, and mild spices.',
    descriptionTe:
      'పోషకమైన రాగి పిండి, నువ్వులు మరియు వాముతో కరకరలాడేలా చేసే రాగి మురుకులు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'jonna-murukulu',
    catalogNumber: '96',
    nameEn: 'Jonna Murukulu',
    nameTe: 'జొన్న మురుకులు',
    category: 'other-specials',
    subCategory: 'other-specials',
    descriptionEn:
      'Wholesome sorghum (jowar) flour crispy spirals seasoned with sesame and carom seeds.',
    descriptionTe:
      'ఆరోగ్యకరమైన జొన్న పిండి, నువ్వులు మరియు మసాలాలతో కరకరలాడేలా చేసే జొన్న మురుకులు.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '500g',
    image: prodJantikaluImg,
    isPlaceholderImage: true,
  },

  // =========================================================================
  // 6. SPECIALTY DRINKS & DRY FRUITS / ప్రత్యేక పానీయాలు & డ్రై ఫ్రూట్స్
  // =========================================================================
  {
    id: 'badam-palu',
    nameEn: 'Badam Palu',
    nameTe: 'బాదం పాలు',
    category: 'drinks-dry-fruits',
    subCategory: 'drinks',
    descriptionEn:
      'Creamy milk blended with finely ground almonds, fragrant cardamom, and slivered nuts.',
    descriptionTe:
      'నానబెట్టి రుబ్బిన బాదం పప్పు, యాలకులు మరియు బాదం పలుకులతో చేసిన కమ్మని బాదం పాలు.',
    packOptions: DRINK_PACKS,
    defaultPack: 'Per Glass',
    image: prodBadamPaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'pista-palu',
    nameEn: 'Pista Palu',
    nameTe: 'పిస్తా పాలు',
    category: 'drinks-dry-fruits',
    subCategory: 'drinks',
    descriptionEn:
      'Smooth, chilled specialty milk infused with crushed green pistachios and subtle aromatic spices.',
    descriptionTe:
      'పిస్తా పప్పు మరియు సుగంధ ద్రవ్యాలతో తయారు చేసిన ప్రత్యేకమైన పిస్తా పాలు.',
    packOptions: DRINK_PACKS,
    defaultPack: 'Per Glass',
    image: prodPistaPaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'kesar-palu',
    nameEn: 'Kesar Palu',
    nameTe: 'కేసర్ పాలు',
    category: 'drinks-dry-fruits',
    subCategory: 'drinks',
    descriptionEn:
      'Rich traditional milk delicately steeped with saffron strands, cardamom, and sliced almonds.',
    descriptionTe:
      'కుంకుమపువ్వు, యాలకులు మరియు బాదం పలుకులతో తయారైన సువాసనభరితమైన కేసర్ పాలు.',
    packOptions: DRINK_PACKS,
    defaultPack: 'Per Glass',
    image: prodKesarPaluImg,
    isPlaceholderImage: true,
  },
  {
    id: 'dry-fruits',
    nameEn: 'Dry Fruits',
    nameTe: 'డ్రై ఫ్రూట్స్',
    category: 'drinks-dry-fruits',
    subCategory: 'dry-fruits',
    descriptionEn:
      'Carefully selected assortment of almonds, cashews, pistachios, and raisins packed fresh for home use and gifting.',
    descriptionTe:
      'ఇంటి అవసరాలకు మరియు శుభకార్యాల బహుమతుల కోసం ఎంపిక చేసిన బాదం, జీడిపప్పు, పిస్తా & కిస్మిస్.',
    packOptions: STANDARD_WEIGHT_PACKS,
    defaultPack: '250g',
    image: prodDryFruitsImg,
    isPlaceholderImage: true,
  },
];
