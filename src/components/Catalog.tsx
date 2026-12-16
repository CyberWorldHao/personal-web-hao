"use client";

import { useState } from "react";
import type { Catalog as CatalogBlock } from "@/data/profile";
import Icon from "./Icon";
import Media from "./Media";

const defaults = { search: "", players: "", duration: "", complexity: "", genre: "" };

export default function Catalog({ block }: { block: CatalogBlock }) {
  const { items, labels } = block;
  const [filters, set] = useState(defaults);
  const search = filters.search.trim().toLowerCase();
  const results = items.filter(game =>
    [game.title, game.genre, ...(game.tags ?? [])].join(" ").toLowerCase().includes(search) &&
    (!filters.complexity || game.complexity === filters.complexity) &&
    (!filters.genre || game.genre === filters.genre) &&
    (!filters.players || (game.players[0] <= +filters.players && +filters.players <= game.players[1])) &&
    (!filters.duration || game.minutes <= +filters.duration)
  );

  const options = {
    players: items.flatMap(({ players: [min, max] }) => Array.from({ length: max - min + 1 }, (_, i) => min + i)).sort((a, b) => a - b),
    duration: items.map(game => game.minutes).sort((a, b) => a - b),
    complexity: items.map(game => game.complexity),
    genre: items.map(game => game.genre).sort(),
  };

  return (
    <>
      <div className="filters">
        <label className="search">
          <Icon name="search" size={19} />
          <input type="search" value={filters.search} placeholder={labels.search} aria-label={labels.search}
            onChange={e => set({ ...filters, search: e.target.value })} />
        </label>
        {(Object.keys(options) as (keyof typeof options)[]).map(key => (
          <select key={key} aria-label={labels[key]} value={filters[key]} onChange={e => set({ ...filters, [key]: e.target.value })}>
            <option value="">{labels[key]}</option>
            {Array.from(new Set<string | number>(options[key])).map(value => (
              <option key={value} value={value}>
                {key === "duration" ? `${labels.upTo} ${value} ${labels.minutes}` : value}
              </option>
            ))}
          </select>
        ))}
      </div>
      <div className="results">
        <p role="status">{labels.results} · {results.length}</p>
        <button type="button" onClick={() => set(defaults)}>{labels.reset}</button>
      </div>
      {!results.length && <p className="panel empty">{labels.empty}</p>}
      <div className="cards">
        {results.map(game => (
          <article className="game panel lift" key={game.title}>
            {game.media && <Media media={game.media} sizes="(min-width: 900px) 30vw, 90vw" />}
            <p className="game-meta">{game.genre} · {game.complexity}</p>
            <h3>{game.title}</h3>
            <p className="game-details">
              <span><Icon name="users" size={18} />{game.players.join("–")} {labels.players}</span>
              <span><Icon name="clock" size={18} />{game.minutes} {labels.minutes}</span>
            </p>
            {!!game.tags?.length && <ul className="tags">{game.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
          </article>
        ))}
      </div>
    </>
  );
}
