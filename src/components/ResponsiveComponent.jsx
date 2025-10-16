import React, { useState, useEffect } from "react";
import "./App.css"; // for styling

function ResponsiveComponent() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const student = {
    name: "Sathvika",
    id: "22A91A05E7",
    branch: "CSE",
    year: "3rd Year",
  };

  return (
    <div className={`student-container ${isMobile ? "vertical" : "horizontal"}`}>
      <div className="student-item"><strong>Name:</strong> {student.name}</div>
      <div className="student-item"><strong>ID:</strong> {student.id}</div>
      <div className="student-item"><strong>Branch:</strong> {student.branch}</div>
      <div className="student-item"><strong>Year:</strong> {student.year}</div>
    </div>
  );
}

export default ResponsiveComponent;
