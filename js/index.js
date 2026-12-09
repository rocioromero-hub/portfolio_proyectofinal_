const buttonup = document.querySelector (`.Button-up`)
console.log (buttonup)

window.addEventListener ("scroll", () =>{
   if (scrollY = 300) {
    buttonup.classList.add (`isActive`)
   }

   else{
    buttonup.classList.remove (`isActive`)
   }
})