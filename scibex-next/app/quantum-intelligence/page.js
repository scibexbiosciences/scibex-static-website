import DivisionPage from "@/components/DivisionPage";
import { divisions } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/metadata";

const division = divisions.find((d) => d.slug === "quantum-intelligence");

export const metadata = createPageMetadata({
  title: division.name,
  description: division.positioning + " — " + division.summary,
  path: "/quantum-intelligence/",
});

export default function Page() {
  return <DivisionPage division={division} index={5} />;
}
