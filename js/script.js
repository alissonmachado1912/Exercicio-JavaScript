const numero = document.getElementById("numero");
const btn = document.getElementById("btn");
const emoji = ['⚪','⚫','🟡', '🐳', '🐟']
numero.style.fontSize = "100px";

btn.addEventListener("click", ()=>{
    numero.textContent = emoji[Math.floor(Math.random()*5)];
    clearInterval(auto);
});

 const auto = setInterval (() => {
    numero.textContent = emoji[Math.floor(Math.random()*5)];
}, 2000);

