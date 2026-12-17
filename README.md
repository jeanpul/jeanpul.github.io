# jeanpul.github.io

Le portfolio de Fabien Pélisson : <https://jeanpul.github.io/>. Un site statique, construit par [Astro](https://astro.build/) et publié par GitHub Pages à chaque push sur `main`.

## Travailler en local

Il faut Node.js 22 ou plus récent.

```sh
npm install
npm run dev               # le site sur http://localhost:4321, brouillons compris
npm run build             # le site tel qu'il sera publié, dans dist/
npm run build:brouillons  # le même, brouillons compris
npm run preview           # sert dist/ pour le relire
```

## Ajouter un projet

Un projet est un fichier Markdown dans `src/content/projets/`. Le nom du fichier donne l'adresse de la page : `mon-projet.md` devient `/projets/mon-projet/`.

Le fichier commence par un en-tête :

```yaml
---
titre: "Nom du projet"
resume: "Une phrase qui dit ce que fait le projet."
periode: "2024 — 2026"
role: "Ce que j'y ai fait, en quelques mots"
techniques: ["Python", "FastAPI"]
lien: "https://exemple.org/"   # facultatif : dépôt ou page publique du projet
pour: "Avec qui, pour qui"     # facultatif : le cadre du projet
client: false                  # true pour un projet réalisé pour un client
captures:                      # facultatif : une capture, ou deux pour des écrans de mobile
  - image: "../../assets/captures/mon-projet.jpg"
    alt: "Ce que montre la capture"
chiffres:                      # facultatif : les résultats chiffrés, en tuiles
  - { valeur: "95 %", libelle: "de ce que mesure le chiffre" }
faits: [identifiant-du-fait]   # les faits du profil que la page énonce
ordre: 10                      # facultatif : les plus petits en premier (100 par défaut)
brouillon: true                # facultatif : la page reste hors du site publié
---
```

Le texte suit l'en-tête. Il dit ce que fait le projet et ce que j'y ai fait moi-même ; l'en-tête donne la période, le rôle et les techniques. Si le projet a un dépôt ou une page publique, `lien` y renvoie.

Une page marquée `brouillon: true` s'affiche avec `npm run dev` et `npm run build:brouillons`, jamais dans le site publié. On retire la ligne quand la page est relue.

## Projets réalisés pour des clients

Une page de projet client porte `client: true` et décrit le contexte, mon rôle, les techniques et le résultat. Elle ne contient :

- aucun extrait de code du client ;
- aucune donnée confidentielle du client ;
- aucune capture d'écran autre que celles déjà publiées avec l'accord du client. Celles du dépôt sont les captures du site de Codeffekt, avec leurs données de démonstration et leurs fonds floutés.

Une capture se range dans `src/assets/captures/`, sans métadonnées (`jpegtran -copy none` ou `exiftool -all=`). Le site en produit lui-même les tailles réduites.

Ce dépôt est public, en-têtes et commentaires compris : ni le texte d'une page, ni son nom de fichier, ni ses identifiants de faits ne nomment une application ou un projet interne que le client n'a pas rendu public.

Dans le doute sur un élément, il n'est pas publié.

## D'où viennent les faits

Chaque page cite, dans `faits`, les identifiants des faits qu'elle énonce. Ces faits sont tenus à jour ailleurs, dans un profil qui n'est pas public : un projet y entre d'abord, avec sa période et sa preuve, et sa page vient ensuite. Les dates, le rôle et les techniques d'une page sont ceux du profil.

## Le style du site

Le style tient en deux fichiers :

- `src/styles/jetons.css` : les jetons — couleurs (le bleu marine et l'orange des CV, en clair et en sombre), polices, tailles de texte, espaces, rayons et ombres ;
- `src/styles/site.css` : les composants, qui n'emploient que ces jetons — sur-titre, étiquettes, marque, cadre de capture, liste des projets, tuiles de chiffres, fiche du projet, liens vers les projets voisins.

Les polices (Newsreader pour les titres, Inter pour le texte, JetBrains Mono pour les étiquettes) sont servies par le site : aucune requête ne part vers un service tiers.

## Publication

Le fichier `.github/workflows/deploy.yml` construit le site et le publie à chaque push sur `main`. Dans les réglages du dépôt, la source de Pages doit être « GitHub Actions » (Settings → Pages → Source).
