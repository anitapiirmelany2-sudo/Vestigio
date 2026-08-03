import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import './AccesoEntrevistadores.css'

export function AccesoEntrevistadores() {
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [autenticado, setAutenticado] = useState(false)
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')

    if (clave.trim().length < 4) {
      setError('La clave debe tener al menos 4 caracteres.')
      return
    }

    // Autenticación simulada — Supabase se integrará posteriormente
    setAutenticado(true)
  }

  if (autenticado) {
    return (
      <div className="acceso">
        <PageHeader
          title="Acceso concedido"
          subtitle="Bienvenido al espacio de entrevistadores. Puedes iniciar una nueva reconstrucción de recuerdo."
        />

        <div className="acceso__success">
          <span className="acceso__success-icon" aria-hidden="true">✓</span>
          <p>Sesión de entrevistador activa</p>
          <Button onClick={() => navigate('/reconstruir')}>
            Ir a reconstruir recuerdo
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="acceso">
      <PageHeader
        title="Acceso de Entrevistadores"
        subtitle="Introduce tu clave de acceso para entrar al espacio privado de reconstrucción de recuerdos."
      />

      <form className="acceso__form" onSubmit={handleSubmit}>
        <div className="acceso__field">
          <label htmlFor="clave">Clave de acceso</label>
          <input
            id="clave"
            type="password"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            placeholder="Introduce tu clave..."
            autoComplete="current-password"
          />
        </div>

        {error && (
          <p className="acceso__error" role="alert">
            {error}
          </p>
        )}

        <Button type="submit">Acceder</Button>
      </form>

      <p className="acceso__note">
        La validación de claves se conectará con Supabase Auth en una fase
        posterior. Por ahora, cualquier clave de 4+ caracteres permite el acceso.
      </p>
    </div>
  )
}
