import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { WorkflowSteps } from '../components/WorkflowSteps'
import { useRecuerdo } from '../context/RecuerdoContext'
import type { WorkflowStep } from '../types'
import './ReconstruirRecuerdo.css'

const PLACEHOLDER_GRADIENTS = [
  'linear-gradient(135deg, #2a1810 0%, #1a1008 50%, #0a0a0a 100%)',
  'linear-gradient(135deg, #1f1510 0%, #151008 50%, #0a0a0a 100%)',
  'linear-gradient(135deg, #251a12 0%, #181008 50%, #0a0a0a 100%)',
  'linear-gradient(135deg, #1a120c 0%, #100c08 50%, #0a0a0a 100%)',
]

function EntrevistaStep() {
  const { recuerdo, updateEntrevista } = useRecuerdo()
  const { entrevista } = recuerdo

  return (
    <div className="reconstruir__step">
      <h3 className="reconstruir__step-title">Formulario de entrevista</h3>
      <p className="reconstruir__step-desc">
        Registra los datos básicos de la entrevista oral que servirán como base
        para la reconstrucción del recuerdo.
      </p>

      <div className="reconstruir__form-grid">
        <div className="reconstruir__field">
          <label htmlFor="nombre">Nombre del entrevistado</label>
          <input
            id="nombre"
            type="text"
            value={entrevista.nombreEntrevistado}
            onChange={(e) => updateEntrevista({ nombreEntrevistado: e.target.value })}
            placeholder="Nombre completo"
          />
        </div>

        <div className="reconstruir__field">
          <label htmlFor="edad">Edad</label>
          <input
            id="edad"
            type="text"
            value={entrevista.edad}
            onChange={(e) => updateEntrevista({ edad: e.target.value })}
            placeholder="Edad al momento de la entrevista"
          />
        </div>

        <div className="reconstruir__field">
          <label htmlFor="lugar">Lugar del recuerdo</label>
          <input
            id="lugar"
            type="text"
            value={entrevista.lugar}
            onChange={(e) => updateEntrevista({ lugar: e.target.value })}
            placeholder="Ubicación asociada al recuerdo"
          />
        </div>

        <div className="reconstruir__field">
          <label htmlFor="fecha">Fecha de entrevista</label>
          <input
            id="fecha"
            type="date"
            value={entrevista.fechaEntrevista}
            onChange={(e) => updateEntrevista({ fechaEntrevista: e.target.value })}
          />
        </div>

        <div className="reconstruir__field reconstruir__field--full">
          <label htmlFor="entrevistador">Entrevistador/a</label>
          <input
            id="entrevistador"
            type="text"
            value={entrevista.entrevistador}
            onChange={(e) => updateEntrevista({ entrevistador: e.target.value })}
            placeholder="Nombre del entrevistador"
          />
        </div>

        <div className="reconstruir__field reconstruir__field--full">
          <label htmlFor="notas">Notas de la entrevista</label>
          <textarea
            id="notas"
            rows={5}
            value={entrevista.notas}
            onChange={(e) => updateEntrevista({ notas: e.target.value })}
            placeholder="Transcripción, observaciones o fragmentos clave del relato oral..."
          />
        </div>
      </div>
    </div>
  )
}

function PromptStep() {
  const { recuerdo, updatePrompt } = useRecuerdo()

  return (
    <div className="reconstruir__step">
      <h3 className="reconstruir__step-title">Editor de prompt de memoria</h3>
      <p className="reconstruir__step-desc">
        Redacta o refina el prompt que describirá la escena a reconstruir. Este
        texto guiará la generación de imágenes a partir del relato oral.
      </p>

      <div className="reconstruir__field">
        <label htmlFor="prompt">Prompt de memoria</label>
        <textarea
          id="prompt"
          className="reconstruir__prompt-editor"
          rows={10}
          value={recuerdo.promptMemoria}
          onChange={(e) => updatePrompt(e.target.value)}
          placeholder="Describe la escena con detalle: ambiente, luz, colores, personas, objetos, atmósfera emocional..."
        />
      </div>

      <p className="reconstruir__hint">
        Consejo: incluye detalles sensoriales — olores, sonidos, texturas — para
        enriquecer la reconstrucción visual.
      </p>
    </div>
  )
}

function ImagenesStep() {
  const { recuerdo, setImagen } = useRecuerdo()
  const navigate = useNavigate()

  function simularGeneracion() {
    recuerdo.imagenes.forEach((_, index) => {
      setImagen(index, `placeholder-${index + 1}`)
    })
  }

  const hasImages = recuerdo.imagenes.some((img) => img !== null)

  return (
    <div className="reconstruir__step">
      <h3 className="reconstruir__step-title">Imágenes generadas</h3>
      <p className="reconstruir__step-desc">
        Cuatro propuestas visuales basadas en el prompt de memoria. Selecciona la
        que mejor represente el recuerdo reconstruido.
      </p>

      {!hasImages && (
        <div className="reconstruir__generate">
          <Button onClick={simularGeneracion}>Generar imágenes</Button>
          <p className="reconstruir__hint">
            Simulación local — la generación real se conectará con un servicio de
            IA posteriormente.
          </p>
        </div>
      )}

      <div className="reconstruir__images-grid">
        {recuerdo.imagenes.map((img, index) => (
          <div
            key={index}
            className="reconstruir__image-slot"
            style={{ background: PLACEHOLDER_GRADIENTS[index] }}
          >
            {img ? (
              <>
                <span className="reconstruir__image-label">Propuesta {index + 1}</span>
                <span className="reconstruir__image-placeholder-text">
                  Imagen generada
                </span>
              </>
            ) : (
              <>
                <span className="reconstruir__image-label">Espacio {index + 1}</span>
                <span className="reconstruir__image-placeholder-text">
                  Pendiente de generación
                </span>
              </>
            )}
          </div>
        ))}
      </div>

      {hasImages && (
        <div className="reconstruir__step-actions">
          <Button variant="secondary" onClick={() => navigate('/seleccion-imagen')}>
            Ir a selección de imagen
          </Button>
        </div>
      )}
    </div>
  )
}

function SeleccionStep() {
  const { recuerdo, selectImagen } = useRecuerdo()

  return (
    <div className="reconstruir__step">
      <h3 className="reconstruir__step-title">Selección de imagen</h3>
      <p className="reconstruir__step-desc">
        Elige la propuesta visual que mejor capture la esencia del recuerdo
        reconstruido.
      </p>

      <div className="reconstruir__images-grid reconstruir__images-grid--selectable">
        {recuerdo.imagenes.map((img, index) => (
          <button
            key={index}
            type="button"
            className={[
              'reconstruir__image-select',
              recuerdo.imagenSeleccionada === index &&
                'reconstruir__image-select--selected',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{ background: PLACEHOLDER_GRADIENTS[index] }}
            onClick={() => selectImagen(index)}
            disabled={!img}
          >
            <span className="reconstruir__image-label">Propuesta {index + 1}</span>
            {img ? (
              <span className="reconstruir__image-placeholder-text">
                Imagen generada
              </span>
            ) : (
              <span className="reconstruir__image-placeholder-text">
                No disponible
              </span>
            )}
            {recuerdo.imagenSeleccionada === index && (
              <span className="reconstruir__selected-badge">Seleccionada</span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

function ConfirmacionStep() {
  const { recuerdo, confirmarArchivo, resetRecuerdo } = useRecuerdo()
  const { entrevista, imagenSeleccionada } = recuerdo

  if (recuerdo.archivado) {
    return (
      <div className="reconstruir__step reconstruir__step--confirmed">
        <div className="reconstruir__confirm-icon" aria-hidden="true">
          ✓
        </div>
        <h3 className="reconstruir__step-title">Recuerdo archivado</h3>
        <p className="reconstruir__step-desc">
          El recuerdo de <strong>{entrevista.nombreEntrevistado || 'anónimo'}</strong>{' '}
          ha sido preservado en el archivo. Estará disponible en el Archivo Vivo.
        </p>
        <Button variant="secondary" onClick={resetRecuerdo}>
          Iniciar nueva reconstrucción
        </Button>
      </div>
    )
  }

  return (
    <div className="reconstruir__step">
      <h3 className="reconstruir__step-title">Confirmación de archivo</h3>
      <p className="reconstruir__step-desc">
        Revisa los datos antes de archivar definitivamente este recuerdo
        reconstruido.
      </p>

      <dl className="reconstruir__summary">
        <div>
          <dt>Entrevistado</dt>
          <dd>{entrevista.nombreEntrevistado || '—'}</dd>
        </div>
        <div>
          <dt>Lugar</dt>
          <dd>{entrevista.lugar || '—'}</dd>
        </div>
        <div>
          <dt>Entrevistador</dt>
          <dd>{entrevista.entrevistador || '—'}</dd>
        </div>
        <div>
          <dt>Imagen seleccionada</dt>
          <dd>
            {imagenSeleccionada !== null
              ? `Propuesta ${imagenSeleccionada + 1}`
              : 'Ninguna'}
          </dd>
        </div>
        <div className="reconstruir__summary-prompt">
          <dt>Prompt de memoria</dt>
          <dd>{recuerdo.promptMemoria || '—'}</dd>
        </div>
      </dl>

      <Button
        onClick={confirmarArchivo}
        disabled={imagenSeleccionada === null}
      >
        Confirmar y archivar
      </Button>
    </div>
  )
}

const STEP_ORDER: WorkflowStep[] = [
  'entrevista',
  'prompt',
  'imagenes',
  'seleccion',
  'confirmacion',
]

export function ReconstruirRecuerdo() {
  const { currentStep, setCurrentStep, recuerdo } = useRecuerdo()
  const currentIndex = STEP_ORDER.indexOf(currentStep)

  function goNext() {
    if (currentIndex < STEP_ORDER.length - 1) {
      setCurrentStep(STEP_ORDER[currentIndex + 1])
    }
  }

  function goPrev() {
    if (currentIndex > 0) {
      setCurrentStep(STEP_ORDER[currentIndex - 1])
    }
  }

  function canProceed(): boolean {
    switch (currentStep) {
      case 'entrevista':
        return recuerdo.entrevista.nombreEntrevistado.trim().length > 0
      case 'prompt':
        return recuerdo.promptMemoria.trim().length > 0
      case 'imagenes':
        return recuerdo.imagenes.some((img) => img !== null)
      case 'seleccion':
        return recuerdo.imagenSeleccionada !== null
      default:
        return true
    }
  }

  return (
    <div className="reconstruir">
      <PageHeader
        title="Reconstruir un Recuerdo"
        subtitle="Flujo guiado para transformar una entrevista oral en una imagen archivable."
      />

      <WorkflowSteps
        currentStep={currentStep}
        onStepClick={setCurrentStep}
      />

      {currentStep === 'entrevista' && <EntrevistaStep />}
      {currentStep === 'prompt' && <PromptStep />}
      {currentStep === 'imagenes' && <ImagenesStep />}
      {currentStep === 'seleccion' && <SeleccionStep />}
      {currentStep === 'confirmacion' && <ConfirmacionStep />}

      {currentStep !== 'confirmacion' || !recuerdo.archivado ? (
        <div className="reconstruir__nav">
          <Button
            variant="ghost"
            onClick={goPrev}
            disabled={currentIndex === 0}
          >
            Anterior
          </Button>
          {currentStep !== 'confirmacion' && (
            <Button onClick={goNext} disabled={!canProceed()}>
              Siguiente
            </Button>
          )}
        </div>
      ) : null}
    </div>
  )
}
