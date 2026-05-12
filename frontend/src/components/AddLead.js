import { useState } from "react";
import { createLead } from "../api";

function AddLead({ refreshLeads }) {
  const [showForm, setShowForm] =
    useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createLead({
      name,
      email,
      status: "new",
    });

    setName("");
    setEmail("");

    refreshLeads();

    setShowForm(false);
  };

  return (
    <div>
      <button
        onClick={() =>
          setShowForm(!showForm)
        }
        style={{
          padding: "10px 15px",
          background: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Add Lead
      </button>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: 10,
            border: "1px solid #ccc",
            padding: 15,
            background: "#f9f9f9",
          }}
        >
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            style={{
              display: "block",
              marginBottom: 10,
              padding: 8,
              width: 250,
            }}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={{
              display: "block",
              marginBottom: 10,
              padding: 8,
              width: 250,
            }}
          />

          <button type="submit">
            Save Lead
          </button>
        </form>
      )}
    </div>
  );
}

export default AddLead;