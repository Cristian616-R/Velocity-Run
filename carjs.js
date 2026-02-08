document.addEventListener("DOMContentLoaded", () => {
    let carruselPrincial = new Carrusel(
        document.querySelector(".carrusel")
    );
    carruselPrincial.init();
});

class Carrusel {
    contendor = null;
    track = null;
    items = [];

    currentItem = 1;
    direction = 1;

    timeInSeconds = 3;
    timerId = null;

    rightButton = null;
    leftButton = null;

    constructor(contenedor) {
        this.contendor = contenedor;
        this.track = this.contendor.querySelector(".carrusel-track");
        this.items = [...this.track.querySelectorAll(".carrusel-item")];

        const firstClone = this.items[0].cloneNode(true);
        const lastClone = this.items[this.items.length - 1].cloneNode(true);
        firstClone.classList.add("clone");
        lastClone.classList.add("clone");


        this.track.insertBefore(lastClone, this.items[0]);
        this.track.appendChild(firstClone);


        this.items = [...this.track.querySelectorAll(".carrusel-item")];

    
        this.track.style.transition = "none";

        this.moveTo(this.currentItem);
    }

    init() {
        this.generateUX();
        this.tick();
    }

    generateUX() {
        this.rightButton = document.createElement("button");
        this.leftButton = document.createElement("button");

        this.rightButton.classList.add("carrusel_right");
        this.leftButton.classList.add("carrusel_left");

        this.rightButton.textContent = ">";
        this.leftButton.textContent = "<";

        this.rightButton.addEventListener("click", () => {
            this.moveToDirection(1);
        });

        this.leftButton.addEventListener("click", () => {
            this.moveToDirection(-1);
        });

        this.contendor.appendChild(this.rightButton);
        this.contendor.appendChild(this.leftButton);
        this.track.style.transition = "none";
        this.moveTo(this.currentItem);

    // Activar transición después
        setTimeout(() => {
            this.track.style.transition = "transform 0.5s ease-in-out";
        }, 50);
    }

    moveToDirection(dir) {
        clearTimeout(this.timerId);
        this.direction = dir;
        this.moveToNext();
        this.tick();
    }

    tick() {
        this.timerId = setTimeout(() => {
            this.moveToNext();
            this.tick();
        }, this.timeInSeconds * 1000);
    }

    moveToNext() {
        let nextIndex = this.currentItem + this.direction;

       
        this.moveTo(nextIndex);

       
        if (this.items[nextIndex].classList.contains("clone")) {
         
            if (nextIndex === this.items.length - 1) {
                this.currentItem = 1;
            } else if (nextIndex === 0) {
                this.currentItem = this.items.length - 2; 
            }

           
            this.moveTo(this.currentItem);
        } else {
            this.currentItem = nextIndex;
        }
    }

    moveTo(index) {
        this.track.style.transform = `translateX(-${index * 100}vw)`;
    }
}