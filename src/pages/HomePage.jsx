import { Link } from 'react-router-dom'
import { profile, projects } from '../data/projects'

function HomePage() {
  const handleImageError = (event) => {
    event.currentTarget.src = '/perfil-placeholder.svg'
  }

  return (
    <div className="page page-home">
      <header className="hero" aria-labelledby="portfolio-name">
        <div className="hero__photo-wrap">
          <img
            className="hero__photo"
            src={profile.photo}
            alt={`Foto de ${profile.name}`}
            onError={handleImageError}
          />
        </div>
        <div className="hero__content">
          <p className="hero__label">Portafolio Profesional</p>
          <h1 id="portfolio-name">{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__bio">{profile.bio}</p>
        </div>
      </header>

      <section className="projects" aria-labelledby="projects-heading">
        <div className="section-title-row">
          <h2 id="projects-heading">Proyectos</h2>
          <span className="section-line" aria-hidden="true"></span>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article
              className="project-card"
              key={project.id}
              style={{ '--delay': `${index * 80}ms` }}
            >
              <Link to={`/proyecto/${project.id}`} className="project-card__img-link" tabIndex={-1} aria-hidden="true">
                <img
                  src={project.cover}
                  alt={`Vista previa de ${project.title}`}
                  onError={handleImageError}
                />
              </Link>
              <div className="project-card__content">
                <Link to={`/proyecto/${project.id}`} className="project-card__title-link">
                  <h3>{project.title}</h3>
                </Link>
                <p>{project.tagline}</p>
                <ul className="tech-list" aria-label={`Tecnologias de ${project.title}`}>
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link className="btn-detail" to={`/proyecto/${project.id}`}>
                  Ver proyecto
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="odoo-section" aria-labelledby="odoo-heading">
        <div className="section-title-row">
          <h2 id="odoo-heading">¿A qué me dedico?</h2>
          <span className="section-line" aria-hidden="true"></span>
        </div>

        <div className="odoo-section__content">
          <div className="odoo-section__timeline">
            <div className="odoo-section__timeline-item">
              <span className="odoo-section__timeline-date">Desde 26 jul. 2024</span>
              <p>
                Me incorporé desarrollando <strong>páginas web con Odoo</strong>, implementando
                estrategias de <strong>SEO</strong> y gestionando campañas de{' '}
                <strong>Google Ads</strong>. En paralelo, resolvía errores del ERP y desarrollaba
                módulos puntuales según los requerimientos del negocio.
              </p>
            </div>
            <div className="odoo-section__timeline-item odoo-section__timeline-item--active">
              <span className="odoo-section__timeline-date">Desde mar. 2026 · Hoy</span>
              <p>
                Soy el <strong>encargado principal de Odoo</strong> en la organización, responsable
                de todo el ecosistema. A principios de marzo lideré
                prácticamente solo el proceso de <strong>post-migración</strong>, resolviendo los
                errores generados y estabilizando la plataforma para los{' '}
                <strong>más de 30 usuarios</strong> activos que dependen de ella diariamente.
              </p>
            </div>
          </div>
          <ul className="odoo-section__highlights">
            <li>Desarrollo de módulos personalizados en Python / OWL</li>
            <li>Administración de instancia y servidor en producción</li>
            <li>Soporte y capacitación a +30 usuarios internos</li>
            <li>Integraciones con APIs externas y automatización de procesos</li>
            <li>SEO &amp; Google Ads</li>
            <li>Gestión de base de datos PostgreSQL</li>
          </ul>
        </div>
      </section>

      <section className="contact" aria-labelledby="contact-heading">
        <div className="section-title-row">
          <h2 id="contact-heading">Contacto</h2>
          <span className="section-line" aria-hidden="true"></span>
        </div>

        <div className="contact__content">
          <p>
            Si es de tu interés trabajar conmigo en un proyecto de software, IoT o integraciones
            empresariales, estaré encantado de conversar.
          </p>
          <a className="btn-detail" href="mailto:hjiovanny1@gmail.com">
            Contáctame por correo
          </a>
        </div>
      </section>
    </div>
  )
}

export default HomePage
