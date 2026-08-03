import { WORKFLOW_STEPS, type WorkflowStep } from '../types'
import './WorkflowSteps.css'

interface WorkflowStepsProps {
  currentStep: WorkflowStep
  onStepClick?: (step: WorkflowStep) => void
}

export function WorkflowSteps({ currentStep, onStepClick }: WorkflowStepsProps) {
  const currentIndex = WORKFLOW_STEPS.findIndex((s) => s.id === currentStep)

  return (
    <ol className="workflow-steps" aria-label="Pasos del flujo de reconstrucción">
      {WORKFLOW_STEPS.map((step, index) => {
        const isActive = step.id === currentStep
        const isComplete = index < currentIndex
        const isClickable = onStepClick && (isComplete || isActive)

        return (
          <li
            key={step.id}
            className={[
              'workflow-steps__item',
              isActive && 'workflow-steps__item--active',
              isComplete && 'workflow-steps__item--complete',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {isClickable ? (
              <button
                type="button"
                className="workflow-steps__button"
                onClick={() => onStepClick(step.id)}
              >
                <span className="workflow-steps__number">{index + 1}</span>
                <span className="workflow-steps__label">{step.label}</span>
              </button>
            ) : (
              <span className="workflow-steps__static">
                <span className="workflow-steps__number">{index + 1}</span>
                <span className="workflow-steps__label">{step.label}</span>
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
