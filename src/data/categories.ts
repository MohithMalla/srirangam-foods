import prodAriseluImg from '../assets/images/prod-ariselu.jpg';
import prodBadamPaluImg from '../assets/images/prod-badam-palu.jpg';
import prodBandarLadduImg from '../assets/images/prod-bandar-laddu.jpg';
import prodChekkinaluImg from '../assets/images/prod-chekkinalu.jpg';
import prodJantikaluImg from '../assets/images/prod-jantikalu.jpg';
import prodKakinadaKajaImg from '../assets/images/prod-kakinada-kaja.jpg';
import type { FeaturedCategory } from '../types';

export const FEATURED_CATEGORIES: FeaturedCategory[] = [
  {
    id: 'traditional-sweets',
    mainCategory: 'traditional-sweets',
    titleEn: 'Traditional Sweets',
    titleTe: 'సంప్రదాయ స్వీట్లు',
    descriptionEn:
      '24 heirloom homemade delicacies including Bellam & Nethi Ariselu, Sunnundalu, Gavvalu, Bobbatlu, Poornam Boorelu, and Boondi Laddu.',
    descriptionTe:
      'బెల్లం అరిసెలు, సున్నుండలు, గవ్వలు, బొబ్బట్లు, పూర్ణం బూరెలు, బూందీ లడ్డూ సహా 24 సంప్రదాయ స్వీట్ రకాలు.',
    image: prodAriseluImg,
    itemCountLabelEn: '24 Traditional Varieties',
    itemCountLabelTe: '24 సంప్రదాయ రకాలు',
  },
  {
    id: 'regional-sweets',
    mainCategory: 'regional-sweets',
    titleEn: 'Regional & Classic Sweets',
    titleTe: 'ప్రాంతీయ & ప్రత్యేక స్వీట్లు',
    descriptionEn:
      'Coastal & heritage favourites from Kakinada Gottam Kaja, Atreyapuram Pootharekulu, and Bandar Laddu to Mysore Pak and Kaju Katli.',
    descriptionTe:
      'కాకినాడ గొట్టం కాజా, ఆత్రేయపురం పూతరేకులు, బందరు లడ్డూ, హల్వా మరియు మైసూర్ పాక్ వంటి 20 ప్రత్యేక స్వీట్లు.',
    image: prodKakinadaKajaImg,
    itemCountLabelEn: '20 Regional & Classic Sweets',
    itemCountLabelTe: '20 ప్రత్యేక స్వీట్లు',
  },
  {
    id: 'hot-items',
    mainCategory: 'hot-items',
    titleEn: 'Hot Items & Savouries',
    titleTe: 'హాట్ ఐటమ్స్ (కారం వంటలు)',
    descriptionEn:
      '30 crunchy homemade savouries: Jantikalu, Murukulu, Chegodilu, Chekkalu, Karapusa, Ribbon Pakodi, Mixtures, and Banana Chips.',
    descriptionTe:
      'జంతికలు, మురుకులు, చేగోడీలు, చెక్కలు, కారపూస, రిబ్బన్ పకోడీ, మిక్చర్ మరియు చిప్స్‌తో సహా 30 రకాలు.',
    image: prodJantikaluImg,
    itemCountLabelEn: '30 Crunchy Savouries',
    itemCountLabelTe: '30 కారం వంటలు',
  },
  {
    id: 'evening-snacks',
    mainCategory: 'evening-snacks',
    titleEn: 'Hot Evening Snacks',
    titleTe: 'వేడివేడి సాయంత్రం స్నాక్స్',
    descriptionEn:
      'Freshly fried evening favourites including Ullipaya Pakodi, Nellore & Vijayawada Punugulu, Guntur Mirapakaya Bajji, Cut Mirchi, and Garelu.',
    descriptionTe:
      'ఉల్లిపాయ పకోడీ, పునుగులు, గుంటూరు మిరపకాయ బజ్జీ, కట్ మిర్చి, మినప గారెలు మరియు మైసూర్ బోండా వంటి 15 స్నాక్స్.',
    image: prodChekkinaluImg,
    itemCountLabelEn: '15 Hot Snacks',
    itemCountLabelTe: '15 సాయంత్రం స్నాక్స్',
  },
  {
    id: 'other-specials',
    mainCategory: 'other-specials',
    titleEn: 'Millet & Special Dishes',
    titleTe: 'ఇతర ప్రత్యేక వంటలు',
    descriptionEn:
      'Wholesome millet & festive specials: Ragi & Sajja Laddu, Dry Fruit Laddu, Peanut & Sesame Acchu, Pala Talikalu, and Telangana Sakinalu.',
    descriptionTe:
      'రాగి & సజ్జ లడ్డూ, డ్రైఫ్రూట్ లడ్డూ, పల్లీల & నువ్వుల అచ్చు, పాల తాలికలు మరియు తెలంగాణ సకినాలు సహా 12 వంటలు.',
    image: prodBandarLadduImg,
    itemCountLabelEn: '12 Special Varieties',
    itemCountLabelTe: '12 ప్రత్యేక వంటలు',
  },
  {
    id: 'drinks',
    mainCategory: 'drinks-dry-fruits',
    titleEn: 'Specialty Drinks & Dry Fruits',
    titleTe: 'ప్రత్యేక పానీయాలు & డ్రై ఫ్రూట్స్',
    descriptionEn:
      'Rich, aromatic Badam Palu, Pista Palu, and Kesar Palu alongside carefully selected premium almonds, cashews, pistachios, and raisins.',
    descriptionTe:
      'బాదం పాలు, పిస్తా పాలు, కేసర్ పాలు మరియు పండుగ బహుమతుల కోసం నాణ్యమైన డ్రై ఫ్రూట్స్.',
    image: prodBadamPaluImg,
    itemCountLabelEn: '4 Drinks & Dry Fruits',
    itemCountLabelTe: '4 పానీయాలు & డ్రై ఫ్రూట్స్',
  },
];
