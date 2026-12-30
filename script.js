var nouvelAn = new Date("2027-01-01T00:00:00");

function compter(){
    var reste = nouvelAn - new Date();
    if(reste<=0){
        document.getElementById("compteur").innerHTML="Bonne année 2027 !";
        return;
    }
var s = Math.floor(reste/1000);
var jours= Math.floor(s/86400);
var heures = Math.floor(s/3600) % 24;
var minutes= Math.floor(s/60) % 60;
var secondes= s %60;

document.getElementById("compteur").innerHTML= 
jours +"j"+ heures+"h"+ minutes+"min"+ secondes+"s";
}
compter();
setInterval(compter,1000);

