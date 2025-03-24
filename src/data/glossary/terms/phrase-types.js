// Phrase Types glossary term
export default {
  id: 'phrase-types',
  term: 'Phrase Types',
  maoriTerm: 'Momo Kīanga',
  shortDefinition: 'Different types of phrases (kīanga) in te reo Māori, including verb phrases, noun phrases, and prepositional phrases.',
  // This is a child term of sentence-structure
  parentTerm: 'sentence-structure',
  hierarchyLevel: 2,
  breadcrumbPath: ['sentence-structure'],
  categoryInfo: 'Part of the Sentence Structure (Hanganga Rerenga) series',
  longDefinition: `
    Kīanga (phrases) are groups of related words that function as a unit in a sentence but do not 
    contain both a subject and a predicate. Phrases in te reo Māori have a consistent structure:
    
    [Preposed periphery] [Nucleus] [Postposed periphery]
    
    The nucleus contains tumu (base words) such as verbs, nouns, or adjectives, while the peripheries 
    contain particles that add context or connect the phrase to other parts of the sentence.
    
    ## Major Types of Phrases
    
    ### 1. **Kīanga Tūmahi (Verb Phrases)**
    
    These phrases typically begin with a verbal particle that indicates tense, aspect, or mood, 
    followed by a verb. They commonly function as the predicate in a sentence.
    
    Examples:
    - "Kei te kai" (is eating)
    - "Kua mate" (has died)
    - "Ka tū" (will stand)
    
    In rapid speech, the verbal particle is sometimes omitted, but the phrase remains a verb phrase.
    
    ### 2. **Kīanga Tūingoa (Noun Phrases)**
    
    These phrases contain a noun or pronoun as the base, preceded by a determiner. 
    They typically function as the subject of a clause or as objects in a sentence.
    
    Examples:
    - "te hamupeka" (the hamburger)
    - "a Josh" (Josh - with personal article)
    - "he tauira" (a student)
    - "ēnei pene" (these pens)
    
    ### 3. **Kīanga Pūhono (Prepositional Phrases)**
    
    These phrases begin with a preposition and often function as comments that provide additional 
    information about the main elements of the sentence. There are several subtypes:
    
    #### a. **Kīanga Whakatairite (Comparative Phrases)**
    
    Used to compare two things, often using words like "ake", "atu", or "iho" following an adjective.
    
    Example: "He nui ake tōku whare i tōu" (My house is bigger than yours)
    
    #### b. **Kīanga Tūāhua (Adjective Phrases)**
    
    These are phrases containing adjectives that describe nouns.
    
    Example: "he tino pai" (very good)
    
    #### c. **Kīanga Tūkē (Adverbial Phrases)**
    
    These add information about time, cause, purpose, reason, or condition.
    
    Example: "Hei te poupoutanga o te haora" (at noon)
    
    #### d. **Kīanga Whakamārama (Explanatory Phrases)**
    
    These expand on a topic that has been introduced, often interrupting the flow of the sentence.
    
    Example: "I whānau mai a Potatau Te Wherowhero, te kīngi Māori tuatahi, i te rautau 1700."
    (Potatau Te Wherowhero, the first Māori king, was born at the end of the 1700s.)
    
    #### e. **Kīanga Hono (Conjunctive Phrases)**
    
    These connect two sentences or ideas, often functioning as transitional expressions.
    
    Examples: "me te mea nei" (as if), "heoi anō" (however)
    
    Understanding these different phrase types and how they combine is essential for 
    constructing grammatically correct and meaningful sentences in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te kai a Mere i te āporo.',
      english: 'Mary is eating the apple.',
      explanation: 'Contains the verb phrase [Kei te kai], the noun phrase [a Mere], and the prepositional phrase [i te āporo].'
    },
    {
      maori: 'He nui ake tōna whare i tōku.',
      english: 'Her house is bigger than mine.',
      explanation: 'Contains the comparative phrase [nui ake...i tōku] comparing the sizes of houses.'
    },
    {
      maori: 'Kua pau katoa ngā moni i te pēke.',
      english: 'All the money in the bank has been spent.',
      explanation: 'Contains the noun phrase [ngā moni] with a postmodifying prepositional phrase [i te pēke].'
    },
    {
      maori: 'Ka tae atu mātou ki reira hei te Rātū.',
      english: 'We will arrive there on Tuesday.',
      explanation: 'Contains the adverbial phrase [hei te Rātū] indicating when the action will occur.'
    }
  ],
  relatedTerms: ['kianga-tumahi', 'kianga-tuingoa', 'kianga-puhono', 'sentence-components']
};