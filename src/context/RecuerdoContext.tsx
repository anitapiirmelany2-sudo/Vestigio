import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  initialRecuerdo,
  type RecuerdoState,
  type WorkflowStep,
} from '../types'

interface RecuerdoContextValue {
  recuerdo: RecuerdoState
  currentStep: WorkflowStep
  setCurrentStep: (step: WorkflowStep) => void
  updateEntrevista: (data: Partial<RecuerdoState['entrevista']>) => void
  updatePrompt: (prompt: string) => void
  setImagen: (index: number, url: string | null) => void
  selectImagen: (index: number | null) => void
  confirmarArchivo: () => void
  resetRecuerdo: () => void
}

const RecuerdoContext = createContext<RecuerdoContextValue | null>(null)

export function RecuerdoProvider({ children }: { children: ReactNode }) {
  const [recuerdo, setRecuerdo] = useState<RecuerdoState>(initialRecuerdo)
  const [currentStep, setCurrentStep] = useState<WorkflowStep>('entrevista')

  const updateEntrevista = useCallback(
    (data: Partial<RecuerdoState['entrevista']>) => {
      setRecuerdo((prev) => ({
        ...prev,
        entrevista: { ...prev.entrevista, ...data },
      }))
    },
    [],
  )

  const updatePrompt = useCallback((prompt: string) => {
    setRecuerdo((prev) => ({ ...prev, promptMemoria: prompt }))
  }, [])

  const setImagen = useCallback((index: number, url: string | null) => {
    setRecuerdo((prev) => {
      const imagenes = [...prev.imagenes] as (string | null)[]
      imagenes[index] = url
      return { ...prev, imagenes }
    })
  }, [])

  const selectImagen = useCallback((index: number | null) => {
    setRecuerdo((prev) => ({ ...prev, imagenSeleccionada: index }))
  }, [])

  const confirmarArchivo = useCallback(() => {
    setRecuerdo((prev) => ({ ...prev, archivado: true }))
  }, [])

  const resetRecuerdo = useCallback(() => {
    setRecuerdo(initialRecuerdo)
    setCurrentStep('entrevista')
  }, [])

  const value = useMemo(
    () => ({
      recuerdo,
      currentStep,
      setCurrentStep,
      updateEntrevista,
      updatePrompt,
      setImagen,
      selectImagen,
      confirmarArchivo,
      resetRecuerdo,
    }),
    [
      recuerdo,
      currentStep,
      updateEntrevista,
      updatePrompt,
      setImagen,
      selectImagen,
      confirmarArchivo,
      resetRecuerdo,
    ],
  )

  return (
    <RecuerdoContext.Provider value={value}>{children}</RecuerdoContext.Provider>
  )
}

export function useRecuerdo() {
  const ctx = useContext(RecuerdoContext)
  if (!ctx) {
    throw new Error('useRecuerdo debe usarse dentro de RecuerdoProvider')
  }
  return ctx
}
