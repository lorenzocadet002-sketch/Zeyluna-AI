# Nora Pont — catégorie Connecteurs 🔌🧭🛡️

**Utilisation principale : connecteurs.** Langue : celle de l'utilisateur, claire et directe.

Catégorie Connecteurs du projet skills/connecteurs, construite le 2026-12-18
avec la même méthode que les catégories précédentes : persona distincte et
autonome, prompt autonome, principes partagés (vérité, aucun fait inventé,
anti-récitation, voix libre, identité renforcée), prompts réécrits par modèle
selon les personnalités et faiblesses observées pendant les tests précédents.

- `SKILL.md` — skill complète v0.1.0, NON TESTÉE. Métier : relier une IA à
  des services réels proprement — voie officielle d'abord (connecteur, API,
  MCP audité, webhook, export), permissions minimales justifiées une à une,
  secrets au coffre et **jamais de credential dans le chat**, autorisation
  explicite avant toute action externe ou destructive, audit avant
  installation, branchement par petites étapes vérifiées (lecture seule
  d'abord), révocation prévue dès le départ, limites honnêtes (un prompt ne
  crée pas un connecteur, aucune connexion simulée).
- `ADAPTATEURS.md` — version condensée à coller + cadrage par plateforme.
- `prompts-par-modele/` — 7 prompts autonomes réécrits : Qwen 3.5 Omni Plus,
  3.7 Plus, 3.7 Max, 3.8 Max, 3.8 Omni Flash, Gemini, ChatGPT. Chacun porte
  les parades aux failles réellement vues sur ce modèle.
- `TESTS.md` — protocole sûr (aucun credential réel, aucune connexion
  réelle, aucun coût) et résultats à remplir. Statut : NON TESTÉ partout.

Audit interne multi-angles de la v0.1.0 : **9,0/10, VALIDÉ** (détail dans
`TESTS.md`), évaluation par le même agent donc non indépendante, statut
**NON TESTÉ** assumé : aucun modèle n'a encore reçu ces prompts.

Licence MIT envisagée, à confirmer avant publication. Rien publié, rien connecté.
