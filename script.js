// Sample projects data
let projects = [
    {
        id: 1,
        name: "E-Commerce Website",
        student: "Alice Johnson",
        category: "web",
        description: "A full-stack e-commerce platform with user authentication, product catalog, shopping cart, and payment integration.",
        image: "",
        link: "https://github.com/alice/ecommerce",
        technologies: ["React", "Node.js", "MongoDB", "Express"]
    },
    {
        id: 2,
        name: "Fitness Tracker App",
        student: "Bob Smith",
        category: "mobile",
        description: "A mobile application for tracking workouts, nutrition, and fitness goals with progress visualization.",
        image: "",
        link: "https://github.com/bob/fitness-tracker",
        technologies: ["React Native", "Firebase", "Redux"]
    },
    {
        id: 3,
        name: "Image Recognition System",
        student: "Carol Davis",
        category: "ai",
        description: "Machine learning model for image classification and object detection using convolutional neural networks.",
        image: "",
        link: "https://github.com/carol/image-recognition",
        technologies: ["Python", "TensorFlow", "OpenCV", "Keras"]
    },
    {
        id: 4,
        name: "Space Adventure Game",
        student: "David Wilson",
        category: "game",
        description: "A 2D space shooter game with multiple levels, power-ups, and enemy AI.",
        image: "",
        link: "https://github.com/david/space-game",
        technologies: ["Unity", "C#", "Blender"]
    }
];

// DOM Elements
const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const projectForm = document.getElementById('projectForm');
const projectModal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.querySelector('.close');

// Initialize the gallery
function initGallery() {
    displayProjects(projects);
    setupEventListeners();
    loadProjectsFromStorage();
}

// Display projects in the grid
function displayProjects(projectsToDisplay) {
    projectsGrid.innerHTML = '';
    
    if (projectsToDisplay.length === 0) {
        projectsGrid.innerHTML = `
            <div class="no-projects" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #6c757d; margin-bottom: 1rem;"></i>
                <h3>No projects found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    projectsToDisplay.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

// Create project card element
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('data-category', project.category);
    
    const imageContent = project.image 
        ? `<img src="${project.image}" alt="${project.name}" class="project-image">`
        : `<div class="project-image"><i class="fas fa-laptop-code"></i></div>`;
    
    card.innerHTML = `
        ${imageContent}
        <div class="project-content">
            <h3>${project.name}</h3>
            <div class="student-name">by ${project.student}</div>
            <p class="project-description">${project.description}</p>
            <div class="technologies">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <span class="project-category">${getCategoryName(project.category)}</span>
        </div>
    `;
    
    card.addEventListener('click', () => openProjectModal(project));
    return card;
}

// Get category display name
function getCategoryName(category) {
    const categories = {
        'web': 'Web Development',
        'mobile': 'Mobile Apps',
        'ai': 'AI/ML',
        'game': 'Game Development',
        'other': 'Other'
    };
    return categories[category] || 'Other';
}

// Open project modal
function openProjectModal(project) {
    const imageContent = project.image 
        ? `<img src="${project.image}" alt="${project.name}" class="modal-image">`
        : `<div class="modal-image"><i class="fas fa-laptop-code"></i></div>`;
    
    const linkButton = project.link 
        ? `<a href="${project.link}" target="_blank" class="modal-link">View Project <i class="fas fa-external-link-alt"></i></a>`
        : '';
    
    modalContent.innerHTML = `
        ${imageContent}
        <h2 class="modal-title">${project.name}</h2>
        <div class="modal-student">by ${project.student}</div>
        <p class="modal-description">${project.description}</p>
        <div class="modal-technologies">
            ${project.technologies.map(tech => `<span class="modal-tech-tag">${tech}</span>`).join('')}
        </div>
        ${linkButton}
    `;
    
    projectModal.style.display = 'block';
}

// Filter projects by category
function filterProjects(category) {
    const filteredProjects = category === 'all' 
        ? projects 
        : projects.filter(project => project.category === category);
    displayProjects(filteredProjects);
}

// Search projects
function searchProjects(query) {
    const filteredProjects = projects.filter(project => 
        project.name.toLowerCase().includes(query.toLowerCase()) ||
        project.student.toLowerCase().includes(query.toLowerCase()) ||
        project.description.toLowerCase().includes(query.toLowerCase()) ||
        project.technologies.some(tech => tech.toLowerCase().includes(query.toLowerCase()))
    );
    displayProjects(filteredProjects);
}

// Add new project
function addProject(event) {
    event.preventDefault();
    
    const newProject = {
        id: Date.now(),
        name: document.getElementById('projectName').value,
        student: document.getElementById('studentName').value,
        category: document.getElementById('projectCategory').value,
        description: document.getElementById('projectDescription').value,
        image: document.getElementById('projectImage').value,
        link: document.getElementById('projectLink').value,
        technologies: document.getElementById('technologies').value
            .split(',')
            .map(tech => tech.trim())
            .filter(tech => tech !== '')
    };
    
    projects.unshift(newProject);
    displayProjects(projects);
    saveProjectsToStorage();
    projectForm.reset();
    
    // Show success message
    showNotification('Project added successfully!');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Save projects to localStorage
function saveProjectsToStorage() {
    localStorage.setItem('studentProjects', JSON.stringify(projects));
}

// Load projects from localStorage
function loadProjectsFromStorage() {
    const savedProjects = localStorage.getItem('studentProjects');
    if (savedProjects) {
        projects = JSON.parse(savedProjects);
        displayProjects(projects);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterProjects(button.dataset.filter);
        });
    });
    
    // Search input
    searchInput.addEventListener('input', (e) => {
        searchProjects(e.target.value);
    });
    
    // Project form
    projectForm.addEventListener('submit', addProject);
    
    // Modal close
    closeModal.addEventListener('click', () => {
        projectModal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.style.display = 'none';
        }
    });
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize the gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', initGallery);