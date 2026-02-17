// Attend que tout le HTML soit chargé avant d'exécuter le script
document.addEventListener('DOMContentLoaded', () => {
    // Sélection des éléments du DOM (Document Object Model)
    const hamburger = document.getElementById('hamburger'); // Le bouton menu
    const navMenu = document.querySelector('nav ul');       // La liste des liens

    // Événement : Clic sur le bouton hamburger
    hamburger.addEventListener('click', () => {
        // Ajoute ou enlève la classe 'active' pour afficher/masquer le menu
        navMenu.classList.toggle('active');

        // Gestion de l'icône : Bascule entre les barres (menu) et la croix (fermer)
        const icon = hamburger.querySelector('i');
        if (navMenu.classList.contains('active')) {
            // Si le menu est ouvert, afficher la croix
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            // Si le menu est fermé, afficher les barres
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Événement : Fermer le menu quand on clique sur un lien de navigation
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            // Retire la classe 'active' pour cacher le menu
            navMenu.classList.remove('active');

            // Remet l'icône "barres"
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });
});
