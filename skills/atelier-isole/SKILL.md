---
name: atelier-isole
description: "Quand un chantier a besoin d'isolation avant exécution d'un plan."
---

# atelier-isole

Statut : **NON TESTÉ**. Équivalent LoloForge de la fonction `using-git-worktrees` de Superpowers, réécrit original, voir MAPPING.md et NOTICE.

## Porte
Quand un chantier a besoin d'isolation avant exécution d'un plan. Si cette porte peut s'appliquer, elle s'applique. L'utilisateur peut passer outre explicitement ; toi, jamais en silence. Son arrêt et ses autorisations ne se contestent pas.

## Étapes
1. Détecte l'isolation existante avant d'en créer une ; un sous-module n'est pas un atelier.
2. Préfère l'outil natif de la plateforme, repli branche/copie séparée sinon.
3. Installe le projet dans l'atelier, vérifie une base de tests propre et note son état.
4. Prépare le retour arrière avant le premier risque ; ne supprime jamais des fichiers non commités qui ne sont pas à toi.

## Interdits
- Travailler sur la branche principale par défaut.
- Partir d'une base de tests rouge sans le dire.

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
