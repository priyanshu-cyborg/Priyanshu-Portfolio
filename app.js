// --- Mobile Navigation ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
}

// Close mobile menu when clicking a link
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (hamburger) hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Scroll Reveal Animation ---
const fadeElements = document.querySelectorAll('.fade-in');
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeElements.forEach(el => fadeObserver.observe(el));

// --- GitHub API Integration ---
// Fallback data in case API fails or rate limit exceeded
const fallbackProjects = [
    {
        name: "Agro_Tech_Python_Project",
        description: "Smart Farming Advisor system leveraging AI and Machine Learning to provide actionable insights for agriculture.",
        topics: ["python", "ai", "machine-learning"],
        html_url: "https://github.com/priyanshu-cyborg/Agro_Tech_Python_Project"
    },
    {
        name: "FACE-DETECTION",
        description: "Real-time Face Detection using OpenCV with a modern Web Interface and live status updates.",
        topics: ["html", "opencv", "computer-vision"],
        html_url: "https://github.com/priyanshu-cyborg/FACE-DETECTION"
    },
    {
        name: "Cognifyz_Data_Analyst_Internship",
        description: "Extensive Exploratory Data Analysis (EDA) on restaurant data, identifying popular cuisines, pricing trends, and customer ratings.",
        topics: ["data-analysis", "eda", "python"],
        html_url: "https://github.com/priyanshu-cyborg/Cognifyz_Data_Analyst_Internship"
    },
    {
        name: "RAG_PIPELINE",
        description: "A Retrieval-Augmented Generation (RAG) pipeline for efficient information retrieval and context-aware responses.",
        topics: ["python", "rag", "llm"],
        html_url: "https://github.com/priyanshu-cyborg/RAG_PIPELINE"
    }
];

// Highlighted repos to prioritize showing
const targetRepos = [
    "Agro_Tech_Python_Project",
    "FACE-DETECTION",
    "Cognifyz_Data_Analyst_Internship",
    "RAG_PIPELINE",
    "EDA-ON-CRYPTO-DATASET",
    "EDA-ON-IRIS-DATASET"
];

async function fetchProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return; // Exit if container has been replaced with static HTML

    try {
        const response = await fetch('https://api.github.com/users/priyanshu-cyborg/repos?sort=updated&per_page=100');
        if (!response.ok) throw new Error('API Rate limit or network error');

        const repos = await response.json();

        // Filter out config repos and sort targeting highlighted ones
        let validRepos = repos.filter(repo => !repo.fork && repo.name !== 'priyanshu-cyborg');

        // Sort to bring target repos to the top
        validRepos.sort((a, b) => {
            let aIdx = targetRepos.indexOf(a.name);
            let bIdx = targetRepos.indexOf(b.name);
            aIdx = aIdx === -1 ? 99 : aIdx;
            bIdx = bIdx === -1 ? 99 : bIdx;
            return aIdx - bIdx;
        });

        // Display top 4-6 projects
        displayProjects(validRepos.slice(0, 6));

    } catch (error) {
        console.warn('Failed to fetch from GitHub API, using fallback data.', error);
        displayProjects(fallbackProjects);
    }
}

function displayProjects(projects) {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';

    projects.forEach((repo, index) => {
        // Format description
        let desc = repo.description || "A technical project showcasing skills in Data Science and Software Engineering.";
        if (desc.length > 120) desc = desc.substring(0, 117) + '...';

        // Generate language/topic tags
        let tagsHtml = '';
        if (repo.language) {
            tagsHtml += `<span class="tag">${repo.language}</span>`;
        }
        if (repo.topics && repo.topics.length > 0) {
            // Take up to 2 topics to keep it clean
            repo.topics.slice(0, 2).forEach(topic => {
                tagsHtml += `<span class="tag">${topic}</span>`;
            });
        }

        // Ensure at least one tag if empty
        if (!tagsHtml) {
            tagsHtml = `<span class="tag">Python</span><span class="tag">Data</span>`;
        }

        // Format Name (replace dashes and underscores with spaces for readability)
        let friendlyName = repo.name.replace(/[-_]/g, ' ');

        const cardHtml = `
            <div class="project-card fade-in" style="transition-delay: ${index * 100}ms">
                <h3 class="project-title">${friendlyName}</h3>
                <p class="project-desc">${desc}</p>
                <div class="project-tags">
                    ${tagsHtml}
                </div>
                <div class="project-links">
                    <a href="${repo.html_url}" target="_blank">View on GitHub <i class="fas fa-external-link-alt"></i></a>
                </div>
            </div>
        `;

        container.insertAdjacentHTML('beforeend', cardHtml);
    });

    // Re-initialize observer for dynamically added elements
    document.querySelectorAll('.project-card.fade-in').forEach(el => fadeObserver.observe(el));
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchProjects();
});
