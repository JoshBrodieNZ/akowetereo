/* eslint-disable import/no-anonymous-default-export */
// Particles (Punga) glossary term
export default {
  id: 'punga',
  validated: true,
  term: 'Particles',
  maoriTerm: 'Punga',
  shortDefinition: 'Small words that provide grammatical information and context in te reo Māori sentences.',
  isParent: true,
  childTerms: [
    'pumahi',
    'puwahi',
    'adverbial-directional',
    'puhea',
    'puingoa',
    'puriro',
    'pumau'
  ],
  hierarchyLevel: 1,
  categoryTitle: 'Types of Particles',
  longDefinition: `Punga (particles) are small but crucial elements in te reo Māori grammar. Unlike tumu (base words) which carry the core meaning, particles provide grammatical structure, context, and additional information about how the base words relate to each other.
    
Particles typically come before or after a base word and help to:
  - Indicate tense, aspect, and mood
  - Show relationships between words
  - Mark location or direction
  - Identify possession
  - Structure questions
  - Link parts of sentences together
    
The main types of particles include:
    
  1. [[ref|Pūmahi|pumahi]] (verbal particles) - Words like "ka," "kua," "i," "e...ana," and "kei te" that indicate when an action occurs and how it unfolds
  2. [[ref|Pūwahi|puwahi]] (locative particles) - Words like "i," "hei," and "kei" used with locations
  3. [[ref|Pūanga|adverbial-directional]] (directional particles) - Words like "mai," "atu," "ake," and "iho" that show direction
  4. [[ref|Pūhea|puhea]] (positional particles) - Words like "nei," "nā," and "rā" that show proximity
  5. [[ref|Pūingoa|puingoa]] (nominal particles) - Words like "te," "ngā," "he," "a," and "o" that introduce nouns
  6. [[ref|Pūriro|puriro]] (possessive particles) - Words like "tā," "tō," "ā," and "ō" that indicate possession
    
Understanding particles is essential for constructing grammatically correct sentences in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te kai a Mere i te āporo.',
      english: 'Mary is eating the apple.',
      explanation: 'Particles include: "kei te" (present continuous marker), "a" (personal article), "i" (object marker), and "te" (definite article).'
    },
    {
      maori: 'I haere atu rātou ki te tāone inanahi.',
      english: 'They went to town yesterday.',
      explanation: 'Particles include: "i" (past tense marker), "atu" (directional particle meaning "away"), "ki" (directional particle), and "te" (definite article).'
    }
  ],
  relatedTerms: [
    'tumu'
  ]
};