// Navbar burger menu
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const iconBurger = document.getElementById("icon-burger");
const iconClose = document.getElementById("icon-close");

menuBtn.addEventListener("click", () =>{
    mobileMenu.classList.toggle("hidden");
    iconBurger.classList.toggle("hidden");
    iconClose.classList.toggle("hidden");
});



// Swiper
    function switchTab(index) {
                const tabs = document.querySelectorAll('.tab-description');
                const icons = document.querySelectorAll('.tab-icon');

                tabs.forEach((tab, i) => {
                tab.classList.toggle('hidden', i !== index);
                tab.classList.toggle('block', i === index);
                });

                icons.forEach((icon, i) => {
                icon.classList.toggle('border-blue-500', i === index);
                });
            }

            // Eac 10 seconds changing cards
            let currentTab = 0;
            const totalTabs = document.querySelectorAll('.tab-description').length;

            setInterval(() => {
                currentTab = (currentTab + 1) % totalTabs;
                switchTab(currentTab);
            }, 10000);





