import React, { useState, useEffect } from "react";
import "./StudentInfo.css"; // ✅ Import the CSS file

const StudentInfo = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const student = {
    name: "Alex Johnson",
    id: "STU-1023",
    course: "Web Development",
    email: "alex.johnson@example.com",
  };

  return (
    <div className="student-container">
      <div className="student-info">
        <h2>{student.name}</h2>
        <p>
          <strong>ID:</strong> {student.id}
        </p>
        <p>
          <strong>Course:</strong> {student.course}
        </p>
        <p>
          <strong>Email:</strong> {student.email}
        </p>
      </div>
    </div>
  );
};

export default StudentInfo;
