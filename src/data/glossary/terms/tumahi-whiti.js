// Tūmahi Whiti (Transitive Verbs) glossary term
export default {
  id: 'tumahi-whiti',
  term: 'Transitive Verbs',
  maoriTerm: 'Tūmahi Whiti',
  shortDefinition: 'Verbs that describe an action affecting someone or something else, requiring a direct object.',
  // This is a child term with full hierarchy path
  parentTerm: 'tumahi',
  hierarchyLevel: 3,
  breadcrumbPath: ['tumu', 'tumahi'],
  categoryInfo: 'Part of the series on Verbs (Tūmahi)',
  longDefinition: `
    Tūmahi whiti (transitive verbs) are a major class of verbs in te reo Māori that describe 
    actions which affect or are directed toward another person or thing. These verbs require 
    a direct object—someone or something that receives the action of the verb.
    
    Key characteristics of transitive verbs include:
    
    1. **They require a direct object**
       - The direct object is typically marked with the particle "i"
       - Example: "Kei te patu ia i te ika" - "He is hitting the fish"
       - Here, "ika" (fish) is the direct object of the transitive verb "patu" (hit)
    
    2. **They can be used in passive voice**
       - Transitive verbs can take special suffixes to form the passive voice
       - When used in active voice, they are called "tūmahi hāoho"
       - When used in passive voice, they are called "tūmahi hāngū"
       - Example: "Kei te patua te ika e ia" - "The fish is being hit by him"
    
    3. **Passive forms require specific suffixes**
       - Each transitive verb takes one of several possible passive suffixes
       - Common suffixes include -a, -ia, -hia, -kia, -mia, -ria, -tia, -na, -nga, -ina
       - The appropriate suffix for each verb must be learned or checked in a dictionary
       - Some verbs have irregular passive forms
    
    4. **They can incorporate objects for non-specific actions**
       - When the object is non-specific, it can be incorporated into the verb
       - Example: "Kei te hī ika rātou" - "They are fishing" (literally "fish-catching")
       - This differs from "Kei te hī rātou i tēnei ika" - "They are catching this fish"
       
    Common examples of transitive verbs include:
    - āwhina (help)
    - kai (eat)
    - kite (see)
    - mahi (do, make)
    - patu (hit, strike)
    - whakaako (teach)
    
    Understanding transitive verbs and their passive forms is crucial for mastering 
    sentence structure in te reo Māori, particularly for shifting emphasis between 
    the doer of an action and the receiver of that action.
  `,
  examples: [
    {
      maori: 'Kei te whakarongo a Pita i te waiata.',
      english: 'Peter is listening to the song.',
      explanation: 'The transitive verb "whakarongo" (listen) affects the direct object "waiata" (song), which is marked with "i".'
    },
    {
      maori: 'I pānui ia i te pukapuka.',
      english: 'She read the book.',
      explanation: 'The transitive verb "pānui" (read) has "pukapuka" (book) as its direct object.'
    },
    {
      maori: 'Ka kōrerotia e Hone te reo Māori āpōpō.',
      english: 'John will speak Māori tomorrow.',
      explanation: 'The passive form of the transitive verb "kōrero" (speak) is "kōrerotia", shifting focus to "te reo Māori" while marking the agent with "e".'
    },
    {
      maori: 'Kei te whakamārama te kaiako i te tikanga.',
      english: 'The teacher is explaining the meaning.',
      explanation: 'The transitive verb "whakamārama" (explain) affects the direct object "tikanga" (meaning/custom).'
    }
  ],
  relatedTerms: ['tumahi', 'tumahi-poro', 'rerehaoho', 'rerehanga', 'kianga-tumahi']
};