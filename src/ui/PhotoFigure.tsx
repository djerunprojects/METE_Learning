import { photos } from '../content/photos'
import type { PhotoId } from '../content/photos'

/** A real micrograph or photo with its credit line (author, source, licence). */
export function PhotoFigure({ id }: { id: PhotoId }) {
  const p = photos[id]
  return (
    <figure className="photo-figure">
      <img src={`${import.meta.env.BASE_URL}${p.file}`} alt={p.alt} loading="lazy" decoding="async" />
      <figcaption>
        <span>{p.author}</span>
        <a href={p.url} target="_blank" rel="noreferrer">
          {p.source}
        </a>
        <a href={p.licenseUrl} target="_blank" rel="noreferrer">
          {p.license}
        </a>
      </figcaption>
    </figure>
  )
}
