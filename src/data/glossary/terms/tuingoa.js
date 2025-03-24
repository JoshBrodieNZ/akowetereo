// Tūingoa (Nouns) glossary term
export default {
  id: 'tuingoa',
  term: 'Nouns',
  maoriTerm: 'Tūingoa',
  shortDefinition: 'Words that name people, places, things, animals, or abstract concepts in te reo Māori.',
  // Child of tumu
  parentTerm: 'tumu',
  hierarchyLevel: 2,
  breadcrumbPath: ['tumu'],
  categoryInfo: 'Part of the Base Words (Tumu) series',
  longDefinition: `
    Tūingoa (nouns) are a fundamental type of tumu (base word) in te reo Māori that name people, 
    places, things, animals, ideas, or concepts. They form the core of noun phrases and can function 
    as the subject or object in a sentence.
    
    Nouns in te reo Māori can be categorized into several types:
    
    1. Tūingoa ōkiko (concrete nouns) - These refer to tangible, physical things that can be 
       perceived with the senses, such as:
       - "rākau" (tree)
       - "whare" (house)
       - "ngeru" (cat)
       
    2. Tūingoa tūrehurehu (abstract nouns) - These refer to intangible concepts, ideas, qualities, 
       or states that cannot be physically touched, such as:
       - "aroha" (love)
       - "wairua" (spirit)
       - "matemate" (illness)
       
    3. Tūmoko (proper nouns) - These are specific names of people, places, iwi (tribes), waka (canoes), 
       and months, such as:
       - "Aotearoa" (New Zealand)
       - "Rangi" (a person's name)
       - "Ngāti Porou" (a tribe)
       
    Unlike English, nouns in te reo Māori:
    - Do not change form to indicate plural (plurality is shown by determiners like "ngā")
    - Do not have grammatical gender
    - Are typically preceded by particles like "te," "ngā," "he," or "a"
    
    Understanding the different types of nouns and how they function in sentences is essential for 
    building a strong foundation in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te oma te kurī.',
      english: 'The dog is running.',
      explanation: 'The noun "kurī" (dog) is a tūingoa ōkiko (concrete noun) functioning as the subject of the sentence.'
    },
    {
      maori: 'He tino nui tō rātou aroha ki te whenua.',
      english: 'Their love for the land is very great.',
      explanation: 'The nouns "aroha" (love) and "whenua" (land) represent a tūingoa tūrehurehu (abstract noun) and a tūingoa ōkiko (concrete noun) respectively.'
    },
    {
      maori: 'I haere a Mere ki Tāmaki Makaurau inanahi.',
      english: 'Mary went to Auckland yesterday.',
      explanation: 'The words "Mere" (Mary) and "Tāmaki Makaurau" (Auckland) are tūmoko (proper nouns) for a person and a place.'
    }
  ],
  relatedTerms: ['tumoko', 'kianga-tuingoa']
};