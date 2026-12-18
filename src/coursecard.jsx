function CourseCard ({ course, enrolled, onEnroll}) {
    return (
        <div className="card">
            <h3>{course.title}</h3>
            <p>{course.weeks} weeks. ₹{course.price}</p>
            <button diasable= {enrolled} onclick={() => onEnroll(course)}>
                {enrolled ? "enrolled" : "enrolled"}
            </button>
        </div>
    )
}
export default CourseCard;