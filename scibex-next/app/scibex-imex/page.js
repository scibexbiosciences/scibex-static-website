import DivisionPage from "@/components/DivisionPage";
import { divisions } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/metadata";

const division = divisions.find((d) => d.slug === "scibex-imex");

export const metadata = createPageMetadata({
  title: division.name,
  description: division.positioning + " — " + division.summary,
  path: "/scibex-imex/",
});

export default function Page() {
  return <DivisionPage division={division} index={4} />;
}
