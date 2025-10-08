const courses = [
  { id: 1, title: "HTML Basics", description: "Learn the foundations of HTML and how to build your first webpage." },
  { id: 2, title: "CSS Styling", description: "Master CSS to design beautiful and responsive layouts." },
  { id: 3, title: "JavaScript 101", description: "Understand JavaScript fundamentals and make your website interactive." }
];

const container = document.getElementById("courses-container");

if (container) {
  courses.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("course-card");
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <button onclick="viewCourse(${course.id})">View Course</button>
    `;
    container.appendChild(card);
  });
}

function viewCourse(id) {
  window.location.href = `course.html?id=${id}`;
}

