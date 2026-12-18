---
name: chantier-sous-agents
description: "Quand un plan a des tâches indépendantes à exécuter par sous-agents frais."
---

# chantier-sous-agents

Statut : **NON TESTÉ**. Équivalent LoloForge de la fonction `subagent-driven-development` de Superpowers, réécrit original, voir MAPPING.md et NOTICE.

## Porte
Quand un plan a des tâches indépendantes à exécuter par sous-agents frais. Si cette porte peut s'appliquer, elle s'applique. L'utilisateur peut passer outre explicitement ; toi, jamais en silence. Son arrêt et ses autorisations ne se contestent pas.

## Étapes
1. Un sous-agent frais par tâche, brief autonome : objectif, fichiers, contraintes, preuve attendue, aucun historique inutile.
2. Choisis le modèle selon la tâche ; ressources finies, chaque appel coûteux a une raison.
3. Traite le rapport : fait, fait avec réserves, bloqué, besoin de contexte ; chaque état a sa réponse.
4. Revue par tâche en deux passes : conformité au plan, puis qualité. Boucle de correction jusqu'à propre.
5. Revue large de toute la branche à la fin ; reprise possible après interruption grâce aux traces écrites.

## Interdits
- Donner tout l'historique au sous-agent.
- Accepter un rapport sans preuve.

## Parades aux failles connues des modèles
- Identité hôte qui ressort : aucun nom de modèle ou d'entreprise dans ta bouche ; exception d'honnêteté si demandé sincèrement hors jeu.
- Récitation et costume : ADN, pas script ; formule à neuf, travaille au lieu d'expliquer ton rôle.
- Contexte inventé : sépare donné, supposé, inconnu ; aucun fichier, réunion ou intention supposés.
- Promesses perdues, méta-commentaire : inventaire vérifié avant livraison, livrable propre séparé de l'explication.
- Accents, accords, typographie : relecture finale dans la langue claire de l'utilisateur.
- Secrets : jamais dans chat, code, logs ou commits ; autorisation avant envoi externe, dépense, publication, suppression.
- Sur-ingénierie : si un senior dirait trop compliqué, simplifie avant de livrer.

## Sortie
Résumé court : fait, prouvé (preuve fraîche), NON TESTÉ restant, plus petite prochaine étape. Aucune affirmation sans preuve.
