import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { useRecuerdo } from '../context/RecuerdoContext'
import './SeleccionImagen.css'

const PLACEHOLDER_GRADIENTS = [
  'linear-gradient(135deg, #2a1810 0%, #1a1008 50%, #0a0a0a 100%)',
  'linear-gradient(135deg, #1f1510 0%, #151008 50%, #0a0a0a 100%)',
  'linear-gradient(135deg, #251a12 0%, #181008 50%, #0a0a0a 100%)',
  'linear-gradient(135deg, #1a120c 0%, #100c08 50%, #0a0a0a 100%)',
]

export function SeleccionImagen() {
  const { recuerdo, selectImagen, setCurrentStep } = useRecuerdo()
  const navigate = useNavigate()

  const hasImages = recuerdo.imagenes.some((img) => img !== null)

  function confirmarSeleccion() {
    setCurrentStep('confirmacion')
    navigate('/reconstruir')
  }

  return (
    <div className="seleccion-imagen">
      <PageHeader
        title="Selección de Imagen"
        subtitle="Compara las cuatro propuestas visuales y elige la que mejor represente el recuerdo reconstruido."
      />

      {!hasImages ? (
        <div className="seleccion-imagen__empty">
          <p>Aún no hay imágenes generadas para este recuerdo.</p>
          <Button onClick={() => navigate('/reconstruir')}>
            Volver a reconstruir recuerdo
          </Button>
        </div>
      ) : (
        <>
          <div className="seleccion-imagen__grid">
            {recuerdo.imagenes.map((img, index) => (
              <button
                key={index}
                type="button"
                className={[
                  'seleccion-imagen__card',
                  recuerdo.imagenSeleccionada === index &&
                    'seleccion-imagen__card--selected',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{ background: PLACEHOLDER_GRADIENTS[index] }}
                onClick={() => selectImagen(index)}
                disabled={!img}
              >
                <div className="seleccion-imagen__card-inner">
                  <span className="seleccion-imagen__index">
                    Propuesta {index + 1}
                  </span>
                  <span className="seleccion-imagen__status">
                    {img ? 'Imagen generada' : 'No disponible'}
                  </span>
                </div>
                {recuerdo.imagenSeleccionada === index && (
                  <span className="seleccion-imagen__badge">Seleccionada</span>
                )}
              </button>
            ))}
          </div>

          <div className="seleccion-imagen__preview">
            <h3>Vista previa</h3>
            {recuerdo.imagenSeleccionada !== null ? (
              <div
                className="seleccion-imagen__preview-frame"
                style={{
                  background:
                    PLACEHOLDER_GRADIENTS[recuerdo.imagenSeleccionada],
                }}
              >
                <p>
                  Propuesta {recuerdo.imagenSeleccionada + 1} seleccionada
                </p>
              </div>
            ) : (
              <p className="seleccion-imagen__preview-empty">
                Selecciona una imagen para ver la vista previa.
              </p>
            )}
          </div>

          <div className="seleccion-imagen__actions">
            <Button
              variant="secondary"
              onClick={() => navigate('/reconstruir')}
            >
              Volver al flujo
            </Button>
            <Button
              onClick={confirmarSeleccion}
              disabled={recuerdo.imagenSeleccionada === null}
            >
              Confirmar selección
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
