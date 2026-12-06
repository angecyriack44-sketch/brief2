const cases = document.querySelectorAll("form input[type=checkbox]");
const message = document.getElementById("message");

function verifier(){
    let toutes_cases_cochees = true;
    cases.forEach(function(uneCase){
        if(!uneCase.checked){
            toutes_cases_cochees = false;
        }
    });

    if(toutes_cases_cochees){
        message.classList.remove("cache");
    }
    else{
        message.classList.add("cache");
    }
}

cases.forEach(function(uneCase){
    uneCase.addEventListener("change", verifier);
});
