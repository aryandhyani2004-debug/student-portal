import React from "react";

export default function Attendance() {
  // Dummy attendance data
  const attendance = [
    { date: "2025-09-01", status: "Present" },
    { date: "2025-09-02", status: "Absent" },
    { date: "2025-09-03", status: "Present" },
    { date: "2025-09-04", status: "Present" },
    { date: "2025-09-05", status: "Present" },
  ];
  return (
    <div className="bg-white rounded shadow p-4 mb-6">
      <h2 className="text-xl font-semibold mb-2">Attendance</h2>
      <table className="w-full text-left border">
        <thead>
          <tr>
            <th className="border px-2 py-1">Date</th>
            <th className="border px-2 py-1">Status</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((row, idx) => (
            <tr key={idx}>
              <td className="border px-2 py-1">{row.date}</td>
              <td
                className={
                  "border px-2 py-1 " +
                  (row.status === "Present" ? "text-green-600" : "text-red-600")
                }
              >
                {row.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
