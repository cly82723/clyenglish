/* CLY English: S.3 grammar, Units 1 to 4. Eleven topics, each with a short rule lesson, a diagram and a hard quiz.
   The consolidation rewrites are in s3-consolidation-data.js. Quizzes test what sounds natural, not just what follows
   a formula: meaning questions, "which sounds right", dangling phrases, register and still-true facts. */
window.CLY_S3_GRAMMAR = {
  // review: the rules part on s3-grammar.html. ex uses the proofreading mark: [[wrong>right]].
  topics: {
    "Indefinite pronouns": { review: "indefinite-rules", ex: "I don't know [[no one>anyone]] here." },
    "Noun phrases": { review: "noun-rules", ex: "[[Sushi a>Sushi, a]] Japanese dish, is popular." },
    "Bare infinitives": { review: "bare-rules", ex: "Mum made me [[to tidy>tidy]] my room." },
    "So, so that, so as to": { review: "so-rules", ex: "I left early [[so that>so as to]] catch the bus." },
    "Must, have to, need to": { review: "must-rules", ex: "He must [[to go>go]] now." },
    "Past perfect": { review: "pastperfect-rules", ex: "When we arrived, the bus [[left>had left]]." },
    "Present participle phrases": { review: "present-rules", ex: "[[Walked>Walking]] home, I saw a stray cat." },
    "Past participle phrases": { review: "past-rules", ex: "[[Exciting>Excited]] about the trip, we couldn't sleep." },
    "Reported statements": { review: "statements-rules", ex: "He [[said>told]] me that he was busy." },
    "Reported questions": { review: "questions-rules", ex: "She asked where [[did I live>I lived]]." },
    "Linking words": { review: "linking-rules", ex: "[[Although>Despite]] the rain, we went out." }
  },

  lessons: {
    indefinite: {
      intro: "Indefinite pronouns talk about people or things without naming them. Words with -one or -body mean people. Words with -thing mean things.",
      form: [
        { label: "All", formula: "everyone / everybody, everything", example: "**Everyone** enjoyed the film." },
        { label: "One, not sure which", formula: "someone / somebody, something", example: "**Someone** has taken my umbrella." },
        { label: "It doesn't matter which", formula: "anyone / anybody, anything", example: "I don't know **anyone** here." },
        { label: "Zero", formula: "no one / nobody, nothing, none of …", example: "**Nobody** has seen this film yet." }
      ],
      visual: "pronoun-crowd", visualTitle: "How many does each word mean?",
      functions: [
        { title: "Always a singular verb", text: "These words look like many people, but the verb is singular, as with \"he\" or \"she\".", examples: ["Everyone **loves** this film. (not: Everyone love)", "Nothing **was** left in the fridge."] },
        { title: "Only one negative", text: "\"No one\", \"nobody\" and \"nothing\" are already negative, so the verb stays positive. After a negative verb, use \"anyone\" or \"anything\".", examples: ["I **know nobody** here. = I **don't know anybody** here.", "Not: I don't know nobody here."] },
        { title: "\"None of\" needs a group", text: "Use \"none of\" before a group of people or things. \"No one\" stands alone.", examples: ["**None of** my friends has seen it.", "**No one** has seen it."] }
      ],
      compare: {
        title: "Some- or any-?",
        text: "Both can go in a question, but the idea changes.",
        rows: [
          ["some-", "There's **something** in my shoe.", "One thing. I don't know what."],
          ["any- (negative)", "There isn't **anything** in my shoe.", "Not one thing."],
          ["any- (positive)", "My brother will eat **anything**.", "It doesn't matter what."]
        ]
      },
      mistakes: [
        { wrong: "Everyone in my class have a phone.", right: "Everyone in my class has a phone.", why: "\"Everyone\" takes a singular verb." },
        { wrong: "I didn't see nobody at the bus stop.", right: "I didn't see anybody at the bus stop.", why: "Only one negative: \"didn't\" is already negative, so use \"anybody\"." },
        { wrong: "No one of my friends came.", right: "None of my friends came.", why: "Before \"of\" + a group, use \"none\"." }
      ],
      tip: "Check the verb after every -one, -body and -thing word: it must be singular. Then count the negatives: there should be only one.",
      practice: { id: "indefinite-quiz", label: "Try the quiz" }
    },

    noun: {
      intro: "A noun phrase can sit beside a noun to tell us more about it. Ask one question: can you take it out and still know who or what the sentence means?",
      form: [
        { label: "Defining (needed)", formula: "noun + phrase, no commas", example: "Millions of tourists visit the Indian palace **Taj Mahal** every year." },
        { label: "Non-defining (extra)", formula: "noun, + phrase + ,", example: "The croissant**, a famous French pastry,** is my favourite breakfast." },
        { label: "Non-defining at the end", formula: "noun, + phrase + .", example: "We had lunch in Sai Kung**, a popular seafood destination.**" }
      ],
      visual: "noun-phrase-test", visualTitle: "Take it out and see",
      functions: [
        { title: "Defining: it tells us which one", text: "There are many Indian palaces. Without the name, we don't know which one. So it stays, with no commas.", examples: ["The film **Coco** won many awards.", "My friend **Kit** plays the drums. (I have other friends.)"] },
        { title: "Non-defining: it is just extra", text: "We already know who or what it is. The phrase adds a fact, so commas go around it like a pair of hands.", examples: ["Tom yam**, a spicy Thai soup,** is a must-try.", "Mount Fuji**, Japan's highest mountain,** is very popular."] }
      ],
      compare: {
        title: "Two commas change the meaning",
        text: "Same words, different facts about my family.",
        rows: [
          ["No commas", "My cousin **Ann** lives in Canada.", "I have other cousins. Ann is the one in Canada."],
          ["With commas", "My cousin**, Ann,** lives in Canada.", "I have only one cousin, and her name is Ann."]
        ]
      },
      mistakes: [
        { wrong: "Sushi a famous Japanese dish is easy to find.", right: "Sushi, a famous Japanese dish, is easy to find.", why: "It is extra information, so it needs a comma on both sides." },
        { wrong: "Sushi, a famous Japanese dish is easy to find.", right: "Sushi, a famous Japanese dish, is easy to find.", why: "Commas come in pairs. Don't forget the second one." },
        { wrong: "Former US President won many people's hearts.", right: "Former US President Barack Obama won many people's hearts.", why: "Which president? The name is needed here, so it can't be left out." }
      ],
      tip: "Cover the phrase with your finger. If you still know exactly who or what the sentence means, use commas. If not, use no commas.",
      practice: { id: "noun-quiz", label: "Try the quiz" }
    },

    bare: {
      intro: "A bare infinitive is the base form of a verb (V1) with no \"to\": go, eat, be. It never changes, whoever the subject is and whatever the tense.",
      form: [
        { label: "After modal verbs", formula: "can, could, may, might, must, should, will, would + V1", example: "I must **leave** now." },
        { label: "After these phrases", formula: "need not, dare not, had better, would rather … than + V1", example: "You had better **stop** talking." },
        { label: "Make, let, have", formula: "make / let / have + someone + V1", example: "Mum has me **clean** the flat every day." },
        { label: "Senses", formula: "see / hear / watch / notice / feel + someone + V1", example: "We heard Sally's mother **scold** her." }
      ],
      visual: "bare-infinitive", visualTitle: "These words switch off \"to\"",
      functions: [
        { title: "The V1 never changes", text: "Even after he, she or it, and even when the story is in the past, the verb after these words stays in V1.", examples: ["She must **go**. (not: She must goes.)", "He made me **cry**. (not: He made me cried.)"] },
        { title: "Help can go both ways", text: "After \"help\", the verb can have \"to\" or not. Both are correct.", examples: ["I help my brother **pack** his bag.", "I help my brother **to pack** his bag."] },
        { title: "Senses: the whole action", text: "See + someone + V1 means you saw the whole action. With V-ing, you saw only part of it.", examples: ["I saw the boy **cross** the road. (He got to the other side.)", "I saw the boy **crossing** the road. (He was in the middle.)"] }
      ],
      compare: {
        title: "Needn't or don't need?",
        text: "They mean the same, but only one drops \"to\".",
        rows: [
          ["needn't + V1", "You needn't **come** early.", "\"Need not\" works like a modal verb."],
          ["don't need + to V1", "You don't need **to come** early.", "Here \"need\" is a normal verb, so \"to\" stays."]
        ]
      },
      mistakes: [
        { wrong: "Please let me to help you.", right: "Please let me help you.", why: "\"Let\" + someone + V1, with no \"to\"." },
        { wrong: "You had better to stop now.", right: "You had better stop now.", why: "\"Had better\" takes V1, even though it looks like a past tense." },
        { wrong: "I would rather stay at home than going out.", right: "I would rather stay at home than go out.", why: "Both verbs are V1: would rather + V1 + than + V1." }
      ],
      tip: "Find can, must, should, had better, would rather, make or let. Then check the next verb (or the verb after the person): it must be plain V1.",
      practice: { id: "bare-quiz", label: "Try the quiz" }
    },

    so: {
      intro: "These three look alike, but they do two different jobs. \"So\" tells you what happened next. \"So that\" and \"so as to\" tell you why someone did something.",
      form: [
        { label: "Result", formula: "clause, + so + clause", example: "It rained, **so** the match was cancelled." },
        { label: "Purpose + clause", formula: "so that + subject + can / could / will / would", example: "I left early **so that** I could get a seat." },
        { label: "Purpose + verb", formula: "so as to + V1", example: "I left early **so as to** get a seat." },
        { label: "Negative purpose", formula: "so as not to + V1", example: "Please turn it down **so as not to** disturb others." }
      ],
      visual: "so-chart", visualTitle: "Did it happen, or was it the aim?",
      functions: [
        { title: "So: the result", text: "Put it in the middle of the sentence, with a comma before it.", examples: ["Tom wants to be a voice actor**, so** he practises speaking every day."] },
        { title: "So that: match the tense", text: "Present or future sentence: use can, will or may. Past sentence: use could, would or might.", examples: ["We're taking a taxi **so that** we **can** arrive on time.", "Tom bought a ticket early **so that** he **could** get a good seat."] },
        { title: "So as to: just a verb", text: "No subject after it. The person doing the action stays the same.", examples: ["Sally bought a cookbook **so as to** learn how to cook.", "Not: Sally bought a cookbook so as to she can learn."] }
      ],
      compare: {
        title: "He passed, or he only hoped to?",
        text: "One small word changes what we know.",
        rows: [
          ["so", "He studied hard**, so** he passed.", "He passed. It happened."],
          ["so that", "He studied hard **so that** he could pass.", "Passing was his aim. We don't know if he passed."]
        ]
      },
      mistakes: [
        { wrong: "It is going to rain so that I bring an umbrella.", right: "It is going to rain, so I am bringing an umbrella.", why: "Bringing an umbrella is the result of the rain, not the rain's aim." },
        { wrong: "I moved closer so to hear the teacher.", right: "I moved closer so as to hear the teacher.", why: "Don't drop \"as\": the phrase is \"so as to\"." },
        { wrong: "I whispered so as to not to wake the baby.", right: "I whispered so as not to wake the baby.", why: "\"Not\" goes before \"to\", and \"to\" appears only once." }
      ],
      tip: "Ask: did it happen, or was it someone's plan? Happened: so. Plan: look after the gap. A subject needs \"so that\"; a verb alone needs \"so as to\".",
      practice: { id: "so-quiz", label: "Try the quiz" }
    },

    must: {
      intro: "In a positive sentence, all three mean \"this is necessary\". In a negative sentence they split: \"must not\" means it is not allowed, but \"don't have to\" and \"don't need to\" mean you can choose.",
      form: [
        { label: "Must", formula: "subject + must + V1", example: "We **must** work together to slow down climate change." },
        { label: "Have to", formula: "subject + have / has to + V1", example: "We **have to** show our student ID." },
        { label: "Need to", formula: "subject + need / needs to + V1", example: "We **need to** finish this soon." },
        { label: "Questions", formula: "Must + subject + V1? / Do + subject + have to / need to + V1?", example: "**Do** we **have to** show our student ID?" },
        { label: "Past", formula: "had to / needed to + V1", example: "I **had to** stay late yesterday. (\"Must\" has no past form.)" }
      ],
      visual: "must-chart", visualTitle: "Who says so, and what does \"not\" do?",
      functions: [
        { title: "Choosing in a positive sentence", text: "Must: you feel it yourself. Have to: someone else or a rule says so. Need to: it is necessary now. Often more than one is fine.", examples: ["I **must** call Grandma. (I feel I should.)", "Everyone **has to** wear a uniform. (It's the school rule.)", "We **need to** leave now. (Or we'll miss the bus.)"] },
        { title: "Choosing in a negative sentence", text: "This is where the meaning changes, so choose with care.", examples: ["You **must not** touch the paintings. (It isn't allowed.)", "You **don't have to** come. (It's your choice.)", "You **don't need to** bring lunch. (It isn't necessary.)"] }
      ],
      compare: {
        title: "One \"not\", two meanings",
        text: "Imagine a sign at a swimming pool.",
        rows: [
          ["must not", "You **must not** run here.", "Stop. It isn't allowed."],
          ["don't have to", "You **don't have to** swim today.", "You can if you want. It's up to you."]
        ]
      },
      mistakes: [
        { wrong: "He must to focus on his work.", right: "He must focus on his work.", why: "After \"must\", use V1 with no \"to\"." },
        { wrong: "She musted leave early yesterday.", right: "She had to leave early yesterday.", why: "\"Must\" has no past form. Use \"had to\"." },
        { wrong: "You must not come tomorrow if you are busy.", right: "You don't have to come tomorrow if you are busy.", why: "It is the person's choice, not a ban, so use \"don't have to\"." }
      ],
      tip: "When you see \"must not\", ask: is this really forbidden? If the person is simply free to choose, you need \"don't have to\" or \"don't need to\".",
      practice: { id: "must-quiz", label: "Try the quiz" }
    },

    pastPerfect: {
      intro: "The past perfect is had + V3. V3 is the past participle, the third form of a verb: go – went – gone, eat – ate – eaten, finish – finished – finished. The past perfect is the past of the past. Use it when you are already talking about the past and need to step further back.",
      form: [
        { label: "Positive", formula: "had + V3", example: "By the time we arrived, the film **had started**." },
        { label: "Negative", formula: "had not (hadn't) + V3", example: "I **hadn't eaten** all day, so I was starving." },
        { label: "Yes/No question", formula: "Had + subject + V3?", example: "**Had** you ever **tried** durian before that trip?" },
        { label: "Wh- question", formula: "Wh- + had + subject + V3?", example: "Where **had** she **put** the keys?" }
      ],
      visual: "past-perfect-timeline", visualTitle: "Which event gets \"had\"?",
      functions: [
        { title: "The earlier of two past events", text: "Put the past perfect on the event that happened first. The later event stays in the past simple.", examples: ["When I got to the station, the last train **had left**. (The train left first.)", "She **had never seen** snow before she moved to Canada."] },
        { title: "The reason behind a past situation", text: "Use it to explain a past feeling or result.", examples: ["He was nervous because he **hadn't prepared** his speech.", "The streets were wet. It **had rained** overnight."] },
        { title: "Don't overuse it", text: "If you tell events in the order they happened, the past simple is enough. With only one past event, \"had\" is wrong.", examples: ["I woke up, **had** breakfast and **caught** the bus. (in order: no past perfect needed)", "I **visited** Japan last year. (not: I had visited Japan last year.)"] }
      ],
      compare: {
        title: "One word changes the story",
        text: "The past perfect is not just \"more past\". It changes what happened.",
        rows: [
          ["Past simple", "When I got home, my brother **cooked** dinner.", "I arrived first, then he started cooking."],
          ["Past perfect", "When I got home, my brother **had cooked** dinner.", "Dinner was ready when I arrived."]
        ]
      },
      mistakes: [
        { wrong: "I had gone to Ocean Park yesterday.", right: "I went to Ocean Park yesterday.", why: "There is no earlier past event, so a single finished action takes the past simple." },
        { wrong: "The bus already left when we reached the stop.", right: "The bus had already left when we reached the stop.", why: "The bus left first, so it takes had + V3." },
        { wrong: "Had you ate breakfast before you left?", right: "Had you eaten breakfast before you left?", why: "After \"had\", use V3: eat – ate – eaten." }
      ],
      tip: "Look for two past events and ask which came first. Only that one gets \"had\". If there is only one past event, \"had\" is a mistake.",
      practice: { id: "pastperfect-quiz", label: "Try the quiz" }
    },

    present: {
      intro: "A present participle phrase starts with V-ing (the -ing form). It squeezes a whole clause into a few words. It describes the subject of the main clause, and that subject is doing the action.",
      form: [
        { label: "At the same time", formula: "V-ing …, subject + verb", example: "**Walking** home, I saw a stray cat. (= While I was walking home …)" },
        { label: "One right after the other", formula: "V-ing …, subject + verb", example: "**Opening** the box, he found a note. (= He opened the box and found …)" },
        { label: "Reason", formula: "V-ing …, subject + verb", example: "**Knowing** she was tired, we let her sleep. (= Because we knew …)" },
        { label: "Negative", formula: "Not + V-ing …, subject + verb", example: "**Not wanting** to wake the baby, she whispered." }
      ],
      visual: "present-participle", visualTitle: "Who does it?",
      functions: [
        { title: "The golden rule: same subject", text: "The person doing the V-ing action must come straight after the comma. If not, the sentence says something silly.", examples: ["**Walking** into the classroom, **I** noticed the drawings on the board. (I walked in.)", "Not: Walking into the classroom, the board was covered in drawings. (The board can't walk!)"] },
        { title: "Active meaning", text: "The subject does the V-ing action. If something happens to the subject, you need a past participle phrase instead.", examples: ["**Hearing** the news, she screamed. (She heard the news.)", "**Having** more practice, you will sing better. (= If you have more practice …)"] },
        { title: "Written, not chatty", text: "These phrases sound formal. Use one or two in a story or article to vary your sentences, but not in a WhatsApp message and not in every sentence.", examples: ["Story: **Grabbing** her bag, Mei ran for the door.", "Chat: Grabbed my bag and ran!"] }
      ],
      compare: {
        title: "Same idea, three sentences",
        text: "A present participle phrase only works when both parts share one subject.",
        rows: [
          ["Two clauses", "Because **he** wanted to save money, **he** walked to school.", "Correct, but a little long."],
          ["Present participle phrase", "**Wanting** to save money, **he** walked to school.", "Same subject (he), so it works."],
          ["Dangling", "**Wanting** to save money, **the bus** was skipped.", "Wrong: the bus didn't want anything."]
        ]
      },
      mistakes: [
        { wrong: "Looking out of the window, the mountains were beautiful.", right: "Looking out of the window, I saw how beautiful the mountains were.", why: "The mountains weren't looking out of the window. The person doing the looking must come after the comma." },
        { wrong: "Don't knowing the answer, he kept quiet.", right: "Not knowing the answer, he kept quiet.", why: "Make a present participle phrase negative with \"not\", never \"don't\"." },
        { wrong: "Feeling hungry, so I made some noodles.", right: "Feeling hungry, I made some noodles.", why: "The phrase already gives the reason. Don't add \"so\" as well." }
      ],
      tip: "After a present participle phrase, look at the first noun after the comma and ask: can this do the V-ing action? If not, the sentence is broken.",
      practice: { id: "present-quiz", label: "Try the quiz" }
    },

    past: {
      intro: "A past participle phrase starts with V3 (the -ed form, or an irregular one like \"built\"). It also describes the subject of the main clause, but this time something happens to the subject, or the subject has a feeling.",
      form: [
        { label: "Reason", formula: "V3 …, subject + verb", example: "**Shocked** by the news, Sam sat down. (= Because Sam was shocked …)" },
        { label: "Condition", formula: "V3 …, subject + verb", example: "**Kept** in the fridge, the soup will last three days. (= If it is kept …)" },
        { label: "Description", formula: "V3 …, subject + verb", example: "**Built** in 1915, the clock tower is a famous landmark." },
        { label: "Negative", formula: "Not + V3 …, subject + verb", example: "**Not invited** to the party, Leo stayed at home." }
      ],
      visual: "past-participle", visualTitle: "Who does it?",
      functions: [
        { title: "Present or past participle?", text: "Ask: does the subject do the action, or is it done to the subject? Does it → V-ing. Done to it, or a feeling → V3.", examples:["**Barking** loudly, the dog chased the boy. (The dog barked.)", "**Frightened** by the dog, the boy ran away. (The dog frightened him.)"] },
        { title: "Same subject, again", text: "The subject after the comma must be the one that was shocked, invited or built.", examples: ["**Bored** by the speech, **people** left early. (People were bored.)", "Not: Bored by the speech, the show ended early. (The show wasn't bored.)"] },
        { title: "Feelings: -ed for the person", text: "The person who has the feeling takes -ed. The thing that causes the feeling takes -ing.", examples: ["**Disappointed** with her result, Kitty asked to retake the test.", "The result was **disappointing**."] }
      ],
      compare: {
        title: "Watch the ending",
        text: "One letter changes who feels what.",
        rows: [
          ["Past participle (has the feeling)", "**Disappointed** with her result, Kitty decided to try again.", "Kitty felt disappointed."],
          ["Present participle (causes it)", "**Disappointing** her fans, the singer cancelled the concert.", "The singer made her fans feel disappointed."]
        ]
      },
      mistakes: [
        { wrong: "Exciting about the trip, the children couldn't sleep.", right: "Excited about the trip, the children couldn't sleep.", why: "The children felt excited. The person with the feeling takes -ed." },
        { wrong: "Written in a hurry, I made lots of mistakes in my essay.", right: "Written in a hurry, my essay was full of mistakes.", why: "The essay was written, not me. Put the thing the V3 describes after the comma." },
        { wrong: "Being encouraged by his coach, so Tom entered the race.", right: "Encouraged by his coach, Tom entered the race.", why: "Drop \"so\": the phrase already gives the reason. \"Being\" isn't needed either." }
      ],
      tip: "When a sentence starts with V-ing or V3, check the subject after the comma. Is it doing the action (V-ing) or receiving it (V3)? Is it the right subject at all?",
      practice: { id: "past-quiz", label: "Try the quiz" }
    },

    statements: {
      intro: "Reported speech tells someone what another person said, without their exact words. Move things one step back (the tense, the people, the place and the time), but only when they need to move.",
      form: [
        { label: "Present → past", formula: "am/is/are → was/were, like → liked", example: "‘I like K-pop,’ said Joy. → Joy said (that) she **liked** K-pop." },
        { label: "Past or present perfect → past perfect", formula: "did / have done → had done", example: "‘I've lost my key,’ said Ben. → Ben said he **had lost** his key." },
        { label: "Modals", formula: "will → would, can → could", example: "‘I'll call you,’ said Mum. → Mum said she **would** call me." },
        { label: "People", formula: "I → he/she, my → his/her", example: "‘My bag is heavy,’ said Ivy. → Ivy said **her** bag was heavy." },
        { label: "Place and time", formula: "here → there, today → that day, tomorrow → the next day, yesterday → the day before", example: "‘I'll see you here tomorrow.’ → He said he would see me **there the next day**." }
      ],
      visual: "backshift", visualTitle: "One step back",
      functions: [
        { title: "Still true? You can keep the tense", text: "If what was said is still true now, keeping the tense sounds natural. This is common with facts.", examples: ["‘The Earth goes round the Sun,’ said our teacher. → Our teacher said the Earth **goes** round the Sun.", "‘I live in Tai Po,’ said Ken (and he still does). → Ken said he **lives** (or **lived**) in Tai Po."] },
        { title: "Time words move only if the day has changed", text: "Reporting on the same day? \"Today\" stays \"today\". Reporting a week later? It becomes \"that day\".", examples: ["(This morning) ‘I'm free today,’ said Ann. → Ann said she was free **today**.", "(Last month) ‘I'm free today,’ said Ann. → Ann said she was free **that day**."] },
        { title: "Choose a precise reporting verb", text: "\"Said\" works, but other verbs show how something was said. Each has its own pattern.", examples: ["She **told me** (that) … (\"tell\" always needs a person)", "He **explained** / **complained** / **admitted** that …", "She **promised to** help. He **reminded me to** bring my card."] }
      ],
      compare: {
        title: "Say or tell?",
        text: "This is one of the most common reported-speech mistakes.",
        rows: [
          ["say", "She **said** (that) she was tired.", "No person after \"said\"."],
          ["say to", "She **said to me** that she was tired.", "Add \"to\" before the person."],
          ["tell", "She **told me** (that) she was tired.", "\"Tell\" always needs a person."]
        ]
      },
      mistakes: [
        { wrong: "He said me that he was busy.", right: "He told me that he was busy.", why: "\"Say\" can't take a person straight after it. Use \"told me\" or \"said to me\"." },
        { wrong: "Mia said that ‘I am hungry’.", right: "Mia said that she was hungry.", why: "No quotation marks in reported speech, and \"I\" becomes \"she\"." },
        { wrong: "(Last week) Leo said he will come tomorrow.", right: "Leo said he would come the next day.", why: "His \"tomorrow\" has passed, so move both the tense and the time word back." }
      ],
      tip: "After \"said\" or \"told\", check three things: the tense, the pronoun and the time word. One of them is usually the trap.",
      practice: { id: "statements-quiz", label: "Try the quiz" }
    },

    questions: {
      intro: "A reported question is not a question any more. It uses statement word order (subject before verb) and ends with a full stop.",
      form: [
        { label: "Yes/No question", formula: "asked (+ person) + if/whether + subject + verb", example: "‘Are you ready?’ → She asked **if I was** ready." },
        { label: "Wh- question", formula: "asked (+ person) + wh-word + subject + verb", example: "‘Where is the hall?’ → He asked **where the hall was**." },
        { label: "do/does/did questions", formula: "drop do/does/did, change the main verb", example: "‘Do you like sushi?’ → She asked **if I liked** sushi." },
        { label: "Who/what is the subject", formula: "keep the same order", example: "‘Who broke the window?’ → He asked **who had broken** the window." }
      ],
      visual: "question-order", visualTitle: "Watch the word order",
      functions: [
        { title: "Statement word order", text: "Put the subject before the verb, as in a normal sentence. This is the most common mistake.", examples: ["He asked where **the station was**. (not: where was the station)", "She asked what time **the film started**. (not: what time did the film start)"] },
        { title: "No \"that\", no question mark", text: "Report a question with if/whether or a wh-word. Never add \"that\", and end with a full stop.", examples: ["She asked **if** I was free. (not: asked that if)", "I wondered **whether** the shop was still open."] },
        { title: "Polite questions work the same way", text: "\"Could you tell me …?\" and \"Do you know …?\" sound more polite than direct questions. The part after the question word still uses statement order.", examples: ["Could you tell me **where the toilet is**?", "Do you know **what time the shop opens**?"] }
      ],
      compare: {
        title: "Direct, reported, polite",
        text: "One question, three ways.",
        rows: [
          ["Direct", "‘When **does** the bus **leave**?’", "Question order: does + subject + verb."],
          ["Reported", "He asked when **the bus left**.", "Statement order, full stop."],
          ["Polite", "Do you know when **the bus leaves**?", "Statement order inside, but the whole sentence is a question."]
        ]
      },
      mistakes: [
        { wrong: "She asked me where did I live.", right: "She asked me where I lived.", why: "Drop \"did\" and put the subject before the verb." },
        { wrong: "He asked that if I wanted a drink.", right: "He asked if I wanted a drink.", why: "No \"that\" before if or whether." },
        { wrong: "Do you know where is the post office?", right: "Do you know where the post office is?", why: "Inside a bigger question, use statement order: subject, then verb." }
      ],
      tip: "After \"asked\", \"wondered\" or \"Do you know\", read what follows. If the verb comes before the subject, swap them.",
      practice: { id: "questions-quiz", label: "Try the quiz" }
    },

    linking: {
      intro: "Linking words show how two ideas connect. First pick the job (add, contrast, cause, example, condition, purpose or conclude), then check the grammar that comes after the word.",
      form: [
        { label: "Add", formula: "moreover, furthermore, in addition, as well as", example: "The flat is small. **Moreover**, it's noisy." },
        { label: "Contrast", formula: "however, although, even though, yet, on the other hand", example: "**Although** it rained, we went hiking." },
        { label: "Cause and effect", formula: "because, since, due to, as a result, therefore", example: "The road was closed. **As a result**, we were late." },
        { label: "Example", formula: "for example, for instance, such as, including", example: "Some cities, **such as** Tokyo and Seoul, are very safe." },
        { label: "Condition", formula: "as long as, provided that, in case", example: "You can go out **as long as** you finish your homework." },
        { label: "Purpose", formula: "in order to, so as to, so that", example: "I left early **so that** I could get a seat." },
        { label: "Conclusion", formula: "all in all, overall, in conclusion, to sum up", example: "**All in all**, it was a great trip." }
      ],
      visual: "linking-chart", visualTitle: "What comes after it?",
      functions: [
        { title: "Joiners and sentence starters", text: "Some words join two clauses in one sentence (although, because, so that). Others start a new sentence and take a comma (However, Therefore, Moreover).", examples: ["**Although** the film was long, I enjoyed it.", "The film was long. **However,** I enjoyed it.", "Not: Although the film was long, but I enjoyed it. (Use one linker, not two.)"] },
        { title: "What comes next: a noun or a clause?", text: "\"Because of\", \"due to\", \"despite\", \"in addition to\" and \"such as\" take a noun or V-ing. \"Because\", \"although\" and \"so that\" take a clause (subject + verb).", examples: ["**Because of** the rain, the match was cancelled.", "**Because** it rained, the match was cancelled.", "**In addition to** winning the prize, she was interviewed on TV."] },
        { title: "As long as and in case", text: "\"As long as\" means \"only if\". \"In case\" means \"to be ready because something might happen\". Neither is followed by \"will\".", examples: ["You can stay **as long as** you are quiet. (= only if you are quiet)", "Take an umbrella **in case** it rains. (= because it might rain)"] },
      ],
      compare: {
        title: "Same idea, different grammar",
        text: "Three ways to show contrast. Look at what follows each one.",
        rows: [
          ["although + clause", "**Although** the tickets were expensive, we bought them.", "Subject + verb after it."],
          ["however + new sentence", "The tickets were expensive. **However,** we bought them.", "Full stop before, comma after."],
          ["despite + noun", "**Despite** the price, we bought the tickets.", "A noun or V-ing, never a clause."]
        ]
      },
      mistakes: [
        { wrong: "Although I was tired, but I finished my homework.", right: "Although I was tired, I finished my homework.", why: "Use one contrast word. \"Although\" already links the two parts." },
        { wrong: "Due to it was raining, the match was cancelled.", right: "Due to the rain, the match was cancelled.", why: "\"Due to\" needs a noun. With a clause, use \"because\"." },
        { wrong: "I'll bring a jacket in case it will be cold.", right: "I'll bring a jacket in case it is cold.", why: "No \"will\" after \"in case\", just like after \"if\"." }
      ],
      tip: "For every linking word, check two things: does its job match the ideas (add, contrast, cause …)? And does the right grammar follow it (a noun or a clause, a new sentence or the same one)?",
      practice: { id: "linking-quiz", label: "Try the quiz" }
    }
  },

  quizzes: {
    indefinite: { topic: "Indefinite pronouns", sets: [[
      { q: "Hurry up! ______ is waiting for you at the gate, and the coach leaves in two minutes.", options: ["Everyone", "Anyone", "No one", "None"], answer: 0, explanation: "Step 1. Spot the clue: \"Hurry up!\" and \"the coach leaves in two minutes\": the whole group is waiting.\nStep 2. Use the rule: all of them = every- (everyone, everybody, everything).\nStep 3. Check the answer: \"Everyone\" is waiting, so you must hurry. \"No one\" would mean you can relax.", hint: "Why must you hurry? How many people are waiting?" },
      { q: "I don't know ______ at my new school, so lunchtime is quite lonely.", options: ["anyone", "no one", "someone", "everyone"], answer: 0, explanation: "Step 1. Spot the clue: \"don't know\" is already negative.\nStep 2. Use the rule: negative verb + any- (anyone, anything). Never two negatives.\nStep 3. Check the answer: \"don't\" + \"anyone\" = one negative idea. \"No one\" would add a second negative.", hint: "\"Don't\" is already negative. Which word fits after a negative verb?" },
      { q: "‘You can ask anyone in my class for help.’ What does this mean?", options: ["Only one classmate can help you.", "It doesn't matter which classmate you ask.", "Nobody can help you.", "You must ask every classmate."], answer: 1, explanation: "Step 1. Spot the clue: \"anyone\" is in a positive sentence.\nStep 2. Use the rule: positive sentence + any- = it does not matter who or which.\nStep 3. Check the answer: So \"anyone in my class\" means it does not matter which classmate.", hint: "Does \"anyone\" point to one person, or to no person in particular?" },
      { q: "Which sentence is correct?", options: ["Everyone in my class have a smartphone.", "Everyone in my class has a smartphone.", "Everybody in my class are having a smartphone.", "Every one in my class have smartphones."], answer: 1, explanation: "Step 1. Spot the clue: the subject is \"Everyone\".\nStep 2. Use the rule: every- / some- / any- / no- + one / body / thing = singular verb (has, is).\nStep 3. Check the answer: Only \"Everyone in my class has\" uses a singular verb.", hint: "Is the verb after \"everyone\" singular or plural?" },
      { q: "There's ______ in my shoe. It really hurts!", options: ["anything", "something", "nothing", "none"], answer: 1, explanation: "Step 1. Spot the clue: something is in the shoe, but we do not know what.\nStep 2. Use the rule: one thing, not sure which = some- (someone, something).\nStep 3. Check the answer: \"Something\" is there. \"Nothing\" would not hurt.", hint: "Is there a thing in the shoe? Do you know what it is?" },
      { q: "‘What did you buy at the sale?’ ‘______. It was all too expensive.’", options: ["Nothing", "Anything", "None", "No one"], answer: 0, explanation: "Step 1. Spot the clue: \"What did you buy?\" asks about things, and it was all too expensive.\nStep 2. Use the rule: zero things = nothing; zero people = no one / nobody; zero out of a group = none.\nStep 3. Check the answer: She bought zero things, so \"Nothing\".", hint: "The question is about things, and the answer is zero." },
      { q: "______ of my friends has seen the film, so I went on my own.", options: ["None", "No one", "Nobody", "Nothing"], answer: 0, explanation: "Step 1. Spot the clue: \"of my friends\" is a group.\nStep 2. Use the rule: none of + a group = zero out of that group.\nStep 3. Check the answer: \"None of my friends\" = zero friends. \"No one\" cannot be followed by \"of\" + group.", hint: "Look at the word right after the blank. Which one goes with \"of\"?" },
      { q: "Which sentence is NOT correct?", options: ["I didn't see anybody at the bus stop.", "I saw nobody at the bus stop.", "There was nobody at the bus stop.", "I didn't see nobody at the bus stop."], answer: 3, explanation: "Step 1. Spot the clue: look for the sentence with two negatives.\nStep 2. Use the rule: one negative idea per clause: didn't + anybody, OR saw + nobody.\nStep 3. Check the answer: \"didn't see nobody\" has two negatives, so it is wrong.", hint: "Count the negative words in each sentence." },
      { q: "I feel that ______ is missing from this soup, but I can't say what.", options: ["anything", "something", "nothing", "everything"], answer: 1, explanation: "Step 1. Spot the clue: \"I can't say what\": one thing is missing, and I do not know which.\nStep 2. Use the rule: one thing, not sure which = something.\nStep 3. Check the answer: \"Something\" is missing. \"Nothing\" would mean the soup is complete.", hint: "\"I can't say what\" is the clue. Is it one unknown thing?" },
      { q: "My little brother will eat ______. Last week he even tried sea urchin.", options: ["something", "anything", "nothing", "none"], answer: 1, explanation: "Step 1. Spot the clue: \"even tried sea urchin\" shows it does not matter what.\nStep 2. Use the rule: positive sentence + anything = it does not matter what.\nStep 3. Check the answer: He will eat anything, even sea urchin.", hint: "\"Even\" sea urchin! Does it matter what the food is?" }
    ]] },

    noun: { topic: "Noun phrases", sets: [[
      { q: "Which sentence is punctuated correctly?", options: ["Sushi, a famous Japanese dish, is easy to find in Hong Kong.", "Sushi a famous Japanese dish is easy to find in Hong Kong.", "Sushi, a famous Japanese dish is easy to find in Hong Kong.", "Sushi a famous Japanese dish, is easy to find in Hong Kong."], answer: 0, explanation: "Step 1. Spot the clue: we already know what sushi is.\nStep 2. Use the rule: extra information goes between two commas: noun, extra phrase, rest of sentence.\nStep 3. Check the answer: \"Sushi, a famous Japanese dish, is easy to find\" has a comma on both sides of the extra phrase.", hint: "Is the phrase needed or extra? Do commas come alone or in pairs?" },
      { q: "‘Millions of people visit the Indian palace Taj Mahal every year.’ Why are there no commas?", options: ["Without the name, we wouldn't know which palace.", "\"Taj Mahal\" is extra information.", "Names never take commas.", "The sentence is too short for commas."], answer: 0, explanation: "Step 1. Spot the clue: \"the Indian palace\" tells us which palace (India has many).\nStep 2. Use the rule: needed information has no commas.\nStep 3. Check the answer: Without \"Taj Mahal\", we would not know which palace.", hint: "Take the name out. Do you still know which palace?" },
      { q: "‘Victoria Harbour, Hong Kong's best-known sight, lies between Kowloon and Hong Kong Island.’ Which part can you remove?", options: ["Victoria Harbour", ", Hong Kong's best-known sight,", "lies between", "Kowloon and Hong Kong Island"], answer: 1, explanation: "Step 1. Spot the clue: the part inside two commas is extra.\nStep 2. Use the rule: you can remove the extra part and the sentence still works.\nStep 3. Check the answer: the extra part is \", Hong Kong's best-known sight,\". Without it, \"Victoria Harbour lies between Kowloon and Hong Kong Island\" is still a full sentence.", hint: "Commas often mark what can come out." },
      { q: "‘My cousin, Ann, lives in Canada.’ What do the commas tell us?", options: ["I have many cousins.", "I have only one cousin.", "Ann is not my cousin.", "Ann has many cousins."], answer: 1, explanation: "Step 1. Spot the clue: \"My cousin, Ann,\" has commas around the name.\nStep 2. Use the rule: commas = extra information; if \"my cousin\" is already clear, I must have only one.\nStep 3. Check the answer: So I have only one cousin.", hint: "With commas, the name is extra. Then how many cousins must I have?" },
      { q: "Combine: ‘Cheung Chau is an island south-west of Hong Kong Island. It is famous for its bun festival.’", options: ["Cheung Chau, an island south-west of Hong Kong Island, is famous for its bun festival.", "Cheung Chau an island south-west of Hong Kong Island, is famous for its bun festival.", "Cheung Chau, is an island south-west of Hong Kong Island, is famous for its bun festival.", "Cheung Chau, it is an island south-west of Hong Kong Island, is famous for its bun festival."], answer: 0, explanation: "Step 1. Spot the clue: \"It is\" and \"is\" cannot be repeated in a noun phrase.\nStep 2. Use the rule: drop is / it, then put the phrase between two commas.\nStep 3. Check the answer: \"Cheung Chau, an island south-west of Hong Kong Island, is famous for its bun festival\" drops \"is\" and \"it\" and has two commas.", hint: "A noun phrase has no verb of its own. Which option has no extra \"is\" or \"it\"?" },
      { q: "There are many film directors in Hong Kong. Which sentence is correct?", options: ["The film director June Ma will visit our school.", "The film director, June Ma, will visit our school.", "The film director, June Ma will visit our school.", "The film director June Ma, will visit our school."], answer: 0, explanation: "Step 1. Spot the clue: \"There are many film directors\": we need to know which one.\nStep 2. Use the rule: the name tells us which one = needed = no commas.\nStep 3. Check the answer: \"The film director June Ma will visit our school\" has no commas, because the name tells us which director.", hint: "If there are many directors, is her name needed or extra?" },
      { q: "Which sentence is NOT correct?", options: ["The film Coco won many awards.", "Former US President won many people's hearts.", "Tom yam, a spicy Thai soup, is a must-try.", "The Japanese city Kyoto is famous for its temples."], answer: 1, explanation: "Step 1. Spot the clue: look for the missing name.\nStep 2. Use the rule: \"the + job + name\" needs the name to tell us which person.\nStep 3. Check the answer: \"Former US President\" does not tell us which president.", hint: "Which sentence leaves you asking \"Which one?\"" },
      { q: "Which sentence needs commas around the noun phrase?", options: ["The song Let It Go was a huge hit.", "Mount Fuji Japan's highest mountain attracts many climbers.", "The painter Picasso was born in Spain.", "The Japanese city Kyoto has many temples."], answer: 1, explanation: "Step 1. Spot the clue: look for something that is extra, not needed.\nStep 2. Use the rule: there is only one Mount Fuji, so \"Japan's highest mountain\" is extra and needs commas.\nStep 3. Check the answer: The other sentences use names that tell us which song, painter or city.", hint: "In which sentence do you already know exactly what is meant before the phrase?" },
      { q: "‘We had lunch in Sai Kung, a popular seafood destination.’ Why is there only one comma?", options: ["The writer forgot the other one.", "The full stop takes the place of the second comma.", "Place names take one comma.", "The phrase is defining."], answer: 1, explanation: "Step 1. Spot the clue: the extra phrase ends the sentence.\nStep 2. Use the rule: extra phrase + full stop: the full stop closes it, so you need only one comma.\nStep 3. Check the answer: \"We had lunch in Sai Kung, a popular seafood destination\" has one comma, because the full stop closes the phrase.", hint: "Where would the second comma go? What is already there?" },
      { q: "You are writing to a penfriend who has never heard of Tai O. Which sentence is best?", options: ["Last weekend I went to Tai O, a fishing village on Lantau Island.", "Last weekend I went to Tai O a fishing village on Lantau Island.", "Last weekend I went to Tai O, it is a fishing village on Lantau Island.", "Last weekend I went to the fishing village, on Lantau Island Tai O."], answer: 0, explanation: "Step 1. Spot the clue: a penfriend does not know Tai O.\nStep 2. Use the rule: name + comma + extra explanation (no \"it is\").\nStep 3. Check the answer: \"Tai O, a fishing village on Lantau Island.\".", hint: "Find the one with a comma and no second verb." }
    ]] },

    bare: { topic: "Bare infinitives", sets: [[
      { q: "Mum made me ______ my room before I could go out.", options: ["tidy", "to tidy", "tidying", "tidied"], answer: 0, explanation: "Step 1. Spot the clue: \"Mum made me ___\".\nStep 2. Use the rule: make + someone + V1 (no \"to\").\nStep 3. Check the answer: \"tidy\" stays V1 even in the past.", hint: "What follows \"make + someone\"? Does the past tense change it?" },
      { q: "It's nearly midnight. We'd better ______ now, or we'll miss the last bus.", options: ["leave", "to leave", "leaving", "left"], answer: 0, explanation: "Step 1. Spot the clue: \"We'd better ___\".\nStep 2. Use the rule: had better + V1 (\"we'd\" = we had).\nStep 3. Check the answer: \"leave\" is V1.", hint: "\"Had better\" looks past, but which form follows it?" },
      { q: "I'd rather ______ at home than ______ out in this typhoon.", options: ["stay / go", "to stay / to go", "staying / going", "stay / to go"], answer: 0, explanation: "Step 1. Spot the clue: \"I'd rather ___ than ___\".\nStep 2. Use the rule: would rather + V1 + than + V1.\nStep 3. Check the answer: Both verbs are V1, with no \"to\": stay / go.", hint: "Do both verbs need the same form?" },
      { q: "‘I saw the boy cross the road.’ What does this tell us?", options: ["I saw the whole action, from start to finish.", "I saw only part of the action.", "He is going to cross later.", "He did not reach the other side."], answer: 0, explanation: "Step 1. Spot the clue: \"I saw the boy cross\" uses V1 after \"saw the boy\".\nStep 2. Use the rule: see + someone + V1 = I saw the whole action. See + someone + V-ing = I saw part of it.\nStep 3. Check the answer: So I saw him cross from start to finish.", hint: "V1 after \"saw\": a complete action, or one still going on?" },
      { q: "Which sentence is NOT correct?", options: ["She helped me carry the boxes.", "She helped me to carry the boxes.", "She made me carry the boxes.", "She let me to carry the boxes."], answer: 3, explanation: "Step 1. Spot the clue: look for \"let me to\".\nStep 2. Use the rule: let + someone + V1 (never \"to\"); help + someone + V1 / to + V1.\nStep 3. Check the answer: \"let me to carry\" is wrong. \"help me to carry\" is fine.", hint: "Only \"help\" can go both ways." },
      { q: "Fill both blanks: ‘You needn't ______ early.’ / ‘You don't need ______ early.’", options: ["come / to come", "to come / come", "come / come", "to come / to come"], answer: 0, explanation: "Step 1. Spot the clue: \"needn't\" and \"don't need\".\nStep 2. Use the rule: needn't + V1 (like a modal); don't need + to + V1 (a normal verb).\nStep 3. Check the answer: needn't come / don't need to come.", hint: "Which one works like a modal verb?" },
      { q: "She ______ tell her mum about the broken vase.", options: ["dare not", "dare not to", "dares not to", "not dare"], answer: 0, explanation: "Step 1. Spot the clue: \"dare not\" is a modal-like phrase.\nStep 2. Use the rule: dare not + V1.\nStep 3. Check the answer: \"dare not tell\" has no \"to\".", hint: "\"Dare not\" works like \"need not\". Does it take \"to\"?" },
      { q: "My parents won't let me ______ out late, and they make me ______ home by ten.", options: ["go / be", "to go / to be", "going / being", "go / to be"], answer: 0, explanation: "Step 1. Spot the clue: \"let me ___\" and \"make me ___\".\nStep 2. Use the rule: let + someone + V1; make + someone + V1.\nStep 3. Check the answer: go / be: both are V1, with no \"to\".", hint: "\"Let\" and \"make\" follow the same pattern." },
      { q: "The teacher had us ______ our essays again because of the many mistakes.", options: ["rewrite", "to rewrite", "rewriting", "rewrote"], answer: 0, explanation: "Step 1. Spot the clue: \"The teacher had us ___\".\nStep 2. Use the rule: have + someone + V1 = get someone to do something.\nStep 3. Check the answer: \"rewrite\" is V1.", hint: "\"Have\" here works like \"make\". Which form follows?" },
      { q: "Which sentence is correct?", options: ["Everyone must hands in the form by Friday.", "Everyone must hand in the form by Friday.", "Everyone must to hand in the form by Friday.", "Everyone must handed in the form by Friday."], answer: 1, explanation: "Step 1. Spot the clue: \"must\" is a modal.\nStep 2. Use the rule: must + V1 (no -s, no \"to\", no -ed).\nStep 3. Check the answer: \"Everyone must hand in the form\": \"hand\" is V1.", hint: "\"Everyone\" is singular, but what does \"must\" do to the next verb?" }
    ]] },

    so: { topic: "So, so that, so as to", sets: [[
      { q: "It was raining heavily, ______ the match was cancelled.", options: ["so", "so that", "so as to", "so as"], answer: 0, explanation: "Step 1. Spot the clue: the rain caused the cancellation.\nStep 2. Use the rule: so + a result.\nStep 3. Check the answer: \"so the match was cancelled\" = result.", hint: "Did the rain aim to cancel the match, or was that just the result?" },
      { q: "I set three alarms ______ I wouldn't oversleep.", options: ["so", "so that", "so as to", "so as not to"], answer: 1, explanation: "Step 1. Spot the clue: \"I wouldn't oversleep\" has a subject (I) after the gap.\nStep 2. Use the rule: so that + subject + verb = purpose.\nStep 3. Check the answer: \"so that I wouldn't oversleep\" is a purpose with a subject.", hint: "Is it a result or a plan? What comes right after the blank?" },
      { q: "I set three alarms ______ oversleep.", options: ["so as not to", "so that not", "so not to", "so as not"], answer: 0, explanation: "Step 1. Spot the clue: only a verb (oversleep) follows the gap, and the purpose is negative.\nStep 2. Use the rule: so as not to + V1.\nStep 3. Check the answer: \"so as not to oversleep\".", hint: "Only a verb follows the blank. Where does \"not\" go?" },
      { q: "‘He studied hard, so he passed.’ / ‘He studied hard so that he could pass.’ What is the difference?", options: ["The first says he passed. The second only tells us his aim.", "The first shows his aim. The second says he passed.", "They mean exactly the same.", "Both say he failed."], answer: 0, explanation: "Step 1. Spot the clue: \"so he passed\" really happened; \"so that he could pass\" is only his aim.\nStep 2. Use the rule: so = result; so that = aim.\nStep 3. Check the answer: The first says he passed. The second only gives his aim.", hint: "Which one tells you what really happened?" },
      { q: "Which sentence is NOT correct?", options: ["He studies recipes every day so as to improve his cooking.", "I broke my leg, so I can't join the marathon.", "It is going to rain so that I bring an umbrella.", "I got up early so that I could go jogging."], answer: 2, explanation: "Step 1. Spot the clue: look for a sentence where the second part is not an aim.\nStep 2. Use the rule: so that = aim; rain has no aim.\nStep 3. Check the answer: \"It is going to rain so that I bring an umbrella\" is wrong, because rain has no aim. Say: \"It is going to rain, so I'm bringing an umbrella\".", hint: "In which sentence does the second part not make sense as an aim?" },
      { q: "Tom bought his ticket early so that he ______ get a good seat.", options: ["could", "can", "will", "must"], answer: 0, explanation: "Step 1. Spot the clue: \"bought\" is in the past.\nStep 2. Use the rule: so that + subject + could / would (past).\nStep 3. Check the answer: \"could\" matches the past.", hint: "\"Bought\" is past. Which modal matches it?" },
      { q: "We're taking a taxi so that we ______ arrive on time.", options: ["can", "could", "had", "were"], answer: 0, explanation: "Step 1. Spot the clue: \"We're taking\" is about now.\nStep 2. Use the rule: so that + subject + can / will (present).\nStep 3. Check the answer: \"can\" matches the present.", hint: "\"We're taking\" is about now. Which modal matches?" },
      { q: "Rewrite: ‘I turned the music down because I didn't want to disturb the neighbours.’", options: ["I turned the music down so as not to disturb the neighbours.", "I turned the music down so that not disturb the neighbours.", "I turned the music down so not to disturb the neighbours.", "I turned the music down so as not disturb the neighbours."], answer: 0, explanation: "Step 1. Spot the clue: \"because I didn't want to disturb\" = a negative purpose.\nStep 2. Use the rule: so as not to + V1 (all four words).\nStep 3. Check the answer: \"so as not to disturb\".", hint: "The full pattern has four words before the verb." },
      { q: "Which sentence shows a result?", options: ["Kate was the most qualified applicant, so she got the job.", "Kate practised so that she could get the job.", "Kate applied early so as to get the job.", "Kate wrote a long letter so as not to lose the job."], answer: 0, explanation: "Step 1. Spot the clue: look for what really happened.\nStep 2. Use the rule: so + result = it really happened; the others show an aim.\nStep 3. Check the answer: \"she got the job\" is a fact.", hint: "Which one tells you what actually happened?" },
      { q: "Mia wears bright clothes when she cycles ______ be seen by drivers.", options: ["so as to", "so that", "so", "such as"], answer: 0, explanation: "Step 1. Spot the clue: only the verb \"be\" follows the gap.\nStep 2. Use the rule: so as to + V1.\nStep 3. Check the answer: \"so as to be seen\".", hint: "Is there a subject after the blank, or only a verb?" }
    ]] },

    must: { topic: "Must, have to, need to", sets: [[
      { q: "You ______ touch the paintings. The guard will stop you.", options: ["must not", "don't have to", "don't need to", "needn't"], answer: 0, explanation: "Step 1. Spot the clue: \"The guard will stop you\" = it is forbidden.\nStep 2. Use the rule: must not = it is forbidden.\nStep 3. Check the answer: \"must not\" touch.", hint: "The guard will stop you. Is it a choice, or not allowed?" },
      { q: "You ______ bring lunch on Friday. The school is giving everyone a free lunchbox.", options: ["don't have to", "must not", "had to", "must"], answer: 0, explanation: "Step 1. Spot the clue: \"free lunchbox\" means it is not necessary, but you may if you want.\nStep 2. Use the rule: don't have to = not necessary; must not = forbidden.\nStep 3. Check the answer: \"don't have to\" bring lunch.", hint: "Would you be in trouble if you brought your own lunch?" },
      { q: "‘You don't have to wear a jacket.’ What does this mean?", options: ["You can wear one if you want.", "You are not allowed to wear one.", "You must wear one.", "You wore one yesterday."], answer: 0, explanation: "Step 1. Spot the clue: \"don't have to\".\nStep 2. Use the rule: don't have to = it is your choice (not necessary).\nStep 3. Check the answer: You can wear a jacket if you want.", hint: "Does \"don't have to\" forbid something, or leave it up to you?" },
      { q: "Yesterday I ______ stay at school until six for choir practice.", options: ["had to", "must", "have to", "musted"], answer: 0, explanation: "Step 1. Spot the clue: \"Yesterday\" is the past.\nStep 2. Use the rule: must has no past form: use had to.\nStep 3. Check the answer: \"had to stay\".", hint: "\"Yesterday\" is past. Does \"must\" have a past form?" },
      { q: "Coach's rule: everyone on the team ______ wear the same shirt.", options: ["has to", "have to", "must to", "musts"], answer: 0, explanation: "Step 1. Spot the clue: \"Coach's rule\" comes from someone else, and \"everyone\" is singular.\nStep 2. Use the rule: have to for rules from others; he / she / it / everyone + has to.\nStep 3. Check the answer: \"has to\".", hint: "\"Everyone\" is singular, and \"must\" never takes \"to\" or -s." },
      { q: "______ present our student ID at the charity sale?", options: ["Do we have to", "Have we to", "Must we to", "Do we must"], answer: 0, explanation: "Step 1. Spot the clue: a question with \"have to\".\nStep 2. Use the rule: Do / Does + subject + have to + V1?.\nStep 3. Check the answer: \"Do we have to ...?\".", hint: "\"Have to\" makes questions with which helping verb?" },
      { q: "He must ______ the form today.", options: ["hand in", "to hand in", "hands in", "handing in"], answer: 0, explanation: "Step 1. Spot the clue: \"must\" is a modal.\nStep 2. Use the rule: must + V1.\nStep 3. Check the answer: \"must hand in\".", hint: "What form always follows \"must\"?" },
      { q: "Which sentence is NOT correct?", options: ["She doesn't need to come.", "She needn't come.", "She needs come.", "She needs to come."], answer: 2, explanation: "Step 1. Spot the clue: look for the positive sentence with \"needs\".\nStep 2. Use the rule: need (positive, normal verb) + to + V1; needn't + V1; doesn't need to + V1.\nStep 3. Check the answer: \"She needs come\" is wrong. It should be \"She needs to come\".", hint: "Only the \"needn't\" form drops \"to\"." },
      { q: "‘We didn't need to queue, because Dad had already bought the tickets.’ What does this mean?", options: ["Queuing wasn't necessary.", "Queuing wasn't allowed.", "We had to queue.", "We wanted to queue."], answer: 0, explanation: "Step 1. Spot the clue: \"didn't need to queue, because Dad had already bought the tickets\".\nStep 2. Use the rule: didn't need to = it was not necessary.\nStep 3. Check the answer: Queuing was not necessary.", hint: "Dad had the tickets. Was queuing banned, or just not necessary?" },
      { q: "In the exam, you ______ use a dictionary, but you ______ answer Question 5, because it is optional.", options: ["must not / don't have to", "don't have to / must not", "must / have to", "have to / must"], answer: 0, explanation: "Step 1. Spot the clue: a dictionary is not allowed; Question 5 is optional.\nStep 2. Use the rule: must not = forbidden; don't have to = not necessary.\nStep 3. Check the answer: dictionary: must not; Question 5: don't have to.", hint: "Which part is forbidden, and which part is your choice?" }
    ]] },

    pastPerfect: { topic: "Past perfect", sets: [[
      { q: "By the time the ambulance arrived, a passer-by ______ the injured cyclist first aid, which probably saved his life.", options: ["gave", "had given", "has given", "gives"], answer: 1, explanation: "Step 1. Spot the clue: \"by the time the ambulance arrived\".\nStep 2. Use the rule: by the time + past simple = a past point; before it, use had + V3.\nStep 3. Check the answer: the first aid was finished first: \"had given\".", hint: "Which happened first: the first aid or the ambulance arriving? \"By the time\" is a big clue." },
      { q: "‘When Mia walked into the hall, the speech had finished.’ What does this tell us?", options: ["Mia heard the whole speech.", "Mia heard the end of the speech.", "Mia missed the speech.", "The speech started when Mia walked in."], answer: 2, explanation: "Step 1. Spot the clue: \"had finished\" came before \"walked in\".\nStep 2. Use the rule: had + V3 = happened earlier.\nStep 3. Check the answer: the speech ended before Mia walked in, so she missed it.", hint: "Did the speech end before or after Mia walked in?" },
      { q: "Which sentence sounds the most natural?", options: ["I had woken up at seven, had had breakfast and had left for school.", "I woke up at seven, had breakfast and left for school.", "I woke up at seven, had had breakfast and had left for school.", "I had woken up at seven, had breakfast and left for school."], answer: 1, explanation: "Step 1. Spot the clue: the events happen in order.\nStep 2. Use the rule: events in the order they happened = past simple is enough.\nStep 3. Check the answer: \"woke up, had breakfast and left\".", hint: "Are the events told in order? If so, does anything need to step back further into the past?" },
      { q: "Jason was furious with himself. He ______ his phone on the MTR, and all his revision notes were on it.", options: ["left", "had left", "has left", "was leaving"], answer: 1, explanation: "Step 1. Spot the clue: \"furious\" is a past feeling; leaving the phone came earlier.\nStep 2. Use the rule: had + V3 explains the reason for a past situation.\nStep 3. Check the answer: \"had left\" explains why he was furious.", hint: "He felt furious in the past. Did the leaving happen before that feeling?" },
      { q: "Tim's mum bought him a new laptop, but only after his old one broke. Which sentence says the same thing?", options: ["Tim's old laptop had broken before his mum bought him a new one.", "Tim's mum had bought him a new laptop before his old one broke.", "Tim's old laptop broke after his mum had bought him a new one.", "When Tim's mum bought him a new laptop, his old one was breaking."], answer: 0, explanation: "Step 1. Spot the clue: the breaking came first, then the buying.\nStep 2. Use the rule: the earlier event gets had + V3.\nStep 3. Check the answer: \"Tim's old laptop had broken before his mum bought him a new one\" puts \"had\" on the event that came first.", hint: "Which came first: the breaking or the buying? \"Had\" goes on the first one." },
      { q: "I ______ such a beautiful sunset until I went on that trip to Lamma Island.", options: ["never see", "had never seen", "have never seen", "was never seeing"], answer: 1, explanation: "Step 1. Spot the clue: \"until I went\" is a past point; \"never\" counts up to it.\nStep 2. Use the rule: had never + V3 = never before that past point.\nStep 3. Check the answer: \"had never seen\".", hint: "This is your experience up to a moment in the past. Which tense counts up to a past moment?" },
      { q: "Which question is correct?", options: ["Where you had hidden the present?", "Where had you hid the present?", "Where had you hidden the present?", "Where did you had hidden the present?"], answer: 2, explanation: "Step 1. Spot the clue: a Wh- question in the past perfect.\nStep 2. Use the rule: Wh- + had + subject + V3?.\nStep 3. Check the answer: \"Where had you hidden\" (hide – hid – hidden).", hint: "Check the word order after \"Where\", then check the V3 of \"hide\"." },
      { q: "‘After the guests left, we tidied the flat.’ Must you change \"left\" to \"had left\"?", options: ["Yes, because the guests left first.", "No. \"After\" already shows the order, so both are correct.", "Yes, because both events are in the past.", "No, because \"had left\" can never follow \"after\"."], answer: 1, explanation: "Step 1. Spot the clue: \"After\" already shows the order.\nStep 2. Use the rule: after / before / when already show the order, so past perfect is optional.\nStep 3. Check the answer: both versions are correct.", hint: "Is there a word in the sentence that already shows which event came first?" },
      { q: "The concert ______ when we got there, so we only heard the last two songs.", options: ["had already finished", "already starts", "had already started", "has already started"], answer: 2, explanation: "Step 1. Spot the clue: \"we only heard the last two songs\".\nStep 2. Use the rule: had + V3: the concert started before we arrived.\nStep 3. Check the answer: \"had already started\".", hint: "They heard two songs. Was the concert over, or still on?" },
      { q: "Which sentence is NOT natural?", options: ["I had just sat down when the phone rang.", "She had only met him once, so she didn't recognise him.", "We had lived in Sha Tin for ten years before we moved to Tai Po.", "I had bought new trainers yesterday, and I love them."], answer: 3, explanation: "Step 1. Spot the clue: look for a single past event.\nStep 2. Use the rule: if there is only one past event, use past simple.\nStep 3. Check the answer: \"I bought new trainers yesterday\" needs only the past simple.", hint: "Which sentence has only one past event?" }
    ]] },

    present: { topic: "Present participle phrases", sets: [[
      { q: "Which sentence is correct?", options: ["Running for the bus, my bag fell open.", "Running for the bus, I dropped my bag.", "Running for the bus, my phone was dropped.", "Running for the bus, it started to rain."], answer: 1, explanation: "Step 1. Spot the clue: who is \"running for the bus\"?.\nStep 2. Use the rule: -ing phrase + comma + the person who does it.\nStep 3. Check the answer: \"I\" ran, so \"I\" follows the comma.", hint: "Who was running? Find the sentence where that person comes straight after the comma." },
      { q: "Rewrite: ‘Because she didn't want to be late, Amy took a taxi.’", options: ["Not wanting to be late, Amy took a taxi.", "Don't wanting to be late, Amy took a taxi.", "Wanting not late, Amy took a taxi.", "Not wanted to be late, Amy took a taxi."], answer: 0, explanation: "Step 1. Spot the clue: \"because she didn't want\".\nStep 2. Use the rule: negative: Not + V-ing.\nStep 3. Check the answer: \"Not wanting to be late\".", hint: "How do you make a present participle phrase negative? Not \"don't\"." },
      { q: "‘Hearing a strange noise downstairs, ______.’ Which ending fits?", options: ["the lights were switched on", "a burglar was found by my dad", "my dad went to check", "it woke the whole family"], answer: 2, explanation: "Step 1. Spot the clue: who \"hears a strange noise\"?.\nStep 2. Use the rule: -ing phrase + comma + the person who does it.\nStep 3. Check the answer: \"my dad\" heard it, so he follows the comma.", hint: "Who or what can hear a noise? It must be the subject after the comma." },
      { q: "‘Opening the fridge, Ken found that someone had eaten his cake.’ What does the present participle phrase show?", options: ["the reason Ken found out", "Ken opened the fridge and then found out", "a condition", "Ken found out before he opened the fridge"], answer: 1, explanation: "Step 1. Spot the clue: \"Opening the fridge, Ken found ...\".\nStep 2. Use the rule: -ing phrase = two actions, one right after the other.\nStep 3. Check the answer: he opened the fridge, then found the cake was gone.", hint: "Think about the order. Did opening the fridge cause the discovery, or just come right before it?" },
      { q: "Which present participle phrase shows a reason?", options: ["Walking along the beach, we collected shells.", "Knowing that the shop closed at nine, we hurried.", "Turning the corner, she saw the school.", "Sitting on the bench, he read a book."], answer: 1, explanation: "Step 1. Spot the clue: look for \"because\".\nStep 2. Use the rule: -ing phrase can mean \"because\".\nStep 3. Check the answer: \"Knowing that the shop closed at nine\" = because we knew.", hint: "Which phrase can you replace with \"Because we …\"?" },
      { q: "‘Lily was tired after the long hike. She went straight to bed.’ Which version is best for a story?", options: ["Being tired after the long hike, so Lily went straight to bed.", "Tired after the long hike, Lily went straight to bed.", "Lily, she was tired after the long hike, went straight to bed.", "Tiring after the long hike, Lily went straight to bed."], answer: 1, explanation: "Step 1. Spot the clue: Lily felt tired.\nStep 2. Use the rule: -ed adjective for feelings: tired (not tiring).\nStep 3. Check the answer: \"Tired after the long hike, Lily went straight to bed\" is correct (\"Tiring\" would mean she makes other people tired, and \"so\" cannot follow the phrase).", hint: "Did Lily feel tired, or did she make others tired? And does the phrase need \"so\"?" },
      { q: "Choose the correct sentence.", options: ["Having no umbrella, the rain soaked me.", "Having no umbrella, I got soaked.", "Having no umbrella, my clothes got soaked.", "Had no umbrella, I got soaked."], answer: 1, explanation: "Step 1. Spot the clue: who \"has no umbrella\"?.\nStep 2. Use the rule: -ing phrase + comma + the person who does it.\nStep 3. Check the answer: \"I\" had no umbrella.", hint: "Who had no umbrella?" },
      { q: "Which version of ‘While I was waiting for the lift, I checked my messages’ is NOT correct?", options: ["Waiting for the lift, I checked my messages.", "While waiting for the lift, I checked my messages.", "I checked my messages while waiting for the lift.", "Waited for the lift, I checked my messages."], answer: 3, explanation: "Step 1. Spot the clue: \"I was waiting\" can become \"Waiting\".\nStep 2. Use the rule: the -ing phrase must be V-ing, not a past form.\nStep 3. Check the answer: \"Waited for the lift\" is wrong.", hint: "Which one starts with the wrong form of the verb?" },
      { q: "‘______ the instructions carefully, you will avoid silly mistakes in the exam.’", options: ["Read", "Reading", "Being read", "To reading"], answer: 1, explanation: "Step 1. Spot the clue: \"you will avoid\" depends on a condition.\nStep 2. Use the rule: -ing phrase = if (a condition); the doer is active.\nStep 3. Check the answer: \"Reading the instructions carefully\" = If you read them carefully.", hint: "You are the one reading. Which form shows an active action at the start of a sentence?" },
      { q: "Which is the most natural message to send a friend on WhatsApp?", options: ["Having finished my homework, I shall now proceed to the cinema.", "Finished my homework! Heading to the cinema now.", "Finishing my homework, the cinema is where I'm going.", "My homework having been finished, I go to the cinema."], answer: 1, explanation: "Step 1. Spot the clue: WhatsApp is casual.\nStep 2. Use the rule: -ing phrases sound formal; casual chat uses short sentences.\nStep 3. Check the answer: \"Finished my homework! Heading to the cinema now.\".", hint: "Who are you talking to? Would a teenager really write like a formal report?" }
    ]] },

    past: { topic: "Past participle phrases", sets: [[
      { q: "‘______ by the loud music next door, Grandpa couldn't fall asleep.’", options: ["Annoying", "Annoyed", "Annoy", "Having annoyed"], answer: 1, explanation: "Step 1. Spot the clue: the loud music annoyed Grandpa.\nStep 2. Use the rule: -ed phrase = something done to the person, or how they feel.\nStep 3. Check the answer: \"Annoyed by the loud music\".", hint: "Did Grandpa annoy someone, or did the music annoy him?" },
      { q: "Which sentence is correct?", options: ["Bitten by a mosquito, the itch kept me awake.", "Bitten by a mosquito, I scratched my arm all night.", "Biting by a mosquito, I scratched my arm.", "Bitten by a mosquito, it was very itchy."], answer: 1, explanation: "Step 1. Spot the clue: who \"was bitten\"?.\nStep 2. Use the rule: V3 phrase + comma + the person it happened to.\nStep 3. Check the answer: \"I\" was bitten, so \"I\" follows the comma.", hint: "Who was bitten? Check the subject after the comma and the form of \"bite\"." },
      { q: "Combine: ‘The bridge was designed by a team of students. It can hold 20 kg.’", options: ["Designed by a team of students, the bridge can hold 20 kg.", "Designing by a team of students, the bridge can hold 20 kg.", "Designed by a team of students, they built a bridge that can hold 20 kg.", "The bridge designed by a team of students, it can hold 20 kg."], answer: 0, explanation: "Step 1. Spot the clue: the bridge \"was designed\".\nStep 2. Use the rule: V3 phrase + comma + the thing it happened to.\nStep 3. Check the answer: \"Designed by a team of students, the bridge can hold 20 kg\" puts the bridge right after the comma.", hint: "What was designed: the bridge or the students?" },
      { q: "‘______ in the sun for too long, the chocolate melted.’", options: ["Leaving", "Left", "Leave", "Being leaving"], answer: 1, explanation: "Step 1. Spot the clue: someone left the chocolate in the sun.\nStep 2. Use the rule: V3 phrase = something done to the thing after the comma.\nStep 3. Check the answer: \"Left in the sun for too long, the chocolate melted.\".", hint: "Did the chocolate leave something, or was it left somewhere?" },
      { q: "Which sentence means ‘If you are given enough time, you can finish the project’?", options: ["Giving enough time, you can finish the project.", "Given enough time, you can finish the project.", "Gave enough time, you can finish the project.", "Being give enough time, you can finish the project."], answer: 1, explanation: "Step 1. Spot the clue: \"If you are given ...\".\nStep 2. Use the rule: V3 phrase can mean \"if (it is done)\".\nStep 3. Check the answer: \"Given enough time\".", hint: "You receive the time. Which form shows that?" },
      { q: "Fill both blanks: ‘(a) ___ by the result, the team cheered. (b) ___ the crowd, the team scored again.’", options: ["Thrilled / Thrilling", "Thrilling / Thrilled", "Thrilled / Thrilled", "Thrilling / Thrilling"], answer: 0, explanation: "Step 1. Spot the clue: (a) the team felt thrilled; (b) the team thrilled the crowd.\nStep 2. Use the rule: -ed = how someone feels; -ing = what causes the feeling.\nStep 3. Check the answer: (a) Thrilled; (b) Thrilling.", hint: "In (a), who has the feeling? In (b), who causes it?" },
      { q: "Which sentence is NOT correct?", options: ["Not invited to the meeting, Sue felt left out.", "Not supported by his parents, Tim turned down the offer.", "Not convinced by her excuse, an investigation was started.", "Not told about the change, we went to the wrong room."], answer: 2, explanation: "Step 1. Spot the clue: look for a thing that cannot be \"convinced\".\nStep 2. Use the rule: the phrase and the doer after the comma must match.\nStep 3. Check the answer: \"an investigation\" cannot be convinced.", hint: "In each one, could the subject after the comma really have that feeling?" },
      { q: "Which sounds the most natural in a news report?", options: ["Founded in 1911, the University of Hong Kong is the city's oldest university.", "The University of Hong Kong, it was founded in 1911, is the city's oldest university.", "Founding in 1911, the University of Hong Kong is the city's oldest university.", "Being founded in 1911, so the University of Hong Kong is the city's oldest university."], answer: 0, explanation: "Step 1. Spot the clue: \"The university was founded\".\nStep 2. Use the rule: V3 phrase + comma; no extra \"it\", no \"so\".\nStep 3. Check the answer: \"Founded in 1911, the University of Hong Kong is the city's oldest university\" uses V3, with no extra \"it\" and no \"so\".", hint: "Did the university found something, or was it founded?" },
      { q: "‘Shocked to see the dog lying on the floor, ______.’", options: ["the vet was called at once", "Anna rushed it to the vet", "the floor was covered in treat boxes", "it was taken to the vet"], answer: 1, explanation: "Step 1. Spot the clue: who \"was shocked\"?.\nStep 2. Use the rule: V3 phrase + comma + the person who felt it.\nStep 3. Check the answer: Anna was shocked, so she follows the comma.", hint: "Who was shocked? It must be the subject after the comma." },
      { q: "Which past participle phrase shows a condition (if …)?", options: ["Tired from work, Mum went to bed early.", "Kept in a cool place, these biscuits will stay fresh for weeks.", "Surprised by the question, Ben laughed.", "Encouraged by her friends, she joined the choir."], answer: 1, explanation: "Step 1. Spot the clue: look for \"if\".\nStep 2. Use the rule: V3 phrase can mean \"if\".\nStep 3. Check the answer: \"Kept in a cool place\" = If they are kept in a cool place.", hint: "Which one can you replace with \"If they are …\"? Look for \"will\" in the main clause." }
    ]] },

    statements: { topic: "Reported statements", sets: [[
      { q: "Last Friday, Kelly said, ‘I'm going to the dentist tomorrow.’ Today is Monday. Report what she said.", options: ["Kelly said she was going to the dentist tomorrow.", "Kelly said she was going to the dentist the next day.", "Kelly said she is going to the dentist tomorrow.", "Kelly said I was going to the dentist the next day."], answer: 1, explanation: "Step 1. Spot the clue: Friday to Monday: \"tomorrow\" has passed.\nStep 2. Use the rule: reporting later: tomorrow → the next day; I → she; am going to → was going to.\nStep 3. Check the answer: \"Kelly said she was going to the dentist the next day.\".", hint: "Today is Monday. Is Kelly's \"tomorrow\" still tomorrow?" },
      { q: "‘Water boils at 100°C,’ our science teacher said. Which report is best?", options: ["Our science teacher said water boils at 100°C.", "Our science teacher said water had boiled at 100°C.", "Our science teacher said water would boil at 100°C.", "Our science teacher told water boils at 100°C."], answer: 0, explanation: "Step 1. Spot the clue: \"water boils at 100°C\" is a fact that is still true.\nStep 2. Use the rule: still true = the tense can stay the same; \"tell\" needs a person.\nStep 3. Check the answer: \"Our teacher said water boils at 100°C.\".", hint: "Is it still true today? And does \"told\" need someone after it?" },
      { q: "Ben said to me, ‘I've already watched that film.’", options: ["Ben said me he had already watched that film.", "Ben told me he had already watched that film.", "Ben told he had already watched that film.", "Ben told to me he had already watched that film."], answer: 1, explanation: "Step 1. Spot the clue: \"tell\" and \"say\" work differently.\nStep 2. Use the rule: say + (that) ...; tell + person + (that) ....\nStep 3. Check the answer: \"Ben told me he had already watched\".", hint: "Which verb takes a person straight after it, with no \"to\"?" },
      { q: "‘I'm sorry, I broke your mug,’ said Joe. → Joe ______ that he had broken my mug.", options: ["complained", "admitted", "promised", "reminded"], answer: 1, explanation: "Step 1. Spot the clue: Joe is confessing a mistake.\nStep 2. Use the rule: reporting verbs have meanings: admitted = confessed.\nStep 3. Check the answer: \"admitted\".", hint: "What is Joe doing: complaining, confessing, promising or reminding?" },
      { q: "Before last week's party, Rita said, ‘I can't come because I have to babysit.’ Report it now.", options: ["Rita said she couldn't come because she had to babysit.", "Rita said she can't come because she had to babysit.", "Rita said she couldn't come because she has to babysit.", "Rita said she couldn't came because she had to babysit."], answer: 0, explanation: "Step 1. Spot the clue: the party is over.\nStep 2. Use the rule: reporting the past: can't → couldn't; have to → had to.\nStep 3. Check the answer: \"couldn't come because she had to babysit\".", hint: "The party has already happened. Do both verbs need to move back?" },
      { q: "Mum said, ‘I'll pick you up here at five.’ You report it later, at home.", options: ["Mum said she would pick me up there at five.", "Mum said she will pick me up here at five.", "Mum said I would pick you up there at five.", "Mum said she would pick you up here at five."], answer: 0, explanation: "Step 1. Spot the clue: I → she, you → me, will → would, here → there.\nStep 2. Use the rule: reporting later: change pronouns, tense and place words.\nStep 3. Check the answer: \"Mum said she would pick me up there at five.\".", hint: "Check four things: the person speaking, the person spoken to, \"will\", and \"here\"." },
      { q: "Which sentence is NOT correct?", options: ["He said that he was tired.", "He said he was tired.", "He told me that he was tired.", "He told that he was tired."], answer: 3, explanation: "Step 1. Spot the clue: look for \"told that\".\nStep 2. Use the rule: told + person: He told me that ....\nStep 3. Check the answer: \"He told that he was tired\" is wrong.", hint: "Which verb is missing the person it needs?" },
      { q: "An hour ago, Sam told you, ‘I live in Tsuen Wan.’ He still lives there. Which report is NOT acceptable?", options: ["Sam said he lives in Tsuen Wan.", "Sam said he lived in Tsuen Wan.", "Sam said he had lived in Tsuen Wan.", "Sam told me he lives in Tsuen Wan."], answer: 2, explanation: "Step 1. Spot the clue: \"He still lives there\".\nStep 2. Use the rule: still true: lives or lived is fine; had lived suggests he moved.\nStep 3. Check the answer: \"had lived\" is not acceptable.", hint: "Which one changes the meaning, as if he had moved away?" },
      { q: "Last month, the choir leader announced, ‘We are rehearsing for the concert this week.’", options: ["The choir leader announced that they were rehearsing for the concert that week.", "The choir leader announced that they are rehearsing for the concert this week.", "The choir leader announced that they had rehearsed for the concert this week.", "The choir leader announced that they were rehearsing for the concert last week."], answer: 0, explanation: "Step 1. Spot the clue: \"this week\" is last month's week.\nStep 2. Use the rule: later: this week → that week; are rehearsing → were rehearsing.\nStep 3. Check the answer: \"were rehearsing for the concert that week\".", hint: "It was said a month ago. Which week was \"this week\" then?" },
      { q: "A few days ago, Tina told me, ‘I saw your brother at the library yesterday.’", options: ["Tina told me she had seen my brother at the library the day before.", "Tina told me she had seen your brother at the library yesterday.", "Tina told me she has seen my brother at the library the day before.", "Tina told me she saw my brother at the library yesterday."], answer: 0, explanation: "Step 1. Spot the clue: \"yesterday\" from a few days ago.\nStep 2. Use the rule: saw → had seen; your → my; yesterday → the day before.\nStep 3. Check the answer: \"Tina told me she had seen my brother at the library the day before.\".", hint: "Her \"yesterday\" was a few days ago. Check the tense, the pronoun and the time word." }
    ]] },

    questions: { topic: "Reported questions", sets: [[
      { q: "‘Where did you buy that jacket?’ Kate asked me.", options: ["Kate asked me where did I buy that jacket.", "Kate asked me where I had bought that jacket.", "Kate asked me where had I bought that jacket.", "Kate asked me that where I had bought that jacket."], answer: 1, explanation: "Step 1. Spot the clue: Wh- question: \"Where did you buy ...?\".\nStep 2. Use the rule: drop did; subject before verb; tense back one step.\nStep 3. Check the answer: \"where I had bought that jacket\".", hint: "In a reported question, does the subject come before or after the verb? Is there a place for \"did\"?" },
      { q: "You are lost in Mong Kok. What is the most polite thing to say to a stranger?", options: ["Tell me where the MTR station is.", "Excuse me, could you tell me where the MTR station is?", "Excuse me, could you tell me where is the MTR station?", "Excuse me, could you tell me where the MTR station is it?"], answer: 1, explanation: "Step 1. Spot the clue: polite question: \"Could you tell me ...?\".\nStep 2. Use the rule: polite question = polite phrase + statement order.\nStep 3. Check the answer: \"where the MTR station is\".", hint: "After \"Could you tell me where\", which comes first: the subject or the verb?" },
      { q: "‘Who ate my noodles?’ Dad asked.", options: ["Dad asked who had eaten his noodles.", "Dad asked who had he eaten his noodles.", "Dad asked who did eat his noodles.", "Dad asked if who had eaten his noodles."], answer: 0, explanation: "Step 1. Spot the clue: \"Who\" is the subject.\nStep 2. Use the rule: who is the subject: keep the order; move the tense back.\nStep 3. Check the answer: \"Dad asked who had eaten his noodles.\".", hint: "Here \"who\" is the one doing the eating. Does the word order need to change?" },
      { q: "‘Is the test on Friday?’ I asked Ms Lee.", options: ["I asked Ms Lee is the test on Friday.", "I asked Ms Lee if the test was on Friday.", "I asked Ms Lee if was the test on Friday.", "I asked Ms Lee whether is the test on Friday."], answer: 1, explanation: "Step 1. Spot the clue: Yes/No question.\nStep 2. Use the rule: Yes/No question → if / whether + statement order.\nStep 3. Check the answer: \"asked Ms Lee if the test was on Friday\".", hint: "A yes/no question needs a linking word. Then check the order of \"the test\" and the verb." },
      { q: "Which sentence is correct?", options: ["I wonder what time does the shop close.", "I wonder what time the shop closes.", "I wonder what time the shop closes?", "I wonder that what time the shop closes."], answer: 1, explanation: "Step 1. Spot the clue: \"I wonder\" is a statement.\nStep 2. Use the rule: I wonder + statement order + full stop.\nStep 3. Check the answer: \"I wonder what time the shop closes.\".", hint: "Is \"I wonder …\" a question or a statement? Check the order and the end." },
      { q: "‘Have you ever been to Japan?’ my cousin asked me.", options: ["My cousin asked me if I had ever been to Japan.", "My cousin asked me had I ever been to Japan.", "My cousin asked me if I have ever been to Japan?", "My cousin asked me if I ever had been in Japan."], answer: 0, explanation: "Step 1. Spot the clue: Yes/No question: \"Have you ever been ...?\".\nStep 2. Use the rule: if + subject + verb; have been → had been; end with a full stop.\nStep 3. Check the answer: \"if I had ever been to Japan\".", hint: "Check four things: the linking word, the word order, the tense and the punctuation." },
      { q: "Yesterday, Mr Chan asked us, ‘Can you help me carry these boxes tomorrow?’ You report it today.", options: ["Mr Chan asked us if we could help him carry those boxes today.", "Mr Chan asked us if we could help him carry these boxes tomorrow.", "Mr Chan asked us could we help him carry those boxes the next day.", "Mr Chan asked us if we can help him carry those boxes today."], answer: 0, explanation: "Step 1. Spot the clue: \"yesterday\" and \"tomorrow\" change.\nStep 2. Use the rule: can → could; these → those; tomorrow (said yesterday) → today.\nStep 3. Check the answer: \"if we could help him carry those boxes today\".", hint: "He asked yesterday. When is his \"tomorrow\"?" },
      { q: "Which sentence is NOT correct?", options: ["She asked whether I needed a lift.", "She asked if I needed a lift.", "She asked me whether or not I needed a lift.", "She asked me did I need a lift."], answer: 3, explanation: "Step 1. Spot the clue: look for \"did\".\nStep 2. Use the rule: reported question: no did, no question order; use if / whether.\nStep 3. Check the answer: \"asked me did I need\" is wrong.", hint: "Which one still looks like a direct question?" },
      { q: "‘How much does this cost?’ the tourist asked.", options: ["The tourist asked how much did that cost.", "The tourist asked how much that cost.", "The tourist asked how much cost that.", "The tourist asked how much was that cost."], answer: 1, explanation: "Step 1. Spot the clue: \"How much does this cost?\".\nStep 2. Use the rule: drop does; costs → cost; this → that.\nStep 3. Check the answer: \"how much that cost\".", hint: "Remove the helping verb. Then put the subject before the verb." },
      { q: "Which polite question is correct?", options: ["Do you know when does the next bus come?", "Do you know when the next bus comes?", "Do you know when the next bus comes.", "Do you know when will the next bus come?"], answer: 1, explanation: "Step 1. Spot the clue: \"Do you know ...?\" is the question.\nStep 2. Use the rule: polite question: ends with ?, but the clause after when uses statement order.\nStep 3. Check the answer: \"Do you know when the next bus comes?\".", hint: "Inside \"Do you know when …\", use statement order. But is the whole sentence a question?" }
    ]] },

    linking: { topic: "Linking words", sets: [[
      { q: "The new phone has a brilliant camera. ______, its battery barely lasts a day.", options: ["Moreover", "However", "Therefore", "For instance"], answer: 1, explanation: "Step 1. Spot the clue: a good point, then a bad point.\nStep 2. Use the rule: contrast between two sentences = However.\nStep 3. Check the answer: \"However, its battery barely lasts a day.\".", hint: "Is the second sentence adding a good point, or turning to a bad one?" },
      { q: "______ the heavy traffic, we arrived on time.", options: ["Although", "Despite", "However", "Even though"], answer: 1, explanation: "Step 1. Spot the clue: \"the heavy traffic\" is a noun phrase.\nStep 2. Use the rule: despite + noun phrase; although + subject + verb.\nStep 3. Check the answer: \"Despite the heavy traffic\".", hint: "Is \"the heavy traffic\" a noun or a full clause with a verb?" },
      { q: "You can borrow my notes ______ you give them back by Friday.", options: ["although", "in case", "as long as", "so as to"], answer: 2, explanation: "Step 1. Spot the clue: giving them back is the condition.\nStep 2. Use the rule: as long as = only if.\nStep 3. Check the answer: \"as long as you give them back\".", hint: "Is giving the notes back a condition, a reason to be ready, or a purpose?" },
      { q: "I always carry a power bank ______ my phone runs out of battery.", options: ["although", "in case", "as long as", "so as"], answer: 1, explanation: "Step 1. Spot the clue: you carry it to be ready for something that might happen.\nStep 2. Use the rule: in case + something might happen.\nStep 3. Check the answer: \"in case my phone runs out of battery\".", hint: "Do you carry it only if the battery runs out, or to be ready because it might?" },
      { q: "Which sentence is correct?", options: ["Due to the typhoon, school was closed.", "Due to there was a typhoon, school was closed.", "Because of there was a typhoon, school was closed.", "Because the typhoon, school was closed."], answer: 0, explanation: "Step 1. Spot the clue: look for a noun after due to.\nStep 2. Use the rule: due to / because of + noun; because + subject + verb.\nStep 3. Check the answer: \"Due to the typhoon\".", hint: "Which linkers take a noun, and which take a subject + verb?" },
      { q: "Which sentence is NOT correct?", options: ["Even though she studied hard, she failed the test.", "She studied hard, yet she failed the test.", "Although she studied hard, but she failed the test.", "She studied hard. However, she failed the test."], answer: 2, explanation: "Step 1. Spot the clue: \"Although\" and \"but\" both show contrast.\nStep 2. Use the rule: use one contrast word per sentence.\nStep 3. Check the answer: \"Although she studied hard, but she failed\" is wrong.", hint: "Which sentence uses two contrast words for one idea?" },
      { q: "We booked the tickets a month early ______ get good seats.", options: ["so that", "in order to", "such as", "as a result"], answer: 1, explanation: "Step 1. Spot the clue: \"get\" is a bare verb.\nStep 2. Use the rule: in order to + V1; so that + subject + verb.\nStep 3. Check the answer: \"in order to get good seats\".", hint: "Look at what comes after the blank: a verb on its own, or a subject + verb?" },
      { q: "Which sentence uses the linker correctly?", options: ["Many teenagers enjoy outdoor sports. Such as hiking and kayaking.", "Many teenagers enjoy outdoor sports, such as hiking and kayaking.", "Many teenagers enjoy outdoor sports. For example hiking and kayaking.", "Many teenagers enjoy outdoor sports, for instance, they go hiking and kayaking."], answer: 1, explanation: "Step 1. Spot the clue: adding examples inside the same sentence.\nStep 2. Use the rule: such as + examples (no new sentence).\nStep 3. Check the answer: \"..., such as hiking and kayaking.\".", hint: "Does each option end up with complete sentences, each with its own verb?" },
      { q: "The flight was delayed ______ a typhoon, so we spent the night at the airport.", options: ["because of", "because", "therefore", "as a result"], answer: 0, explanation: "Step 1. Spot the clue: \"a typhoon\" is a noun.\nStep 2. Use the rule: because of + noun; because + subject + verb.\nStep 3. Check the answer: \"because of a typhoon\".", hint: "Is \"a typhoon\" a noun or a clause with its own verb?" },
      { q: "In a chatty blog post: ‘The trip had a few problems: the bus was late and it rained. ______, we had a great time.’", options: ["In conclusion", "All in all", "Furthermore", "As a result"], answer: 1, explanation: "Step 1. Spot the clue: a casual blog post, giving an overall view.\nStep 2. Use the rule: all in all = overall; in conclusion = a formal ending.\nStep 3. Check the answer: \"All in all, we had a great time.\".", hint: "You are weighing up good and bad in a friendly post. Which phrase sounds like everyday writing, not a formal essay?" }
    ]] }
  }
};
