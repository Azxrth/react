# Roles des langages
    FRONT
        - HTML : permet de structurer une page web (régions, médias, liens, ...)
        - CSS  : la mise en forme (couleurs, tailles, bordures, positionnement ...)
        - JS   : Intéractivité, animations (jeux, sliders, évènements ...)
    BACK
        - PHP  : Fonctionnalités (Formulaires (BDD), sécurité, template de page ...) - Python .NET Java ...
        - SQL  : Communication avec les Bases de données (BDD) - Récupération, création, modification et suppression. - MySQL, PostgresSQL, NoSQL ...

# 3 Manières pour mettre en place un site web 
    - From scratch : le développeur fait tout en partant de zéro : temps de dev très long en revanche liberté totale.
    - Framework : React Vuejs Angular (front) ... Laravel Symfony CakePHP (back) ... : temps de dev raccourci, liberté importante.
    - CMS : Content Managing System : Wordpress, Drupal, Prestashop, Magento ... : temps de dev très court, liberté dépend de l'outil. 

# React 
    React est une bibliothèque Javascript pour construite des interfaces web

# Une application React est composée de composants
    Chaque composant représnete une partie de l'interface

# Un composant est une fonction
    Aujourd'hui un composant est une fonction qui retourne du JSX

# L'interface dépend de l'état
    React : l'interface est une fonction de l'état
    Si l'état change, l'interface se met à jour

# React ne tourne pas seul 
    Pour travailler avec React, on utilise :
    Node.js     => pour exécuter les outils
    npm         => pour installer les dépendances
    Vite        => Pour lancer le server et compiler le code

# Le cycle du app React
    - Le dev écrit des composants JSX
    - Vite compile le code
    - React construit l'interface
    - L'utilisateur intéragit
    - L'état change
    - React met à jour la vue automatiquement