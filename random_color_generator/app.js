let h1=document.querySelector("h1");
let btn=document.querySelector("#generate-btn");
let colorDisplay=document.querySelector("#color-display");

btn.addEventListener("click", function(){
    let randomColor=generateRandomColor();
    colorDisplay.style.backgroundColor=randomColor;
    colorDisplay.textContent=randomColor;
    h1.style.color=randomColor;
}
);

function generateRandomColor(){
    let r=Math.floor(Math.random()*256);
    let g=Math.floor(Math.random()*256);
    let b=Math.floor(Math.random()*256);
    return `rgb(${r},${g},${b})`;
}
