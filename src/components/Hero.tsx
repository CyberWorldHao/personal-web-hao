import type { HeroBlock, LinkItem } from "@/data/profile";
import Icon from "./Icon";
import Media from "./Media";

export default function Hero({ block, available }: { block: HeroBlock; available: (item: LinkItem) => boolean }) {
  const { id, eyebrow, title, accent, subtitle, primary, secondary, location, media, cue } = block;
  const split = block.layout === "split";
  return (
    <section id={id} data-layout={block.layout} data-section="hero" className={`hero tone-${block.background ?? "base"}`}>
      <div className="hero-art">
        <Media className="hero-image" media={media} priority
          sizes={split ? "(min-width: 736px) 55vw, 100vw" : "(max-width: 540px) 540px, 100vw"} />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}<span>{accent}</span></h1>
          {subtitle && <p className="intro">{subtitle}</p>}
          <div className="actions">
            {primary && available(primary) && <a className="button" href={primary.href}>{primary.label}<Icon name="down" size={18} /></a>}
            {secondary && available(secondary) && <a className="button secondary" href={secondary.href}>{secondary.label}<Icon name="upRight" size={16} /></a>}
          </div>
        </div>
        <div className="hero-meta">
          {cue && available(cue) && <a className="cue" href={cue.href}><Icon name="down" size={16} />{cue.label}</a>}
          {location && <span className="location"><Icon name="pin" size={16} />{location}</span>}
        </div>
      </div>
    </section>
  );
}
