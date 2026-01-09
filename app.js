const body = document.querySelector("body");
const divDemo = document.querySelector("#demo-1");
//const divOldWay = document.getElementById("#demo-1");
const paragraf = document.querySelector(".msg-text");
//const listItem = document.querySelector("li");
const listItems = document.querySelectorAll("li");
//Hämta alla listitems med klassen "item-important".
const foundItems = document.querySelectorAll("li.item-important");


function initApp(){
 //   console.log("Init App!");
 //   body.innerHTML = "<H1>JavaScript är kul!!</H1>";
    body.insertAdjacentHTML("afterbegin", "<h1>JavaScript är skitkul!</h1>");
//   console.log(divDemo.innerText);
    console.log(paragraf.innerText);
    console.log(listItems.length);

    listItems.forEach(item =>{
        item.innerText += " !";
    });

    console.log("Hittade li med rätt css klass", foundItems.length);

    foundItems.forEach(item => {
        item.style.color = "#ff0000";
        item.style.fontWeight = "bold";
        item.style.fontFamily = "verdana";
    })
}


document.addEventListener("DOMContentLoaded", initApp);
divDemo.addEventListener("click", ()=> {
    console.log("Du klickade på min div");
    const heading = document.querySelector("h1");
    console.log(heading);
    heading.style.color = "#e78787ff";
    heading.style.backgroundColor = "#86eca0ff"
    heading.innerText += "!!!!";

});