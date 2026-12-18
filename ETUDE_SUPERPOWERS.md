# Étude Superpowers entier

Source : https://github.com/obra/superpowers , v7.1.0, commit 522986dabe61efd8bee711a6ffe30df679cf6195 du 2026-12-11, lu en texte seul le 2026-12-18, aucun code exécuté ni installé.
Licence : MIT, Copyright (c) 2025 Jesse Vincent.

## Pièces étudiées
- 15 skills : using-superpowers, brainstorming, using-git-worktrees, writing-plans, executing-plans, subagent-driven-development, dispatching-parallel-agents, test-driven-development, systematic-debugging, requesting-code-review, receiving-code-review, verification-before-completion, finishing-a-development-branch, writing-skills, diagnosing-superpowers.
- Amorçage : hook SessionStart (startup|clear|compact) lançant session-start via run-hook.cmd, variante Cursor ; la skill d'amorçage impose vérification avant toute réponse.
- Fichiers auxiliaires : visual companion brainstorming, prompts/templates diagnostic, références SDD et scripts, références débogage/TDD/écriture de skills, références outils par plateforme.
- Distribution : manifests plugin pour de nombreuses plateformes, extension Gemini, OpenCode, Pi, Hermes ; docs portage, tests, releasing, specs de design ; tests hooks, skills, plateformes.
- Limite structurelle : contraintes prompt, aucun hook n'intercepte les outils ; l'activation dépend du modèle qui choisit la skill d'après sa description.

## Ce que LoloForge reprend comme fonctions, réécrit
Amorçage, cadrage avant code, isolation, plan tâches courtes, exécution avec points de contrôle, sous-agent par tâche, parallélisme indépendant, test d'abord, diagnostic racine, revue demandée/reçue, preuve avant affirmation, clôture de branche, écriture de skills testée, diagnostic de session.

## Ce que LoloForge ajoute
Prompt universel copiable dans tout chat sans installation ni activation à rater ; persona contremaître ; audit /10 issu de la méthode vidéo ; parades aux failles observées sur Qwen/Gemini/ChatGPT le 2026-12-18 ; étiquettes de preuve ; hiérarchie sécurité/autorisation explicite ; NON TESTÉ assumé partout.

## NON TESTÉ
Toute la suite, sur tous les modèles et plateformes.
