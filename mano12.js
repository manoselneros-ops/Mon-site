let naissances =[
    { nom: "NOUHOEFLIN", prenom: "Emmanuel", age:"1 an", sexe: "Masculin", nationalite:"Béninois"},
    { nom: "ELNEROS", prenom:"Manos", age:"1 an", sexe: "Masculin", nationalite:"Béninois"}
];
console.log(naissances);
function afficherNaissances() {
    let corps = document.getElementById("listeNaissances");
    corps.innerHTML = "";
    naissances.forEach(function(naissance, index){
        corps.innerHTML += "<tr><td>" + naissance.nom 
        + "</td><td>" + naissance.prenom 
        + "</td><td>" + naissance.age 
        + "</td><td>" + naissance.sexe 
        + "</td><td>"  + naissance.nationalite 
        + "</td><td><button onclick='modifierNaissance(" + index + ")'>Modifier</button></td>"
        + "<td><button onclick='supprimerNaissance(" + index + ")'>Supprimer</button></td></tr>";
    }); 
}
afficherNaissances()
document.getElementById("formNaissance")
.addEventListener("submit", function(event){
    event.preventDefault();

  let nom = document.getElementById("nom").value;
  let prenom = document.getElementById("prenom").value;
  let age = document.getElementById("age").value;
  let sexe = document.getElementById("sexe").value;
  let nationalite = document.getElementById("nationalite").value;

  console.log(nom, prenom, age, sexe, nationalite);
  let nouvelleNaissance = { nom: nom, prenom: prenom, age: age, sexe: sexe, nationalite: nationalite};
naissances.push(nouvelleNaissance);
afficherNaissances();
  
});
function supprimerNaissance(index) {
  let confirmation = confirm("Voulez-vous supprimer ce nouveau-né ?");
  if (confirmation) {
    naissances.splice(index, 1);
    afficherNaissances();
  }
}
function modifierNaissance(index) {
    let nouveauNom = prompt("Entrez le nouveau nom :", naissances[index].nom);
    let nouveauPrenom = prompt("Entrez le nouveau prénom :", naissances[index].prenom);
    let nouvelAge = prompt("Entrez le nouvel âge :", naissances[index].age);
    let nouveauSexe = prompt("Entrez le nouveau sexe :", naissances[index].sexe);
    let nouvelleNationalite = prompt("Entrez la nouvelle nationalité :", naissances[index].nationalite);

    if (nouveauNom !== null && nouveauPrenom !== null && nouvelAge !== null && nouveauSexe !== null && nouvelleNationalite !== null) {
        naissances[index].nom = nouveauNom;
        naissances[index].prenom = nouveauPrenom;
        naissances[index].age = nouvelAge;
        naissances[index].sexe = nouveauSexe;
        naissances[index].nationalite = nouvelleNationalite;
        afficherNaissances();
    }
}