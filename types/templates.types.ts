export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  displayFontFamily: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface BioPharmaHeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaText: string;
  ctaHref: string;
  mobileMenuAriaLabel: string;
  closeMenuAriaLabel: string;
}

export interface BioPharmaHeroData {
  title: string;
  titleHighlight: string;
  image: string;
  imageAlt: string;
}

export interface BioPharmaAboutUsData {
  title: string;
  description: string;
  secondaryDescription: string;
  tertiaryDescription: string;
  image: string;
  imageAlt: string;
  badgeValue: string;
  badgeLabel: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  category: string;
  summary: string;
  formulation: string;
  image: string;
  imageAlt: string;
}

export interface BioPharmaServicesData {
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface WhyChooseFeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'flask' | 'award' | 'truck' | 'heart';
}

export interface WhyChooseStatItem {
  id: string;
  value: string;
  label: string;
}

export interface BioPharmaWhyChooseUsData {
  title: string;
  subtitle: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  stats: WhyChooseStatItem[];
  features: WhyChooseFeatureItem[];
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: string;
  region: string;
}

export interface BioPharmaPartnersData {
  title: string;
  subtitle: string;
  items: PartnerItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BioPharmaFaqData {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  supportLabel: string;
  supportCaption: string;
  supportCtaText: string;
  supportCtaHref: string;
  items: FaqItem[];
}

export interface BioPharmaContactData {
  title: string;
  subtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  organizationLabel: string;
  organizationPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  successTitle: string;
  successMessage: string;
  resetButtonText: string;
}

export interface FooterLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface BioPharmaFooterData {
  logo: string;
  logoAlt: string;
  quickLinksTitle: string;
  quickLinks: FooterLinkItem[];
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  copyrightText: string;
}

export interface PageComponentEntry {
  key: string;
  component: string;
}

export interface BioPharmaTemplateData {
  common: {
    theme: ThemeConfig;
    Footer: BioPharmaFooterData;
  };
  categories: {
    BioPharma: {
      sections: {
        Header: {
          variants: {
            BioPharmaHeader2: BioPharmaHeaderData;
          };
        };
        Hero: {
          variants: {
            BioPharmaHero2: BioPharmaHeroData;
          };
        };
        AboutUs: {
          variants: {
            BioPharmaAboutUs2: BioPharmaAboutUsData;
          };
        };
        Services: {
          variants: {
            BioPharmaServices2: BioPharmaServicesData;
          };
        };
        WhyChooseUs: {
          variants: {
            BioPharmaWhyChooseUs2: BioPharmaWhyChooseUsData;
          };
        };
        Partners: {
          variants: {
            BioPharmaPartners2: BioPharmaPartnersData;
          };
        };
        Faq: {
          variants: {
            BioPharmaFaq2: BioPharmaFaqData;
          };
        };
        Contact: {
          variants: {
            BioPharmaContact2: BioPharmaContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: PageComponentEntry[];
    };
  };
}
