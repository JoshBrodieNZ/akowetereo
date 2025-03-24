// Pūriro (Possessive Particles) glossary term
export default {
  id: 'puriro',
  term: 'Possessive Particles',
  maoriTerm: 'Pūriro',
  shortDefinition: 'Particles that indicate possession or ownership relationships.',
  // This is a child term of punga
  parentTerm: 'punga',
  hierarchyLevel: 2,
  breadcrumbPath: ['punga'],
  categoryInfo: 'Part of the Particles (Punga) series',
  longDefinition: `
    Pūriro (possessive particles) are a specialized class of punga (particles) in te reo Māori that 
    indicate ownership or possession relationships. These particles provide crucial information about 
    who possesses what and the nature of that possessive relationship.
    
    Possessive particles in te reo Māori are distinctive because they encode information about both:
    
    1. **The possessor** - Who owns or possesses something
    
    2. **The possession category** - Whether the relationship falls into the A-category or O-category
       (A-category typically involves dominant, controlled, or acquired relationships, while O-category
       typically involves inherent, intimate, or superior relationships)
    
    The main possessive particles include:
    
    - **Tā** - Singular possessor, A-category possession
      Example: "tā te tamaiti pukapuka" (the child's book - where the child acquired the book)
    
    - **Tō** - Singular possessor, O-category possession
      Example: "tō te tamaiti matua" (the child's parent - an inherent relationship)
    
    - **Ā** - Plural possessor or possessum, A-category possession
      Example: "ā ngā tamariki pukapuka" (the children's books)
    
    - **Ō** - Plural possessor or possessum, O-category possession
      Example: "ō ngā tamariki mātua" (the children's parents)
    
    Possessive particles combine with pronouns to form possessive pronouns:
    
    - "tāku" / "tōku" - my (singular, A/O category)
    - "āku" / "ōku" - my (plural possessum, A/O category)
    - "tāu" / "tōu" - your (singular, A/O category)
    - "āu" / "ōu" - your (plural possessum, A/O category)
    
    Understanding the correct use of possessive particles is essential for expressing ownership 
    relationships accurately in te reo Māori, as using the wrong category (A vs. O) can subtly 
    change the implied nature of the relationship.
  `,
  examples: [
    {
      maori: 'Ko tēnei te pukapuka ā Hemi.',
      english: 'This is James\' book.',
      explanation: 'The possessive particle "ā" indicates A-category possession of the book by James (an acquired item).'
    },
    {
      maori: 'Kei hea tō whaea?',
      english: 'Where is your mother?',
      explanation: 'The possessive particle "tō" combines with the pronoun "you" to form "your" in relation to mother (an O-category relationship).'
    },
    {
      maori: 'He nui tō rātou whare.',
      english: 'Their house is big.',
      explanation: 'The possessive particle "tō" indicates O-category possession (a house being in the O-category) with "rātou" (they/them) as the possessors.'
    },
    {
      maori: 'Kua ngaro aku kī.',
      english: 'My keys are lost.',
      explanation: 'The possessive particle and pronoun combine to form "aku" (my, plural possessum, A-category) in relation to keys (an acquired item).'
    }
  ],
  relatedTerms: ['tukapi-riro', 'whenua-a-o']
};