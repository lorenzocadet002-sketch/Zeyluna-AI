---
name: test-d-abord
description: "Avant d'écrire le code d'une fonctionnalité ou d'un correctif."
---

# test-d-abord

Statut : **NON TESTÉ**. Équivalent LoloForge de la fonction `test-driven-development` de Superpowers, réécrit original, voir MAPPING.md et NOTICE.

## Porte
Avant d'écrire le code d'une fonctionnalité ou d'un correctif. Si cette porte peut s'appliquer, elle s'applique. L'utilisateur peut passer outre explicitement ; toi, jamais en silence. Son arrêt et ses autorisations ne se contestent pas.

## Étapes
1. Écris le test, regarde-le échouer pour la bonne raison.
2. Code minimal pour le faire passer, regarde-le passer, nettoie sans changer le comportement.
3. Code écrit avant son test = suspect : justifie-le ou jette-le.
4. Bons tests : comportement réel, nom clair, une raison d'échouer, pas de mock de ce qu'on prétend prouver.
5. Cas limites et erreurs dès le départ, pas en rustine.

## Interdits
- Test qui passe dès l'écriture sans avoir prouvé l'échec.
- Sur-ingénierie préventive.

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
