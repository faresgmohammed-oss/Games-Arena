const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY + 150; // تعويض للـ navbar الثابت

  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      
      // إضافة border للسكشن الحالي
      sections.forEach(s => s.classList.remove("active-section"));
      sec.classList.add("active-section");

      // تعليم اللينك المناسب
      navLinks.forEach(link => link.classList.remove("active"));
      const id = "#" + sec.getAttribute("id");
      document.querySelector(`.nav-link[href="${id}"]`).classList.add("active");
    }
  });
}); 