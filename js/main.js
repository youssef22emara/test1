let lastScroll = 0;
const sidebar = document.querySelector('.scholars-sidebar');
if (sidebar) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > lastScroll && currentScroll > 100) {
            // نزول: اخفاء
            sidebar.classList.add('hide-sidebar');
        } else {
            // صعود: اظهار
            sidebar.classList.remove('hide-sidebar');
        }
        lastScroll = currentScroll;
    });
}

// قائمة الهاتف
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks") || document.querySelector(".nav-links");
const icon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

