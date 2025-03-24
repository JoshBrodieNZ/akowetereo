// Verbal Sentence glossary term
export default {
  id: 'verbal-sentence',
  term: 'Verbal Sentence',
  maoriTerm: 'Rerenga Mahi',
  shortDefinition: 'A sentence that includes an action verb, describing what someone or something is doing.',
  // This is a child term of sentence-types
  parentTerm: 'sentence-types',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'sentence-types'],
  categoryInfo: 'Part of the Sentence Types (Momo Rerenga) series',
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