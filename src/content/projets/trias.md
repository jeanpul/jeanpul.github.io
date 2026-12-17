---
titre: "TRIAS"
resume: "Plateforme d'un projet collaboratif de R&D sur la caractérisation rapide des sites pollués."
periode: "2023 — 2025"
role: "Conception et direction technique du volet plateforme, développement"
techniques: ["Angular", "Node.js / TypeScript", "PostgreSQL", "RabbitMQ", "Docker", "Python", "FastAPI"]
lien: "https://www.axelera.org/fr%20/articles/view/r-d-booster-succes-pour-le-projet-trias"
pour: "Envisol, laboratoire EDYTEM et Codeffekt"
client: false
captures:
  - image: "../../assets/captures/trias.png"
    alt: "TRIAS : les spectres mesurés sur un sondage, avec les bandes des familles de polluants"
faits: [trias, trias-laureat, trias-plateforme, trias-sdk-python]
ordre: 30
---

## Ce que fait le projet

TRIAS est un projet de R&D sur la caractérisation rapide des sites pollués : des capteurs, un objet connecté et de l'IA mesurent en temps réel les HAP, les hydrocarbures et les métaux.

Le projet réunit Envisol, qui le pilote, le laboratoire EDYTEM et Codeffekt. Il est lauréat R&D Booster et labellisé par le pôle Axelera.

## Ce que j'y ai fait

Codeffekt a conçu et développé la plateforme du projet : gestion des diagnostics, visualisation des polluants et cartographie interactive. J'en ai assuré la conception et la direction technique, et j'y ai développé.

Les capteurs, l'IA d'interprétation des signaux et la géostatistique sont le travail des autres partenaires du projet.

## Le SDK Python, en open source

La plateforme s'accompagne d'un SDK Python, `py-ce-forms-api`. Les data scientists d'Envisol y branchent leurs algorithmes d'IA : il donne accès aux données par API et lance des traitements asynchrones dont on suit l'état.

La bibliothèque est open source, sous licence Apache 2.0. Elle est publiée sur [PyPI](https://pypi.org/project/py-ce-forms-api/) et son code est sur [GitHub](https://github.com/codeffekt/py-ce-forms-api).
