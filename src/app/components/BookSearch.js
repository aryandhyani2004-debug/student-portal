import React from "react";

export default function BookSearch() {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState([]);
  // Dummy book data
  const books = [
    { title: "Mathematics Notes", author: "Prof. A" },
    { title: "English Grammar", author: "Prof. B" },
    { title: "Science Experiments", author: "Prof. C" },
    { title: "History of India", author: "Prof. D" },
    { title: "Computer Basics", author: "Prof. E" },
  ];
  function handleSearch(e) {
    setQuery(e.target.value);
    setResults(
      books.filter(
        (book) =>
          book.title.toLowerCase().includes(e.target.value.toLowerCase()) ||
          book.author.toLowerCase().includes(e.target.value.toLowerCase())
      )
    );
  }
  return (
    <div className="bg-white rounded shadow p-4 mb-6">
      <h2 className="text-xl font-semibold mb-2">Search Books & Notes</h2>
      <input
        className="border rounded px-2 py-1 w-full mb-2"
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search by title or author..."
      />
      <ul>
        {results.length === 0 && query ? (
          <li className="text-gray-400">No results found.</li>
        ) : (
          results.map((book, idx) => (
            <li key={idx} className="mb-1">
              <span className="font-semibold">{book.title}</span>{" "}
              <span className="text-gray-600">by {book.author}</span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
