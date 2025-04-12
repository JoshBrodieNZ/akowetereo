/* eslint-disable import/no-anonymous-default-export */
// Pūhono (Prepositions) glossary term
export default {
  id: 'puhono',
  term: 'Prepositions',
  maoriTerm: 'Pūhono',
  shortDefinition: 'Particles that show the relationship between a noun and other elements in a sentence.',
  // This is a child term of puingoa
  parentTerm: 'puingoa',
  hierarchyLevel: 3,
  breadcrumbPath: ['punga', 'puingoa'],
  categoryInfo: 'Part of the Nominal Particles (Pūingoa) series',
  longDefinition: `
    Pūhono (prepositions) are a subcategory of pūingoa (nominal particles) in te reo Māori that show 
    the relationship between a noun and other elements in a sentence. They appear before nouns or 
    noun phrases to indicate various relationships such as location, direction, purpose, means, 
    or agency.
    
    The main prepositions in te reo Māori include:
    
    1. **I** - Multifunctional preposition that can indicate:
       - Location: "i te whare" (at/in the house)
       - Time: "i te Rātapu" (on Sunday)
       - Source: "i Pōneke" (from Wellington)
       - Instrument: "i te hāmara" (with the hammer)
       - Object marker: "i te rākau" (the tree - as direct object)
       - Agent in passive: "i patua i a Hemi" (was hit by James)
    
    2. **Ki** - To, towards
       - Direction: "ki te whare" (to the house)
       - Recipient: "ki a Mere" (to Mary)
       - Goal/purpose: "ki te mahi" (to work)
    
    3. **Kei** - At, in (present location)
       - Present location: "kei te whare" (at the house)
    
    4. **Hei** - At, in (future location or purpose)
       - Future location: "hei te whare" (at the house - future)
       - Purpose: "hei oranga mōna" (for his/her wellbeing)
    
    5. **Mā** - For, by (future agent)
       - Future agent: "mā Hone e mahi" (John will do it)
       - Beneficiary (A-category): "mā te tamaiti" (for the child)
    
    6. **Mō** - For, about (purpose, beneficiary)
       - Purpose: "mō āpōpō" (for tomorrow)
       - Beneficiary (O-category): "mō te whānau" (for the family)
       - About: "mō te kaupapa" (about the topic)
    
    7. **Nā** - By, belonging to (past agent)
       - Past agent: "nā Mere i mahi" (Mary did it)
       - Possessor (A-category): "nā te tamaiti" (belonging to the child)
    
    8. **Nō** - From, belonging to (origin)
       - Origin: "nō Rotorua ia" (he/she is from Rotorua)
       - Possessor (O-category): "nō te whānau" (belonging to the family)
    
    9. **E** - By (agent in passive)
       - Agent in passive sentences: "Kua patua te kurī e te tangata" (The dog was hit by the person)
    
    10. **Ko** - Focus/topic marker
        - Identification: "Ko Mere tōku ingoa" (My name is Mary)
        - Topic: "Ko te whare, he nui" (As for the house, it is big)
    
    Prepositions in te reo Māori are more complex than in English as they often carry additional 
    grammatical information. The correct use of prepositions is essential for expressing spatial, 
    temporal, and logical relationships in te reo Māori sentences.
  `,
  examples: [
    {
      maori: 'Kei te haere au ki te tāone.',
      english: 'I am going to town.',
      explanation: 'The preposition "ki" indicates direction towards town.'
    },
    {
      maori: 'I haere ia i tōna kāinga.',
      english: 'He/she went from his/her home.',
      explanation: 'The preposition "i" indicates the source or starting point of movement.'
    },
    {
      maori: 'Kei a Hemi te mōhiotanga mō tēnā.',
      english: 'James has the knowledge about that.',
      explanation: 'The preposition "mō" indicates the topic of knowledge.'
    },
    {
      maori: 'Nā te kaiako i hoatu ngā pukapuka ki ngā ākonga.',
      english: 'The teacher gave the books to the students.',
      explanation: 'The preposition "nā" marks the agent (teacher), "i" is part of the verbal construction, and "ki" marks the recipients (students).'
    },
    {
      maori: 'He koha tēnei mā tō whaea.',
      english: 'This is a gift for your mother.',
      explanation: 'The preposition "mā" indicates the beneficiary of the gift.'
    }
  ],
  relatedTerms: ['pumau', 'adverbial-directional', 'kianga-tuingoa']
};