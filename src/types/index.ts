export interface EntrevistaForm {
  nombreEntrevistado: string
  edad: string
  lugar: string
  fechaEntrevista: string
  entrevistador: string
  notas: string
}

export interface RecuerdoState {
  entrevista: EntrevistaForm
  promptMemoria: string
  imagenes: (string | null)[]
  imagenSeleccionada: number | null
  archivado: boolean
}

export const initialEntrevista: EntrevistaForm = {
  nombreEntrevistado: '',
  edad: '',
  lugar: '',
  fechaEntrevista: '',
  entrevistador: '',
  notas: '',
}

export const initialRecuerdo: RecuerdoState = {
  entrevista: initialEntrevista,
  promptMemoria: '',
  imagenes: [null, null, null, null],
  imagenSeleccionada: null,
  archivado: false,
}

export type WorkflowStep =
  | 'entrevista'
  | 'prompt'
  | 'imagenes'
  | 'seleccion'
  | 'confirmacion'

export const WORKFLOW_STEPS: { id: WorkflowStep; label: string }[] = [
  { id: 'entrevista', label: 'Entrevista' },
  { id: 'prompt', label: 'Prompt de memoria' },
  { id: 'imagenes', label: 'Imágenes generadas' },
  { id: 'seleccion', label: 'Selección' },
  { id: 'confirmacion', label: 'Confirmación' },
]
