// Work photos. Astro converts these to AVIF/WebP at the right sizes during the build.
// To add a photo: drop it in src/assets/work/, import it here, and add it to `work`.
import mercedesAmg from '../assets/work/mercedes-amg-gt.webp';
import buickInterior from '../assets/work/buick-interior.webp';
import focusBA from '../assets/work/ford-focus-interior-ba.webp';
import rangeRover from '../assets/work/range-rover-sport.webp';
import camaroDoor from '../assets/work/camaro-door-open.webp';
import audiWheel from '../assets/work/audi-wheel.webp';
import ramBA from '../assets/work/ram-2500-ba.webp';
import tesla from '../assets/work/tesla-model-s.webp';
import gmcInterior from '../assets/work/gmc-interior.webp';
import bmwBlue from '../assets/work/bmw-x5-blue.webp';
import hondaSeats from '../assets/work/honda-seats.webp';
import audiHoodBA from '../assets/work/audi-hood-ba.webp';
import camaroSunset from '../assets/work/camaro-sunset.webp';
import mercedesInterior from '../assets/work/mercedes-interior.webp';
import bmwBlack from '../assets/work/bmw-x5-black.webp';
import blackSedanBA from '../assets/work/black-sedan-ba.webp';
import mustang from '../assets/work/mustang.webp';
import camaroZl1 from '../assets/work/camaro-zl1.webp';

export type Kind = 'interior' | 'exterior';
export type Photo = { src: ImageMetadata; alt: string; kind: Kind; beforeAfter?: boolean; tags?: boolean /* add Before/After overlay labels (left/right) */ };

export const photos = {
  mercedesAmg: { src: mercedesAmg, alt: 'White Mercedes-AMG GT with a clean, glossy finish and black wheels', kind: 'exterior' },
  buickInterior: { src: buickInterior, alt: 'Clean tan leather interior and carpets of a Buick SUV', kind: 'interior' },
  focusBA: { src: focusBA, alt: 'Before and after: Ford Focus interior, dirty carpets and mats on the left, clean on the right', kind: 'interior', beforeAfter: true, tags: true },
  rangeRover: { src: rangeRover, alt: 'Silver Range Rover Sport freshly washed in a driveway', kind: 'exterior' },
  camaroDoor: { src: camaroDoor, alt: 'Black Chevrolet Camaro with a deep gloss, door open at sunset', kind: 'exterior' },
  audiWheel: { src: audiWheel, alt: 'Clean Audi wheel and tire on a white car', kind: 'exterior' },
  ramBA: { src: ramBA, alt: 'Before and after: muddy black Ram 2500 truck, then washed and shining', kind: 'exterior', beforeAfter: true },
  tesla: { src: tesla, alt: 'White Tesla Model S detailed in a home garage', kind: 'exterior' },
  gmcInterior: { src: gmcInterior, alt: 'Black GMC truck interior and door panel after cleaning', kind: 'interior' },
  bmwBlue: { src: bmwBlue, alt: 'Blue BMW X5 with a mirror-like hood reflection', kind: 'exterior' },
  hondaSeats: { src: hondaSeats, alt: 'Clean black leather front seats in a Honda', kind: 'interior' },
  audiHoodBA: { src: audiHoodBA, alt: 'Before and after: dull Audi hood on the left, glossy finish on the right', kind: 'exterior', beforeAfter: true, tags: true },
  camaroSunset: { src: camaroSunset, alt: 'Black Camaro with a fresh shine under a sunset sky', kind: 'exterior' },
  mercedesInterior: { src: mercedesInterior, alt: 'Dark Mercedes interior, dash and center console after detailing', kind: 'interior' },
  bmwBlack: { src: bmwBlack, alt: 'Black BMW X5 glossy after a wash, parked under trees', kind: 'exterior' },
  blackSedanBA: { src: blackSedanBA, alt: 'Before and after: dirty black sedan side panels, then a clean glossy finish', kind: 'exterior', beforeAfter: true },
  mustang: { src: mustang, alt: 'Black Ford Mustang freshly detailed in a driveway', kind: 'exterior' },
  camaroZl1: { src: camaroZl1, alt: 'Black Camaro ZL1 with a wet-look shine', kind: 'exterior' },
} satisfies Record<string, Photo>;

export const work: Photo[] = Object.values(photos);
