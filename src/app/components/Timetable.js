export default function Timetable() {
  // Dummy timetable data
  const timetable = [
    { day: "Monday", subject: "Math", time: "9:00 - 10:00" },
    { day: "Monday", subject: "English", time: "10:15 - 11:15" },
    { day: "Tuesday", subject: "Science", time: "9:00 - 10:00" },
    { day: "Wednesday", subject: "History", time: "9:00 - 10:00" },
    { day: "Thursday", subject: "Computer", time: "9:00 - 10:00" },
    { day: "Friday", subject: "Sports", time: "9:00 - 10:00" },
  ];
  return (
    <div className="bg-white rounded shadow p-4 mb-6">
      <h2 className="text-xl font-semibold mb-2">Time Table</h2>
      <table className="w-full text-left border">
        <thead>
          <tr>
            <th className="border px-2 py-1">Day</th>
            <th className="border px-2 py-1">Subject</th>
            <th className="border px-2 py-1">Time</th>
          </tr>
        </thead>
        <tbody>
          {timetable.map((row, idx) => (
            <tr key={idx}>
              <td className="border px-2 py-1">{row.day}</td>
              <td className="border px-2 py-1">{row.subject}</td>
              <td className="border px-2 py-1">{row.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
