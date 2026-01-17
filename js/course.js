const title = document.getElementById("course-title");
const desc = document.getElementById("course-desc");
const saveBtn = document.getElementById("save-course");

const course = JSON.parse(localStorage.getItem("selectedCourse"));

if (course) {
    title.textContent = course.name;
    desc.textContent = course.description;
}

saveBtn.addEventListener("click", () => {
    localStorage.setItem("savedCourse", JSON.stringify(course));
    alert("Course saved!");
});
