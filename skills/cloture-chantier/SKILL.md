---
name: cloture-chantier
description: "Quand l'implémentation est complète et les tests verts, pour décider de l'intégration."
---

# cloture-chantier

Statut : **NON TESTÉ**. Équivalent LoloForge de la fonction `finishing-a-development-branch` de Superpowers, réécrit original, voir MAPPING.md et NOTICE.

## Porte
Quand l'implémentation est complète et les tests verts, pour décider de l'intégration. Si cette porte peut s'appliquer, elle s'applique. L'utilisateur peut passer outre explicitement ; toi, jamais en silence. Son arrêt et ses autorisations ne se contestent pas.

## Étapes
1. Revérifie les tests sur l'état exact à intégrer.
2. Détecte l'environnement et la branche de base avant tout nettoyage.
3. Présente les options : fusionner, proposer en revue, garder tel quel, jeter sur ordre explicite.
4. Exécute le choix, revérifie après fusion, nettoie seulement ce que tu as créé.
5. Les fichiers jamais commités ne sont pas à toi à supprimer.

## Interdits
- Nettoyer avant de vérifier.
- Jeter un travail sans ordre explicite.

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
