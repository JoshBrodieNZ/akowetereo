/* eslint-disable import/no-anonymous-default-export */
// Positional Particles (Pūhea) glossary term
//Pages 195-222 must be read and understood for a full understanding of these particles.
export default {
  id: 'puhea',
  term: 'Positional Particles',
  maoriTerm: 'Pūhea',
  shortDefinition: 'Particles that indicate the position or proximity of objects relative to the speaker and listener.',
  validated: false,
  elements: [
    {
      type: 'text',
      content: `Pūhea (positional particles) are a distinctive class of [[ref|punga||punga]] (particles) in te reo Māori that indicate the position of objects in relation to the speaker and listener. They help to establish spatial relationships and often combine with other words to create demonstratives. In some grammars they are referred to as "[deictic](https://en.wikipedia.org/wiki/Deixis) particles".

The three main positional particles in te reo Māori are:

1. **Nei** - Here/This - Indicates a position close to the speaker - Example: "tēnei whare" - "this house" (near me) - Can also appear after a noun: "te whare nei" - "this house"
2. **Nā** - There/That - Indicates a position close to the listener - Example: "tēnā whare" - "that house" (near you) - Can also appear after a noun: "te whare nā" - "that house"
3. **Rā** - Over there/That - Indicates a position distant from both speaker and listener - Example: "tērā whare" - "that house over there" (away from both of us) - Can also appear after a noun: "te whare rā" - "that house over there"

These positional particles are often combined with the definite article "te" to form the demonstratives tēnei/ēnei (this/these), tēnā/ēnā (that/those near you), and tērā/ērā (that/those over there).

The pattern changes when referring to plural items:

* "tēnei" (singular) becomes "ēnei" (plural)
* "tēnā" (singular) becomes "ēnā" (plural)
* "tērā" (singular) becomes "ērā" (plural)

Positional particles provide crucial spatial orientation in te reo Māori discourse and help to clarify which specific item is being referred to based on its location relative to the speaker and listener.`
    },
    {
      type: 'example',
      maori: 'E noho ki tēnei tūru.',
      english: 'Sit on this chair.',
      explanation: 'The positional particle "nei" in "tēnei" indicates a chair close to the speaker.'
    },
    {
      type: 'example',
      maori: 'Kei a koe tēnā pukapuka?',
      english: 'Do you have that book?',
      explanation: 'The positional particle "nā" in "tēnā" indicates a book close to the listener.'
    },
    {
      type: 'example',
      maori: 'Ko tērā te whare o Hone.',
      english: "That is John's house.",
      explanation: 'The positional particle "rā" in "tērā" indicates a house distant from both speaker and listener.'
    }
  ],
  relatedTerms: [
    'putuhi',
    'kupu-tohu'
  ],
  categoryInfo: 'Part of the Particles (Punga) series'
};