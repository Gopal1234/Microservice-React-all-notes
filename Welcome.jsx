import { useState } from "react";

const Welcome = () => {
  // State variables for name, password, and login status
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // Static login check
  const handleLogin = () => {
    if (name === "admin" && password === "1234") {
      setMessage(`Welcome, ${name}! Login successful `);
    } else {
      setMessage("Invalid credentials ");
    }
  };

  return (
    <div>
      <h2>Static Login</h2>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />
      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />
      <button onClick={handleLogin}>Login</button>
      <p>{message}</p>
    </div>
  );
};

export default Welcome;
