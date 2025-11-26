let nbAleatoire;
let vies;
let maxValeur;
let repstock= [];

function afficherNiveau(){
    document.getElementById(`message`).textContent=`Choisissez un niveau pour commencer.`;
    document.getElementById(`btnRestart`).style.display=`none`;
} 

function initJeu(niveau){

    repstock= [];

    document.getElementById(`historiqueRep`).textContent=``;
    document.getElementById(`reponse`).value= ``;

    switch(niveau){
        case 'facile':
            vies=10;
            maxValeur=50;
            break;
        case `moyen`:
            vies=6;
            maxValeur=100;
            break;
        case `difficile`:
            vies=3;
            maxValeur=200;
            break;
    }
    nbAleatoire=Math.floor(Math.random()*maxValeur)+1;
    console.log(nbAleatoire);

    document.getElementById(`messageAccueil`).style.display=`block`;
    document.getElementById(`messageAccueil`).textContent=`Nouvelle partie! Essayez de deviner le nombre aléatoire! C'est un nombre entre 1 et ${maxValeur}.`;

    document.getElementById(`messageReponse`).textContent=``;
    document.getElementById(`vies`).textContent=`Il vous reste ${vies} tentative(s).`;

    document.getElementById(`reponse`).value=``;
    document.getElementById(`reponse`).disabled= false;
    document.getElementById(`zoneReponse`).style.display=`block`;
    document.getElementById(`btnValider`).disabled= false;
    document.getElementById(`btnRestart`).style.display= `none`;

    document.getElementById(`choixNiveau`).style.display=`none`;
    document.getElementById(`reponse`).focus();
}
function nbVies(){
    vies--;
    document.getElementById(`vies`).textContent=`Il vous reste ${vies} tentative(s).`;
    if(vies<=0){
        document.getElementById(`messageReponse`).textContent= `Vous n'avez plus de vies. Perdu! le nombre aléatoire était: ${nbAleatoire}.`;
        finDuJeu();
        return false;
    }
    return true;
}
function jouer(){
    let reponse= Number(document.getElementById(`reponse`).value);
    document.getElementById(`messageAccueil`).style.display=`none`;

    repstock.push(reponse);
    document.getElementById(`historiqueRep`).textContent=repstock.join(`, `)
    

    if(isNaN(reponse)|| reponse<=0 || reponse>maxValeur){
        document.getElementById(`messageReponse`).textContent=`Veuillez rentrer un nombre valide entre 1 et ${maxValeur}.`;
        document.getElementById(`reponse`).value=``;
        document.getElementById(`reponse`).focus();
        return;
    }
    if(reponse===nbAleatoire){
        document.getElementById(`messageReponse`).textContent=`Bravo! Vous avez gagné le nombre aléatoire était bien: ${nbAleatoire}.`;
        finDuJeu();
        return;
    }
    if(!nbVies()) return;
    if(reponse>nbAleatoire){
        document.getElementById(`messageReponse`).textContent=`Votre nombre est trop élevé! Recommencez.`;
        document.getElementById(`reponse`).value=``;
        document.getElementById(`reponse`).focus();
    }else if(reponse<nbAleatoire){
        document.getElementById(`messageReponse`).textContent=`Votre nombre est trop petit! Recommencez.`;
        document.getElementById(`reponse`).value=``;
        document.getElementById(`reponse`).focus();
    }
}
function finDuJeu(){
    
    document.getElementById(`reponse`).disabled= true;
    document.getElementById(`btnValider`).disabled= true;
    document.getElementById(`btnRestart`).style.display= `inline-block`;
    document.getElementById(`choixNiveau`).style.display=`none`;
    
}
function restart(){
    repstock= [];
    
    document.getElementById(`zoneReponse`).style.display=`none`;
    document.getElementById(`historiqueRep`).textContent=``;
    document.getElementById(`messageAccueil`).textContent=``;
    document.getElementById(`messageReponse`).textContent=``;
    document.getElementById(`vies`).textContent=``;
    document.getElementById(`reponse`).value=``;
    document.getElementById(`btnRestart`).style.display=`none`;
    document.getElementById(`choixNiveau`).style.display= `block`;
    

}