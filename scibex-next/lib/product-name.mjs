export function normalizeProductName(name) {
  return name.replace(/(?:™|TM)\s*$/i, "").trim();
}
