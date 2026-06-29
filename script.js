const button = document.getElementById("partyBtn");
const container = document.getElementById("confetti-container");

button.addEventListener("click", () => {

    for(let i = 0; i < 150; i++){

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
        `hsl(${Math.random()*360},100%,50%)`;

        confetti.style.animationDuration =
        (Math.random()*3 + 2) + "s";

        confetti.style.opacity = Math.random();

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        },5000);
    }

    alert("🎂 Get Ready For The Birthday Party! 🎉");
});