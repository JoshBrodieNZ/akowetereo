// Pūingoa (Nominal Particles) glossary term
export default {
  id: 'puingoa',
  term: 'Nominal Particles',
  maoriTerm: 'Pūingoa',
  shortDefinition: 'Particles that introduce nouns or noun phrases and indicate their role in a sentence.',
  // This is a child term of punga
  parentTerm: 'punga',
  hierarchyLevel: 2,
  breadcrumbPath: ['punga'],
  categoryInfo: 'Part of the Particles (Punga) series',
  // This term is also a parent to subtypes
  isParent: true,
  childTerms: ['pumau', 'puhono'],
  categoryTitle: 'Types of Nominal Particles',
  longDefinition: `
    Pūingoa (nominal particles) are a fundamental class of punga (particles) in te reo Māori that 
    precede nouns or noun phrases. These particles serve to introduce nouns and provide crucial 
    information about their role in the sentence, their specificity, and whether they are singular 
    or plural.
    
    Nominal particles in te reo Māori fall into two main categories:
    
    1. **Pūmau (Determiners)**
       - These particles specify the identity or quantity of the noun
       - Include articles like "te" (the, singular), "ngā" (the, plural), "he" (a/some)
       - Include demonstratives like "tēnei" (this), "tēnā" (that), "tērā" (that over there)
       - Example: "te whare" (the house), "ngā whare" (the houses), "he whare" (a house/houses)
    
    2. **Pūhono (Prepositions)**
       - These particles show the relationship between the noun and other elements
       - Include prepositions like "ki" (to), "i" (from, by), "mō" (for), "ko" (topic marker)
       - Example: "ki te whare" (to the house), "i te whare" (from the house)
    
    The choice of nominal particle is crucial for constructing grammatically correct sentences 
    in te reo Māori. For example:
    
    - "te" specifies a singular, definite noun: "te whare" (the house)
    - "ngā" specifies a plural, definite noun: "ngā whare" (the houses)
    - "he" indicates an indefinite noun (either singular or plural): "he whare" (a house/houses)
    - "a" is used before personal names and some pronouns: "a Mere" (Mary)
    
    Within the pūhono (prepositions) category, particles can indicate various relationships:
    - "ki" shows movement towards or recipient: "ki a Mere" (to Mary)
    - "i" indicates source, location, or agent: "i te whare" (from/at the house)
    - "mō" indicates purpose or beneficiary: "mō te tamaiti" (for the child)
    
    Understanding and correctly using nominal particles is essential for forming proper 
    noun phrases and sentences in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te haere te tamaiti ki te kura.',
      english: 'The child is going to school.',
      explanation: 'The nominal particles "te" introduce the definite, singular nouns "tamaiti" and "kura", while "ki" shows direction.'
    },
    {
      maori: 'He tino pai ngā āporo o tēnei mara.',
      english: 'The apples from this garden are very good.',
      explanation: 'The nominal particle "ngā" indicates the definite, plural noun "āporo", while "o" indicates possession and "tēnei" is a demonstrative.'
    },
    {
      maori: 'Ko Mere tēnei.',
      english: 'This is Mary.',
      explanation: 'The nominal particle "ko" introduces the name "Mere" as the topic of the sentence.'
    },
    {
      maori: 'I homaingia e ia he koha mō ngā manuhiri.',
      english: 'She gave a gift for the visitors.',
      explanation: 'The nominal particles "he" (indefinite) introduces "koha", "mō" indicates purpose, and "ngā" (definite, plural) introduces "manuhiri".'
    }
  ],
  relatedTerms: ['kianga-tuingoa', 'tuingoa']
};