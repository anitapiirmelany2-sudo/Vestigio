import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import './Inicio.css'

export function Inicio() {
  return (
    <div className="inicio">
      <PageHeader
        title="Preservar lo que permanece"
        subtitle="VESTIGIO es un archivo de memoria histórica que reconstruye recuerdos a partir de entrevistas orales y los transforma en imágenes para su preservación."
      />

      <section className="inicio__hero" aria-label="Presentación">
        <div className="inicio__hero-glow" aria-hidden="true" />
        <blockquote className="inicio__quote">
          <p>
            «Cada recuerdo es un vestigio del tiempo — una huella que merece ser
            escuchada, reconstruida y archivada.»
          </p>
        </blockquote>
      </section>

      <section className="inicio__grid">
        <article className="inicio__card">
          <span className="inicio__card-index">01</span>
          <h3>Archivo Histórico</h3>
          <p>
            Consulta el registro público de recuerdos reconstruidos y preservados
            para las generaciones futuras.
          </p>
          <Link to="/archivo-historico" className="inicio__card-link">
            Explorar archivo →
          </Link>
        </article>

        <article className="inicio__card">
          <span className="inicio__card-index">02</span>
          <h3>Reconstrucción</h3>
          <p>
            Guía el proceso de entrevista, edición del prompt de memoria y
            selección de imágenes generadas.
          </p>
          <Link to="/reconstruir" className="inicio__card-link">
            Iniciar reconstrucción →
          </Link>
        </article>

        <article className="inicio__card">
          <span className="inicio__card-index">03</span>
          <h3>Archivo Vivo</h3>
          <p>
            Accede al espacio de recuerdos recién archivados, en constante
            evolución dentro del museo digital.
          </p>
          <Link to="/archivo-vivo" className="inicio__card-link">
            Ver archivo vivo →
          </Link>
        </article>
      </section>

      <section className="inicio__cta">
        <p>¿Eres entrevistador?</p>
        <Link to="/acceso">
          <Button variant="secondary">Acceder con clave</Button>
        </Link>
      </section>
    </div>
  )
}
