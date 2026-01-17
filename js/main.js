// --- Пример курсов ---
const courses = [
    { id: 1, title: 'HTML & CSS', description: 'Learn web design from scratch.' },
    { id: 2, title: 'JavaScript Basics', description: 'Learn programming with JS.' },
    { id: 3, title: 'Python for Beginners', description: 'Start coding in Python.' },
    { id: 4, title: 'React.js', description: 'Build modern web apps.' },
    { id: 5, title: 'Data Science', description: 'Learn data analysis with Python.' },
];

// --- Вывод курсов на странице courses.html ---
function renderCourses(list) {
    const container = document.getElementById('courses-list');
    if (!container) return;
    container.innerHTML = '';
    list.forEach(course => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <button onclick="openCourse(${course.id})">View Course</button>
        `;
        container.appendChild(card);
    });
}

function openCourse(id) {
    localStorage.setItem('courseId', id);
    window.location.href = 'course.html';
}

// --- Поиск курсов ---
function searchCourses() {
    const input = document.getElementById('search');
    if (!input) return;
    const term = input.value.toLowerCase();
    const filtered = courses.filter(c => c.title.toLowerCase().includes(term));
    renderCourses(filtered);
}

// --- При загрузке courses.html ---
if (document.getElementById('courses-list')) {
    renderCourses(courses);
    const searchInput = document.getElementById('search');
    searchInput.addEventListener('input', searchCourses);
}

// --- Страница course.html ---
if (document.getElementById('course-detail')) {
    const id = localStorage.getItem('courseId');
    const course = courses.find(c => c.id == id);
    const container = document.getElementById('course-detail');
    if (course) {
        container.innerHTML = `
            <h2>${course.title}</h2>
            <p>${course.description}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin vehicula metus ac sapien ullamcorper, vel sagittis erat feugiat. Sed fermentum justo ut justo posuere, non pharetra orci gravida. Vivamus nec velit sed odio tristique fermentum.</p>
            <p>More details about the course content, lessons, and projects. This text makes the page longer to appear substantial.</p>
            <p>Enroll now to start learning!</p>
        `;
    }
}
