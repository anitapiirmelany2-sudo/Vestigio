import { PageHeader } from '../components/PageHeader'
import './ArchivoHistorico.css'

const recuerdosEjemplo = [
  {
    id: '1',
    titulo: 'La plaza del mercado',
    entrevistado: 'María González',
    anio: '1962',
    descripcion:
      'Recuerdo de las mañanas de sábado en la plaza central, con vendedores ambulantes y el aroma del pan recién horneado.',
  },
  {
    id: '2',
    titulo: 'El camino al río',
    entrevistado: 'Carlos Mendoza',
    anio: '1958',
    descripcion:
      'Un sendero de tierra rojiza que descendía hacia el río, bordeado de eucaliptos y el canto de las chicharras al atardecer.',
  },
  {
    id: '3',
    titulo: 'La escuela de una sola aula',
    entrevistado: 'Rosa Delgado',
    anio: '1971',
    descripcion:
      'Pequeña escuela rural con pizarra de pizarra negra, pupitres de madera y una campana que marcaba el inicio de cada jornada.',
  },
  {
    id: '4',
    titulo: 'Las fiestas patronales',
    entrevistado: 'Antonio Vega',
    anio: '1965',
    descripcion:
      'Procesión nocturna con velas encendidas, música de banda y el aroma de incienso impregnando las calles empedradas.',
  },
]

export function ArchivoHistorico() {
  return (
    <div className="archivo-historico">
      <PageHeader
        title="Archivo Histórico"
        subtitle="Registro público de recuerdos reconstruidos y preservados. Cada entrada representa una memoria oral transformada en imagen."
      />

      <div className="archivo-historico__filters">
        <input
          type="search"
          className="archivo-historico__search"
          placeholder="Buscar por título o entrevistado..."
          aria-label="Buscar en el archivo"
        />
      </div>

      <div className="archivo-historico__grid">
        {recuerdosEjemplo.map((recuerdo) => (
          <article key={recuerdo.id} className="archivo-historico__item">
            <div className="archivo-historico__thumbnail" aria-hidden="true">
              <span className="archivo-historico__thumbnail-icon">◈</span>
            </div>
            <div className="archivo-historico__body">
              <time className="archivo-historico__year">{recuerdo.anio}</time>
              <h3>{recuerdo.titulo}</h3>
              <p className="archivo-historico__entrevistado">
                {recuerdo.entrevistado}
              </p>
              <p className="archivo-historico__desc">{recuerdo.descripcion}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="archivo-historico__note">
        Los datos mostrados son de demostración. La conexión con Supabase se
        implementará en una fase posterior.
      </p>
    </div>
  )
}
