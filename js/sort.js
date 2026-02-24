const btn = document.getElementById("btn");

let ativo = false;
let auto;

btn.addEventListener("click", () => {

    if (ativo) {
        clearInterval(auto);
        ativo = false;
        return;
    }

    auto = setInterval(() => {

        const obj = document.createElement("div");

        obj.style.width = "100px";
        obj.style.height = "100px";
        obj.style.backgroundColor = "blue";
        obj.style.position = "absolute";

        let x = Math.random() * (window.innerWidth - 100);
        let y = Math.random() * (window.innerHeight - 100);

        obj.style.left = x + "px";
        obj.style.top = y + "px";

        document.body.appendChild(obj);

    }, 500);

    ativo = true;
});