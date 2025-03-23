/**
 * Common vocabulary words and particles
 * 
 * Each word has a unique ID prefixed with 'w-' to distinguish
 * from the older ID format and to avoid collisions.
 */
export default {
  // Te - the (singular)
  'w-te': {
    id: 'w-te',
    maori: 'te',
    english: 'the, singular definite article',
    example: 'Kei hea te pukapuka?',
    exampleTranslation: 'Where is the book?',
    note: 'The most common word in te reo Māori. [[Te|punga]] is a [[particle|punga]] that marks definite singular nouns.'
  },
  
  // I - at, past tense marker, object marker
  'w-i': {
    id: 'w-i',
    maori: 'i',
    english: 'at, past tense marker, object marker',
    example: 'I haere au ki te kura i nanahi.',
    exampleTranslation: 'I went to school yesterday.',
    note: 'Has multiple grammatical functions depending on context. Can be a [[past tense marker|verb-marker]] or an [[object marker|verb-marker]].'
  },
  
  // He - a, an, some
  'w-he': {
    id: 'w-he',
    maori: 'he',
    english: 'a, an, some, singular indefinite article',
    example: 'He āporo tēnā.',
    exampleTranslation: 'That is an apple.',
    note: 'Used to introduce something new into the discussion. Works like "a/an" in English. A [[particle|punga]] that marks indefinite nouns.'
  },
  
  // Ki - to, towards
  'w-ki': {
    id: 'w-ki',
    maori: 'ki',
    english: 'to, towards (directional particle)',
    example: 'Haere ki te whare.',
    exampleTranslation: 'Go to the house.',
    note: 'Used to indicate direction or movement toward something'
  },
  
  // Ka - future/habitual tense marker
  'w-ka': {
    id: 'w-ka',
    maori: 'ka',
    english: 'future/habitual tense marker',
    example: 'Ka haere au ki te tāone āpōpō.',
    exampleTranslation: 'I will go to town tomorrow.',
    note: 'Used to indicate actions that will happen or happen regularly'
  },
  
  // Kei - at, present location
  'w-kei': {
    id: 'w-kei',
    maori: 'kei',
    english: 'at, present location preposition',
    example: 'Kei te whare ia.',
    exampleTranslation: 'He/she is at home.',
    note: 'Used to indicate present location or state'
  },
  
  // Kia - to, toward, let
  'w-kia': {
    id: 'w-kia',
    maori: 'kia',
    english: 'to, toward, let, subjunctive particle',
    example: 'Kia ora!',
    exampleTranslation: 'Hello!/Be well!',
    note: 'Famous in the greeting "kia ora" but has many other uses'
  },
  
  // Kua - perfect tense marker
  'w-kua': {
    id: 'w-kua',
    maori: 'kua',
    english: 'perfect tense marker (completed action)',
    example: 'Kua mutu te mahi.',
    exampleTranslation: 'The work has finished.',
    note: 'Indicates an action that has been completed'
  },
  
  // Ko - focus particle
  'w-ko': {
    id: 'w-ko',
    maori: 'ko',
    english: 'focus particle, identifying marker',
    example: 'Ko wai tō ingoa?',
    exampleTranslation: 'What is your name?',
    note: 'Used in introductions and to identify or focus on something'
  },
  
  // E - vocative, agent marker
  'w-e': {
    id: 'w-e',
    maori: 'e',
    english: 'by, agent marker, vocative particle',
    example: 'E Hemi, haere mai!',
    exampleTranslation: 'Hey James, come here!',
    note: 'Used in several ways including addressing someone directly'
  },
  
  // Au - I, me
  'w-au': {
    id: 'w-au',
    maori: 'au',
    english: 'I, me (first person singular pronoun)',
    example: 'Kei te haere au.',
    exampleTranslation: 'I am going.',
    note: 'The pronoun "I" - one of the most essential words to know'
  },
  
  // Ngā - the (plural)
  'w-nga': {
    id: 'w-nga',
    maori: 'ngā',
    english: 'the (plural definite article)',
    example: 'Kei hea ngā pukapuka?',
    exampleTranslation: 'Where are the books?',
    note: 'Plural form of "te" - used for more than one thing'
  },
  
  // Hoki - also, too (same as verb)
  // Note: already defined in verbs.js
  
  // Tō - your (singular)
  'w-to': {
    id: 'w-to',
    maori: 'tō',
    english: 'your (singular)',
    example: 'Kei hea tō pōtae?',
    exampleTranslation: 'Where is your hat?',
    note: 'Possessive pronoun for things you own'
  },
  
  // Tēnei - this
  'w-tenei': {
    id: 'w-tenei',
    maori: 'tēnei',
    english: 'this',
    example: 'He aha tēnei?',
    exampleTranslation: 'What is this?',
    note: 'Demonstrative [[pronoun|tukapi]] for something close to the speaker'
  }
};