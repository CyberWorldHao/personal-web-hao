import { home } from "@/data/people";
import Site, { siteMetadata } from "@/components/Site";

export const metadata = siteMetadata(home);

export default function HomePage() {
  return <Site site={home} />;
}
