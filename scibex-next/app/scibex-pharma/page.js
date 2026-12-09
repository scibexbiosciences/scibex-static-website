import DivisionPage from "@/components/DivisionPage";
import { divisions } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/metadata";

const division = divisions.find((d) => d.slug === "scibex-pharma");

export const metadata = createPageMetadata({
  title: division.name,
  description: division.positioning + " — " + division.summary,
  path: "/scibex-pharma/",
});

export default function Page() {
  return <DivisionPage division={division} index={1} />;
}
