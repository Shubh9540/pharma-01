import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { BioPharmaTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Partners } from '@/components/sections/Partners';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as BioPharmaTemplateData;
  const sections = data.categories.BioPharma.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.BioPharmaHero2} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.BioPharmaAboutUs2} />,
    Services: <Services data={sections.Services.variants.BioPharmaServices2} />,
    WhyChooseUs: (
      <WhyChooseUs data={sections.WhyChooseUs.variants.BioPharmaWhyChooseUs2} />
    ),
    Partners: <Partners data={sections.Partners.variants.BioPharmaPartners2} />,
    Faq: <Faq data={sections.Faq.variants.BioPharmaFaq2} />,
    Contact: <Contact data={sections.Contact.variants.BioPharmaContact2} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item) => (
        <div key={item.key}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
