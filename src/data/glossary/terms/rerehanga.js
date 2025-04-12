/* eslint-disable import/no-anonymous-default-export */
// Passive Sentences glossary term
export default {
  id: 'rerehanga',
  term: 'Passive Sentences',
  maoriTerm: 'Rerehāngū',
  shortDefinition: 'Sentences that focus on the recipient of an action rather than on the agent performing it.',
  // This is a child term of rerenga
  parentTerm: 'rerenga',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'rerenga'],
  categoryInfo: 'Part of the Sentences (Rerenga) series',
  longDefinition: `
    Rerehāngū (passive sentences) are sentences in te reo Māori where the focus is on the 
    recipient or patient of an action rather than on the agent performing it. Unlike 
    English, passive constructions are very common in te reo Māori and are often preferred 
    in certain contexts.
    
    ## Characteristics of Passive Sentences
    
    1. **Patient as Subject**
       - The person or thing receiving the action becomes the grammatical subject
       - The subject typically follows the verb phrase
       - Example: "Ka kainga te āporo e Mere" (The apple will be eaten by Mary)
       - Here, "te āporo" (the apple) is the subject/patient
    
    2. **Passive Verb Form**
       - The verb takes a passive suffix
       - Common suffixes include -a, -ia, -hia, -kia, -mia, -ria, -tia, -na, -nga, -ina
       - The specific suffix depends on the verb (must be learned for each verb)
       - Example: "kai" (eat) becomes "kainga" (be eaten)
    
    3. **Agent Marking**
       - The agent (doer) is marked with "e" if mentioned
       - Example: "Ka kainga te āporo e Mere" (The apple will be eaten by Mary)
       - Here, "e Mere" indicates Mary is the agent
       - The agent may be omitted if unknown or unimportant
    
    4. **Basic Structure**
       - Follows the pattern: [Verb+passive suffix] [Patient/Subject] [e Agent (optional)]
    
    ## When to Use Passive Voice
    
    Passive voice is frequently used in te reo Māori when:
    
    1. **Emphasizing the recipient**
       - When the focus is on what happens to someone or something
       - Example: "Kua tuhia te reta" (The letter has been written)
    
    2. **Agent is unknown or unimportant**
       - When who performed the action is less relevant
       - Example: "I whakahoahoa te whare" (The house was decorated)
    
    3. **Cultural emphasis on respect**
       - When discussing actions of respected persons or groups
       - Example: "I kōrerotia ngā tikanga e ngā kaumātua" 
         (The protocols were spoken about by the elders)
    
    4. **Narrative style**
       - Passive is often preferred in traditional storytelling
       - Example: "Ka pātaia e Māui tōna whaea" 
         (Māui's mother was asked by him)
    
    5. **Describing processes**
       - When focusing on what happens rather than who does it
       - Example: "Ka tapahia te rākau, ka whakamahia hei waka" 
         (The tree is cut down, [then] is used as a canoe)
    
    Understanding passive sentences is crucial in te reo Māori as they are a 
    fundamental part of the language's structure and style, used much more 
    frequently than in English.
  `,
  examples: [
    {
      maori: 'Ka kainga te āporo e Mere.',
      english: 'The apple will be eaten by Mary.',
      explanation: 'Passive sentence with the patient "te āporo" as subject, the passive verb form "kainga" (be eaten), and the agent "e Mere" (by Mary).'
    },
    {
      maori: 'I kōrerotia ngā kōrero o neherā ki ngā tamariki.',
      english: 'The stories of the past were told to the children.',
      explanation: 'Passive sentence where "ngā kōrero" (the stories) is the subject/patient and the agent is not specified.'
    },
    {
      maori: 'Kua tuhia te pukapuka e te kaituhi rongonui.',
      english: 'The book has been written by the famous author.',
      explanation: 'Passive sentence with perfect aspect ("kua") indicating the completed state of the book.'
    },
    {
      maori: 'Kāore anō te kai kia mahingia.',
      english: 'The food has not yet been prepared.',
      explanation: 'Negative passive sentence using "kāore anō...kia" with the passive form "mahingia" of "mahi" (make/do).'
    },
    {
      maori: 'Ka horahia te whāriki e ngā kuia.',
      english: 'The mat will be laid down by the elderly women.',
      explanation: 'Passive sentence where the patient "te whāriki" (the mat) precedes the agent "e ngā kuia" (by the elderly women).'
    }
  ],
  relatedTerms: ['rerenga', 'rerehaoho', 'tumahi-whiti']
};