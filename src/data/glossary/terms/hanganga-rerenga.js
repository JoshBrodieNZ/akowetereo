// Sentence Structure glossary term
export default {
  id: 'sentence-structure',
  term: 'Sentence Structure',
  maoriTerm: 'Hanganga Rerenga',
  shortDefinition: 'The arrangement of words and phrases to create meaningful sentences in te reo Māori.',
  // This is a parent term
  isParent: true,
  childTerms: ['sentence-components', 'clause-types', 'phrase-types', 'sentence-types'],
  hierarchyLevel: 1,
  categoryTitle: 'Sentence Structure Components',
  longDefinition: `
    Te reo Māori uses several distinct sentence patterns that differ from English. The two major 
    sentence types are verbal sentences (containing action verbs) and nominal sentences (describing 
    states of being or relationships).
    
    Verbal sentences typically follow a VSO (Verb-Subject-Object) pattern:
    [Verb Marker] + [Verb] + [Subject] + [Object/Modifiers]
    
    For example:
    - "Kei te kai a Hemi i te āporo." (Hemi is eating the apple.)
    
    Nominal sentences describe states or identities and don't use action verbs. 
    Common patterns include:
    
    1. "He" sentences for classification:
    "He kaiako ia." (She is a teacher.)
    
    2. "Ko" sentences for identification:
    "Ko Tāmaki Makaurau tēnei." (This is Auckland.)
    
    3. "Sentences with "he" + adjective for states:
    "He pai tēnei kai." (This food is good.)
    
    Understanding these basic patterns is essential for constructing grammatically 
    correct sentences in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te mahi a Mere i āna mahi kāinga.',
      english: 'Mary is doing her homework.',
      explanation: 'Verbal sentence following the pattern: Verb Marker + Verb + Subject + Object.'
    },
    {
      maori: 'He ātaahua tō whare.',
      english: 'Your house is beautiful.',
      explanation: 'Nominal sentence using "he" with an adjective to describe a state.'
    },
    {
      maori: 'Ko wai tō ingoa?',
      english: 'What is your name?',
      explanation: 'Question using "ko" for identification.'
    }
  ],
  relatedTerms: ['rerenga', 'rerenga-mahi', 'rerenga-ingoa', 'rerepātai']
};