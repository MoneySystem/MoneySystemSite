import { ArrowIcon } from "@/components/ArrowIcon";
import { Logo } from "@/components/Logo";
import { MobileMenu } from "@/components/MobileMenu";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import {
  HOME_WHATSAPP_MESSAGE,
  LOGIN_URL,
  NAVIGATION,
} from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo priority />

        <nav className="site-header__nav" aria-label="Navegação principal">
          {NAVIGATION.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a className="header-login" href={LOGIN_URL}>
            Acessar sistema
          </a>
          <WhatsAppCta
            message={HOME_WHATSAPP_MESSAGE}
            className="button button--primary button--header"
            cta="header"
          >
            Falar com especialista
          </WhatsAppCta>
        </div>

        <WhatsAppCta
          message={HOME_WHATSAPP_MESSAGE}
          className="button button--primary site-header__mobile-cta"
          cta="header-mobile"
        >
          Falar agora
        </WhatsAppCta>

        <MobileMenu>
          <div className="mobile-menu__panel">
            <nav aria-label="Navegação móvel">
              {NAVIGATION.map((item) => (
                <a href={item.href} key={item.href}>
                  <span>{item.label}</span>
                  <ArrowIcon />
                </a>
              ))}
            </nav>
            <a className="mobile-menu__login" href={LOGIN_URL}>
              Acessar sistema
            </a>
            <WhatsAppCta
              message={HOME_WHATSAPP_MESSAGE}
              className="button button--primary button--full"
              cta="menu-mobile"
            >
              Falar com especialista
            </WhatsAppCta>
          </div>
        </MobileMenu>
      </div>
    </header>
  );
}
