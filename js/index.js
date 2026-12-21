// BOTÓN "VOLVER ARRIBA"
// Se muestra al bajar 1500px y se oculta al volver a la cabecera

(() => {

    const backUp = document.querySelector (`.Back-Up`)

    // "scroll" se activa cada vez que la persona desliza la página
    window.addEventListener("scroll", () => {

        // "scrollY" muestra los px que se ha desplazado la página desde arriba
        if (window.scrollY > 1500) {
        backUp.classList.add("isActive");
        } 
    
        else {
        backUp.classList.remove("isActive");
        }    
    })
})()
    
    