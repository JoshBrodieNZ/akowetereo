// Sentence Components glossary term
export default {
  id: 'sentence-components',
  term: 'Sentence Components',
  maoriTerm: 'Wāhanga Rerenga',
  shortDefinition: 'The hierarchical structure of language units that make up sentences in te reo Māori.',
  // This is a child term of sentence-structure
  parentTerm: 'sentence-structure',
  hierarchyLevel: 2,
  breadcrumbPath: ['sentence-structure'],
  categoryInfo: 'Part of the Sentence Structure (Hanganga Rerenga) series',
  longDefinition: `
    In te reo Māori, sentences are constructed from hierarchical components, each building upon 
    the smaller units to create complete thoughts. From smallest to largest, these components are:
    
    ## Hierarchy of Sentence Components
    
    1. **Kupu (Words)**
       - The smallest independent units of meaning
       - Includes tumu (base words) and punga (particles)
       - Examples: kai (eat), te (the), moana (ocean)
    
    2. **Kīanga (Phrases)**
       - Groups of related words that function as a unit but don't contain both a subject and predicate
       - Examples: "te whare" (the house), "kei te kai" (is eating)
    
    3. **Aho (Clauses)**
       - Units containing a predicate and typically a subject
       - Can be aho motuhake (main clauses) or aho whakawhirinaki (subordinate clauses)
       - Example: "Kei te kai a Mere" (Mary is eating)
    
    4. **Rerenga (Sentences)**
       - Complete thoughts expressed through one or more clauses
       - Example: "Kei te kai a Mere i te āporo" (Mary is eating the apple)
    
    ## Understanding with an Example
    
    Consider the sentence: "Ka tae ake ki te moana, ka kuhu tonu atu rātou ki te wai."
    (When they arrived at the ocean, they immediately went into the water.)
    
    Breaking it down by level:
    
    - **Clauses**: 
      - [Ka tae ake ki te moana] (When they arrived at the ocean)
      - [ka kuhu tonu atu rātou ki te wai] (they immediately went into the water)
    
    - **Phrases**:
      - [Ka tae ake] (arrived)
      - [ki te moana] (to the ocean)
      - [ka kuhu tonu atu] (immediately went)
      - [rātou] (they)
      - [ki te wai] (into the water)
    
    - **Words**:
      - [Ka] [tae] [ake] [ki] [te] [moana], [ka] [kuhu] [tonu] [atu] [rātou] [ki] [te] [wai]
    
    Understanding this hierarchical structure is essential for analyzing and constructing 
    grammatically correct sentences in te reo Māori.
  `,
  examples: [
    {
      maori: 'Ka kai au i te hamupeka.',
      english: 'I will eat the hamburger.',
      explanation: 'A simple sentence with one clause. Phrases: [Ka kai] [au] [i te hamupeka]. Words: [Ka] [kai] [au] [i] [te] [hamupeka].'
    },
    {
      maori: 'I tae mai ia ki te hui, engari kāore au i kite i a ia.',
      english: 'She arrived at the meeting, but I didn\'t see her.',
      explanation: 'A complex sentence with two clauses joined by "engari" (but). First clause: [I tae mai ia ki te hui]. Second clause: [kāore au i kite i a ia].'
    },
    {
      maori: 'Te tamaiti e tākaro ana i te pōro.',
      english: 'The child who is playing with the ball.',
      explanation: 'A noun phrase [Te tamaiti] modified by a relative clause [e tākaro ana i te pōro].'
    }
  ],
  relatedTerms: ['kianga', 'aho', 'rerenga']
};