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

let x = 0;
let y = 0;

setInterval(() => {

    if (x == 0) {
        x = 200;
        y = 500;
    } 
    else {
        x = 0;
        y = 0;
    }

    cursor.style.right = x + "px";
    cursor.style.bottom = y + "px";

}, 1000)