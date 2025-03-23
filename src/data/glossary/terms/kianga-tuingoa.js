// Noun Phrase glossary term
export default {
  id: 'noun-phrase',
  term: 'Noun Phrase',
  maoriTerm: 'Kīanga Tūingoa',
  shortDefinition: 'A group of words centered around a noun, often including articles, adjectives, and modifiers.',
  longDefinition: `
    A noun phrase in te reo Māori typically consists of a central noun along with various modifiers 
    that provide more information about that noun. The structure of noun phrases in te reo Māori 
    differs from English in several important ways.
    
    In te reo Māori, noun phrases generally follow this pattern:
    
    [Determiner/Article] + [Noun] + [Modifier(s)]
    
    For example:
    - "te whare" (the house)
    - "te whare nui" (the big house)
    
    Articles in te reo Māori include:
    - "te" (the, singular)
    - "ngā" (the, plural)
    - "he" (a/an/some, indefinite)
    
    Unlike English, adjectives follow the noun they modify. For example, "whare nui" 
    (literally "house big") rather than "big house" as in English.
    
    Possession is also handled differently, using particles like "o" and "a" to indicate 
    relationships between the possessor and possessed item.
  `,
  examples: [
    {
      maori: 'te pukapuka',
      english: 'the book',
      explanation: 'Simple noun phrase with article (te) and noun (pukapuka).'
    },
    {
      maori: 'ngā pukapuka maha',
      english: 'the many books',
      explanation: 'Noun phrase with plural article (ngā), noun (pukapuka), and modifier (maha).'
    },
    {
      maori: 'te pukapuka a te kaiako',
      english: 'the teacher\'s book',
      explanation: 'Noun phrase showing possession using "a" (alienable possession).'
    }
  ],
  relatedTerms: ['tuingoa', 'kianga', 'pumau', 'puingoa', 'a-o-categories']
};