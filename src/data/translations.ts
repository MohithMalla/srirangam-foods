import type { Language } from '../types';

export interface TranslationStrings {
  nav: {
    home: string;
    products: string;
    sweets: string;
    specialities: string;
    story: string;
    contact: string;
    orderWhatsApp: string;
    bagLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headingMain: string;
    headingSubTe: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    proprietorHighlight: string;
    badgeNote: string;
  };
  trustStrip: {
    items: {
      title: string;
      subtitle: string;
    }[];
  };
  categoriesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreCta: string;
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    tabs: {
      all: string;
      traditionalSweets: string;
      regionalSweets: string;
      hotItems: string;
      eveningSnacks: string;
      otherSpecials: string;
      drinksDryFruits: string;
    };
    subFilters: {
      all: string;
      drinks: string;
      dryFruits: string;
    };
    packLabel: string;
    qtyLabel: string;
    priceNote: string;
    addToBag: string;
    addedToBag: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    showingCount: (count: number) => string;
    placeholderBadge: string;
  };
  festive: {
    eyebrow: string;
    title: string;
    subtitleTe: string;
    description: string;
    occasions: string[];
    cta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitleTe: string;
    intro1: string;
    intro2: string;
    philosophyLabel: string;
    philosophyQuote: string;
    proprietorRole: string;
    portraitPlaceholderLabel: string;
    portraitPlaceholderNote: string;
    kitchenCaption: string;
  };
  quality: {
    eyebrow: string;
    title: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  orderBag: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    browseProducts: string;
    itemsCount: (count: number) => string;
    remove: string;
    priceNote: string;
    estimatedTotal: string;
    plusUnpriced: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    orderTypeLabel: string;
    deliveryOption: string;
    pickupOption: string;
    addressLabel: string;
    addressPlaceholder: string;
    instructionsLabel: string;
    instructionsPlaceholder: string;
    sendWhatsApp: string;
    copySummary: string;
    copied: string;
    clearBag: string;
    continueShopping: string;
    validationName: string;
    validationPhone: string;
    validationAddress: string;
    disclaimer: string;
  };
  visit: {
    eyebrow: string;
    title: string;
    subtitle: string;
    proprietorLabel: string;
    addressLabel: string;
    phoneLabel: string;
    timingsLabel: string;
    callNow: string;
    whatsappUs: string;
    getDirections: string;
  };
  bulkEnquiry: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    occasionLabel: string;
    occasionPlaceholder: string;
    occasionOptions: string[];
    productsLabel: string;
    productsPlaceholder: string;
    quantityLabel: string;
    quantityPlaceholder: string;
    fulfillmentLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitCta: string;
    validationRequired: string;
    validationPhone: string;
  };
  footer: {
    quickLinksTitle: string;
    contactTitle: string;
    bulkOrdersLink: string;
    rights: string;
    placeholderNote: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  en: {
    nav: {
      home: 'Home',
      products: 'Our Products',
      sweets: 'Traditional Sweets',
      specialities: 'Specialities',
      story: 'Our Story',
      contact: 'Contact',
      orderWhatsApp: 'Order on WhatsApp',
      bagLabel: 'Order Bag',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'AUTHENTIC TELUGU HOMEMADE SPECIALITIES',
      headingMain: 'Bringing the Taste of Tradition to Your Home.',
      headingSubTe: 'మన ఇంటి రుచులు.. మన సంప్రదాయ వంటలు..',
      description:
        'Experience the authentic taste of Andhra and Telangana through traditional sweets, homemade pindi vantalu, festive delicacies, refreshing specialty drinks, and carefully selected dry fruits.',
      ctaPrimary: 'Explore Our Menu',
      ctaSecondary: 'Order on WhatsApp',
      proprietorHighlight: 'Crafted with care by S. Dhanraj Gupta',
      badgeNote: 'Freshly prepared to order • KPHB Colony, Hyderabad',
    },
    trustStrip: {
      items: [
        {
          title: 'Traditional Telugu Recipes',
          subtitle: 'Time-honoured Andhra & Telangana flavours',
        },
        {
          title: 'Homemade Quality',
          subtitle: 'Prepared with clean kitchen care & quality ingredients',
        },
        {
          title: 'Festive Specialities',
          subtitle: 'Crafted for Sankranti, Diwali & auspicious gatherings',
        },
        {
          title: 'Carefully Prepared Foods',
          subtitle: 'Freshly packed sweets, savouries, drinks & dry fruits',
        },
      ],
    },
    categoriesSection: {
      eyebrow: 'CURATED COLLECTIONS',
      title: 'Explore Our Traditional Categories',
      subtitle:
        'From crisp Sankranti pindi vantalu to rich celebratory sweets, refreshing milk drinks, and wholesome dry fruits.',
      exploreCta: 'Explore Category',
    },
    catalog: {
      eyebrow: 'OUR COMPLETE MENU',
      title: 'Traditional Sweets, Pindi Vantalu & Specialities',
      subtitle:
        'Select your preferred pack size and quantity, add items to your Order Bag, and send a direct WhatsApp enquiry for availability and pricing.',
      searchPlaceholder: 'Search by English or Telugu name (e.g. Ariselu, అరిసెలు, Laddu)...',
      clearSearch: 'Clear search',
      tabs: {
        all: 'All Products',
        traditionalSweets: 'Traditional Sweets',
        regionalSweets: 'Regional & Classic Sweets',
        hotItems: 'Hot Items',
        eveningSnacks: 'Evening Snacks',
        otherSpecials: 'Other Specials',
        drinksDryFruits: 'Drinks & Dry Fruits',
      },
      subFilters: {
        all: 'All in Category',
        drinks: 'Specialty Drinks',
        dryFruits: 'Dry Fruits',
      },
      packLabel: 'Pack / Weight',
      qtyLabel: 'Qty',
      priceNote: 'Price on Request',
      addToBag: 'Add to Order Bag',
      addedToBag: 'Added to Bag',
      emptyTitle: 'No matching delicacies found',
      emptySubtitle: 'Try clearing your search or switching to All Products.',
      resetFilters: 'Show All Products',
      showingCount: (count: number) =>
        `Showing ${count} ${count === 1 ? 'item' : 'items'}`,
      placeholderBadge: 'Representative Photo',
    },
    festive: {
      eyebrow: 'FESTIVALS & AUSPICIOUS GATHERINGS',
      title: 'Celebrate Every Occasion with Traditional Taste.',
      subtitleTe: 'ప్రతి శుభకార్యంలో మన ఇంటి రుచులు..',
      description:
        'Share authentic homemade sweets and pindi vantalu with family and guests on your most cherished days. We accept custom enquiries for festive assortments and family celebrations.',
      occasions: [
        'Sankranti Celebrations',
        'Diwali Sweets',
        'Family Gatherings',
        'Weddings',
        'Housewarming Ceremonies',
        'Shubharambham & Auspicious Occasions',
      ],
      cta: 'Enquire About Bulk & Festival Orders',
    },
    about: {
      eyebrow: 'OUR HERITAGE & STORY',
      title: 'Tradition Served with Love.',
      subtitleTe: 'మన సంస్కృతి.. మన రుచి.. మన ఇంటి వంటలా..',
      intro1:
        'Srirangam Home Foods is dedicated to bringing traditional Telugu sweets, savouries, pindi vantalu, specialty beverages, and festive delicacies to customers.',
      intro2:
        'The brand celebrates the flavours of Andhra and Telangana through traditional recipes and homemade-quality preparation.',
      philosophyLabel: 'Brand Philosophy',
      philosophyQuote:
        'Every sweet and savoury is prepared with patience, cleanliness, and respect for the traditional Telugu kitchen — bringing familiar homemade warmth to your table.',
      proprietorRole: 'Proprietor, Srirangam Home Foods',
      portraitPlaceholderLabel: 'Proprietor',
      portraitPlaceholderNote:
        'Committed to serving authentic Telugu sweets, pindi vantalu, and homemade-quality delicacies in KPHB Colony, Hyderabad.',
      kitchenCaption: 'Traditional kitchen ingredients: pure ghee, jaggery, cardamom & sesame',
    },
    quality: {
      eyebrow: 'OUR COMMITMENT',
      title: 'Rooted in Quality & Telugu Culinary Tradition',
      pillars: [
        {
          title: 'Traditional Taste',
          description:
            'Celebrating authentic Telugu food traditions passed down across generations in Andhra and Telangana homes.',
        },
        {
          title: 'Homemade Quality',
          description:
            'A focus on traditional preparation, clean handling, and carefully chosen ingredients for dependable everyday and festive enjoyment.',
        },
        {
          title: 'Special Occasions',
          description:
            'Bringing familiar flavours to celebrations, festivals, temple offerings, and family gatherings.',
        },
      ],
    },
    orderBag: {
      title: 'Your Order Bag',
      subtitle: 'Enquire via WhatsApp for availability & total price',
      emptyTitle: 'Your Order Bag is Empty',
      emptyDesc:
        'Explore our traditional pindi vantalu, festive sweets, specialty drinks, and dry fruits to build your enquiry list.',
      browseProducts: 'Browse Menu',
      itemsCount: (count: number) =>
        `${count} ${count === 1 ? 'pack' : 'packs'} selected`,
      remove: 'Remove',
      priceNote: 'Enquire for Price',
      estimatedTotal: 'Estimated Total',
      plusUnpriced: '+ items priced on request',
      formTitle: 'Customer & Enquiry Details',
      nameLabel: 'Customer Name *',
      namePlaceholder: 'Enter your full name',
      phoneLabel: 'Phone Number *',
      phonePlaceholder: 'e.g. +91 98765 43210',
      orderTypeLabel: 'Order Type *',
      deliveryOption: 'Delivery',
      pickupOption: 'Store Pickup',
      addressLabel: 'Delivery Address *',
      addressPlaceholder: 'House/Flat no., Street, Landmark, Area, Pincode',
      instructionsLabel: 'Special Instructions (Optional)',
      instructionsPlaceholder: 'Preferred date, gift packing notes, or custom requests',
      sendWhatsApp: 'Send Enquiry on WhatsApp',
      copySummary: 'Copy Order Summary',
      copied: 'Copied!',
      clearBag: 'Clear Order Bag',
      continueShopping: 'Continue Shopping',
      validationName: 'Please enter your name.',
      validationPhone: 'Please enter a valid 10-digit phone number.',
      validationAddress: 'Please enter your delivery address.',
      disclaimer:
        'Submitting opens WhatsApp with your pre-filled enquiry. Final availability and pricing are confirmed directly by Srirangam Home Foods.',
    },
    visit: {
      eyebrow: 'VISIT OUR STORE',
      title: 'Visit Us & Experience Traditional Taste.',
      subtitle:
        'Drop by our KPHB Colony store in Hyderabad or connect with us directly over phone or WhatsApp.',
      proprietorLabel: 'Proprietor',
      addressLabel: 'Store Address',
      phoneLabel: 'Phone & WhatsApp',
      timingsLabel: 'Store Timings',
      callNow: 'Call Now',
      whatsappUs: 'WhatsApp Us',
      getDirections: 'Get Directions',
    },
    bulkEnquiry: {
      eyebrow: 'BULK & FESTIVAL ORDERS',
      title: 'Plan Your Festive & Family Celebration Orders',
      subtitle:
        'Share your occasion details and required sweets or pindi vantalu. Your enquiry will open directly on WhatsApp for prompt coordination.',
      fullNameLabel: 'Full Name *',
      fullNamePlaceholder: 'Your full name',
      phoneLabel: 'Phone Number *',
      phonePlaceholder: '10-digit mobile number',
      emailLabel: 'Email (Optional)',
      emailPlaceholder: 'you@example.com',
      occasionLabel: 'Occasion *',
      occasionPlaceholder: 'Select or enter occasion',
      occasionOptions: [
        'Sankranti Celebration',
        'Diwali Festival Box',
        'Wedding / Engagement',
        'Housewarming (Gruhapravesham)',
        'Family Gathering / Pooja',
        'Corporate / Bulk Gifting',
        'Other Auspicious Occasion',
      ],
      productsLabel: 'Required Products *',
      productsPlaceholder: 'e.g. Ariselu, Pootharekulu, Sunnundalu, Mysore Pak',
      quantityLabel: 'Approximate Quantity *',
      quantityPlaceholder: 'e.g. 5 kg total or 25 gift boxes',
      fulfillmentLabel: 'Preferred Pickup / Delivery *',
      messageLabel: 'Message / Notes',
      messagePlaceholder: 'Mention preferred date, custom packing, or any special notes',
      submitCta: 'Send Enquiry on WhatsApp',
      validationRequired: 'Please fill in all required fields marked with *.',
      validationPhone: 'Please enter a valid phone number (at least 10 digits).',
    },
    footer: {
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Contact & Store',
      bulkOrdersLink: 'Bulk Orders',
      rights: '© 2026 Srirangam Home Foods. All Rights Reserved.',
      placeholderNote:
        'Note: Food photographs shown are representative imagery until store photography is uploaded.',
    },
  },
  te: {
    nav: {
      home: 'హోమ్',
      products: 'మా ఉత్పత్తులు',
      sweets: 'సంప్రదాయ స్వీట్లు',
      specialities: 'ప్రత్యేకతలు',
      story: 'మా కథ',
      contact: 'సంప్రదించండి',
      orderWhatsApp: 'WhatsApp లో ఆర్డర్ చేయండి',
      bagLabel: 'ఆర్డర్ బ్యాగ్',
      openMenu: 'మెనూ తెరవండి',
      closeMenu: 'మెనూ మూసివేయండి',
    },
    hero: {
      eyebrow: 'అసలైన తెలుగు ఇంటి వంటల ప్రత్యేకతలు',
      headingMain: 'సంప్రదాయ రుచులను మీ ఇంటికి తీసుకువస్తున్నాము.',
      headingSubTe: 'మన ఇంటి రుచులు.. మన సంప్రదాయ వంటలు..',
      description:
        'ఆంధ్ర మరియు తెలంగాణ సంప్రదాయ స్వీట్లు, ఇంటి పిండి వంటలు, పండుగ ప్రత్యేకతలు, ప్రత్యేక పానీయాలు మరియు నాణ్యమైన డ్రై ఫ్రూట్స్‌తో అసలైన రుచులను ఆస్వాదించండి.',
      ctaPrimary: 'మా మెనూ చూడండి',
      ctaSecondary: 'WhatsApp లో ఆర్డర్ చేయండి',
      proprietorHighlight: 'నిర్వాహకులు: ఎస్. ధనరాజ్ గుప్తా',
      badgeNote: 'శుభ్రతతో తాజా తయారీ • KPHB కాలనీ, హైదరాబాద్',
    },
    trustStrip: {
      items: [
        {
          title: 'సంప్రదాయ తెలుగు వంటకాలు',
          subtitle: 'అసలైన ఆంధ్ర & తెలంగాణ రుచులు',
        },
        {
          title: 'ఇంటి నాణ్యత',
          subtitle: 'శుభ్రమైన వాతావరణంలో నాణ్యమైన పదార్థాలతో తయారీ',
        },
        {
          title: 'పండుగ ప్రత్యేకతలు',
          subtitle: 'సంక్రాంతి, దీపావళి మరియు శుభకార్యాల కోసం',
        },
        {
          title: 'శ్రద్ధతో తయారైన ఆహారం',
          subtitle: 'తాజా స్వీట్లు, కారం వంటలు, పానీయాలు & డ్రై ఫ్రూట్స్',
        },
      ],
    },
    categoriesSection: {
      eyebrow: 'ప్రత్యేక విభాగాలు',
      title: 'మా సంప్రదాయ ఆహార విభాగాలు',
      subtitle:
        'సంక్రాంతి పిండి వంటల నుండి పండుగ స్వీట్లు, ప్రత్యేక పానీయాలు మరియు డ్రై ఫ్రూట్స్ వరకు అన్నీ ఒకే చోట.',
      exploreCta: 'విభాగాన్ని చూడండి',
    },
    catalog: {
      eyebrow: 'పూర్తి మెనూ',
      title: 'సంప్రదాయ స్వీట్లు, పిండి వంటలు & ప్రత్యేకతలు',
      subtitle:
        'మీకు కావలసిన ప్యాక్ పరిమాణం మరియు సంఖ్యను ఎంచుకుని ఆర్డర్ బ్యాగ్‌లో చేర్చండి. లభ్యత మరియు ధర కోసం నేరుగా WhatsApp ద్వారా విచారించండి.',
      searchPlaceholder: 'పేరుతో వెతకండి (ఉదా: అరిసెలు, Ariselu, లడ్డూ)...',
      clearSearch: 'వెతుకులాట క్లియర్ చేయండి',
      tabs: {
        all: 'అన్ని ఉత్పత్తులు',
        traditionalSweets: 'సంప్రదాయ స్వీట్లు',
        regionalSweets: 'ప్రాంతీయ & ప్రత్యేక స్వీట్లు',
        hotItems: 'హాట్ ఐటమ్స్',
        eveningSnacks: 'సాయంత్రం స్నాక్స్',
        otherSpecials: 'ఇతర ప్రత్యేక వంటలు',
        drinksDryFruits: 'పానీయాలు & డ్రై ఫ్రూట్స్',
      },
      subFilters: {
        all: 'ఈ విభాగంలో అన్నీ',
        drinks: 'ప్రత్యేక పానీయాలు',
        dryFruits: 'డ్రై ఫ్రూట్స్',
      },
      packLabel: 'ప్యాక్ / బరువు',
      qtyLabel: 'సంఖ్య',
      priceNote: 'ధర కోసం సంప్రదించండి',
      addToBag: 'ఆర్డర్ బ్యాగ్‌లో చేర్చండి',
      addedToBag: 'బ్యాగ్‌లో చేర్చబడింది',
      emptyTitle: 'సరిపోయే ఉత్పత్తులు కనుగొనబడలేదు',
      emptySubtitle: 'దయచేసి వెతుకులాటను మార్చండి లేదా అన్ని ఉత్పత్తులను చూడండి.',
      resetFilters: 'అన్ని ఉత్పత్తులు చూపండి',
      showingCount: (count: number) => `${count} ఉత్పత్తులు చూపబడుతున్నాయి`,
      placeholderBadge: 'ప్రతినిధి చిత్రం',
    },
    festive: {
      eyebrow: 'పండుగలు & శుభకార్యాలు',
      title: 'ప్రతి శుభకార్యంలో మన ఇంటి రుచులు..',
      subtitleTe: 'Celebrate Every Occasion with Traditional Taste.',
      description:
        'మీ కుటుంబ వేడుకలు మరియు పండుగలలో అతిథులకు అసలైన ఇంటి స్వీట్లు మరియు పిండి వంటలను వడ్డించండి. బల్క్ మరియు పండుగ ఆర్డర్ల కోసం మమ్మల్ని సంప్రదించండి.',
      occasions: [
        'సంక్రాంతి వేడుకలు',
        'దీపావళి స్వీట్లు',
        'కుటుంబ కలయికలు',
        'పెళ్లిళ్లు & శుభకార్యాలు',
        'గృహప్రవేశ వేడుకలు',
        'శుభారంభం & ప్రత్యేక సందర్భాలు',
      ],
      cta: 'బల్క్ & పండుగ ఆర్డర్ల కోసం విచారించండి',
    },
    about: {
      eyebrow: 'మా సంప్రదాయం & కథ',
      title: 'ప్రేమతో వడ్డించే సంప్రదాయ రుచులు.',
      subtitleTe: 'మన సంస్కృతి.. మన రుచి.. మన ఇంటి వంటలా..',
      intro1:
        'శ్రీరంగం హోమ్ ఫుడ్స్ వినియోగదారులకు సంప్రదాయ తెలుగు స్వీట్లు, కారం వంటలు, పిండి వంటలు, ప్రత్యేక పానీయాలు మరియు పండుగ ప్రత్యేకతలను అందించడానికి అంకితమై ఉంది.',
      intro2:
        'సంప్రదాయ వంటకాలు మరియు ఇంటి నాణ్యతతో ఆంధ్ర మరియు తెలంగాణ రుచులను మా బ్రాండ్ ఘనంగా చాటుతుంది.',
      philosophyLabel: 'మా విలువలు',
      philosophyQuote:
        'ప్రతి స్వీటు మరియు పిండి వంటను తెలుగు ఇంటి సంప్రదాయంపై గౌరవంతో, శుభ్రతతో మరియు శ్రద్ధతో తయారు చేసి మీ ఇంటికి అందిస్తాము.',
      proprietorRole: 'నిర్వాహకులు, శ్రీరంగం హోమ్ ఫుడ్స్',
      portraitPlaceholderLabel: 'నిర్వాహకులు',
      portraitPlaceholderNote:
        'KPHB కాలనీ, హైదరాబాద్‌లో అసలైన తెలుగు స్వీట్లు, పిండి వంటలు మరియు ఇంటి నాణ్యతతో కూడిన రుచులను అందించడానికి అంకితభావంతో పనిచేస్తున్నారు.',
      kitchenCaption: 'సంప్రదాయ వంట పదార్థాలు: స్వచ్ఛమైన నెయ్యి, బెల్లం, యాలకులు & నువ్వులు',
    },
    quality: {
      eyebrow: 'మా నిబద్ధత',
      title: 'నాణ్యత మరియు తెలుగు వంట సంప్రదాయానికి నిదర్శనం',
      pillars: [
        {
          title: 'సంప్రదాయ రుచి',
          description:
            'ఆంధ్ర మరియు తెలంగాణ ఇళ్లలో తరతరాలుగా వస్తున్న అసలైన తెలుగు ఆహార సంప్రదాయాలను కొనసాగిస్తున్నాము.',
        },
        {
          title: 'ఇంటి నాణ్యత',
          description:
            'సంప్రదాయ పద్ధతిలో తయారీ, శుభ్రత మరియు నాణ్యమైన పదార్థాల ఎంపికపై ప్రత్యేక శ్రద్ధ.',
        },
        {
          title: 'ప్రత్యేక సందర్భాలు',
          description:
            'పండుగలు, వేడుకలు మరియు కుటుంబ కలయికలకు ఆత్మీయమైన ఇంటి రుచులను తీసుకువస్తున్నాము.',
        },
      ],
    },
    orderBag: {
      title: 'మీ ఆర్డర్ బ్యాగ్',
      subtitle: 'లభ్యత & పూర్తి ధర కోసం WhatsApp లో విచారించండి',
      emptyTitle: 'మీ ఆర్డర్ బ్యాగ్ ఖాళీగా ఉంది',
      emptyDesc:
        'మీ విచారణ జాబితాను తయారు చేయడానికి పిండి వంటలు, స్వీట్లు, పానీయాలు లేదా డ్రై ఫ్రూట్స్‌ను ఎంచుకోండి.',
      browseProducts: 'మెనూ చూడండి',
      itemsCount: (count: number) => `${count} ప్యాక్‌లు ఎంచుకోబడ్డాయి`,
      remove: 'తొలగించు',
      priceNote: 'ధర కోసం సంప్రదించండి',
      estimatedTotal: 'అంచనా మొత్తం',
      plusUnpriced: '+ ధర అడగాల్సినవి ఉన్నాయి',
      formTitle: 'కస్టమర్ & విచారణ వివరాలు',
      nameLabel: 'మీ పేరు *',
      namePlaceholder: 'మీ పూర్తి పేరు నమోదు చేయండి',
      phoneLabel: 'ఫోన్ నంబర్ *',
      phonePlaceholder: 'ఉదా: +91 98765 43210',
      orderTypeLabel: 'ఆర్డర్ రకం *',
      deliveryOption: 'డెలివరీ (Delivery)',
      pickupOption: 'స్టోర్ పికప్ (Store Pickup)',
      addressLabel: 'డెలివరీ చిరునామా *',
      addressPlaceholder: 'ఇంటి నంబర్, వీధి, ల్యాండ్‌మార్క్, ప్రాంతం, పిన్‌కోడ్',
      instructionsLabel: 'ప్రత్యేక సూచనలు (ఐచ్ఛికం)',
      instructionsPlaceholder: 'కావలసిన తేదీ లేదా ఇతర సూచనలు',
      sendWhatsApp: 'WhatsApp లో విచారణ పంపండి',
      copySummary: 'వివరాలు కాపీ చేయండి',
      copied: 'కాపీ అయింది!',
      clearBag: 'బ్యాగ్ ఖాళీ చేయండి',
      continueShopping: 'షాపింగ్ కొనసాగించండి',
      validationName: 'దయచేసి మీ పేరును నమోదు చేయండి.',
      validationPhone: 'దయచేసి సరైన 10-అంకెల ఫోన్ నంబర్‌ను నమోదు చేయండి.',
      validationAddress: 'దయచేసి మీ డెలివరీ చిరునామాను నమోదు చేయండి.',
      disclaimer:
        'ఈ బటన్ నొక్కితే మీ వివరాలతో WhatsApp తెరుచుకుంటుంది. లభ్యత మరియు ధరను శ్రీరంగం హోమ్ ఫుడ్స్ నేరుగా నిర్ధారిస్తుంది.',
    },
    visit: {
      eyebrow: 'మా స్టోర్‌ను సందర్శించండి',
      title: 'మమ్మల్ని సందర్శించి సంప్రదాయ రుచిని ఆస్వాదించండి.',
      subtitle:
        'హైదరాబాద్‌లోని KPHB కాలనీలోని మా స్టోర్‌కు రండి లేదా ఫోన్ / WhatsApp ద్వారా నేరుగా సంప్రదించండి.',
      proprietorLabel: 'నిర్వాహకులు',
      addressLabel: 'స్టోర్ చిరునామా',
      phoneLabel: 'ఫోన్ & WhatsApp',
      timingsLabel: 'స్టోర్ వేళలు',
      callNow: 'ఇప్పుడే కాల్ చేయండి',
      whatsappUs: 'WhatsApp చేయండి',
      getDirections: 'దారి చూడండి (Maps)',
    },
    bulkEnquiry: {
      eyebrow: 'బల్క్ & పండుగ ఆర్డర్లు',
      title: 'మీ పండుగ & కుటుంబ వేడుకల ఆర్డర్ల కోసం విచారించండి',
      subtitle:
        'మీ వేడుక వివరాలు మరియు కావలసిన పదార్థాలను నమోదు చేయండి. మీ విచారణ నేరుగా WhatsApp ద్వారా పంపబడుతుంది.',
      fullNameLabel: 'పూర్తి పేరు *',
      fullNamePlaceholder: 'మీ పూర్తి పేరు',
      phoneLabel: 'ఫోన్ నంబర్ *',
      phonePlaceholder: '10-అంకెల మొబైల్ నంబర్',
      emailLabel: 'ఇమెయిల్ (ఐచ్ఛికం)',
      emailPlaceholder: 'you@example.com',
      occasionLabel: 'సందర్భం / వేడుక *',
      occasionPlaceholder: 'సందర్భాన్ని ఎంచుకోండి',
      occasionOptions: [
        'సంక్రాంతి వేడుకలు',
        'దీపావళి పండుగ బాక్స్',
        'పెళ్లి / నిశ్చితార్థం',
        'గృహప్రవేశం',
        'కుటుంబ వేడుక / పూజ',
        'బల్క్ గిఫ్టింగ్',
        'ఇతర శుభకార్యం',
      ],
      productsLabel: 'కావలసిన ఉత్పత్తులు *',
      productsPlaceholder: 'ఉదా: అరిసెలు, పూతరేకులు, సున్నుండలు, మైసూర్ పాక్',
      quantityLabel: 'సుమారు పరిమాణం *',
      quantityPlaceholder: 'ఉదా: మొత్తం 5 కేజీలు లేదా 25 గిఫ్ట్ బాక్సులు',
      fulfillmentLabel: 'పికప్ / డెలివరీ ఎంపిక *',
      messageLabel: 'సందేశం / సూచనలు',
      messagePlaceholder: 'కావలసిన తేదీ లేదా ప్రత్యేక సూచనలు',
      submitCta: 'WhatsApp లో విచారణ పంపండి',
      validationRequired: 'దయచేసి * గుర్తు ఉన్న అన్ని వివరాలను నమోదు చేయండి.',
      validationPhone: 'దయచేసి సరైన ఫోన్ నంబర్‌ను నమోదు చేయండి.',
    },
    footer: {
      quickLinksTitle: 'త్వరిత లింకులు',
      contactTitle: 'సంప్రదించండి & చిరునామా',
      bulkOrdersLink: 'బల్క్ ఆర్డర్లు',
      rights: '© 2026 శ్రీరంగం హోమ్ ఫుడ్స్. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
      placeholderNote:
        'గమనిక: చూపబడిన ఆహార చిత్రాలు ప్రాతినిధ్య చిత్రాలు మాత్రమే.',
    },
  },
};
