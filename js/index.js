const BackUp = document.querySelector (`.Back-Up`)
console.log (BackUp)

window.addEventListener("scroll", () => {

    if (window.scrollY > 1500) {

        BackUp.classList.add("IsActive");

    } 
    
    else {

        BackUp.classList.remove("IsActive");
    }    

})   