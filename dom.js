const root = document.querySelector("#root");
const button = document.querySelector("#change-heading");
const resetButton = document.querySelector("#reset-heading");


function initApp(){
    console.log("Startar dom");
    createDOM();
};


function createDOM(){
    const heading = document.createElement("h3");
    const headingContent = document.createTextNode("Titta det funkar fortfarande!");
    heading.appendChild(headingContent);
    root.appendChild(heading);
}



const updateHeading = () => {
    const heading = document.querySelector("h3");
    heading.classList.add("important");
}

document.addEventListener("DOMContentLoaded", initApp);
button.addEventListener("click", updateHeading);
resetButton.addEventListener("click", () =>{
    const heading = document.querySelector("h3");
    heading.classList.remove("important");
});