import menu032JantikaluImg from '../assets/images/menu/menu-032-jantikalu.jpg';
import menu054NethiAriseluImg from '../assets/images/menu/menu-054-nethi-ariselu.jpg';
import menu080KakinadaGottamKajaImg from '../assets/images/menu/menu-080-kakinada-gottam-kaja.jpg';
import menu103DryFruitLadduImg from '../assets/images/menu/menu-103-dry-fruit-laddu.jpg';
import prodBadamPaluImg from '../assets/images/prod-badam-palu.jpg';
import prodChekkinaluImg from '../assets/images/prod-chekkinalu.jpg';
import type { FeaturedCategory } from '../types';

export const FEATURED_CATEGORIES: FeaturedCategory[] = [
  {
    id: 'traditional-sweets',
    mainCategory: 'traditional-sweets',
    titleEn: 'Traditional Sweets',
    titleTe: 'సంప్రదాయ స్వీట్లు',
    descriptionEn:
      '24 heirloom homemade delicacies including Nethi & Bellam Ariselu, Sunnundalu, Gavvalu, Bobbatlu, Poornam Boorelu, and Colored Sweet Boondi.',
    descriptionTe:
      'నేతి & బెల్లం అరిసెలు, సున్నుండలు, గవ్వలు, బొబ్బట్లు, పూర్ణం బూరెలు సహా 24 సంప్రదాయ స్వీట్ రకాలు.',
    image: menu054NethiAriseluImg,
    itemCountLabelEn: '24 Traditional Varieties',
    itemCountLabelTe: '24 సంప్రదాయ రకాలు',
  },
  {
    id: 'regional-sweets',
    mainCategory: 'regional-sweets',
    titleEn: 'Regional, Kova & Classic Sweets',
    titleTe: 'ప్రాంతీయ, కోవా & ప్రత్యేక స్వీట్లు',
    descriptionEn:
      'Coastal & heritage favourites from Kakinada Gottam Kaja, Atreyapuram Pootharekulu, Bandar Laddu, Palakova, Kova Barfi & Peda to Mysore Pak.',
    descriptionTe:
      'కాకినాడ గొట్టం కాజా, ఆత్రేయపురం పూతరేకులు, బందరు లడ్డూ, పాలకోవా, కోవా బర్ఫీ మరియు మైసూర్ పాక్ వంటి 22 ప్రత్యేక స్వీట్లు.',
    image: menu080KakinadaGottamKajaImg,
    itemCountLabelEn: '22 Regional & Kova Sweets',
    itemCountLabelTe: '22 ప్రత్యేక స్వీట్లు',
  },
  {
    id: 'hot-items',
    mainCategory: 'hot-items',
    titleEn: 'Hot Items & Savouries',
    titleTe: 'హాట్ ఐటమ్స్ (కారం వంటలు)',
    descriptionEn:
      '48 crunchy homemade savouries: Karapusa, Boondi & Mixtures, Spiced Peas & Dals, Jantikalu, Murukulu, Chegodilu, Chekkalu, and Pakodi.',
    descriptionTe:
      'కారపూస, బూందీ మిక్చర్, బటానీ & పప్పులు, జంతికలు, మురుకులు, చేగోడీలు, చెక్కలు సహా 48 కారం వంటలు.',
    image: menu032JantikaluImg,
    itemCountLabelEn: '48 Crunchy Savouries',
    itemCountLabelTe: '48 కారం వంటలు',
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
    titleEn: 'Dry Fruit & Millet Specials',
    titleTe: 'డ్రై ఫ్రూట్ & ప్రత్యేక వంటలు',
    descriptionEn:
      '14 wholesome specials: Dry Fruit Laddu, Achu, Boondi Laddu & Barfi, Ragi & Sajja Laddu, Peanut & Sesame Achu, Sakinalu, and Millet Murukulu.',
    descriptionTe:
      'డ్రై ఫ్రూట్ లడ్డూ, అచ్చు, బర్ఫీ, రాగి లడ్డూ, పల్లి అచ్చు, నువ్వుల అచ్చు, సకినాలు సహా 14 ప్రత్యేక వంటలు.',
    image: menu103DryFruitLadduImg,
    itemCountLabelEn: '14 Special Varieties',
    itemCountLabelTe: '14 ప్రత్యేక వంటలు',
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
