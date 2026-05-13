let cal = document.getElementById("display");

function appendToDisplay(armn){
    cal.value+= armn;
}

function calculate(){
    try{
        cal.value=eval(cal.value);

    }
    catch(error){
        cal.value="ERROR";
    }

    

}


function clearDisplay(){
    cal.value="";
}

function deleteLast(){
    cal.value =cal.value.slice(0,-1);
}