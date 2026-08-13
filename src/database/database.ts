import {
  createRxDatabase,
  type RxCollection,
  type RxDatabase,
  type RxStorage,
} from 'rxdb';

import {
  citySchema,
  genderSchema,
  languageSchema,
  stateSchema,
} from './referenceSchemas';
import type {
  CityDocument,
  GenderDocument,
  LanguageDocument,
  StateDocument,
} from './referenceTypes';

export interface ReferenceCollections {
  cities: RxCollection<CityDocument>;
  genders: RxCollection<GenderDocument>;
  languages: RxCollection<LanguageDocument>;
  states: RxCollection<StateDocument>;
}

export type ReferenceDatabase = RxDatabase<ReferenceCollections>;
export type ReferenceStorage = RxStorage<unknown, unknown>;

export const initializeReferenceDatabase = async (
  storage: ReferenceStorage,
): Promise<ReferenceDatabase> => {
  const database = await createRxDatabase<ReferenceCollections>({
    multiInstance: false,
    name: 'hamjobsreference',
    storage,
  });

  await database.addCollections({
    cities: { schema: citySchema },
    genders: { schema: genderSchema },
    languages: { schema: languageSchema },
    states: { schema: stateSchema },
  });

  return database;
};
