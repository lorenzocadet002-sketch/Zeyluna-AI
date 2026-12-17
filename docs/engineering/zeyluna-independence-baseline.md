# Zeyluna AI — baseline d'indépendance

Date de l'inventaire : 2026-12-17  
Branche d'audit : `zeyluna/independence-work`  
Dépôt : `lorenzocadet002-sketch/Zeyluna-AI`

## Objectif

Faire évoluer le fork Rakazo en Zeyluna AI sans retirer de fonctionnalités ni dégrader les garanties de sécurité. Le travail poursuit trois objectifs conjoints :

1. supprimer les dépendances opérationnelles envers le dépôt, les images et les services propres à Rakazo ;
2. rendre les services cloud et payants facultatifs, avec un parcours local et auto-hébergé réellement utilisable ;
3. conserver une architecture ouverte, auditable, interopérable et remplaçable.

L'origine du code et les obligations de licence restent explicitement documentées. Le fichier `LICENSE` Apache-2.0 et le fichier `NOTICE` doivent être conservés et mis à jour avec les attributions requises. Toute modification distribuée doit respecter notamment les exigences de conservation des avis et de signalement des fichiers modifiés prévues par la section 4 de la licence.

## État de référence vérifié

- La branche `main` et la branche de travail pointaient toutes deux, au moment du contrôle, sur le commit `2d0c41cedccce34a5150b456a34065d408238cfb`.
- L'arbre Git récursif contenait 8 710 fichiers suivis.
- Le dépôt de travail est un monorepo pnpm/Turbo avec des applications API, web, desktop, mobile, CLI et des paquets partagés.
- Le socle d'auto-hébergement inclut PostgreSQL, API, worker, web et un superviseur Docker local.
- Le code de résolution du fournisseur de sandbox choisit `docker` par défaut. Le Compose des images publiées et son exemple d'environnement utilisent également Docker local.
- Le Compose de production de base garde une topologie E2B distante ; le fichier `docker-compose.prod.docker.yml` est l'overlay explicite qui active le superviseur local et remplace ce choix par Docker. L'absence de clé distante fait résoudre un fournisseur distant en `none`, pas en fournisseur payant fonctionnel.
- Le stockage de clés est `encrypted` par défaut et le gestionnaire de clés est `local` par défaut. Le stockage objet est optionnel et activé par configuration ; `REMOTE_DISK_PROVIDER` et `CLOUD_AGENT_PROVIDER` sont désactivés dans l'exemple d'environnement.
- L'analytics produit est désactivée si `ANALYTICS_PROVIDER` n'est pas défini ; les DSN Sentry ne sont pas renseignés par défaut.
- Le fournisseur web est keyless HTTP par défaut dans le code. L'exemple images sélectionnait explicitement Parallel avant cette passe ; il a été ramené à `keyless-http` afin que le parcours standard n'utilise pas un service hébergé supplémentaire. DuckDuckGo HTML et Readability restent des accès Internet, mais ne nécessitent ni clé API ni abonnement.

## Dépendances Rakazo observées

### Bootstrap, images et mises à jour

- `infra/compose/install-images.sh` fixe le dépôt amont `https://github.com/elie222/rakazo` et l'image `ghcr.io/elie222/rakazo/app`.
- `infra/compose/docker-compose.images.yml` et `docker-compose.standalone.yml` référencent les images amont app, computer et updater.
- Les fichiers Compose utilisent `name: rakazo`, les noms de services/volumes et des valeurs par défaut de base de données dérivées de Rakazo.
- `infra/updater/src/updater-logic.ts` consomme les constantes d'image officielles exportées par `@rakazo/core`, ainsi que des variables `RAKAZO_*` pour le répertoire de déploiement, les images, les fichiers Compose et le calendrier de mise à jour.
- `apps/api/src/updater/updater-client.ts` construit les demandes de mise à jour depuis `OFFICIAL_REPO_URL`, sur la branche `main`. Il faut tracer la définition de cette constante et le protocole complet du sidecar avant de modifier le flux.

### Noms et contrats internes

- Le paquet racine s'appelle encore `rakazo`.
- Les paquets internes sont publiés dans l'espace de noms `@rakazo/*` et leurs dépendances `workspace:*` relient les applications aux contrats, adaptateurs, base de données, journaux et composants partagés.
- Les variables `RAKAZO_*` sont lues par plusieurs couches : API, worker, Compose, superviseur, updater, desktop et mobile. Ce sont des contrats d'exécution, pas de simples chaînes d'affichage.
- `apps/mobile/app.config.ts` expose des variables de personnalisation de bundle, projet Expo et équipe Apple, tout en contenant une logique de détachement du projet Expo amont.
- `apps/www/src/brand.ts` et les chemins d'assets de marque portent encore des noms Rakazo.

### Services externes et options locales

- Le chemin d'installation par images publiées dépend du réseau, du dépôt GitHub et de GHCR ; le chemin depuis les sources constitue une voie distincte.
- Le fournisseur Docker local est le défaut observé pour les ordinateurs des agents.
- Les fournisseurs cloud de sandbox, le stockage S3/Azure, KMS, Infisical, les services de données payants et plusieurs services d'observabilité sont configurables. Leur présence dans le code ne démontre pas qu'ils sont requis au démarrage.
- `CLOUD_AGENT_PROVIDER` est configuré sur `none` dans l'exemple d'environnement. `REMOTE_DISK_PROVIDER` est configuré sur `none`.
- Les clés de fournisseurs IA distants sont prises en charge ; le chemin local doit rester viable avec des moteurs compatibles installés sur la machine de l'utilisateur.

## Licence et provenance

- `LICENSE` contient Apache License 2.0.
- `NOTICE` attribue explicitement du code dérivé d'OpenMausBot (Apache-2.0) et de hermes-official-plugins (MIT).
- Ne pas supprimer ces fichiers ni les mentions de copyright, de brevet, de marque ou d'attribution qui doivent être conservées.
- Maintenir les avis de modifications dans les fichiers modifiés distribués et préserver les licences des dépendances tierces.
- Une vérification de licences des dépendances directes et transitives, y compris des SDK propriétaires, reste à réaliser ; Apache-2.0 du projet ne transforme pas automatiquement toutes les dépendances en composants open source.

## Ordre de transformation proposé

1. **Cartographie exhaustive des contrats** : constantes d'origine, URL, images, identifiants, variables d'environnement, canaux de mise à jour, commandes CLI, noms de paquets, schémas de base de données, intégrations natives et documentation.
2. **Indépendance de publication** : construire et publier les images depuis le dépôt Zeyluna ; rendre les URL de dépôt, registry et canaux configurables et utiliser Zeyluna par défaut. Préserver la possibilité de pinner une version ou un digest.
3. **Renommage cohérent des contrats** : définir une stratégie de migration des variables `RAKAZO_*`, des packages `@rakazo/*`, des noms Compose, identifiants natifs et chemins. Prévoir une période de compatibilité explicite lorsque des installations existantes peuvent dépendre de ces valeurs.
4. **Indépendance du mécanisme de mise à jour** : faire pointer le client, le sidecar, les manifestes, les images et les signatures vers la distribution Zeyluna ; empêcher tout repli silencieux vers le dépôt ou le registre amont.
5. **Autonomie locale** : vérifier le parcours de démarrage depuis les sources et les images locales, sans compte cloud, service payant ou VPS obligatoire ; conserver Docker local et le stockage local comme parcours de référence.
6. **Ouverture et chaîne d'approvisionnement** : inventorier licences, dépendances transitives, SDK, protocoles, formats, télémétrie, appels réseau, dépendances de build et services de CI ; proposer des remplacements seulement lorsqu'un verrouillage ou une dépendance obligatoire est démontré.
7. **Validation fonctionnelle** : tests de contrats et de compatibilité, tests Compose, tests updater, tests de publication, tests natifs et tests de parcours utilisateur. Charger les classes de production et les dépendances exactes épinglées ; ne remplacer que les frontières runtime impossibles à instancier hors ligne.

## Règles de réalisation

- Aucun retrait de fonctionnalité pour obtenir artificiellement l'indépendance.
- Ne pas confondre dépendance install-time, build-time, runtime, optionnelle et obligatoire.
- Ne pas remplacer un service avant d'avoir identifié son contrat, ses consommateurs, ses effets de bord, sa sécurité et ses tests.
- Ne pas casser les installations existantes : migrations explicites, alias transitoires ou procédure de migration lorsque nécessaire.
- Ne pas modifier `main` directement ; travailler sur cette branche et soumettre les changements pour revue.
- Les résultats futurs seront étiquetés `OBSERVÉ`, `TESTÉ`, `DÉDUIT`, `HYPOTHÈSE`, `INCONNU`, `NON TESTÉ`, `RÉALISÉ` ou `PROPOSÉ`.

## Limites de cet état

Cet inventaire est un relevé initial ciblé à partir de l'arbre Git et des fichiers cités. Il ne constitue pas encore une recherche exhaustive de toutes les occurrences dans les 8 710 fichiers, une analyse complète du graphe des dépendances, une exécution de tests, ni une preuve que chaque option cloud est facultative à l'exécution.

Depuis ce relevé initial, une première tranche de code a été modifiée sur la branche de travail : identité du dépôt officiel d'updates, espace de noms GHCR, valeurs par défaut de l'installateur et fichiers Compose, User-Agent des fournisseurs web, et sélection du fournisseur web keyless dans l'exemple d'installation. Ces modifications sont proposées dans la PR brouillon #1 et ne sont pas encore validées par CI.


## Audit complémentaire — fournisseurs et services

Contrôles supplémentaires effectués sur les implémentations de production :

| Domaine | Comportement observé | Conséquence |
| --- | --- | --- |
| Ordinateurs des agents | `resolveSandboxProvider()` choisit Docker lorsque `SANDBOX_PROVIDER` est absent. Un fournisseur distant dont les clés requises manquent devient `none`. | Le code applicatif ne force pas E2B ou Daytona. |
| Installation par images | `docker-compose.images.yml` et `.env.images.example` sélectionnent Docker et lancent le superviseur local. | Parcours local disponible sans compte E2B, sous réserve d'un Docker Engine et du jeton superviseur local. |
| Production HTTPS | `docker-compose.prod.yml` est la topologie distante E2B ; `docker-compose.prod.docker.yml` est l'overlay qui active le superviseur et définit Docker. | Il faut documenter et sélectionner explicitement le profil local ; ne pas changer le profil distant sans migration des opérateurs. |
| Stockage de clés | `MASTER_KEY_PROVIDER` absent signifie `local`. `SECRET_STORE` absent signifie `encrypted`. | Pas de KMS ou coffre externe obligatoire pour le parcours standard. |
| Stockage des fichiers | `DATA_DIR` est la base locale ; le stockage objet est activé par configuration. | S3/Azure sont des extensions, pas des prérequis du stockage local. |
| Disques distants / agents cloud | `REMOTE_DISK_PROVIDER` et `CLOUD_AGENT_PROVIDER` sont désactivés dans l'exemple d'environnement. | Ces capacités restent optionnelles dans le profil standard. |
| Analytics | `createProductAnalytics()` ne crée aucun client lorsque `ANALYTICS_PROVIDER` est absent ou vaut `none`. | Pas de PostHog obligatoire. |
| Monitoring | Les DSN Sentry sont des variables de configuration ; les exemples d'installation ne les renseignent pas. | Pas de collecte Sentry activée par défaut dans le profil standard. |
| Recherche web | Le code choisit `keyless-http` par défaut. L'exemple d'installation sélectionnait explicitement Parallel ; il a été ramené à `keyless-http`. | Recherche via DuckDuckGo HTML + Readability sans clé API ni abonnement ; l'accès au Web reste naturellement externe. |

### Dépendances d'adaptateurs à auditer plus finement

`packages/adapters` déclare dans son manifeste des SDK pour Alibaba Cloud, AWS, Azure, Boat, Boxd, Daytona, E2B et Railway, entre autres. Ils servent des adaptateurs distincts. Leur présence dans le graphe d'installation ne signifie pas qu'un compte ou un service correspondant est requis au démarrage, mais elle signifie qu'ils restent des dépendances installées du paquet monolithique d'adaptateurs.

À vérifier avant toute suppression ou extraction :
- imports statiques ou dynamiques de chaque SDK ;
- inclusion effective dans les bundles API/worker/desktop ;
- licences exactes des paquets et de leurs dépendances transitives ;
- possibilité de séparer les adaptateurs optionnels en paquets/workspaces indépendants sans casser le registre ni le contrat `SandboxProvider` ;
- comportement lorsque le module optionnel n'est pas installé.

Ne pas supprimer ces adaptateurs : la cible est de rendre leur installation et leur utilisation optionnelles, pas de retirer leurs capacités.

## État de validation

- La PR brouillon #1 contient les changements initiaux de redirection et de configuration.
- À la dernière vérification, GitHub Actions n'avait enregistré aucun run ni check pour le commit de tête ; le résultat des tests reste donc `NON TESTÉ`, et non réussi.
- Les images GHCR Zeyluna ne sont pas encore confirmées comme publiées. Le parcours de téléchargement par images ne doit pas être considéré comme prêt à distribuer tant que le workflow de publication n'a pas construit et publié les images et qu'un pull réel n'a pas été vérifié.
