import { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "firebase/firestore";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [students, setStudents] = useState([]);

  const studentsCollection = collection(db, "students");

  // READ - real-time
  useEffect(() => {
    const unsubscribe = onSnapshot(studentsCollection, (snapshot) => {
      setStudents(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    });
    return unsubscribe;
  }, []);

  // CREATE
  const createStudent = async () => {
    if (!name || !age) return alert("Fill all fields");

    await addDoc(studentsCollection, {
      name,
      age: Number(age)
    });

    setName("");
    setAge("");
  };

  // UPDATE
  const updateStudent = async (id) => {
    const newAge = prompt("Enter new age:");
    if (!newAge) return;

    const studentDoc = doc(db, "students", id);
    await updateDoc(studentDoc, { age: Number(newAge) });
  };

  // DELETE
  const deleteStudent = async (id) => {
    const studentDoc = doc(db, "students", id);
    await deleteDoc(studentDoc);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🔥 Firebase React CRUD</h1>

      <div>
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Age"
          type="number"
          value={age}
          onChange={e => setAge(e.target.value)}
        />
        <button onClick={createStudent}>Add Student</button>
      </div>

      <hr />

      <h2>Students List</h2>
      {students.map((student) => (
        <div key={student.id} style={{ marginBottom: 10 }}>
          <b>{student.name}</b> — {student.age} years
          <button onClick={() => updateStudent(student.id)}>Update</button>
          <button onClick={() => deleteStudent(student.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
