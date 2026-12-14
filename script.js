const passwprdInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const passwordError = document.querySelector("#password-error");
const form = document.querySelector("#signup-form");

function validatePasswords(){
    const password = passwprdInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if(confirmPassword === ""){
        confirmPasswordInput.setCustomValidity("");
        confirmPasswordInput.classList.remove("mismatch");
        passwordError.textContent = "";
        return;
    }
    if(password !== confirmPassword){
        confirmPasswordInput.setCustomValidity("passwords do not match");
        confirmPasswordInput.classList.add("mismatch");
        passwordError.textContent = "* Passwords do not match";
    }else{
        confirmPasswordInput.setCustomValidity("");
        confirmPasswordInput.classList.remove("mismatch");
        passwordError.textContent = "";
    }
}

passwprdInput.addEventListener("input", validatePasswords);
confirmPasswordInput.addEventListener("input", validatePasswords);

form.addEventListener("submit", (e) =>{
    validatePasswords();
    if(!form.checkValidity()){
        e.preventDefault();
    }
})
