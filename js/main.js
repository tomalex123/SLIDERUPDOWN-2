const sliderParent = document.querySelector(".offer__slider"); // main parent of slider
  // taking all required elements
  const slides = document.querySelectorAll(".offer__slide"); // slides
  const prevBtn = document.querySelector(".offer__slider-prev"); // buttons
  const nextBtn = document.querySelector(".offer__slider-next"); // buttons
  const total = document.querySelector("#total"); // for showing total number of slides
  const current = document.querySelector("#current"); // for showing current slide number
  const slidesWrapper = document.querySelector(".offer__slider-wrapper"); // for hiding overflow
  const slidesInner = document.querySelector(".offer__slider-inner"); // for moving slides

  let slideIndex = 1; // for showing current slide
  let baseoffset = 0; // for moving slides
  const wrapperWidth = parseFloat(window.getComputedStyle(slidesWrapper).width); // getting width of slidesWrapper with px

  // slider NEW version START

  // setting current and total numbers
  setCurrentAndTotal(total, slides.length);
  setCurrentAndTotal(current, slideIndex);

  // setting required styles
  slidesWrapper.style.overflow = "hidden";
  slidesInner.style.cssText = `
    width: ${100 * slides.length}%;
    display: flex;
    transition: 0.5s all ease;
    `;

  slides.forEach((slide) => (slide.style.width = wrapperWidth)); // setting width for each slide

  // creating dot elements
  sliderParent.style.position = "relative";
  const dotsWrapper = document.createElement("ul");
  dotsWrapper.classList.add("dots__wrapper");

  const dots = [];

  sliderParent.append(dotsWrapper);

  // creating dots based on number of slides
  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement("li");
    dot.classList.add("dot");
    dot.setAttribute("data-slide-to", i + 1);
    if (i == 0) {
      dot.classList.add("active__dot");
    }
    dotsWrapper.append(dot);
    dots.push(dot);
  }

  //Next button handler — advance one slide (wrap to first at end)
  nextBtn.addEventListener("click", () => {
    if (baseoffset == wrapperWidth * (slides.length - 1)) {
      baseoffset = 0; // first slide
    } else {
      baseoffset += wrapperWidth;
    }
    mathCurrentAndTotal("next"); // updating current slide number (slideIndex = 1 → baseoffset = 0 → translateX(0) → first slide visible)
    setCurrentAndTotal(current, slideIndex); // обновления счётчика
    setSliderTransform(); // функция показа нужного слайда
    setActiveDot(); // setting active dot
  });

  //Prev button handler — go back one slide (wrap to last from first)
  prevBtn.addEventListener("click", () => {
    if (baseoffset == 0) {
      baseoffset = wrapperWidth * (slides.length - 1); // last slide
    } else {
      baseoffset -= wrapperWidth;
    }
    mathCurrentAndTotal("prev"); // updating current slide number (slideIndex = 1 → baseoffset = 0 → translateX(0) → first slide visible)
    setCurrentAndTotal(current, slideIndex); // обновления счётчика
    setSliderTransform(); // функция показа нужного слайда
    setActiveDot(); // setting active dot
  });

  // activate dots
  dots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      const slideTo = parseInt(e.target.dataset.slideTo);
      slideIndex = slideTo;
      baseoffset = wrapperWidth * (slideTo - 1);
      setSliderTransform();
      setActiveDot();
      setCurrentAndTotal(current, slideIndex);
    });
  });

  // function setting current numbers of slideIndex
  function mathCurrentAndTotal(state) {
    switch (state) {
      case "next":
        if (slideIndex == slides.length) {
          slideIndex = 1;
        } else {
          ++slideIndex;
        }
        break;
      case "prev":
        if (slideIndex == 1) {
          slideIndex = slides.length;
        } else {
          --slideIndex;
        }
        break;
      default:
        console.log("ERROR");
        break;
    }
  }

  function setCurrentAndTotal(block, index) {
    // обновления счётчика
    if (slides.length < 10) {
      block.textContent = `0${index}`;
    } else {
      block.textContent = index;
    }
  }

  // remove - add active__dot
  function setActiveDot() {
    dots.forEach((dot) => dot.classList.remove("active__dot"));
    dots[slideIndex - 1].classList.add("active__dot");
  }

  // функция показа нужного слайда
  function setSliderTransform() {
    slidesInner.style.transform = `translateX(-${baseoffset}px)`;
  }

  //alert("Slider works!");