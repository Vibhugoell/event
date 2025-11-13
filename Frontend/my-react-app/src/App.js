import React, { useState } from "react";
import Signup from "./components/signup";
import Login from "./components/login";
import EventList from "./components/EventList";

function App() {
  const [page, setPage] = useState("login");

  return (
    <div style={{ textAlign: "center", fontFamily: "Poppins, sans-serif" }}>
      <h1>College Event Management</h1>
      <div>
        <button onClick={() => setPage("login")}>Login</button>
        <button onClick={() => setPage("signup")}>Signup</button>
        <button onClick={() => setPage("events")}>Events</button>
      </div>

      {page === "login" && <Login />}
      {page === "signup" && <Signup />}
      {page === "events" && <EventList />}
    </div>
  );
}

export default App;
