// Sélection des éléments
const form = document.querySelector("form");
const firstNameInput = document.querySelector("#first-name");
const lastNameInput = document.querySelector("#last-name");
const messageInput = document.querySelector("#message");
const errorMessage = document.querySelector("#error-message");
const commentList = document.querySelector("#comment-list");

// Écoute du formulaire
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Empêche le rechargement
  // Récupération des valeurs
  const firstName = firstNameInput.value.trim();
  console.log("prenom :", firstName);
  const lastName = lastNameInput.value.trim();
  // .trim() est une méthode des chaînes de caractères. Elle supprime les espaces au début et à la fin d'un mot ou d'une phrase.
  const message = messageInput.value.trim();

  // Vérification des champs
  if (firstName === "" || lastName === "" || message === "") {
    errorMessage.style.display = "block";
    return;
  }
  // Cacher le message d’erreur si tout est rempli
  errorMessage.style.display = "none";
  // (#comment-list > :last-of-type) Signifie : "Prends le dernier enfant direct de #comment-list."
  const troisiemeCommentaire = document.querySelector("#comment-list>:last-of-type");
  // cloneNode() signifie : "Créer une copie de cet élément." *** Le true signifie: Clone aussi tous les éléments enfants.On appelle ça un deep clone *** cloneNode(false)= copie juste l’élément principal
  const newCommentaire = troisiemeCommentaire.cloneNode(true);
  newCommentaire.querySelector("h3").textContent = firstName + " " + lastName;
  newCommentaire.querySelector("p").textContent = message;
  commentList.appendChild(newCommentaire);
  form.reset();
});