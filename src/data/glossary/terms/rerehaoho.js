/* eslint-disable import/no-anonymous-default-export */
// Active Sentences glossary term
export default {
  id: 'rerehaoho',
  term: 'Active Sentences',
  maoriTerm: 'Rerehāoho',
  shortDefinition: 'Sentences that focus on the agent performing the action rather than the recipient of the action.',
  // This is a child term of rerenga
  parentTerm: 'rerenga',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'rerenga'],
  categoryInfo: 'Part of the Sentences (Rerenga) series',
  longDefinition: `
    Rerehāoho (active sentences) are sentences in te reo Māori where the focus is on the 
    agent or doer of the action. In active sentences, the subject performs the action 
    expressed by the verb, and the object (if present) receives that action.
    
    ## Characteristics of Active Sentences
    
    1. **Agent as Subject**
       - The person or thing performing the action is the grammatical subject
       - The subject typically follows the verb phrase
       - The subject may be preceded by "a" for proper nouns and pronouns
    
    2. **Basic Structure**
       - Follows the general pattern: [Verb] [Subject] [Object]
       - Example: "Kei te kai a Mere i te āporo" (Mary is eating the apple)
       - Here, "a Mere" (Mary) is the agent/subject performing the action "kai" (eat)
    
    3. **Object Marking**
       - The direct object (if present) is typically marked with "i"
       - Example: "Kei te pānui a Hone i te pukapuka" (John is reading the book)
       - Here, "i te pukapuka" (the book) is the object being read
    
    4. **Verb Forms**
       - Uses basic verb forms without passive suffixes
       - The verb does not change form to agree with the subject
    
    5. **Common Verb Markers**
       - Active sentences use standard verbal particles:
         - "Kei te" for present continuous actions
         - "I" for past actions
         - "Ka" for future or narrative sequences
         - "Kua" for completed actions with present relevance
         - "E...ana" for general continuous actions
    
    ## Choosing Active Voice
    
    Active sentences are typically used when:
    
    1. **The agent is important or known**
       - When the focus is on who is performing the action
       - Example: "Nā Mere i tuhi te reta" (Mary wrote the letter)
    
    2. **Describing ongoing or dynamic actions**
       - When emphasizing the action itself
       - Example: "Kei te oma a Hemi" (James is running)
    
    3. **Giving instructions or commands**
       - When directing someone to perform an action
       - Example: "Tuhia tō ingoa ki konei" (Write your name here)
    
    Active voice is generally more direct and straightforward than passive voice 
    and is often preferred when clearly identifying who is responsible for an action.
    It contrasts with rerehāngū (passive sentences), where the emphasis is on the 
    recipient of the action rather than the agent.
  `,
  examples: [
    {
      maori: 'Kei te tuhi a Tama i tana tuhinga roa.',
      english: 'Tama is writing his essay.',
      explanation: 'Active sentence where the agent "a Tama" is performing the action "tuhi" (write).'
    },
    {
      maori: 'I pānui au i te niupepa i te ata nei.',
      english: 'I read the newspaper this morning.',
      explanation: 'Active sentence where the agent "au" (I) performed the action "pānui" (read) in the past.'
    },
    {
      maori: 'Ka whakaako a Whaea Kiri i te reo Māori ki ngā tamariki.',
      english: 'Whaea Kiri will teach te reo Māori to the children.',
      explanation: 'Active sentence where the agent "a Whaea Kiri" will perform the action "whakaako" (teach) in the future.'
    },
    {
      maori: 'Kua tunu a Hone i te kai mō te whānau.',
      english: 'John has cooked the food for the family.',
      explanation: 'Active sentence where the agent "a Hone" has completed the action "tunu" (cook).'
    }
  ],
  relatedTerms: ['rerenga', 'rerehanga', 'tumahi-whiti']
};