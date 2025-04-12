// Nominal Clauses glossary term
// eslint-disable-next-line import/no-anonymous-default-export
export default {
  id: 'aho-tuingoa',
  term: 'Nominal Clauses',
  maoriTerm: 'Aho Tūingoa',
  shortDefinition: 'Subordinate clauses that function as nouns, serving as subjects or objects within sentences.',
  // This is a child term of aho-whakawhirinaki
  parentTerm: 'aho-whakawhirinaki',
  hierarchyLevel: 4,
  breadcrumbPath: ['sentence-structure', 'aho', 'aho-whakawhirinaki'],
  categoryInfo: 'Part of the Subordinate Clauses (Aho Whakawhirinaki) series',
  longDefinition: `
    Aho Tūingoa (nominal clauses), also called complement clauses, are a type of subordinate clause 
    in te reo Māori that function as nouns within a sentence. They can serve as the subject or object 
    of a verb, just as a noun or noun phrase would.
    
    ## Characteristics of Nominal Clauses
    
    1. **Noun-like Function**
       - Acts as a subject or object in the sentence
       - Represents an entire idea or proposition as a single unit
       - Can often be replaced conceptually with a noun or pronoun
    
    2. **Introduction Markers**
       - Often introduced by particles like "kia," "ki te," "kei te," "i te," "me"
       - The specific marker depends on the context and the main verb
    
    3. **Clause Structure**
       - Contains its own internal structure with a predicate and usually a subject
       - Forms a complete thought that serves as a noun element
    
    ## Types of Nominal Clauses
    
    1. **Subject Clauses**
       - Function as the subject of the main verb
       - Example: "**E tika ana** kia tū ia ki te kōrero" 
         (**It is right** that he/she should stand to speak)
       - Here, "kia tū ia ki te kōrero" is the subject of "e tika ana"
    
    2. **Object Clauses**
       - Function as the object of the main verb
       - Example: "Kei te pirangi au **kia haere koe ki te kura**" 
         (I want **you to go to school**)
       - Here, "kia haere koe ki te kura" is the object of "pirangi" (want)
    
    3. **Complement Clauses**
       - Complete the meaning of certain verbs, adjectives, or nouns
       - Example: "Ko taku hiahia **kia pai tō noho**" 
         (My wish is **that your stay be good**)
       - Here, "kia pai tō noho" completes the meaning of "hiahia" (wish)
    
    Nominal clauses are essential for expressing complex ideas where entire situations or actions 
    need to be treated as single units within a sentence. They allow for the embedding of one 
    statement within another, creating more sophisticated expressions.
  `,
  examples: [
    {
      maori: 'E tika ana kia tū ia ki te kōrero.',
      english: 'It is right that he/she should stand to speak.',
      explanation: 'The nominal clause [kia tū ia ki te kōrero] functions as the subject of the verb phrase [e tika ana].'
    },
    {
      maori: 'Kei te pirangi a Mere kia mutu te patu i ngā wēra.',
      english: 'Mary wants the killing of whales to stop.',
      explanation: 'The nominal clause [kia mutu te patu i ngā wēra] functions as the object of the verb [pirangi] (want).'
    },
    {
      maori: 'Ko taku whakapono he pai ake te reo Māori i te reo Pākehā.',
      english: 'My belief is that Māori is better than English.',
      explanation: 'The nominal clause [he pai ake te reo Māori i te reo Pākehā] serves as a complement to [Ko taku whakapono].'
    },
    {
      maori: 'Ka haere tātou me te mōhio kāore e ua āpōpō.',
      english: 'We will go with the knowledge that it won\'t rain tomorrow.',
      explanation: 'The nominal clause [kāore e ua āpōpō] functions as the object of [me te mōhio] (with the knowledge).'
    }
  ],
  relatedTerms: ['aho-whakawhirinaki', 'aho-tuke', 'aho-whakamahuki', 'kianga-tuingoa']
};