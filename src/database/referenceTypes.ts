export interface NamedReferenceDocument {
  code?: string;
  id: string;
  name: string;
  updatedAt: string;
}

export type LanguageDocument = NamedReferenceDocument;
export type GenderDocument = NamedReferenceDocument;
export type StateDocument = NamedReferenceDocument;

export interface CityDocument {
  id: string;
  name: string;
  stateId: string;
  updatedAt: string;
}
