import type { StaticImageData } from 'next/image'
import athensAcropolis from '@/public/images/athens-acropolis.jpg'
import athensCobblestoneStreet from '@/public/images/athens-cobblestone-street.jpg'
import athensLycabettus from '@/public/images/athens-lycabettus.jpg'
import athensMarketOlives from '@/public/images/athens-market-olives.jpg'
import athensStreet from '@/public/images/athens-street.jpg'
import athensView from '@/public/images/athens-view.jpg'
import donousaHarbour from '@/public/images/donousa-harbour.jpg'
import laptopWork from '@/public/images/laptop-work.jpg'
import paleochoraCoastRoad from '@/public/images/paleochora-coast-road.jpg'
import pargaBay from '@/public/images/parga-bay.jpg'

/**
 * Image manifest. All photographs are free (non-Unsplash+) images from Unsplash, downloaded at
 * 1800px wide and stored locally in /public/images. Source pages, photographers, "premium: false"
 * status and the Greek locations below were verified against the Unsplash API in December 2026.
 * Licence: Unsplash License (https://unsplash.com/license) — free commercial use, no attribution
 * required. Re-confirm each source page before launch, as licence terms can change.
 *
 * Subjects are stock models and locations. People shown are not candidates, staff or clients,
 * and alt text is written to describe the scene rather than imply otherwise.
 * Alt text lives in the translation files under `images`.
 */
export type ImageKey =
  | 'hero'
  | 'neighbourhood'
  | 'coast'
  | 'roadTrip'
  | 'market'
  | 'remoteWork'
  | 'island'
  | 'athensView'
  | 'athensAcropolis'
  | 'athensStreet'

export type ManifestEntry = {
  image: StaticImageData
  localPath: string
  sourcePage: string
  photographer: string
  photographerProfile: string
  licence: string
  /** Location as recorded on the Unsplash photo page, or null when the page lists none. */
  location: string | null
  placement: string
}

const UNSPLASH_LICENCE = 'Unsplash License (free commercial use) — https://unsplash.com/license'

export const imageManifest: Record<ImageKey, ManifestEntry> = {
  hero: {
    image: athensLycabettus,
    localPath: '/images/athens-lycabettus.jpg',
    sourcePage: 'https://unsplash.com/photos/athens-city-skyline-with-lycabettus-hill-C-wS_EvqLlk',
    photographer: 'Anastase Maragos',
    photographerProfile: 'https://unsplash.com/@visualsbyroyalz',
    licence: UNSPLASH_LICENCE,
    location: 'Athens, Greece',
    placement: 'Home hero; Opportunities hero',
  },
  neighbourhood: {
    image: athensCobblestoneStreet,
    localPath: '/images/athens-cobblestone-street.jpg',
    sourcePage: 'https://unsplash.com/photos/a-narrow-cobblestone-street-lined-with-potted-plants-sukW98lrXy4',
    photographer: 'Matt Cramblett',
    photographerProfile: 'https://unsplash.com/@mcramblett',
    licence: UNSPLASH_LICENCE,
    location: 'Athens, Greece',
    placement: 'Home — Life in Greece (neighbourhoods)',
  },
  coast: {
    image: pargaBay,
    localPath: '/images/parga-bay.jpg',
    sourcePage: 'https://unsplash.com/photos/boats-anchored-in-a-clear-turquoise-bay-with-rocky-cliffs-ua0dNg4v-F0',
    photographer: 'Renaldo Kodra',
    photographerProfile: 'https://unsplash.com/@renaldo97',
    licence: UNSPLASH_LICENCE,
    location: 'Parga, Greece',
    placement: 'Home — Life in Greece (coast)',
  },
  roadTrip: {
    image: paleochoraCoastRoad,
    localPath: '/images/paleochora-coast-road.jpg',
    sourcePage: 'https://unsplash.com/photos/coastal-road-with-greek-flag-S0d3bzeWoq4',
    photographer: 'Island Hopper Crete',
    photographerProfile: 'https://unsplash.com/@islandhoppercrete',
    licence: UNSPLASH_LICENCE,
    location: 'Paleochora, Crete, Greece',
    placement: 'Home — Life in Greece (road trips); How it works hero',
  },
  market: {
    image: athensMarketOlives,
    localPath: '/images/athens-market-olives.jpg',
    sourcePage: 'https://unsplash.com/photos/a-display-of-olives-for-sale-in-a-grocery-store-nKCcRdD0Buw',
    photographer: 'John Cameron',
    photographerProfile: 'https://unsplash.com/@john_cameron',
    licence: UNSPLASH_LICENCE,
    location: 'Athens Central Market, Athens, Greece',
    placement: 'Home — Life in Greece (food and markets)',
  },
  remoteWork: {
    image: laptopWork,
    localPath: '/images/laptop-work.jpg',
    sourcePage:
      'https://unsplash.com/photos/man-in-red-and-black-crew-neck-t-shirt-using-silver-macbook-wrdvOKfgzRo',
    photographer: 'airfocus',
    photographerProfile: 'https://unsplash.com/@airfocus',
    licence: UNSPLASH_LICENCE,
    // Not photographed in Greece; caption and alt text do not claim a location.
    // TODO: replace with a verified Greece-located remote-work photo if one is found.
    location: null,
    placement: 'Home — Life in Greece (working remotely); Contact',
  },
  island: {
    image: donousaHarbour,
    localPath: '/images/donousa-harbour.jpg',
    sourcePage: 'https://unsplash.com/photos/greek-island-harbor-with-white-buildings-and-blue-water-Ha8i84k3QZI',
    photographer: 'DD GR',
    photographerProfile: 'https://unsplash.com/@anandass',
    licence: UNSPLASH_LICENCE,
    location: 'Donousa, Cyclades, Greece',
    placement: 'Home — Why Greece',
  },
  athensView: {
    image: athensView,
    localPath: '/images/athens-view.jpg',
    sourcePage: 'https://unsplash.com/photos/a-view-of-a-city-from-a-high-point-of-view-UHcnIzIFZw8',
    photographer: 'Rafael Hoyos Weht',
    photographerProfile: 'https://unsplash.com/@rhweht',
    licence: UNSPLASH_LICENCE,
    location: 'Athens, Greece',
    placement: 'Languages and countries hero',
  },
  athensAcropolis: {
    image: athensAcropolis,
    localPath: '/images/athens-acropolis.jpg',
    sourcePage: 'https://unsplash.com/photos/acropolis-of-athens-at-golden-hour-yqBvJJ8jGBQ',
    photographer: 'Constantinos Kollias',
    photographerProfile: 'https://unsplash.com/@ckollias',
    licence: UNSPLASH_LICENCE,
    location: 'Athens, Greece',
    placement: 'About — hero; Home — Life in Greece (city life)',
  },
  athensStreet: {
    image: athensStreet,
    localPath: '/images/athens-street.jpg',
    sourcePage: 'https://unsplash.com/photos/people-walking-on-street-near-building-during-daytime-qGtpTQrN7VU',
    photographer: 'Despina Galani',
    photographerProfile: 'https://unsplash.com/@despinagalani',
    licence: UNSPLASH_LICENCE,
    location: 'Athens, Greece',
    placement: 'About — Greece section; Careers hero',
  },
}
