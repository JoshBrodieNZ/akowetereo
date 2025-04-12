/* eslint-disable import/no-anonymous-default-export */
// Pronouns (Tūkapi) glossary term
export default {
  id: 'tukapi',
  validated: true,
  term: 'Pronouns',
  maoriTerm: 'Tūkapi',
  shortDefinition: 'Words that substitute for nouns or noun phrases, conveying person, number, and inclusivity/exclusivity.',
  parentTerm: 'tumu',
  hierarchyLevel: 2,
  breadcrumbPath: [
    'tumu'
  ],
  categoryInfo: 'Part of the Base Words (Tumu) series',
  longDefinition: `
    Tūkapi (pronouns) in te reo Māori are words such as "he", "she" or "them" that take the place of nouns or noun phrases. 
    They are an important class of [[ref|tumu|tumu]] (base words) that communicate a significant amount of contextual information within a compact form.
    
Te reo Māori pronouns are more complex and informative than English pronouns. They distinguish:
    
1. **Person**: Whether you're talking about:
  * Kiritūnei (first person) - the speaker - "I/we"
  * Kiritūnei (second person) - the listener - "you"
  * Kiritūrā (third person) - someone else - "he/she/they"
    
2. **Number**: Whether you're referring to:
  * Takitahi (singular) - one person
  * Takirua (dual) - two people
  * Takitini (plural) - three or more people
    
3. **Inclusivity/Exclusivity**: For first person dual and plural, whether:
  * Kauawhi (inclusive) - including the listener ("you and I"/"you and us")
  * Kaupare (exclusive) - excluding the listener ("someone else and I"/"others and I")
    
Using these terms, the first person exclusive dual pronoun would be called the "tūkapi kaupare kiritūnei takirua". 

This creates a more detailed pronoun system than in English. The full set of personal pronouns is:
    
| | Takitahi (singular) | Takirua (dual) | Takitini (plural) |
|---|---|---|---|
| **First person inclusive** | - | tāua | tātou |
| **First person exclusive** | au, ahau | māua | mātou |
| **Second person** | koe | kōrua | koutou |
| **Third person** | ia | rāua | rātou |
    
Pronouns can also function as possessives when combined with possessive particles, forming [[ref|tūkapi riro|tukapi-riro]] (possessive pronouns) like "tāku" (my), "tōna" (his/her/its), "ā mātou" (our), etc.
  `,
  examples: [
    {
      maori: 'Kei te haere au ki te kura.',
      english: 'I am going to school.',
      explanation: 'The pronoun "au" is first person singular (I).'
    },
    {
      maori: 'Kei hea kōrua?',
      english: 'Where are you two?',
      explanation: 'The pronoun "kōrua" is second person dual (you two).'
    },
    {
      maori: 'Ka haere tātou ki te hui.',
      english: 'We (including you) will go to the meeting.',
      explanation: 'The pronoun "tātou" is first person plural inclusive, meaning "we" including the person being spoken to.'
    },
    {
      maori: 'Ka haere mātou ki te hui.',
      english: 'We (not including you) will go to the meeting.',
      explanation: 'The pronoun "mātou" is first person plural exclusive, meaning "we" excluding the person being spoken to.'
    }
  ],
  relatedTerms: [
    'tukapi-riro',
    'tuingoa'
  ]
};