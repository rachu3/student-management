import React, { useState } from "react";

function Students() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [usn, setUsn] = useState("");

  function addStudent() {

    if (!name || !usn) {
      alert("Enter all details");
      return;
    }

    const newStudent = {
      name: name,
      usn: usn
    };

    setStudents([...students, newStudent]);

    setName("");
    setUsn("");
  }

  return (
    <div>
      <h2>Student Management</h2>

      <input
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="USN"
        value={usn}
        onChange={(e) => setUsn(e.target.value)}
      />

      <button onClick={addStudent}>
        Add Student
      </button>

      {students.map((student, index) => (
        <p key={index}>
          {student.name} - {student.usn}
        </p>
      ))}

    </div>
  );
}

export default Students;
