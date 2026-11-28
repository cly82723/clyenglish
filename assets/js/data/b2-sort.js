/* CLY English: Part B2 point-sort sets for Skill 2 (b2-sort.js draws them).
   Each set is a short, original Data File in the style of the exam, written by CLY: it is not an HKEAA paper. The
   student reads one task line and taps every item that is a content point for that task. Distractors are true and
   sound useful, but no part of the task line asks for them, which is how the real Data File tests reading.
   To add a set: keep 8 to 10 items, at least 4 points and at least 3 distractors, and a "why" for every item. */
window.CLY_B2_SORT = [
  {
    id: "library-move",
    title: "The library moves upstairs",
    situation: "You are Sam Ho, Head Prefect at Lok Fu Secondary School. The librarian, Ms Chan, has asked you to write to all students.",
    task: "Write an email to all students telling them what they need to know while the library is closed for renovation.",
    items: [
      { source: "Ms Chan's email", text: "The library will be closed from 3 to 28 March.", point: true, why: "Students need the dates before anything else." },
      { source: "Ms Chan's email", text: "A small reading room will open in Room 402 during the closure.", point: true, why: "It tells students where they can still go." },
      { source: "Notice from the school office", text: "Room 402 opens 7:45–8:15 a.m. and at lunchtime.", point: true, why: "Opening times are practical information for students." },
      { source: "Ms Chan's email", text: "Students may borrow up to five books before 2 March, due back on 4 April.", point: true, why: "A change to borrowing rules affects every student." },
      { source: "Renovation plan", text: "The new library will have a quiet study zone and twelve new computers.", point: true, why: "Something to look forward to: it gives the email a positive close." },
      { source: "Budget summary", text: "The renovation will cost HK$1.8 million, paid by the Parent-Teacher Association.", point: false, why: "Accurate, but the email is about what students need to do, not the cost." },
      { source: "Renovation plan", text: "The contractor is Wing Fat Building Ltd.", point: false, why: "Students do not need the contractor's name." },
      { source: "School history page", text: "The library first opened in 1982 with 3,000 books.", point: false, why: "Interesting history, but no part of the task asks for it." },
      { source: "Minutes of staff meeting", text: "Some teachers are worried about noise during exam revision.", point: false, why: "An internal staff concern, not something students need to know." }
    ]
  },
  {
    id: "cup-scheme",
    title: "Bring your own cup",
    situation: "You work in the marketing team at Bean There, a Hong Kong coffee chain. Your manager, Mr Lau, wants customers to hear about a new scheme.",
    task: "Write a social media post encouraging customers to join the new Bring Your Own Cup scheme.",
    items: [
      { source: "Mr Lau's email", text: "Customers who bring their own cup get HK$3 off any drink.", point: true, why: "The main reason a customer would join." },
      { source: "Mr Lau's email", text: "The scheme starts on 1 June at all 24 branches.", point: true, why: "When and where: customers need both." },
      { source: "Product sheet", text: "Customers without a cup can borrow a steel cup for a HK$20 deposit, refunded when it is returned.", point: true, why: "Removes the excuse 'I don't have a cup'." },
      { source: "Survey of customers", text: "68% of our customers say they would reuse a cup if it were easier.", point: true, why: "Persuasive: it tells readers that people like them want this." },
      { source: "Product sheet", text: "Each paper cup we stop using saves about 11 grams of waste.", point: true, why: "A concrete benefit that makes the post persuasive." },
      { source: "Supplier invoice", text: "Each steel cup costs the company HK$9.40.", point: false, why: "An internal cost: customers do not need it, and it does not persuade them." },
      { source: "Staff memo", text: "Baristas will be trained in washing borrowed cups on 25 May.", point: false, why: "Staff information, not for a customer post." },
      { source: "Sales report", text: "Sales rose 4% in the last quarter.", point: false, why: "True, but nothing to do with the scheme." },
      { source: "Mr Lau's email", text: "The Tsim Sha Tsui branch manager disagreed with the start date.", point: false, why: "An internal disagreement should never appear in a public post." }
    ]
  },
  {
    id: "camp-safety",
    title: "A parent asks about safety",
    situation: "You are the programme officer at Harbour Youth Centre. A parent, Mrs Wong, has emailed to ask whether the summer kayaking camp is safe for her 12-year-old son.",
    task: "Write a reply to Mrs Wong answering her question about safety at the summer kayaking camp.",
    items: [
      { source: "Camp handbook", text: "All coaches hold a recognised first-aid certificate.", point: true, why: "Answers her question directly." },
      { source: "Camp handbook", text: "There is one coach for every eight children on the water.", point: true, why: "A ratio is clear evidence of supervision." },
      { source: "Camp handbook", text: "Every child wears a life jacket at all times on the water.", point: true, why: "The most basic safety rule, and the one a parent will look for." },
      { source: "Insurance letter", text: "All participants are covered by accident insurance during the camp.", point: true, why: "Reassures her about what happens if something goes wrong." },
      { source: "Camp handbook", text: "Children are only released to an adult named on the form.", point: true, why: "Pick-up safety is part of keeping a child safe." },
      { source: "Marketing plan", text: "The camp will be advertised on three bus routes in July.", point: false, why: "Nothing to do with her question." },
      { source: "Staff email", text: "We are still recruiting two more assistant coaches.", point: false, why: "True, but mentioning it would worry her and does not answer her question." },
      { source: "Booking record", text: "Last year, 340 children applied for 120 places.", point: false, why: "Shows the camp is popular, not that it is safe." },
      { source: "Venue email", text: "The Stanley pier booking was moved from Monday to Tuesday.", point: false, why: "An internal arrangement she did not ask about." }
    ]
  },
  {
    id: "power-cut",
    title: "A power cut at the hotel",
    situation: "You are the duty manager at the Victoria Garden Hotel. The general manager, Ms Ng, needs a record of last night's power cut.",
    task: "Write an incident report for Ms Ng on the power cut, including what happened, how staff responded and what should be done next.",
    items: [
      { source: "Night log", text: "Power failed on floors 10–18 from 11:40 p.m. to 1:15 a.m.", point: true, why: "What happened, when and where: the core of an incident report." },
      { source: "Engineer's note", text: "The cause was a faulty switch in the main electrical room.", point: true, why: "A report must give the cause." },
      { source: "Night log", text: "Four guests were trapped in a lift for 25 minutes before engineers freed them.", point: true, why: "The most serious effect, so the report must include it." },
      { source: "Night log", text: "Staff handed out torches and bottled water to every affected room.", point: true, why: "How staff responded is part of the task line." },
      { source: "Engineer's note", text: "All switches of the same model should be checked within a week.", point: true, why: "What should be done next: the third part of the task." },
      { source: "Guest review", text: "A guest praised the breakfast buffet the next morning.", point: false, why: "A pleasant review, but not about the incident." },
      { source: "Staff noticeboard", text: "The lobby will be repainted in October.", point: false, why: "Unrelated hotel news." },
      { source: "Night log", text: "The night receptionist started her shift ten minutes late.", point: false, why: "Happened that night, but it had no effect on the incident." }
    ]
  }
];
