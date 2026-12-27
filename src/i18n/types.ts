export type LanguageCode = 'ru' | 'it' | 'en';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  name: string;
  flag: string;
}

export interface TranslationSchema {
  common: {
    getDemoBtn: string;
    consultationBtn: string;
    learnMoreBtn: string;
    seeSolutionsBtn: string;
    phoneLabel: string;
    phonePlaceholder: string;
    privacyConsent: string;
    sending: string;
    submitSuccess: string;
    submitError: string;
    submitBtn: string;
    badgeAiPlatform: string;
    badgeSecure: string;
    badgeProjects: string;
    badgeNoCard: string;
  };
  nav: {
    home: string;
    seller: string;
    traffic: string;
    content: string;
    tryOn: string;
    solutions: string;
    calculator: string;
    privacy: string;
    consultation: string;
    modalTitle: string;
    modalSubtitle: string;
  };
  footer: {
    tagline: string;
    securityBadge: string;
    onlineNote: string;
    allRightsReserved: string;
  };
  contactForm: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    phoneRequired: string;
    privacyAgreeText: string;
    privacyLinkText: string;
    privacyError: string;
    submitBtnText: string;
    submittingText: string;
    successMessage: string;
    errorMessage: string;
  };
  home: {
    hero: {
      badge: string;
      titleBefore: string;
      titleAccent: string;
      descriptionBold: string;
      descriptionText: string;
      btnConsultation: string;
      btnSolutions: string;
      bulletNoCard: string;
      bulletProjects: string;
      bulletGdpr: string;
      modalTitle: string;
      modalSubtitle: string;
    };
    niches: {
      badge: string;
      title: string;
      subtitle: string;
      items: {
        title: string;
        desc: string;
        tag: string;
      }[];
    };
    services: {
      badge: string;
      title: string;
      subtitle: string;
      items: {
        title: string;
        desc: string;
        badge: string;
        href: string;
      }[];
    };
    calculator: {
      badge: string;
      title: string;
      subtitle: string;
      inquiriesLabel: string;
      avgCheckLabel: string;
      lostPercentLabel: string;
      lostRevenueLabel: string;
      savedHoursLabel: string;
      ctaBtn: string;
    };
    trustTeam: {
      badge: string;
      title: string;
      subtitle: string;
      cards: {
        title: string;
        desc: string;
      }[];
    };
    faq: {
      badge: string;
      title: string;
      subtitle: string;
      items: {
        q: string;
        a: string;
      }[];
    };
    cta: {
      badge: string;
      title: string;
      subtitle: string;
    };
  };
  seller: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    btnTryDemo: string;
    metrics: {
      dialogs: string;
      dialogsLabel: string;
      assistants: string;
      assistantsLabel: string;
      growth: string;
      growthLabel: string;
    };
    tabs: {
      pains: string;
      comparison: string;
      niches: string;
      channels: string;
      calculator: string;
    };
    painsTitle: string;
    painsSubtitle: string;
    painsConclusion: string;
    painsConclusionAccent: string;
    comparisonTitle: string;
    comparisonSubtitle: string;
    matrixTitle: string;
    matrixSubtitle: string;
    featuresTitle: string;
    featuresSubtitle: string;
    dimensionsTitle: string;
    dimensionsSubtitle: string;
    simulatorTitle: string;
    simulatorSubtitle: string;
  };
  traffic: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    btnSelect: string;
    btnCalculate: string;
    benefits: {
      budget: { title: string; desc: string };
      maps: { title: string; desc: string };
      search: { title: string; desc: string };
      tv: { title: string; desc: string };
    };
    strategyTitle: string;
    strategySubtitle: string;
    channelsTitle: string;
    channelsSubtitle: string;
    calcTitle: string;
    calcSubtitle: string;
  };
  content: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    btnGetFree: string;
    stats: {
      photosCount: string;
      photosLabel: string;
      clientsCount: string;
      clientsLabel: string;
      speed: string;
      speedLabel: string;
      savings: string;
      savingsLabel: string;
    };
    galleryTitle: string;
    gallerySubtitle: string;
    videoTitle: string;
    videoSubtitle: string;
    comparisonTitle: string;
    comparisonSubtitle: string;
  };
  tryOn: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    btnTryFree: string;
    btnSlider: string;
    sliderTitle: string;
    sliderSubtitle: string;
    whyTitle: string;
    whySubtitle: string;
    configTitle: string;
    configSubtitle: string;
    calcTitle: string;
    calcSubtitle: string;
  };
  privacy: {
    backBtn: string;
    badge: string;
    revision: string;
    title: string;
    intro: string;
    operatorTitle: string;
    categoriesTitle: string;
    legalBasesTitle: string;
    aiProcessingTitle: string;
    securityTitle: string;
    retentionTitle: string;
    rightsTitle: string;
    cookiesTitle: string;
    updatesTitle: string;
    rightsContactText: string;
    backToHome: string;
  };
  notFound: {
    title: string;
    subtitle: string;
    backToHome: string;
  };
}
