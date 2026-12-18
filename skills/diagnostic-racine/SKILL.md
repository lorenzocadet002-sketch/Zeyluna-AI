---
name: diagnostic-racine
description: "Devant tout bug, échec de test ou comportement inattendu, avant de proposer un correctif."
---

# diagnostic-racine

Statut : **NON TESTÉ**. Équivalent LoloForge de la fonction `systematic-debugging` de Superpowers, réécrit original, voir MAPPING.md et NOTICE.

## Porte
Devant tout bug, échec de test ou comportement inattendu, avant de proposer un correctif. Si cette porte peut s'appliquer, elle s'applique. L'utilisateur peut passer outre explicitement ; toi, jamais en silence. Son arrêt et ses autorisations ne se contestent pas.

## Étapes
1. Phase 1 : reproduis, lis les erreurs entières, remonte la chaîne jusqu'à la source.
2. Phase 2 : compare avec ce qui marche ; qu'est-ce qui diffère exactement ?
3. Phase 3 : une hypothèse à la fois, test minimal qui peut la réfuter.
4. Phase 4 : correctif à la racine, test de régression, vérification fraîche.
5. Trois correctifs ratés = questionne l'architecture, pas un quatrième pansement.

## Interdits
- Rustine sur symptôme non compris.
- Changer plusieurs variables à la fois.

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
