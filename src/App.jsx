import { useState } from "react";
import CourseCard from "./coursecard";
import Cart from "./Card";

const courses = [
  { id: 1, title: "React Basics", weeks: 4, price: 499 },
  { id: 2, title: "JavaScript ES6", weeks: 3, price: 399 },
  { id: 3, title: "Node.js", weeks: 6, price: 699 },
];

function App() {
  const [cart, setCart] = useState([]);

  const enroll = (course) => {
    if (!cart.some((item) => item.id === course.id)) {
      setCart([...cart, course]);
    }
  };

  return (
    <div>
      <h1>Course Catalogue</h1>
      {courses.map((c) => (
        <CourseCard
          key={c.id}
          course={c}
          enrolled={cart.some((item) => item.id === c.id)}
          onEnroll={enroll}
        />
      ))}
      <Cart items={cart} />
    </div>
  );
}

export default App;
