# Petri ATM Sim

Créer une application web de simulation d'un Réseau de Petri (Distributeur Automatique de Billets — DAB)

Je souhaite créer une application web qui ressemble à un véritable logiciel de simulation pédagogique des Réseaux de Petri.

⚠️ IMPORTANT :

Je ne veux PAS un dashboard d'administration.

Je ne veux PAS de sidebar permanente.

Je ne veux PAS une application de gestion.

Je veux une application de simulation exactement dans l'esprit du modèle fourni.

L'application doit ressembler à un logiciel de simulation où presque tout l'écran est consacré au réseau de Petri et à son animation.

L'expérience utilisateur doit être proche d'un simulateur interactif utilisé en laboratoire ou à l'université.

IDENTITÉ VISUELLE — IMPORTANT

Cette application doit avoir une identité visuelle différente d'une application classique de gestion bancaire.

Utiliser une interface sombre et technologique inspirée des logiciels scientifiques de simulation.

Palette principale :

Fond principal : bleu nuit très sombre / navy profond

Fond secondaire : bleu pétrole sombre

Couleur principale : cyan / turquoise

Couleur secondaire : violet électrique

Couleur d'accent : bleu clair

Texte principal : blanc cassé

Texte secondaire : gris bleuté

Bordures : bleu gris légèrement lumineux

Ne pas utiliser une dominante verte pour toute l'interface.

La couleur verte doit être réservée principalement à l'indication d'une transition franchissable.

Les panneaux flottants doivent utiliser un effet sombre semi-transparent avec une légère transparence et un effet glassmorphism discret.

L'objectif est de créer une interface ressemblant à un logiciel scientifique de simulation moderne, et non à un dashboard bancaire.

Utiliser des effets lumineux subtils autour des éléments actifs :

cyan pour les éléments sélectionnés

violet pour certains éléments secondaires

bleu clair pour les animations

vert uniquement pour une transition franchissable

gris pour une transition bloquée

bleu/cyan intense pour une transition en cours

Éviter les couleurs trop saturées partout.

Le design doit rester professionnel, lisible et pédagogique.

Technologies

Utiliser uniquement :

React

TypeScript

Tailwind CSS

shadcn/ui

Framer Motion

SVG pour dessiner le réseau

Lucide React

Le code doit être parfaitement organisé.

Interface générale

L'application doit fonctionner par étapes.

Écran 1

Bienvenue

Afficher :

Titre

Simulation d'un Réseau de Petri

Sous-titre

Simulation d'un Distributeur Automatique de Billets (DAB)

Petit texte expliquant que l'application permet de simuler le fonctionnement d'un distributeur automatique de billets au moyen d'un Réseau de Petri : insertion de la carte bancaire, saisie et validation du code PIN, sélection du montant, délivrance des billets, restitution de la carte et retour à l'état d'attente.

Un seul gros bouton :

Commencer

Animation d'entrée.

Design de l'écran :

Utiliser un grand fond bleu nuit.

Ajouter éventuellement une représentation SVG abstraite et très discrète d'un Réseau de Petri en arrière-plan.

Utiliser des lignes cyan très fines et des points lumineux pour rappeler un environnement de simulation scientifique.

Le titre doit être blanc.

Certains mots importants peuvent utiliser un dégradé cyan → violet.

Le bouton "Commencer" doit être principalement cyan/turquoise avec un léger effet lumineux.

Ne pas utiliser le même style visuel que l'application précédente.

Écran 2

Configuration

Permettre de choisir :

Mode :

Simulation automatique

Simulation pas à pas

Vitesse

Très lente

Lente

Normale

Rapide

Très rapide

Bouton :

Lancer la simulation

Design :

La configuration doit être présentée comme un panneau flottant centré.

Utiliser un fond bleu nuit semi-transparent.

Les contrôles doivent utiliser des bordures cyan discrètes.

Les éléments sélectionnés doivent avoir un accent turquoise ou violet.

Le bouton "Lancer la simulation" doit utiliser un dégradé cyan → bleu/violet très subtil.

Aucune sidebar.

Écran 3

Studio de simulation

C'est le cœur de l'application.

Elle doit occuper presque tout l'écran.

Le réseau de Petri est placé au centre.

Autour du réseau, uniquement quelques panneaux flottants.

Aucune sidebar.

Aucun menu d'administration.

L'utilisateur doit avoir l'impression d'utiliser un véritable simulateur.

Le fond du Studio doit être différent des écrans précédents.

Utiliser un fond bleu nuit très sombre avec éventuellement une grille SVG très discrète.

La grille ne doit jamais gêner la lecture du réseau.

Réseau de Petri

Dessiner entièrement le réseau.

Chaque place est un cercle.

Chaque transition est un rectangle.

Chaque arc est une flèche.

Les jetons sont représentés par des petits cercles colorés.

Le réseau doit être entièrement dessiné en SVG.

Les jetons doivent être animés avec Framer Motion.

Le déplacement des jetons doit être fluide.

Le réseau doit pouvoir être déplacé.

Le réseau doit pouvoir être zoomé.

Le réseau doit rester parfaitement lisible.

Le réseau doit représenter exactement le modèle mathématique suivant :

P1 → T1 → P2 → T2 → P3 → T3 → P4 → T4 → P5 → T5 → P1

Le réseau est un cycle fermé.

STYLE VISUEL DU RÉSEAU

Utiliser une apparence différente du réseau de l'application précédente.

Places :

cercle avec remplissage bleu nuit légèrement plus clair que le fond

bordure cyan

léger halo cyan

numéro P1, P2, etc. clairement visible

nom de la place en texte blanc/gris clair

Transitions :

rectangle bleu nuit

bordure violet/bleu

coins légèrement arrondis

T1, T2, etc. visibles

Transition franchissable :

bordure verte lumineuse

léger halo vert

indicateur visuel discret

Transition bloquée :

gris foncé

bordure grise

aucune animation lumineuse

Transition en cours :

cyan/bleu intense

animation lumineuse

léger effet de pulsation

Arcs :

lignes cyan/gris bleuté

flèches clairement visibles

l'arc actif peut devenir cyan lumineux pendant l'animation

Jetons :

petits cercles cyan/turquoise

léger halo lumineux

animation fluide lors du déplacement

Places

Créer les places suivantes :

P1

Distributeur en attente (au repos)

P2

Carte insérée

P3

Code PIN saisi et validé

P4

Montant sélectionné

P5

Billets délivrés

Chaque place affiche son nom.

Chaque place affiche son nombre de jetons.

Transitions

Créer les transitions :

T1

Le client insère sa carte

T2

Le client saisit son code PIN

T3

Le client sélectionne le montant

T4

Le distributeur délivre les billets

T5

Le distributeur restitue la carte et revient à l'état d'attente

Une transition franchissable devient verte.

Une transition bloquée reste grise.

La transition en cours devient bleue/cyan.

Marquage initial

Le marquage initial doit être exactement :

M0 = (1, 0, 0, 0, 0)

Cela signifie :

P1 = 1 jeton

P2 = 0 jeton

P3 = 0 jeton

P4 = 0 jeton

P5 = 0 jeton

Le distributeur commence donc au repos et attend l'arrivée d'un client.

Modèle du Réseau de Petri

Le réseau doit respecter exactement l'enchaînement suivant :

P1 → T1 → P2

P2 → T2 → P3

P3 → T3 → P4

P4 → T4 → P5

P5 → T5 → P1

Les arcs doivent être représentés graphiquement par des flèches directionnelles.

Chaque transition consomme le jeton de sa place d'entrée et produit un jeton dans sa place de sortie.

Simulation

La simulation doit respecter strictement les règles des Réseaux de Petri.

Une transition n'est franchissable que lorsque toutes ses places d'entrée possèdent les jetons nécessaires.

Dans ce modèle, chaque transition possède une seule place d'entrée et une seule place de sortie.

Lors du franchissement :

les jetons disparaissent des places d'entrée

les jetons sont animés

les jetons apparaissent dans les places de sortie

le marquage est recalculé

les transitions disponibles sont recalculées

l'historique est mis à jour

les statistiques sont mises à jour

Le système doit toujours conserver un marquage cohérent.

Avec le marquage initial :

M0 = (1, 0, 0, 0, 0)

la première transition franchissable est :

T1

Après le franchissement de T1 :

M1 = (0, 1, 0, 0, 0)

La transition franchissable devient :

T2

Après T2 :

M2 = (0, 0, 1, 0, 0)

La transition franchissable devient :

T3

Après T3 :

M3 = (0, 0, 0, 1, 0)

La transition franchissable devient :

T4

Après T4 :

M4 = (0, 0, 0, 0, 1)

La transition franchissable devient :

T5

Après T5 :

M5 = (1, 0, 0, 0, 0)

Le distributeur revient donc à l'état initial.

Le cycle complet est :

T1 → T2 → T3 → T4 → T5

Puis le cycle recommence.

Le système doit permettre de répéter ce cycle autant de fois que nécessaire.

Contrôles

Créer un panneau flottant discret contenant uniquement :

▶ Démarrer

⏸ Pause

⏭ Étape suivante

⏹ Arrêter

🔄 Réinitialiser

Ajouter un curseur de vitesse.

Ajouter un bouton :

Nouvelle transaction

Ce bouton permet de réinitialiser le cycle et de préparer une nouvelle simulation du distributeur.

Ajouter également un bouton permettant de réinitialiser immédiatement le marquage à :

M0 = (1, 0, 0, 0, 0)

Le bouton "Étape suivante" doit effectuer exactement un seul franchissement de transition.

Par exemple :

M0 → T1 → M1

puis :

M1 → T2 → M2

etc.

Le bouton "Démarrer" doit automatiquement exécuter les transitions franchissables dans l'ordre du réseau.

Le bouton "Pause" doit arrêter la simulation automatique sans perdre le marquage actuel.

Le bouton "Arrêter" doit arrêter complètement la simulation.

Le bouton "Réinitialiser" doit remettre le système dans le marquage initial M0.

STYLE DES CONTRÔLES

Les boutons doivent être compacts et professionnels.

Utiliser principalement :

fond bleu nuit semi-transparent

bordure bleu/cyan

icônes Lucide React

effets hover cyan

effets actifs violet/cyan

Ne pas utiliser de gros boutons colorés comme dans une application de gestion.

Le panneau doit flotter au-dessus du réseau.

Informations

Créer un petit panneau flottant affichant :

Marquage actuel

Transition franchissable

Dernière transition exécutée

Temps écoulé

Nombre total de transitions exécutées

État actuel du distributeur

Le marquage actuel doit être affiché sous la forme :

M = (P1, P2, P3, P4, P5)

Exemple :

M = (1, 0, 0, 0, 0)

L'état actuel doit être clairement indiqué.

Exemples :

Distributeur en attente

Carte insérée

Code PIN validé

Montant sélectionné

Billets délivrés

Retour à l'attente

Le panneau Informations doit utiliser un style sombre semi-transparent avec une bordure cyan discrète.

Historique

Créer un panneau flottant affichant en temps réel :

Client insère sa carte

Code PIN saisi et validé

Montant sélectionné

Billets délivrés

Carte restituée

Retour à l'état d'attente

Chaque événement possède une heure.

Les nouveaux événements apparaissent avec une animation.

L'historique doit être mis à jour après chaque franchissement.

Exemple :

10:15:01 — T1 — Client insère sa carte

10:15:03 — T2 — Code PIN saisi et validé

10:15:05 — T3 — Montant sélectionné

10:15:08 — T4 — Billets délivrés

10:15:10 — T5 — Carte restituée, retour à l'attente

Le plus récent événement doit apparaître automatiquement dans l'historique.

Utiliser de petites icônes Lucide pour distinguer les événements.

Fin de simulation

Lorsque l'utilisateur termine la simulation, afficher une vue récapitulative.

Afficher :

Nombre total de cycles réalisés

Nombre total de transactions

Nombre total de franchissements de T1

Nombre total de franchissements de T2

Nombre total de franchissements de T3

Nombre total de franchissements de T4

Nombre total de franchissements de T5

Temps total de simulation

Temps moyen d'une transaction complète

Dernier marquage obtenu

État final du distributeur

Le système doit également indiquer si le cycle est revenu au marquage initial :

M0 = (1, 0, 0, 0, 0)

Design de l'écran final :

Utiliser un grand panneau sombre centré.

Utiliser des accents cyan et violet.

Les statistiques doivent être présentées sous forme de cartes compactes et non comme un dashboard administratif.

Les cartes doivent être visuellement intégrées à l'expérience de simulation.

Boutons :

Nouvelle simulation

Retour à l'accueil

Animations

Toutes les transitions entre les écrans doivent être animées.

Les jetons doivent se déplacer de manière réaliste.

Lorsqu'une transition est franchie, le jeton doit être animé depuis la place d'entrée vers la place de sortie.

Les transitions doivent changer de couleur lorsqu'elles deviennent actives.

Une transition franchissable doit être visuellement identifiable.

Une transition bloquée reste grise.

La transition actuellement exécutée devient bleue/cyan.

Après le franchissement, la transition revient à son état normal.

Les places doivent mettre à jour le nombre de jetons avec une animation.

Les panneaux doivent apparaître avec des animations douces.

Les changements de marquage doivent être visuellement perceptibles.

Le déplacement du jeton doit suivre visuellement l'arc correspondant.

Le cycle complet doit donner l'impression d'un véritable système dynamique.

Utiliser Framer Motion pour :

fade-in

fade-out

scale

slide

transition entre les écrans

animation des panneaux

animation des jetons

animation des changements de marquage

animation de la transition active

animation de l'historique

Architecture

Créer plusieurs composants réutilisables :

PetriCanvas

PetriPlace

PetriTransition

PetriArc

PetriToken

SimulationControls

SimulationInfo

SimulationHistory

WelcomeScreen

ConfigurationScreen

SimulationScreen

ResultScreen

Créer également :

hooks/

types/

constants/

utils/

lib/

data/

Le code doit être propre, fortement typé, modulaire et facilement maintenable.

Créer un moteur de simulation séparé de l'interface utilisateur.

Le moteur doit gérer :

le marquage

les places

les transitions

les arcs

les transitions franchissables

le franchissement des transitions

la réinitialisation

le mode automatique

le mode pas à pas

le temps de simulation

l'historique

les statistiques

Définir des types TypeScript pour :

Place

Transition

Arc

Token

Marking

SimulationState

SimulationMode

SimulationSpeed

SimulationEvent

SimulationStatistics

Le réseau doit être défini à partir de données et non codé en dur directement dans les composants visuels.

Créer par exemple une définition de données permettant de représenter :

Places :

P1 → Distributeur en attente

P2 → Carte insérée

P3 → Code PIN saisi et validé

P4 → Montant sélectionné

P5 → Billets délivrés

Transitions :

T1 → Le client insère sa carte

T2 → Le client saisit son code PIN

T3 → Le client sélectionne le montant

T4 → Le distributeur délivre les billets

T5 → Le distributeur restitue la carte

Arcs :

P1 → T1

T1 → P2

P2 → T2

T2 → P3

P3 → T3

T3 → P4

P4 → T4

T4 → P5

P5 → T5

T5 → P1

Marquage initial :

P1 = 1

P2 = 0

P3 = 0

P4 = 0

P5 = 0

Le moteur de simulation doit calculer automatiquement les transitions franchissables à partir du marquage.

Ne pas simplement faire une animation prédéfinie.

La simulation doit réellement fonctionner selon les règles du Réseau de Petri.

Interface graphique

Le design doit être moderne, professionnel et pédagogique.

L'interface doit ressembler à un véritable logiciel scientifique ou universitaire de simulation.

Le réseau doit occuper la majorité de l'écran.

Utiliser le thème visuel suivant :

Fond :

bleu nuit très sombre

Éléments secondaires :

bleu pétrole

Accents principaux :

cyan / turquoise

Accents secondaires :

violet électrique

Texte :

blanc cassé

Texte secondaire :

gris bleuté

État actif :

cyan lumineux

Transition franchissable :

vert

Transition bloquée :

gris

Transition en cours :

bleu/cyan lumineux

Les informations complémentaires doivent être présentées dans de petits panneaux flottants.

Ne jamais transformer l'application en dashboard administratif.

Ne pas utiliser de sidebar permanente.

Ne pas créer de menus complexes.

Ne pas ajouter de fonctionnalités d'administration.

Ne pas utiliser une interface ressemblant à un logiciel bancaire traditionnel.

Ne pas utiliser une dominante verte.

Ne pas surcharger l'écran avec des cartes.

L'utilisateur doit immédiatement comprendre que l'application est un simulateur de Réseau de Petri.

SVG

Le réseau de Petri doit être entièrement dessiné avec SVG.

Chaque élément doit avoir une position déterminée.

Les places doivent être représentées par des cercles.

Les transitions doivent être représentées par des rectangles.

Les arcs doivent être représentés par des lignes ou chemins SVG avec des flèches directionnelles.

Les jetons doivent être représentés par de petits cercles.

Les noms des places et transitions doivent être lisibles.

Les nombres de jetons doivent être visibles à proximité des places.

Le SVG doit supporter :

zoom avant

zoom arrière

déplacement du réseau

centrage automatique

réinitialisation du zoom

Le réseau doit rester lisible pendant le zoom.

Ajouter des contrôles de zoom discrets dans un petit panneau flottant :

−

Recentrer

Ces contrôles doivent utiliser le même thème bleu nuit/cyan/violet.

Responsive

L'application doit fonctionner correctement sur :

ordinateur

ordinateur portable

tablette

Les écrans larges doivent privilégier la visualisation du réseau.

Sur les petits écrans, les panneaux flottants peuvent être repositionnés afin de ne pas masquer le réseau.

La priorité doit toujours rester la visualisation du Réseau de Petri.

Logique du cycle

Le système doit respecter exactement le cycle :

P1 → T1 → P2 → T2 → P3 → T3 → P4 → T4 → P5 → T5 → P1

Marquage initial :

M0 = (1, 0, 0, 0, 0)

Après T1 :

M1 = (0, 1, 0, 0, 0)

Après T2 :

M2 = (0, 0, 1, 0, 0)

Après T3 :

M3 = (0, 0, 0, 1, 0)

Après T4 :

M4 = (0, 0, 0, 0, 1)

Après T5 :

M5 = (1, 0, 0, 0, 0)

Donc :

M5 = M0

Le réseau est un cycle fermé.

À chaque cycle complet, le distributeur revient à son état initial et peut traiter une nouvelle transaction.

Validation

Avant de considérer le projet comme terminé, vérifier que :

L'application démarre sur l'écran Bienvenue.

Le bouton "Commencer" ouvre l'écran Configuration.

Le bouton "Lancer la simulation" ouvre le Studio de simulation.

Le réseau de Petri est visible au centre.

Les 5 places P1 à P5 sont présentes.

Les 5 transitions T1 à T5 sont présentes.

Tous les arcs sont correctement orientés.

Le marquage initial est M0 = (1, 0, 0, 0, 0).

Seule T1 est franchissable au départ.

Après T1, le marquage devient (0, 1, 0, 0, 0).

Après T2, le marquage devient (0, 0, 1, 0, 0).

Après T3, le marquage devient (0, 0, 0, 1, 0).

Après T4, le marquage devient (0, 0, 0, 0, 1).

Après T5, le marquage revient à (1, 0, 0, 0, 0).

Le cycle peut être répété indéfiniment.

Le bouton "Étape suivante" ne franchit qu'une seule transition à la fois.

Le mode automatique exécute automatiquement les transitions.

Le mode pause arrête correctement la simulation.

Le bouton "Réinitialiser" remet le marquage à M0.

Les jetons sont animés.

Les transitions changent d'état visuellement.

L'historique est mis à jour après chaque franchissement.

Le compteur de transitions est correctement incrémenté.

Les statistiques finales sont correctement calculées.

Le réseau peut être zoomé.

Le réseau peut être déplacé.

L'application ne contient aucune sidebar permanente.

L'application ne ressemble pas à un dashboard d'administration.

Le réseau occupe la majorité de l'espace disponible.

L'ensemble donne l'impression d'utiliser un véritable logiciel pédagogique de simulation des Réseaux de Petri.

L'identité visuelle est clairement différente d'une application bancaire classique.

La palette principale est bleu nuit, cyan/turquoise et violet.

Le vert est utilisé principalement pour indiquer une transition franchissable.

Les panneaux utilisent un style sombre semi-transparent.

Le réseau reste l'élément visuel principal de toute l'application.

Résultat attendu

Le résultat final doit donner l'impression d'un véritable logiciel professionnel de simulation des Réseaux de Petri, similaire aux simulateurs utilisés dans les universités.

Toute l'expérience utilisateur doit être centrée sur la visualisation, la compréhension et l'animation du Réseau de Petri.

Le sujet simulé est exclusivement :

« Distributeur automatique de billets (DAB) »

Le modèle mathématique doit être exactement celui de l'exercice E :

M0 = (1, 0, 0, 0, 0)

P1 → T1 → P2 → T2 → P3 → T3 → P4 → T4 → P5 → T5 → P1

Le projet doit être complet, fonctionnel, interactif, fortement typé et prêt à être exécuté.

IMPORTANT FINAL :

Ne pas modifier le modèle mathématique du Réseau de Petri.

Ne pas ajouter de places supplémentaires.

Ne pas ajouter de transitions supplémentaires.

Ne pas ajouter de guichets, files d'attente ou gestion de plusieurs clients.

Ne pas transformer le projet en application bancaire.

Il s'agit exclusivement d'un simulateur pédagogique du Réseau de Petri de l'exercice E — Distributeur Automatique de Billets (DAB).

La priorité absolue est :

Exactitude du Réseau de Petri

Fonctionnement réel du moteur de simulation

Animation des jetons

Visualisation SVG

Expérience de simulation

Interface scientifique moderne

Code propre et fortement typé

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c0982c94-7061-4dbb-a8c6-d0d0eeaf989c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
