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
  cleavage_doitpoms_75: {
    id: 'cleavage_doitpoms_75',
    file: 'micrographs/fracture-cleavage.webp',
    alt: 'Scanning electron micrograph of a fracture surface of a notched metal bar (scale bar 1000 µm).',
    shows: 'Notched zinc broken by impact at room temperature: cleavage fracture',
    author: 'Prof T W Clyne',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=75',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  intergranular_doitpoms_146: {
    id: 'intergranular_doitpoms_146',
    file: 'micrographs/fracture-intergranular.webp',
    alt: 'Scanning electron micrograph of a fracture surface of a notched steel impact specimen (scale bar 200 µm).',
    shows: 'HY100 forging steel, notched impact specimen: brittle intergranular fracture',
    author: 'S Munday',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=146',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  dimples_doitpoms_142: {
    id: 'dimples_doitpoms_142',
    file: 'micrographs/fracture-dimples.webp',
    alt: 'Scanning electron micrograph of a fracture surface of a copper bar (scale bar 20 µm).',
    shows: 'Tough pitch copper: fibrous ductile fracture by microvoid coalescence',
    author: 'K Clark',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=142',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  grey_doitpoms_381: {
    id: 'grey_doitpoms_381',
    file: 'micrographs/castiron-grey.webp',
    alt: 'Light micrograph of an etched cast iron (scale bar 100 µm).',
    shows: 'Grey cast iron: graphite flakes',
    author: 'Dr R F Cochrane',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=381',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  white_doitpoms_365: {
    id: 'white_doitpoms_365',
    file: 'micrographs/castiron-white.webp',
    alt: 'Light micrograph of an etched cast iron (scale bar 200 µm).',
    shows: 'As-cast white cast iron: pearlite dendrites in ledeburite (cementite)',
    author: 'Dr R F Cochrane',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=365',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  ductile_doitpoms_780: {
    id: 'ductile_doitpoms_780',
    file: 'micrographs/castiron-ductile.webp',
    alt: 'Light micrograph of an etched cast iron (scale bar 100 µm).',
    shows: 'Heat-treated spheroidal graphite (ductile) cast iron: graphite nodules in ferrite',
    author: 'Dr M A Yescas-Gonzalez',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=780',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  malleable_doitpoms_795: {
    id: 'malleable_doitpoms_795',
    file: 'micrographs/castiron-malleable.webp',
    alt: 'Light micrograph of an etched cast iron (scale bar 100 µm).',
    shows: 'Blackheart malleable cast iron: temper-carbon rosettes in ferrite',
    author: 'Dr M A Yescas-Gonzalez',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=795',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  twins_doitpoms_427: {
    id: 'twins_doitpoms_427',
    file: 'micrographs/grains-twins.webp',
    alt: 'Light micrograph of an etched, annealed copper alloy (scale bar 400 µm).',
    shows: 'Cu–30Zn brass, recrystallised: equiaxed alpha grains with annealing twins',
    author: 'Dr R F Cochrane',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=427',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  dendrites_doitpoms_10: {
    id: 'dendrites_doitpoms_10',
    file: 'micrographs/grains-dendrites.webp',
    alt: 'Light micrograph of an etched, as-cast copper alloy (scale bar 400 µm).',
    shows: 'Cu–30Ni, as cast: cored dendrites',
    author: 'Prof T W Clyne',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=10',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  hypoeutectic_doitpoms_1: {
    id: 'hypoeutectic_doitpoms_1',
    file: 'micrographs/twophase-hypoeutectic.webp',
    alt: 'Light micrograph of an etched, as-cast aluminium alloy (scale bar 40 µm).',
    shows: 'Al–25Cu hypoeutectic alloy: primary Al dendrites in Al–CuAl2 lamellar eutectic',
    author: 'Prof T W Clyne',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=1',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  spherulites_doitpoms_601: {
    id: 'spherulites_doitpoms_601',
    file: 'micrographs/polymer-spherulites.webp',
    alt: 'Cross-polarised light micrograph of a thin polymer film (scale bar 240 µm).',
    shows: 'Spherulites in poly-3-hydroxybutyrate (PHB), cross-polarised light',
    author: 'Prof T W Clyne',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=601',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  shortfibre_doitpoms_596: {
    id: 'shortfibre_doitpoms_596',
    file: 'micrographs/composite-shortfibre.webp',
    alt: 'Light micrograph of a polished section of a moulded plastic part (scale bar 400 µm).',
    shows: 'Polypropylene with 15 vol% short glass fibres, injection moulded',
    author: 'J A Curran',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=596',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  woven_doitpoms_670: {
    id: 'woven_doitpoms_670',
    file: 'micrographs/composite-woven.webp',
    alt: 'Light micrograph of a polished section of a fibre composite (scale bar 400 µm).',
    shows: 'Carbon–carbon composite: woven continuous carbon fibre bundles',
    author: 'Dr J Marrow',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=670',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
  sintering_doitpoms_628: {
    id: 'sintering_doitpoms_628',
    file: 'micrographs/ceramic-sintering.webp',
    alt: 'Scanning electron micrograph of a partly sintered salt (NaCl) powder compact (scale bar 140 µm).',
    shows: 'Sintered salt (NaCl) particles joined by necks',
    author: 'J A Curran',
    source: DOITPOMS,
    url: 'https://www.doitpoms.ac.uk/miclib/full_record.php?id=628',
    license: CC_NC_SA,
    licenseUrl: CC_NC_SA_URL,
  },
} satisfies Record<string, Photo>

export type PhotoId = keyof typeof photos
export const photoList: Photo[] = Object.values(photos)
