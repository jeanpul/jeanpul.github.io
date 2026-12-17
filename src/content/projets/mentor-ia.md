---
titre: "Le Mentor IA"
resume: "Le mentor IA capte l'expertise des équipes dans une base de connaissance sourcée, interrogeable depuis Teams, Slack ou une application."
periode: "2026"
role: "Architecte et développeur principal"
techniques: ["Claude (Anthropic)", "MCP", "TypeScript", "Node.js", "Python", "PostgreSQL", "RabbitMQ", "MinIO", "Docker", "Concourse"]
lien: "https://codeffekt.com/"
pour: "Codeffekt, première réalisation de son Lab"
client: false
captures:
  - image: "../../assets/captures/mentor-ia-application.jpg"
    alt: "L'application Mentor IA : un opérateur interroge le mentor sur une presse à injecter, et chaque réponse cite la procédure ou la fiche qualité d'où elle vient (données de démonstration)"
faits: [espacebot, espacebot-mentor-ia, mentor-ia-modelisation-savoir, espacebot-base-connaissance, mentor-ia-wiki, mentor-ia-graphe, mentor-ia-contradictions, espacebot-orchestrateur, espacebot-en-service, mcp-connecteurs, mcp-modele-deploiement, mcp-catalogue-skills, harnais-design-to-code]
ordre: 5
---

## Ce que fait le projet

Le mentor IA est la première réalisation du Lab de Codeffekt. Il capte l'expertise des équipes d'une entreprise dans une base de connaissance, et la rend interrogeable depuis Teams, Slack ou une application. Chaque réponse cite sa source.

<figure class="illustration">
<div class="cadre">

![Le mentor dans une conversation Teams : il détaille la procédure d'achat demandée et cite les documents de la base d'où viennent les étapes](../../assets/captures/mentor-ia-teams.jpg)

</div>
<figcaption>Le mentor dans Teams. Données de démonstration ; capture du site de Codeffekt.</figcaption>
</figure>

Chaque poste de l'entreprise reçoit son assistant, avec ses outils, sa base de connaissance et des droits limités à son périmètre. On mesure ce que coûte l'assistant et ce qu'il rapporte.

Chez Codeffekt, des assistants sont en service pour la saisie des factures fournisseurs dans l'ERP, pour la prospection commerciale et ses relances, et pour la préparation des rendez-vous clients. En 2026, Codeffekt propose le mentor IA aux entreprises industrielles dans un programme pilote.

## Ce que j'y ai fait

J'en suis l'architecte et le développeur principal. J'ai conçu la modélisation du savoir qui en est le cœur : comment un fait est extrait, relié, sourcé, et reste fidèle au métier quand les documents changent.

Chaque assistant tourne dans un conteneur Docker isolé. L'orchestrateur qui les déploie réunit une API, un bus d'événements, un tableau de bord et un outil d'administration en ligne de commande.

## La base de connaissance

Chaque poste a sa base de connaissance. Elle est faite de faits extraits des documents, chacun daté et rattaché à sa source : une réponse dit toujours d'où elle vient. La base est exposée par MCP, par API et par SDK.

<figure class="illustration"><div class="cadre cadre--petit"><svg viewBox="0 0 132 56" width="100%" role="img" aria-labelledby="sch-citation-t sch-citation-d"><title id="sch-citation-t">Une réponse et sa citation</title><desc id="sch-citation-d">Un document, une réponse, et le lien de citation qui les relie.</desc><g fill="none" stroke="var(--schema-trait-fort)" stroke-width="1.3"><rect x="1" y="8" width="30" height="40" rx="4"></rect><path d="M8 18h16M8 26h14M8 34h10"></path></g><path d="M35 28h12" stroke="var(--schema-ocre)" stroke-width="1.3"></path><g fill="none" stroke="var(--schema-ocre)" stroke-width="1.5"><rect x="51" y="10" width="80" height="36" rx="5"></rect></g><g fill="none" stroke="var(--schema-trait-fort)" stroke-width="1.3"><path d="M60 21h58M60 28h44"></path></g><g fill="none" stroke="var(--schema-ocre)" stroke-width="1.5"><path d="M60 37h30"></path><circle cx="97" cy="37" r="3"></circle></g></svg></div><figcaption>Une réponse et le lien de citation qui la relie à son document. Schéma repris de codeffekt.com.</figcaption></figure>

## Le wiki et le graphe

La base se lit de deux façons, sans rien saisir à la main. Le wiki en tire une page par sujet ou par notion, recalculée quand un document change. Le graphe relie les faits par des arêtes datées et sourcées : on peut revoir la base telle qu'elle était à une date.

<figure class="illustration"><div class="cadre"><svg viewBox="0 0 300 180" width="100%" role="img" aria-labelledby="sch-wiki-t sch-wiki-d"><title id="sch-wiki-t">Page de wiki sourcée</title><desc id="sch-wiki-d">Maquette d’une page : sommaire à gauche, titre et paragraphes à droite, une pastille de source et un fil de version en pied de page.</desc><rect x="10" y="12" width="280" height="156" rx="8" fill="var(--surface)" stroke="var(--schema-trait)"></rect><g stroke="var(--filet)" stroke-width="1"><path d="M92 12v156"></path></g><g fill="var(--schema-barre)"><rect x="24" y="30" width="52" height="7" rx="3.5"></rect><rect x="24" y="46" width="44" height="7" rx="3.5"></rect><rect x="24" y="62" width="50" height="7" rx="3.5"></rect><rect x="24" y="78" width="38" height="7" rx="3.5"></rect></g><rect x="24" y="94" width="46" height="7" rx="3.5" fill="var(--schema-ocre)"></rect><g fill="var(--schema-trait)"><rect x="108" y="28" width="120" height="12" rx="4"></rect></g><g fill="var(--schema-barre)"><rect x="108" y="52" width="166" height="6" rx="3"></rect><rect x="108" y="66" width="150" height="6" rx="3"></rect><rect x="108" y="80" width="160" height="6" rx="3"></rect><rect x="108" y="94" width="112" height="6" rx="3"></rect></g><rect x="108" y="112" width="118" height="22" rx="6" fill="var(--accent-fond)" stroke="var(--schema-ocre)"></rect><circle cx="121" cy="123" r="4.5" fill="var(--schema-ocre)"></circle><rect x="132" y="119" width="80" height="7" rx="3.5" fill="var(--schema-ocre)" opacity=".55"></rect><g stroke="var(--schema-trait)" stroke-width="1.2" fill="none"><path d="M108 150h166"></path></g><g fill="var(--schema-trait)"><circle cx="120" cy="150" r="3.4"></circle><circle cx="152" cy="150" r="3.4"></circle></g><circle cx="184" cy="150" r="4.4" fill="var(--schema-ocre)"></circle></svg><svg viewBox="0 0 300 180" width="100%" role="img" aria-labelledby="sch-graphe-t sch-graphe-d"><title id="sch-graphe-t">Graphe des dépendances</title><desc id="sch-graphe-d">Une dizaine de nœuds reliés par des arêtes courbes ; trois nœuds centraux sont accentués.</desc><g fill="none" stroke="var(--schema-trait)" stroke-width="1.1"><path d="M46 44C88 52 104 84 150 90"></path><path d="M150 90C196 96 214 62 258 52"></path><path d="M40 132C82 128 112 106 150 90"></path><path d="M150 90C190 108 220 124 262 136"></path><path d="M112 22C122 48 130 70 150 90"></path><path d="M150 90C170 112 178 132 190 158"></path><path d="M46 44C60 84 30 104 40 132"></path><path d="M258 52C276 88 252 108 262 136"></path><path d="M112 22C176 26 214 34 258 52"></path><path d="M96 96C118 92 132 92 150 90"></path><path d="M96 96C74 116 58 126 40 132"></path><path d="M212 106C232 118 246 128 262 136"></path><path d="M150 90C178 94 196 100 212 106"></path></g><g fill="var(--surface)" stroke="var(--schema-trait)" stroke-width="1.3"><circle cx="46" cy="44" r="7"></circle><circle cx="112" cy="22" r="6"></circle><circle cx="258" cy="52" r="7"></circle><circle cx="40" cy="132" r="6"></circle><circle cx="262" cy="136" r="7"></circle><circle cx="190" cy="158" r="6"></circle><circle cx="24" cy="86" r="4.5"></circle><circle cx="284" cy="96" r="4.5"></circle></g><g><circle cx="150" cy="90" r="16" fill="var(--accent-fond)"></circle><circle cx="150" cy="90" r="8.5" fill="var(--schema-ocre)"></circle><circle cx="96" cy="96" r="12" fill="var(--accent-fond)"></circle><circle cx="96" cy="96" r="6" fill="var(--schema-ocre)"></circle><circle cx="212" cy="106" r="12" fill="var(--accent-fond)"></circle><circle cx="212" cy="106" r="6" fill="var(--schema-ocre)"></circle></g></svg></div><figcaption>À gauche, une page du wiki et sa pastille de source ; à droite, le graphe. Schémas repris de codeffekt.com.</figcaption></figure>

## Les contradictions

Quand deux documents se contredisent, la base ne choisit pas. L'écart est montré et soumis à un expert, qui tranche. Ses arbitrages survivent à chaque recalcul de la base.

<figure class="illustration"><div class="cadre cadre--petit"><svg viewBox="0 0 132 56" width="100%" role="img" aria-labelledby="sch-arbitrage-t sch-arbitrage-d"><title id="sch-arbitrage-t">Deux sources divergentes soumises à un arbitrage</title><desc id="sch-arbitrage-d">Deux documents qui se contredisent convergent vers un point d’arbitrage validé par un expert.</desc><g fill="none" stroke="var(--schema-trait-fort)" stroke-width="1.3"><rect x="1" y="2" width="26" height="20" rx="3"></rect><rect x="1" y="34" width="26" height="20" rx="3"></rect><path d="M7 10h13M7 42h13"></path></g><g fill="none" stroke="var(--schema-ocre)" stroke-width="1.3"><path d="M31 12h14c8 0 8 16 16 16M31 44h14c8 0 8-16 16-16"></path></g><circle cx="64" cy="28" r="4.5" fill="var(--schema-ocre)"></circle><path d="M72 28h14" stroke="var(--schema-ocre)" stroke-width="1.3"></path><g fill="none" stroke="var(--schema-ocre)" stroke-width="1.6"><rect x="90" y="14" width="28" height="28" rx="14"></rect><path d="m98 28 5.5 5.5L112 23"></path></g></svg></div><figcaption>Deux sources qui divergent convergent vers un arbitrage, validé par un expert. Schéma repris de codeffekt.com.</figcaption></figure>

## Les serveurs MCP

Une dizaine de serveurs MCP relient les assistants aux outils de l'entreprise : ERP et CRM Dolibarr, comptabilité iPaidThat, Jira et Tempo, GitLab, hébergement OVH, stockage MinIO, conversion de documents avec Docling, transcription audio avec Whisper. Je les ai conçus, développés et déployés.

Un dépôt modèle et un déploiement automatisé, contrôlé avant et après la mise en service, rendent chaque nouveau connecteur rapide à produire.

## Les skills

Un catalogue de skills versionnés fixe les méthodes de travail des agents. Deux règles y valent partout : chaque écriture dans un outil de gestion est montrée, puis validée par une personne ; aucun agent ne lit la valeur d'un secret.

## Un harnais design to code

La même approche sert aussi à encadrer un agent de développement. Pour l'équipe d'un client qui développe une application Angular, un audit auprès de l'équipe a d'abord constitué une base de connaissance de ses règles de conception.

Le harnais encadre ensuite la génération des écrans par un agent IA, à partir des maquettes Figma du design system et avec la seule bibliothèque de composants du client. Un banc de mesure compare chaque version du harnais à la précédente.

Ce travail a été réalisé pour un client : cette page n'en nomme ni l'entreprise ni l'application, et n'en montre ni code ni écran.
