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