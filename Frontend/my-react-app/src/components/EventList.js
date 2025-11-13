import React, { useEffect, useState } from "react";

function EventList() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ name: "", date: "" });
  const [searchName, setSearchName] = useState("");
  const [applyData, setApplyData] = useState({ eventId: "", name: "", email: "" });
  const [showApplyForm, setShowApplyForm] = useState(false);

  const fetchEvents = async () => {
    try {
      const res = await fetch("http://localhost:2000/events");
      const data = await res.json();
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching events:", err);
      setEvents([]);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleEventSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.date) return alert("Please fill all fields");

    await fetch("http://localhost:2000/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ name: "", date: "" });
    fetchEvents();
  };

  const handleSearch = async () => {
    if (!searchName) {
      fetchEvents();
      return;
    }

    try {
      const res = await fetch("http://localhost:2000/events");
      const data = await res.json();

      const filtered = data.filter((e) =>
        e.name.toLowerCase().startsWith(searchName.toLowerCase())
      );

      setEvents(filtered);
    } catch (err) {
      console.error("Search failed:", err);
      setEvents([]);
    }
  };

  const openApplyForm = (eventId) => {
    setApplyData({ eventId, name: "", email: "" });
    setShowApplyForm(true);
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!applyData.name || !applyData.email) return alert("Fill name and email");

    const res = await fetch("http://localhost:2000/registrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(applyData),
    });

    if (res.ok) {
      alert("Successfully Applied!");
      setShowApplyForm(false);
    } else {
      alert("Failed to Apply");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🎉 Event Manager</h2>

      {/* 🔍 Search */}
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Enter starting alphabet"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={fetchEvents} style={{ marginLeft: "10px" }}>
          Reset
        </button>
      </div>

      {/* 📌 Event List */}
      <h3>All Events</h3>
      <ul>
        {Array.isArray(events) && events.length > 0 ? (
          events.map((e) => (
            <li key={e.id}>
              {e.name} - {e.date}
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => openApplyForm(e.id)}
              >
                Apply
              </button>
            </li>
          ))
        ) : (
          <li>No events found</li>
        )}
      </ul>

      {/* 📝 Add New Event */}
      <h3 style={{ marginTop: "20px" }}>Add New Event</h3>
      <form onSubmit={handleEventSubmit} style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Event Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <button type="submit">Add Event</button>
      </form>

      {/* ✅ Apply Form Modal */}
      {showApplyForm && (
        <div style={{ border: "1px solid #000", padding: "20px", marginTop: "20px" }}>
          <h3>Apply for Event ID: {applyData.eventId}</h3>
          <form onSubmit={handleApplySubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={applyData.name}
              onChange={(e) => setApplyData({ ...applyData, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your Email"
              value={applyData.email}
              onChange={(e) => setApplyData({ ...applyData, email: e.target.value })}
            />
            <button type="submit">Submit Application</button>
            <button type="button" onClick={() => setShowApplyForm(false)} style={{ marginLeft: "10px" }}>
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default EventList;
