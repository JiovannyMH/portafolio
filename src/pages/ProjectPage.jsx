import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'

const getVisibleSlides = () => {
  if (typeof window === 'undefined') {
    return 3
  }

  if (window.innerWidth < 640) {
    return 1
  }

  if (window.innerWidth < 980) {
    return 2
  }

  return 3
}

const getYouTubeEmbedUrl = (url) => {
  if (!url) {
    return null
  }

  try {
    const parsedUrl = new URL(url)
    const host = parsedUrl.hostname.toLowerCase()

    if (host === 'youtu.be') {
      const videoId = parsedUrl.pathname.replace('/', '')
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null
    }

    if (host.includes('youtube.com')) {
      if (parsedUrl.pathname === '/watch') {
        const videoId = parsedUrl.searchParams.get('v')
        return videoId ? `https://www.youtube.com/embed/${videoId}` : null
      }

      if (parsedUrl.pathname.startsWith('/embed/')) {
        return url
      }

      if (parsedUrl.pathname.startsWith('/shorts/')) {
        const videoId = parsedUrl.pathname.split('/')[2]
        return videoId ? `https://www.youtube.com/embed/${videoId}` : null
      }
    }
  } catch {
    return null
  }

  return null
}

function ProjectPage() {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id)
  const [startIndex, setStartIndex] = useState(0)
  const [dashboardStartIndex, setDashboardStartIndex] = useState(0)
  const [lightboxGalleryType, setLightboxGalleryType] = useState(null)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [visibleSlides, setVisibleSlides] = useState(() => getVisibleSlides())
  const youtubeEmbedUrl = useMemo(() => getYouTubeEmbedUrl(project?.video), [project])

  const handleImageError = (event) => {
    event.currentTarget.src = '/perfil-placeholder.svg'
  }

  const maxStartIndex = useMemo(() => {
    if (!project) {
      return 0
    }

    return Math.max(0, project.gallery.length - visibleSlides)
  }, [project, visibleSlides])

  const maxDashboardStartIndex = useMemo(() => {
    if (!project?.dashboardGallery?.length) {
      return 0
    }

    return Math.max(0, project.dashboardGallery.length - visibleSlides)
  }, [project, visibleSlides])

  const activeLightboxGallery = useMemo(() => {
    if (!project) {
      return []
    }

    if (lightboxGalleryType === 'dashboard') {
      return project.dashboardGallery ?? []
    }

    return project.gallery
  }, [project, lightboxGalleryType])

  useEffect(() => {
    const handleResize = () => {
      setVisibleSlides(getVisibleSlides())
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    setStartIndex(0)
    setDashboardStartIndex(0)
    setLightboxGalleryType(null)
    setLightboxIndex(null)
  }, [id])

  useEffect(() => {
    setStartIndex((current) => Math.min(current, maxStartIndex))
  }, [maxStartIndex])

  useEffect(() => {
    setDashboardStartIndex((current) => Math.min(current, maxDashboardStartIndex))
  }, [maxDashboardStartIndex])

  useEffect(() => {
    if (lightboxIndex === null) {
      return undefined
    }

    const handleKeyboardNavigation = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
        return
      }

      if (activeLightboxGallery.length <= 1) {
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setLightboxIndex((current) => {
          if (current === null) {
            return 0
          }

          return (current - 1 + activeLightboxGallery.length) % activeLightboxGallery.length
        })
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setLightboxIndex((current) => {
          if (current === null) {
            return 0
          }

          return (current + 1) % activeLightboxGallery.length
        })
      }
    }

    window.addEventListener('keydown', handleKeyboardNavigation)
    return () => {
      window.removeEventListener('keydown', handleKeyboardNavigation)
    }
  }, [lightboxIndex, activeLightboxGallery])

  const showPrevious = () => {
    setStartIndex((current) => Math.max(0, current - 1))
  }

  const showNext = () => {
    setStartIndex((current) => Math.min(maxStartIndex, current + 1))
  }

  const showPreviousDashboard = () => {
    setDashboardStartIndex((current) => Math.max(0, current - 1))
  }

  const showNextDashboard = () => {
    setDashboardStartIndex((current) => Math.min(maxDashboardStartIndex, current + 1))
  }

  const openMainGalleryLightbox = (index) => {
    setLightboxGalleryType('main')
    setLightboxIndex(index)
  }

  const openDashboardGalleryLightbox = (index) => {
    setLightboxGalleryType('dashboard')
    setLightboxIndex(index)
  }

  const showPreviousLightbox = () => {
    if (activeLightboxGallery.length === 0) {
      return
    }

    setLightboxIndex((current) => {
      if (current === null) {
        return 0
      }

      return (current - 1 + activeLightboxGallery.length) % activeLightboxGallery.length
    })
  }

  const showNextLightbox = () => {
    if (activeLightboxGallery.length === 0) {
      return
    }

    setLightboxIndex((current) => {
      if (current === null) {
        return 0
      }

      return (current + 1) % activeLightboxGallery.length
    })
  }

  if (!project) {
    return (
      <main className="page page-project not-found">
        <h1>Proyecto no encontrado</h1>
        <p>El proyecto que buscas no existe en este portafolio.</p>
        <Link className="btn-detail" to="/">
          Volver al inicio
        </Link>
      </main>
    )
  }

  return (
    <main className="page page-project">
      <Link className="back-link" to="/">
        Volver al portafolio
      </Link>

      <header className="project-hero">
        <div>
          <p className="hero__label">Detalle del Proyecto</p>
          <h1>{project.title}</h1>
          <p className="project-description">{project.description}</p>
        </div>
        <img
          src={project.cover}
          alt={`Portada de ${project.title}`}
          onError={handleImageError}
        />
      </header>

      <section className="media-section" aria-labelledby="flow-heading">
        <div className="section-title-row">
          <h2 id="flow-heading">Explicación del proyecto</h2>
          <span className="section-line" aria-hidden="true"></span>
        </div>

        <div className="flow-text">
          {project.flow?.length ? (
            <div className="flow-description">
              {project.flow.map((step, index) => (
                <p key={`${project.id}-flow-${index}`}>{step}</p>
              ))}
            </div>
          ) : (
            <p>Agrega pasos en el campo flow del proyecto para mostrar aqui su funcionamiento.</p>
          )}
        </div>
      </section>

      <section className="media-section" aria-labelledby="gallery-heading">
        <div className="section-title-row">
          <h2 id="gallery-heading">Imagenes de funcionamiento</h2>
          <span className="section-line" aria-hidden="true"></span>
        </div>

        <div className="gallery-carousel">
          {project.gallery.length > visibleSlides ? (
            <button
              type="button"
              className="gallery-arrow"
              onClick={showPrevious}
              disabled={startIndex === 0}
              aria-label="Ver imagen anterior"
            >
              {'<'}
            </button>
          ) : null}

          <div className="gallery-viewport">
            <div
              className="gallery-track"
              style={{ transform: `translateX(-${(startIndex * 100) / visibleSlides}%)` }}
            >
              {project.gallery.map((image, index) => (
                <figure
                  key={`${image}-${index}`}
                  className="gallery-card"
                  style={{ flex: `0 0 ${100 / visibleSlides}%` }}
                >
                  <button
                    type="button"
                    className="gallery-zoom-btn"
                    onClick={() => openMainGalleryLightbox(index)}
                    aria-label={`Ampliar captura ${index + 1}`}
                  >
                    <img
                      src={image}
                      alt={`Captura ${index + 1} de ${project.title}`}
                      onError={handleImageError}
                    />
                  </button>
                </figure>
              ))}
            </div>
          </div>

          {project.gallery.length > visibleSlides ? (
            <button
              type="button"
              className="gallery-arrow"
              onClick={showNext}
              disabled={startIndex === maxStartIndex}
              aria-label="Ver siguiente imagen"
            >
              {'>'}
            </button>
          ) : null}
        </div>

        {project.gallery.length > visibleSlides ? (
          <p className="gallery-status">
            Mostrando {startIndex + 1}-{Math.min(startIndex + visibleSlides, project.gallery.length)} de{' '}
            {project.gallery.length}
          </p>
        ) : null}
      </section>

      <section className="media-section" aria-labelledby="video-heading">
        <div className="section-title-row">
          <h2 id="video-heading">Video de funcionamiento</h2>
          <span className="section-line" aria-hidden="true"></span>
        </div>
        <div className="video-wrap">
          {youtubeEmbedUrl ? (
            <iframe
              src={youtubeEmbedUrl}
              title={`Video de ${project.title}`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <video controls preload="metadata" poster={project.cover}>
              <source src={project.video} type="video/mp4" />
              Tu navegador no soporta videos HTML5.
            </video>
          )}
        </div>
      </section>

      {project.dashboardGallery?.length ? (
        <section className="media-section" aria-labelledby="dashboard-gallery-heading">
          <div className="section-title-row">
            <h2 id="dashboard-gallery-heading">Imagenes de dashboard</h2>
            <span className="section-line" aria-hidden="true"></span>
          </div>

          <div className="gallery-carousel">
            {project.dashboardGallery.length > visibleSlides ? (
              <button
                type="button"
                className="gallery-arrow"
                onClick={showPreviousDashboard}
                disabled={dashboardStartIndex === 0}
                aria-label="Ver dashboard anterior"
              >
                {'<'}
              </button>
            ) : null}

            <div className="gallery-viewport">
              <div
                className="gallery-track"
                style={{ transform: `translateX(-${(dashboardStartIndex * 100) / visibleSlides}%)` }}
              >
                {project.dashboardGallery.map((image, index) => (
                  <figure
                    key={`${project.id}-dashboard-${index}`}
                    className="gallery-card"
                    style={{ flex: `0 0 ${100 / visibleSlides}%` }}
                  >
                    <button
                      type="button"
                      className="gallery-zoom-btn"
                      onClick={() => openDashboardGalleryLightbox(index)}
                      aria-label={`Ampliar dashboard ${index + 1}`}
                    >
                      <img
                        src={image}
                        alt={`Dashboard ${index + 1} de ${project.title}`}
                        onError={handleImageError}
                      />
                    </button>
                  </figure>
                ))}
              </div>
            </div>

            {project.dashboardGallery.length > visibleSlides ? (
              <button
                type="button"
                className="gallery-arrow"
                onClick={showNextDashboard}
                disabled={dashboardStartIndex === maxDashboardStartIndex}
                aria-label="Ver siguiente dashboard"
              >
                {'>'}
              </button>
            ) : null}
          </div>

          {project.dashboardGallery.length > visibleSlides ? (
            <p className="gallery-status">
              Mostrando {dashboardStartIndex + 1}-
              {Math.min(dashboardStartIndex + visibleSlides, project.dashboardGallery.length)} de{' '}
              {project.dashboardGallery.length}
            </p>
          ) : null}
        </section>
      ) : null}

      {lightboxIndex !== null ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada de imagen"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label="Cerrar imagen ampliada"
            onClick={() => setLightboxIndex(null)}
          >
            x
          </button>

          {activeLightboxGallery.length > 1 ? (
            <button
              type="button"
              className="lightbox__arrow lightbox__arrow--prev"
              aria-label="Imagen anterior"
              onClick={(event) => {
                event.stopPropagation()
                showPreviousLightbox()
              }}
            >
              {'<'}
            </button>
          ) : null}

          <img
            src={activeLightboxGallery[lightboxIndex]}
            alt={`Imagen ampliada ${lightboxIndex + 1} de ${project.title}`}
            onClick={(event) => event.stopPropagation()}
            onError={handleImageError}
          />

          {activeLightboxGallery.length > 1 ? (
            <button
              type="button"
              className="lightbox__arrow lightbox__arrow--next"
              aria-label="Imagen siguiente"
              onClick={(event) => {
                event.stopPropagation()
                showNextLightbox()
              }}
            >
              {'>'}
            </button>
          ) : null}
        </div>
      ) : null}
    </main>
  )
}

export default ProjectPage
