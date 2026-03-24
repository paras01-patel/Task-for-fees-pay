import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function FeeForm({ students, setStudents }) {
  const [name, setName] = useState("");
  const [cls, setCls] = useState("");
  const [paid, setPaid] = useState("");
  const navigate = useNavigate();

  const classes = [
    { name: "Class 1", fee: 500 },
    { name: "Class 2", fee: 800 },
    { name: "Class 3", fee: 1000 },
    { name: "Class 4", fee: 1200 },
    { name: "Class 5", fee: 1500 },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !cls || !paid) { alert("Fill all fields!"); return; }
    const totalFee = classes.find(c => c.name === cls).fee;
    setStudents([...students, { name, cls, paid: parseInt(paid), totalFee }]);
    setName(""); setCls(""); setPaid("");
    alert("Fee recorded successfully!");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">Pay Student Fee</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Student Name" value={name} onChange={e=>setName(e.target.value)}
                 className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"/>
                 <br />
          <select value={cls} onChange={e=>setCls(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400">
            <option value="">-- Select Class --</option>
            {classes.map((c,i)=><option key={i} value={c.name}>{c.name} (₹{c.fee})</option>)} 
          </select>
          <input type="number" placeholder="Amount Paid" value={paid} onChange={e=>setPaid(e.target.value)}
                 className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"/>
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors">Submit Fee</button>
          <button type="button" onClick={()=>navigate("/login")}
                  className="w-full mt-2 bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition-colors">Login to Dashboard</button>
        </form>
      </div>
    </div>
  );
}

export default FeeForm;