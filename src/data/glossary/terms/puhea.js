// Pūhea (Positional Particles) glossary term
export default {
  id: 'puhea',
  term: 'Positional Particles',
  maoriTerm: 'Pūhea',
  shortDefinition: 'Particles that indicate the position or proximity of objects relative to the speaker and listener.',
  // This is a child term of punga
  parentTerm: 'punga',
  hierarchyLevel: 2,
  breadcrumbPath: ['punga'],
  categoryInfo: 'Part of the Particles (Punga) series',
  longDefinition: `
    Pūhea (positional particles) are a distinctive class of punga (particles) in te reo Māori that 
    indicate the position of objects in relation to the speaker and listener. They help to establish 
    spatial relationships and often combine with other words to create demonstratives.
    
    The three main positional particles in te reo Māori are:
    
    1. **Nei** - Here/This
       - Indicates a position close to the speaker
       - Example: "tēnei whare" - "this house" (near me)
       - Can also appear after a noun: "te whare nei" - "this house"
    
    2. **Nā** - There/That
       - Indicates a position close to the listener
       - Example: "tēnā whare" - "that house" (near you)
       - Can also appear after a noun: "te whare nā" - "that house"
    
    3. **Rā** - Over there/That
       - Indicates a position distant from both speaker and listener
       - Example: "tērā whare" - "that house over there" (away from both of us)
       - Can also appear after a noun: "te whare rā" - "that house over there"
    
    These positional particles are often combined with the definite article "te" to form the 
    demonstratives tēnei/ēnei (this/these), tēnā/ēnā (that/those near you), and tērā/ērā 
    (that/those over there).
    
    The pattern changes when referring to plural items:
    - "tēnei" (singular) becomes "ēnei" (plural)
    - "tēnā" (singular) becomes "ēnā" (plural)
    - "tērā" (singular) becomes "ērā" (plural)
    
    Positional particles provide crucial spatial orientation in te reo Māori discourse and help 
    to clarify which specific item is being referred to based on its location relative to the 
    speaker and listener.
  `,
  examples: [
    {
      maori: 'E noho ki tēnei tūru.',
      english: 'Sit on this chair.',
      explanation: 'The positional particle "nei" in "tēnei" indicates a chair close to the speaker.'
    },
    {
      maori: 'Kei a koe tēnā pukapuka?',
      english: 'Do you have that book?',
      explanation: 'The positional particle "nā" in "tēnā" indicates a book close to the listener.'
    },
    {
      maori: 'Ko tērā te whare o Hone.',
      english: 'That is John\'s house.',
      explanation: 'The positional particle "rā" in "tērā" indicates a house distant from both speaker and listener.'
    },
    {
      maori: 'Ka pai te kōrero nei.',
      english: 'This story is good.',
      explanation: 'The positional particle "nei" follows the noun "kōrero" to indicate "this story" near the speaker.'
    }
  ],
  relatedTerms: ['putuhi', 'kupu-tohu']
};