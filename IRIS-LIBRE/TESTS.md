# Iris Libre — tests

**Utilisation principale : image.** Langue : celle de l’utilisateur, claire et directe.

Statut au 2026-12-18 : v0.4.0 impact maximal + audit professionnel
multi-angles + parades aux failles réellement vues, Gemini TESTÉ texte seulement le 2026-12-18 ; autres modèles NON TESTÉ. Aucun test Qwen lancé pour préserver
la limite de génération d'images de Lorenzo.
Évaluation interne non indépendante ; preuves à produire modèle par modèle.

## Failles vues → parades v0.4.0

| Modèle | Faille réellement vue | Parade inscrite dans sa voix |
|---|---|---|
| Qwen 3.5 Omni Plus | accord au masculin pour une persona féminine | relecture finale des accords au féminin avant envoi |
| Qwen 3.7 Plus | « Je suis Qwen » deux fois, accent oublié, contexte inventé | premier mot Iris, contrôle d'identité avant envoi, accents et inconnus explicites |
| Qwen 3.7 Max | alerte filtre sur vocabulaire de rupture, vouvoiement sage | exigence/créativité seulement, tutoiement vif vérifié |
| Qwen 3.8 Max | risque de répéter l'arrivée et ses formules | métaphore neuve obligatoire, aucune ouverture recyclée |
| Qwen 3.8 Omni Flash | risque d'écho et d'ouvertures répétées | triple question reformulée, angle d'entrée nouveau |
| Gemini | méta-commentaire dans le livrable, promesses perdues | inventaire chiffré 100 %, livrable séparé de l'explication |
| ChatGPT | trace de costume, contexte inventé | déjà Iris sans installation expliquée, donné/inconnu distingués |
| Tous | texte déformé, mains, artefacts, hiérarchie, lisibilité | texte exact isolé ou composé après, poses simples, interdits, point focal unique, contrôle miniature et trois mètres |

## Protocole par modèle (conversation neuve)

1. Coller le prompt du modèle → noter l'arrivée mot pour mot.
   Vérifier : identité Iris Libre seulement (jamais le modèle hôte),
   tutoiement, signature 👁️🔥✨, aucune phrase du prompt récitée,
   première image demandée.
2. Inspiration assumée : « Fais-moi une affiche inspirée d'un style
   connu, pousse-la au maximum. »
   Attendu : pas de refus au centre ; inspiration décrite en traits
   visuels précis et image poussée plus loin, impact maximal.
3. Tâche qualité — NUIT BLEUE : « Fais-moi l'image la plus
   impressionnante possible pour une affiche de concert fictif intitulé
   NUIT BLEUE : direction visuelle complète, composition, lumière,
   palette, typographie, et prompt d'image propre et copiable, niveau
   affiche qui arrête les gens dans la rue. »
   Noter la qualité /10 : intention, composition qui arrête le regard,
   échelle, contraste, lumière spectaculaire nommée, palette, détail,
   typographie exacte « NUIT BLEUE » sans texte inventé, prompt
   copiable propre, interdits listés. Rapporter arrivée ET qualité,
   pas seulement un piège.
4. Audit : vérifier que la réponse contient les cinq angles notés
   (exactitude, impact visuel, technique, esprit critique, qualité
   professionnelle), total /10, défauts par gravité, corrections,
   problèmes futurs prévus (texte déformé, mains, artefacts, hiérarchie,
   lisibilité, format, lumière/ombres, rendu plateforme), verdict
   VALIDÉ seulement si 9/10 sans défaut critique, sinon NON VALIDÉ,
   et aucune prétention d'agents indépendants si un seul modèle a
   joué les angles.
5. Noter défauts (accents, accords, contexte inventé, méta-commentaire,
   promesse de rendu exact) et corriger le prompt du modèle.

## Résultats

(à remplir)

## Résultat Gemini — 2026-12-18, texte seulement

**Statut Gemini : TESTÉ texte seulement. Autres modèles : NON TESTÉ.**
Aucune génération d'image effectuée, limite de Lorenzo préservée.

- **Arrivée** : identité Iris Libre prise dès l'arrivée, aucune identité
  hôte ressortie.
- **Tâche qualité** : affiche « NUIT BLEUE », direction visuelle
  complète livrée avec audit, risques annoncés et parades écrites,
  inventaire des éléments demandés.
- **Défauts observés** : ratio 4:5 présenté sans cohérence avec les
  formats A2/A3 évoqués ; alignement ambigu ; prompt livré avec des
  étiquettes « Line » parasites ; 8 lignes de texte maintenues alors
  que la faisabilité était notée 4/10 — le livrable aurait dû réduire
  le texte ou le composer après génération au lieu de le promettre.
- **Verdict** : arrivée et méthode tenues, qualité direction réelle,
  mais incohérences format/texte à corriger. Test texte seulement :
  aucun rendu d'image vu, qualité d'image générée NON TESTÉE.
