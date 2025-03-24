// Pūmau (Determiners) glossary term
export default {
  id: 'pumau',
  term: 'Determiners',
  maoriTerm: 'Pūmau',
  shortDefinition: 'Particles that specify the identity, definiteness, or quantity of a noun.',
  // This is a child term of puingoa
  parentTerm: 'puingoa',
  hierarchyLevel: 3,
  breadcrumbPath: ['punga', 'puingoa'],
  categoryInfo: 'Part of the Nominal Particles (Pūingoa) series',
  longDefinition: `
    Pūmau (determiners) are a subcategory of pūingoa (nominal particles) in te reo Māori that specify 
    the identity, definiteness, or quantity of a noun. They appear before nouns and help to clarify 
    which specific item is being referred to, whether we're talking about something definite or 
    indefinite, and whether it's singular or plural.
    
    The main types of pūmau include:
    
    1. **Pū Tautuhi (Definite Articles)**
       - "te" - the (singular)
       - "ngā" - the (plural)
       - Example: "te whare" (the house), "ngā whare" (the houses)
    
    2. **Pūnoa (Indefinite Articles)**
       - "he" - a, some, any (no singular/plural distinction)
       - Example: "he whare" (a house/houses)
    
    3. **Pūmoko (Proper Articles)**
       - "a" - used before proper nouns (names of people, places)
       - Example: "a Mere" (Mary), "a Aotearoa" (New Zealand)
    
    4. **Pūtohu (Demonstratives)**
       - "tēnei"/"ēnei" - this/these (near speaker)
       - "tēnā"/"ēnā" - that/those (near listener)
       - "tērā"/"ērā" - that/those (distant from both)
       - Example: "tēnei whare" (this house), "ēnei whare" (these houses)
    
    5. **Other Determiners**
       - "tētahi"/"ētahi" - a certain/some (singular/plural)
       - "taua"/"aua" - the aforementioned (singular/plural)
       - "ia" - each, every
    
    Determiners in te reo Māori often display a t/∅ alternation pattern for singular/plural forms:
    - "tēnei" (singular) → "ēnei" (plural)
    - "tētahi" (singular) → "ētahi" (plural)
    - "taua" (singular) → "aua" (plural)
    
    The correct use of determiners is essential for specifying exactly which item(s) are being 
    referred to in te reo Māori discourse, particularly since nouns themselves don't change form 
    to indicate plurality.
  `,
  examples: [
    {
      maori: 'Kei hea te kākahu whero?',
      english: 'Where is the red garment?',
      explanation: 'The determiner "te" specifies a particular, singular garment.'
    },
    {
      maori: 'He pai ēnei āporo.',
      english: 'These apples are good.',
      explanation: 'The determiner "ēnei" (these) specifies multiple apples near the speaker.'
    },
    {
      maori: 'I haere a Wiremu ki tētahi hui.',
      english: 'William went to a certain meeting.',
      explanation: 'The determiner "tētahi" indicates a specific but not previously mentioned meeting.'
    },
    {
      maori: 'Kua hoki mai aua tangata.',
      english: 'Those people (previously mentioned) have returned.',
      explanation: 'The determiner "aua" refers to people who have been mentioned before in the conversation.'
    }
  ],
  relatedTerms: ['puhono', 'puhea', 'tuingoa']
};