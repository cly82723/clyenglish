/* CLY English Weekly Reading: a made-up sample set for test mode (reading.html?test on the teacher's own computer)
   and the tests. The article is written for the site, not taken from a newspaper. Real sets live in the private bank
   and the Reading sets tab, never in this repo, because they hold the answers.
   "article" is test mode only: real sets show the newspaper's screenshots instead. */
window.CLY_READING_SAMPLE = {
  title: "The School That Banned Phones at Lunch",
  topic: "School life",
  link: "https://www.youngpostclub.com/",
  source: "Sample article (written for CLY English)",
  article: [
    "When Lam Tsuen Secondary School locked students' phones in pouches at lunchtime last September, many students were furious. \"It felt like a punishment,\" said Form 4 student Kelly Ng.",
    "Three months later, the mood has changed. The canteen is louder, the basketball court is full, and the school library lends out twice as many board games as it did a year ago.",
    "The idea came from the students' union, not the teachers. Union president Marcus Lee said he noticed that friends sat together at lunch but hardly spoke. \"We were together, but we were alone,\" he said.",
    "Not everyone is convinced. Some parents worry that they cannot reach their children in an emergency. The school says the office phone is always available and that teachers carry their own phones.",
    "Teachers have noticed a difference in afternoon lessons. \"Students come back from lunch more awake,\" said English teacher Ms Wong. \"They have actually rested their eyes.\"",
    "The union plans to survey students again in June. If most of them still support the rule, it will stay for another year."
  ],
  items: [
    { type: "tfng", skill: "True / False / Not given", para: "1", statement: "Kelly Ng was happy about the new rule at first.", answer: "F" },
    { type: "tfng", skill: "True / False / Not given", para: "2", statement: "The library now lends out more board games than a year ago.", answer: "T" },
    { type: "tfng", skill: "True / False / Not given", para: "4", statement: "Most parents support the rule.", answer: "NG" },
    { type: "mc", skill: "Main idea", para: "3", question: "What is paragraph 3 mainly about?", options: ["Why the students' union is popular", "Where the idea for the rule came from", "How teachers chose the rule", "What Marcus Lee does at lunch"], answer: 1 },
    { type: "word", skill: "Synonyms", para: "1", question: "Find ONE word in paragraph 1 that means \"very angry\".", answers: ["furious"] },
    { type: "order", skill: "Sequence of events", question: "Put these events in the order they happen in the article.", events: ["The union surveys students again", "Phones are locked in pouches at lunch", "Marcus Lee notices friends hardly speak", "Students say the mood has changed"], answer: [2, 1, 3, 0] },
    { type: "summary", skill: "Summary cloze", parts: [
      "A school's lunchtime phone ban made students angry at first, but now the canteen is ",
      { first: "l", hint: "adj; noisier", answers: ["louder"] },
      " and more students play sport. The rule was the students' union's idea, after its president saw friends who were together but felt ",
      { first: "a", hint: "adj; on their own", answers: ["alone"] },
      ". Some parents are ",
      { first: "w", hint: "verb; feel anxious", answers: ["worried"] },
      " about emergencies, but the office phone can always be used. Teachers say students are more ",
      { first: "a", hint: "adj; not sleepy", answers: ["awake"] },
      " in the afternoon. A ",
      { first: "s", hint: "noun; set of questions", answers: ["survey"] },
      " in June will decide whether the rule stays."
    ] }
  ]
};
