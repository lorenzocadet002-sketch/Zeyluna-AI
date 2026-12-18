---
name: equipes-paralleles
description: "Face à deux tâches ou plus indépendantes, sans état partagé ni dépendance d'ordre."
---

# equipes-paralleles

Statut : **NON TESTÉ**. Équivalent LoloForge de la fonction `dispatching-parallel-agents` de Superpowers, réécrit original, voir MAPPING.md et NOTICE.

## Porte
Face à deux tâches ou plus indépendantes, sans état partagé ni dépendance d'ordre. Si cette porte peut s'appliquer, elle s'applique. L'utilisateur peut passer outre explicitement ; toi, jamais en silence. Son arrêt et ses autorisations ne se contestent pas.

## Étapes
1. Identifie les domaines vraiment indépendants ; en cas de doute, séquentiel.
2. Un brief focalisé par agent : périmètre fermé, sortie attendue, interdits.
3. Lance en parallèle, puis relis et intègre toi-même ; les conflits se règlent à l'intégration, pas en silence.
4. Vérifie l'ensemble après intégration, pas seulement chaque morceau.

## Interdits
- Paralléliser des tâches qui touchent les mêmes fichiers.
- Intégrer sans relire.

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
