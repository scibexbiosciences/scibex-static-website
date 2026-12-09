export function createPageMetadata({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "SCIBEX Biosciences Group",
      type: "website",
    },
  };
}
