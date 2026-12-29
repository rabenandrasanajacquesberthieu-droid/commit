# Simulateur pédagogique de Réseau de Petri — DAB

## Objectif
Construire une application plein écran en quatre étapes, centrée sur la visualisation et l’animation du cycle exact `P1 → T1 → P2 → T2 → P3 → T3 → P4 → T4 → P5 → T5 → P1`, sans sidebar ni apparence de dashboard.

## Étapes de réalisation
1. Définir le thème scientifique sombre bleu nuit, cyan et violet, les animations et la typographie.
2. Créer les types, données et moteur de simulation indépendants de l’interface : franchissabilité, marquage, historique, chronométrage et statistiques.
3. Créer les écrans Bienvenue, Configuration, Studio et Résultats avec transitions animées.
4. Construire le réseau entièrement en SVG avec places, transitions, arcs orientés, jeton animé, zoom, déplacement et recentrage.
5. Ajouter les commandes pas à pas et automatiques, pause, arrêt, remise à zéro, nouvelle transaction et vitesse réglable.
6. Ajouter les panneaux flottants Informations et Historique, adaptés aux écrans larges et tablettes.
7. Vérifier le rendu et le comportement : séquence T1–T5, retour à M0, répétition, statistiques, zoom et déplacement.

## Détails techniques
- React, TypeScript, Tailwind CSS, composants shadcn/ui existants, Motion et Lucide.
- Définition du réseau pilotée par les données, sans place ou transition supplémentaire.
- Un seul jeton cohérent, consommé puis produit selon les règles du Réseau de Petri.
- Les transitions sont grisées, vertes ou cyan selon leur état bloqué, franchissable ou en cours.
- Le Studio réserve la majorité de l’écran au SVG et replace les panneaux sur les formats plus étroits.
