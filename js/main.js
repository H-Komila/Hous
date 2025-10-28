const menuBtn = document.getElementById('menu-btn');

// chap va o‘ng ro‘yxatlarni birlashtiramiz
const leftList = document.querySelector('.nav__list.left').cloneNode(true);
const rightList = document.querySelector('.nav__list.right').cloneNode(true);

const mobileMenu = document.createElement('ul');
mobileMenu.className = 'nav__list mobile';

leftList.querySelectorAll('li').forEach(li => mobileMenu.appendChild(li));
rightList.querySelectorAll('li').forEach(li => mobileMenu.appendChild(li));

document.querySelector('.nav__container').appendChild(mobileMenu);

// menyu bosilganda ishlaydi
menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  mobileMenu.classList.toggle('show');
});




const slides = document.querySelectorAll(".slide");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  let currentIndex = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  function prevSlideFunc() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  }

  // Tugma bosilganda
  nextBtn.addEventListener("click", () => {
    nextSlide();
    restartInterval();
  });

  prevBtn.addEventListener("click", () => {
    prevSlideFunc();
    restartInterval();
  });

  // Avtomatik slayd
  function startSlide() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function restartInterval() {
    clearInterval(slideInterval);
    startSlide();
  }

  startSlide();




  const items = document.querySelectorAll('.content__item');
    const img = document.querySelector('.content__img');

    items.forEach(item => {
      item.addEventListener('click', () => {
        const newSrc = item.getAttribute('data-img');
        img.style.opacity = '0';
        setTimeout(() => {
          img.src = newSrc;
          img.style.opacity = '1';
        }, 300);
      });
    });