/* eslint-disable import/no-anonymous-default-export */
// Nominal Sentence glossary term
export default {
  id: 'nominal-sentence',
  term: 'Nominal Sentence',
  maoriTerm: 'Rerenga Ingoa',
  shortDefinition: 'A sentence without an action verb, describing states of being, identity, or relationships.',
  // This is a child term of rerenga
  parentTerm: 'rerenga',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'rerenga'],
  categoryInfo: 'Part of the Sentences (Rerenga) series',
  longDefinition: `
    Nominal sentences in te reo Māori do not contain action verbs. Instead, they describe states 
    of being, relationships, or identity. These sentences operate quite differently from their 
    English counterparts, most notably because they often don't use a verb equivalent to the 
    English "to be" (is, am, are).
    
    There are several types of nominal sentences in te reo Māori:
    
    1. Classification sentences using "he":
       "He nēhi taku tuahine." (My sister is a nurse.)
       
    2. Identification sentences using "ko":
       "Ko Aotearoa tōku kāinga." (New Zealand is my home.)
       
    3. Locational sentences using "kei":
       "Kei te whare a Pita." (Peter is at home.)
       
    4. Possessive sentences using "he... tō/tā/ō/ā":
       "He pukapuka tāku." (I have a book.)
       
    5. Descriptive sentences with "he" + adjective:
       "He mahana te rā." (The day is warm.)
    
    Understanding these patterns is essential for forming correct non-verbal sentences, 
    as simply translating English "to be" sentences word-for-word will typically result 
    in grammatically incorrect te reo Māori.
  `,
  examples: [
    {
      maori: 'He tino pai tēnei kai.',
      english: 'This food is very good.',
      explanation: 'Descriptive nominal sentence using "he" with adjective phrase (tino pai).'
    },
    {
      maori: 'Ko Tāmaki Makaurau te tāone nui rawa atu o Aotearoa.',
      english: 'Auckland is the largest city in New Zealand.',
      explanation: 'Identification nominal sentence using "ko".'
    },
    {
      maori: 'Kei tēnei whare aku hoa.',
      english: 'My friends are in this house.',
      explanation: 'Locational nominal sentence using "kei".'
    }
  ],
  relatedTerms: ['hanganga-rerenga', 'rerenga', 'tuahua']
};