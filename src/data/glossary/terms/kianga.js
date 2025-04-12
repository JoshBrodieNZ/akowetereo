/* eslint-disable import/no-anonymous-default-export */
// Kīanga (Phrases) glossary term
export default {
  id: 'kianga',
  term: 'Phrases',
  maoriTerm: 'Kīanga',
  shortDefinition: 'A group of related words that function as a unit within a sentence in te reo Māori.',
  // This is a child term of sentence-structure and parent to phrase types
  parentTerm: 'sentence-structure',
  hierarchyLevel: 2,
  breadcrumbPath: ['sentence-structure'],
  categoryInfo: 'Part of the Sentence Structure (Hanganga Rerenga) series',
  // This term is also a parent
  isParent: true,
  childTerms: ['kianga-tumahi', 'kianga-tuingoa', 'kianga-puhono', 'kianga-tuke', 'kianga-tuahua'],
  categoryTitle: 'Types of Phrases',
  longDefinition: `
    Kīanga (phrases) are groups of related words that function together as a unit within a sentence 
    in te reo Māori. They are a level of language structure between individual words and clauses.
    
    Each phrase in te reo Māori typically has a three-part structure:
    
    1. **Preposed periphery** - Particles that come before the nucleus
    2. **Nucleus** - The core part containing base words (tumu)
    3. **Postposed periphery** - Particles that come after the nucleus
    
    For example, in the phrase "ki runga ake" (upwards):
    - "ki" is the preposed periphery
    - "runga" is the nucleus
    - "ake" is the postposed periphery
    
    There are three main types of phrases in te reo Māori:
    
    1. **Kīanga Tūmahi (Verb Phrases)**
       - Begin with verbal particles (pūmahi) or function as commands
       - Typically form the predicate of a sentence
       - Example: "Kei te kai" (is eating)
    
    2. **Kīanga Tūingoa (Noun Phrases)**
       - Contain nouns or pronouns as the base
       - Begin with determiners (pūmau)
       - Often function as the subject of a clause
       - Example: "te whare nui" (the big house)
    
    3. **Kīanga Pūhono (Prepositional Phrases)**
       - Begin with prepositions (pūhono)
       - Often function as comments providing additional information
       - Include several subtypes:
         - Kīanga Whakatairite (Comparative Phrases)
         - Kīanga Tūāhua (Adjective Phrases)
         - Kīanga Tūkē (Adverbial Phrases)
         - Kīanga Whakamārama (Explanatory Phrases)
         - Kīanga Hono (Conjunctive Phrases)
       - Example: "ki te kura" (to the school)
    
    Understanding phrases and their functions is crucial for constructing grammatically 
    correct and natural-sounding sentences in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te haere te tangata ki te whare.',
      english: 'The person is going to the house.',
      explanation: 'This sentence contains three phrases: "Kei te haere" (verb phrase), "te tangata" (noun phrase), and "ki te whare" (prepositional phrase).'
    },
    {
      maori: 'Kei runga i te tēpu te pukapuka.',
      english: 'The book is on the table.',
      explanation: 'The sentence contains the prepositional phrase "Kei runga i te tēpu" where "kei" and "i" are prepositions, "runga" is a locative noun, and "te tēpu" is a noun phrase.'
    },
    {
      maori: 'He whare pai rawa atu.',
      english: 'A very good house.',
      explanation: 'This is a noun phrase where "he" is the determiner, "whare" is the nucleus (noun), and "pai rawa atu" is a modifying adjective phrase.'
    },
    {
      maori: 'E tū ana i waenganui i te marae.',
      english: 'Standing in the middle of the marae.',
      explanation: 'The verb phrase "E tū ana" combines with the prepositional phrase "i waenganui i te marae" to create a more complex structure.'
    }
  ],
  relatedTerms: ['kianga-tumahi', 'kianga-tuingoa', 'kianga-puhono', 'aho', 'tumu', 'punga']
};