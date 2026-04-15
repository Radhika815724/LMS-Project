// Sample course data
const courses = [
    {
        id: 1,
        title: "Introduction to JavaScript",
        image: "https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=JS",
        description: "Learn the basics of JavaScript programming.",
        books: [
            { title: "Eloquent JavaScript", description: "A modern introduction to programming" },
            { title: "JavaScript: The Good Parts", description: "Essential concepts for web development" },
            { title: "You Don't Know JS", description: "Deep dive into JavaScript mechanics" }
        ],
        lessons: [
            {
                title: "What is JavaScript?",
                content: "JavaScript is a programming language that enables interactive web pages. It is an essential part of web applications."
            },
            {
                title: "Variables and Data Types",
                content: "Variables store data values. JavaScript has different data types like strings, numbers, booleans, etc."
            },
            {
                title: "Functions",
                content: "Functions are blocks of code designed to perform a particular task. They are executed when 'called'."
            }
        ]
    },
    {
        id: 2,
        title: "HTML and CSS Fundamentals",
        image: "https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=HTML+CSS",
        description: "Build the structure and style of web pages.",
        books: [
            { title: "CSS Secrets", description: "Better solutions to everyday web design problems" },
            { title: "HTML & CSS Design", description: "From Concept to Creation" },
            { title: "Responsive Web Design", description: "Building responsive experiences" }
        ],
        lessons: [
            {
                title: "HTML Basics",
                content: "HTML is the standard markup language for creating web pages. It describes the structure of a web page."
            },
            {
                title: "CSS Styling",
                content: "CSS is used to describe the presentation of a document written in HTML. It controls layout, colors, fonts."
            },
            {
                title: "Responsive Design",
                content: "Responsive design makes web pages look good on all devices. Use media queries and flexible layouts."
            }
        ]
    },
    {
        id: 3,
        title: "Python for Beginners",
        image: "https://via.placeholder.com/300x200/45B7D1/FFFFFF?text=Python",
        description: "Start your journey into Python programming.",
        books: [
            { title: "Python Crash Course", description: "A practical hands-on introduction" },
            { title: "Automate the Boring Stuff", description: "Practical programming for total beginners" },
            { title: "Learning Python", description: "Comprehensive guide to the language" }
        ],
        lessons: [
            {
                title: "Getting Started with Python",
                content: "Python is a high-level programming language known for its simplicity and readability."
            },
            {
                title: "Basic Syntax",
                content: "Learn about Python's syntax, including indentation, comments, and basic statements."
            },
            {
                title: "Data Structures",
                content: "Explore lists, tuples, dictionaries, and sets in Python."
            }
        ]
    },
    {
        id: 4,
        title: "React.js Fundamentals",
        image: "https://via.placeholder.com/300x200/61DAFB/FFFFFF?text=React",
        description: "Master React and build interactive web applications.",
        books: [
            { title: "Learning React", description: "A hands-on guide to building web applications" },
            { title: "React Hooks in Action", description: "Master React Hooks for modern development" },
            { title: "Pro React", description: "Advanced techniques for building scalable apps" }
        ],
        lessons: [
            {
                title: "Introduction to React",
                content: "React is a JavaScript library for building user interfaces with a component-based architecture."
            },
            {
                title: "Components and Props",
                content: "Learn how to create reusable components and pass data through props."
            },
            {
                title: "State and Lifecycle",
                content: "Understand React state management and component lifecycle methods."
            }
        ]
    },
    {
        id: 5,
        title: "Database Design & SQL",
        image: "https://via.placeholder.com/300x200/336791/FFFFFF?text=SQL",
        description: "Learn database design principles and SQL queries.",
        books: [
            { title: "SQL Performance Explained", description: "Optimize your database queries" },
            { title: "Database Design", description: "Principles and best practices" },
            { title: "Learning SQL", description: "Generate, manipulate, and retrieve data" }
        ],
        lessons: [
            {
                title: "Database Basics",
                content: "Understand relational databases and how to design efficient data structures."
            },
            {
                title: "SQL Queries",
                content: "Learn SELECT, INSERT, UPDATE, and DELETE statements to manipulate data."
            },
            {
                title: "Advanced SQL",
                content: "Master joins, subqueries, and complex query optimization techniques."
            }
        ]
    },
    {
        id: 6,
        title: "Web Development Advanced",
        image: "https://via.placeholder.com/300x200/F16529/FFFFFF?text=Web+Dev",
        description: "Advanced techniques for professional web development.",
        books: [
            { title: "Web Performance in Action", description: "Build fast and efficient web apps" },
            { title: "High Performance Browser Networking", description: "Understanding web performance" },
            { title: "The Art of Web API Design", description: "Building scalable APIs" }
        ],
        lessons: [
            {
                title: "Performance Optimization",
                content: "Learn techniques to optimize website speed and performance."
            },
            {
                title: "Security Best Practices",
                content: "Implement security measures to protect your web applications."
            },
            {
                title: "Deployment & DevOps",
                content: "Deploy applications to production and manage infrastructure."
            }
        ]
    }
];

// Check if user is logged in
function checkLogin() {
    const user = localStorage.getItem('user');
    const rememberMe = localStorage.getItem('rememberMe');
    if (user && rememberMe === 'true') {
        showHome();
    } else {
        showLogin();
    }
}

// Show login form
function showLogin() {
    document.getElementById('login-section').style.display = 'flex';
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('navbar').style.display = 'none';
}

// Show home page
function showHome() {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('home-section').style.display = 'block';
    document.getElementById('navbar').style.display = 'block';
    updateHeroStats();
    displayCourses();
}

// Display courses
function displayCourses() {
    const coursesList = document.getElementById('courses-list');
    const completedCourses = JSON.parse(localStorage.getItem('completedCourses')) || [];
    coursesList.innerHTML = '';
    courses.forEach(course => {
        const isCompleted = completedCourses.includes(course.id);
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.onclick = () => window.location.href = `course.html?courseId=${course.id}`;
        courseCard.innerHTML = `
            <img src="${course.image}" alt="${course.title}" class="course-image">
            <div class="course-info">
                <h3 class="course-title">${course.title} ${isCompleted ? '<span style="color: green;">✓</span>' : ''}</h3>
                <p class="course-description">${course.description}</p>
            </div>
        `;
        coursesList.appendChild(courseCard);
    });
}

// Update hero stats
function updateHeroStats() {
    const user = localStorage.getItem('user');
    const completedCourses = JSON.parse(localStorage.getItem('completedCourses')) || [];
    const totalLessons = courses.reduce((sum, course) => sum + course.lessons.length, 0);
    const lastLogin = localStorage.getItem('lastLogin') || new Date().getTime();
    const daysSinceStart = Math.floor((new Date().getTime() - parseInt(lastLogin)) / (1000 * 60 * 60 * 24)) + 1;
    
    document.getElementById('welcome-user').textContent = `Welcome back, ${user}!`;
    document.getElementById('courses-completed').textContent = completedCourses.length;
    document.getElementById('total-lessons').textContent = totalLessons;
    document.getElementById('learning-streak').textContent = daysSinceStart;
}

// Display course-specific books
function displayCourseBooks(courseId) {
    const course = courses.find(c => c.id === courseId);
    const courseBooksContainer = document.getElementById('course-books');
    
    if (!course || !course.books) return;
    
    courseBooksContainer.innerHTML = '';
    const booksGrid = document.createElement('div');
    booksGrid.className = 'course-books-list';
    
    course.books.forEach(book => {
        const bookItem = document.createElement('div');
        bookItem.className = 'course-book-item';
        bookItem.innerHTML = `
            <h4 class="course-book-title">${book.title}</h4>
            <p class="course-book-desc">${book.description}</p>
        `;
        booksGrid.appendChild(bookItem);
    });
    
    courseBooksContainer.appendChild(booksGrid);
}

// Handle login
document.getElementById('login-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const rememberMe = document.getElementById('remember-me').checked;
    if (username) {
        localStorage.setItem('user', username);
        localStorage.setItem('rememberMe', rememberMe);
        showHome();
    }
});

// Logout
document.getElementById('logout-link')?.addEventListener('click', function() {
    localStorage.removeItem('user');
    localStorage.removeItem('rememberMe');
    localStorage.removeItem('completedCourses');
    location.reload();
});

// For course page
function loadCourse() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('courseId'));
    const course = courses.find(c => c.id === courseId);
    if (course) {
        const courseDetails = document.getElementById('course-details');
        courseDetails.innerHTML = `
            <h2>${course.title}</h2>
            <p>${course.description}</p>
        `;
        const lessonsList = document.getElementById('lessons-list');
        lessonsList.innerHTML = '';
        course.lessons.forEach((lesson, index) => {
            const lessonCard = document.createElement('div');
            lessonCard.className = 'lesson-card';
            lessonCard.innerHTML = `
                <h3 class="lesson-title">${lesson.title}</h3>
                <p class="lesson-content">${lesson.content}</p>
            `;
            lessonsList.appendChild(lessonCard);
        });
        // Display course-specific books
        displayCourseBooks(courseId);
        // Mark as completed when viewing
        const completedCourses = JSON.parse(localStorage.getItem('completedCourses')) || [];
        if (!completedCourses.includes(courseId)) {
            completedCourses.push(courseId);
            localStorage.setItem('completedCourses', JSON.stringify(completedCourses));
        }
    }
}

// Initialize
if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
    checkLogin();
} else if (window.location.pathname.endsWith('course.html')) {
    loadCourse();
}