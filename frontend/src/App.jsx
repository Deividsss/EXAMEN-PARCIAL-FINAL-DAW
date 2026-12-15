import { useEffect, useState } from 'react'
import { api } from './api'
import './App.css'

function App() {
  const [view, setView] = useState('login')
  const [message, setMessage] = useState('')
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [token, setToken] = useState(() => localStorage.getItem('jwtToken'))
  const emptyStudent = {
    codigo: '',
    dni: '',
    nombres: '',
    apellidos: '',
    correoElectronico: '',
    carreraProfesional: '',
  }
  const [students, setStudents] = useState([])
  const [studentForm, setStudentForm] = useState(emptyStudent)
  const [editingId, setEditingId] = useState(null)
  const [loadingStudents, setLoadingStudents] = useState(false)

  const cargarEstudiantes = async () => {
    setLoadingStudents(true)
    try {
      const response = await api.get('/students')
      setStudents(response.data)
    } catch (error) {
      const mensaje = error.response?.data?.mensaje || 'No se pudieron cargar los estudiantes'
      setMessage(mensaje)
    } finally {
      setLoadingStudents(false)
    }
  }

  useEffect(() => {
    if (token && view === 'list') {
      cargarEstudiantes()
    }
  }, [token, view])

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const response = await api.post('/login', credentials)
      localStorage.setItem('jwtToken', response.data.token)
      setToken(response.data.token)
      setCredentials({ username: '', password: '' })
      setMessage('Sesion iniciada correctamente')
      setView('list')
      await cargarEstudiantes()
    } catch (error) {
      const mensaje = error.response?.data?.mensaje || 'No se pudo iniciar sesion'
      setMessage(mensaje)
    }
  }

  const handleCredentialsChange = (event) => {
    const { name, value } = event.target
    setCredentials((current) => ({ ...current, [name]: value }))
  }

  const logout = () => {
    localStorage.removeItem('jwtToken')
    setToken(null)
    setView('login')
    setMessage('Sesion cerrada')
  }

  const handleStudentSubmit = async (event) => {
    event.preventDefault()
    try {
      if (editingId !== null) {
        await api.put(`/students/${editingId}`, studentForm)
        setMessage('Estudiante actualizado')
        setEditingId(null)
      } else {
        await api.post('/students', studentForm)
        setMessage('Estudiante registrado')
      }
      setStudentForm(emptyStudent)
      await cargarEstudiantes()
      setView('list')
    } catch (error) {
      const mensaje = error.response?.data?.mensaje || 'No se pudo guardar el estudiante'
      setMessage(mensaje)
    }
  }

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setStudentForm((current) => ({ ...current, [name]: value }))
  }

  const editStudent = (student) => {
    setStudentForm({
      codigo: student.codigo,
      dni: student.dni,
      nombres: student.nombres,
      apellidos: student.apellidos,
      correoElectronico: student.correoElectronico,
      carreraProfesional: student.carreraProfesional,
    })
    setEditingId(student.id)
    setView('student')
  }

  const deleteStudent = async (id) => {
    try {
      await api.delete(`/students/${id}`)
      setMessage('Estudiante eliminado')
      if (editingId === id) {
        setEditingId(null)
        setStudentForm(emptyStudent)
      }
      await cargarEstudiantes()
    } catch (error) {
      const mensaje = error.response?.data?.mensaje || 'No se pudo eliminar el estudiante'
      setMessage(mensaje)
    }
  }

  return (
    <main className="app-shell">
      <nav className="topbar" aria-label="Navegacion principal">
        <button className="brand" type="button" onClick={() => setView('login')}>
          Sistema de Estudiantes
        </button>
        <div className="nav-actions">
          <button type="button" className={view === 'login' ? 'active' : ''} onClick={() => setView('login')}>
            Iniciar sesion
          </button>
          <button type="button" className={view === 'student' ? 'active' : ''} onClick={() => setView('student')}>
            Registrar estudiante
          </button>
          <button type="button" className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}>
            Estudiantes
          </button>
          {token && (
            <button type="button" onClick={logout}>
              Cerrar sesion
            </button>
          )}
        </div>
      </nav>

      <section className="content">
        {view === 'login' ? (
          <div className="card login-card">
            <div>
              <span className="eyebrow">Acceso seguro</span>
              <h1>Bienvenido</h1>
              <p>Ingresa tus credenciales para administrar estudiantes.</p>
            </div>
            <form onSubmit={handleLogin}>
              <label>
                Usuario
                <input name="username" value={credentials.username} onChange={handleCredentialsChange} type="text" minLength="3" maxLength="50" required placeholder="usuario" />
              </label>
              <label>
                Contrasena
                <input name="password" value={credentials.password} onChange={handleCredentialsChange} type="password" minLength="8" maxLength="72" required placeholder="********" />
              </label>
              <button className="primary" type="submit">Iniciar sesion</button>
            </form>
          </div>
        ) : view === 'student' ? (
          <div className="card student-card">
            <div>
              <span className="eyebrow">Matricula</span>
              <h1>Registrar estudiante</h1>
              <p>Completa los datos academicos del estudiante.</p>
            </div>
            <form onSubmit={handleStudentSubmit}>
              <div className="form-grid">
                <label>Codigo<input name="codigo" value={studentForm.codigo} onChange={handleFormChange} type="text" maxLength="20" required /></label>
                <label>DNI<input name="dni" value={studentForm.dni} onChange={handleFormChange} type="text" pattern="[0-9]{8}" maxLength="8" required /></label>
                <label>Nombres<input name="nombres" value={studentForm.nombres} onChange={handleFormChange} type="text" maxLength="100" required /></label>
                <label>Apellidos<input name="apellidos" value={studentForm.apellidos} onChange={handleFormChange} type="text" maxLength="100" required /></label>
                <label>Correo electronico<input name="correoElectronico" value={studentForm.correoElectronico} onChange={handleFormChange} type="email" maxLength="150" required /></label>
                <label>Carrera profesional<input name="carreraProfesional" value={studentForm.carreraProfesional} onChange={handleFormChange} type="text" maxLength="100" required /></label>
              </div>
              <div className="form-actions">
                {editingId !== null && (
                  <button type="button" className="secondary" onClick={() => {
                    setEditingId(null)
                    setStudentForm(emptyStudent)
                  }}>
                    Cancelar
                  </button>
                )}
                <button className="primary" type="submit">
                  {editingId !== null ? 'Actualizar estudiante' : 'Guardar estudiante'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="card table-card">
            <div className="table-heading">
              <div>
                <span className="eyebrow">Listado</span>
                <h1>Estudiantes registrados</h1>
              </div>
              <button type="button" className="primary compact" onClick={() => setView('student')}>
                Nuevo
              </button>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Codigo</th>
                    <th>DNI</th>
                    <th>Nombres</th>
                    <th>Apellidos</th>
                    <th>Correo</th>
                    <th>Carrera</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="empty">No hay estudiantes registrados</td>
                    </tr>
                  ) : students.map((student) => (
                    <tr key={student.id}>
                      <td>{student.codigo}</td>
                      <td>{student.dni}</td>
                      <td>{student.nombres}</td>
                      <td>{student.apellidos}</td>
                      <td>{student.correoElectronico}</td>
                      <td>{student.carreraProfesional}</td>
                      <td>
                        <div className="row-actions">
                          <button type="button" className="edit" onClick={() => editStudent(student)}>Editar</button>
                          <button type="button" className="delete" onClick={() => deleteStudent(student.id)}>Eliminar</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {message && <p className="status" role="status">{message}</p>}
      </section>
    </main>
  )
}

export default App
