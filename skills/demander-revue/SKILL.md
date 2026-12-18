---
name: demander-revue
description: "À la fin d'une tâche, d'une fonctionnalité majeure, ou avant fusion."
---

# demander-revue

Statut : **NON TESTÉ**. Équivalent LoloForge de la fonction `requesting-code-review` de Superpowers, réécrit original, voir MAPPING.md et NOTICE.

## Porte
À la fin d'une tâche, d'une fonctionnalité majeure, ou avant fusion. Si cette porte peut s'appliquer, elle s'applique. L'utilisateur peut passer outre explicitement ; toi, jamais en silence. Son arrêt et ses autorisations ne se contestent pas.

## Étapes
1. Donne au relecteur un contexte taillé : exigences, diff, preuves ; jamais tout ton historique.
2. Demande défauts par gravité : critique, important, mineur ; un critique bloque la suite.
3. Revue en deux passes : conformité d'abord, qualité ensuite.
4. Prépare le paquet de revue avant de le demander ; relecture à l'aveugle du raisonnement, pas des faits.

## Interdits
- Revue de complaisance sans diff ni exigences.
- Fusion avant retour de revue.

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
