import type { CommunityHomeBundle } from '../types'
import {
  buildCompactTinyCabin,
  buildNordicMinimalistBarnhouse,
  buildPacificNorthwestAframe,
} from './cabins-and-nordic'
import {
  buildCoastalStiltedBeachHouse,
  buildJapaneseEngawaPavilion,
  buildSpanishMediterraneanVilla,
} from './coastal-and-global'
import {
  buildBackyardStudioAdu,
  buildDesertCourtyardModern,
  buildUrbanRowTownhouse,
} from './modern'
import {
  buildCaliforniaMidcenturyRanch,
  buildCraftsmanBungalow,
  buildModernFarmhouse2Story,
} from './traditional'

export const COMMUNITY_HOME_BUILDERS: ReadonlyArray<() => CommunityHomeBundle> = [
  buildDesertCourtyardModern,
  buildPacificNorthwestAframe,
  buildCaliforniaMidcenturyRanch,
  buildBackyardStudioAdu,
  buildCraftsmanBungalow,
  buildModernFarmhouse2Story,
  buildNordicMinimalistBarnhouse,
  buildUrbanRowTownhouse,
  buildSpanishMediterraneanVilla,
  buildCoastalStiltedBeachHouse,
  buildJapaneseEngawaPavilion,
  buildCompactTinyCabin,
]

export function buildAllCommunityHomes(): CommunityHomeBundle[] {
  return COMMUNITY_HOME_BUILDERS.map((fn) => fn())
}
