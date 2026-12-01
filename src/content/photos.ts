// Real micrographs and photos used in questions. Every image needs a free licence and a full credit
// (shown under the image and in Settings → Image credits). Files live in `public/micrographs/`.

export interface Photo {
  id: string
  file: string
  /** Neutral description for screen readers that does not give the answer away. */
  alt: string
  /** What the source record says the image shows (kept for checking, not shown before answering). */
  shows: string
  author: string
  source: string
  url: string
  license: string
  licenseUrl: string
}

const DOITPOMS = 'DoITPoMS Micrograph Library, University of Cambridge'
const CC_NC_SA = 'CC BY-NC-SA 4.0'
const CC_NC_SA_URL = 'https://creativecommons.org/licenses/by-nc-sa/4.0/'

export const photos = {
  pearlite_doitpoms_14: {
    id: 'pearlite_doitpoms_14',
    file: 'micrographs/pearlite.webp',
    alt: 'Light micrograph of an etched plain carbon steel (scale bar 200 µm).',
    shows: 'Fe, C 0.8 (wt%), eutectoid transformation: coarse pearlite',
    author: 'Prof T W Clyne',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=14',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  martensite_doitpoms_45: {
    id: 'martensite_doitpoms_45',
    file: 'micrographs/martensite.webp',
    alt: 'Light micrograph of a quenched iron alloy (scale bar 200 µm).',
    shows: 'Fe, Ni 30, C 0.3 (wt%), quenched: martensite plates',
    author: 'Prof T W Clyne',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=45',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  bainite_doitpoms_135: {
    id: 'bainite_doitpoms_135',
    file: 'micrographs/bainite.webp',
    alt: 'Transmission electron micrograph of a high-carbon steel (scale bar 1.5 µm).',
    shows: 'High-carbon steel held at 250 °C for 25 days: laths of bainitic ferrite with thin films of austenite',
    author: 'Prof H K D H Bhadeshia',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=135',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
} satisfies Record<string, Photo>

export type PhotoId = keyof typeof photos
export const photoList: Photo[] = Object.values(photos)
