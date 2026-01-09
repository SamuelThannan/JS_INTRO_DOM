const firstNameInput = document.querySelector("#firstName");
const saveButton = document.querySelector("#save");
const displayContainer = document.querySelector("#displayName");
const form = document.querySelector("#message-form");


const initApp = () => {

}

const updateUI = (event) => {
    event.preventDefault();
    const firstName = firstNameInput.value ;
    console.log(firstName);
    displayContainer.innerText = firstName;
    firstNameInput.value = "";
};

document.addEventListener("DOMContentLoaded", initApp);
//saveButton.addEventListener("click", updateUI);
form.addEventListener("submit", updateUI);