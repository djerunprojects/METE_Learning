import { photoList } from '../content/photos'
import { Icon } from '../ui/Icon'
import { usePageTitle } from '../ui/pageTitle'

/** Micrograph gallery: every real image used in questions, labelled, with its credit. */
export default function GalleryPage({ onBack }: { onBack: () => void }) {
  usePageTitle('Micrograph gallery')
  return (
    <main className="library gallery">
      <button type="button" className="link-button back-link" onClick={onBack}>
        <Icon name="chevron-left" size={18} />
        Library
      </button>
      <h1>Micrograph gallery</h1>
      <p className="skills-intro">
        Real micrographs used in the practice questions, labelled with what each one shows. Images from the DoITPoMS Micrograph Library
        (University of Cambridge), the UCM Metallographic Atlas (Madrid), NASA Kennedy Space Center and the NTSB.
      </p>
      <ul className="gallery-grid">
        {photoList.map((p) => (
          <li key={p.id}>
            <figure className="gallery-item">
              <img src={`${import.meta.env.BASE_URL}${p.file}`} alt={p.alt} loading="lazy" decoding="async" />
              <figcaption>
                <strong>{p.shows}</strong>
                <span className="gallery-credit">
                  <span>{p.author}</span>
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.source}
                  </a>
                  <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">
                    {p.license}
                  </a>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </main>
  )
}
