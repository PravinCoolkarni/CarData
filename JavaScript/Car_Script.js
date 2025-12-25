var but1 = 0;
var btText1 = document.querySelector("#buttonInnerText1");
this.but1 = buttonfunction(this.but1, btText1, "Engine");
this.but1 = butEvent(btText1, but1, "Engine");

var but2 =0;
var btText2 = document.querySelector("#buttonInnerText2");
this.but2 = buttonfunction(this.but2, btText2, "Performance");
this.but2 = butEvent(btText2, but2, "Performance");


var but3 =0;
var btText3 = document.querySelector("#buttonInnerText3");
this.but3 = buttonfunction(this.but3, btText3, "Suspension");
this.but3 = butEvent(btText3, but3, "Suspension");


var but4 =0;
var btText4 = document.querySelector("#buttonInnerText4");
this.but4 = buttonfunction(this.but4, btText4, "Interior");
this.but4 = butEvent(btText4, but4, "Interior");


var but5 =0;
var btText5 = document.querySelector("#buttonInnerText5");
this.but5 = buttonfunction(this.but5, btText5, "Exterior");
this.but5 = butEvent(btText5, but5, "Exterior");


var but6 =0;
var btText6 = document.querySelector("#buttonInnerText6");
this.but6 = buttonfunction(this.but6, btText6, "Comfort");
this.but6 = butEvent(btText6, but6, "Comfort");


var but7 =0;
var btText7 = document.querySelector("#buttonInnerText7");
this.but7 = buttonfunction(this.but7, btText7, "Safety");
this.but7 = butEvent(btText7, but7, "Safety");


function butEvent(element, butvalue, z){
    element.addEventListener("click", ()=>{
        butvalue = buttonfunction(butvalue, element, z);
    })
    return butvalue;
}




function buttonfunction(x, y, z){
    if(x==0){
        y.innerHTML = "<b>+</b>" + z;

    }
    else{
        y.innerHTML = "<b>-</b>" + z
    }
    x+= 1;
    x= x%2;
    return x;
} 



function myFunction() {
    window.location.href = "../../Book_Car.html"
  }