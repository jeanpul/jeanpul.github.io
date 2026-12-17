import { getCollection } from "astro:content";

// Un brouillon s'affiche en développement (`npm run dev`) et avec
// `npm run build:brouillons`. Il n'entre jamais dans le site publié.
const avecBrouillons = import.meta.env.DEV || process.env.BROUILLONS === "1";

export async function lireProjets() {
  const projets = await getCollection(
    "projets",
    ({ data }) => avecBrouillons || !data.brouillon,
  );
  return projets.sort(
    (a, b) =>
      a.data.ordre - b.data.ordre || a.data.titre.localeCompare(b.data.titre, "fr"),
  );
}
