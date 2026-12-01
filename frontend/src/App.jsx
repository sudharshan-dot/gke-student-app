
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
  });
  const [editingId, setEditingId] = useState(null);

  async function loadStudents() {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Failed to load students");
      setStudents(await response.json());
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const url = editingId ? `${API_URL}/${editingId}` : API_URL;
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Unable to save student");

      setForm({ name: "", email: "", course: "" });
      setEditingId(null);
      loadStudents();
    } catch (error) {
      alert(error.message);
    }
  }

  function editStudent(student) {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
    });
    setEditingId(student._id);
  }

  async function deleteStudent(id) {
    if (!window.confirm("Delete this student?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Unable to delete student");
      loadStudents();
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Student Management</h1>
        <p>Manage your student records</p>
      </header>

      <section className="form-card">
        <h2>{editingId ? "Update Student" : "Add New Student"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="course"
            placeholder="Course"
            value={form.course}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editingId ? "Update Student" : "Add Student"}
          </button>
        </form>
      </section>

      <section className="table-card">
        <h2>Student Records ({students.length})</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>
                    <button onClick={() => editStudent(student)}>
                      Edit
                    </button>
                    <button
                      className="delete"
                      onClick={() => deleteStudent(student._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="4">No students found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default App;
