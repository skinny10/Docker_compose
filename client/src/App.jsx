import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [students, setStudents] = useState([])
  const [newStudent, setNewStudent] = useState({ name: '', age: '' })
  const [loading, setLoading] = useState(true)

  const API_URL = 'http://localhost:5000'

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Obtener endpoint personalizado con apellido
      const resRamos = await axios.get(`${API_URL}/ramos`)
      setMessage(resRamos.data.fullName)

      // Obtener estudiantes
      const resStudents = await axios.get(`${API_URL}/students`)
      setStudents(resStudents.data)
      setLoading(false)
    } catch (error) {
      console.error('Error:', error)
      setLoading(false)
    }
  }

  const addStudent = async () => {
    if (!newStudent.name || !newStudent.age) return
    try {
      await axios.post(`${API_URL}/students`, newStudent)
      setNewStudent({ name: '', age: '' })
      fetchData()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`${API_URL}/students/${id}`)
      fetchData()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎓 Sistema de Gestión Estudiantil</h1>
        <h2>Proyecto de: {message || 'Cargando...'}</h2>
      </header>

      <main className="container">
        <section className="add-section">
          <h3>➕ Agregar Estudiante</h3>
          <div className="form">
            <input
              type="text"
              placeholder="Nombre"
              value={newStudent.name}
              onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
            />
            <input
              type="number"
              placeholder="Edad"
              value={newStudent.age}
              onChange={(e) => setNewStudent({ ...newStudent, age: e.target.value })}
            />
            <button onClick={addStudent}>Agregar</button>
          </div>
        </section>

        <section className="list-section">
          <h3>📋 Lista de Estudiantes</h3>
          {loading ? (
            <p>Cargando datos...</p>
          ) : students.length === 0 ? (
            <p>No hay estudiantes registrados</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Edad</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.age}</td>
                    <td>
                      <button onClick={() => deleteStudent(student.id)} className="delete-btn">
                        🗑️ Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>

      <footer>
        <p>Arquitectura de Microservicios - Docker Compose</p>
      </footer>
    </div>
  )
}

export default App