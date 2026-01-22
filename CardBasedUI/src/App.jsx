import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const courses = [
    {
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and modern frameworks.",
      duration: "12 Weeks",
    },
    {
      title: "Machine Learning",
      description: "Understand ML algorithms and real-world applications.",
      duration: "10 Weeks",
    },
    {
      title: "Data Structures",
      description: "Master problem solving and algorithmic thinking.",
      duration: "8 Weeks",
    },
    {
      title: "Cloud Computing",
      description: "Explore cloud platforms and deployment models.",
      duration: "6 Weeks",
    },
  ];

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">
        <h2 className="mb-4 text-center">
          Course Catalog
        </h2>

        <div className="row g-4">
          {courses.map((course, index) => (
            <div className="col-sm-6 col-lg-3" key={index}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{course.title}</h5>
                  <p className="card-text text-muted">
                    {course.description}
                  </p>
                </div>

                <div className="card-footer bg-white">
                  <span className="badge bg-primary">
                    {course.duration}
                  </span>
                  <button className="btn btn-sm btn-outline-primary float-end">
                    Enroll
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
