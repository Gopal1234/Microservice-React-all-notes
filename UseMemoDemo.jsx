import React, { useState, useMemo } from "react";

const users = [
  { id: 1, name: "King Khan", role: "Trainer" },
  { id: 2, name: "kamal hasan", role: "Developer" },
  { id: 3, name: "Shiva", role: "Designer" },
  { id: 4, name: "Vijay", role: "Developer" },
  { id: 5, name: "rajanikant", role: "Manager" },
  // Imagine thousands of records here...
];

function App() {
  const [search, setSearch] = useState("");

  // Memoize the filtered result
  const filteredUser = useMemo(() => {
    console.log("Filtering users...");
    return users.find((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div>
      <h2>useMemo Search Example</h2>
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Show only the matched name */}
      {filteredUser ? (
        <p>{filteredUser.name}</p>
      ) : (
        <p>No user found</p>
      )}
    </div>
  );
}

export default App;
