import type { ReactNode } from "react";
import type { Section } from "@/data/profile";
import Media from "./Media";

export default function AboutStats({ block, children }: {
  block: Extract<Section, { type: "about" }>;
  children: ReactNode;
}) {
  return (
    <div className="profile grid-12">
      <Media className="profile-photo" media={block.media} sizes="(min-width: 800px) 40vw, 100vw" />
      <div>
        {children}
        <p className="lead" data-reveal>{block.text}</p>
        {!!block.facts?.length && <dl>
          {block.facts.map(({ label, value, logo }) => (
            <div key={label} data-reveal>
              <dt>{label}</dt>
              <dd>{logo && <Media className="company-logo" media={logo} sizes="30px" />}{value}</dd>
            </div>
          ))}
        </dl>}
      </div>
    </div>
  );
}
