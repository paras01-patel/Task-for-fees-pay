import React, { useState } from "react";
import { Routes, Route } from "react-router-dom"; // no BrowserRouter here
import FeeForm from "./FeeForm";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {
  const [students, setStudents] = useState([]);

  return (
    <Routes>
      <Route path="/" element={<FeeForm students={students} setStudents={setStudents} />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard students={students} />} />
    </Routes>
  );
}

export default App;