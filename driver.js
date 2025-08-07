            // \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\Register in navbar\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
                document.addEventListener("DOMContentLoaded", function () {
                    const scrollButtonTopLeft = document.getElementById("scrollButtonTopLeft");

                    window.addEventListener("scroll", function () {
                    const scrollY = window.scrollY;
                    const screenHeight = window.innerHeight;

                    if (scrollY > screenHeight) {
                        scrollButtonTopLeft.classList.remove("opacity-0", "pointer-events-none");
                        scrollButtonTopLeft.classList.add("opacity-100", "pointer-events-auto");
                    } else {
                        scrollButtonTopLeft.classList.add("opacity-0", "pointer-events-none");
                        scrollButtonTopLeft.classList.remove("opacity-100", "pointer-events-auto");
                    }
                    });

                    scrollButtonTopLeft.addEventListener("click", function () {
                    alert("شما اسکرول کرده‌اید!");
                    });
                });

            
                // register in the bottom
                const btn = document.getElementById("scrollBtn");
                const formSection = document.querySelector("section");

                function checkScroll() {
                    const sectionBottom = formSection.getBoundingClientRect().bottom;
                    const isMobile = window.innerWidth < 640;

                    if (isMobile && sectionBottom < 0) {
                    btn.classList.add("fixed", "bottom-4", "left-4", "right-4", "z-50", "w-[92%]");
                    btn.classList.remove("relative", "w-full", "md:w-[18%]");
                    } else {
                    btn.classList.remove("fixed", "bottom-4", "left-4", "right-4", "z-50", "w-[92%]");
                    btn.classList.add("relative", "w-full", "md:w-[18%]");
                    }
                }

                window.addEventListener("scroll", checkScroll);
                window.addEventListener("resize", checkScroll);


             // --------------------------------------Swiper cards----------------------------------
                let currentIndex = 0;

                function updateDots() {
                    const dots = document.querySelectorAll(".dot");
                    dots.forEach((dot, i) => {
                        dot.classList.toggle("bg-orange-600", i === currentIndex);
                        dot.classList.toggle("bg-gray-400", i !== currentIndex);
                    });
                }

                function scrollCarousel(direction) {
                    const carousel = document.getElementById("carousel");
                    const totalSlides = carousel.children.length;

                    currentIndex = (currentIndex + direction + totalSlides) % totalSlides;

                    carousel.style.transform = `translateX(-${currentIndex * 100}%)`;

                    updateDots();
                }

                function goToSlide(index) {
                    const carousel = document.getElementById("carousel");
                    currentIndex = index;
                    carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
                    updateDots();
                }

                // Run once on page load
                window.addEventListener("load", updateDots);



                // =-------------------------------------------------Income part---------------------------------------------
                const slider = document.getElementById("myRange");
                const workTimeOutput = document.getElementById("workTime");
                const priceOutput = document.getElementById("priceOutput");
                const citySelect = document.getElementById("citySelect");

                const workTimes = {
                    1: "۴ ساعت",
                    2: "۸ ساعت",
                    3: "۱۲ ساعت"
                };

                const incomeData = {
                    tehran: [21732000, 43464000, 65196000],
                    karaj: [14900000, 29800000, 44700000],
                    mashhad: [13000000, 26000000, 39000000],
                    esfahan: [13600000, 27200000, 40800000],
                    shiraz: [14500000, 27000000, 40500000],
                    tabriz: [13500000, 34200000, 51300000],
                    ahvaz: [17100000, 37500000, 56000000],
                    qom: [14100000, 28200000, 42300000],
                };

                function updateSliderVisual() {
                    const val = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
                    slider.style.background = `linear-gradient(to right, #0345fc 0%, #03adfc ${val}%, #e5e7eb ${val}%, #e5e7eb 100%)`;
                }

                function updateIncome() {
                    const city = citySelect.value;
                    const level = parseInt(slider.value);
                    const income = incomeData[city][level - 1];

                    workTimeOutput.innerText = workTimes[level];
                    priceOutput.innerText = income.toLocaleString();
                    updateSliderVisual();
                }

                slider.addEventListener("input", updateIncome);
                citySelect.addEventListener("change", updateIncome);

                updateIncome();




        // \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\Picture change the size\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
                function updateImage() {
                    const img = document.getElementById('responsiveImage');
                    if (window.innerWidth < 768) {
                    img.src = 'assests3/15-3700452189.webp';
                    } else {
                    img.src = 'assests3/14-1810972458.webp';
                    }
                }

                updateImage();
                window.addEventListener('resize', updateImage);






                // \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\FAQ\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
                document.addEventListener("DOMContentLoaded", () => {
                    const detailsList = document.querySelectorAll("details");

                    detailsList.forEach((detail) => {
                    const content = detail.querySelector("p");

                    if (content) {
                        content.classList.add("content");

                        detail.addEventListener("toggle", () => {
                        if (detail.open) {

                            detailsList.forEach((el) => {
                            if (el !== detail) {
                                el.open = false;
                            }
                            });
                        }
                        });
                    }
                    });
                });