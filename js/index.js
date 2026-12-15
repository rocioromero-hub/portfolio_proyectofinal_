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

const ImgColor = document.querySelectorAll (`.Project`)
console.log (ImgColor)

ImgColor.forEach ((_, i) =>{

    ImgColor[i].addEventListener (`mouseout`, () =>{
        ImgColor[i].classList.remove (`isActive`)
    })

})

ImgColor.forEach ((_, i) =>{

    ImgColor[i].addEventListener (`mouseover`, () =>{
        ImgColor[i].classList.add (`isActive`)
    })

})

let cursor = document.querySelector(".About-cursor");
console.log (cursor)

// Variable ya que los valores no son estáticos; 
// el eje X (horizontal) comienza en 0, el eje Y (vertical) comienza en 0

let x = 0;
let y = 0;

setInterval(() => {

    //Si X (?) es igual a 0, el eje X se mueve 200 y el eje Y se mueve 500
    // === (COMPARACIÓN ESTRICTA -  rec)

    if (x === 0) {
        x = 515;
        y = 715;
    } 

    // Cuando llegan a 515 y 715, vuelven a su origen (0)

    else {
        x = 0;
        y = 0;
    }

    // (x+"px" ???)

    cursor.style.right = x + "px";
    cursor.style.bottom = y + "px";

    // La rapidez con la que el cursor se mueve

}, 1000)