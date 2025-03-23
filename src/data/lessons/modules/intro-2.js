// Template for a new lesson
// To use:
// 1. Copy this file with a new name (e.g., lesson-3.js)
// 2. Fill in the content
// 3. Import and add to lessonsData array in src/data/lessons/index.js

export default {
    // Unique identifier for this lesson - should match filename for consistency
    id: 'intro-2',
    
    // The title displayed on lesson cards and at the top of the lesson
    title: 'Introductions',
    
    // Brief description displayed on the lesson card
    description: 'A quick intro to some simple greetings and phrases.',
    
    // ID of the associated exercise, if any
    exercise: null,
    
    // Array of slides that make up this lesson
    content: [
      // First slide
      {
        // Title shown at the top of each slide
        title: 'Greetings - Kia Ora!',
        
        // Main text content - can include glossary terms that will be linked automatically
        text: `We'll start one of the best known Māori greetings, commonly heard in Aotearoa. Don't worry too much at this stage about what each individual word means, just take the opportunity to get familiar with reading te reo Māori and saying it aloud to yourself.

For the final example, we've enabled the Sentence Analyser to introduce this feature to you. This feature lets you analyse the sentence at different levels of detail. To start with, we'll just look at the difference between the whole sentence and the two subparts that make it up. 

These subparts are called [[ref|phrases|kianga]] (a link like this can be clicked on for more detail). You don't need to know all of the grammatical detail about phrases at this point, this is mostly highlighted to introduce the grammar reference feature.`,
        examples: [
            {
              sentence: 'Kia ora!',
              translation: 'Hello! Cheers!',
              note: "Listen to the [recording](https://maoridictionary.co.nz/word/2608) on Te Aka and note how the two vowels in ki**a o**ra blend into one another!"
            },
            {
                sentence: 'Kia ora e hoa mā.',
                translation: 'Hello, friends.',
            },
            {
                sentence: 'Kia ora koutou.',
                translation: 'Hello to you all.',
                note: `Because "koutou" is a term used to address three or more people, this form of the greeting is only used if you're talking to that many people.`,
                breakdown: {                
                    // Phrase level breakdown
                    phrase: [
                      {
                        text: 'Kia ora',
                        explanation: 'An informal greeting',
                        translation: 'Hello'
                      },
                      {
                        text: 'koutou',
                        explanation: 'the [[ref|tūkapi|tukapi]] takitini (second person plural pronoun) used when there are 3 or more people being referred to',
                        translation: 'you (3 or more)'
                      },
                    ]
                  }
            }
        ],
        note: `While 'kia ora' is used to say hello, its literal translation is closer to "be well". 
    
It's commonly considered an informal way to say hello.`
      },
      {
        // Title shown at the top of each slide
        title: 'Greetings and Farewells - Informal',
        
        // Main text content - can include glossary terms that will be linked automatically
        text: `These are some examples of other informal greetings and farewells:`,
        examples: [
            {
              sentence: 'Mōrena',
              translation: 'Good morning',
            },
            {
              sentence: 'Ka kite anō',
              translation: `I'll see you again`,
            },
            {
              sentence: 'Hei konā mai',
              translation: 'Goodbye for now',
            },
            {
              sentence: 'Mā te wā',
              translation: 'See you later',
            }
        ]
      },
      {
        // Title shown at the top of each slide
        title: 'Greetings and Farewells - Formal',
        
        // Main text content - can include glossary terms that will be linked automatically
        text: `These are some examples of more formal greetings and farewells:`,
        examples: [
            {
              sentence: 'Tēnā koe/kōrua/koutou',
              translation: 'Hello to one/two/three or more people',
              note: 'In te reo Māori, you use a different term for "you" depending on how many people you are talking to, so you change between koe/kōrua/koutou depending on the situation.'
            },
            {
              sentence: 'E noho rā',
              translation: 'Goodbye (to someone who is staying)',
            },
            {
              sentence: 'Haere rā',
              translation: 'Goodbye (to someone who is leaving)',
            },
            {
              sentence: 'Ata mārie',
              translation: `Good morning`,
            },
            {
              sentence: 'Ahiahi mārie',
              translation: 'Good afternoon',
            },
            {
              sentence: 'Pō mārie',
              translation: 'Goodnight',
            }
        ]
      },
      
      // Slide with examples
      {
        title: 'Introducing Yourself',
        text: `The following sentences are ways to ask someone's name, as well as how to answer that question:`,
        examples: [
          {
            sentence: 'Ko wai tō ingoa?',
            translation: 'What is your name?',
          },
          {
            sentence: 'Ko Mere tōku ingoa.',
            translation: 'My name is Mere.',
          },
          {
            sentence: 'Ko wai koe?',
            translation: 'Who are you?',
          },
          {
            sentence: 'Ko Mere ahau.',
            translation: 'I am Mere.',
          }
          // Add more examples as needed
        ],
        note: `Observe that in both pairs of examples, the answer takes a similar format to the question. This is a common question/answer format in te reo Māori and we'll investigate how it works as we progress through the lessons.`
      },
      // Add more slides as needed
      {
        title: 'Where are you from?',
        text: `In te ao Māori (the Māori world), it's common for formal greetings to include details about where you come from to communicate to the listener who your ancestors are and who you might know. This gives them an opportunity to recognise and share connections that they may have with you as part of getting to know one another.
        
These are some of the ways that you might communicate where you come from:`,
        examples: [
          {
            sentence: 'Nō hea koe?',
            translation: 'Where are you from?',
            note: `Note that nō is a possessive term, so the question is literally asking "to where do you belong?"

Because of this detail, it can be considered improper for non-Māori to use nō to claim a connection to somewhere in Aotearoa. Not every listener is going to be find this inappropriate, but it can be more respectful to use an alternative way of describing where you come from such as some of the  options below.`
          },
          {
            sentence: 'Nō hea ia?',
            translation: 'Where is he/she/they (singular) from?',
            note: "The [[ref|tūkapi|tukapi]] (pronoun) ia refers to one person without reference to their gender, unlike he/she in English."
          },
          {
            sentence: 'Nō Ōtepoti au.',
            translation: 'I am from Dunedin.',
          },
          {
            sentence: 'Nō Ngāti Kahungunu au.',
            translation: 'I am of Ngāti Kahungunu.',
            note: "You can use nō to describe a line of connection to a place or an iwi (tribe)."
          },
          {
            sentence: 'I whānau mai koe ki hea?',
            translation: 'Where were you born?',
          },
          {
            sentence: 'I whānau mai au ki Kirikiriroa.',
            translation: 'I was born in Hamilton.',
          },
          {
            sentence: 'I tipu ake au ki Heretaunga.',
            translation: 'I lived in Hastings.',
          },
          {
            sentence: 'Kei Māwhera e noho ana.',
            translation: 'I currently live in Greymouth.',
          },
        ],
        note: "These are just some examples of how to describe where you're from in normal conversation. A more detailed description of how to formally provide your background will be covered in a later lesson."
      },
      {
        title: 'How are you?',
        text: `The following sentences can be used to ask someone how they are. Observe that similar to the earlier examples, the structure for the question and answer are very similar. In this case, the question word pēhea (how) is replaced by a word describing a feeling such as harikoa (happy) or pōuri (sad) and the word koe (you) in the sentence is replaced with au or ahau (me) for the answer.`,
        examples: [
          {
            sentence: 'Kei te pēhea koe?',
            translation: 'How are you?',
          },
          {
            sentence: 'Kei te harikoa au.',
            translation: 'I am happy.',
          },
          {
            sentence: 'Kei te pōuri au.',
            translation: 'I am sad.',
          }
        ],
        note: `Some other words to describe feelings include:
- pai (good)
- ora (well)
- māuiui (sick)
- hiakai (hungry)
- pukuriri (angry)

These words can replace **pōuri** or **harikoa** in the sentences above. This class of word is described more in [[ref|tūmahi ahua|tumahi-ahua]]. 

If you want to learn additional words to describe feelings and emotions, there's a [[vocab|feelings vocab list|feelings]] that you can use to practice.
`
      },
      {
        title: 'Introducing Yourself - Wrap Up',
        text: 'This has provided a quick overview of how to introduce yourself in te reo Māori and introduced some of the features of the platform, including how to look at grammar references and use the Sentence Analyser.'
      }
    ],
  };