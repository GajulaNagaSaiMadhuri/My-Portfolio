
// MOBILE HAMBURGER MENU

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

// Open and close menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu when a navigation link is clicked
document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

console.log("JavaScript connected successfully!");

/* =================================
   WEEK 2 - DYNAMIC PROJECT CARDS
================================= */

// Store project information in an array

const projects = [

    {
        title: "AI Nutrition Advisor",

        description: "A full-stack AI-powered application offering personalized nutrition advice, food analysis, calorie tracking and meal planning.",

        tags: ["React", "Node.js", "Express", "Gemini AI"],

        link: "https://github.com/GajulaNagaSaiMadhuri/Nutrition-advice"
    },

    {
        title: "House Hunt",

        description: "A rental property website designed to help users browse available rental homes through a clean, responsive interface.",

        tags: ["HTML", "CSS", "Bootstrap"],

        link: "https://github.com/GajulaNagaSaiMadhuri/House-Hunt"
    },

    {
        title: "Continuous Biometric Authenticator",

        description: "A face-based authentication system using computer vision techniques for continuous user verification.",

        tags: ["Python", "OpenCV", "Flask", "SQLite"],

        link: "https://github.com/GajulaNagaSaiMadhuri/Continuous-Biometric-Authenticator-Updated"
    },

    {
        title: "AI Reel Recommendation Agent",

        description: "An AI-powered recommendation project that identifies student interests from reel interactions and suggests relevant technology content.",

        tags: ["JavaScript", "AI"],

        link: "https://github.com/GajulaNagaSaiMadhuri/AI-Reel-Recomendation-Agent"
    },

    {
        title: "Personal Portfolio Website",

        description: "A responsive personal portfolio showcasing my education, technical skills, projects and professional journey as a Computer Science student.",

        tags: ["HTML5", "CSS3", "Flexbox", "Responsive Design"],

        link: "https://github.com/GajulaNagaSaiMadhuri/My-Portfolio"
    }

];


// Select project container

const projectContainer =
    document.querySelector("#project-container");


// Function to display projects

function renderProjects(projectList) {

    projectContainer.innerHTML = "";

    projectList.forEach(function(project) {

        const tagsHTML = project.tags.map(function(tag) {
            return `<span>${tag}</span>`;
        }).join("");

        const projectHTML = `
            <article class="project-card">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tags">
                    ${tagsHTML}
                </div>

                <a href="${project.link}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="project-link">
                   View Project ↗
                </a>

            </article>
        `;

        projectContainer.innerHTML += projectHTML;

    });

}


// Display all projects initially

renderProjects(projects);


// PROJECT FILTER FUNCTIONALITY

const filterButtons =
    document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const filter = button.dataset.filter;

        let filteredProjects;

        if (filter === "all") {

            filteredProjects = projects;

        } else if (filter === "HTML/CSS") {

            filteredProjects = projects.filter(function(project) {

                return project.tags.some(function(tag) {
                    return ["HTML", "CSS", "HTML5", "CSS3", "Bootstrap"].includes(tag);
                });

            });

        } else {

            filteredProjects = projects.filter(function(project) {

                return project.tags.includes(filter);

            });

        }

        // Update displayed projects

        renderProjects(filteredProjects);

        // Highlight active button

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});

console.log("Dynamic projects loaded successfully!");
