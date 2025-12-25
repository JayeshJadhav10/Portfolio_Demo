// Animation for typing effect
var typed = new Typed('.typing', {
    strings: ['Web Developer', 'Java Developer', 'Freelancer'],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

//  ASIDE TOGGLE
const nav = document.querySelector(".nav"),
    navList = nav.querySelectorAll("li"),
    totalNavList = navList.length,
    allSection = document.querySelectorAll(".section"),
    totalSection = allSection.length;
for (let i = 0; i < totalNavList; i++) {
    const a = navList[i].querySelector("a");
    a.addEventListener("click", function (e) {
        e.preventDefault();
        // remove back section class
        for (let j = 0; j < totalSection; j++) {
            const navA = navList[j].querySelector("a");
            if (navA && navA.classList.contains("active")) {
                allSection[j].classList.add("back-section");
            }
            if (navA) navA.classList.remove("active");
        }
        this.classList.add("active");
        showSection(this);
    });
}
function showSection(element) {
    for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.remove("active");
    }
    const target = element.getAttribute("href").split("#")[1];
    document.querySelector("#" + target).classList.add("active");
}

// Ensure .hire-me links (outside the aside nav) activate the right section
const hireMeBtns = document.querySelectorAll(".hire-me");
hireMeBtns.forEach(btn => {
    btn.addEventListener("click", function (e) {
        e.preventDefault();
        const href = this.getAttribute("href");
        if (!href) return;
        const id = href.split("#")[1];
        const navAnchor = nav.querySelector('a[href="#' + id + '"]');
        if (navAnchor) {
            nav.querySelectorAll('a').forEach(a => a.classList.remove('active'));
            navAnchor.classList.add('active');
        }
        showSection(this);
    });
});