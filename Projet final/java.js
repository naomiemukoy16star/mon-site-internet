document.getElementById("bcd").addEventListener("submit", function () {
  alert("Vos informations ont été sumit avec succès !");
  formulaire.reset;
});

const inputNombre = document.getElementById("input-nombre");
const boutonVerifier = document.getElementById("bouton-verifier");
const messageReponse = document.getElementById("message-reponse");
const nombreSecret = Math.floor(Math.random() * 10) + 1;

boutonVerifier.addEventListener("click", function () {
  const nombreUtilisateur = parseInt(inputNombre.value);

  if (
    isNaN(nombreUtilisateur) ||
    nombreUtilisateur < 1 ||
    nombreUtilisateur > 10
  ) {
    messageReponse.textContent =
      "Veuillez entrer un nombre valide entre 1 et 10.";
    messageReponse.style.color = "orange";
  } else if (nombreUtilisateur === nombreSecret) {
    messageReponse.textContent =
      "Félicitations ! Vous avez trouvé le nombre secret !";
    messageReponse.style.color = "green";

    boutonVerifier.disabled = true;
  } else {
    messageReponse.textContent = "Dommage ! Essayez encore.";
    messageReponse.style.color = "red";
  }
});
