import React from 'react';
import { ExternalLink } from 'lucide-react';
import { HDELogo } from './HDELogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-bg border-t border-line py-14 px-4 sm:px-6 lg:px-8 text-muted">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-line">
          <div className="space-y-3">
            <a href="#" className="inline-block" aria-label="HDE Software Solutions Home">
              <HDELogo size={32} />
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Simple, reliable custom software—built from idea to launch and supported long-term.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="font-display font-semibold text-ink">Explore</h3>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-ink transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-ink transition-colors">Apps we&apos;ve built</a></li>
              <li><a href="#lifecycle" className="hover:text-ink transition-colors">How we work</a></li>
              <li><a href="#team" className="hover:text-ink transition-colors">Team</a></li>
              <li><a href="#order" className="hover:text-ink transition-colors">Start a project</a></li>
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="font-display font-semibold text-ink">Live apps</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://aihomedecorator.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors inline-flex items-center gap-2"
                >
                  <img
                    src="/images/ai-home-decorator-logo.jpg"
                    alt=""
                    width={18}
                    height={18}
                    loading="lazy"
                    className="w-[18px] h-[18px] rounded object-contain bg-white"
                  />
                  <span>AI Home Decorator (Web)</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=com.aihomedecorator.twa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors inline-flex items-center gap-2 pl-[26px]"
                >
                  <span>AI Home Decorator (Play Store)</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.homedesignenglish.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors inline-flex items-center gap-2"
                >
                  <img
                    src="/images/hde-directory-logo.png"
                    alt=""
                    width={18}
                    height={18}
                    loading="lazy"
                    className="w-[18px] h-[18px] rounded object-contain bg-white"
                  />
                  <span>Home Design English (Global)</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://us.homedesignenglish.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors inline-flex items-center gap-2 pl-[26px]"
                >
                  <span>HDE USA</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://dubai.homedesignenglish.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors inline-flex items-center gap-2 pl-[26px]"
                >
                  <span>HDE Dubai / UAE</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.convertpdftojpg.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors inline-flex items-center gap-2"
                >
                  <img
                    src="/images/desipdf-icon.svg"
                    alt=""
                    width={18}
                    height={18}
                    loading="lazy"
                    className="w-[18px] h-[18px] rounded object-contain"
                  />
                  <span>DesiPDF</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="font-display font-semibold text-ink">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:thyagaraja1983@gmail.com" className="hover:text-ink transition-colors">
                  thyagaraja1983@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919113989237" className="hover:text-ink transition-colors">
                  +91 9113989237
                </a>
              </li>
              <li>Bengaluru &middot; Remote worldwide</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-muted">
          <span>&copy; {new Date().getFullYear()} HDE Software Solutions</span>
          <a href="#" className="hover:text-ink transition-colors">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};
