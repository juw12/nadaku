# Changelog

Generated from `versions.json` by `scripts/make_changelog.py`. Do not edit by hand.

Built from the commit subjects and pull request titles of juw12/nadaku. It starts at v4, the first commit in the repository.

## v54 - 2026-12-12: HSK 6 and HSKK side by side (#45)

- Home, Practice and Exam now show Listening, Reading, Writing and HSKK together at level 6. Eleven short drills stay separate from saved mock exams.
- Listen with replay and transcripts, check answers with explanations, compare written drafts and practise speaking with a timer and four original story panels. Open answers are self-checked.

## v53 - 2026-12-12: Quick sprint and a simpler exam desk (#44)

- Home prioritizes unfinished sessions. Practice highlights skills and mistakes, Vocabulary has a shortcut to flashcards and word score, Exam groups reference materials, and Profile folds away advanced controls.
- Home and Practice open a five-word sprint. Recall meanings and Chinese words, hear each answer and see examples where available. Resume after leaving, or retry just the misses. First-try answers earn XP without changing the review schedule.
- The exam desk now shows one task at a time: Study, One section, Mock exam or Speaking. Switch without losing your selection of parts. Resume stays above all four.
- Clearer level choice, more room for the daily plan and larger controls on phones. Offline cache nadaku-core-v57.

## v52 - 2026-12-12: Grammar practice for HSK 6 (50 points, 148 questions) and dictation

- Asked for: only a name, 'HSK MAX - Học Tiếng Trung app'. Read as: compare that app with Nadaku and build what Nadaku lacks. Only the ideas of features were taken; nothing of its content was copied.
- The comparison: HSK MAX has mock tests, vocabulary with flashcards and stroke order, a speaking section, a study plan and a dark theme, which Nadaku has too. It also has grammar lessons with examples and exercises, and listening dictation, which Nadaku did not have. Both are added here.
- New page 'Grammar practice' (#exam/grammar, the chip 'HSK 6 grammar' on the Exam page and a button on the HSK 6 grammar list of the syllabus): the 50 grammar points of the HSK 6 syllabus (3.0), each with a short lesson: what the point means and two example sentences with translation that can be heard.
- 148 fill-in questions, two or three per point: one written for the point and one made from each example. A round of 10 takes the points you got wrong first, then the ones you have not tried, and asks a point with another question than last time. 'Practise this point' asks all questions of one point. The keys 1 to 4 and Enter work.
- After an answer: right or wrong, the full sentence to hear, the reason or the translation, and the way to the lesson. The list shows every point as right, wrong or not tried, and the count of points right. The marks sync with an account.
- New page 'Dictation' (#exam/dictation, a chip on the Exam page): listen to a sentence (normal or slow), type it in Chinese characters, and see which characters were missed, with pinyin and translation. Five sentences a round, HSK 1 to 6 (431 to 984 sentences per level, from the Tatoeba sentences the app already holds); sentences you have heard come back only after the others.
- Not built, and why: HSK MAX's AI marking of writing and speaking, AI assistant, ranking, community chat and photo dictionary need a server or a paid service; Nadaku has neither. Its 200+ mock tests and video lessons are its own content.
- Limits: the grammar explanations, examples and questions are Nadaku's own, written with AI and not checked by a teacher; the list of points is the official one. Grammar practice covers HSK 6 only. Dictation uses the device's Mandarin voice, not recordings of people, and needs a Chinese keyboard.
- Tests: 332 checks (8 new).

## v51 - 2026-12-12: The official HSK 3.0 sample papers inside Nadaku: the real paper, the real audio, an answer sheet and the official key

- Asked for: only a file, HSK3.0.zip (395 MB), the official sample pack of Chinese Testing International. Read as: use this pack inside Nadaku.
- New page 'Official sample papers' (#exam/official, a chip on the Exam page and a link in the papers card). Pick HSK3.0.zip once and Nadaku takes the 30 files out of it: the paper and the answer key of HSK 1 to HSK 7–9, the listening audio, and the speaking samples of HSK 3 to 6. Single PDF and MP3 files work too.
- Sitting a paper: the official PDF on one side, the official audio, an answer sheet with the same numbers as the paper (40, 60, 70, 70, 72, 82 and 91 questions) and a clock per section with the time of the cover page. The clock starts by itself when the audio starts. The sheet is saved as you answer and comes back after a reload.
- 'Finish and check' checks the sheet against the official key: the number right, a bar per section, every wrong or empty question with your answer and the key, and the paper next to its answer key. A written sentence that equals the reference is right by itself; one with other words is shown next to the reference with a button 'Count as right'. Essays and translations are shown without a mark.
- Speaking samples of HSK 3 to 6: the paper, the audio of the whole test with its pauses, the tasks and times of the cover page, and a recorder to hear yourself. HSK 7–9: the spoken questions 85 to 91 have their audio and the recorder.
- The files stay on the device (IndexedDB). They are not uploaded and not in this repository: the papers belong to CTI. The CTI server does not allow a page to fetch the ZIP, so it has to be picked once on each device. Results and unfinished sheets sync with the account.
- Found in the pack: the answer key of HSK 2 numbers its writing answers 54 to 63, the paper has 51 to 60. Nadaku uses the numbers of the paper.
- The pack prints no points per question, so the result is the number right, not an official score.
- The PDF viewer of Edge can need 20 seconds or more to start when the PC is busy; the frame stays grey until then. A link under the paper, 'Load it again', gives it a new start. The addresses of the files are kept while the files are on the device, because a viewer that starts late could not read an address that was already given back.
- 324 automated checks (9 new). Service worker cache nadaku-core-v55.

## v50 - 2026-12-12: My word score: how much of each HSK 3.0 word list you know, and the level that follows from it

- Asked for: judge which syllabus words I know and which I don't, score me, let me raise the score by checking the words that are unknown for me, and say what HSK level I am.
- New page 'My word score' (#exam/level, a chip on the Exam page and a link on the flashcards page). For each level from HSK 1 to HSK 7–9 it shows how many words of the syllabus list you marked 'know', how many 'don't know' and how many are not marked yet, with a bar, and two totals: HSK 1 to 6 (5,463 words) and all seven lists.
- The page says a vocabulary level in one line: the highest level where you know at least 80% of its words and of every level below it. It also says the level you would reach if the words not marked yet turned out to be known, and how many more words the next level needs.
- The flashcards have a new choice 'Not marked'. It shows only the words that have no mark yet, so the score goes up by checking exactly the words nobody has judged; 'Don't know only' stays for learning them. Each row of the score page has a button that opens these cards for that level.
- The 80% line is Nadaku's own rule of thumb for word knowledge. It is not an exam result: listening, reading, writing and speaking are not measured by it.
- 315 automated checks (4 new). Service worker cache nadaku-core-v54.

## v49 - 2026-12-12: The HSK 3.0 syllabus inside Nadaku: flashcards with know and don't know, every list of all seven levels, and the PDF library

- Asked for: three links and no words, chinesemocktest.com/resources (the PDFs), /flashcards/HSK6 and /syllabus/HSK6. Read as: put these three pages inside Nadaku.
- New page 'Syllabus flashcards' (#exam/cards, also a chip on the Exam page). It goes through the word list of a level one word at a time and asks 'Know' or 'Don't know'. A known word is not shown again, so you stop repeating what you already know. A word you don't know shows its pinyin and meaning before the next card. Four counts (don't know, know, not seen, total) and a bar show where you are.
- The cards can be 'To learn' (everything not marked as known), 'Don't know only' or 'All', in A to Z order or shuffled. A run ends with its result and offers the words still not known. Keys: Space shows the answer or goes on, left arrow or 1 = don't know, right arrow or 2 = know.
- 'My word list' is the list of the words you marked 'don't know'. One button makes those of them that are in Nadaku's decks due in your reviews; clearing the marks of a level takes two taps. The marks are saved with your progress and sync with it, per level from the device used last.
- New page 'HSK 3.0 syllabus' (#exam/syllabus), for HSK 1 to HSK 7–9, with five lists per level: words, characters, grammar, topics and tasks. HSK 6: 1,809 words, 413 characters, 50 grammar points, 68 topics, 97 tasks of 24 kinds. Words can be searched by characters, by pinyin with or without tones and by meaning, filtered (not in the decks, don't know, know, not marked), heard with a tap and marked in the list.
- Every word of HSK 1 to 6 has a meaning in Indonesian and English: 4,498 from Nadaku's decks, and 964 written for this version for the words the decks lack (706 of them at HSK 6), plus 68 where the decks have the word under another reading. HSK 7–9 (5,605 words) has a meaning for the 411 words the decks know; the others show word and pinyin.
- Characters: the list now tells the characters to recognise from those you must also write by hand, which carry the mark 写 and can be shown alone. HSK 6: 413 to recognise, 150 of them to write.
- Correction of v48: its character numbers were too high (for example 563 for HSK 6). The source table holds two lists one after the other, the characters to recognise and the handwriting characters, and v48 counted both. Compared character by character with the official syllabus of November 2025, the numbers are 246, 125, 284, 441, 431, 413 and 1,148 to recognise, with 100 (HSK 1 and 2 together), 150, 150, 150, 150 and 500 to write by hand.
- The resources page lists all 19 PDFs of chinesemocktest.com in one place (7 syllabuses, 7 printable mock exams, 5 course workbooks) and the official syllabus of November 2025 as one PDF, has a row for the handwriting characters, and leads to the flashcards and the lists of each level. The HSK 7–9 links to the site's word list and flashcards pointed at an address that does not exist and are corrected.
- Five misprints of the source are set right (the pinyin of 线上, 计划, 重量 and 学位, and 不客气 printed without its first character), and ten characters of HSK 6 printed without pinyin have it.
- Limits: the 964 new meanings and the 68 for other readings were written for Nadaku and not checked by a teacher. Most HSK 7–9 words have no meaning in Nadaku. Topics, tasks and grammar points are given in Chinese as the syllabus names them (areas and categories are translated; only the HSK 6 grammar has explanations), and the example sentences and the wording of the tasks stay in the syllabus PDF. The new words are in the syllabus flashcards and lists only: Nadaku's own decks, reviews and quizzes still follow the 2021 word list. The lists come from the level syllabuses compiled by chinesemocktest.com; only the character lists were compared with the official PDF one by one.
- 14 new checks (311 in all).

## v48 - 2026-12-12: Speaking for HSK 3 to 6 in the 3.0 format, preparation per item, a rating checklist, and a page with the syllabus and outside resources

- Asked for: continue all limits, then put chinesemocktest.com/exam/list infos like syllabus pdf, exam etc. inside Nadaku too, and find others on the internet.
- Limit 1 of v47, HSK 6 only. The speaking paper in the 3.0 format is now in for HSK 3, 4, 5 and 6, each after its own official sample paper. HSK 3: repeat 8 sentences (10 seconds each), say something about 5 single pictures (15 seconds each), answer 2 questions (1.5 minutes each), about 15 minutes. HSK 4: retell 2 short passages (40 seconds each), tell a story from three pictures (2 minutes), answer 2 questions (2 minutes each), about 20 minutes. HSK 5: as HSK 6, with three pictures instead of four. HSK 1 and 2 have no speaking paper in 3.0.
- Thirteen sets in all: A to C for HSK 3, 4 and 5 (new), A to D for HSK 6. Every item has a model answer in characters and pinyin and its meaning in Indonesian and English. The speaking card and the speaking course pick the paper of your own level; the HSKK (old) is still one switch away.
- The speaking course has lessons, sentences to keep ready, a worked example and a drill for every part of all four levels (twelve parts). The lesson on repeating a sentence (HSK 3) and the lesson on a single picture (HSK 3) are new.
- Limit 2, preparation. The preparation time now stands in front of the item it belongs to, as on the sample papers (for example 3 minutes before the picture story and 3.5 minutes before each question at HSK 6), instead of one block of 10 minutes at the start. HSK 3 has none before repeating and before the pictures.
- Limit 3, pictures. The line that said what the pictures show is folded away, so the story has to come from the pictures. HSK 4 and 5 get three numbered panels, HSK 6 four, HSK 3 single pictures. They are still simple icon drawings.
- Limit 4, points and rating. The sample papers print no points per part, so the 100 points are now split by answer time, the one thing the paper does print (HSK 3: 24, 22 and 54; HSK 4: 18, 27 and 55; HSK 5 and 6: 30, 20 and 50). After each recording a checklist of content and delivery suggests the rating; an answer that fills too little of its time is capped. A rating picked by hand still wins.
- Limit 5, pinyin. A second pass reads every line again with a plain dictionary and lists where it disagrees with Nadaku (92 places, all looked at), and every reading of the common characters with more than one reading was listed with its context and read through (138 character and reading pairs). Two wrong readings were found and corrected (只 as a measure word, 得 in 得不到).
- New page 'Syllabus + resources' on the Exam page (#exam/resources), per level from HSK 1 to HSK 7–9. The exam in numbers (items and minutes per section from the cover of the official sample paper, the speaking paper, pass mark). The syllabus in numbers: words, characters, grammar points, topics and tasks, with the topic areas, and for HSK 6 the list of its 50 grammar points.
- The same page compares Nadaku's decks with the syllabus word list of the level and lists the words that are not in Nadaku yet, with pinyin: 7 of HSK 1, 1 of HSK 2, 9 of HSK 3, 67 of HSK 4, 175 of HSK 5 and 706 of HSK 6.
- Links to chinesemocktest.com for each level: the syllabus PDF, the printable mock exam PDF, the online mock exams (65 exams, 4,870 questions on the whole site), the word list, the course workbook where there is one, the page with all PDFs and the podcast. Nadaku links to these files and copies none of them; only numbers were counted from the syllabus.
- Also on the page: the 2026 test dates with the next sitting marked (13 December 2026 is the first sitting in the 3.0 format worldwide), the official sources (chinesetest.cn level pages and registration, the official demo of the computer test, the CTI resource centre, the Grading Standards GF 0025-2021 from the Ministry of Education) and other sites (HSK Mock, the sample papers at the Groningen Confucius Institute, Chinese Copilot's numbers page, the complete-hsk-vocabulary word lists).
- Limits: the speaking items follow the official sample papers but are written for Nadaku; they are not official test items and were not checked by a teacher. The points per part are Nadaku's split by answer time, not an official scale, and the score is still built from your own ratings. The pictures are icon drawings. The retelling lesson is shared by HSK 5 and 6. The syllabus words that Nadaku lacks are listed, not yet added to the decks. The resources page needs a connection for its links; its numbers and dates were read on 12 December 2026 and the exam board's pages decide. The sample cover of HSK 7–9 counts 91 items and the level page of chinesetest.cn 98; the page says so. YouTube and Spotify links could not be opened from here and were left out.
- 14 new checks (297 in all).

## v47 - 2026-12-12: Speaking in the HSK 3.0 format for HSK 6, with a switch between the new format and the HSKK

- Asked for: make it the latest version, can pick if old or new, then open the new one for me. It followed the question: the speaking is also based on HSK 6 3.0, right.
- Why it was missing. The speaking mock and the speaking course (v10, v46) were built on the HSKK, the separate speaking test of HSK 2.0 with its grades Beginner, Intermediate and Advanced. In HSK 3.0 speaking is a paper of the level itself, and HSK 6 has other tasks than HSKK Advanced: no read-aloud, a story told from four pictures instead.
- New: HSK 6 speaking in the 3.0 format, after the official sample paper. Part 1, listen and retell: 2 passages, 1.5 minutes each. Part 2, tell a story from four pictures: 1 item, 2 minutes. Part 3, answer questions: 2 questions, 2.5 minutes each. 10 minutes of preparation, about 23 minutes in all.
- A switch 'HSK 3.0 (new) / HSKK (old)' on the speaking card of the Exam page and at the top of the speaking course. At HSK 6 the new format is shown first. The HSKK is still there with everything it had; each format remembers its own level and set.
- Four sets, A to D, written for the new format: 8 passages to retell, 4 picture stories and 8 questions, 20 items, each with a model answer in characters and pinyin and its meaning in Indonesian and English. None repeats an HSKK item.
- The mock runs the whole paper of a set: the four numbered pictures and both questions are on screen in the preparation time, each answer is recorded against its countdown, and the review shows the pictures and the model answers again.
- The speaking course has three lessons for this paper. The lesson for the picture story is new (one story from four pictures: situation, problem, action, result) with its own 10 sentences; the lessons for retelling and for the questions are written for the new lengths. There is a plan for the 10 minutes of preparation.
- A drill of one part takes the items you practised longest ago from all four sets, so four drills of the picture story are four different stories.
- The address of each page names the format, for example #exam/hskk-h6 for the mock and #exam/hskk-course/h6 for the course.
- Limits: the 3.0 speaking paper is in for HSK 6 only. HSK 3, 4 and 5 are not in yet (HSK 1 and 2 have no speaking test in 3.0); the HSKK stays for them. The items follow the format of the official sample paper but are written for Nadaku, are not official test items and were not checked by a teacher; the pinyin was made by a script and read through once. The four pictures are simple icon drawings with a line that says what they show, not a drawn picture story. The points per part are an estimate and the score is still your own rating.
- 7 new checks (283 in all).

## v46 - 2026-12-12: Speaking course: a lesson, a drill and tips for every part of the HSKK

- Asked for: also for speaking why no lesson, strategy course, tips etc, fix this.
- Why it was missing. The strategy course and the guide (v41, v42) were written for the written 3.0 paper only. The HSKK had the mock and one line of 'focus next' after it, and no page that teaches a part.
- New page 'Speaking course', opened from the HSKK card on the Exam page, for Beginner, Intermediate and Advanced. Three lessons per level, one for each part of the test: repeat, answer and open questions; repeat, picture and open questions; retell, read aloud and open questions.
- Every lesson says what the part asks, what the rater listens for, the steps to follow, the usual traps, how to pace the answer and what to practise at home.
- Every lesson has sentences to keep ready, 68 in all, with pinyin, Indonesian and English. The read-aloud lesson lists characters with two readings and the tone changes instead.
- Every lesson shows a worked example: an item of the test with a listen button and a model answer that stays folded until you open it.
- Every lesson ends with a recorded drill of that one part, with the real timing. You listen back and rate yourself; 60 % marks the lesson done. The drill takes the items you practised longest ago first, from Set A and Set B, so the same item does not come back twice in a row.
- Tips on the same page: a minute-by-minute plan for the preparation time of each level, 8 rules of the recording, 5 points for the exam day (with the three questions asked before part 1) and a 5-step practice routine.
- The review of the mock now has the tips of each part folded under its recording, and the result links to the lesson of your weakest part.
- The lesson marks and the record of practised items are saved with your progress and merged between devices when you have an account.
- Limits: no new speaking items were written, so the HSKK still has two sets, A and B, and the drills go round their items. The lessons are general method for a speaking test and not an official marking scheme. The score is still your own rating; the app does not judge pronunciation.
- 7 new checks (276 in all).

## v45 - 2026-12-12: No more repeats: a paper is drawn from what you have not answered yet, and a much bigger HSK 6 bank

- Asked for: why I still see repeated questions for HSK 3.0; fix this, make it many types so I do not keep repeating questions I already know the answer of.
- Why it happened. 'New questions every time' (v38) was off until you switched it on, so the Exam page kept giving the same fixed paper. With it on, a draw followed one counter and not what you had answered, a drill of one part moved every part on, and a right answer was not remembered. And the HSK 6 bank was thin: 256 questions against 82 in a paper, with gapped texts for 2 papers and writing tasks for 3.
- HSK 3.0, levels 1 to 6: new questions are now on from the start. The switch on the Exam page still turns the fixed paper back on.
- The app now remembers every bank question you answer and whether it was right. A paper, a section, parts you pick and a lesson drill take questions you have never answered first, then the ones you got wrong, and the ones you got right last, oldest first.
- Your earlier attempts and the mistake notebook are counted in once, so questions you answered before this version are already known. With an account the record is merged between your phone and your computer.
- A drill or a practice of one part draws only that part; the other parts keep their unseen questions for the next paper.
- The switch shows how many questions of the bank you have not answered yet, and how many you got right and wrong.
- HSK 6: 116 new questions, 372 in the bank (was 256). 16 short recordings, 6 talks with 20 questions, 3 interviews with 12, 6 word-gap texts with 30 gaps, 4 sentence-gap texts with 20, 4 long texts with 16, one practical letter and one essay. Every part of the paper now holds 3.8 to 6.8 papers.
- Measured at HSK 6, every question answered right: papers 1, 2 and 3 (246 questions) share no question, paper 4 repeats 4 (one long text), paper 5 repeats 54 of 82. Before, the third paper already repeated 10.
- Limits: HSK 1 to 5 got no new texts. Their first paper has no repeat, but from the second one 10 to 14 questions come back because some parts hold a single text (HSK 1 10 of 40, HSK 2 10 of 60, HSK 3 14 of 70, HSK 4 10 of 70, HSK 5 11 of 72). HSK 7–9 has one paper. The HSKK speaking mock still has two sets, A and B. Once a part has no unanswered question left, repeats cannot be avoided; the ones you got wrong come back first. The new texts are written for Nadaku, not taken from real papers, and no teacher has reviewed them.
- 6 new checks (269 in all).

## v44 - 2026-12-11: Answer book: the right answer is aligned like the other options

- Seen in the Windows app right after v43: in the answer book the text of the right option stood at the right edge of its row, away from its letter. It now starts next to the letter like the other options.
- Cause: the row used a class name that an older rule aligns to the right. The row has its own class now.
- The check of the answer book page also compares the alignment of the right option with a wrong one (263 checks, as before).

## v43 - 2026-12-11: An answer book: every question with its answer already written

- Asked for: a section with all the answers already written, to scroll through without trying to answer.
- New page 'Answer book' on the Exam tab (#exam/answers), linked from the row of links at the top and from the paper card. It lists every question of a paper with the answer open: the transcript of each recording with a listen button, the right option marked, the gaps of a text filled in, a model answer for each writing and translation task, the translation or gist and the reason for the key.
- All 24 papers are in it, 1,498 questions: the 3.0 paper of HSK 1 to HSK 7-9, the extra 3.0 texts, Set A and Set B. Buttons pick the level, the paper and one section. It opens on the paper picked on the Exam page (HSK 6 in the 3.0 format: 82 questions).
- Nothing on the page is asked, scored or saved: no attempt, no entry in the mistake notebook, no course mark. The review after an attempt, the notebook and the course stay as they were.
- Limits: a model answer is one good answer, not the only right one. The picture questions that 'New questions every time' builds from the sentence bank are not listed.
- 2 new checks (263 in all).

## v42 - 2026-12-11: The shortest and the complete way to your forecast, and listening without dead air

- Asked for: make it 10/10, the shortest way and the complete way; speaking and listening should not lag.
- The card 'Forecast of the real exam' now ends its to-do list with two ways. Shortest way: the lessons whose drills fill what each section still needs, with one button to the first of them (HSK 6 with no answers: lessons 1, 4, 7 and 8, 20 questions, 61 minutes). Complete way: the whole paper under the clock, with one button that starts it (HSK 6: 82 questions, 115 minutes). A finished way is ticked off, and the block goes away once a whole timed paper is in.
- Listening and the spoken HSKK prompts: measured in the Windows app, the voice left 0.8 s of silence after every line, the app waited another 0.45 s and the next line needed 0.1 to 0.5 s to start, so two speakers were 1.5 to 2.2 s apart. A line is now stopped shortly after its last word and the next one starts at once: 0.7 to 1.4 s from last word to next line in the same test, and a six-line dialogue took 21.6 s instead of 26.2 s.
- A recording starts 0.2 s after its question appears (was 0.5 s), and the Chinese voices are loaded silently on the first page of a listening section and of an HSKK paper, so the first line no longer waits about a second for its voice.
- Limits: the cut only happens for a voice whose silence the app has measured on this device, never for a line that ends in figures or Latin letters, and it leaves at least 0.2 s after the longest last word measured. The 0.1 to 0.5 s a voice needs to start belongs to the system voice and stays. Measured on one Windows PC with the Microsoft Huihui and Kangkang voices; on other devices lines end as before until the app has measured their voice.
- 5 new checks (261 in all).

## v41 - 2026-12-11: The forecast says what to answer to get your result

- Asked for: show me what I need to learn and answer to get my simulated result.
- The card 'Forecast of the real exam' now lists, for every section without enough answers, how many answers a total still needs and the lesson whose drill gives them, with a button that opens that lesson.
- HSK 6 with no answers yet: 5 answers in Listening (lesson 1, 8 questions, 6 minutes), 5 in Reading (lesson 4, 10 questions, 10 minutes) and 2 written tasks (lessons 7 and 8, 15 and 30 minutes). After that the card shows your total, the range and the 'Now' row.
- After one written task the button leads to the other task. A section drops off the list as soon as it has enough answers.
- Limits: four drills give a rough forecast only. A whole paper under the clock gives a much tighter one.
- 1 new check (256 in all).

## v40 - 2026-12-11: What you would score if you finish the HSK 3.0 strategy course

- Asked for: show the result of how I would score too if I complete the strategy course.
- The card 'Forecast of the real exam' (Exam page in the 3.0 format, and the course page) has a new table 'If you finish the course: your likely score'. It shows the score, the range 8 sittings of 10 fall in, and the chance of the 60 % line when every lesson is at least 60 %, 70 %, 80 % or 90 % right.
- The table is there before you answer anything. HSK 6 as an example: every lesson at 60 % (the course pass mark) gives about 181 of 300 and about an even chance of 180. At 70 % it is about 211 with a 9 in 10 chance, at 80 % about 243, at 90 % about 273.
- Once you have answers, the first row is 'Now'. A lesson that is below the figure is raised to it and a lesson already above it stays as it is, and each row says how many lessons are still below.
- So passing every drill at just 60 % is not a safe pass. Aim for 70 % or more in each lesson.
- Limits: the rows hold only if you reach that rate in the real exam, under the clock with no answers shown. A practice mark with the answers shown can be higher than the exam. The other limits of the forecast stay as they were.
- 1 new check (255 in all).

## v39 - 2026-12-10: A strategy course for HSK 3.0 at every level, and a forecast of your real exam result

- Asked for: HSK 3.0 must have a strategy course too, and from it a simulation of the end result in a real mock or the real test.
- New 'HSK 3.0 strategy course' (Exam page, 3.0 format, or the jump 'Kursus 3.0'), for HSK 1 to HSK 7–9: one lesson for every part of the 3.0 paper, 7 to 9 lessons per level.
- A lesson has three steps. The method: what the part asks, the steps, the traps and the pace. One or two worked examples from the paper, with the answer, the transcript and the reason folded shut until you tap. Then a drill of exactly that part.
- A drill uses new questions from the bank where the bank is bigger than the fixed paper (HSK 1 to 6), so the fixed paper stays unseen for a mock. 60 % or more passes the lesson. The course keeps your runs, best and last mark per lesson.
- New card 'Forecast of the real exam' on the Exam page (3.0 format) and in the course: the score you would most likely get if you sat the real paper today, the range it falls in 8 times out of 10, the chance of reaching the 60 % line, a bar per section, and the three lessons that cost you the most marks.
- How it is worked out: the exam is sat 2,000 times with your rate of right answers in each part. Only your first answer to a question counts. Practice counts half, because its answers are shown as you go. A question left blank under the clock is a lost mark.
- The forecast gives a total only when it has answers from every section (5 or more first answers; in writing, two written tasks). Until then it shows the sections it knows and a drill button for the others.
- Drills no longer push mocks out of your history: the app keeps the last 20 attempts of any kind and the last 6 full mocks.
- Limits: the forecast is an estimate from your answers in Nadaku, not a promise. Writing is marked by rules (length and points), so a human marker can give less. The recordings are text-to-speech, the real ones are faster and less clear. No pass marks are published for 3.0; 60 % stays a working line. Results in the 2.0 format are not counted. The lessons reuse the method text of the guide; they are shorter than the hand-written HSK 6 course of the 2.0 format.
- 6 new checks (254 in all).

## v38 - 2026-12-10: Pick or skip parts of a mock, a bigger 3.0 question bank, a guide to passing HSK 3.0

- Asked for: skip parts in a mock exam or do only some parts of it, many more different questions, and a guide to passing HSK 3.0 with the lessons inside.
- Exam page, every level and both formats: 'Choose the parts yourself' lists every part of the paper with a box. Tick what you want, then start it timed or as practice with the answers shown. The time follows the parts you pick.
- In a running mock: 'Skip this section' on the start page of a section, and 'Skip the rest of this part' in the answer sheet.
- A mock with parts left out is a partial mock. It is scored on what you sat, has no pass or fail, and stays out of the mock history, the readiness estimate and the best score.
- HSK 3.0, levels 1 to 6: a switch 'New questions every time'. The paper keeps the sections, parts and question counts of the 3.0 format, and each part is drawn from a bank. Every mock is the next draw.
- The bank holds the 3.0 paper, the parts of Set A and Set B with the same task, new texts, and at HSK 1 to 4 picture questions made from the sentence bank. Sizes: HSK 1 151 questions (the fixed paper has 40), HSK 2 251 (60), HSK 3 230 (70), HSK 4 246 (70), HSK 5 214 (72), HSK 6 256 (82).
- New texts written for the bank: 40 characters to write (HSK 2 and 3), two 80-character texts (HSK 4), two 200-character essays (HSK 5), and two word-gap texts, two practical texts and two essays (HSK 6).
- A wrong answer on a borrowed question goes into the mistake notebook under the paper it comes from. Questions made from the sentence bank are simple, are marked as made, and stay out of the notebook.
- New page 'How to pass HSK 3.0' (Exam page, 3.0 format), for HSK 1 to HSK 7–9: the paper in numbers and how many right answers the 60 % line needs, six rules of the format, a study loop, an exam-day list, and a lesson for every part of the paper (what it asks, steps, traps, time) with a button to practise just that part.
- Limits: HSK 7–9 has one paper, so no mixed paper there. Set A and Set B were written for the 2.0 paper and are used only where the task is the same. No pass marks are published for 3.0; 60 % stays a working line. Recordings are still text-to-speech.
- 9 new checks (248 in all).

## v37 - 2026-12-10: HSK 7 to 9 in the 3.0 format

- Asked for: make the HSK 3.0 mode for all HSK, also levels 7 to 9.
- Exam page: a new level, HSK 7–9, after HSK 6. It exists only in the 3.0 format, so there is no old paper and no format switch for it.
- The paper has the written parts of the official sample paper, written new for Nadaku: 84 questions in 173 minutes. Listening 40, Reading 40, Writing 2, Translation 2.
- Listening: news statements you mark √ (matches), × (does not match) or 〇 (not mentioned), then long recordings with heard questions and printed sentences where you type the missing words.
- Reading: long texts, paragraphs to put in order (one does not belong, one is already placed), and short answers of at most 10 characters that you type.
- Writing: describe a chart in 200 characters or more, then an essay of 600 or more. Translation: two texts from Indonesian or English into Chinese.
- Not in this mock: the 7 oral questions of the real paper (oral translation and speaking). Use the advanced HSKK mock and the official sample for those.
- Typed answers are marked by key words. Writing and translation get an estimate from length and frame, with a model answer to compare.
- The score is out of 400 with 240 as a working line. The real test has five skills and gives level 7, 8 or 9 by score.
- In section practice, 'Play again' on a question in the middle of a recording now replays the whole recording.
- 5 new checks (239 in all).

## v36 - 2026-12-10: HSK 3.0 format for HSK 1 to 5

- Asked for: make the HSK 3.0 mode for every HSK level, not only HSK 6.
- Exam page, HSK 1 to 5: the switch 'HSK 2.0 (old)' / 'HSK 3.0 (new)' is now on every level. The old papers (Set A, Set B) and your history stay as they are.
- Each 3.0 paper follows that level's official sample paper and is written new for Nadaku: HSK 1 40 questions in 32 minutes, HSK 2 60 in 52, HSK 3 70 in 73, HSK 4 70 in 75, HSK 5 72 in 100.
- HSK 1 and 2 show pinyin above the characters, as the real paper does. From HSK 3 there is no pinyin.
- Writing starts at HSK 2: pick the missing part of a character and write characters from pinyin. HSK 3 adds a sentence for a picture, HSK 4 a short text of 80 characters, HSK 5 a story from four pictures (100 characters) and a topic essay (200).
- New reading tasks: HSK 4 has sentences to put into gaps, HSK 5 has five paragraphs to put in order.
- Recordings play twice at HSK 1 to 3 and once at HSK 4 and 5.
- A short list on the page says what is different from the old paper at that level.
- No pass marks are published for the 3.0 papers yet. Nadaku uses 60 % as a working line and says so.
- 4 new checks (234 in all).

## v35 - 2026-12-10: The official HSK 3.0 samples, file by file

- Asked for: see if bit.ly/ContohSoalHSKdanHSKK has anything to add.
- That folder is the official HSK 3.0 sample set, sorted by level: for HSK 1 to 6 a sample paper, its listening audio and its answer key, and for HSK 3 to 6 a speaking sample with its audio (26 files). The HSK 6 key there has the same 80 answers as CTI's own.
- Exam page, HSK 6 in the 3.0 format: 'Official sample papers' now opens five files directly: the HSK 6 sample paper, its listening audio with the real exam voices, the answer key, the HSK 6 speaking sample and its audio. No 395 MB download needed.
- Every level, 2.0 format: one new link to that level's own 3.0 sample folder.
- The link to the whole folder used to be called a 'community link'. It now says what it is.
- The files are on Google Drive. Nadaku only links to them and copies nothing.
- 1 new check (230 in all).

## v34 - 2026-12-10: HSK 3.0 format for HSK 6, next to the old one

- Asked for: simulate how the new HSK 3.0 exam tests, keep the old format, and let me pick the mode.
- Exam page, HSK 6: a new switch 'HSK 2.0 (old)' / 'HSK 3.0 (new)'. Nothing of the old format is removed: Set A, Set B, the HSK 6 course and your history are as before.
- The HSK 3.0 paper follows the official CTI level 6 sample paper: 82 questions, 115 minutes, each recording played once. Listening 40 questions in 30 minutes, Reading 40 in 40, Writing 45 minutes.
- Listening part 1 has no question: you pick the statement that matches the recording. Parts 2 and 3 play one recording for 3-4 questions, the last three being interviews.
- Reading part 2 is the new sentence-gap task: six sentences for five gaps, so one is left over. The faulty-sentence (语病) part is gone.
- Writing is two tasks: a practical text of at least 150 characters and a topic essay of at least 300. The 400-character summary is gone. Each task shows a model answer; the score is an estimate from length and frame only.
- A short guide on the page says what changed and how to split the time. Links open the real CTI computer-test trial, the official sample papers with audio, and another free mock.
- History, readiness and the mistake notebook are counted apart for each format. CTI has published no pass mark for HSK 3.0, so 180 of 300 is used as a working line.
- The items are original practice items, not real exam items, and the audio is your device's Mandarin voice.
- 4 new checks (229 in all).

## v33 - 2026-12-10: Switch the clock on or off

- Asked for: make it possible to turn the timer on or off.
- Tap the clock in a drill, in 'Practise one section' or in the vocabulary quiz to switch it off; it then reads 'Clock off'. Tap it again to switch it back on.
- The same switch is in Profile under Learning: 'Clock in drills and practice tests'. The choice is saved with your progress, so it follows your account to the phone.
- While the clock is off a drill counts no time, and its result has no time line.
- The full mock exam and the HSKK speaking mock always keep their countdown, as in the real exam.
- 2 new checks (225 in all).

## v32 - 2026-12-10: A clock in every drill and practice test

- Asked for: add a timer in the practice and in all tests too.
- Every drill of the HSK 6 course (the starting test, the lesson drills and 'New questions every round') now shows a clock next to the question count. It counts down the time the real exam leaves for that kind of question, using the figures of the lesson notes: 15 seconds for one sentence, 40 for a four-sentence 语病 question, 20 for one blank and 45 for several blanks, 48 per blank of 选句填空 (4 minutes for five), 75 per question on a passage, 15 after a recording, and writing at the exam rate of 35 minutes per 400 characters.
- At zero the clock turns red and counts up (+0:07). It never ends the question: it is practice. It stops when you press Check and starts fresh on the next question. For listening it starts when the recording ends.
- The result of a drill now has one more line: time used, time at exam pace, and how many questions went over.
- 'Practise one section' on the Exam tab keeps no time limit, but its clock now shows your time against the exam time of the section (for example 12:30 / 50:00) and turns red past it.
- The 10-question vocabulary quiz now shows a running clock, and its result shows the time and the seconds per question.
- The full mock exam and the HSKK speaking mock already had their countdowns; they are unchanged.
- 3 new checks (223 in all).

## v31 - 2026-12-10: Shuffled drills, more 语病 sentences, word choice every round

- Asked for: shuffle the questions so they do not repeat, and more of them.
- The fixed drills of the HSK 6 course with separate questions (lessons 1, 2, 3, the first drill of lesson 6, lesson 7 and the listening sets of lesson 7b) now start in a new order every run, never in the order of the run before. Questions on the same audio stay together. Drills that follow one text, a summary or the starting test keep their order. The answer choices A to D are not moved, because the explanations name the letters.
- More 语病 sentences for 'New questions every round' in lessons 1 and 2: 49 fault patterns (was 36), 2,794 faulty and 4,310 correct, 7,104 different sentences in all (was 4,798). Counted: with lesson 1 alone the first sentence comes back in round 398 (was 163), with lesson 2 alone in round 130 (was 51), with both in turn in round 206.
- 13 new fault patterns: 随着……使, 经过……使, 家乡是……人, 只有……就 and 只要……才, 无论……很, 比……很, a length of time after the object, an adverb after 被, 是否……吗, 目的是为了, 之所以……的缘故, 大约……整整, and 好坏 with a one-sided second half.
- New: lesson 3 (Reading part 2, choosing words) has its own 'New questions every round' card. A round is 5 sentences with one blank and four look-alike words, such as 改善 / 改进 / 改正 / 改编. The answer explains when each of the four words is used. There are 228 questions in 19 word groups; a question comes back in round 46 at the earliest. The exam asks 3 to 5 blanks at once, this practice asks one.
- Still fixed sets: listening, reading passages and writing. Large, not endless: every number above is a counted total.
- The sentences, word notes and keys were written and checked by the assistant, not by a teacher. The local test run was skipped because the PC was over its load limit. The checks ran on GitHub.
- 220 checks, cache v35. PR #22.

## v30 - 2026-12-10: New 语病 questions in every round

- Asked for: the questions keep repeating, make it endless. The drills of the HSK 6 course are small fixed sets, so a second go showed the same sentences.
- Lessons 1 and 2 (Reading part 1, the faulty sentence) now have a card 'New questions every round'. Lesson 1 gives 8 sentences to judge right or wrong, lesson 2 gives 5 questions in exam format: four sentences, pick the faulty one.
- The sentences are built in the app from 36 fault patterns: 1,961 faulty and 2,837 correct, 4,798 different sentences in all. That is a large number, not an endless one. Counted: 80 rounds in a row, lesson 1 and lesson 2 in turn, brought no sentence back. With lesson 1 alone the first sentence comes back in round 163. With lesson 2 alone it is round 51, because each question there uses three correct sentences.
- Each answer shows the fault type, the corrected sentence and the reason. 'Retry the missed ones' brings back the same round, also after a restart. These rounds do not count towards finishing a lesson. How far you are is saved with the account, so a second device carries on and does not start over.
- Not in this version: new questions every round for the other exam parts (word choice, listening, reading passages, writing). Their answer keys need a second check before they can be built by rule. The fixed drills are unchanged and still repeat.
- The sentences and keys were written and checked by the assistant against the standard HSK 6 fault types, not by a teacher. The local test run was skipped because the PC was over its load limit. The checks ran on GitHub.
- 217 checks, cache v34. PR #21.

## v29 - 2026-12-09: A slow start says which file it waited in

- Seen in the installed Windows app with v28, window in front the whole time: a page load of 341.9 seconds. Every file was in after 12.8 seconds. The first read of the saved data, now timed where it happens, took 0 seconds, and the app's own script 20 milliseconds. So the saved data and the app's own script are ruled out for that load.
- The 329 seconds in between passed in the eleven files that run before them: the word lists, the sentences, the exam and course pages. Which one was not known.
- Each of those files now notes when it had run. A kept start names the one that took longest, counted from the moment that file had arrived and the file above it was done. It is listed under Profile, Version history, Start-up times on this device.
- This version only measures. It does not make a start faster.
- 214 checks, cache v33. PR #20.

## v28 - 2026-12-09: The first read of the saved data is timed where it happens

- A correction to v25 and v26. They said a slow start had read the saved data in 0 seconds, so the saved data was not the wait. That figure was the second read. The first read is one script earlier, in the account file, and it was not timed. The saved data is therefore not ruled out.
- Seen in the installed Windows app with v26: a start of 687.9 seconds. The app's own script began 187 seconds after the last file had arrived and was done 15 milliseconds later. So the app's own script is not the wait; it is in what runs before it: the word lists, or that first read.
- Each kept start now says when the word lists were done and how long both reads of the saved data took, the first one included.
- Also seen: the page had loaded v26 from the network, and five minutes later, when the offline files became v26 too, it loaded a second time for nothing. A page that already runs the newest version now stays as it is.
- Also seen: while the window was minimized, the page's files did not finish arriving; they were in 3 seconds after the window was shown again.
- 213 checks, cache v32. PR #19.

## v27 - 2026-12-09: Sign in on your phone with a code, no password

- A device that is signed in now has "Sign in on another device" in Profile, Account. It shows a 6-digit code. On the other device: Profile, "Sign in with a code", the username and the code. It is then signed in with the same progress, and no password is asked.
- Why: no device keeps the password and the server keeps only a scrambled copy, so a forgotten password could not be read back from the PC that was still signed in. Until now the only way onto a second device was the password or the recovery code.
- The code works for 10 minutes and once. A new code replaces the one before it, a password change cancels it, and after 5 wrong tries the name waits 15 minutes.
- 212 checks, 26 server checks, 16 two-device checks in real browser windows. Cache v31. PR #18.

## v26 - 2026-12-09: A slow start says which part was slow

- Seen in the installed Windows app 1.0.4, started a minute after it had been stopped: the window itself needed 150 seconds to appear, then "Loading Nadaku..." stayed until the page was there at 316 seconds. No empty window any more, but a very slow start.
- What that start recorded: first file in after 3.3 seconds, last file in after 5.6 seconds, saved data read in 0 seconds, page shown after 164.7 seconds. So the time did not go to the network, the offline copy or the saved data. It went after the files and before the first page.
- Each kept start now also says when the page drew its first words and when the app's own script began to run, so the next slow start shows whether the wait is in the word lists or in the app itself.
- 210 checks, cache v30. PR #17.

## v25 - 2026-12-09: The loading line stays until the page is there

- Windows app 1.0.4: "Loading Nadaku..." now stays until the page has drawn its own first words. Measured in the installed app 1.0.3: the line showed after 5 seconds, was taken away at 10 seconds when the page's files started to arrive, and the window was then empty until 40 seconds.
- Each kept start now also says when the page's first file and its last file had arrived. The slow start above took 34.2 seconds with 0 seconds spent reading the saved data, so the wait was for the files; the next slow start will say which part.
- Checked with a copy of the site whose style sheet arrives 12 seconds late, and one whose main script arrives 10 seconds late: the line stayed until the page's own words both times.
- 210 checks, cache v29. PR #16.

## v24 - 2026-12-09: Words in the Windows window from the first second

- Windows app 1.0.3: the window says "Loading Nadaku..." from the moment it opens. Measured before: the window was on screen after 2 seconds but stayed empty until 10 seconds, the time the browser part needs to start on a busy PC.
- The window opens in the colour the page had last time, so a dark page no longer starts as a white window.
- A page that stays open now asks for a new version each time it is shown again, at most every ten minutes. Before, the Windows app (which keeps its page for 15 minutes after closing) and an installed app left in the background on a phone only looked on a full restart.
- Every start is kept on the device, the last ten: how long until the first page showed and how long reading the saved data took. The list is under the version history. A slow start can now be looked up afterwards instead of guessed.
- 210 checks, cache v28. PR #15.

## v23 - 2026-12-09: One count of lessons done on Home

- Seen in the installed Windows app: Home showed two different totals at once. The Continue card said "3 of 10 lessons done" while the first plan step said "Lessons done: 2 of 8", because the plan counted only the eight exam-part lessons.
- The plan step now counts like the Continue card and the course list: every course lesson. Both places show the same numbers.
- 208 checks, cache v27. PR #14.

## v22 - 2026-12-09: Open Nadaku again at once on Windows

- Found by measuring the Windows app: opened again within a few minutes of being closed, the window stayed blank for 3 to 6 minutes. Every file had arrived in 3 to 8 seconds; the page was waiting for the first read of its saved data, which got no answer while the PC was still busy with the data of the run that had just ended. Seen in 3 of 4 measured quick reopenings on one busy office PC.
- Windows app 1.0.2: closing the window now only hides it for 15 minutes, so opening Nadaku again shows the same page at once and that wait cannot happen. After 15 minutes unopened it exits for real. Sound stops when the window is closed. Sign-out, shutdown and the installer still close it at once.
- If the wait does happen (a real exit, then a new start soon after), the window is no longer blank: the loading words are drawn before the saved data is read, and after 8 seconds a second line says what the wait is. That line appears even while the page is stuck.
- The first read of the saved data is now timed, so the next slow start can be measured instead of guessed.
- Not known: what on that PC keeps the saved data busy after closing. 207 checks, cache v26. PR #13.

## v21 - 2026-12-09: The app no longer waits for a stuck offline store

- Start-up fix. Measured in the Windows app: the browser's offline store stopped answering, the app waited for it, and the window stayed blank for 5.5 minutes while the internet had every file in 3 seconds. Now a look-up that has no answer after 2 seconds goes to the internet instead.
- Offline use is unchanged: with no internet the app still waits for the offline store.
- A new version installs and takes over even when the offline store does not answer, so this fix reaches a device that is already stuck. A file missing from the store is saved the next time it is fetched.
- Home's plan and the course's Continue button now name the same lesson: the one you opened last if it is unfinished, otherwise the next unfinished one. Before, Home could say lesson 2 while the course said lesson 5.
- Why the offline store stopped answering on that PC is not known. 206 checks, cache v25. PR #12.

## v20 - 2026-12-09: Nada leads you to the next HSK 6 lesson

- At HSK 6, Nada's daily plan now has a lesson step: the next unfinished exam-part lesson, named with its number and exam part (for example 'Lesson 1: Reading part 1'). It opens the lesson directly.
- One finished drill of the lesson ticks the step for the day. The typed starting test is never put in the plan.
- With an exam date set, the lesson comes before the practice of your weakest part. There is no lesson on a full-mock day or on the day before the exam.
- On the Exam page the 'Lesson + examples' button of that lesson is the filled one while it is Nada's next step.
- Asked for by all three council judges of v19. 204 checks, cache v24. PR #11.

## v19 - 2026-12-09: A lesson and solved examples for every HSK 6 part

- Every part of the HSK 6 paper now has a lesson: listening parts 1 to 3, reading parts 1 to 4 and writing. A new lesson covers listening parts 2 and 3 (interviews and long passages).
- Each lesson has worked examples in exam format: read the question, try it in your head, then press 'Show the answer and the thinking' for the key and the steps that lead to it. 11 examples in all.
- Writing: a full-size example (a story of about 930 characters with a model summary of about 390), showing what was kept, what was cut and where the title comes from.
- Writing without typing: two new tap-only drills (what goes into the summary, how to build it). The typing drills are now optional, so both writing lessons can be finished by tapping. The real exam still asks for about 400 written characters.
- On the Exam page for HSK 6 the course card sits right under the readiness card, with a 'Lesson + examples' link for listening, reading and writing.
- In a drill with several questions on one audio, the audio text is held back until the last question.
- 203 checks, cache v23. PR #10.

## v18 - 2026-12-08: Nada's plan is built for your exam

- With an exam date set in Profile, Nada's daily plan changes: it starts with the cards that are due, then a redo of your missed exam questions, then practice of your weakest part (taken from your last three full mocks).
- New words follow the pace your exam date asks for, in steps of 5 and never more than 30 a day; the plan says so when the date asks for more than that.
- A full mock comes up every 14 days, every 7 days in the last 60 days and every 3 days in the last two weeks; none on the day before the exam, and only due cards on exam day.
- The Exam page has one filled button, the one Nada's next step points at: the mistake notebook, the part to practise, or 'Start full mock' when a mock is due.
- Without an exam date the plan is as before, plus the redo step while the mistake notebook has questions.
- 195 checks, cache v22. PR #9.

## v17 - 2026-12-08: No blank start, and updates apply themselves

- The app shows 'Loading Nadaku' while it starts, and a Reload button if the start takes longer than 8 seconds, in place of an empty page.
- A new version now applies itself: the page reloads once on Home or the Practice list, never in the middle of an exam, a lesson or a form. Before, the app had to be opened twice.
- A new offline cache is filled straight from the server, so it cannot keep an old copy of a file.
- 190 checks, cache v21. PR #8.

## v16 - 2026-12-08: Mistake notebook, readiness card and exam date

- Mistake notebook (Exam, also on the Practice list): every question answered wrong in a mock exam or in section practice is saved by itself, with your answer, the key and the explanation.
- Redo from the notebook: up to 20 questions at a time, the most missed first; a question leaves the list after two right answers. The notebook shows your weakest question types and is synced with your account.
- Readiness card on the Exam page: the average of your last three full mocks against the pass line, your weakest section with a practise button, and the questions still to fix.
- Exam date in Profile: Home and the Exam page show the days left and how many new words a day finish the level's list in time.
- The hidden skip link now follows the chosen language.
- The self-tests run on GitHub's machines on every pull request. 188 checks, cache v20. PR #7.

## v15 - 2026-12-08: Continue strip, a true sync line and this version history

- Home and Practice show a 'Continue where you stopped' strip: the next HSK 6 course lesson, and a mock exam left half-way, each one press away.
- Practice lists the HSK 6 strategy course for HSK 6 learners.
- The '100% offline' line now says where progress lives: the account name when signed in, or a sign-in link when not.
- Version history page in Profile, read from versions.json; CHANGELOG.md is generated from the same file.
- 181 checks, cache v19. PR #6.

## v14 - 2026-12-08: Five-place menu and a desktop start-up fix

- Five places in the menu: Beranda, Kosakata, Latihan, Ujian, Profil.
- New Practice page and a Profile page in titled groups; jump links on the exam page.
- Desktop app starts behind office proxies.
- PR #5.

## v13 - 2026-12-08: Optional accounts and progress sync between devices

- Optional account; progress syncs between devices.
- PR #4.

## v12.1 - 2026-12-08: Course link keeps its lesson on a new device

- A course link opened on a new device keeps its lesson after the level choice.
- 137 checks, cache v16. PR #3.

## v12 - 2026-12-08: HSK 6 strategy course

- 9 lessons and 61 drill items.
- Summary drill with a key-point checklist.
- PR #2.

## v11.2 apps - 2026-11-22: Nadaku for Windows, Mac and Android

- The web app in its own window, built and opened on each system before it is published.
- PR #1.

## v11.2 - 2026-11-13: Full-app simulation fixes

- Writing tasks need a real attempt: a 1-character essay no longer scores.
- Listening fills characters without their own word from native syllable recordings (coverage 99.0% to 99.7%, HSK 1-2 100%).
- The Write screen's watch-mode timer no longer throws after leaving the screen; async microphone and recording callbacks guarded.
- 126 tests.

## v11.1 - 2026-11-13: Smooth HSK listening audio without a Chinese voice

- Recorded words decoded in parallel, silence trimmed, played gapless on one Web Audio timeline (a 7-word line 19.2 s to 5.8 s).
- Waits for Chrome's voice list before falling back.
- 124 tests.

## v11 - 2026-11-09: Paket B: a second original paper per level

- 481 written HSK 1-6 items and 47 HSKK items.
- A/B pickers.
- 121 checks.

## v10.1 - 2026-11-09: Links to official HSK and HSKK sample papers

- Official sample papers (CTI, Confucius Institutes, community collection) linked in the exam tab.
- 117 tests.

## v10 - 2026-11-09: HSKK speaking mock and a calmer review

- HSKK speaking mock for all 3 levels.
- Calmer review and result screens.
- 44 px tap targets in compact segments, more room above 'Done, next' while recording.

## v9 - 2026-11-09: Nada on steamer paper, one accent

- Nada sits on steamer paper; one accent colour.
- The plan drives every hub.

## v8.1 - 2026-11-08: Nada guide polish

- The next step is shown once: queue row 1 is the primary button.
- The pill tucks on scroll and steps aside when the screen already offers the step; vocab fills only the next-step tile.
- Winking encourage face, joined stats footer, exam 'Nilai maks'.
- 102 tests.

## v8 - 2026-11-08: Nada study guide

- Bakpao mascot and a rule-based offline daily queue with the next step and its reason.
- Session hand-off strips, floating guide sheet, all-done state.
- Calmer home and a 2-column desktop layout.
- 96 tests.

## v7 - 2026-11-08: HSK 1-6 mock exam in the HSK 2.0 paper format

- 481 solver-verified items, timed sections, review.
- UI polish.

## v6 - 2026-11-07: Design pass and Indonesian for every example

- Practice paper look, no emoji, line icons, bundled fonts, desktop layout.
- Indonesian for every example (human and machine translated); 471 HSK 4-6 gloss fixes.
- Pilot kit; 83 tests.

## v5 - 2026-11-07: Tatoeba examples and the Nada mascot

- Tatoeba examples for 3,728 words (CC BY 2.0 FR); 16 reading fixes.
- Nada mascot; tone-practice CSV.
- 80 tests.

## v4 - 2026-11-07: First public version

- HSK 1-6 Mandarin PWA for Indonesian speakers.
- Personal FSRS, native-template Tone Mirror, sandhi, Indonesian bridge, dark theme.
