/* eslint-disable import/no-anonymous-default-export */
// Verbal Sentence glossary term
export default {
  id: 'verbal-sentence',
  term: 'Verbal Sentence',
  maoriTerm: 'Rerenga Mahi',
  shortDefinition: 'A sentence that includes an action verb, describing what someone or something is doing.',
  // This is a child term of rerenga
  parentTerm: 'rerenga',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'rerenga'],
  categoryInfo: 'Part of the Sentences (Rerenga) series',
  longDefinition: `
    Verbal sentences in te reo Māori are sentences that contain action verbs - they tell us what 
    someone or something is doing, did, or will do. These sentences typically follow a 
    Verb-Subject-Object (VSO) pattern, which is different from the Subject-Verb-Object (SVO) 
    pattern common in English.
    
    The basic structure of a verbal sentence is:
    
    [Verb Marker] + [Verb] + [Subject] + [Object/Complements]
    
    For example:
    "Kei te horoi a Hemi i te kāri." (James is washing the car.)
    
    Here, "Kei te" is the verb marker (present continuous), "horoi" is the verb (wash), 
    "a Hemi" is the subject (James), and "i te kāri" is the object (the car).
    
    Some important features of verbal sentences:
    
    1. The verb typically comes first, preceded by a tense/aspect marker.
    2. Personal names are preceded by "a" in the subject position.
    3. The object is typically preceded by "i" (direct object marker).
    4. The base form of the verb doesn't change for tense or person.
    
    Different verb markers are used to indicate different tenses and aspects.
  `,
  examples: [
    {
      maori: 'Kei te kai a Hemi i te āporo.',
      english: 'James is eating the apple.',
      explanation: 'This is a basic verbal sentence with a present continuous tense marker (kei te) and the transitive verb "kai" (to eat).',
      // Add breakdown data for sentence analysis
      breakdown: {
        sentence: [
          {
            text: 'Kei te kai a Hemi i te āporo.',
            explanation: 'This is a complete verbal sentence with the structure: TAM + verb + subject + object.',
            translation: 'James is eating the apple.'
          }
        ],
        clause: [
          {
            text: 'Kei te kai a Hemi i te āporo',
            explanation: 'This is a verbal clause with a subject and direct object.',
            translation: 'James is eating the apple'
          }
        ],
        phrase: [
          {
            text: 'Kei te kai',
            explanation: 'This is a verb phrase (kīanga tūmahi) with the present continuous tense marker "kei te" and the verb "kai".',
            translation: 'is eating',
            structure: {
              preposed: 'Kei te',
              nucleus: 'kai',
              postposed: null
            }
          },
          {
            text: 'a Hemi',
            explanation: 'This is a proper noun phrase (kīanga tūingoa) with the personal article "a" and the proper noun "Hemi".',
            translation: 'James',
            structure: {
              preposed: 'a',
              nucleus: 'Hemi',
              postposed: null
            }
          },
          {
            text: 'i te āporo',
            explanation: 'This is a direct object noun phrase (kīanga tūingoa) with the accusative marker "i", the determiner "te" and the noun "āporo".',
            translation: 'the apple',
            structure: {
              preposed: 'i te',
              nucleus: 'āporo',
              postposed: null
            }
          }
        ],
        word: [
          {
            text: 'Kei te',
            explanation: 'This is the present continuous tense/aspect/mood (TAM) marker.',
            translation: 'is (present continuous)'
          },
          {
            text: 'kai',
            explanation: 'This is a transitive verb meaning "to eat".',
            translation: 'eat'
          },
          {
            text: 'a',
            explanation: 'This is the personal article used before proper nouns when they are the subject of a verb.',
            translation: '[personal article]'
          },
          {
            text: 'Hemi',
            explanation: 'This is a proper noun, the Māori form of "James".',
            translation: 'James'
          },
          {
            text: 'i',
            explanation: 'This is the accusative marker that introduces the direct object of a verb.',
            translation: '[accusative marker]'
          },
          {
            text: 'te',
            explanation: 'This is the singular definite article.',
            translation: 'the'
          },
          {
            text: 'āporo',
            explanation: 'This is a common noun meaning "apple".',
            translation: 'apple'
          }
        ]
      }
    },
    {
      maori: 'Kei te kōrero a Pita ki a Mere.',
      english: 'Peter is talking to Mary.',
      explanation: 'Present continuous verbal sentence with subject (a Pita) and indirect object (ki a Mere).'
    },
    {
      maori: 'I haere mātou ki te tāone inanahi.',
      english: 'We went to town yesterday.',
      explanation: 'Past tense verbal sentence with time adverbial (inanahi - yesterday).'
    },
    {
      maori: 'Ka whakatika a Tama i te waka āpōpō.',
      english: 'Tama will fix the car tomorrow.',
      explanation: 'Future tense verbal sentence with a direct object (i te waka).'
    }
  ],
  relatedTerms: ['tohu-mahi', 'hanganga-rerenga', 'tumahi', 'rerenga', 'kianga-tumahi']
};