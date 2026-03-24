import React from "react";
import { Link } from "react-router-dom";

function Dashboard({ students }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-4xl">
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">Paid Students Dashboard</h1>
        {students.length === 0 ? (
          <p className="text-center text-gray-500">No fees recorded yet.</p>
        ) : (
          <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-4 py-2">#</th>
                <th className="border px-4 py-2">Name</th>
                <th className="border px-4 py-2">Class</th>
                <th className="border px-4 py-2">Paid</th>
                <th className="border px-4 py-2">Total Fee</th>
                <th className="border px-4 py-2">Due</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s,i)=>(
                <tr key={i} className="text-center">
                  <td className="border px-4 py-2">{i+1}</td>
                  <td className="border px-4 py-2">{s.name}</td>
                  <td className="border px-4 py-2">{s.cls}</td>
                  <td className="border px-4 py-2">₹{s.paid}</td>
                  <td className="border px-4 py-2">₹{s.totalFee}</td>
                  <td className="border px-4 py-2">₹{s.totalFee - s.paid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="mt-4 text-center">
          <Link to="/" className="text-blue-500 hover:underline">Back to Fee Form</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;