
    var sidemenu = document.getElementById("sidemenu");

    function openmenu(){
        sidemenu.style.right = "0";
    }
    function closemenu(){
        sidemenu.style.right = "-150px";
    }

const left = document.querySelector('.left');
const right = document.querySelector('.right');
const slider = document.querySelector('.slider');

let images = document.querySelectorAll('.image');

// CLONE first & last images
const firstClone = images[0].cloneNode(true);
const lastClone = images[images.length - 1].cloneNode(true);

firstClone.id = 'first-clone';
lastClone.id = 'last-clone';

slider.append(firstClone);
slider.prepend(lastClone);

// Re-select images after cloning
images = document.querySelectorAll('.image');

let slideIndex = 1;
const slideWidth = () => images[0].clientWidth;

// Initial position
slider.style.transform = `translateX(-${slideWidth() * slideIndex}px)`;

// Next
right.addEventListener('click', () => {
  if (slideIndex >= images.length - 1) return;
  slideIndex++;
  slider.style.transition = 'transform 0.5s ease-in-out';
  slider.style.transform = `translateX(-${slideWidth() * slideIndex}px)`;
});

// Previous
left.addEventListener('click', () => {
  if (slideIndex <= 0) return;
  slideIndex--;
  slider.style.transition = 'transform 0.5s ease-in-out';
  slider.style.transform = `translateX(-${slideWidth() * slideIndex}px)`;
});

// Loop fix
slider.addEventListener('transitionend', () => {
  if (images[slideIndex].id === 'first-clone') {
    slider.style.transition = 'none';
    slideIndex = 1;
    slider.style.transform = `translateX(-${slideWidth() * slideIndex}px)`;
  }

  if (images[slideIndex].id === 'last-clone') {
    slider.style.transition = 'none';
    slideIndex = images.length - 2;
    slider.style.transform = `translateX(-${slideWidth() * slideIndex}px)`;
  }
});

// Resize fix
window.addEventListener('resize', () => {
  slider.style.transition = 'none';
  slider.style.transform = `translateX(-${slideWidth() * slideIndex}px)`;
});

