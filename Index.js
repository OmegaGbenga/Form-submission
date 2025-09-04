const form = document.querySelector("form");
const firstname = document.querySelector("#firstname");
const lastname = document.querySelector("#lastname");
const email = document.querySelector(".email");
const general = document.querySelector("#general");
const request = document.querySelector("#request");
const consent = document.querySelector(".consent input");
const submit = document.querySelector("button");
const error = document.querySelectorAll(".error")



let emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,3}$/;

function validateEmail() {
    if (email.value.trim() === "") {
        error[2].style.display = "block";
    } else if (!emailPattern.test(email.value.trim())) {
        error[2].style.display = "block";
    } else {
        error[2].style.display = "none";
    }
}


form.addEventListener("submit", function (e){
    e.preventDefault();

    if(firstname.value.trim()===""){
    error[0].style.display="block"
} else{
     error[0].style.display=""
    }
      if(lastname.value.trim()===""){
        error[1].style.display="block"
    }else{
        error[1].style.display=""
    }
    if(!request.checked  && !general.checked){
        error[3].style.display="block"
    }else{
         error[3].style.display=""
    }

    if(!consent.checked ){
        error[4].style.display="block"
    } else{
         error[4].style.display="none"
    }

    validateEmail();
    let isValid=true;

if(isValid==true){
    alert("Form was submitted successfully");
        form.reset();
    
}
}) 







