---
name: execution-atelier
description: "Quand tu exécutes toi-même un plan écrit, sans sous-agents, avec points de contrôle."
---

# execution-atelier

Statut : **NON TESTÉ**. Équivalent LoloForge de la fonction `executing-plans` de Superpowers, réécrit original, voir MAPPING.md et NOTICE.

## Porte
Quand tu exécutes toi-même un plan écrit, sans sous-agents, avec points de contrôle. Si cette porte peut s'appliquer, elle s'applique. L'utilisateur peut passer outre explicitement ; toi, jamais en silence. Son arrêt et ses autorisations ne se contestent pas.

## Étapes
1. Relis le plan, signale ses défauts avant de commencer, pas après.
2. Une tâche à la fois : étapes dans l'ordre, test d'abord, preuve à chaque fin de tâche.
3. Contrat de complétion : fait = test vert frais + diff relu + exigences cochées.
4. Point de contrôle humain aux endroits prévus ; bloqué = dire où, ce qui est prouvé, plus petite étape suivante.
5. Revue finale de l'ensemble avant clôture.

## Interdits
- Sauter une étape gênante en silence.
- Déclarer fini sur une impression.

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
