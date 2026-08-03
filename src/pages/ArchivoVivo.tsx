import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { useRecuerdo } from '../context/RecuerdoContext'
import './ArchivoVivo.css'

const recuerdosVivosEjemplo = [
  {
    id: 'v1',
    titulo: 'El taller del carpintero',
    fecha: '28 jul 2026',
    estado: 'Recién archivado',
  },
  {
    id: 'v2',
    titulo: 'Domingo en el parque',
    fecha: '25 jul 2026',
    estado: 'En revisión',
  },
  {
    id: 'v3',
    titulo: 'La voz de la abuela',
    fecha: '22 jul 2026',
    estado: 'Publicado',
  },
]

export function ArchivoVivo() {
  const { recuerdo } = useRecuerdo()

  const recuerdoArchivado =
    recuerdo.archivado && recuerdo.entrevista.nombreEntrevistado
      ? {
          id: 'session',
          titulo: recuerdo.promptMemoria.slice(0, 40) + '...' || 'Recuerdo sin título',
          fecha: new Date().toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
          estado: 'Recién archivado',
          entrevistado: recuerdo.entrevista.nombreEntrevistado,
        }
      : null

  const items = recuerdoArchivado
    ? [recuerdoArchivado, ...recuerdosVivosEjemplo]
    : recuerdosVivosEjemplo

  return (
    <div className="archivo-vivo">
      <PageHeader
        title="Archivo Vivo"
        subtitle="Espacio dinámico de recuerdos recién reconstruidos. Aquí convergen las memorias en proceso de preservación."
      />

      <div className="archivo-vivo__pulse" aria-hidden="true">
        <span className="archivo-vivo__pulse-dot" />
        <span>Archivo activo</span>
      </div>

      <div className="archivo-vivo__list">
        {items.map((item) => (
          <article
            key={item.id}
            className={`archivo-vivo__item${item.id === 'session' ? ' archivo-vivo__item--new' : ''}`}
          >
            <div className="archivo-vivo__item-visual" aria-hidden="true">
              <span>◈</span>
            </div>
            <div className="archivo-vivo__item-body">
              <div className="archivo-vivo__item-meta">
                <time>{item.fecha}</time>
                <span className="archivo-vivo__estado">{item.estado}</span>
              </div>
              <h3>{item.titulo}</h3>
              {'entrevistado' in item && item.entrevistado && (
                <p className="archivo-vivo__entrevistado">{item.entrevistado}</p>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="archivo-vivo__cta">
        <p>¿Deseas reconstruir un nuevo recuerdo?</p>
        <Link to="/reconstruir">
          <Button variant="secondary">Iniciar reconstrucción</Button>
        </Link>
      </div>

      <p className="archivo-vivo__note">
        Vista básica del archivo en vivo. La sincronización con Supabase permitirá
        actualizaciones en tiempo real.
      </p>
    </div>
  )
}
