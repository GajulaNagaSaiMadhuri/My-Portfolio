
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
/* =================================
   WEEK 3 - FETCH GITHUB REPOSITORIES
================================= */

// GitHub API URL
const githubAPI =
    "https://api.github.com/users/GajulaNagaSaiMadhuri/repos";

// Select repository container
const reposContainer =
    document.querySelector("#repos-container");

// Fetch repositories
async function fetchRepositories() {

    try {

        reposContainer.innerHTML = "<p>Loading repositories...</p>";

        // Send API request
        const response = await fetch(githubAPI);

        // Check response
        if (!response.ok) {
            throw new Error("Failed to fetch repositories");
        }

        // Convert response into JSON
        const repositories = await response.json();

        // Display repositories
        displayRepositories(repositories);

    } catch (error) {

        reposContainer.innerHTML =
            "<p>Unable to load repositories. Please try again later.</p>";

        console.error(error);

    }

}


// Display repository cards
// Display repository cards
function displayRepositories(repositories) {

    reposContainer.innerHTML = "";

    // Custom descriptions for repositories without descriptions
    const fallbackDescriptions = {

        "Continuous-Biometric-Authenticator":
            "A project focused on continuous biometric authentication and user verification.",

        "Nutrition-advice":
            "A nutrition-focused application designed to provide helpful food and dietary guidance."

    };

    repositories.forEach(function(repo) {

        const repoCard = document.createElement("article");

        repoCard.classList.add("repo-card");

        const description =
            repo.description ||
            fallbackDescriptions[repo.name] ||
            "A software development project available on GitHub.";

        repoCard.innerHTML = `
            <h3>${repo.name}</h3>

            <p>${description}</p>

            <p>Language: ${repo.language || "Not specified"}</p>

            <a href="${repo.html_url}"
               target="_blank"
               rel="noopener noreferrer">
               View Repository ↗
            </a>
        `;

        reposContainer.appendChild(repoCard);

    });

}
// Start fetching repositories
fetchRepositories();
// DARK / LIGHT MODE TOGGLE

const themeToggle = document.querySelector("#theme-toggle");

// Get saved theme
const savedTheme = localStorage.getItem("theme");

// Apply saved theme when page loads
if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "🌙";
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
} else {
    document.body.classList.remove("light");
    themeToggle.textContent = "☀️";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
}

// Toggle theme when button is clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    localStorage.setItem("theme", isLight ? "light" : "dark");

    themeToggle.textContent = isLight ? "🌙" : "☀️";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );

});