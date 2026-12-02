/* The S.3 practice cloze: the weekly challenge's format with no clock, and instant marking. These are practice passages, so their answers can be public;
   weekly challenge sets stay in the private bank and are never copied here. Same fields as a challenge cloze (tools/challenge-bank.js). */
window.CLY_S3_PRACTICE = [
  {
    title: "The Day the Lift Broke",
    scene: "images/scenes/lift.webp", sceneAlt: "A teenager helping an older woman carry shopping up the stairs beside a closed lift",
    textType: "Blog post",
    paragraphs: [
      ["Last Monday, the lift in our building ", 1, " working. It was a disaster for my grandmother, who ", 2, " on the twentieth floor since 2010."],
      ["Our building's only caretaker ", 3, " came at once. I have four cousins, and my cousin ", 4, " came to help too. The caretaker knocked on every door, but ", 5, " answered because everyone was at work. Later, ", 6, " left a bag of rice outside Grandma's door, but we still don't know who it was."],
      ["\"Is there ", 7, " I can do to help?\" I asked. By the time the repair team ", 8, ", Grandma ", 9, " all her shopping up the stairs by herself. Tomorrow, they ", 10, " the lift again."]
    ],
    blanks: {
      1: { verb: "stop", answers: ["stopped"], topic: "Tenses", why: "Step 1. Spot the clue: \"Last Monday\" is a finished time.\nStep 2. Use the rule: Past Simple = V2.\nStep 3. Write: stop → stopped." },
      2: { verb: "live", answers: ["has lived", "'s lived"], topic: "Tenses", why: "Step 1. Spot the clue: \"since 2010\" runs up to now.\nStep 2. Use the rule: Present Perfect = has / have + V3.\nStep 3. Write: live → has lived." },
      3: { verb: "Mr Chan", answers: [", Mr Chan,"], commas: true, topic: "Noun phrases", why: "Step 1. Spot the clue: the building has only one caretaker, so the name is extra information.\nStep 2. Use the rule: extra information = a comma on each side.\nStep 3. Write: Mr Chan → \", Mr Chan,\"" },
      4: { verb: "Leo", answers: ["Leo"], commas: true, topic: "Noun phrases", why: "Step 1. Spot the clue: I have four cousins, so the name tells us which one.\nStep 2. Use the rule: needed information = no commas.\nStep 3. Write: Leo, with no commas." },
      5: { answers: ["nobody", "no one"], topic: "Indefinite pronouns", why: "Step 1. Spot the clue: everyone was at work, so zero people answered.\nStep 2. Use the rule: zero people = nobody / no one.\nStep 3. Write: nobody / no one." },
      6: { answers: ["someone", "somebody"], topic: "Indefinite pronouns", why: "Step 1. Spot the clue: one person left the rice, and we do not know who.\nStep 2. Use the rule: one person, not sure which = someone / somebody.\nStep 3. Write: someone / somebody." },
      7: { answers: ["anything", "something"], topic: "Indefinite pronouns", why: "Step 1. Spot the clue: it is an open question: \"Is there ___ I can do?\".\nStep 2. Use the rule: question = anything (something is also fine when you offer help).\nStep 3. Write: anything / something." },
      8: { verb: "arrive", answers: ["arrived"], topic: "Tenses", why: "Step 1. Spot the clue: \"By the time\" sets a point in the past.\nStep 2. Use the rule: event after \"by the time\" = Past Simple.\nStep 3. Write: arrive → arrived." },
      9: { verb: "carry", answers: ["had carried", "'d carried"], topic: "Tenses", why: "Step 1. Spot the clue: she carried the shopping before the repair team arrived.\nStep 2. Use the rule: the earlier past event = Past Perfect = had + V3.\nStep 3. Write: carry → had carried." },
      10: { verb: "check", answers: ["will check", "'ll check", "are going to check", "'re going to check", "are checking", "'re checking", "will be checking", "'ll be checking"], topic: "Tenses", why: "Step 1. Spot the clue: \"Tomorrow\" is the future.\nStep 2. Use the rule: will + V1 (or be going to + V1).\nStep 3. Write: check → will check." }
    },
    distractors: ["paint", "sell"],
    phraseDistractors: ["a tall tree"]
  },
  {
    title: "Getting Ready for the School Fair",
    scene: "images/scenes/school-fair.webp", sceneAlt: "Students hanging posters and setting up stalls and prizes for a school fair",
    textType: "School newsletter article",
    paragraphs: [
      ["Our class stayed late on Friday ", 1, " finish the posters. ", 2, " everyone could see them, we hung them next to the school gate. Then it started to rain, ", 3, " we moved all the tables inside."],
      ["Last year, we ", 4, " carry everything by hand. This year, we ", 5, " pay for any tables, because the school lends them to us for free. Remember one rule on the day: you ", 6, " bring drinks into the hall."],
      ["", 7, " a big box, Ms Lee walked in and showed us where to put the prizes. ", 8, " by all the work, we sat down for a rest. ", 9, " about Saturday, nobody wanted to go home. I left at six, ", 10, " a poster in each hand."]
    ],
    blanks: {
      1: { answers: ["so as to"], topic: "So, so that, so as to", why: "Step 1. Spot the clue: finishing the posters was the aim, and a V1 verb (no \"to\") follows.\nStep 2. Use the rule: so as to + V1.\nStep 3. Write: so as to." },
      2: { answers: ["so that"], topic: "So, so that, so as to", why: "Step 1. Spot the clue: the aim opens the sentence, and a subject + verb follows (everyone could see).\nStep 2. Use the rule: so that + subject + verb.\nStep 3. Write: so that." },
      3: { answers: ["so"], topic: "So, so that, so as to", why: "Step 1. Spot the clue: moving the tables was the result of the rain.\nStep 2. Use the rule: comma + so + a clause = result.\nStep 3. Write: so." },
      4: { answers: ["had to", "needed to"], topic: "Must, have to, need to", why: "Step 1. Spot the clue: \"Last year\" is the past, and \"must\" has no past form.\nStep 2. Use the rule: had to / needed to.\nStep 3. Write: had to / needed to." },
      5: { answers: ["don't need to", "needn't", "don't have to", "won't need to", "won't have to"], topic: "Must, have to, need to", why: "Step 1. Spot the clue: the school lends the tables for free, so paying is not necessary.\nStep 2. Use the rule: not necessary = don't have to / don't need to / needn't + V1.\nStep 3. Write: don't have to / don't need to." },
      6: { answers: ["mustn't"], topic: "Must, have to, need to", why: "Step 1. Spot the clue: a rule that forbids something.\nStep 2. Use the rule: must not (mustn't) + V1.\nStep 3. Write: mustn't." },
      7: { verb: "carry", answers: ["Carrying"], topic: "Participles", why: "Step 1. Spot the clue: Ms Lee walked in and carried a big box at the same time.\nStep 2. Use the rule: the subject does the action = present participle = V-ing.\nStep 3. Write: carry → Carrying." },
      8: { verb: "tire", answers: ["Tired"], topic: "Participles", why: "Step 1. Spot the clue: \"by all the work\": the work tired us.\nStep 2. Use the rule: the action is done to us, or we feel it = past participle = V3.\nStep 3. Write: tire → Tired." },
      9: { verb: "excite", answers: ["Excited"], topic: "Participles", why: "Step 1. Spot the clue: Saturday excited us, so we feel it.\nStep 2. Use the rule: we feel it = past participle = V3.\nStep 3. Write: excite → Excited." },
      10: { verb: "hold", answers: ["holding"], topic: "Participles", why: "Step 1. Spot the clue: I left while I was holding a poster in each hand.\nStep 2. Use the rule: the subject does the action = present participle = V-ing.\nStep 3. Write: hold → holding." }
    },
    distractors: ["paint", "sell", "wash"]
  }
];
