// Tumu (Base Words) glossary term
export default {
  id: 'tumu',
  term: 'Base Words',
  maoriTerm: 'Tumu',
  shortDefinition: 'Words that convey the core meaning of a sentence in te reo Māori.',
  // This is a top-level parent term
  isParent: true,
  childTerms: ['tuingoa', 'tumahi', 'tuahua', 'tukapi', 'tupatai'],
  hierarchyLevel: 1,
  categoryTitle: 'Types of Base Words',
  longDefinition: `
    In te reo Māori, words are typically classified as either tumu (bases) or punga (particles). 
    
    Tumu (base words) convey the core meaning of the sentence and are also known as "kupu kiko" 
    or "content words." They are the essential building blocks that carry the main information in 
    communication.
    
    Base words include:
    
    - Tūingoa (nouns) - Words referring to things, people, animals, or ideas
    - Tūmahi (verbs) - Words describing actions or states of being
    - Tūāhua (adjectives) - Words describing qualities of nouns
    - Tūkapi (pronouns) - Words that substitute for nouns
    - Tūpātai (interrogatives) - Words used to form questions
    
    For example, in the sentence "Kei te kai au i te āporo" (I am eating the apple), 
    the words "kai" (eat), "au" (I), and "āporo" (apple) are tumu—they provide the key 
    information about who is doing what to what. The other words are particles that 
    provide grammatical structure.
    
    Understanding the distinction between base words and particles is fundamental to 
    mastering te reo Māori grammar.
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
  relatedTerms: ['punga']
};