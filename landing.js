let indexSlide = 0;
const totalSlide = 3;

function tampilkanSlide(index) {
    for (let i = 0; i < totalSlide; i++) {
        document.getElementById("slide-" + i).classList.add("hidden");
        document.getElementById("dot-" + i).classList.remove("dot-active");
    }

    document.getElementById("slide-" + index).classList.remove("hidden");
    document.getElementById("dot-" + index).classList.add("dot-active");
}

for (let i = 0; i < totalSlide; i++) {
    document.getElementById("dot-" + i).addEventListener("click", function () {
        indexSlide = i;
        tampilkanSlide(indexSlide);
    });
}

setInterval(function () {
    indexSlide = (indexSlide + 1) % totalSlide;
    tampilkanSlide(indexSlide);
}, 3000);