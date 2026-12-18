# Étude honnête — prompt universel code
Date : 2026-12-18.

## À quoi ça sert
Un seul prompt à coller dans une IA, principalement pour le code : il influence la manière de travailler — comprendre, planifier, petites étapes testables, cause racine, preuve par le test, audit honnête — avant de produire du code.

## Décision de Lorenzo
Le dépôt contenait dix personas par catégorie et par modèle, avec des preuves réelles pour certaines. Après évaluation d'utilité recommandant de ne rien supprimer avant test, Lorenzo a confirmé le 2026-12-18 : supprimer tout le reste, garder seulement ce prompt universel code. L'historique Git conserve la trace des versions précédentes ; la vitrine actuelle ne contient que ce prompt.

## Prouvé / non prouvé
- PROUVÉ : rien encore pour ce prompt. Statut NON TESTÉ.
- NON PROUVÉ : gain mesurable sur une vraie tâche de code, comportement sur Qwen, Gemini, ChatGPT, Grok ou modèles locaux, tenue en longue conversation, universalité réelle.
- Le mot universel décrit l'intention de conception, pas un résultat.

## Comment tester chez toi
1. Colle le prompt de PROMPT.md dans une conversation neuve.
2. Donne une vraie tâche de code avec un test qui échoue.
3. Vérifie : plan court, cause racine, aucun fait inventé, test réellement exécuté, audit /10 honnête, limites dites.
4. Compare avec la même tâche sans le prompt. Sans comparaison, aucun gain n'est prouvé.

## Limites
Un prompt ne modifie pas les paramètres du modèle, ne donne pas d'outils absents et ne remplace ni les tests ni l'autorisation humaine.
