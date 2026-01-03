const { useEffect, useState } = React;

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch student data");
        }
        return response.json();
      })
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading student data...</h2>;
  }

  if (error) {
    return <h2 style={{ color: "red" }}>Error: {error}</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Details</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {students.map((student) => (
          <div
            key={student.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              width: "250px",
            }}
          >
            <h3>{student.name}</h3>
            <p>Email: {student.email}</p>
            <p>City: {student.address.city}</p>
          </div>
        ))}
      </div>

      <hr />

      <table
        border="1"
        cellPadding="10"
        style={{ marginTop: "20px", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.address.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Expose to global so index.html can render it directly
window.StudentList = StudentList;
