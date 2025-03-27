// Base Words (Tumu) glossary term
export default {
  id: 'tumu',
  validated: true,
  term: 'Base Words',
  maoriTerm: 'Tumu',
  shortDefinition: 'Words that convey the core meaning of a sentence in te reo Māori.',
  isParent: true,
  childTerms: [
    'tuingoa',
    'tumahi',
    'tuahua',
    'tukapi',
    'tupatai'
  ],
  hierarchyLevel: 1,
  categoryTitle: 'Types of Base Words',
  longDefinition: `
    In te reo Māori, words are typically classified as either tumu (bases) or [[ref|punga|punga]] (particles). 
    
    These are essential word categories to understand when considering [[ref|phrases|kianga]] because a phrase is made up of a base surrounded by optional particles.
    
    Tumu (base words) convey the core meaning of the sentence and are also known as "kupu kiko" or "content words." They are the essential building blocks that carry the main information in communication.
    
    Base words include:
    
    - [[ref|Tūingoa|tuingoa]] (nouns) - Words referring to things, people, animals, or ideas
    - [[ref|Tūmahi|tumahi]] (verbs) - Words describing actions or states of being
    - [[ref|Tūāhua|tuahua]] (adjectives) - Words describing qualities of nouns
    - [[ref|Tūkapi|tukapi]] (pronouns) - Words that substitute for nouns
    - [[ref|Tūpātai|tupatai]] (interrogatives) - Words used to form questions
    
    For example, in the sentence "Kei te kai au i te āporo" (I am eating the apple), 
    the words "kai" (eat), "au" (I), and "āporo" (apple) are tumu—they provide the key information about who is doing what to what. The other words are particles that 
    provide grammatical structure.
  `,
  examples: [
    {
      maori: 'Kei te ako au i te reo Māori.',
      english: 'I am learning te reo Māori.',
      explanation: 'The base words (tumu) are "ako" (learn), "au" (I), and "reo Māori" (Māori language).'
    },
    {
      maori: 'Ka haere tātou ki te moana āpōpō.',
      english: 'We will go to the beach tomorrow.',
      explanation: 'The base words are "haere" (go), "tātou" (we), "moana" (beach/sea), and "āpōpō" (tomorrow).'
    }
  ],
  relatedTerms: [
    'punga'
  ]
};