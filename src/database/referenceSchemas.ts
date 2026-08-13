import type { RxJsonSchema } from 'rxdb';

import type {
  CityDocument,
  GenderDocument,
  LanguageDocument,
  NamedReferenceDocument,
  StateDocument,
} from './referenceTypes';

const createNamedReferenceSchema = (
  title: string,
): RxJsonSchema<NamedReferenceDocument> => ({
  additionalProperties: false,
  indexes: ['name'],
  primaryKey: 'id',
  properties: {
    code: {
      maxLength: 50,
      type: 'string',
    },
    id: {
      maxLength: 64,
      type: 'string',
    },
    name: {
      maxLength: 200,
      type: 'string',
    },
    updatedAt: {
      format: 'date-time',
      maxLength: 40,
      type: 'string',
    },
  },
  required: ['id', 'name', 'updatedAt'],
  title,
  type: 'object',
  version: 0,
});

export const languageSchema: RxJsonSchema<LanguageDocument> =
  createNamedReferenceSchema('language');

export const genderSchema: RxJsonSchema<GenderDocument> =
  createNamedReferenceSchema('gender');

export const stateSchema: RxJsonSchema<StateDocument> =
  createNamedReferenceSchema('state');

export const citySchema: RxJsonSchema<CityDocument> = {
  additionalProperties: false,
  indexes: ['name', 'stateId', ['stateId', 'name']],
  primaryKey: 'id',
  properties: {
    id: {
      maxLength: 64,
      type: 'string',
    },
    name: {
      maxLength: 200,
      type: 'string',
    },
    stateId: {
      maxLength: 64,
      type: 'string',
    },
    updatedAt: {
      format: 'date-time',
      maxLength: 40,
      type: 'string',
    },
  },
  required: ['id', 'name', 'stateId', 'updatedAt'],
  title: 'city',
  type: 'object',
  version: 0,
};
