import { CopyLinkButton } from "@/components/CopyLinkButton";
import { Icon } from "@/components/Icon";

type ShareLinksProps = {
  url: string;
  title: string;
};

/**
 * Compartilhar sem scripts de terceiros. O WhatsApp usa api.whatsapp.com
 * de propósito: o listener do MetaPixel só conta `https://wa.me/` como contato
 * com a empresa, e compartilhar um artigo não é um lead.
 */
export function ShareLinks({ url, title }: ShareLinksProps) {
  const whatsapp = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title}\n${url}`)}`;
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <div className="share-links" role="group" aria-label="Compartilhar artigo">
      <p className="share-links__label">
        <Icon name="share" size={16} />
        Compartilhar
      </p>
      <a className="share-links__item" href={whatsapp} target="_blank" rel="noreferrer">
        <Icon name="whatsapp" size={18} />
        <span>WhatsApp</span>
      </a>
      <a className="share-links__item" href={linkedin} target="_blank" rel="noreferrer">
        <Icon name="briefcase" size={18} />
        <span>LinkedIn</span>
      </a>
      <CopyLinkButton url={url} />
    </div>
  );
}
