let btn = document.querySelector("button");
let progress = document.querySelector(".inner");
let text = document.querySelector("#text");

let a = 0;

btn.addEventListener("click", function(){

    let ran = 50+Math.floor(Math.random()*50)

    let start = setInterval(function(){
        a++
        progress.style.width = `${a}%`;
        text.textContent = `${a}%`;
        console.log(a);
        btn.style.pointerEvents = "none";
    },ran);

    setTimeout(function(){
        clearInterval(start);
    },ran*100);
    
})