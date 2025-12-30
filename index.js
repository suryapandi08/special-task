/// drop down
const dropdowns = document.querySelectorAll('.dropdown');

// Close all except selected
function closeOthers(current) {
  dropdowns.forEach(d => {
    if (d !== current) d.classList.remove('open');
  });
}

dropdowns.forEach(drop => {
  const trigger = drop.querySelector('a');

  trigger.addEventListener('click', (e) => {
    const isMobile = window.matchMedia("(max-width: 900px)").matches;

    if (isMobile || trigger.getAttribute("href") === "#") {
      e.preventDefault();
      drop.classList.toggle('open');
      closeOthers(drop);
    }
  });
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
  dropdowns.forEach(drop => {
    if (!drop.contains(e.target)) {
      drop.classList.remove("open");
    }
  });
});




//slider
let index = 0;
const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slide").length;

function showSlide(i) {
  index = (i + totalSlides) % totalSlides;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(() => {
  showSlide(index + 1);
}, 3000);

document.querySelector(".prev").onclick = () => showSlide(index - 1);
document.querySelector(".next").onclick = () => showSlide(index + 1);


// rise


(function(){
  const carousel = document.getElementById('carousel');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  function getScrollAmount() {
    const firstCard = carousel.querySelector('.carousel-card');
    if (!firstCard) return carousel.clientWidth; // fallback

    const cardRect = firstCard.getBoundingClientRect();
    const carouselRect = carousel.getBoundingClientRect();

    // gap between cards from computed style
    const style = getComputedStyle(carousel);
    const gap = parseFloat(style.gap || style.columnGap || 0);

    // card width (includes padding+content+border) + gap
    return Math.round(cardRect.width + (isNaN(gap) ? 0 : gap));
  }

  // click handlers
  nextBtn.addEventListener('click', () => {
    const amount = getScrollAmount();
    carousel.scrollLeft += amount;
  });

  prevBtn.addEventListener('click', () => {
    const amount = getScrollAmount();
    carousel.scrollLeft -= amount;
  });

  // Optional: keyboard support (left/right)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
  });

  // Optional: disable buttons when at edges
  function updateButtons() {
    prevBtn.disabled = carousel.scrollLeft <= 0;
    nextBtn.disabled = Math.ceil(carousel.scrollLeft + carousel.clientWidth) >= carousel.scrollWidth;
    prevBtn.style.opacity = prevBtn.disabled ? '0.4' : '1';
    nextBtn.style.opacity = nextBtn.disabled ? '0.4' : '1';
  }
  carousel.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', updateButtons);
  updateButtons();
})();


// faq

 const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    item.querySelector(".faq-question").addEventListener("click", () => {
      
      // Close other open items
      faqItems.forEach(i => {
        if (i !== item) i.classList.remove("active");
      });

      // Toggle current item
      item.classList.toggle("active");
    });
  });



  // contact form


  const awrForm = document.getElementById("awrContactForm");
const awrSuccess = document.getElementById("awrSuccessMsg");

awrForm.addEventListener("submit", function (e) {
    e.preventDefault();

    awrSuccess.style.display = "block";
    awrForm.reset();

    setTimeout(() => {
        awrSuccess.style.display = "none";
    }, 4000);
});
