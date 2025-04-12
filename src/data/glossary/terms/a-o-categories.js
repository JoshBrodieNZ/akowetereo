// A/O Categories (Karangatanga a/o) glossary term
// eslint-disable-next-line import/no-anonymous-default-export
export default {
  id: 'a-o-categories',
  term: 'A/O Categories',
  maoriTerm: 'Karangatanga a/o',
  shortDefinition: 'A system for classifying relationships between possessor and possessed in te reo Māori.',
  validated: true,
  elements: [
    {
      type: 'text',
      content: `The A/O categories (karangatanga a/o) represent a fundamental concept in te reo Māori that determines which possessive particles and possessive pronouns to use when describing relationships between things. This system is based on the nature of the relationship rather than the inherent properties of the objects themselves.

When expressing possession in te reo Māori, we must choose between:

* A-category possessives: ā, tā, mā, nā
* O-category possessives: ō, tō, mō, nō

The key principle behind this choice is not simply ownership but relates to:

* Control, dominance, and independence
* Direction of responsibility, obligation, and support
* Whether the possessor shelters, protects, guides, or leads the possessed

It's crucial to understand that the A/O distinction describes the relationship between things, not inherent properties of the objects themselves. The same object might belong to different categories depending on the relationship being described.

**Te karangatanga 'o' (O-category) generally includes:**

* The land, landmarks, mountains, rivers, and homes
* Types of shelter and sources of life
* One's whakapapa, ancestry, and lineage
* Those who care for you (parents, teachers, leaders)
* People in the same generation or above
* All types of friends (using the word "hoa")
* Clothing, accessories, and adornments
* Body parts, including mind and figurative heart
* Thoughts, memories, knowledge
* Feelings and emotions
* Inherent qualities

**Te karangatanga 'a' (A-category) generally includes:**

* Those with less authority or lower in hierarchy than you
* Romantic partners (except when using "hoa")
* Animals (except horses used as transport), birds, fish
* Trees and plants
* Food and drink (except fresh water and medicine)
* Actions, activities, jobs, and work
* Tools, equipment, and human-made items

Context is key in determining the appropriate category. For example, a house might be in the O-category when describing it as shelter for yourself, but in the A-category when referring to it as something you built for someone else.`
    },
    {
      type: 'example',
      maori: 'Tōku whare',
      english: 'My house',
      explanation: 'Houses are typically in the O-category as they shelter and protect us (tō/ō pattern).'
    },
    {
      type: 'example',
      maori: 'Tāku kurī',
      english: 'My dog',
      explanation: 'Animals are typically in the A-category (tā/ā pattern).'
    },
    {
      type: 'example',
      maori: 'Ō mātou mātua',
      english: 'Our parents',
      explanation: 'Parents are in the O-category as they care for, shelter, and guide children (tō/ō pattern).'
    },
    {
      type: 'example',
      maori: 'Ā rātou tamariki',
      english: 'Their children',
      explanation: 'Children are in the A-category in relation to their parents, who have authority over them (tā/ā pattern).'
    },
    {
      type: 'example',
      maori: 'Te tuhinga a Hēmi i tana reta',
      english: "James's writing of his letter",
      explanation: 'Actions from transitive verbs in active voice use the A-category.'
    }
  ],
  relatedTerms: [
    'tukapi-riro',
    'puriro',
    'kianga-tuingoa'
  ]
};