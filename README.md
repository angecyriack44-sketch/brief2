# brief2 (Digital nursery)

Une graine bien semée commence par un bon substrat, un bon support et des observations régulières. Pourtant, on démarre souvent une pépinière sans noter ce qu'on fait, et on oublie ensuite pourquoi un semis a réussi ou échoué. Ce site web accompagne le semis d'aubergines, de la préparation du substrat jusqu'au suivi de terrain, avec des images, de courts textes, des capsules vidéos et un carnet de relevés interactif.

## Le parcours

Étape	Ce qu'elle apporte
01. Préparation: Préparer le substrat et choisir le support de semis
02. Semer:	Consigner un relevé de terrain et obtenir un registre agricole

## La construction

Le site se structure comme suit :

- Une page d'accueil qui présente le projet
- Des pages de Préparation : le mélange du substrat (2 parts de terre végétale, 1 part de compost bien décomposé, 1 part de sable fin), les supports de semis, une vidéo et une liste de trois points à vérifier avant de semer
- Une page Carnet de terrain : un formulaire de relevé (date, heure, nom, variété, support, substrat, capteur, température, humidité, observation)
- lien « Retour au menu » et un lien « Retour en haut » sur les pages

## Comment je l'ai construit

- **Je dessine d'abord.** Chaque page commence par une maquette sur Figma.
- **Je structure.** J'écris le HTML : header, main, section, form, footer.
- **Je mets en forme.** J'écris le CSS : flex, grid, couleurs, images.
- **Je rends la page interactive.** J'écris le JavaScript : lire les champs, vérifier, afficher le résultat.
- **Je teste.** Je vérifie la page dans le navigateur.

## Ce que fait le JavaScript

- **Page Préparation** : quand les trois cases de la liste de contrôle sont cochées, un message apparaît pour dire que l'on peut semer. Si l'on décoche une case, le message disparaît.

- **Page Carnet de terrain** : le bouton « Vérifier mon relevé » contrôle que tous les champs obligatoires sont remplis. Si oui, il affiche <Relevé complet> et construit un registre agricole qui résume toutes les informations saisies. L'observation reste facultative : si elle est vide, le registre indique <Aucune observation>.

## Ce que mes erreurs m'ont appris

- Un id doit être écrit exactement pareil dans le HTML et dans le JavaScript : `resultat_du_releve` n'est pas `resultat`, et `vérifier` avec accent n'est pas verifier.
- Une class et un id ne se cherchent pas de la même façon : getElementById ne trouve pas une class.
- class="support de semis" donne trois classes, pas une seule. Pour une seule classe, il faut écrire class="semis".
- Un return dans un forEach ne renvoie rien à l'extérieur : il faut une variable déclarée avant la boucle, et décider après la boucle.
- Une valeur lue avec .value est déjà un texte : écrire observation.value après l'avoir lue donne undefined.
- Pour surveiller des cases à cocher, l'addEventListener doit être en dehors de la fonction qu'il appelle.
- Des boutons radio ne conviennent pas pour une liste où l'on doit tout cocher : il faut des checkbox.
- Un href ou un src vide ne charge rien : le CSS ou le script ne s'applique pas.
- Les espaces, les accents et les majuscules dans le nom d'un fichier font disparaître l'image une fois en ligne.
- Un bloc flex ne rétrécit pas en dessous de la taille de son contenu sans min-width: 0 : une vidéo peut écraser le bloc voisin.

## Technologies

- HTML5 pour la structuration,
- CSS3 pour les couleurs et la mise en page,
- JavaScript pour les vérifications et le registre,
- Figma pour le design de départ.

## L'auteur

**KOUTOUAN AKUI ANGE CYRIACK**.
Agronome et développeur web en formation, à la Digital Farming School.

GitHub : https://github.com/angecyriack44-sketch/brief2.git .

