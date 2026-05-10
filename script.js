const form = document.querySelector('form')

function validateRequired(input){
    const group = input.parentElement
    const errorMessage = group.querySelector('.error-message')
    if(input.value.trim() === ''){

        group.classList.add('error')
        return false
    } else {
        group.classList.remove('error')
        return true;
    }
    
}

  function validateEmail(input) {
      const group = input.parentElement;
      const errorMessage = group.querySelector(".error-message");
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (input.value.trim() === "") {
          errorMessage.textContent = "Email cannot be empty";
          group.classList.add("error");
          return false;
      } else if (!emailPattern.test(input.value)) {
          errorMessage.textContent = "Looks like this is not an email";
          group.classList.add("error");
          return false;
      } else {
          group.classList.remove("error");
          return true;
      }
  }

form.addEventListener('submit', (e) => {
    e.preventDefault()
    const firstName = document.querySelector('#first-name')
    const lastName = document.querySelector('#last-name')
    const email = document.querySelector('#email')
    const password = document.querySelector('#password')
     const isFirstNameValid = validateRequired(firstName);
  const isLastNameValid = validateRequired(lastName);
  const isPasswordValid = validateRequired(password);
  const isEmailValid = validateEmail(email)
    if (!isFirstNameValid || !isLastNameValid || !isEmailValid || !isPasswordValid) {
      password.value = "";
  }
  
        
    
    
})