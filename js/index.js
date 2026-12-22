// BOTÓN "VOLVER ARRIBA"
// Se muestra cuando desparece la portada de la pantalla

(() => {

    const backUp = document.querySelector (`.Back-Up`);
    const cover = document.querySelector (`.Cover`);

    const observerHandler = ([entry]) => {

        // si la portada es visible, se oculta el botón
        if (entry.isIntersecting) {
            backUp.classList.remove("isActive");
        } 

        // cuando la portada desparece, aparece el botón
    
        else {
            backUp.classList.add("isActive");
        }    
    }
    // el observador se activa solo si identifica la portada en pantalla
   const observer = new IntersectionObserver (observerHandler);
    observer.observe(cover);
})()
    
    