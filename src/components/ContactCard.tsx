import { contactLabels, type ContactBlock } from "@/data/contact";
import ContactForm from "./ContactForm";
import Icon from "./Icon";
import styles from "./contact.module.css";

type Props = { block: ContactBlock; sessions?: string[] };

export default function ContactCard({ block, sessions }: Props) {
  const { email, phone, socials, locations, form, layout } = block;
  const labels = { ...contactLabels, ...block.labels };

  return (
    <div className={`grid-12 ${styles.contact}`} data-layout={form ? layout : "wide"}>
      <div className={styles.details}>
        {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
        <h2 id={`${block.id}-title`}>{block.title}</h2>
        {block.subtitle && <p className="lead">{block.subtitle}</p>}
        <dl className={styles.channels}>
          <div>
            <dt>{labels.email}</dt>
            <dd><a href={`mailto:${email}`}>{email}</a></dd>
          </div>
          {phone && (
            <div>
              <dt>{labels.phone}</dt>
              <dd><a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a></dd>
            </div>
          )}
          {!!locations?.length && (
            <div>
              <dt>{labels.locations}</dt>
              {locations.map(({ label, url }) => (
                <dd key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    <Icon name="pin" size={18} />
                    {label}
                  </a>
                </dd>
              ))}
            </div>
          )}
          {!!socials?.length && (
            <div>
              <dt>{labels.socials}</dt>
              <dd className={styles.socials}>
                {socials.map(({ label, url }) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                    {label}
                    <Icon name="upRight" size={16} />
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </div>
      {form && <ContactForm id={block.id} email={email} settings={form} sessions={sessions} />}
    </div>
  );
}
