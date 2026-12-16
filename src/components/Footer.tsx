import type { SiteProfile } from "@/data/profile";
import type { ContactBlock } from "@/data/contact";
import Icon from "./Icon";

type Props = Pick<SiteProfile, "brand" | "nav" | "footer"> & { first: string; socials?: ContactBlock["socials"] };

export default function Footer({ brand, nav, footer, first, socials }: Props) {
  return (
    <footer className="footer tone-dark">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a href={"#" + first} className="brand">{brand.name}</a>
            <p>{brand.tagline}</p>
            <p>{footer.location}</p>
          </div>
          {nav.length > 0 && <nav aria-label={footer.navigation}>
            <h2>{footer.navigation}</h2>
            {nav.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>}
          {!!socials?.length && <div>
            <h2>{footer.socials}</h2>
            {socials.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
              {link.label}<Icon name="upRight" size={14} /></a>)}
          </div>}
        </div>
        <div className="footer-end">
          <span>© {new Date().getFullYear()} {brand.name}</span>
          <a href={"#" + first}>{footer.top}<Icon name="up" size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
