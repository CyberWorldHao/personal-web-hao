import type { LinkItem, Section, HeroBlock, BaseSection, Events } from "@/data/profile";
import Icon from "./Icon";
import Media from "./Media";
import ContactCard from "./ContactCard";
import ShareSection from "./ShareSection";
import AboutStats from "./AboutStats";
import { Catalog, Gallery, Showcase } from "./Interactive";

type Props = {
  block: Exclude<Section, HeroBlock>;
  url: string;
  contactId?: string;
  sessions: string[];
  available: (link: LinkItem) => boolean;
};

function Heading({ block }: { block: BaseSection }) {
  return (
    <div className="heading" data-reveal>
      {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
      <h2>{block.title}</h2>
      {block.subtitle && <p className="lead">{block.subtitle}</p>}
    </div>
  );
}

function Schedule({ block, contactId }: { block: Events; contactId?: string }) {
  const { items, labels, locale, timeZone } = block;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "full", timeZone });
  const time = new Intl.DateTimeFormat(locale, { timeStyle: "short", timeZone });
  return (
    <div className="schedule">
      {items.map(item => (
        <article className="event panel" key={item.start + item.title} data-reveal>
          <div>
            {item.sample && <p className="sample">{labels.sample}</p>}
            <h3>{item.title}</h3>
          </div>
          <div className="event-details">
            <time dateTime={item.start}><Icon name="calendar" size={18} />{date.format(new Date(item.start))}</time>
            <p><Icon name="clock" size={18} />{time.format(new Date(item.start))}{item.end && " – " + time.format(new Date(item.end))} {labels.timeZone}</p>
            <p><Icon name="pin" size={18} />{item.venue}</p>
          </div>
          <div className="event-actions">
            <span>{item.seats > 0 ? `${item.seats} ${labels.available}` : labels.full}</span>
            {contactId && item.seats > 0 && <a className="button" href={"#" + contactId} data-session={item.title}>
              {labels.rsvp}<Icon name="arrow" size={18} /></a>}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Sections({ block, url, contactId, sessions, available }: Props) {
  const heading = <Heading block={block} />;
  switch (block.type) {
    case "contact":
      return <ContactCard block={block} sessions={sessions} />;
    case "share":
      return <ShareSection block={block} url={url} />;
    case "about":
      return <AboutStats block={block}>{heading}</AboutStats>;
    case "events":
      return <>{heading}<Schedule block={block} contactId={contactId} /></>;
    case "showcase":
      return <>{heading}<Showcase items={block.items.map(item => ({
        ...item, link: item.link && available(item.link) ? item.link : undefined,
      }))} /></>;
    case "catalog":
      return <>{heading}<Catalog block={block} /></>;
    case "gallery":
      return <>{heading}<Gallery block={block} /></>;
    case "highlights":
    case "services":
      return (
        <>{heading}
          <div className="cards">
            {block.items.map(item => (
              <article key={item.title} className="panel feature lift" data-reveal>
                <Icon name={item.icon} size={32} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {item.price && <strong>{item.price}</strong>}
                {item.link && available(item.link) && <a className="text-link" href={item.link.href}>{item.link.label}<Icon name="upRight" size={16} /></a>}
              </article>
            ))}
          </div>
        </>
      );
    case "team":
      return (
        <>{heading}
          {block.items.map(item => (
            <article className="grid-12 profile" key={item.name} data-reveal>
              <Media media={item.media} className="profile-photo" sizes="(min-width: 800px) 45vw, 100vw" />
              <div>
                <p className="eyebrow">{item.role}</p>
                <h3>{item.name}</h3>
                {item.bio && <p className="lead">{item.bio}</p>}
              </div>
            </article>
          ))}
        </>
      );
    case "testimonials":
      return (
        <>{heading}
          {block.items.map(item => (
            <figure key={item.text} className="quote" data-reveal>
              <blockquote>“{item.text}”</blockquote>
              <figcaption>{item.by}
                {item.source && available(item.source) && <a className="text-link" href={item.source.href}>{item.source.label}</a>}
              </figcaption>
            </figure>
          ))}
        </>
      );
    case "faq":
      return (
        <div className="grid-12 faq">
          {heading}
          <div className="questions">
            {block.items.map(item => (
              <details key={item.question} data-reveal>
                <summary>{item.question}<Icon name="plus" /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      );
  }
}
