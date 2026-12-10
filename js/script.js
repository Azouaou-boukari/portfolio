
const formulaire = document.getElementById("formulaire-contact");
const confirmation = document.getElementById("confirmation");

function envoyerFormulaire(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const courriel = document.getElementById("courriel").value;
    const message = document.getElementById("message").value;


if (nom === "" || courriel === "" || message === "") {
    confirmation.textContent = "Veuillez remplir tous les champs.";
    confirmation.style.color = "red";
} else {
    confirmation.textContent = "Merci ! Votre formulaire est valide.";
    confirmation.style.color = "green";
  }
}

formulaire.addEventListener("submit", envoyerFormulaire);

const projets = [
    {
        titre: "La vitrine",
        description: "Création d'un site web avec HTML et CSS."
    },
    {
        titre: "Gestion des étudiants",
        description: "Création d'une application Android avec Kotlin."
    },
    {
        titre: "Base de données",
        description: "Création et gestion d'une base de données avec SQL."
    }
];

const listeProjets = document.getElementById("liste-projets");

for (let i = 0; i < projets.length; i++) {
    const titre = document.createElement("h3");
    titre.textContent = projets[i].titre;

    const description = document.createElement("p");
    description.textContent = projets[i].description;

    listeProjets.appendChild(titre);
    listeProjets.appendChild(description);
}
