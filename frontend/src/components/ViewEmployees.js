import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../services/api";
import { useNavigate } from "react-router-dom";

function ViewEmployees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete employee?")) {
      await deleteEmployee(id);
      setEmployees(prev => prev.filter(emp => emp.id !== id));
    }
  };

  const filtered = employees.filter(emp =>
    emp.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card">

      {/* SEARCH */}
      <input
        className="search"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LOADING */}
      {loading ? (
        <div className="no-data">Loading...</div>
      ) : filtered.length === 0 ? (
        /* EMPTY STATE */
        <div className="no-data">
          <div>
            📂 No Employee Records Found <br /><br />
            
          </div>
        </div>
      ) : (
        /* TABLE */
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Dept</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(emp => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => navigate(`/update/${emp.id}`)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  );
}

export default ViewEmployees;