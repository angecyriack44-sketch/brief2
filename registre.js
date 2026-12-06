const bouton = document.getElementById("verifier");
const resultat = document.getElementById("resultat_du_releve");
const registre = document.getElementById("registre");
const champs = document.querySelectorAll("form input, form select");

function ajouterLigne(titre,valeur){
    const ligne = document.createElement("p");
    ligne.textContent = titre+":"+valeur;
    registre.append(ligne);
}

bouton.addEventListener("click", function(){
    let tout_rempli = true;
    registre.textContent="";
    
    champs.forEach(function(champ){
        if(champ.value == ""){
          tout_rempli = false; 
        }
    });

    if(tout_rempli == false){
        resultat.textContent = "Il manque des informations.";
        return; 
         }
    resultat.textContent = "Relevé complet "
    

    let observation =document.getElementById("observation").value;
    if(observation == ""){
        observation = "Aucune observation";
    }

    const titre =document.createElement("h2");
    titre.textContent = "Registre agricole";
    registre.append(titre);
    ajouterLigne("Date", document.getElementById("date").value);
    ajouterLigne("Heure", document.getElementById("heure").value);
    ajouterLigne("Nom / Prénom", document.getElementById("nom").value);
    ajouterLigne("Variété d'aubergines", document.getElementById("variete").value);
    ajouterLigne("Support de culture", document.getElementById("support").value);
    ajouterLigne("Type de substrat", document.getElementById("substrat").value);
    ajouterLigne("Capteur utilisé", document.getElementById("capteur").value);
    ajouterLigne("Température", document.getElementById("temperature").value + " °C");
    ajouterLigne("Humidité", document.getElementById("humidite").value + " %");
    ajouterLigne("Observation terrain", observation);
});