const projects = [
    {
        id: "admin",
        title: "Inventory Management Admin Panel",
        desc: "Web-based admin panel developed independently using Laravel for product inventory management and business monitoring. The application provides an interactive dashboard and product management system to help administrators organize and manage product data efficiently.",
        thumb: "assets/img/admin-3.png",
        images: ["assets/img/admin-1.png", "assets/img/admin-2.png", "assets/img/admin-3.png", "assets/img/admin-4.png"],
        tech: "Laravel, MySQL, Bootstrap, Tailwind CSS, HTML, JavaScript",
        features: [
            "Dashboard displaying total users, total product asset value, and total products",
            "Product management with full CRUD functionality",
            "Product information management including product name, price, stock, and store data",
            "Responsive and modern user interface design"
        ],
        repo: "https://github.com/disyansr/laravel-admin-panel"
    },
    {
        id: "coffee",
        title: "CoffeeCount – Coffee Shop Cashier System",
        desc: "Team-based web application developed using Java, JSP/Servlet, Maven, and MySQL to support coffee shop operational and sales transaction management. The system was designed to replace manual transaction recording processes and improve efficiency, accuracy, and data organization in daily operations.",
        thumb: "assets/img/coffee-2.png",
        images: ["assets/img/coffee-1.png", "assets/img/coffee-2.png", "assets/img/coffee-3.png", "assets/img/coffee-4.png", "assets/img/coffee-5.png"],
        tech: "Java, JSP/Servlet, Maven, MySQL",
        contribution: [
            "Developed menu search functionality",
            "Implemented add, edit, and delete menu features",
            "Developed transaction list display for manager role",
            "Assisted in system interface implementation"
        ],
        features: [
            "User authentication with role-based access (Manager and Cashier)",
            "Menu management system including add, edit, delete, and search functionality",
            "Sales transaction management with automatic total calculation",
            "Transaction data storage using a relational database",
            "Sales reporting and transaction monitoring for managers",
            "Responsive web-based cashier interface"
        ],
        repo: "https://github.com/disyansr/CoffeeCount"
    },
    {
        id: "love",
        title: "Love Calculator",
        desc: "Interactive web-based mini application developed for entertainment purposes, allowing users to calculate a random compatibility score between two names. The application features a responsive user interface, animated visual effects, and dynamic result generation using JavaScript.",
        thumb: "assets/img/love-calc-1.png",
        images: ["assets/img/love-calc-1.png", "assets/img/love-calc-2.png"],
        tech: "HTML, CSS, JavaScript",
        features: [
            "Random compatibility score generation",
            "Dynamic compatibility result and message display",
            "Interactive and responsive user interface",
            "Animated gradient background and hover effects",
            "Compatibility meaning guide based on score percentage",
            "Form validation for empty input fields"
        ],
        repo: "https://github.com/disyansr/love-calculator",
        demo: "https://disyansr.github.io/love-calculator/"
    },
    {
        id: "temp",
        title: "Temperature Converter",
        desc: "Interactive web-based temperature conversion application developed using JavaScript to convert temperatures between Celsius and Fahrenheit units. The application provides real-time conversion results, conversion formulas, input validation, and interactive UI animations to improve user experience.",
        thumb: "assets/img/temp-conv-1.png",
        images: ["assets/img/temp-conv-1.png", "assets/img/temp-conv-2.png"],
        tech: "HTML, CSS, JavaScript",
        features: [
            "Temperature conversion between Celsius and Fahrenheit",
            "Reverse conversion functionality",
            "Automatic conversion formula display",
            "Input validation with toast notifications",
            "Responsive and interactive user interface",
            "Animated transition and flip effects",
            "Reset functionality with fade animation"
        ],
        repo: "https://github.com/revou-fundamental-course/03-feb-25-disyansr",
        demo: "https://revou-fundamental-course.github.io/03-feb-25-disyansr/"
    }
];

// GENERATE GRID
const grid = document.getElementById('project-grid');
projects.forEach((proj, idx) => {
    grid.innerHTML += `
        <div class="project-card group rounded overflow-hidden">
            <div class="relative h-56 md:h-64 overflow-hidden bg-black">
                <img src="${proj.thumb}" class="w-full h-full object-cover transition duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100">
                <div class="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center p-4">
                    <button onclick="openModal(${idx})" class="bg-[#800000] text-white text-[9px] font-bold tracking-widest px-8 py-3 rounded hover:bg-red-700 transition uppercase shadow-xl">VIEW DETAILS</button>
                </div>
            </div>
            <div class="p-6 md:p-8">
                <span class="text-[#800000] text-[8px] font-bold tracking-widest uppercase italic">0${idx+1} Project</span>
                <h3 class="text-base md:text-lg font-bold mt-2 mb-3 uppercase tracking-tight">${proj.title}</h3>
                <p class="text-gray-500 text-[11px] leading-relaxed line-clamp-2">${proj.desc}</p>
            </div>
        </div>
    `;
});

// NAVBAR MOBILE TOGGLE
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    menu.classList.toggle('hidden');
    menu.classList.toggle('flex');
    const isVisible = menu.classList.contains('flex');
    icon.setAttribute('data-lucide', isVisible ? 'x' : 'menu');
    lucide.createIcons();
}

// SCROLL SPY & NAVBAR SCROLL
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    const sections = document.querySelectorAll('.section-area');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    let current = "";
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        current = "contact";
    } else {
        sections.forEach(s => {
            if (window.pageYOffset >= s.offsetTop - 180) current = s.getAttribute('id');
        });
    }

    navLinks.forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('href') === `#${current}`) l.classList.add('active');
    });
});

// MODAL LOGIC
let currentIdx = 0, slideIdx = 0;

function openModal(idx) {
    currentIdx = idx; slideIdx = 0;
    const proj = projects[idx];
    document.getElementById('modal-title').innerText = proj.title;
    document.getElementById('modal-tech').innerText = proj.tech;
    document.getElementById('modal-desc').innerText = proj.desc;
    
    const contribBox = document.getElementById('contribution-box');
    const contribList = document.getElementById('modal-contribution');
    if(proj.contribution) {
        contribBox.classList.remove('hidden');
        contribList.innerHTML = proj.contribution.map(c => `<li><span class="text-maroon mr-2">•</span>${c}</li>`).join('');
    } else contribBox.classList.add('hidden');

    document.getElementById('modal-features').innerHTML = proj.features.map(f => `<li><span class="text-maroon mr-2">▹</span>${f}</li>`).join('');
    
    const links = document.getElementById('modal-links');
    links.innerHTML = `<a href="${proj.repo}" target="_blank" class="bg-white text-black px-6 py-2 rounded text-[9px] font-bold tracking-widest hover:bg-gray-300 transition uppercase">GITHUB</a>`;
    if(proj.demo) links.innerHTML += `<a href="${proj.demo}" target="_blank" class="border border-white/20 px-6 py-2 rounded text-[9px] font-bold tracking-widest hover:bg-white/5 transition uppercase">DEMO</a>`;

    updateSlide();
    document.getElementById('modal').classList.remove('hidden');
    document.getElementById('modal').classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function changeSlide(dir) {
    const proj = projects[currentIdx];
    slideIdx = (slideIdx + dir + proj.images.length) % proj.images.length;
    updateSlide();
}

function updateSlide() {
    const proj = projects[currentIdx];
    const img = document.getElementById('modal-img');
    img.style.opacity = 0.5;
    setTimeout(() => {
        img.src = proj.images[slideIdx];
        img.style.opacity = 1;
    }, 150);
    document.getElementById('slide-count').innerText = `${slideIdx + 1} / ${proj.images.length}`;
}

window.onclick = (e) => { if (e.target.id === 'modal') closeModal(); }