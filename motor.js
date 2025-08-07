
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
                tehran: [18400000, 36800000, 55200000],
                karaj: [11200000, 22400000, 33600000],
                mashhad: [11200000, 22400000, 33600000],
                esfahan: [11200000, 22400000, 33600000],
                shiraz: [11200000, 22400000, 33600000],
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

// ------------------------------------------------------------------------------------------------------------------------------


            // ------------------------------register button hide------------------------------------
            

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
                    alert("!");
                    });
                });



            // -----------------------------------------------------FAQ ------------------------------------------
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


            // Image change the size
            function updateImage() {
                const img = document.getElementById('responsiveImage');
                if (window.innerWidth < 768) {
                img.src = 'assests3/Frame-38352-2350767706.jpg';
                } else {
                img.src = 'assests3/Frame-38352 (1)-793230533.jpg';
                }
            }

            updateImage();
            window.addEventListener('resize', updateImage);