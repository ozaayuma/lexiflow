import { Syllabus } from "@/types";

export const CORE_SYLLABUS: Syllabus = {
  A1: [
    {
      id: "a1-mod-1",
      title: "First Steps: Greetings & Identity",
      description: "Learn how to greet people, introduce yourself, state your country, and ask basic questions.",
      cefrLevel: "A1",
      lessons: [
        {
          id: "a1-les-1",
          title: "Introducing Yourself",
          duration: "5 mins",
          xpReward: 50,
          readingText: "Hello! My name is Alex. I am 25 years old. I live in Seattle, USA. I am a software designer. I enjoy playing acoustic guitar, reading suspense novels, and walking in the park. In the morning, I drink warm black coffee and eat toast. What is your name? Nice to meet you!",
          quiz: {
            question: "Where does Alex live?",
            options: ["London", "Seattle", "New York", "Chicago"],
            answerIndex: 1,
            explanation: "Alex says in the text: 'I live in Seattle, USA.'"
          },
          vocabulary: [
            { word: "Greet", definition: "To say hello or welcome someone.", example: "She greeted the guests at the door." },
            { word: "Designer", definition: "A person who plans the look or workings of something before it is made.", example: "Alex is a software designer." },
            { word: "Enjoy", definition: "To take pleasure or satisfaction in something.", example: "I enjoy reading books." }
          ]
        },
        {
          id: "a1-les-2",
          title: "Talking About Family",
          duration: "6 mins",
          xpReward: 60,
          readingText: "Meet my family! I have a small family. I live with my wife, Sarah, and our young son, Leo. Sarah is a teacher at a primary school, and Leo is four years old. He loves playing with small red toy cars. I also have an older brother who lives in Boston.",
          quiz: {
            question: "Who is Sarah?",
            options: ["Alex's sister", "Alex's wife", "Alex's mother", "Alex's daughter"],
            answerIndex: 1,
            explanation: "In the text, Alex says: 'I live with my wife, Sarah.'"
          },
          vocabulary: [
            { word: "Family", definition: "A group of one or more parents and their children living together as a unit.", example: "We have a very happy family." },
            { word: "Teacher", definition: "A person who helps students learn new subjects.", example: "Sarah is a popular English teacher." }
          ]
        },
        {
          id: "a1-les-3",
          title: "My Daily Routine",
          duration: "7 mins",
          xpReward: 60,
          readingText: "Every day, I wake up early at 6:30 AM. First, I brush my teeth and wash my face. Then, I prepare a simple breakfast of fruit and oatmeal. I commute to work by bus at 8:00 AM. I work in the office until 5:00 PM. In the evening, I relax at home and listen to soft jazz music.",
          quiz: {
            question: "How does the narrator travel to work?",
            options: ["By subway", "By car", "By bus", "On foot"],
            answerIndex: 2,
            explanation: "The text states: 'I commute to work by bus at 8:00 AM.'"
          },
          vocabulary: [
            { word: "Commute", definition: "To travel some distance between one's home and place of work on a regular basis.", example: "I commute to the city center by train." },
            { word: "Routine", definition: "A sequence of actions regularly followed.", example: "Morning exercise is part of my healthy routine." }
          ]
        }
      ]
    }
  ],
  A2: [
    {
      id: "a2-mod-1",
      title: "Daily Life: Food & Dining Out",
      description: "Learn how to book a table, place an order, complain about service, and pay at a restaurant.",
      cefrLevel: "A2",
      lessons: [
        {
          id: "a2-les-1",
          title: "Dining Out in London",
          duration: "8 mins",
          xpReward: 70,
          readingText: "Last night, my friends and I dined at a famous Italian bistro in central London. We walked in and asked the host, 'Excuse me, do you have a free table for three?' Fortunately, they did. I ordered a hot mushroom pizza, while my friends requested fresh pasta with tomatoes. The server was extremely polite. At the end of our meal, I caught the server's attention and asked, 'Could we have the bill, please?' It was a wonderful culinary experience.",
          quiz: {
            question: "How did Alex ask for the check at the end?",
            options: [
              "'How much money?'",
              "'Could we have the bill, please?'",
              "'We want to leave now.'",
              "'Bring the cash box.'"
            ],
            answerIndex: 1,
            explanation: "Alex caught the server's attention and said: 'Could we have the bill, please?'"
          },
          vocabulary: [
            { word: "Bistro", definition: "A small, casual, and cozy restaurant serving simple meals.", example: "We had lunch at a quiet bistro." },
            { word: "Order", definition: "To request a food or drink item from a server.", example: "He ordered a plate of pasta." },
            { word: "Bill", definition: "A printed statement showing the cost of the food and drinks eaten.", example: "Excuse me, can we pay the bill?" }
          ]
        },
        {
          id: "a2-les-2",
          title: "Shopping for Clothes",
          duration: "8 mins",
          xpReward: 70,
          readingText: "On Saturday, I went to a spacious department store to purchase a warm winter jacket. I looked at various racks and found a dark-blue woolen jacket. I asked the assistant, 'Where are the fitting rooms?' She guided me to the back of the store. The jacket fitted me perfectly, and since it had a 20% discount, I eagerly bought it at the cashier desk.",
          quiz: {
            question: "Why did the narrator buy the dark-blue jacket?",
            options: [
              "Because it was red",
              "Because it had a 20% discount and fit perfectly",
              "Because the assistant made him do it",
              "Because it was the only jacket in the store"
            ],
            answerIndex: 1,
            explanation: "The text mentions that the jacket fitted perfectly and had a 20% discount."
          },
          vocabulary: [
            { word: "Purchase", definition: "To acquire something by paying money for it.", example: "I need to purchase a new laptop." },
            { word: "Discount", definition: "A deduction from the usual cost of something.", example: "The store offered a great discount on shoes." }
          ]
        }
      ]
    }
  ],
  B1: [
    {
      id: "b1-mod-1",
      title: "Travel & Exploration",
      description: "Engage with travel preparations, booking flights, hotels, and describing travel itineraries.",
      cefrLevel: "B1",
      lessons: [
        {
          id: "b1-les-1",
          title: "Planning the Ultimate Vacation",
          duration: "10 mins",
          xpReward: 80,
          readingText: "Preparing a travel itinerary requires attention to detail. First, you must book your flights well in advance to secure reasonable prices. Once the tickets are confirmed, searching for suitable accommodation becomes the main priority. I prefer staying in boutique hotels situated near the city center so I can explore popular landmarks on foot. Do not forget to check the baggage allowance before packing to avoid paying steep fees at the check-in counter. Safe travels!",
          quiz: {
            question: "Why does the narrator prefer staying in boutique hotels near the city center?",
            options: [
              "Because they are much cheaper",
              "To explore popular landmarks on foot",
              "Because they offer free breakfast",
              "To avoid airport luggage checkers"
            ],
            answerIndex: 1,
            explanation: "The text mentions: 'I prefer staying in boutique hotels situated near the city center so I can explore popular landmarks on foot.'"
          },
          vocabulary: [
            { word: "Itinerary", definition: "A planned route or detailed travel schedule.", example: "We printed our travel itinerary." },
            { word: "Accommodation", definition: "A place to live, stay, or sleep in while traveling.", example: "Hotel rooms are standard holiday accommodation." },
            { word: "Allowance", definition: "The amount of something that is officially permitted.", example: "The airline has a strict baggage allowance." }
          ]
        },
        {
          id: "b1-les-2",
          title: "Staying Fit and Healthy",
          duration: "10 mins",
          xpReward: 80,
          readingText: "Maintaining optimal health is a lifelong commitment. Regular physical exercise, such as daily jogging or swimming, boosts your stamina and cardiovascular health. Nutritionists recommend eating balanced meals rich in vitamins, minerals, and leafy vegetables. Furthermore, proper hydration is absolutely vital; drinking at least eight glasses of clean water daily helps flush out toxins. Lastly, do not underestimate the value of consistent, deep sleep to rejuvenate your mind.",
          quiz: {
            question: "What benefit of physical exercise is explicitly mentioned in the text?",
            options: [
              "It increases your bank account balance",
              "It boosts stamina and cardiovascular health",
              "It replaces the need for drinking water",
              "It allows you to skip sleeping entirely"
            ],
            answerIndex: 1,
            explanation: "The text asserts: 'Regular physical exercise, such as daily jogging or swimming, boosts your stamina and cardiovascular health.'"
          },
          vocabulary: [
            { word: "Stamina", definition: "The ability to sustain prolonged physical or mental effort.", example: "Long-distance runners need extreme stamina." },
            { word: "Hydration", definition: "The process of causing something to absorb water.", example: "Drinking coconut water is excellent for hydration." }
          ]
        }
      ]
    }
  ],
  B2: [
    {
      id: "b2-mod-1",
      title: "Career & Professional Mastery",
      description: "Master business meetings, write corporate e-mails, and ace technical job interviews.",
      cefrLevel: "B2",
      lessons: [
        {
          id: "b2-les-1",
          title: "Succeeding in a Job Interview",
          duration: "12 mins",
          xpReward: 90,
          readingText: "A successful job interview requires a combination of robust technical preparation and strong soft skills. Candidates should articulate their professional accomplishments clearly, highlighting how they overcame challenges in previous projects. It is vital to demonstrate a collaborative spirit and show adaptability, as modern companies prioritize employees who thrive in dynamic environments. Before concluding, it is highly recommended to ask the interviewer insightful questions about the company's long-term vision.",
          quiz: {
            question: "What types of employees do modern companies prioritize according to the text?",
            options: [
              "Employees who work completely isolated",
              "Employees who thrive in dynamic environments",
              "Employees who do not ask any questions",
              "Employees who only focus on old skills"
            ],
            answerIndex: 1,
            explanation: "The text asserts: 'modern companies prioritize employees who thrive in dynamic environments.'"
          },
          vocabulary: [
            { word: "Articulate", definition: "To express an idea or feeling fluently and coherently.", example: "He could articulate his thoughts perfectly during the presentation." },
            { word: "Accomplishment", definition: "Something that has been achieved successfully.", example: "A major accomplishment was launching the dashboard." },
            { word: "Collaborative", definition: "Produced or conducted by two or more parties working together.", example: "We foster a collaborative working environment." }
          ]
        },
        {
          id: "b2-les-2",
          title: "Effective Team Meetings",
          duration: "12 mins",
          xpReward: 90,
          readingText: "Running an efficient business meeting is crucial for corporate alignment. The meeting coordinator must circulate a clear agenda beforehand to keep discussions focused. During the meeting, team members should brainstorm solutions rather than simply complaining about existing bugs. Setting firm deadlines and assigning action items ensures that the team remains accountable. Lastly, sending a concise follow-up email summarizing the key decisions prevents any miscommunication.",
          quiz: {
            question: "What is the recommended action for team members during meetings?",
            options: [
              "Complain about existing software bugs",
              "Brainstorm solutions instead of just complaining",
              "Arrive late without reading the agenda",
              "Avoid speaking entirely to save time"
            ],
            answerIndex: 1,
            explanation: "The text advises: 'During the meeting, team members should brainstorm solutions rather than simply complaining.'"
          },
          vocabulary: [
            { word: "Agenda", definition: "A list of items to be discussed at a formal meeting.", example: "The manager distributed the weekly agenda." },
            { word: "Concise", definition: "Giving a lot of information clearly and in a few words.", example: "Please write a concise summary of the project." }
          ]
        }
      ]
    }
  ],
  C1: [
    {
      id: "c1-mod-1",
      title: "Advanced Society & Tech Ethics",
      description: "Debate hot global issues, analyze advanced technology, and express complex arguments.",
      cefrLevel: "C1",
      lessons: [
        {
          id: "c1-les-1",
          title: "The Ethics of Artificial Intelligence",
          duration: "15 mins",
          xpReward: 100,
          readingText: "The rapid integration of AI across various sectors has sparked heated ethical discussions. Critics argue that unchecked automation threatens to exacerbate social inequality and compromise privacy on an unprecedented scale. Conversely, advocates argue that these systems possess the capacity to revolutionize healthcare and streamline productivity. To mitigate these prospective threats, policymakers must implement stringent regulations that enforce algorithmic transparency and ensure developers are held accountable for systemic biases.",
          quiz: {
            question: "What action does the author suggest policymakers take to handle potential AI threats?",
            options: [
              "Ban AI models entirely from all sectors",
              "Let companies manage everything with no rules",
              "Implement stringent regulations enforcing algorithmic transparency",
              "Develop faster computers to run AI models"
            ],
            answerIndex: 2,
            explanation: "The author explicitly states: 'policymakers must implement stringent regulations that enforce algorithmic transparency...'"
          },
          vocabulary: [
            { word: "Exacerbate", definition: "To make a problem, bad situation, or negative feeling worse.", example: "The lack of resources only exacerbated the problem." },
            { word: "Mitigate", definition: "To make less severe, serious, or painful.", example: "Various measures were introduced to mitigate the ecological damage." },
            { word: "Stringent", definition: "Strict, precise, and exacting rules or regulations.", example: "California enforces stringent air quality guidelines." }
          ]
        },
        {
          id: "c1-les-2",
          title: "Climate Transition & Renewable Grids",
          duration: "15 mins",
          xpReward: 100,
          readingText: "Transitioning global power infrastructures to renewable solar and wind grids is the most pressing engineering challenge of our generation. Critics highlight that solar collection grids are stymied in northern latitudes due to prolonged seasonal winter patterns. Furthermore, manufacturing battery storages requires heavy mineral extraction that carries geopolitical risks. However, transitioning towards carbon-neutral operations is imperative to mitigate catastrophic thermal rises. Stringent emission caps must be strictly enforced globally.",
          quiz: {
            question: "What is highlighted as a primary stymie for solar power collections in northern regions?",
            options: [
              "A total lack of qualified electrical engineers",
              "Prolonged seasonal winter patterns stymying collections",
              "High taxes imposed on solar battery panels",
              "Local residents refusing to adopt modern clean grids"
            ],
            answerIndex: 1,
            explanation: "The text notes: 'critics highlight that solar collection grids are stymied in northern latitudes due to prolonged seasonal winter patterns.'"
          },
          vocabulary: [
            { word: "Imperative", definition: "Of vital importance; crucial or absolute.", example: "It is imperative that we backup our source code database." },
            { word: "Carbon-neutral", definition: "Making no net release of carbon dioxide to the atmosphere.", example: "The company aims to go carbon-neutral by 2030." }
          ]
        }
      ]
    }
  ],
  C2: [
    {
      id: "c2-mod-1",
      title: "Nuance, Idioms & Oratory Brilliance",
      description: "Gain complete mastery over complex English idioms, literature analysis, and subtle nuances.",
      cefrLevel: "C2",
      lessons: [
        {
          id: "c2-les-1",
          title: "The Art of Literary Nuance",
          duration: "18 mins",
          xpReward: 120,
          readingText: "True mastery of the English language at the C2 level resides in appreciating the subtle juxtaposition of literary themes and the brilliant deployment of figurative devices. Authors often embed subtextual elements that remain completely imperceptible to a casual reader, requiring an expert eye to decipher. Delving into historical prose reveals that meaning is rarely static; it shifts with societal currents, making vocabulary dynamic rather than absolute. Understanding these nuances allows one to communicate with unparalleled eloquence and precision.",
          quiz: {
            question: "Where does true mastery of the English language lie at the C2 level?",
            options: [
              "In memorizing as many dictionary pages as possible",
              "In the subtle juxtaposition of literary themes and deployment of figurative devices",
              "In speaking as quickly as possible during business meetings",
              "In refusing to use any historical words or expressions"
            ],
            answerIndex: 1,
            explanation: "The text says: 'True mastery of the English language at the C2 level resides in appreciating the subtle juxtaposition of literary themes and the brilliant deployment of figurative devices.'"
          },
          vocabulary: [
            { word: "Juxtaposition", definition: "The fact of placing two things side by side to highlight differences.", example: "The juxtaposition of light and shadow created a dramatic painting." },
            { word: "Subtextual", definition: "Belonging to an underlying, distinct theme in a piece of writing.", example: "Her dialogue was laced with subtextual warnings." },
            { word: "Imperceptible", definition: "So slight, gradual, or subtle that it is not perceived by the senses.", example: "The movement of the minute hand was almost imperceptible." }
          ]
        },
        {
          id: "c2-les-2",
          title: "Philosophical Rhetoric & Etymology",
          duration: "20 mins",
          xpReward: 130,
          readingText: "Engaging in advanced Socratic dialogue requires a flawless command of rhetoric and a deep appreciation of etymological roots. When building a logical syllogism, one must articulate premises that are both structurally valid and conceptually sound. Linguistic drift over centuries often alters original semantic values, meaning that a C2 orator must track etymology to prevent catastrophic semantic erosion in high-stakes legal or academic debates. This level of precision is what separates persuasive speakers from raw ideologues.",
          quiz: {
            question: "Why must a C2 orator track historical etymology in high-stakes debates?",
            options: [
              "To identify foreign spelling mistakes in old dictionaries",
              "To prevent semantic erosion caused by linguistic drift over centuries",
              "To prove that modern speakers are vastly superior to historical figures",
              "To memorize obsolete synonyms for standard terms"
            ],
            answerIndex: 1,
            explanation: "The text asserts: 'one must track etymology to prevent catastrophic semantic erosion... caused by linguistic drift over centuries.'"
          },
          vocabulary: [
            { word: "Syllogism", definition: "An instance of a form of reasoning in which a conclusion is drawn from two given premises.", example: "His argument was constructed as a flawless logical syllogism." },
            { word: "Etymology", definition: "The study of the origin of words and the way in which their meanings have changed throughout history.", example: "Knowing the Latin etymology of words helps understand English." }
          ]
        }
      ]
    }
  ]
};
