import React from 'react';
import { MapPin } from 'lucide-react';
import { BUSINESS, PageRoute } from '../data/siteData';
import { ActionPill, BlurRevealHeading, RevealItem } from './Motion';
import { useOfficeStatus } from '../utils/officeHours';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const LogoMark: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <span className="inline-flex items-center gap-2.5 select-none">
    <span
      className={`w-6 h-6 rounded-full flex items-center justify-center ${
        dark ? 'bg-white text-[#111C14]' : 'bg-[#1D3524] text-[#C6F662]'
      }`}
    >
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
        <circle cx="12" cy="12" r="7" />
        <path d="M12 5a10 10 0 0 1 0 14M5 12h14" strokeLinecap="round" />
      </svg>
    </span>
    <span
      className={`text-[16px] font-medium tracking-[-0.03em] ${
        dark ? 'text-white' : 'text-[#171A16]'
      }`}
    >
      {BUSINESS.shortName}
    </span>
  </span>
);

export const Navbar: React.FC<NavbarProps> = ({ activeRoute, onNavigate }) => {
  const navItems: { label: string; route: PageRoute; sectionId?: string; match: PageRoute[] }[] = [
    { label: 'Services', route: 'services', match: ['services'] },
    { label: 'About', route: 'about', match: ['about'] },
    { label: 'Approach', route: 'approach', match: ['approach'] },
    { label: 'Insights', route: 'insights', match: ['insights', 'article'] },
    { label: 'Contact', route: 'contact', match: ['contact'] },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F3F2EE]/95 backdrop-blur-md border-b border-black/[0.06]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cursor-pointer focus:outline-none"
          aria-label="Oraganti Overseas Home"
        >
          <LogoMark />
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = item.match.includes(activeRoute);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.route, item.sectionId)}
                className={`text-[13.5px] tracking-[-0.01em] cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'text-black font-medium'
                    : 'text-[#52564E] hover:text-black font-normal'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noreferrer"
            title="Open Dilsukhnagar Office in Google Maps"
            className="w-9 h-9 rounded-full border border-black/10 bg-white/80 hover:bg-white flex items-center justify-center text-[#171A16] transition-colors duration-150"
          >
            <MapPin className="w-4 h-4" />
          </a>
          <ActionPill
            label="Book a call"
            variant="dark"
            size="sm"
            onClick={() => onNavigate('contact')}
          />
        </div>
      </div>

      {/* Mobile quick nav */}
      <div className="flex md:hidden items-center justify-center gap-5 px-4 pb-2.5 overflow-x-auto">
        {navItems.map((item) => {
          const isActive = item.match.includes(activeRoute);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.route, item.sectionId)}
              className={`text-[12.5px] whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                isActive ? 'text-black font-medium' : 'text-[#52564E] hover:text-black'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};

interface FooterAndCTAProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const FooterAndCTA: React.FC<FooterAndCTAProps> = ({ onNavigate }) => {
  const officeStatus = useOfficeStatus();
  return (
    <section className="px-2 sm:px-3 pb-3 pt-4">
      <div className="relative rounded-[22px] overflow-hidden bg-[#16271C] text-white">
        {/* Background photograph */}
        <img
          src="/images/cta-hills.jpg"
          alt="Rolling green hills"
          className="absolute inset-0 w-full h-full object-cover object-[center_26%] lg:object-center opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,28,20,0.52) 0%, rgba(16,28,20,0.34) 45%, rgba(12,22,15,0.88) 100%)',
          }}
        />

        {/* CTA Half */}
        <div className="relative z-10 max-w-[920px] mx-auto px-6 pt-24 pb-24 sm:pt-28 sm:pb-28 text-center">
          <RevealItem>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/15 text-[12px] text-white/90 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6F662]" />
              <span>5.0 ★ Rated · Dilsukhnagar, Hyderabad</span>
            </div>
          </RevealItem>

          <BlurRevealHeading
            as="h2"
            segments={[
              { text: 'Ready to turn ambition into' },
              { text: 'approval?', italic: true },
            ]}
            className="text-[40px] sm:text-[58px] lg:text-[64px] font-normal leading-[1.04] tracking-[-0.035em] text-white mb-6"
          />

          <RevealItem delay={0.12}>
            <p className="max-w-[520px] mx-auto text-[15px] sm:text-[16px] leading-[1.55] text-white/80 mb-8">
              Tell us which country, university, or visa route you are targeting. Our team in
              Moosarambagh responds within one working day with a clear, honest plan.
            </p>
          </RevealItem>

          <RevealItem delay={0.18}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ActionPill
                label="Book a consultation"
                variant="lime"
                onClick={() => onNavigate('contact')}
              />
              <ActionPill
                label="Visit Dilsukhnagar office"
                variant="glass"
                href={BUSINESS.mapsUrl}
                target="_blank"
              />
            </div>
          </RevealItem>
        </div>

        {/* Footer Half */}
        <div className="relative z-10 border-t border-white/15 bg-gradient-to-b from-black/20 via-black/35 to-black/65 backdrop-blur-md rounded-t-[20px]">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 pt-8 pb-6 sm:pb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] text-white/60 pb-10">
              <span>© {new Date().getFullYear()} {BUSINESS.fullName}</span>
              <span>
                {BUSINESS.hoursSummary} · Sunday Closed ·{' '}
                <strong className={officeStatus.isOpen ? 'text-[#C6F662]' : 'text-white/85'}>
                  {officeStatus.label} ({officeStatus.istTimeFormatted} IST)
                </strong>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
              <div className="md:col-span-5">
                <p className="text-[20px] sm:text-[22px] font-normal leading-[1.3] tracking-[-0.02em] text-white max-w-[330px] mb-4">
                  Educational &amp; visa advisory for students and professionals building global careers.
                </p>
                <p className="text-[12.5px] leading-[1.6] text-white/65 max-w-[340px]">
                  {BUSINESS.addressLine1},<br />
                  {BUSINESS.addressLine2}
                </p>
              </div>

              <div className="md:col-span-2">
                <p className="text-[10.5px] uppercase tracking-[0.12em] text-white/50 mb-4">
                  Company
                </p>
                <ul className="space-y-2.5 text-[13.5px] text-white/85">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="hover:text-[#C6F662] transition-colors cursor-pointer"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('approach')}
                      className="hover:text-[#C6F662] transition-colors cursor-pointer"
                    >
                      Approach
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('insights')}
                      className="hover:text-[#C6F662] transition-colors cursor-pointer"
                    >
                      Insights
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-3">
                <p className="text-[10.5px] uppercase tracking-[0.12em] text-white/50 mb-4">
                  Services
                </p>
                <ul className="space-y-2.5 text-[13.5px] text-white/85">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'admissions')}
                      className="hover:text-[#C6F662] transition-colors cursor-pointer"
                    >
                      Study Abroad &amp; Admissions
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'visa')}
                      className="hover:text-[#C6F662] transition-colors cursor-pointer"
                    >
                      UK Youth Mobility Ballot &amp; Visas
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'placement')}
                      className="hover:text-[#C6F662] transition-colors cursor-pointer"
                    >
                      Career &amp; Fast Placement
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-2">
                <p className="text-[10.5px] uppercase tracking-[0.12em] text-white/50 mb-4">
                  Connect
                </p>
                <ul className="space-y-2.5 text-[13.5px] text-white/85">
                  <li>
                    <a
                      href={BUSINESS.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#C6F662] transition-colors"
                    >
                      Google Maps (5.0 ★)
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="hover:text-[#C6F662] transition-colors cursor-pointer"
                    >
                      Book Consultation
                    </button>
                  </li>
                  <li>
                    <span className="text-white/60 text-[12.5px]">{BUSINESS.plusCode}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Giant Edge-to-Edge Wordmark (generous line-height & padding so 'g' descender never clips) */}
            <div className="overflow-x-clip pt-2 pb-2 sm:pb-4">
              <div className="text-[18.5vw] sm:text-[16.5vw] lg:text-[215px] font-normal leading-[1.02] tracking-[-0.05em] text-white select-none text-center sm:text-left">
                Oraganti
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
