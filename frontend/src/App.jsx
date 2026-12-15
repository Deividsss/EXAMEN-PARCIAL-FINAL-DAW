import { useState } from 'react'
import './App.css'

function App() {
  const [view, setView] = useState('login')
  const [message, setMessage] = useState('')

  const handleLogin = (event) => {
    event.preventDefault()
    setMessage('Formulario de inicio de sesion listo')
  }

  const handleStudentSubmit = (event) => {
    event.preventDefault()
    setMessage('Estudiante registrado en el formulario')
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
                <input name="username" type="text" minLength="3" maxLength="50" required placeholder="usuario" />
              </label>
              <label>
                Contrasena
                <input name="password" type="password" minLength="8" maxLength="72" required placeholder="********" />
              </label>
              <button className="primary" type="submit">Iniciar sesion</button>
            </form>
          </div>
        ) : (
          <div className="card student-card">
            <div>
              <span className="eyebrow">Matricula</span>
              <h1>Registrar estudiante</h1>
              <p>Completa los datos academicos del estudiante.</p>
            </div>
            <form onSubmit={handleStudentSubmit}>
              <div className="form-grid">
                <label>Codigo<input name="codigo" type="text" maxLength="20" required /></label>
                <label>DNI<input name="dni" type="text" pattern="[0-9]{8}" maxLength="8" required /></label>
                <label>Nombres<input name="nombres" type="text" maxLength="100" required /></label>
                <label>Apellidos<input name="apellidos" type="text" maxLength="100" required /></label>
                <label>Correo electronico<input name="correoElectronico" type="email" maxLength="150" required /></label>
                <label>Carrera profesional<input name="carreraProfesional" type="text" maxLength="100" required /></label>
              </div>
              <button className="primary" type="submit">Guardar estudiante</button>
            </form>
          </div>
        )}
        {message && <p className="status" role="status">{message}</p>}
      </section>
    </main>
  )
}

export default App
