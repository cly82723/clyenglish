/* CLY English: the daily writing drills on Home (drills.js draws them).
   Three kinds take turns: write an opening for a real past question, develop a bare point into a paragraph, or fix a
   weak paragraph. Every drill has two model answers a student can open at any time, whether or not they write, and a
   short self-check. The models are CLY's own writing, not HKEAA samples.
   To add a drill: copy one, keep the kind, and give it a past question from past-questions/ where it has one. */
window.CLY_DRILLS = {
  // where a student's drill goes for Mr Yau's feedback; empty means the Send button is hidden and only Copy shows
  feedbackEmail: "kc_cly@kings.edu.hk",
  kinds: {
    opening: { label: "Write an opening", minutes: 8, ask: "Write the first paragraph only: three or four sentences." },
    develop: { label: "Develop one point", minutes: 8, ask: "Turn the point into one full paragraph: the point, why, a Hong Kong example, and a line back to the question." },
    fix: { label: "Fix a weak paragraph", minutes: 6, ask: "Rewrite the paragraph so a marker would give it a higher mark. Keep the idea; change how it is said." }
  },
  drills: [
    {
      kind: "opening", id: "open-2024-dogs",
      title: "A letter about a dog-friendly city",
      source: { label: "2024 Part B, Q4", href: "past-questions/2024-part-b.html#y2024-q4" },
      task: "Hong Kong now has many more parks, shops and restaurants that welcome dogs. Some people feel the city has gone too far. Write a letter to the editor of the Hong Kong Times saying whether you support this trend.",
      models: [
        { label: "Solid", why: "Sets the context in its own words, then gives a clear position.", text: "Dear Editor,\n\nWalk through Tai Po Waterfront Park on a Sunday and you will see as many dogs as children. In the past few years, malls, cafés and even some buses have opened their doors to pets. I support this trend, but I believe it needs clearer rules before it goes any further." },
        { label: "Stronger", why: "Opens on a scene, names the debate, and promises a middle position the letter can develop.", text: "Dear Editor,\n\nLast weekend, a golden retriever sat at the next table in a Sai Kung café while a little girl at mine pressed herself against the wall in fear. That moment sums up the debate your newspaper has raised. Hong Kong is right to make room for dogs and their owners, but a city this crowded must also make room for the people who are afraid of them." }
      ],
      checks: ["I did not copy the question's words.", "My position is clear by the last sentence.", "The opening sounds like a letter to a newspaper, not an essay.", "Every sentence is correct: I checked plurals and verb forms."]
    },
    {
      kind: "develop", id: "dev-2024-children",
      title: "Why fewer children can be better",
      source: { label: "2024 Part B, Q2", href: "past-questions/2024-part-b.html#y2024-q2" },
      task: "Parents with fewer children can give each child more attention.",
      models: [
        { label: "Solid", why: "Point, reason, example, link: every move is there.", text: "First, parents with fewer children can give each child more attention. Working parents in Hong Kong often have only an hour or two with their family each evening, and that time is easier to share between one child than five. A father who is not rushing between three sets of homework can actually listen to his daughter talk about her day. In this way, a smaller family can be a closer one." },
        { label: "Stronger", why: "A concrete picture carries the reason, and the last line turns it back to 'more desirable now'.", text: "Attention, more than money, is what a modern family lacks most. In a city where many parents leave home at eight and return after seven, the evening is the only time a family has together. Shared between five children, those two hours become a queue; given to one or two, they become a conversation. That is why a smaller family suits today's Hong Kong far better than it suited the farming villages of a century ago, where children grew up working side by side with their parents all day." }
      ],
      checks: ["My first sentence states the point.", "I explained why, not just what.", "My example is specific to Hong Kong.", "My last sentence links back to the question."]
    },
    {
      kind: "fix", id: "fix-phones",
      title: "A paragraph about phones in class",
      source: null,
      task: "Phones is very bad for students. They always play phone in class and don't listen teacher. So I think school should ban phone. Also phone make students cannot sleep. In conclusion phone is bad.",
      models: [
        { label: "Solid", why: "The grammar is fixed, and \"bad\" becomes a specific effect with a reason.", text: "Mobile phones can harm students' learning. Many students check their messages during lessons instead of listening to the teacher, so they miss important explanations. For this reason, I believe schools should ask students to keep their phones in their bags during class." },
        { label: "Stronger", why: "One clear point, a precise verb (\"distract\"), and a fair limit on the rule.", text: "Phones distract students even when they stay in their pockets. A single buzz during a lesson is enough to pull attention away from the teacher, and it can take minutes to find the thread again. Schools should therefore collect phones at the start of each lesson, while still allowing students to use them at lunchtime and after school." }
      ],
      checks: ["Every sentence is correct: subject–verb agreement and plurals.", "I replaced \"bad\" with a specific effect.", "The paragraph makes one point, not three.", "I did not end a body paragraph with \"In conclusion\"."]
    },
    {
      kind: "opening", id: "open-2025-cafes",
      title: "A letter about studying in coffee shops",
      source: { label: "2025 Part B, Q3", href: "past-questions/2025-part-b.html#y2025-q3" },
      task: "More and more people are spending long periods in coffee shops and fast-food restaurants for activities such as tutoring sessions. Write a letter to the editor to express your opinion on this issue.",
      models: [
        { label: "Solid", why: "Describes the trend briefly, then states the writer's view in one sentence.", text: "Dear Editor,\n\nOn any weekday evening, the fast-food restaurant near my school is full of tutors, students and open textbooks. These restaurants have become Hong Kong's cheapest study rooms. While I understand why, I believe that people who stay for hours should respect the needs of the business and other customers." },
        { label: "Stronger", why: "Shows both sides in the opening scene, so the balanced view feels earned.", text: "Dear Editor,\n\nAt seven o'clock last Thursday, a tutor and her student had held the best table in a busy Mong Kok café for three hours, sharing one cup of tea. Behind them, a family of four waited with their trays. Scenes like this are now common across the city. In a city with tiny flats and few public study spaces, I understand why people come, but cafés are businesses, not libraries, and both sides need a fair deal." }
      ],
      checks: ["I did not copy the question's words.", "A reader knows the issue even without the question.", "My opinion is clear.", "The tone is polite and formal enough for a newspaper."]
    },
    {
      kind: "develop", id: "dev-2023-retire",
      title: "Why older people want to keep working",
      source: { label: "2023 Part B, Q7", href: "past-questions/2023-part-b.html#y2023-q7" },
      task: "This is a news article for the Hong Kong Daily. Point: many people in their 60s want the option to keep working because work gives them a sense of purpose.",
      models: [
        { label: "Solid", why: "Written as news: it reports the survey, quotes a named person, and keeps the writer's own opinion out.", text: "Many of those surveyed said they wanted the option to keep working because work gives them a sense of purpose. Chan Wai-keung, a 63-year-old minibus driver in Sha Tin, is one of them. \"My passengers know me, and I know their stops,\" he told the Hong Kong Daily. \"If I stopped at 65, I would just sit at home.\" For workers like Mr Chan, retiring at 65 can mean losing a role rather than gaining a rest." },
        { label: "Stronger", why: "A clear topic sentence, a named source with an age and a role, a wider view, and a link to the article's other side: the young people who want to retire early.", text: "For many people in their 60s, the reason to stay on is not the salary but being needed. Wong Mei-ling, 66, retired from a primary school last year and now trains new teachers three mornings a week. \"After forty years, an empty diary felt like being told I was no longer useful,\" she said. Social workers say her story is common, and that the option to work part-time after 65 helps older people stay active and connected. It is a very different picture from that of the young professionals who hope to stop working by 40." }
      ],
      checks: ["My first sentence states the point.", "I reported, not argued: there is no \"I think\" in a news article.", "I quoted a named person and gave their age or job.", "My last line links to the article's other view: young people who want to retire early."]
    },
    {
      kind: "fix", id: "fix-trip",
      title: "A paragraph from a trip report",
      source: null,
      task: "The trip was very good and fun. We went to many place and saw many thing. The weather was good. Everyone was very happy. I think we should go again because it was good.",
      models: [
        { label: "Solid", why: "Specific places and details replace \"good\", \"fun\" and \"many things\".", text: "The trip to Lantau Island was a great success. We visited the Big Buddha in the morning and hiked part of the Lantau Trail in the afternoon. The clear weather meant we could see the airport and the open sea from the top. Since so many students enjoyed the day, I recommend that we organise a similar trip next year." },
        { label: "Stronger", why: "Every sentence carries a fact, and the recommendation gives a reason a teacher can act on.", text: "The class trip to Lantau Island gave many students their first view of Hong Kong from above. After climbing the 268 steps to the Big Buddha, we followed a section of the Lantau Trail, where the clear sky let us pick out the Hong Kong–Zhuhai–Macao Bridge. Several students who rarely speak in class led the group on the way down. A similar trip next year would give a new class the same chance to see their classmates, and their city, differently." }
      ],
      checks: ["I replaced every \"good\", \"fun\" and \"many things\" with something specific.", "Plurals are correct (places, things).", "Each sentence adds new information.", "The last sentence gives a reason, not just a feeling."]
    },
    {
      kind: "opening", id: "open-2023-ai-song",
      title: "A letter about AI songs in competitions",
      source: { label: "2023 Part B, Q8", href: "past-questions/2023-part-b.html#y2023-q8" },
      task: "Contestants in a song-writing competition complained when a song created by AI software won first prize. Write a letter to the editor on whether computer-generated songs should be allowed to compete in such competitions.",
      models: [
        { label: "Solid", why: "Sets the context and takes a side straight away.", text: "Dear Editor,\n\nI was surprised to read that a song written by computer software won first prize in a recent song-writing competition. Like the contestants who complained, I believe computer-generated songs should not compete against songs written by people. A competition should reward human creativity, not the power of a program." },
        { label: "Stronger", why: "A sharp comparison makes the position clear and gives the letter a line to return to in the ending.", text: "Dear Editor,\n\nWe would not let a car enter a marathon, however fast it is. Yet that is roughly what happened when a song produced by AI software beat human songwriters for first prize in a recent competition. The contestants were right to complain. A song-writing competition exists to reward what a person can make, and computer-generated songs should compete in a category of their own." }
      ],
      checks: ["I did not copy the question's words.", "My position is clear.", "My opening gives me something to come back to in the conclusion.", "Every sentence is correct."]
    },
    {
      kind: "develop", id: "dev-2025-groupwork",
      title: "A challenge of group work",
      source: { label: "2025 Part B, Q4", href: "past-questions/2025-part-b.html#y2025-q4" },
      task: "In group work, some members do much less than others.",
      models: [
        { label: "Solid", why: "Names the problem, explains the effect, and adds a fix the essay can use.", text: "One common challenge of group work is that some members do much less than others. When a task belongs to everyone, it can feel as if it belongs to no one, so a few people end up doing most of the work. In a marketing team, for example, two colleagues may write the whole proposal while a third only adds his name. Giving each member a clear, named task from the start makes it far harder for anyone to do nothing." },
        { label: "Stronger", why: "A precise phrase (\"hide in the crowd\") explains the cause, and the effect on the hard workers is shown.", text: "The most familiar problem in any team is the member who hides in the crowd. When a report has five names on it, each person can assume someone else will check the figures, so often nobody does. Over time the most reliable colleagues stop volunteering, because they know the extra work will land on them. A simple fix is to put one name next to each part of the task, so that every contribution, and every gap, is visible." }
      ],
      checks: ["My first sentence states the point.", "I explained why it happens.", "My example is specific.", "I linked the point to the essay's question (challenges and suggestions)."]
    },
    {
      kind: "fix", id: "fix-ai",
      title: "A paragraph about AI and homework",
      source: null,
      task: "Nowadays, AI is very popular. Many students use AI. AI can do homework for students. This is bad because students don't learn. Teachers should stop students use AI. AI is a big problem in society nowadays.",
      models: [
        { label: "Solid", why: "Fewer, joined sentences; \"bad\" becomes a clear effect; \"nowadays\" is not repeated.", text: "Many students now use AI tools to complete their homework. Although this saves time, it means they skip the thinking that homework is meant to practise. Teachers should therefore design tasks that AI cannot easily do, such as writing about a class discussion or a local visit." },
        { label: "Stronger", why: "A precise contrast (answer vs skill) and a realistic suggestion instead of a ban.", text: "When an AI tool writes a student's homework, the student gets the answer but misses the skill. It is a little like asking a friend to do your push-ups: the result looks the same on paper, but you are no stronger. Rather than trying to ban these tools, teachers can set tasks built on what happened in their own lesson, which no program has seen." }
      ],
      checks: ["I cut the repeated words (AI, nowadays).", "I joined short sentences with linking words.", "\"Bad\" became a specific effect.", "Grammar: \"stop students from using\", not \"stop students use\"."]
    },
    {
      kind: "opening", id: "open-2022-fourday",
      title: "A letter about a four-day school week",
      source: { label: "2022 Part B, Q9", href: "past-questions/2022-part-b.html#y2022-q9" },
      task: "The School Management is considering a four-day school week, with each school day one hour longer. You are a member of the Parent-Teacher Association (PTA). Write a letter to the President of the PTA stating your opinion either for or against a four-day school week.",
      models: [
        { label: "Solid", why: "Says who is writing, to whom and why, then takes one side, as the question asks.", text: "Dear Mrs Lam,\n\nI am writing as a member of the PTA, and as the parent of a Secondary 2 student, to give my view on the School Management's plan for a four-day school week. Although a free Friday sounds attractive, I am against the change, and I hope the PTA will tell the School Management so." },
        { label: "Stronger", why: "Writes to the President in a real situation, takes a side in the second sentence, and gives a first reason from the writer's own family.", text: "Dear Mrs Lam,\n\nAt our last meeting you asked PTA members for their views on the four-day school week before the Association replies to the School Management. Mine is simple: I am against it. My son already leaves home at a quarter past seven and comes back exhausted at five. Adding an hour to every one of those days would cost him more than a free Friday could ever give back." }
      ],
      checks: ["I wrote to the PTA President, not to the School Management.", "I chose one side, for or against, as the question asks.", "The tone is polite, and right for a parent writing to another parent.", "I did not copy the question's words."]
    },
    {
      kind: "develop", id: "dev-2024-viral",
      title: "What going viral taught me",
      source: { label: "2024 Part B, Q5", href: "past-questions/2024-part-b.html#y2024-q5" },
      task: "Going viral taught me that attention online is not the same as real friendship.",
      models: [
        { label: "Solid", why: "A clear lesson, a moment that proves it, and a link to the article's theme.", text: "Going viral taught me that attention online is not the same as real friendship. Overnight, thousands of strangers were commenting on my video, but very few of them asked how I was. The person who messaged to check on me when the negative comments started was my old primary school classmate. A hundred thousand likes felt exciting for a day; one friend's message has stayed with me much longer." },
        { label: "Stronger", why: "Numbers create contrast, and the final image is specific and personal.", text: "By the second morning, 100,000 people had liked my video, and not one of them knew my name. When the rude comments began that evening, my phone was buzzing every few seconds, yet the only message that mattered came from Karen, who has sat next to me since Primary 3: \"Ignore them. Want to get noodles?\" Fame, I realised, is a crowd that is watching you; friendship is one person who is standing beside you." }
      ],
      checks: ["My first sentence states the lesson.", "I gave one specific moment, not a general summary.", "The writing sounds like a school magazine article, not a diary.", "My last line links back to the lesson."]
    },
    {
      kind: "fix", id: "fix-complaint",
      title: "A paragraph from a complaint email",
      source: null,
      task: "I am very angry. Your hotel is terrible. The room is dirty and small and not same as the website. I want my money back now. If you don't give me money I will tell everyone.",
      models: [
        { label: "Solid", why: "Facts replace feelings, the tone is firm but polite, and the request is clear.", text: "I am writing to complain about my stay at your hotel on 12 March. The room I was given was much smaller than the one shown on your website, and the bathroom had not been cleaned. I would therefore like a full refund of the HK$1,200 I paid." },
        { label: "Stronger", why: "Specific evidence, a reasonable request with a deadline, and a calm next step instead of a threat.", text: "I am writing about my one-night stay in Room 1508 on 12 March. Your website shows a sea-view room of around 30 square metres; mine faced a car park and was barely half that size, and there was hair in the shower when I arrived. As the room was clearly not what I booked, I would be grateful for a full refund of HK$1,200 within fourteen days. I have kept photographs of the room in case you need them." }
      ],
      checks: ["I gave facts (dates, sizes, prices), not just feelings.", "The tone is firm but polite: no threats.", "My request is clear.", "Grammar: \"the same as\", \"much smaller than\"."]
    },
    {
      kind: "opening", id: "open-2023-taichi",
      title: "An article about tai chi for tourists",
      source: { label: "2023 Part B, Q2", href: "past-questions/2023-part-b.html#y2023-q2" },
      task: "Tai chi is popular in Hong Kong but less known in some parts of the world. Write an article for International Travel magazine introducing the benefits of tai chi to tourists.",
      models: [
        { label: "Solid", why: "Speaks to the reader (a tourist) and says what the article will cover.", text: "If you walk through any Hong Kong park at seven in the morning, you will see groups of people moving slowly and silently together. This is tai chi, an ancient Chinese exercise that millions of people practise every day. Here is why it is worth trying on your next visit." },
        { label: "Stronger", why: "A vivid scene, a hook for a traveller, and a clear promise of benefits.", text: "Arrive in Hong Kong on an early flight, take a walk through Kowloon Park before breakfast, and you may think you have stepped into a slow-motion film. Dozens of people, some in their eighties, are pushing the air in perfect silence. They are practising tai chi, and they may be the calmest people in one of the world's busiest cities. Spend one morning with them, and you will understand why." }
      ],
      checks: ["I wrote for a tourist, not for a Hong Kong reader.", "The opening makes a reader want to continue.", "I did not copy the question's words.", "The tone suits a travel magazine."]
    },
    {
      kind: "develop", id: "dev-2025-vegan",
      title: "Why I might stay vegan",
      source: { label: "2025 Part B, Q5", href: "past-questions/2025-part-b.html#y2025-q5" },
      task: "Eating vegan in Hong Kong has been easier than I expected.",
      models: [
        { label: "Solid", why: "The point is proved with real Hong Kong places, then linked to the decision.", text: "Eating vegan in Hong Kong has been much easier than I expected. Many Chinese restaurants already serve tofu and vegetable dishes, and supermarkets now sell plant-based meat and milk. Even my school canteen added a vegetarian set after a few of us asked. Because it has fitted into my daily life so easily, I plan to continue." },
        { label: "Stronger", why: "Starts from the writer's worry, so the surprise is real, then shows it with detail.", text: "Before I started, I expected to live on plain rice and lettuce. Instead, my first week included mapo tofu from the cha chaan teng downstairs, a plant-based burger from a fast-food chain, and a bowl of Buddhist vegetarian noodles in Sheung Wan that my grandmother now asks for every Sunday. In a city that eats out as often as Hong Kong does, being vegan has meant choosing differently, not eating less, and that is a big part of why I want to keep going." }
      ],
      checks: ["My first sentence states the point.", "My examples are specific Hong Kong places or foods.", "The tone suits a blog: personal but clear.", "My last line links to whether I will continue."]
    },
    {
      kind: "fix", id: "fix-exercise",
      title: "A paragraph about exercise",
      source: null,
      task: "Exercise is good for health. Everyone know that. Students should exercise more. Because exercise can make you healthy and happy. For example, play basketball. So students should exercise.",
      models: [
        { label: "Solid", why: "Joins the fragment (\"Because...\"), turns the example into a real one, and drops the obvious opener.", text: "Students should exercise more because regular exercise improves both their health and their mood. Even half an hour of basketball after school helps them sleep better and handle exam stress. Schools could encourage this by keeping their sports grounds open until six." },
        { label: "Stronger", why: "Starts with a specific claim, gives a believable example, and ends with a practical step.", text: "Thirty minutes on a court can do more for exam stress than an extra hour at a desk. Students who play basketball or go running after school often report that they sleep better and find it easier to concentrate the next day. If schools kept their sports grounds open until six on weekdays, more students would have a safe place to get that half hour." }
      ],
      checks: ["No sentence starts with \"Because\" on its own.", "I cut the obvious line (\"Everyone knows that\").", "My example is a full sentence and specific.", "Grammar: \"Everyone knows\"."]
    }
  ]
};
