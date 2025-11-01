"use strict";

// URL de l’API
const URL = "http://fbrc.esy.es/DWWM22053/Api/api.php/users";

// Chargement initial de la liste des utilisateurs 
getListUsers(URL);

// Exemple d’ajout direct (test)
const NewUser = {
  id: "212",
  nom: "nac",
  prenom: "inene",
  email: "inene@gmail.com",
};



//  LISTER TOUS LES UTILISATEURS

function getListUsers(url) {
  const container = document.getElementById("listeuser");
  if (container) container.innerHTML = "<p>Chargement des utilisateurs...</p>";

  fetch(url, { method: "GET" })
    .then((response) => {
      if (!response.ok) throw new Error("Erreur réseau : " + response.status);
      return response.json();
    })
    .then((data) => {
      console.log(" GET réussi :", data);
      if (container) afficherUsersEnCartes(data);
    })
    .catch((error) => {
      console.error("GET échoué :", error);
      if (container)
        container.innerHTML = "<p style='color:red;'>Erreur de chargement.</p>";
    });
}


// AJOUTER UN UTILISATEUR

function addUsers(url, user) {
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  })
    .then((response) => {
      if (!response.ok) throw new Error("Erreur POST : " + response.status);
      return response.text();
    })
    .then((data) => {
      console.log(" POST réussi :", data);
      getListUsers(URL);
    })
    .catch((error) => {
      console.error(" POST échoué :", error);
      alert("Erreur lors de la création !");
    });
}

// --- Événement sur le formulaire d’ajout ---
const formAdd = document.getElementById("update");
if (formAdd) {
  formAdd.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = {
      id: document.getElementById("newid").value,
      nom: document.getElementById("newnom").value,
      prenom: document.getElementById("newprenom").value,
      email: document.getElementById("newemail").value,
    };

    addUsers(URL, user);
    formAdd.reset();
  });
}


// SUPPRIMER UN UTILISATEUR

function deleteUser(url, id) {
  fetch(`${url}/${id}`, { method: "DELETE" })
    .then((response) => {
      if (!response.ok) throw new Error("Erreur DELETE : " + response.status);
      return response.text();
    })
    .then((data) => {
      console.log("DELETE réussi :", data);
      getListUsers(URL);
    })
    .catch((error) => {
      console.error(" DELETE échoué :", error);
    });
}


// MODIFIER UN UTILISATEUR

function modifierUser(user) {
  fetch(`${URL}/${user.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  })
    .then((response) => {
      if (!response.ok) throw new Error("Erreur PUT : " + response.status);
      return response.text();
    })
    .then((data) => {
      console.log("✅ PUT réussi :", data);
      getListUsers(URL);
    })
    .catch((error) => {
      console.error("❌ PUT échoué :", error);
    });
}

// --- Événement sur le formulaire de mise à jour ---
const formUpdate = document.getElementById("updateForm");
if (formUpdate) {
  formUpdate.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = {
      id: document.getElementById("majid").value,
      nom: document.getElementById("majnom").value,
      prenom: document.getElementById("majprenom").value,
      email: document.getElementById("majemail").value,
    };

    modifierUser(user);
    formUpdate.reset();
  });
}



