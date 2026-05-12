import { useEffect, useState } from "react";

import {
  getLeads,
  updateLead,
  deleteLead,
  addNote,
} from "../api";

import AddLead from "./AddLead";

function LeadList() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");

  const loadLeads = async () => {
    const res = await getLeads();
    setLeads(res.data);
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const changeStatus = async (
    id,
    status
  ) => {
    await updateLead(id, { status });
    loadLeads();
  };

  const removeLead = async (id) => {
    const confirmDelete =
      window.confirm(
        "Delete this lead?"
      );

    if (!confirmDelete) return;

    await deleteLead(id);

    loadLeads();
  };

  const handleAddNote = async (id) => {
    const text = prompt(
      "Enter note:"
    );

    if (!text) return;

    await addNote(id, { text });

    loadLeads();
  };

  const filteredLeads = leads.filter(
    (lead) =>
      lead.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  return (
    <div
  style={{
    padding: 20,
    background: "white",
    borderRadius: 10,
  }}
>
      {/* TOP SECTION */}
      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div>
          <h2>
            Client Lead Management
          </h2>

          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            style={{
              padding: 8,
              width: 250,
            }}
          />
        </div>

        <AddLead
          refreshLeads={loadLeads}
        />
      </div>

      {/* TABLE */}
      <h2>CRM Leads</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Name</th>

            <th>Email</th>

            <th>Status</th>

            <th>Notes</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeads.map(
            (lead) => (
              <tr key={lead._id}>
                <td>{lead.name}</td>

                <td>{lead.email}</td>

                <td>
                  <select
                    value={
                      lead.status
                    }
                    onChange={(e) =>
                      changeStatus(
                        lead._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="new">
                      New
                    </option>

                    <option value="contacted">
                      Contacted
                    </option>

                    <option value="converted">
                      Converted
                    </option>
                  </select>
                </td>

                {/* NOTES */}
                <td>
                  {lead.notes &&
                  lead.notes.length >
                    0 ? (
                    lead.notes.map(
                      (
                        note,
                        index
                      ) => (
                        <div
                          key={
                            index
                          }
                        >
                          • {
                            note.text
                          }
                        </div>
                      )
                    )
                  ) : (
                    <div>
                      No Notes
                    </div>
                  )}

                  <button
                    onClick={() =>
                      handleAddNote(
                        lead._id
                      )
                    }
                    style={{
                      marginTop: 10,
                      background:
                        "#28a745",
                      color: "white",
                      border: "none",
                      padding:
                        "5px 10px",
                      cursor:
                        "pointer",
                    }}
                  >
                    Add Note
                  </button>
                </td>

                {/* ACTIONS */}
                <td>
                  <button
                    onClick={() =>
                      removeLead(
                        lead._id
                      )
                    }
                    style={{
                      background:
                        "red",
                      color:
                        "white",
                      border:
                        "none",
                      padding:
                        "5px 10px",
                      cursor:
                        "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default LeadList;