import Link from "next/link";
import { home } from "@/data/people";
import { ui } from "@/data/ui";

export const metadata = { title: ui.notFound.title };

export default function NotFound() {
  return (
    <main className="missing wrap">
      <p className="eyebrow">{home.brand.wordmark} / 404</p>
      <h1>{ui.notFound.title}</h1>
      <Link className="button" href="/">{ui.notFound.back}</Link>
    </main>
  );
}
