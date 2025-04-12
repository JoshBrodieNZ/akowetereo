/* eslint-disable import/no-anonymous-default-export */
// Clauses (Aho) glossary term
export default {
  id: 'aho',
  term: 'Clauses',
  maoriTerm: 'Aho',
  shortDefinition: 'Units within sentences that contain a predicate and typically a subject, forming the basic building blocks of sentences.',
  categoryInfo: 'Part of the Sentence Structure (Hanganga Rerenga) series',
  longDefinition: `Clauses are made up of a predicate phrase, a subject phrase and any comment phrases. However, a sentence can be made up of multiple clauses. The [[ref|aho motuhake|aho-motuhake]] (main clause) contains the principal statement of the sentence. The [[ref|aho whakawhirinaki|aho-whakawhirinaki]] (subordinate clause/dependent clause) is any other clause in the sentence that supports or expands on the aho motuhake (main clause).

In the sentence "Kei te pirangi a Mere kia mutu te patu i ngā wēra" (Mere wants the killing of whales to stop) the main clause is "Kei te pirangi a Mere" and the subordinate clause is "kia mutu te patu i ngā wēra". The sentence is primarily about the fact that Mere wants something and the additional clause expands on what that is.`,
  examples: [
    {
      maori: 'Kei te kai a Mere.',
      english: 'Mary is eating.',
      explanation: 'A simple, single clause containing a predicate [Kei te kai] and a subject [a Mere].'
    },
    {
      maori: 'Ka mahi ia kia whiwhi moni ia.',
      english: 'She works so that she can earn money.',
      explanation: 'Contains two clauses: a main clause [Ka mahi ia] and a subordinate purpose clause [kia whiwhi moni ia].'
    },
    {
      maori: 'I te haere au ki te tāone, i kite au i tōku hoa.',
      english: 'When I was going to town, I saw my friend.',
      explanation: 'Contains a subordinate time clause [I te haere au ki te tāone] and a main clause [i kite au i tōku hoa].'
    },
    {
      maori: 'Te tangata e tū mai rā, ko tōku matua kēkē.',
      english: 'The man who is standing there is my uncle.',
      explanation: 'Contains a relative clause [e tū mai rā] that modifies "te tangata" (the man).'
    }
  ],
  relatedTerms: [
    'kianga',
    'rerenga',
    'sentence-components'
  ]
};