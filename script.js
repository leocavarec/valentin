const btn = document.querySelector(".btn-ouvre");

btn.addEventListener("click", () => {
    document.body.classList.add("fade-out"); // si tu fais la transition
    setTimeout(() => {
        window.location.href = "valentin.html"; // redirection
    }, 600); // durée de la transition
});


const message = document.querySelector(".container");

btn.addEventListener("click", () => {
    // Ajoute la classe show pour fade-in
    message.classList.add("show");

    // Option 1 : reste sur la même page
    // Option 2 : fade-out et changement de page après 1s
    setTimeout(() => {
        window.location.href = "valentin.html"; // redirection après fade
    }, 1000); // 1s = durée de la transition
});


