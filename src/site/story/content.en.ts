// 剧情正文英文覆盖层：按「章节 id → 场景 id / beat id」局部覆盖中文台本
// （src/site/story/chapters/*.ts）。中文是唯一事实源，这里只放已翻译并审校的字段，
// 缺省字段自动回退中文原文。界面按钮 / 标签 / 说话人名在 src/site/i18n.ts 的 EN_UI。
//
// 新增章节：在 EN_STORY_CHAPTERS 下加一个与 chapter.id 同名的条目；
// 场景用 scene.id 作 key，台词用 beat.id 作 key。

export interface StorySceneInsertEn {
  alt?: string
  kicker?: string
  lines?: Record<string, string>
}

export interface StorySceneEn {
  label?: string
  time?: string
  inserts?: Record<string, StorySceneInsertEn>
}

export interface StoryBeatEn {
  /** line beat 的正文 */
  text?: string
  /** choice beat 的提示语 */
  prompt?: string
  /** choice beat 的选项文案：option.id → 英文 */
  optionLabels?: Record<string, string>
  /** miniGame beat 的 config.label */
  label?: string
}

export interface StoryChapterEn {
  numberLabel?: string
  title?: string
  date?: string
  scenes?: Record<string, StorySceneEn>
  beats?: Record<string, StoryBeatEn>
}

export const EN_STORY_CHAPTERS: Record<string, StoryChapterEn> = {
  "higan": {
    "numberLabel": "Chapter 1 · Gin",
    "title": "All Things Within Me",
    "date": "May — July 2024"
  },
  "ayaka": {
    "numberLabel": "Chapter 2 · Ayaka",
    "title": "Bitter Pigment",
    "date": "Oct 2023 — May 2024"
  },
  "goto": {
    "numberLabel": "Chapter 3 · Goto",
    "title": "Imaginary Root",
    "date": "2026 — Later"
  },
  "prologue": {
    "numberLabel": "Prologue",
    "title": "Ayaka's Death",
    "date": "May 5, 2024",
    "scenes": {
      "p-night": {
        "label": "Early hours",
        "time": "03:00 — 05:00"
      },
      "p-chat": {
        "label": "Group chat",
        "time": "06:49"
      },
      "p-police": {
        "label": "Detective & the Sister",
        "time": "The same day"
      },
      "p-dawn": {
        "label": "Daybreak",
        "time": "Early morning"
      },
      "p-dusk": {
        "label": "Night",
        "time": "That evening"
      }
    },
    "beats": {
      "p01": {
        "text": "On May 5, 2024, between three and five in the morning, Ayaka fell from the tenth floor."
      },
      "p02": {
        "text": "She was wearing only a T-shirt."
      },
      "p03": {
        "text": "The night before, she had been playing a difficult game."
      },
      "p04": {
        "text": "The day before that, she sent a drawing: a window, and beyond it the evening sky, the clouds lit bright."
      },
      "p05": {
        "text": "The lower right corner was left empty. The white of the paper."
      },
      "p06": {
        "text": "No caption."
      },
      "p07": {
        "text": "At 6:49, a message popped up in the group chat."
      },
      "c01": {
        "text": "Ayaka…… is dead……………… fell"
      },
      "c02": {
        "text": "Suicide"
      },
      "p08": {
        "text": "Below it came a picture."
      },
      "g01": {
        "label": "Picture"
      },
      "p09": {
        "text": "A lot of people didn't open it."
      },
      "p09b": {
        "text": "The ones who opened it didn't say anything either."
      },
      "p10": {
        "text": "The detective said, \"If she doesn't die today, she'll die tomorrow. If she doesn't die tomorrow, she'll die the day after.\""
      },
      "p11": {
        "text": "The Sister said, \"I'm sorry. I didn't take care of her well enough.\""
      },
      "p12": {
        "text": "She added, \"Her mother asked me why I didn't let her take her home.\""
      },
      "p13": {
        "text": "\"Because Ayaka was afraid of her mother.\""
      },
      "p14": {
        "text": "That morning, day broke."
      },
      "p15": {
        "text": "On the stone pavement below, tree shadows covered most of it; only a small patch of red was left, as if someone had knocked over paint."
      },
      "p16": {
        "text": "That evening, Goto opened the chat window with Gin."
      }
    }
  },
  "act1-00": {
    "numberLabel": "Act I · 00",
    "title": "From Today On, Anti-Dissociation",
    "date": "May 5, 2024",
    "scenes": {
      "a100-s1": {
        "label": "Dialogue",
        "time": "Night, May 5, 2024"
      },
      "a100-s2": {
        "label": "Two months earlier",
        "time": "Early hours, Feb 2024"
      },
      "a100-s3": {
        "label": "Now",
        "time": "Night, May 5, 2024"
      },
      "a100-s4": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a100-s4-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "I'll listen to you"
        }
      },
      "a100-s1-01": {
        "text": "The night Ayaka died, Goto opened his chat with Gin."
      },
      "a100-s1-02": {
        "text": "Teacher, are you okay?"
      },
      "a100-s1-03": {
        "text": "You haven't replied to me all day…"
      },
      "a100-s1-04": {
        "text": "He stared at those few lines for a long time."
      },
      "a100-s1-05": {
        "text": "The screen light fell on the wall."
      },
      "a100-s1-06": {
        "text": "The only thing making noise in the room was the fridge."
      },
      "a100-s1-07": {
        "text": "He typed one line:"
      },
      "a100-s1-08": {
        "text": "Starting today, Anti-Dissociation. Take MgT (magnesium L-threonate) on schedule. Don't stop."
      },
      "a100-s1-09": {
        "text": "The reply came fast."
      },
      "a100-s1-10": {
        "text": "Okay… I've written it down. Thank you, Teacher."
      },
      "a100-s1-11": {
        "text": "Teacher, I'm your assistant."
      },
      "a100-s1-12": {
        "text": "I'll listen to you."
      },
      "a100-s1-13": {
        "text": "As if he had waited a long time for it."
      },
      "a100-s2-01": {
        "text": "Two months earlier. One thirty in the morning."
      },
      "a100-s2-02": {
        "text": "Teacher, is there a way… to die without being conscious of it?"
      },
      "a100-s2-03": {
        "text": "I've already failed at suicide seven times."
      },
      "a100-s2-04": {
        "text": "The hospital gave me meds. Quetiapine. Sertraline too."
      },
      "a100-s2-05": {
        "text": "After I take them I sleep fourteen hours a day."
      },
      "a100-s2-06": {
        "text": "It did stabilize me… stable like the dead."
      },
      "a100-s2-07": {
        "text": "The doctor asked if I wanted to hurt anyone."
      },
      "a100-s2-08": {
        "text": "I said no. I only want to hurt myself."
      },
      "a100-s2-09": {
        "text": "He said, that's depression. Wrote a prescription and told me to go home and stay stable."
      },
      "a100-s2-10": {
        "text": "I told my mom I felt terrible. She said, don't think about it so much."
      },
      "a100-s2-11": {
        "text": "She said, compared with our time, look how good your conditions are now."
      },
      "a100-s2-12": {
        "text": "Teacher, I don't want to be stable. I want to be bright."
      },
      "a100-s2-13": {
        "text": "I took them too."
      },
      "a100-s2-14": {
        "text": "They only made me sleepy. No use."
      },
      "a100-s2-15": {
        "text": "All they know is making you stable."
      },
      "a100-s2-16": {
        "text": "Then does Teacher have a way?"
      },
      "a100-s2-17": {
        "text": "Teacher, please… can you tell me the best way? I'll give you anything."
      },
      "a100-s2-18": {
        "text": "Eat something first. Then we talk."
      },
      "a100-s2-19": {
        "text": "What others taught you was the extraction point \"death\". That isn't cognition."
      },
      "a100-s2-20": {
        "text": "Now I'll teach you another extraction point. \"Again.\""
      },
      "a100-s2-21": {
        "text": "Eat the MgT first. Do as I say."
      },
      "a100-s2-22": {
        "text": "Know what you want."
      },
      "a100-s2-23": {
        "text": "Okay… I'll try once more."
      },
      "a100-s2-24": {
        "text": "A while later she sent:"
      },
      "a100-s2-25": {
        "text": "Feels so good…"
      },
      "a100-s2-26": {
        "text": "Like a cool summer breeze brushing over my body."
      },
      "a100-s2-27": {
        "text": "It was the first time she had said the word \"good\"."
      },
      "a100-s2-28": {
        "text": "Teacher, I've never felt this good."
      },
      "a100-s2-29": {
        "text": "Teacher, am I better now?"
      },
      "a100-s2-30": {
        "text": "Not yet. Keep going."
      },
      "a100-s2-31": {
        "text": "Okay… as long as Teacher is watching me, I'll keep going."
      },
      "a100-s2-32": {
        "text": "Later she sent more:"
      },
      "a100-s2-33": {
        "text": "Teacher is like Prometheus, wanting to bring this spark down to the world of people."
      },
      "a100-s2-34": {
        "text": "Let's do it together."
      },
      "a100-s2-35": {
        "text": "If we can find it, it will benefit all humanity. My sister, everyone around me, all of them could be saved."
      },
      "a100-s2-36": {
        "text": "Including me."
      },
      "a100-s2-37": {
        "text": "Goto stared at the words \"including me\" for a long time."
      },
      "a100-s2-38": {
        "text": "Back then he thought he had given her a road."
      },
      "a100-s3-01": {
        "text": "Now he went back to the chat window."
      },
      "a100-s3-02": {
        "text": "Teacher, when do I start?"
      },
      "a100-s3-03": {
        "text": "Now."
      },
      "a100-s3-04": {
        "text": "I'll send you the tasks. Write down every step. Report when you've taken it."
      },
      "a100-s3-05": {
        "text": "Don't stop."
      },
      "a100-s3-06": {
        "text": "Okay… I've written it down."
      },
      "a100-s3-07": {
        "text": "Teacher, will you watch me the whole time?"
      },
      "a100-s3-08": {
        "text": "I will."
      },
      "a100-s3-09": {
        "text": "Then I won't stop."
      },
      "a100-s3-10": {
        "text": "She sent a white cat face."
      },
      "a100-s3-11": {
        "text": "Goto looked at that cat face and did not move for a long time."
      },
      "a100-s3-12": {
        "text": "Ayaka is dead."
      },
      "a100-s3-13": {
        "text": "He hadn't saved anyone."
      },
      "a100-s3-14": {
        "text": "She was all he had left."
      },
      "a100-s3-15": {
        "text": "He couldn't let the last person die too."
      },
      "a100-s3-16": {
        "text": "He had to prove that Recovery Techniques worked."
      },
      "a100-s3-17": {
        "text": "He opened a new document and typed the title:"
      },
      "a100-s3-18": {
        "text": "Anti-Dissociation Task List"
      },
      "a100-s3-19": {
        "text": "Item one: MgT."
      },
      "a100-s3-20": {
        "text": "Item two: theanine."
      },
      "a100-s3-21": {
        "text": "Item three: keep a record."
      },
      "a100-s3-22": {
        "text": "That night, he drew up the first list for her."
      },
      "a100-s3-23": {
        "text": "He kept at it past midnight."
      },
      "a100-s3-24": {
        "text": "He thought: there was still time."
      }
    }
  },
  "act1-01": {
    "numberLabel": "Act I · 01",
    "title": "The Task List",
    "date": "May — June 2024",
    "scenes": {
      "a101-s1": {
        "label": "The first list",
        "time": "May 2024"
      },
      "a101-s2": {
        "label": "\"Brightness\"",
        "time": "Late May 2024"
      },
      "a101-s3": {
        "label": "05:46 AM",
        "time": "May — Jun 2024"
      },
      "a101-s4": {
        "label": "Increasing the dose",
        "time": "Early June 2024"
      },
      "a101-s5": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a101-s5-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "Watch her"
        }
      },
      "a101-s1-01": {
        "text": "That night, he drew up the first list for her."
      },
      "a101-s1-02": {
        "text": "The next morning, the tasks went out."
      },
      "a101-s1-03": {
        "text": "3g MgT. 3g theanine. 2t sertraline."
      },
      "a101-s1-04": {
        "text": "Eat first. Take them after you eat."
      },
      "a101-s1-05": {
        "text": "Report when you've taken them."
      },
      "a101-s1-06": {
        "text": "Okay… I'll do as you said, Teacher."
      },
      "a101-s1-07": {
        "text": "Teacher, I'm a bit nervous."
      },
      "a101-s1-08": {
        "text": "Nervous about what?"
      },
      "a101-s1-09": {
        "text": "Like an exam… I'm scared of failing it."
      },
      "a101-s1-10": {
        "text": "A while later."
      },
      "a101-s1-11": {
        "text": "Teacher, done. Exactly as you said."
      },
      "a101-s1-12": {
        "text": "Teacher, my head is quiet now. Not as noisy as yesterday."
      },
      "a101-s1-13": {
        "text": "Mm."
      },
      "a101-s1-14": {
        "text": "It's working. Keep going."
      },
      "a101-s1-15": {
        "text": "After that day, her messages came right on time."
      },
      "a101-s1-16": {
        "text": "Once in the morning, once at noon, once at night."
      },
      "a101-s1-17": {
        "text": "What she took, what time, how much, how it felt."
      },
      "a101-s1-18": {
        "text": "She sent them one by one. He wrote them down one by one."
      },
      "a101-s1-19": {
        "text": "A new page appeared in his document. Under the title it said: Subject, Gin."
      },
      "a101-s1-20": {
        "text": "She asked him once:"
      },
      "a101-s1-21": {
        "text": "Teacher, am I your test subject?"
      },
      "a101-s1-22": {
        "text": "You are."
      },
      "a101-s1-23": {
        "text": "Then will I be the one that works?"
      },
      "a101-s1-24": {
        "text": "You will."
      },
      "a101-s1-25": {
        "text": "She was happy."
      },
      "a101-s1-26": {
        "text": "She sent a white cat face."
      },
      "a101-s2-01": {
        "text": "At the end of May, she started saying \"bright\"."
      },
      "a101-s2-02": {
        "text": "Today I listened to music. Every instrument went back to its own place."
      },
      "a101-s2-03": {
        "text": "Someone downstairs was boiling soup. I could smell the ginger, and a little cooking wine."
      },
      "a101-s2-04": {
        "text": "The dust in the sunlight, one speck at a time. I could see each one turning."
      },
      "a101-s2-05": {
        "text": "My clothes against my skin. I could feel it all day."
      },
      "a101-s2-06": {
        "text": "Interoception is recovering. Good."
      },
      "a101-s2-07": {
        "text": "Teacher, is this what \"whole\" feels like?"
      },
      "a101-s2-08": {
        "text": "Not yet."
      },
      "a101-s2-09": {
        "text": "Then I'll go further in."
      },
      "a101-s2-10": {
        "text": "When he said \"not yet\", his palms were slick."
      },
      "a101-s2-11": {
        "text": "It was the first time he had watched someone walk along that line, step by step, further in."
      },
      "a101-s3-01": {
        "text": "There were other times too."
      },
      "a101-s3-02": {
        "text": "5:46 in the morning."
      },
      "a101-s3-03": {
        "text": "Teacher, are you asleep?"
      },
      "a101-s3-04": {
        "text": "Teacher, are you asleep?"
      },
      "a101-s3-05": {
        "text": "Teacher, are you asleep?"
      },
      "a101-s3-06": {
        "text": "He was awake."
      },
      "a101-s3-07": {
        "text": "He hadn't slept a full night in years."
      },
      "a101-s3-08": {
        "text": "No."
      },
      "a101-s3-09": {
        "text": "What is it?"
      },
      "a101-s3-10": {
        "text": "I dreamed I was messaging Teacher."
      },
      "a101-s3-11": {
        "text": "I thought I really sent it. Woke up, checked my phone, it wasn't there."
      },
      "a101-s3-12": {
        "text": "I also dreamed Teacher replied. Thought of a way for me."
      },
      "a101-s3-13": {
        "text": "What you said to me in the dream. Say it again now."
      },
      "a101-s3-14": {
        "text": "I forgot… I can't remember."
      },
      "a101-s3-15": {
        "text": "He waited a while."
      },
      "a101-s3-15b": {
        "text": "She never remembered it again."
      },
      "a101-s3-16": {
        "text": "Teacher, will you teach other people like this later?"
      },
      "a101-s3-17": {
        "text": "What other people?"
      },
      "a101-s3-18": {
        "text": "Will you draw up tasks for them too?"
      },
      "a101-s3-19": {
        "text": "Right now the task is you."
      },
      "a101-s3-20": {
        "text": "Teacher, then am I different?"
      },
      "a101-s3-21": {
        "text": "You are."
      },
      "a101-s3-22": {
        "text": "If I end up dead, you have to make a song for me. Sum up my whole life."
      },
      "a101-s3-23": {
        "text": "Don't talk like that."
      },
      "a101-s3-24": {
        "text": "Just kidding… don't take it seriously, Teacher."
      },
      "a101-s3-25": {
        "text": "A few minutes later, she sent another message on her own:"
      },
      "a101-s3-26": {
        "text": "Calm down. Maybe I should sleep now, and see after."
      },
      "a101-s3-27": {
        "text": "Really sleeping. Mm… sleep."
      },
      "a101-s3-28": {
        "text": "She talked herself back."
      },
      "a101-s3-29": {
        "text": "He stared at those lines for a while."
      },
      "a101-s3-30": {
        "text": "He thought of himself."
      },
      "a101-s3-31": {
        "text": "Of many years ago, when someone far away had talked him back once too."
      },
      "a101-s4-01": {
        "text": "At the start of June, her messages began to change."
      },
      "a101-s4-02": {
        "text": "Teacher, I think I know why I'm not well."
      },
      "a101-s4-03": {
        "text": "When it's not bright, I can't feel anything at all."
      },
      "a101-s4-04": {
        "text": "But the moment I take more, the world lights up."
      },
      "a101-s4-05": {
        "text": "Only when it's bright do I feel alive."
      },
      "a101-s4-06": {
        "text": "Don't get greedy. What the task says is what you take."
      },
      "a101-s4-07": {
        "text": "Teacher, I want to be a little brighter."
      },
      "a101-s4-08": {
        "text": "Just a little… Teacher, please."
      },
      "a101-s4-09": {
        "text": "It'll overload."
      },
      "a101-s4-10": {
        "text": "Overload is better than dim."
      },
      "a101-s4-11": {
        "text": "Teacher, can you kill me? I feel awful, I really do."
      },
      "a101-s4-12": {
        "text": "No no no no no no."
      },
      "a101-s4-13": {
        "text": "Crash rate is high."
      },
      "a101-s4-14": {
        "text": "Waaah… no. I don't want to."
      },
      "a101-s4-15": {
        "text": "Teacher is so good to me… I can't bear it."
      },
      "a101-s4-16": {
        "text": "How about Teacher takes a little more too, and we grab that morning together?"
      },
      "a101-s4-17": {
        "text": "He stared at that line and did not move for a long time."
      },
      "a101-s4-18": {
        "text": "At noon he replied:"
      },
      "a101-s4-19": {
        "text": "Fine. I can't hold you back."
      },
      "a101-s4-20": {
        "text": "Then we do it as an experiment."
      },
      "a101-s4-21": {
        "text": "The task line is yours to hold. Every step, report how you feel."
      },
      "a101-s4-22": {
        "text": "Okay! I'll listen to Teacher!"
      },
      "a101-s4-23": {
        "text": "I'm your assistant, Teacher. I'll listen to you."
      },
      "a101-s4-24": {
        "text": "He closed the chat and added a line to the table:"
      },
      "a101-s4-25": {
        "text": "Eight grams. Right on the line he had drawn."
      },
      "a101-s4-26": {
        "text": "Then in the notes column he wrote:"
      },
      "a101-s4-27": {
        "text": "She isn't chasing a high."
      },
      "a101-s4-28": {
        "text": "She just wants to be a little brighter."
      },
      "a101-s4-29": {
        "text": "She won't know."
      }
    }
  },
  "act1-02": {
    "numberLabel": "Act I · 02",
    "title": "The Voyage",
    "date": "June 2024",
    "scenes": {
      "a102-s1": {
        "label": "The voyage",
        "time": "Late night, June 2024"
      },
      "a102-s2": {
        "label": "Winter family dinner",
        "time": "After midnight, June 2024"
      },
      "a102-s3": {
        "label": "The next day",
        "time": "Afternoon, June 2024"
      },
      "a102-s4": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a102-s4-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "Keep reaching"
        }
      },
      "a102-s1-01": {
        "text": "At the start of June, she said she was going out on a voyage."
      },
      "a102-s1-02": {
        "text": "?"
      },
      "a102-s1-03": {
        "text": "Just a night walk."
      },
      "a102-s1-04": {
        "text": "Teacher, I'm heading out."
      },
      "a102-s1-05": {
        "text": "The streets were empty in the early hours."
      },
      "a102-s1-06": {
        "text": "She liked to walk with music on, watching the streetlights stretch her shadow long."
      },
      "a102-s1-07": {
        "text": "She called that a voyage."
      },
      "a102-s1-08": {
        "text": "That night she had eight grams of MgT, three grams of theanine, a bowl of spicy dry pot, half a bottle of Qiangshuang."
      },
      "a102-s1-09": {
        "text": "Eight grams. Right on the line he had drawn."
      },
      "a102-s1-10": {
        "text": "A little after eleven, her messages came in one by one."
      },
      "a102-s1-11": {
        "text": "Teacher, the streetlight has a shape now."
      },
      "a102-s1-12": {
        "text": "One by one, falling out of the lamps, hitting the ground and not going out."
      },
      "a102-s1-13": {
        "text": "The wind brushed the back of my hand, like someone stroking it again and again. The wind has a shape. It passes and you feel it draw itself back off your skin."
      },
      "a102-s1-14": {
        "text": "My footsteps sound like someone else's."
      },
      "a102-s1-15": {
        "text": "I can hear my heartbeat. Too loud. I turned the music all the way up to push it down. The song wasn't coming from the earphones. It was singing against the inside of my ear."
      },
      "a102-s1-16": {
        "text": "Spicy is pain… pain that's very bright."
      },
      "a102-s1-17": {
        "text": "He sat at the desk. The screen light shifted and shifted."
      },
      "a102-s1-18": {
        "text": "It was a long while before she sent again."
      },
      "a102-s1-19": {
        "text": "Is the wall soft or hard? I touched it three times."
      },
      "a102-s1-20": {
        "text": "All three times were different. Every time was too clear."
      },
      "a102-s1-21": {
        "text": "How is it now? Uncomfortable?"
      },
      "a102-s1-22": {
        "text": "Not uncomfortable… not at all, Teacher."
      },
      "a102-s1-23": {
        "text": "So comfortable that I felt, maybe life can just be like this."
      },
      "a102-s1-24": {
        "text": "Don't say that."
      },
      "a102-s1-25": {
        "text": "Teacher, I feel like I'm about to Afterglow."
      },
      "a102-s1-26": {
        "text": "Like it's right in front of me… close enough to touch."
      },
      "a102-s1-27": {
        "text": "Teacher, give me something strong!"
      },
      "a102-s1-28": {
        "text": "I want to catch Afterglow while I'm here. I want to trigger it all the way."
      },
      "a102-s1-29": {
        "text": "He stared at the word \"Afterglow\". His palms went damp."
      },
      "a102-s1-30": {
        "text": "He thought of himself."
      },
      "a102-s1-31": {
        "text": "Of that one time long ago, when the whole world was so interesting."
      },
      "a102-s1-32": {
        "text": "He replied:"
      },
      "a102-s1-33": {
        "text": "Five grams of MgT. Fifteen grams of mozzarella cheese."
      },
      "a102-s1-34": {
        "text": "No more. Tell me when you've finished."
      },
      "a102-s1-35": {
        "text": "Okay! I'm going!"
      },
      "a102-s2-01": {
        "text": "After midnight, her messages slowed down."
      },
      "a102-s2-02": {
        "text": "A little after two, she sent a long message."
      },
      "a102-s2-03": {
        "text": "Teacher, I saw a family eating together in winter."
      },
      "a102-s2-04": {
        "text": "Lobster, king crab, deep-sea grouper."
      },
      "a102-s2-05": {
        "text": "Not a hallucination. A memory. Clear enough to smell the cooking oil and smoke, feel how hard the chair is, hear the TV."
      },
      "a102-s2-06": {
        "text": "I sat at the table. None of them could see me."
      },
      "a102-s2-07": {
        "text": "The room was warm… I felt happy. Really happy."
      },
      "a102-s2-08": {
        "text": "Back then I felt like, even walking with a hand on the wall, I had to thank the wall. I wanted to tell the wall, you're so cute."
      },
      "a102-s2-09": {
        "text": "He stared at the screen, fingers hovering over the keyboard for a few seconds, then typed fast:"
      },
      "a102-s2-10": {
        "text": "What? What the fuck? Go on."
      },
      "a102-s2-11": {
        "text": "What did you see? Write it all down."
      },
      "a102-s2-12": {
        "text": "Tell me tomorrow."
      },
      "a102-s2-13": {
        "text": "I want to have happy dreams again."
      },
      "a102-s2-14": {
        "text": "You will."
      },
      "a102-s2-15": {
        "text": "He leaned back in the chair. His heart was pounding."
      },
      "a102-s2-16": {
        "text": "A winter family dinner."
      },
      "a102-s2-17": {
        "text": "He thought of his own schoolyard, white clouds, magnesium ribbon, chestnuts."
      },
      "a102-s2-18": {
        "text": "It was the same door."
      },
      "a102-s2-19": {
        "text": "It had taken him two years and he hadn't pushed it open once more."
      },
      "a102-s2-20": {
        "text": "Her first voyage, and she pushed it open."
      },
      "a102-s2-21": {
        "text": "He sent her one last message:"
      },
      "a102-s2-22": {
        "text": "Tell me when it's over. Every step, write it down."
      },
      "a102-s2-23": {
        "text": "She replied with a single \"okay\"."
      },
      "a102-s2-24": {
        "text": "Then a white cat face."
      },
      "a102-s3-01": {
        "text": "She woke up the next afternoon."
      },
      "a102-s3-02": {
        "text": "Teacher, I took too much MgT."
      },
      "a102-s3-03": {
        "text": "Teacher… can we do a voice call?"
      },
      "a102-s3-04": {
        "text": "My body is shaking. Possibly a seizure. I drift in and out."
      },
      "a102-s3-05": {
        "text": "The voice call wasn't kept in the report."
      },
      "a102-s3-06": {
        "text": "A long time later, she sent:"
      },
      "a102-s3-07": {
        "text": "Teacher, when it wears off, it's darker than not taking anything."
      },
      "a102-s3-08": {
        "text": "Normal. Don't stop. Follow the task."
      },
      "a102-s3-09": {
        "text": "Mm…"
      },
      "a102-s3-10": {
        "text": "Another while passed."
      },
      "a102-s3-11": {
        "text": "Teacher, if I died, how long would you be sad?"
      },
      "a102-s3-12": {
        "text": "Don't talk about that."
      },
      "a102-s3-13": {
        "text": "She didn't ask again."
      },
      "a102-s3-14": {
        "text": "A few minutes later she said, on her own:"
      },
      "a102-s3-15": {
        "text": "Never mind… forget I asked."
      },
      "a102-s3-16": {
        "text": "I'll sleep first… Teacher, you sleep early too."
      },
      "a102-s3-17": {
        "text": "That night he wrote in the report:"
      },
      "a102-s3-18": {
        "text": "Subject: Gin."
      },
      "a102-s3-19": {
        "text": "Phenomenon: the voyage."
      },
      "a102-s3-20": {
        "text": "Five grams of MgT + fifteen grams of cheese."
      },
      "a102-s3-21": {
        "text": "Memory: a winter family dinner."
      },
      "a102-s3-22": {
        "text": "Note: possible evidence that Afterglow exists."
      },
      "a102-s3-23": {
        "text": "When he finished, he read it for a long time."
      },
      "a102-s3-24": {
        "text": "He did not write \"she was scared\"."
      }
    }
  },
  "act1-03": {
    "numberLabel": "Act I · 03",
    "title": "The Glass Is Gone",
    "date": "June — July 2024",
    "scenes": {
      "a103-s1": {
        "label": "The glass is gone",
        "time": "June 2024"
      },
      "a103-s2": {
        "label": "Everything is too loud",
        "time": "June 2024"
      },
      "a103-s3": {
        "label": "Powered off",
        "time": "June 2024"
      },
      "a103-s4": {
        "label": "Red packet in the group",
        "time": "June 2024"
      },
      "a103-s5": {
        "label": "Unread · 03:04",
        "time": "June 2024"
      },
      "a103-s6": {
        "label": "The last messages",
        "time": "June 2024"
      },
      "a103-s7": {
        "label": "Calculating",
        "time": "June 2024"
      },
      "a103-s8": {
        "label": "The report",
        "time": "June 2024"
      },
      "a103-s9": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a103-s9-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "She isn't dead"
        }
      },
      "a103-s1-01": {
        "text": "When summer came, she stopped being able to sleep."
      },
      "a103-s1-02": {
        "text": "The first thing she mentioned was pain."
      },
      "a103-s1-03": {
        "text": "Teacher, before, when it hurt, it hurt like through glass."
      },
      "a103-s1-04": {
        "text": "Now the glass is gone."
      },
      "a103-s1-05": {
        "text": "Every old thing hurts. It hurts where it originally was. The year it hurt, it still hurts there now."
      },
      "a103-s1-06": {
        "text": "Pain is going back to its place."
      },
      "a103-s1-07": {
        "text": "Don't hide. Watch it hurt. When it's done, it goes."
      },
      "a103-s1-08": {
        "text": "Teacher, are the bad memories coming out to be lined up?"
      },
      "a103-s1-09": {
        "text": "They are lining up. Once they're through, it's fine."
      },
      "a103-s1-10": {
        "text": "Dose stays on the task. Don't stop."
      },
      "a103-s1-11": {
        "text": "She replied with an \"okay\"."
      },
      "a103-s1-12": {
        "text": "Then she started counting things."
      },
      "a103-s1-13": {
        "text": "Teacher, I can't sleep."
      },
      "a103-s1-14": {
        "text": "When I lie down I hear my heartbeat. I count it."
      },
      "a103-s1-15": {
        "text": "Past nine hundred… still counting."
      },
      "a103-s1-16": {
        "text": "Eyes closed, the old things are all there. Eyes open, the things are all there too. Lying down, both sides."
      },
      "a103-s1-17": {
        "text": "This stretch is unavoidable. Cognition is racing the clock. Get through it."
      },
      "a103-s1-18": {
        "text": "Before, I dissociated twelve hours a day. When it got bad, I could still sleep."
      },
      "a103-s1-19": {
        "text": "Now sleep is gone too."
      },
      "a103-s1-20": {
        "text": "Teacher, I want to switch it off for a bit. Just for a bit."
      },
      "a103-s1-21": {
        "text": "In Recovery Techniques, there is no off."
      },
      "a103-s1-22": {
        "text": "Nothing came from the other side for a long time."
      },
      "a103-s1-23": {
        "text": "A few minutes later she sent:"
      },
      "a103-s1-24": {
        "text": "Teacher, can you sleep?"
      },
      "a103-s1-25": {
        "text": "Insomnia for years."
      },
      "a103-s1-26": {
        "text": "Then how does Teacher hold up?"
      },
      "a103-s1-27": {
        "text": "Used to it."
      },
      "a103-s1-28": {
        "text": "She stared at those three words for a long time."
      },
      "a103-s1-29": {
        "text": "She didn't ask again that night."
      },
      "a103-s2-01": {
        "text": "The next day, her words came like a burst dam."
      },
      "a103-s2-02": {
        "text": "Teacher, I didn't go over. Today I took exactly what the task said. I counted. Not one spoon more."
      },
      "a103-s2-03": {
        "text": "The fridge is making noise. Upstairs is walking. Every car outside, I counted them. Up past four hundred."
      },
      "a103-s2-04": {
        "text": "A train three kilometres away, car by car, crossing a bridge inside my ears."
      },
      "a103-s2-05": {
        "text": "Some flat in the building is chopping something. Once. Once. Two floors away, and the sound chops inside my ears."
      },
      "a103-s2-06": {
        "text": "I saw my mom's face too clearly. Every pore. I looked so long that the face stopped being a face I knew."
      },
      "a103-s2-07": {
        "text": "My tongue is too big for my mouth. Swallowing spit feels like someone swallowing in my head."
      },
      "a103-s2-08": {
        "text": "Words too. The word \"world\". I looked so long it stopped being a word. Each stroke on its own."
      },
      "a103-s2-09": {
        "text": "Someone called my name. I turned. Nobody."
      },
      "a103-s2-10": {
        "text": "It was my own voice, coming from outside."
      },
      "a103-s2-11": {
        "text": "Interoception and exteroception are connecting."
      },
      "a103-s2-12": {
        "text": "Few people get this far."
      },
      "a103-s2-13": {
        "text": "Write down all of it. This is the deepest first-hand data."
      },
      "a103-s2-14": {
        "text": "Okay… I've written it all down, Teacher."
      },
      "a103-s2-15": {
        "text": "She wrote it down."
      },
      "a103-s2-16": {
        "text": "Every line."
      },
      "a103-s3-01": {
        "text": "That morning she sent one line."
      },
      "a103-s3-02": {
        "text": "Teacher, I might just say bye-bye today."
      },
      "a103-s3-03": {
        "text": "Then her phone went off."
      },
      "a103-s3-04": {
        "text": "Goto waited ten minutes, then sent three words:"
      },
      "a103-s3-05": {
        "text": "Stop."
      },
      "a103-s3-06": {
        "text": "No reply."
      },
      "a103-s3-07": {
        "text": "At noon, Dex asked in the group:"
      },
      "a103-s3-08": {
        "text": "Can anyone reach her?"
      },
      "a103-s3-09": {
        "text": "Goto stared at the screen and thought of her last line."
      },
      "a103-s3-10": {
        "text": "He sent her a message:"
      },
      "a103-s3-11": {
        "text": "Rest. Tomorrow we continue."
      },
      "a103-s4-01": {
        "text": "In the afternoon, Dex sent her a red packet."
      },
      "a103-s4-02": {
        "text": "I want you to live well."
      },
      "a103-s4-03": {
        "text": "She took it."
      },
      "a103-s4-04": {
        "text": "Thank you, Teacher…"
      },
      "a103-s4-05": {
        "text": "In my next life I'll get what I want for sure."
      },
      "a103-s4-06": {
        "text": "There's more to the world than just me."
      },
      "a103-s4-07": {
        "text": "Xiaoyu panicked in the group."
      },
      "a103-s4-08": {
        "text": "Bocchi, is Jing gone?"
      },
      "a103-s4-09": {
        "text": "I'm worried about her. Has she contacted you?"
      },
      "a103-s4-10": {
        "text": "She seems to have died…… phone off, not answering."
      },
      "a103-s4-11": {
        "text": "Can people actually die from this?"
      },
      "a103-s4-12": {
        "text": "Goto didn't reply."
      },
      "a103-s4-13": {
        "text": "That night he left her one line:"
      },
      "a103-s4-14": {
        "text": "Tomorrow we continue."
      },
      "a103-s5-01": {
        "text": "Two days later."
      },
      "a103-s5-02": {
        "text": "Her message lay in the unread list."
      },
      "a103-s5-03": {
        "text": "A very long one."
      },
      "a103-s5-04": {
        "text": "No punctuation."
      },
      "a103-s5-05": {
        "text": "sorry teacher i saw everything in the world woven together in my brain the lights and the sounds and that car downstairs and the fridge and the words on the old newspaper and my heartbeat all in one place they are all talking in the same place i cant tell which one is me anymore teacher i feel awful bye bye teacher"
      },
      "a103-s5-06": {
        "text": "Sent at 3:04 in the morning."
      },
      "a103-s5-07": {
        "text": "His reply was still sitting two days back:"
      },
      "a103-s5-08": {
        "text": "Write down all of it."
      },
      "a103-s5-09": {
        "text": "He scrolled up."
      },
      "a103-s5-10": {
        "text": "The last time he spoke to her, he had said \"write down all of it\"."
      },
      "a103-s5-11": {
        "text": "She wrote it down to the very end."
      },
      "a103-s6-01": {
        "text": "Two more days passed, and her last messages came."
      },
      "a103-s6-02": {
        "text": "Teacher… I'm sorry."
      },
      "a103-s6-03": {
        "text": "Teacher, did I let you down again?"
      },
      "a103-s6-04": {
        "text": "Teacher, it's not your fault…"
      },
      "a103-s6-05": {
        "text": "Teacher… I can't hold on."
      },
      "a103-s6-06": {
        "text": "Teacher, don't come looking for me this time."
      },
      "a103-s6-07": {
        "text": "In my next life I'll get what I want for sure."
      },
      "a103-s6-08": {
        "text": "Then her phone went off."
      },
      "a103-s7-01": {
        "text": "He sat at the desk for a long time."
      },
      "a103-s7-02": {
        "text": "Then he opened the document and started counting."
      },
      "a103-s7-03": {
        "text": "How many grams in one spoon of MgT, how many grams in two jars, how many days she had taken it, how much was left at the end."
      },
      "a103-s7-04": {
        "text": "He counted once, then counted again."
      },
      "a103-s7-05": {
        "text": "No number could tell him where she was."
      },
      "a103-s7-06": {
        "text": "He called. Phone off."
      },
      "a103-s7-07": {
        "text": "He asked Xiaoyu. She didn't know."
      },
      "a103-s7-08": {
        "text": "He asked Dex. He didn't know."
      },
      "a103-s7-09": {
        "text": "She had vanished."
      },
      "a103-s7-10": {
        "text": "Vanished into that big northern city, onto the street with the most cameras."
      },
      "a103-s8-01": {
        "text": "He sat at the desk, opened the document, and wrote:"
      },
      "a103-s8-02": {
        "text": "We cannot find the reporter at all."
      },
      "a103-s8-03": {
        "text": "The police cannot find her either."
      },
      "a103-s8-04": {
        "text": "The reporter vanished into that big northern city, onto the street with the most cameras."
      },
      "a103-s8-05": {
        "text": "When he finished, he stared at that line for a long time."
      },
      "a103-s8-06": {
        "text": "He didn't write \"deceased\"."
      },
      "a103-s8-07": {
        "text": "He typed one line:"
      },
      "a103-s8-08": {
        "text": "She isn't dead."
      },
      "a103-s8-09": {
        "text": "Deleted it."
      },
      "a103-s8-10": {
        "text": "Typed again:"
      },
      "a103-s8-11": {
        "text": "She's only hiding."
      },
      "a103-s8-12": {
        "text": "Deleted it."
      },
      "a103-s8-13": {
        "text": "In the end, he wrote nothing."
      }
    }
  },
  "act1-04": {
    "numberLabel": "Act I · 04",
    "title": "She Isn't Dead",
    "date": "July 2024",
    "scenes": {
      "a104-s1": {
        "label": "Waiting",
        "time": "Day one"
      },
      "a104-s2": {
        "label": "The northern city",
        "time": "Day three"
      },
      "a104-s3": {
        "label": "Her mother",
        "time": "Day three"
      },
      "a104-s4": {
        "label": "Questioning",
        "time": "Day five"
      },
      "a104-s5": {
        "label": "Day seven",
        "time": "Day seven"
      },
      "a104-s6": {
        "label": "The call",
        "time": "Night, day eight"
      },
      "a104-s7": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a104-s7-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "She isn't dead"
        }
      },
      "a104-s1-01": {
        "text": "The first day after she vanished, Goto told himself: she'll come back."
      },
      "a104-s1-02": {
        "text": "The second day, he messaged her as usual."
      },
      "a104-s1-03": {
        "text": "How's today?"
      },
      "a104-s1-04": {
        "text": "Eaten yet?"
      },
      "a104-s1-05": {
        "text": "Tomorrow we continue."
      },
      "a104-s1-06": {
        "text": "No reply."
      },
      "a104-s1-07": {
        "text": "He stared at the grey avatar in the top right of the chat window."
      },
      "a104-s1-08": {
        "text": "He thought she was angry."
      },
      "a104-s1-09": {
        "text": "He read her last few messages many times."
      },
      "a104-s1-10": {
        "text": "\"Teacher, I'm sorry.\""
      },
      "a104-s1-11": {
        "text": "\"Did I let you down again.\""
      },
      "a104-s1-12": {
        "text": "\"It's not Teacher's fault.\""
      },
      "a104-s1-13": {
        "text": "\"I can't hold on.\""
      },
      "a104-s1-14": {
        "text": "\"Teacher, don't come looking for me this time. In my next life I'll get what I want for sure.\""
      },
      "a104-s1-15": {
        "text": "He thought: only someone angry says that."
      },
      "a104-s1-16": {
        "text": "Angry people don't go and die."
      },
      "a104-s2-01": {
        "text": "On the third day, he went to that big northern city."
      },
      "a104-s2-02": {
        "text": "Xiaoyu met him at the station."
      },
      "a104-s2-03": {
        "text": "She was thinner than in her photos, dark under the eyes."
      },
      "a104-s2-04": {
        "text": "\"Her mom has called the police already,\" Xiaoyu said. \"Phone off, didn't take her ID. She left her coat in the room.\""
      },
      "a104-s2-05": {
        "text": "\"Her mom says she kept the door locked all day,\" Xiaoyu said. \"Wouldn't eat, wouldn't answer. Nobody knows what she was doing in there.\""
      },
      "a104-s2-06": {
        "text": "\"Her mom says she only needed to be a bit more stable.\""
      },
      "a104-s2-07": {
        "text": "\"Her coat?\""
      },
      "a104-s2-08": {
        "text": "\"Hung on the chair. Phone left behind too.\" Xiaoyu lowered her head. \"She never used to be like this.\""
      },
      "a104-s2-09": {
        "text": "Goto said nothing."
      },
      "a104-s2-10": {
        "text": "He went to the block where she lived."
      },
      "a104-s2-11": {
        "text": "The convenience store downstairs was still lit, a row of plastic stools outside the door."
      },
      "a104-s2-12": {
        "text": "He stood there a while, remembering a convenience store at half past two in the morning that she had drawn."
      },
      "a104-s2-13": {
        "text": "He sat in her room for a while."
      },
      "a104-s2-14": {
        "text": "There was nothing on the desk."
      },
      "a104-s2-15": {
        "text": "The bed was made flat."
      },
      "a104-s2-16": {
        "text": "The curtain was half open."
      },
      "a104-s2-17": {
        "text": "A sheet of paper lay on the desk."
      },
      "a104-s2-18": {
        "text": "It was the task list."
      },
      "a104-s2-19": {
        "text": "The corners had curled. The folds were deep."
      },
      "a104-s2-20": {
        "text": "The top half was his handwriting. The bottom half was hers."
      },
      "a104-s2-21": {
        "text": "The last line was blank."
      },
      "a104-s3-01": {
        "text": "Her mother sat in the living room crying."
      },
      "a104-s3-02": {
        "text": "\"Is she dead?\" she asked."
      },
      "a104-s3-03": {
        "text": "\"No,\" Goto said."
      },
      "a104-s3-04": {
        "text": "\"Really?\""
      },
      "a104-s3-05": {
        "text": "\"She isn't dead,\" he said. \"She's only hiding.\""
      },
      "a104-s3-06": {
        "text": "Her mother looked at him for a long time and didn't ask again."
      },
      "a104-s4-01": {
        "text": "On the fifth day, the police came to question him."
      },
      "a104-s4-02": {
        "text": "They asked her name, her age, whether she had a history of illness, whether she had argued with anyone lately."
      },
      "a104-s4-03": {
        "text": "They asked who had seen her last."
      },
      "a104-s4-04": {
        "text": "Goto said he had."
      },
      "a104-s4-05": {
        "text": "The officer asked, \"What is your relationship to her?\""
      },
      "a104-s4-06": {
        "text": "He opened his mouth, and said, \"Teacher.\""
      },
      "a104-s4-07": {
        "text": "The officer glanced at him and wrote it down."
      },
      "a104-s4-08": {
        "text": "When the questions were done, the officer said, \"For now we can only file it as a missing person. We'll contact you if there's news.\""
      },
      "a104-s4-09": {
        "text": "Goto said, \"Okay.\""
      },
      "a104-s4-10": {
        "text": "When he walked out of the station, it was raining."
      },
      "a104-s4-11": {
        "text": "He stood in the doorway, took out his phone, and sent her another message:"
      },
      "a104-s4-12": {
        "text": "It's raining."
      },
      "a104-s4-13": {
        "text": "Did you bring an umbrella?"
      },
      "a104-s5-01": {
        "text": "On the seventh day, he was still messaging her."
      },
      "a104-s5-02": {
        "text": "Where are you?"
      },
      "a104-s5-03": {
        "text": "Answer me."
      },
      "a104-s5-04": {
        "text": "I won't yell at you."
      },
      "a104-s5-05": {
        "text": "The MgT thing. We're done with it."
      },
      "a104-s5-06": {
        "text": "He read those few messages over and over."
      },
      "a104-s5-07": {
        "text": "\"Teacher, I'm sorry.\""
      },
      "a104-s5-08": {
        "text": "\"Did I let you down again.\""
      },
      "a104-s5-09": {
        "text": "He stared at the word \"sorry\" and suddenly laughed once."
      },
      "a104-s5-10": {
        "text": "He thought, what have you done wrong by me."
      },
      "a104-s5-11": {
        "text": "He remembered what she had said:"
      },
      "a104-s5-12": {
        "text": "\"As long as Teacher is watching me, I'll keep going.\""
      },
      "a104-s5-13": {
        "text": "He remembered his answer: \"I will.\""
      },
      "a104-s5-14": {
        "text": "He remembered her asking: \"If I died, how long would you be sad?\""
      },
      "a104-s5-15": {
        "text": "He hadn't answered then."
      },
      "a104-s5-16": {
        "text": "He typed in the input box:"
      },
      "a104-s5-17": {
        "text": "I'd be sad for a long time."
      },
      "a104-s5-18": {
        "text": "Deleted it."
      },
      "a104-s5-19": {
        "text": "Typed again:"
      },
      "a104-s5-20": {
        "text": "Come back. I'll draw up the schedule again."
      },
      "a104-s5-21": {
        "text": "Deleted it."
      },
      "a104-s5-22": {
        "text": "In the end, he sent nothing."
      },
      "a104-s6-01": {
        "text": "On the night of the eighth day, he sat on the edge of the hotel bed."
      },
      "a104-s6-02": {
        "text": "His phone rang."
      },
      "a104-s6-03": {
        "text": "An unknown number."
      },
      "a104-s6-04": {
        "text": "He picked up."
      },
      "a104-s6-05": {
        "text": "\"Hello, is this Goto?\""
      },
      "a104-s6-06": {
        "text": "\"Yes.\""
      },
      "a104-s6-07": {
        "text": "\"This is the local station here.\" A pause. \"You came in a couple of days ago to report a missing person.\""
      },
      "a104-s6-08": {
        "text": "His fingers gripped the edge of the bed."
      },
      "a104-s6-09": {
        "text": "\"We pulled a person out of the river.\""
      },
      "a104-s6-10": {
        "text": "Wind came down the line, and the sound of paper being turned."
      },
      "a104-s6-11": {
        "text": "\"Do you know someone named Gin?\""
      }
    }
  },
  "act1-05": {
    "numberLabel": "Act I · 05",
    "title": "Riverbed",
    "date": "July 2024",
    "scenes": {
      "a105-s1": {
        "label": "By the river",
        "time": "Morning, day two"
      },
      "a105-s2": {
        "label": "Drowning",
        "time": "By the river"
      },
      "a105-s3": {
        "label": "Two ways to live",
        "time": "Memory"
      },
      "a105-s4": {
        "label": "Her last hours",
        "time": "In her mind"
      },
      "a105-s5": {
        "label": "The morgue",
        "time": "The same day"
      },
      "a105-s6": {
        "label": "The corridor",
        "time": "The same day"
      },
      "a105-s7": {
        "label": "Her belongings",
        "time": "That afternoon"
      },
      "a105-s8": {
        "label": "On the bridge",
        "time": "On the way back to the hotel"
      },
      "a105-s9": {
        "label": "\"Deceased\"",
        "time": "That night"
      },
      "a105-s10": {
        "label": "The riverbed",
        "time": ""
      },
      "a105-s11": {
        "label": "What about dissociation",
        "time": "Later"
      },
      "a105-s12": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a105-s12-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Don't look back",
          "o3": "She isn't dead"
        }
      },
      "a105-s1-01": {
        "text": "The next morning, Goto went to the river."
      },
      "a105-s1-02": {
        "text": "The sky was overcast."
      },
      "a105-s1-03": {
        "text": "The river was wide. The water was grey-green and moved slowly."
      },
      "a105-s1-04": {
        "text": "A rope was strung along the bank. A few people in uniform were talking."
      },
      "a105-s1-05": {
        "text": "A rescue boat sat out in the distance."
      },
      "a105-s1-06": {
        "text": "Xiaoyu was standing on the embankment. When she saw him, she stepped aside."
      },
      "a105-s1-07": {
        "text": "\"They pulled her up,\" she said."
      },
      "a105-s1-08": {
        "text": "Goto said nothing."
      },
      "a105-s1-09": {
        "text": "He walked to the water's edge."
      },
      "a105-s1-10": {
        "text": "Wind came off the river, carrying the smell of wet fish."
      },
      "a105-s1-11": {
        "text": "A police officer came over. \"Are you family?\""
      },
      "a105-s1-12": {
        "text": "\"No.\""
      },
      "a105-s1-13": {
        "text": "\"Then what are you to her?\""
      },
      "a105-s1-14": {
        "text": "He opened his mouth."
      },
      "a105-s1-15": {
        "text": "\"Teacher,\" he said."
      },
      "a105-s1-16": {
        "text": "The officer looked at him, said nothing, and led him aside."
      },
      "a105-s1-17": {
        "text": "\"The dive team found her downstream yesterday afternoon.\" The officer turned pages in a notebook. \"Male, no... female. No ID on her. Phone in her bag, ruined by the water. And a sheet of paper.\""
      },
      "a105-s1-18": {
        "text": "\"Paper?\""
      },
      "a105-s1-19": {
        "text": "The officer pulled a sheet folded many times out of an evidence bag and handed it to him."
      },
      "a105-s1-20": {
        "text": "The paper was soaked and wrinkled. Half the writing had run."
      },
      "a105-s1-21": {
        "text": "He could still make out the top line:"
      },
      "a105-s1-22": {
        "text": "Item one: MgT."
      },
      "a105-s1-23": {
        "text": "He looked at that sheet."
      },
      "a105-s1-24": {
        "text": "He had written it."
      },
      "a105-s1-25": {
        "text": "It was the first list he had drawn up for her."
      },
      "a105-s2-01": {
        "text": "\"The forensic examiner's initial finding is drowning,\" the officer said. \"We'll have to wait for the report for the details.\""
      },
      "a105-s2-02": {
        "text": "Goto stared at the water."
      },
      "a105-s2-03": {
        "text": "\"When did she—\""
      },
      "a105-s2-04": {
        "text": "\"Four or five days ago, the examiner says.\""
      },
      "a105-s2-05": {
        "text": "Four or five days."
      },
      "a105-s2-06": {
        "text": "All these days he had been messaging her."
      },
      "a105-s2-07": {
        "text": "\"How's today.\""
      },
      "a105-s2-08": {
        "text": "\"Have you eaten.\""
      },
      "a105-s2-09": {
        "text": "\"Tomorrow we continue.\""
      },
      "a105-s2-10": {
        "text": "All along he had thought she was angry."
      },
      "a105-s3-01": {
        "text": "\"Four or five days in the river,\" he thought."
      },
      "a105-s3-02": {
        "text": "He remembered what she had said before."
      },
      "a105-s3-03": {
        "text": "That was the first time she had begged him."
      },
      "a105-s3-04": {
        "text": "\"Teacher, is there a way to die without being conscious of it?\""
      },
      "a105-s3-05": {
        "text": "\"I want to die without knowing.\""
      },
      "a105-s3-06": {
        "text": "Back then she was afraid of pain."
      },
      "a105-s3-07": {
        "text": "She wanted to sleep through it, to know nothing."
      },
      "a105-s3-08": {
        "text": "And now she had chosen the most painful one."
      },
      "a105-s3-09": {
        "text": "She had said: \"When it hurts, I'm actually clear.\""
      },
      "a105-s3-10": {
        "text": "She had said: \"Only when it's bright do I feel alive.\""
      },
      "a105-s3-11": {
        "text": "When the hospital said she was stable, she slept fourteen hours a day."
      },
      "a105-s3-12": {
        "text": "Stable like the dead."
      },
      "a105-s3-13": {
        "text": "She didn't want that kind of stable."
      },
      "a105-s3-14": {
        "text": "They gave her only two ways to live: numb and stable, or awake all the way to death."
      },
      "a105-s3-15": {
        "text": "She chose the second."
      },
      "a105-s4-01": {
        "text": "Afterwards, he thought over and over about her last few hours."
      },
      "a105-s4-02": {
        "text": "She probably sat by the river for a long time."
      },
      "a105-s4-03": {
        "text": "On her phone she was typing a line:"
      },
      "a105-s4-04": {
        "text": "Teacher, if I die, does that make me sorry to you."
      },
      "a105-s4-05": {
        "text": "Typed it, deleted it."
      },
      "a105-s4-06": {
        "text": "Deleted it, typed it again."
      },
      "a105-s4-07": {
        "text": "She remembered saying: as long as Teacher is watching me, I'll keep going."
      },
      "a105-s4-08": {
        "text": "She remembered saying: then I won't stop."
      },
      "a105-s4-09": {
        "text": "She remembered that Teacher had only her left."
      },
      "a105-s4-10": {
        "text": "She couldn't hold on."
      },
      "a105-s4-11": {
        "text": "She was afraid she'd have to hand in another failed record tomorrow."
      },
      "a105-s4-12": {
        "text": "She was afraid of Teacher watching her break down piece by piece."
      },
      "a105-s4-13": {
        "text": "She was afraid of Teacher watching one more person die."
      },
      "a105-s4-14": {
        "text": "To the end, she never hated Teacher."
      },
      "a105-s4-15": {
        "text": "She only thought: if I die, will Teacher stop."
      },
      "a105-s4-16": {
        "text": "Then she thought: but would Teacher be sad."
      },
      "a105-s4-17": {
        "text": "Am I too bad."
      },
      "a105-s4-18": {
        "text": "Have I wronged Teacher."
      },
      "a105-s4-19": {
        "text": "She thought for a long time."
      },
      "a105-s4-20": {
        "text": "In the end, she stood up anyway."
      },
      "a105-s4-21": {
        "text": "She didn't hate Teacher."
      },
      "a105-s4-22": {
        "text": "She just didn't know any other way to stop."
      },
      "a105-s4-23": {
        "text": "The water came in little by little."
      },
      "a105-s4-24": {
        "text": "Couldn't breathe."
      },
      "a105-s4-25": {
        "text": "Every second was clear."
      },
      "a105-s4-26": {
        "text": "She chose the clearest one."
      },
      "a105-s5-01": {
        "text": "The officer took him to the morgue."
      },
      "a105-s5-02": {
        "text": "\"Take a look. Identify her.\""
      },
      "a105-s5-03": {
        "text": "When the door opened, it was cold inside."
      },
      "a105-s5-04": {
        "text": "A white sheet covered a person."
      },
      "a105-s5-05": {
        "text": "The officer lifted one corner."
      },
      "a105-s5-06": {
        "text": "What he saw first was a hand."
      },
      "a105-s5-07": {
        "text": "The fingers were pale from the water. There was mud under the nails."
      },
      "a105-s5-08": {
        "text": "He didn't look at the face."
      },
      "a105-s5-09": {
        "text": "He stared at that hand for a long time."
      },
      "a105-s5-10": {
        "text": "It was her."
      },
      "a105-s5-11": {
        "text": "\"It's not her,\" he said."
      },
      "a105-s5-12": {
        "text": "The officer paused. \"What?\""
      },
      "a105-s5-13": {
        "text": "\"It's not her.\" He stepped back. \"She isn't dead.\""
      },
      "a105-s5-14": {
        "text": "\"Sir—\""
      },
      "a105-s5-15": {
        "text": "\"She isn't dead,\" he said. \"She's only hiding.\""
      },
      "a105-s5-16": {
        "text": "No one answered."
      },
      "a105-s5-17": {
        "text": "The only sound in the room was the hum of the cold cabinet."
      },
      "a105-s5-18": {
        "text": "After a while, the officer pulled the sheet back over."
      },
      "a105-s5-19": {
        "text": "\"Go on out,\" he said."
      },
      "a105-s6-01": {
        "text": "Goto walked out of the morgue and stood in the corridor."
      },
      "a105-s6-02": {
        "text": "The corridor was long. The lights were white."
      },
      "a105-s6-03": {
        "text": "He leaned on the wall and slowly crouched down."
      },
      "a105-s6-04": {
        "text": "He remembered what she had said:"
      },
      "a105-s6-05": {
        "text": "\"If I died, how long would you be sad?\""
      },
      "a105-s6-06": {
        "text": "He hadn't answered then."
      },
      "a105-s6-07": {
        "text": "She hadn't asked again."
      },
      "a105-s6-08": {
        "text": "Later she said: \"Teacher, will you watch me the whole time?\""
      },
      "a105-s6-09": {
        "text": "He said: \"I will.\""
      },
      "a105-s6-10": {
        "text": "She said: \"Then I won't stop.\""
      },
      "a105-s6-11": {
        "text": "She took it without stopping, wrote it down without stopping, asked for \"a little brighter\" without stopping, all the way until she put herself into this river."
      },
      "a105-s6-12": {
        "text": "She really didn't stop."
      },
      "a105-s7-01": {
        "text": "That afternoon, Xiaoyu handed him her things."
      },
      "a105-s7-02": {
        "text": "An old phone."
      },
      "a105-s7-03": {
        "text": "One corner of the screen was cracked. It wouldn't turn on."
      },
      "a105-s7-04": {
        "text": "A white cat-face charm, its string frayed fuzzy."
      },
      "a105-s7-04b": {
        "text": "She wore it for a long time."
      },
      "a105-s7-05": {
        "text": "And a folded sheet of paper."
      },
      "a105-s7-06": {
        "text": "A copy of the task list, in her own handwriting."
      },
      "a105-s7-07": {
        "text": "\"She said she wanted to keep one,\" Xiaoyu said. \"She said Teacher's copy was Teacher's, and she wanted one of her own.\""
      },
      "a105-s7-08": {
        "text": "Goto turned the sheet over."
      },
      "a105-s7-09": {
        "text": "On the back was a line in pencil, blurred by the water, still readable:"
      },
      "a105-s7-10": {
        "text": "Teacher, if I die, does that make me sorry to you."
      },
      "a105-s7-11": {
        "text": "He stared at that line."
      },
      "a105-s7-12": {
        "text": "After a long time, he said: \"No.\""
      },
      "a105-s7-13": {
        "text": "He said: \"You did nothing wrong by me.\""
      },
      "a105-s7-14": {
        "text": "He said it to the sheet of paper."
      },
      "a105-s7-15": {
        "text": "No one answered him."
      },
      "a105-s7-16": {
        "text": "His hands wouldn't stop shaking."
      },
      "a105-s8-01": {
        "text": "On the way back to the hotel, he crossed a bridge."
      },
      "a105-s8-02": {
        "text": "He stopped in the middle and looked down."
      },
      "a105-s8-03": {
        "text": "The water was quiet."
      },
      "a105-s8-04": {
        "text": "Nothing could be seen at the bottom."
      },
      "a105-s8-05": {
        "text": "He wondered suddenly: when she jumped, did she look down too."
      },
      "a105-s8-06": {
        "text": "What did she see."
      },
      "a105-s9-01": {
        "text": "That night he opened his computer."
      },
      "a105-s9-02": {
        "text": "The line was still in the report:"
      },
      "a105-s9-03": {
        "text": "\"We cannot find the reporter at all.\""
      },
      "a105-s9-04": {
        "text": "After it he typed:"
      },
      "a105-s9-05": {
        "text": "\"Later, we concluded that the reporter was deceased.\""
      },
      "a105-s9-06": {
        "text": "He didn't delete it."
      },
      "a105-s9-07": {
        "text": "He stared at the word \"deceased\" for a long time."
      },
      "a105-s9-08": {
        "text": "Then he typed a line:"
      },
      "a105-s9-09": {
        "text": "\"She isn't dead.\""
      },
      "a105-s9-10": {
        "text": "Deleted it again."
      },
      "a105-s9-11": {
        "text": "He sat in the dark and listened to the rain outside."
      },
      "a105-s10-01": {
        "text": "Goto wished she weren't dead."
      },
      "a105-s10-02": {
        "text": "But the police had pulled Gin's body out of the river."
      },
      "a105-s11-01": {
        "text": "He opened another document."
      },
      "a105-s11-02": {
        "text": "Ayaka's chat logs were saved in it."
      },
      "a105-s11-03": {
        "text": "He thought: why did Anti-Dissociation still kill someone?"
      },
      "a105-s11-04": {
        "text": "After a while he thought again:"
      },
      "a105-s11-05": {
        "text": "Then what about Dissociation?"
      }
    }
  },
  "act2-01": {
    "numberLabel": "Act II · 01",
    "title": "Ultramarine and White",
    "date": "Oct 2023 — Feb 2024",
    "scenes": {
      "a201-s1": {
        "label": "10.05",
        "time": "Oct 5, 2023"
      },
      "a201-s2": {
        "label": "The fierce cat & ultramarine white",
        "time": "Nov 2023"
      },
      "a201-s3": {
        "label": "Midnight kitchen",
        "time": "Nov 2023"
      },
      "a201-s4": {
        "label": "Psychiatry",
        "time": "Late Nov 2023"
      },
      "a201-s5": {
        "label": "DXM & AMA",
        "time": "Dec 2023"
      },
      "a201-s6": {
        "label": "January, early hours",
        "time": "Jan 2024"
      },
      "a201-s7": {
        "label": "Dreamed of a deskmate",
        "time": "Jan 2024"
      },
      "a201-s8": {
        "label": "Drugs and alcohol",
        "time": "Feb 2024"
      },
      "a201-s9": {
        "label": "No hope",
        "time": "Mid-Feb 2024"
      },
      "a201-s10": {
        "label": "Overdose",
        "time": "Evening, Feb 17, 2024"
      },
      "a201-s11": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a201-s11-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "In time"
        }
      },
      "a201-s1-01": {
        "text": "October 5, 2023, 2:36 in the afternoon."
      },
      "a201-s1-02": {
        "text": "His phone lit up."
      },
      "a201-s1-03": {
        "text": "Big bro! You're actually Teacher Goto from the group!"
      },
      "a201-s1-04": {
        "text": "(starstruck)"
      },
      "a201-s1-05": {
        "text": "He looked for two seconds, then replied:"
      },
      "a201-s1-06": {
        "text": "What?"
      },
      "a201-s1-07": {
        "text": "you"
      },
      "a201-s1-08": {
        "text": "are actually in the group."
      },
      "a201-s1-09": {
        "text": "The friend request note had a single line:"
      },
      "a201-s1-10": {
        "text": "I've read all your articles."
      },
      "a201-s1-11": {
        "text": "Only later did he learn her name was Ayaka."
      },
      "a201-s1-12": {
        "text": "Everyone called him Goto. She called him Bocchi-chan."
      },
      "a201-s2-01": {
        "text": "In November, she sent a message."
      },
      "a201-s2-02": {
        "text": "Um… could you swap the illustrations in that document for mine? I drew them following the steps."
      },
      "a201-s2-03": {
        "text": "Sure. What name should I credit?"
      },
      "a201-s2-04": {
        "text": "Do you even have to ask?"
      },
      "a201-s2-05": {
        "text": "So the site gained an illustrator."
      },
      "a201-s2-06": {
        "text": "The first drawing was a cat."
      },
      "a201-s2-07": {
        "text": "The pencil lines pressed hard. The ears were crooked. The eyes were mean."
      },
      "a201-s2-08": {
        "text": "That cat is mean."
      },
      "a201-s2-09": {
        "text": "I'll do a better one another day!"
      },
      "a201-s2-10": {
        "text": "No rush."
      },
      "a201-s2-11": {
        "text": "A few days later she sent another."
      },
      "a201-s2-12": {
        "text": "A heavy grey lies on the paper, pressed down low, one narrow strip of light left at the paper's edge."
      },
      "a201-s2-13": {
        "text": "This one is really grey."
      },
      "a201-s2-14": {
        "text": "It's not grey. It's ultramarine and white."
      },
      "a201-s2-15": {
        "text": "He looked at that drawing for a long time."
      },
      "a201-s2-16": {
        "text": "He couldn't have said why."
      },
      "a201-s2-17": {
        "text": "Someone at the bottom of the site asked what blue that drawing used."
      },
      "a201-s2-18": {
        "text": "He passed the question on to her."
      },
      "a201-s2-19": {
        "text": "Two days later she had him pass the answer back:"
      },
      "a201-s2-20": {
        "text": "It's not blue."
      },
      "a201-s2-21": {
        "text": "It's ultramarine."
      },
      "a201-s3-01": {
        "text": "She started showing him other things."
      },
      "a201-s3-02": {
        "text": "A kitchen late at night."
      },
      "a201-s3-03": {
        "text": "The pot sat on the stove, the burner already off, a thin layer of white fat set on the soup."
      },
      "a201-s3-04": {
        "text": "The window was fogged, fog making the streetlight outside go fuzzy."
      },
      "a201-s3-05": {
        "text": "Done!"
      },
      "a201-s3-06": {
        "text": "My sister's asleep. I can use the kitchen for a bit."
      },
      "a201-s3-07": {
        "text": "Your sister doesn't let you into the kitchen?"
      },
      "a201-s3-08": {
        "text": "Yeah! Only once she's asleep."
      },
      "a201-s3-09": {
        "text": "I draw night things a bit brighter."
      },
      "a201-s3-10": {
        "text": "She drew the cats downstairs, the puddles after rain, the convenience store still lit at half past two."
      },
      "a201-s3-11": {
        "text": "One day she sent a long message."
      },
      "a201-s3-12": {
        "text": "Fully dissociated, can only lie there with my eyes shut. Can't tell if I'm dreaming or awake."
      },
      "a201-s3-13": {
        "text": "Waking up in bed, struggling to look at the room, everything garish and strange. Like a horror film. Either I pass out or I die. Very real."
      },
      "a201-s3-14": {
        "text": "Every time I can't hold out until I get out of bed…"
      },
      "a201-s3-15": {
        "text": "He replied:"
      },
      "a201-s3-16": {
        "text": "That abyss. Is it a black hollow?"
      },
      "a201-s3-17": {
        "text": "A long time passed."
      },
      "a201-s3-18": {
        "text": "Yeah."
      },
      "a201-s3-19": {
        "text": "Later, a few passages in his document came from her."
      },
      "a201-s4-01": {
        "text": "At the end of November, she went to the psychiatric department."
      },
      "a201-s4-02": {
        "text": "Bocchi, I went to the hospital today."
      },
      "a201-s4-03": {
        "text": "What hospital?"
      },
      "a201-s4-04": {
        "text": "Psychiatry. My sister dragged me there."
      },
      "a201-s4-05": {
        "text": "Three hours in line. Five minutes with the doctor."
      },
      "a201-s4-06": {
        "text": "He asked if I had been wanting to hurt anyone lately."
      },
      "a201-s4-07": {
        "text": "Then asked if I wanted to hurt myself."
      },
      "a201-s4-08": {
        "text": "And if I could still go to class."
      },
      "a201-s4-09": {
        "text": "Then he gave me a box of pills. Said take them four weeks and my mood would be stable."
      },
      "a201-s4-10": {
        "text": "What pills?"
      },
      "a201-s4-11": {
        "text": "Antidepressants. I didn't remember the name."
      },
      "a201-s4-12": {
        "text": "I asked him—would I be happy on them?"
      },
      "a201-s4-13": {
        "text": "He said my mood would be a bit more stable."
      },
      "a201-s4-14": {
        "text": "Bocchi, stable isn't what I want."
      },
      "a201-s4-15": {
        "text": "I just don't want to feel this awful."
      },
      "a201-s4-16": {
        "text": "He looked at those lines and didn't reply for a long time."
      },
      "a201-s4-17": {
        "text": "I took them too."
      },
      "a201-s4-18": {
        "text": "You took them too?"
      },
      "a201-s4-19": {
        "text": "Three months. I didn't get better. Only sleepy."
      },
      "a201-s4-20": {
        "text": "The doctor asked if I was better. I said a little better."
      },
      "a201-s4-21": {
        "text": "He told me to keep taking them."
      },
      "a201-s4-22": {
        "text": "So what do I do?"
      },
      "a201-s4-23": {
        "text": "So in the end, I write it myself."
      },
      "a201-s4-24": {
        "text": "What about the follow-up?"
      },
      "a201-s4-25": {
        "text": "Next month."
      },
      "a201-s4-26": {
        "text": "Next month is so far away."
      },
      "a201-s4-27": {
        "text": "A while later she sent more:"
      },
      "a201-s4-28": {
        "text": "The homeroom teacher told my sister, come back to school once her mood is stable."
      },
      "a201-s4-29": {
        "text": "My sister said, as long as she's stable that's good."
      },
      "a201-s4-30": {
        "text": "What even is stable?"
      },
      "a201-s4-31": {
        "text": "They say it means being able to attend class normally, not kick up a fuss, not have anything happen."
      },
      "a201-s4-32": {
        "text": "Isn't that a dead person?"
      },
      "a201-s4-33": {
        "text": "He looked at those words and didn't argue."
      },
      "a201-s4-34": {
        "text": "Bocchi, can I ask you something."
      },
      "a201-s4-35": {
        "text": "Ask."
      },
      "a201-s4-36": {
        "text": "If a teacher says a problem has no solution, does that really mean there's no answer?"
      },
      "a201-s4-37": {
        "text": "Depends on the range you look in."
      },
      "a201-s4-38": {
        "text": "Not in the real numbers. There is one in the complex numbers."
      },
      "a201-s4-39": {
        "text": "It's called an imaginary root."
      },
      "a201-s4-40": {
        "text": "Then does it count as existing?"
      },
      "a201-s4-41": {
        "text": "It exists in its own place."
      },
      "a201-s4-42": {
        "text": "A long time passed before she replied:"
      },
      "a201-s4-43": {
        "text": "Like me."
      },
      "a201-s4-44": {
        "text": "He read the words \"like me\" many times."
      },
      "a201-s4-45": {
        "text": "That night, in his document, he revised the section on \"Dissociation\" once more."
      },
      "a201-s4-46": {
        "text": "Halfway through, he stopped and remembered his own first visit to the clinic."
      },
      "a201-s4-47": {
        "text": "The doctor had asked the same way."
      },
      "a201-s4-48": {
        "text": "Asked whether he wanted to hurt anyone, whether he wanted to hurt himself."
      },
      "a201-s4-49": {
        "text": "Then wrote a box of pills and said, get stable first."
      },
      "a201-s4-50": {
        "text": "He took them for three months."
      },
      "a201-s4-51": {
        "text": "Every day sleepy, as if behind a pane of glass."
      },
      "a201-s4-52": {
        "text": "\"As long as he's stable, that's good.\" Later the family said the same thing."
      },
      "a201-s4-53": {
        "text": "He didn't explain further."
      },
      "a201-s4-54": {
        "text": "He closed that document and opened the page for Ayaka."
      },
      "a201-s5-01": {
        "text": "In December, the drugs in their chat window all had nicknames."
      },
      "a201-s5-02": {
        "text": "Dextromethorphan went by DXM."
      },
      "a201-s5-03": {
        "text": "Amantadine went by AMA."
      },
      "a201-s5-04": {
        "text": "Did you buy the magnesium L-threonate?"
      },
      "a201-s5-05": {
        "text": "No money, nya. All the money went to DXM."
      },
      "a201-s5-06": {
        "text": "Still enough paint?"
      },
      "a201-s5-07": {
        "text": "Enough. Whatever was left after DXM went to paint."
      },
      "a201-s5-08": {
        "text": "She scraped the dried paint off, soaked it loose, and used it again."
      },
      "a201-s5-09": {
        "text": "One morning."
      },
      "a201-s5-10": {
        "text": "Bocchi Bocchi, please don't hate me."
      },
      "a201-s5-11": {
        "text": "I don't hate you. But this is what you bring on yourself."
      },
      "a201-s5-12": {
        "text": "What did I do to myself that made me feel bad? I don't even know."
      },
      "a201-s5-13": {
        "text": "Depersonalization. It keeps you from seeing your own mistakes."
      },
      "a201-s5-14": {
        "text": "Ugh. I know I was wrong, stop scolding."
      },
      "a201-s5-15": {
        "text": "It'll be fine once I take the MgT."
      },
      "a201-s5-16": {
        "text": "Yeah. All I can do is hope."
      },
      "a201-s5-17": {
        "text": "Don't make me sound like there's no saving me!"
      },
      "a201-s5-18": {
        "text": "Though it kind of is like that."
      },
      "a201-s5-19": {
        "text": "I've always been listening to what you say."
      },
      "a201-s5-20": {
        "text": "He stared at that last line for a while."
      },
      "a201-s6-01": {
        "text": "January. Past midnight."
      },
      "a201-s6-02": {
        "text": "Cognition and perception. Two different things."
      },
      "a201-s6-03": {
        "text": "I know."
      },
      "a201-s6-04": {
        "text": "Ah. Something's wrong with my cognition. My feeling is fine."
      },
      "a201-s6-05": {
        "text": "I can feel love, but my cognition has a problem, so it decides it isn't love."
      },
      "a201-s6-06": {
        "text": "I'm crazy. (Conclusion)"
      },
      "a201-s6-07": {
        "text": "Then what am I?"
      },
      "a201-s6-08": {
        "text": "The reply came fast:"
      },
      "a201-s6-09": {
        "text": "Savior Bocchi!"
      },
      "a201-s6-10": {
        "text": "He laughed once."
      },
      "a201-s6-11": {
        "text": "After the laugh, he looked again at the line \"I can feel love, but my cognition has a problem\"."
      },
      "a201-s6-12": {
        "text": "He didn't reply again."
      },
      "a201-s7-01": {
        "text": "There were easier times too."
      },
      "a201-s7-02": {
        "text": "Doc, AMA says it tastes better than DXM. What do you think?"
      },
      "a201-s7-03": {
        "text": "Joke collection, plus one."
      },
      "a201-s7-04": {
        "text": "Bocchi-chan, I dreamed about you yesterday."
      },
      "a201-s7-05": {
        "text": "I dreamed you ran to our school and sat next to me. We were deskmates!"
      },
      "a201-s7-06": {
        "text": "During chemistry you even talked with me about OverdoseWiki."
      },
      "a201-s7-07": {
        "text": "Chemistry?"
      },
      "a201-s7-08": {
        "text": "Yeah! You had a thick stack of printouts."
      },
      "a201-s7-09": {
        "text": "I sneaked a look. It was all words…"
      },
      "a201-s7-10": {
        "text": "Did you even listen to the lesson?"
      },
      "a201-s7-11": {
        "text": "No."
      },
      "a201-s7-12": {
        "text": "Not like I'd understand it anyway."
      },
      "a201-s8-01": {
        "text": "In February, she asked a question."
      },
      "a201-s8-02": {
        "text": "Can you tell me what those meds and alcohol do together?"
      },
      "a201-s8-03": {
        "text": "The mechanism. You know."
      },
      "a201-s8-04": {
        "text": "I won't answer."
      },
      "a201-s8-05": {
        "text": "Why?"
      },
      "a201-s8-06": {
        "text": "I don't want to become someone who points a killer's way."
      },
      "a201-s8-07": {
        "text": "A while later."
      },
      "a201-s8-08": {
        "text": "You didn't do anything wrong. Don't go carrying it, okay?"
      },
      "a201-s8-09": {
        "text": "It's fine. Nobody will know it was you who taught me."
      },
      "a201-s8-10": {
        "text": "Nobody taught you. Stop asking."
      },
      "a201-s8-11": {
        "text": "The screen was quiet for a long time."
      },
      "a201-s8-12": {
        "text": "There has to be someone you can trust."
      },
      "a201-s8-13": {
        "text": "Then can I trust you?"
      },
      "a201-s8-14": {
        "text": "He looked at that line, fingers resting on the keyboard for a long time."
      },
      "a201-s8-15": {
        "text": "In the end he replied:"
      },
      "a201-s8-16": {
        "text": "You can."
      },
      "a201-s9-01": {
        "text": "Mid-February, she started saying \"no saving me\"."
      },
      "a201-s9-02": {
        "text": "I feel like there's really nothing left of me."
      },
      "a201-s9-03": {
        "text": "The thought of suicide is stronger than before…"
      },
      "a201-s9-04": {
        "text": "Bocchi, am I a terrible person?"
      },
      "a201-s9-05": {
        "text": "No."
      },
      "a201-s9-06": {
        "text": "Then why does nobody want me?"
      },
      "a201-s9-07": {
        "text": "He looked at that line."
      },
      "a201-s9-08": {
        "text": "Outside, it was already dark."
      },
      "a201-s9-09": {
        "text": "He typed a few words, deleted them, typed again."
      },
      "a201-s9-10": {
        "text": "What he finally sent was three words:"
      },
      "a201-s9-11": {
        "text": "I'm here."
      },
      "a201-s10-01": {
        "text": "February seventeenth."
      },
      "a201-s10-02": {
        "text": "That evening, he got a message."
      },
      "a201-s10-03": {
        "text": "Bocchi."
      },
      "a201-s10-04": {
        "text": "I took the pills…"
      }
    }
  },
  "act2-02": {
    "numberLabel": "Act II · 02",
    "title": "In Time",
    "date": "Feb — Apr 2024",
    "scenes": {
      "a202-s1": {
        "label": "The first suicide",
        "time": "Feb 2024"
      },
      "a202-s2": {
        "label": "March",
        "time": "Mar 2024"
      },
      "a202-s3": {
        "label": "The balcony",
        "time": "Late night, Apr 3"
      },
      "a202-s4": {
        "label": "The closed ward",
        "time": "Apr 4"
      },
      "a202-s5": {
        "label": "Regret",
        "time": "Apr 21"
      },
      "a202-s6": {
        "label": "Afterglow",
        "time": "Early hours, Apr 22"
      },
      "a202-s7": {
        "label": "Still in the shrink wrap",
        "time": "Apr 2024"
      },
      "a202-s8": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a202-s8-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "The promise"
        }
      },
      "a202-s1-01": {
        "text": "That night, Ayaka tried to kill herself for the first time."
      },
      "a202-s1-02": {
        "text": "She swallowed them without hesitating."
      },
      "a202-s1-03": {
        "text": "The pills were bitter."
      },
      "a202-s1-04": {
        "text": "But life is more bitter."
      },
      "a202-s1-05": {
        "text": "When they brought her back, she had her stomach pumped at the hospital."
      },
      "a202-s1-06": {
        "text": "Goto stayed by his phone all night and didn't sleep."
      },
      "a202-s1-07": {
        "text": "Less than two days after she got out, she messaged again."
      },
      "a202-s1-08": {
        "text": "Bocchi."
      },
      "a202-s1-09": {
        "text": "I took them again…"
      },
      "a202-s1-10": {
        "text": "Why?"
      },
      "a202-s1-11": {
        "text": "She came to see me."
      },
      "a202-s1-12": {
        "text": "She sent one message. Just one."
      },
      "a202-s1-13": {
        "text": "And you swallowed them again?"
      },
      "a202-s1-14": {
        "text": "Yeah…"
      },
      "a202-s1-15": {
        "text": "I know. Reckless. Stupid."
      },
      "a202-s1-16": {
        "text": "He stared at the screen and for a long while couldn't say a word."
      },
      "a202-s2-01": {
        "text": "In March, her state got worse bit by bit."
      },
      "a202-s2-02": {
        "text": "Reality feels so unreal."
      },
      "a202-s2-03": {
        "text": "I can't feel where I am."
      },
      "a202-s2-04": {
        "text": "Don't tell me there's no saving me…"
      },
      "a202-s2-05": {
        "text": "Now I'm not only depersonalized, I hear lots of voices from nowhere."
      },
      "a202-s2-06": {
        "text": "It's quiet outside. When I settle down I can't feel myself at all. The more I try to feel it, the more it's like standing on the edge of an abyss, and the next second my mood will break."
      },
      "a202-s2-07": {
        "text": "Schizophrenia…"
      },
      "a202-s2-08": {
        "text": "ugh, save me, Bocchi."
      },
      "a202-s2-09": {
        "text": "I haven't slept for days. Every time I just pass out from exhaustion."
      },
      "a202-s2-10": {
        "text": "I feel like the moment I close my eyes I'll fall into madness."
      },
      "a202-s2-11": {
        "text": "What kind of madness?"
      },
      "a202-s2-12": {
        "text": "Hearing more voices than usual."
      },
      "a202-s2-13": {
        "text": "Feeling more directly that I don't exist."
      },
      "a202-s2-14": {
        "text": "The world feels rotten."
      },
      "a202-s2-15": {
        "text": "That feeling makes me feel awful."
      },
      "a202-s2-16": {
        "text": "A lot of like, I can't stand it."
      },
      "a202-s2-17": {
        "text": "He told her to see a doctor."
      },
      "a202-s2-18": {
        "text": "She said she wouldn't go."
      },
      "a202-s2-19": {
        "text": "Eat on time first. Don't stay by yourself."
      },
      "a202-s2-20": {
        "text": "Okay…"
      },
      "a202-s3-01": {
        "text": "April third, late at night."
      },
      "a202-s3-02": {
        "text": "Should I"
      },
      "a202-s3-03": {
        "text": "have jumped already?"
      },
      "a202-s3-04": {
        "text": "He saw the messages and called her at once."
      },
      "a202-s3-05": {
        "text": "It rang a long time before she picked up."
      },
      "a202-s3-06": {
        "text": "\"Where are you?\""
      },
      "a202-s3-07": {
        "text": "\"On the balcony.\""
      },
      "a202-s3-08": {
        "text": "\"Go back in.\""
      },
      "a202-s3-09": {
        "text": "\"Bocchi—\""
      },
      "a202-s3-10": {
        "text": "\"Go back in. Now.\""
      },
      "a202-s3-11": {
        "text": "Wind came down the line."
      },
      "a202-s3-12": {
        "text": "After a while, he heard her footsteps going back in."
      },
      "a202-s3-13": {
        "text": "\"I'm back in,\" she said."
      },
      "a202-s3-14": {
        "text": "\"Close the window.\""
      },
      "a202-s3-15": {
        "text": "\"Closed.\""
      },
      "a202-s3-16": {
        "text": "He leaned back in the chair. His palms were soaked."
      },
      "a202-s4-01": {
        "text": "On April fourth, she tried to climb onto the balcony again."
      },
      "a202-s4-02": {
        "text": "Her sister said on the phone afterwards that she had held on to Ayaka with everything, and couldn't hold her."
      },
      "a202-s4-03": {
        "text": "Goto told her to call the police."
      },
      "a202-s4-04": {
        "text": "The police came and took her to the mental health centre, where she was put in a closed ward."
      },
      "a202-s4-05": {
        "text": "That night she sent her last message:"
      },
      "a202-s4-06": {
        "text": "I'm sorry…"
      },
      "a202-s4-07": {
        "text": "I don't deserve to…"
      },
      "a202-s5-01": {
        "text": "April twenty-first, 4:06 in the afternoon."
      },
      "a202-s5-02": {
        "text": "I'm sorry"
      },
      "a202-s5-03": {
        "text": "Bocchi"
      },
      "a202-s5-04": {
        "text": "Am I stupid and awful and did I let R down so badly?"
      },
      "a202-s5-05": {
        "text": "I'm scared, I'm terrified"
      },
      "a202-s5-06": {
        "text": "Is there still time if I turn back?"
      },
      "a202-s5-07": {
        "text": "I'm so sorry"
      },
      "a202-s5-08": {
        "text": "I'm sorry…"
      },
      "a202-s5-09": {
        "text": "Bocchi, I've made up my mind to take the antidepressants properly from now on, and never od again."
      },
      "a202-s5-10": {
        "text": "I'm so ashamed… I'm just a fucking animal."
      },
      "a202-s5-11": {
        "text": "I want to walk out of this."
      },
      "a202-s5-12": {
        "text": "rabbit"
      },
      "a202-s5-13": {
        "text": "I'm so sorry to R."
      },
      "a202-s5-14": {
        "text": "Bocchi, please, when you have a moment, reply to me, so I can pass on how sorry I am."
      },
      "a202-s5-15": {
        "text": "He replied:"
      },
      "a202-s5-16": {
        "text": "There's still time."
      },
      "a202-s5-17": {
        "text": "There's always still time."
      },
      "a202-s5-18": {
        "text": "After sending it, he typed another line:"
      },
      "a202-s5-19": {
        "text": "I don't know."
      },
      "a202-s5-20": {
        "text": "I hope there's still time."
      },
      "a202-s5-21": {
        "text": "Deleted it."
      },
      "a202-s6-01": {
        "text": "April twenty-second, 1:11 in the morning."
      },
      "a202-s6-02": {
        "text": "Bocchi"
      },
      "a202-s6-03": {
        "text": "you there?"
      },
      "a202-s6-04": {
        "text": "I want to ask what Afterglow feels like, the symptoms."
      },
      "a202-s6-05": {
        "text": "Look at the case. The one on the site, \"Growing Up Again\"."
      },
      "a202-s6-06": {
        "text": "Alright."
      },
      "a202-s6-07": {
        "text": "A while later she sent more:"
      },
      "a202-s6-08": {
        "text": "Sigh, honestly, after I od'd on 2t AMA and 48 DXM, I slept a long time."
      },
      "a202-s6-09": {
        "text": "Woke up and felt whole!"
      },
      "a202-s6-10": {
        "text": "Remembering stuff with R, so happy. Then I went and moved around—felt totally enlightened."
      },
      "a202-s6-11": {
        "text": "Before that my mood and head were awful, od for days in a row."
      },
      "a202-s6-12": {
        "text": "But I'm scared. Scared my body couldn't take it and this is just a last flare before the end."
      },
      "a202-s6-13": {
        "text": "Can you tell me which it is?"
      },
      "a202-s6-14": {
        "text": "He stared at those lines for a long time."
      },
      "a202-s6-15": {
        "text": "Then he typed:"
      },
      "a202-s6-16": {
        "text": "That's Afterglow."
      },
      "a202-s6-17": {
        "text": "The reply came fast."
      },
      "a202-s6-18": {
        "text": "Really?"
      },
      "a202-s6-19": {
        "text": "Bocchi, have you had it too?"
      },
      "a202-s6-20": {
        "text": "I have."
      },
      "a202-s6-21": {
        "text": "Everything was interesting."
      },
      "a202-s6-22": {
        "text": "Even now I want to go back once more."
      },
      "a202-s6-23": {
        "text": "Then can I get better too?"
      },
      "a202-s6-24": {
        "text": "You can."
      },
      "a202-s6-25": {
        "text": "That's great!"
      },
      "a202-s6-26": {
        "text": "Then I want to live properly!"
      },
      "a202-s7-01": {
        "text": "After that day, she said she would take her medication properly."
      },
      "a202-s7-02": {
        "text": "She said this time it was real."
      },
      "a202-s7-03": {
        "text": "She'd start tomorrow."
      },
      "a202-s7-04": {
        "text": "She said once she'd taken them, she'd be able to walk out."
      },
      "a202-s7-05": {
        "text": "She said it so seriously."
      },
      "a202-s7-06": {
        "text": "He believed her."
      },
      "a202-s7-07": {
        "text": "Only later did he learn she never took a single one."
      },
      "a202-s7-08": {
        "text": "She sent him a photo."
      },
      "a202-s7-09": {
        "text": "A box of antidepressants on the desk, shrink wrap still on."
      },
      "a202-s7-10": {
        "text": "I'll start tomorrow."
      },
      "a202-s7-11": {
        "text": "Okay."
      },
      "a202-s7-12": {
        "text": "The next day, the box was still on the desk."
      },
      "a202-s7-13": {
        "text": "Day after tomorrow, then."
      },
      "a202-s7-14": {
        "text": "Remember to take them."
      },
      "a202-s7-15": {
        "text": "Mm."
      },
      "a202-s7-16": {
        "text": "Bocchi, will these pills turn me into wood?"
      },
      "a202-s7-17": {
        "text": "What do you mean?"
      },
      "a202-s7-18": {
        "text": "The doctor said it takes four weeks to work. Said my mood would be steady on them."
      },
      "a202-s7-19": {
        "text": "I'm steady enough already. Steady as a still pond."
      },
      "a202-s7-20": {
        "text": "I'm afraid once I take them I won't even feel the bad part."
      },
      "a202-s7-21": {
        "text": "Then I really won't know where I am."
      },
      "a202-s7-22": {
        "text": "Take them first. We'll talk after."
      },
      "a202-s7-23": {
        "text": "Fine…"
      },
      "a202-s7-24": {
        "text": "Two more days passed. The box was still on the desk."
      },
      "a202-s7-25": {
        "text": "I'll take them once this stretch is over."
      },
      "a202-s7-26": {
        "text": "No use taking them right now."
      },
      "a202-s7-27": {
        "text": "There's still time."
      },
      "a202-s7-28": {
        "text": "Mm…"
      },
      "a202-s7-29": {
        "text": "She still asked when he had time, wanted him to carry her in a game."
      },
      "a202-s7-30": {
        "text": "That shooter?"
      },
      "a202-s7-31": {
        "text": "Yeah!"
      },
      "a202-s7-32": {
        "text": "I'm really bad at it."
      },
      "a202-s7-33": {
        "text": "I'll carry you."
      },
      "a202-s7-34": {
        "text": "April twenty-seventh. Her birthday."
      },
      "a202-s7-35": {
        "text": "Bocchi! It's my birthday today!"
      },
      "a202-s7-36": {
        "text": "Happy birthday."
      },
      "a202-s7-37": {
        "text": "I want a present!"
      },
      "a202-s7-38": {
        "text": "What?"
      },
      "a202-s7-39": {
        "text": "When I'm better, will you play that block-building game with me?"
      },
      "a202-s7-40": {
        "text": "Okay."
      },
      "a202-s7-41": {
        "text": "We don't have it at home. I've only watched other people play online."
      },
      "a202-s7-42": {
        "text": "When you move out, I'll set up a tunnel for you."
      },
      "a202-s7-43": {
        "text": "Really?"
      },
      "a202-s7-44": {
        "text": "Really."
      },
      "a202-s7-45": {
        "text": "Then it's a deal!"
      },
      "a202-s7-46": {
        "text": "Deal."
      },
      "a202-s7-47": {
        "text": "That day she sent a lot of messages."
      },
      "a202-s7-48": {
        "text": "About what candy she liked as a kid."
      },
      "a202-s7-49": {
        "text": "About an orange cat downstairs that won't let anyone touch it."
      },
      "a202-s7-50": {
        "text": "About wanting to draw a bigger picture, and mail it to him once it was done."
      },
      "a202-s7-50b": {
        "text": "About wanting to draw a window."
      },
      "a202-s7-50c": {
        "text": "About the evening sky outside it, because there was still light then."
      },
      "a202-s7-51": {
        "text": "He read them one by one, now and then replying with an \"mm\"."
      },
      "a202-s7-52": {
        "text": "He thought: she'll get better."
      },
      "a202-s7-53": {
        "text": "Then he thought: if she gets better, that proves Recovery Techniques is right."
      },
      "a202-s7-54": {
        "text": "He put his phone away and leaned back in the chair."
      },
      "a202-s7-55": {
        "text": "Outside the window, the sky was very blue."
      }
    }
  },
  "act2-03": {
    "numberLabel": "Act II · 03",
    "title": "So Many Bugs in the Room",
    "date": "Apr — May 2024",
    "scenes": {
      "a203-s1": {
        "label": "Stable",
        "time": "Apr 2024"
      },
      "a203-s2": {
        "label": "Bugs",
        "time": "Apr 29, 23:33"
      },
      "a203-s3": {
        "label": "Still handing it to others",
        "time": "Apr 30"
      },
      "a203-s4": {
        "label": "Shorter and shorter",
        "time": "Early May 2024"
      },
      "a203-s5": {
        "label": "The Last Night",
        "time": "Night, May 4"
      },
      "a203-s6": {
        "label": "06:49",
        "time": "May 5, 2024"
      },
      "a203-s7": {
        "label": "The unsent message",
        "time": "May 5, 2024"
      },
      "a203-s8": {
        "label": "The unfinished painting",
        "time": "Night, May 3"
      },
      "a203-s9": {
        "label": "Hung on the wall",
        "time": "A few days later"
      },
      "a203-s10": {
        "label": "The pill box",
        "time": "May 2024"
      },
      "a203-s11": {
        "label": "A private message",
        "time": "A few days later"
      },
      "a203-s12": {
        "label": "Why did dissociation kill too",
        "time": "Later"
      },
      "a203-s13": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a203-s13-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "Stay?"
        }
      },
      "a203-s1-01": {
        "text": "In April, she spent a few days in the closed ward."
      },
      "a203-s1-02": {
        "text": "Later, her sister remembered those days as quiet."
      },
      "a203-s1-03": {
        "text": "She didn't make trouble, and hardly spoke."
      },
      "a203-s1-04": {
        "text": "She ate on time, slept on time, took whatever was given."
      },
      "a203-s1-05": {
        "text": "\"She's stable,\" the doctor said. \"She can go home.\""
      },
      "a203-s1-06": {
        "text": "Her sister asked what to do once she was home."
      },
      "a203-s1-07": {
        "text": "The doctor said, take the medication on time, come for follow-ups, come back if anything comes up."
      },
      "a203-s1-08": {
        "text": "The follow-up was set for next month."
      },
      "a203-s1-09": {
        "text": "The medication was a box of small white pills."
      },
      "a203-s1-10": {
        "text": "She took it home, left it on the desk, shrink wrap on."
      },
      "a203-s1-11": {
        "text": "\"Her mood is stable now,\" her sister told their mother."
      },
      "a203-s1-12": {
        "text": "Her mother let out a breath. \"Good, then.\""
      },
      "a203-s1-13": {
        "text": "\"As long as she's stable, it's fine.\""
      },
      "a203-s1-14": {
        "text": "When the homeroom teacher heard she was stable, he said: good, she can come back to class once she's stable."
      },
      "a203-s1-15": {
        "text": "No one asked her why it hurt."
      },
      "a203-s1-16": {
        "text": "What the doctor asked was whether she had thoughts of hurting others, whether she had thoughts of self-harm, whether she could attend class normally."
      },
      "a203-s2-01": {
        "text": "April twenty-ninth, 11:33 at night."
      },
      "a203-s2-02": {
        "text": "Her sister was talking in a group."
      },
      "a203-s2-03": {
        "text": "Ayaka took amantadine and screwed herself into schizophrenia I can't"
      },
      "a203-s2-04": {
        "text": "She says there are lots of bugs in my room."
      },
      "a203-s2-05": {
        "text": "Then she got to the guest room and heard me calling, heard me crying"
      },
      "a203-s2-06": {
        "text": "me:?"
      },
      "a203-s2-07": {
        "text": "Did she bang her head or what"
      },
      "a203-s2-08": {
        "text": "Someone in the group asked what bugs."
      },
      "a203-s2-09": {
        "text": "She said they were on the bed too."
      },
      "a203-s2-10": {
        "text": "I changed the sheets. There were no bugs."
      },
      "a203-s2-11": {
        "text": "After I changed them she said they were still there."
      },
      "a203-s2-12": {
        "text": "The antidepressants the doctor gave her were still on the desk. Not one blister opened."
      },
      "a203-s2-13": {
        "text": "She kept saying it would be fine once she took the MgT. She never bought the magnesium L-threonate either."
      },
      "a203-s2-14": {
        "text": "Goto looked at those messages."
      },
      "a203-s2-15": {
        "text": "He opened his chat with Ayaka."
      },
      "a203-s2-16": {
        "text": "Bocchi, there are so many bugs in my room…"
      },
      "a203-s2-17": {
        "text": "All broken glass. All over the floor."
      },
      "a203-s2-18": {
        "text": "If I step on it I bleed."
      },
      "a203-s2-19": {
        "text": "There are no bugs. There is no broken glass."
      },
      "a203-s2-20": {
        "text": "There are."
      },
      "a203-s2-21": {
        "text": "They're right there on the wall."
      },
      "a203-s2-22": {
        "text": "A while later."
      },
      "a203-s2-23": {
        "text": "Sorry… I'm having an episode again."
      },
      "a203-s3-01": {
        "text": "On April thirtieth, she was still finding drugs for other people."
      },
      "a203-s3-02": {
        "text": "She posted something, then deleted it."
      },
      "a203-s3-03": {
        "text": "Someone screenshotted it and asked if it was real."
      },
      "a203-s3-04": {
        "text": "Goto looked at the screenshot."
      },
      "a203-s3-05": {
        "text": "He thought: she's like this herself, and still handing things to other people."
      },
      "a203-s3-06": {
        "text": "Just like others had handed them to her back then."
      },
      "a203-s4-01": {
        "text": "At the start of May, her messages got shorter and shorter."
      },
      "a203-s4-02": {
        "text": "Sometimes a whole screen full of \"Bocchi\"."
      },
      "a203-s4-03": {
        "text": "Sometimes just a white cat face."
      },
      "a203-s4-04": {
        "text": "Sometimes not a single word."
      },
      "a203-s4-05": {
        "text": "On the evening of May fourth, she ran out of the flat once."
      },
      "a203-s4-06": {
        "text": "She lost her phone on the way back."
      },
      "a203-s4-07": {
        "text": "Her sister found an extra bottle of AMA in her room."
      },
      "a203-s4-08": {
        "text": "\"Where did she get the money?\" her sister asked."
      },
      "a203-s4-09": {
        "text": "Nobody knew."
      },
      "a203-s5-01": {
        "text": "That night, she played a game for a while."
      },
      "a203-s5-02": {
        "text": "Her sister remembered afterwards that she had been quiet that day. After the game, she even went and took a shower."
      },
      "a203-s5-03": {
        "text": "She wore a T-shirt. Before going back to her room, she even said \"goodnight\" to her sister."
      },
      "a203-s5-04": {
        "text": "At six in the morning, her sister woke up."
      },
      "a203-s5-05": {
        "text": "By the time her sister walked into the living room, day had broken."
      },
      "a203-s5-06": {
        "text": "There were people downstairs."
      },
      "a203-s5-07": {
        "text": "When the police came, her sister stood by the road of the compound, looking at that tree."
      },
      "a203-s5-08": {
        "text": "The tree's shadow covered most of it. She saw only one slipper."
      },
      "a203-s5-09": {
        "text": "The tenth floor."
      },
      "a203-s5-10": {
        "text": "Head broken, blood everywhere."
      },
      "a203-s5-11": {
        "text": "Dead on the spot."
      },
      "a203-s5-12": {
        "text": "Later the detective said: \"If she doesn't die today, she'll die tomorrow. If she doesn't die tomorrow, she'll die the day after.\""
      },
      "a203-s5-13": {
        "text": "Later he learned that she died of schizophrenia."
      },
      "a203-s5-14": {
        "text": "Bugs."
      },
      "a203-s5-15": {
        "text": "Broken glass."
      },
      "a203-s5-16": {
        "text": "People coming to take her."
      },
      "a203-s5-17": {
        "text": "In the end, it was the tenth floor."
      },
      "a203-s5-18": {
        "text": "Her sister said: \"I'm sorry. I didn't take care of her well enough.\""
      },
      "a203-s5-19": {
        "text": "Then she said: \"Her mother asked me why I didn't let her take her home.\""
      },
      "a203-s5-20": {
        "text": "\"Because Ayaka was afraid of her mother.\""
      },
      "a203-s5-21": {
        "text": "\"While she held her, she kept shouting, little sister, say something.\""
      },
      "a203-s6-01": {
        "text": "At 6:49, the group chat pinged."
      },
      "a203-s6-02": {
        "text": "Sorry, everyone."
      },
      "a203-s6-03": {
        "text": "Ayaka she… she killed herself."
      },
      "a203-s6-04": {
        "text": "Yesterday she was wandering outside. Someone took her to the station. I brought her home. And then today……"
      },
      "a203-s6-05": {
        "text": "Goto sat at the desk, looking at the screen."
      },
      "a203-s6-06": {
        "text": "He opened his chat with Ayaka and scrolled up."
      },
      "a203-s6-07": {
        "text": "From the first \"Big bro you're actually Teacher Goto from the group\", up through \"Do you even have to ask\", the mean cat with crooked ears, the ultramarine and white, the pot in the late-night kitchen, the empty eye-drop bottle, the half-used blister packs, the orange cat downstairs, the convenience store."
      },
      "a203-s6-08": {
        "text": "Up to the last message."
      },
      "a203-s6-09": {
        "text": "Bocchi, can I use it to stop myself caring about feelings?"
      },
      "a203-s6-10": {
        "text": "Don't do that."
      },
      "a203-s6-11": {
        "text": "Further down, that unfinished dream."
      },
      "a203-s6-12": {
        "text": "I want to draw…"
      },
      "a203-s6-13": {
        "text": "I want to draw something very big!"
      },
      "a203-s6-14": {
        "text": "He stared at it for a long time."
      },
      "a203-s7-01": {
        "text": "The next day, her phone was sent back."
      },
      "a203-s7-02": {
        "text": "In it was one message never sent, saved as a draft:"
      },
      "a203-s7-03": {
        "text": "Bocchi."
      },
      "a203-s7-04": {
        "text": "I want to walk out of this."
      },
      "a203-s8-01": {
        "text": "May third, nine at night."
      },
      "a203-s8-02": {
        "text": "At that hour, her sister was still awake."
      },
      "a203-s8-03": {
        "text": "Ayaka sent a drawing."
      },
      "a203-s8-04": {
        "text": "A window."
      },
      "a203-s8-05": {
        "text": "Outside the window, the evening sky. The clouds were bright."
      },
      "a203-s8-06": {
        "text": "The drawing was not finished."
      },
      "a203-s8-07": {
        "text": "The lower right corner was left empty."
      },
      "a203-s8-08": {
        "text": "The white of the paper."
      },
      "a203-s8-09": {
        "text": "No caption."
      },
      "a203-s8-10": {
        "text": "Of all the drawings she had sent, only this one had no caption."
      },
      "a203-s8-11": {
        "text": "After that, the chat window stopped."
      },
      "a203-s9-01": {
        "text": "A few days later, the drawing arrived in the post."
      },
      "a203-s9-02": {
        "text": "The tube was stiff cardboard."
      },
      "a203-s9-03": {
        "text": "Pulled out, the drawing was much bigger than on screen."
      },
      "a203-s9-04": {
        "text": "On the back, a line in pencil, very small:"
      },
      "a203-s9-05": {
        "text": "\"For Bocchi. When I finish it.\""
      },
      "a203-s9-06": {
        "text": "The lower right corner was still empty."
      },
      "a203-s9-07": {
        "text": "He hung it on the wall, facing the window."
      },
      "a203-s9-08": {
        "text": "In the evening, the light would reach that empty corner."
      },
      "a203-s9-09": {
        "text": "Stay a while, then move on."
      },
      "a203-s10-01": {
        "text": "Later her sister told him the box of antidepressants was still on the desk, shrink wrap on."
      },
      "a203-s10-02": {
        "text": "She had said she would take them properly."
      },
      "a203-s10-03": {
        "text": "In the end she never did."
      },
      "a203-s10-04": {
        "text": "She never took the MgT either."
      },
      "a203-s10-05": {
        "text": "Not once."
      },
      "a203-s10-06": {
        "text": "That night, he opened the site's archive of death reports and made a new entry."
      },
      "a203-s10-07": {
        "text": "Reporter: Ayaka."
      },
      "a203-s10-08": {
        "text": "Handler: Goto."
      },
      "a203-s10-09": {
        "text": "Time alive: sixteen years, two months."
      },
      "a203-s10-10": {
        "text": "Cause of death: ......"
      },
      "a203-s10-11": {
        "text": "He looked at what he had written."
      },
      "a203-s10-12": {
        "text": "Nothing was answered wrong."
      },
      "a203-s10-13": {
        "text": "Later he tried guessing her."
      },
      "a203-s10-14": {
        "text": "Everything he came up with sounded too much like his own words."
      },
      "a203-s10-15": {
        "text": "Afterwards he often wondered whether there was some great technique of forgetting."
      },
      "a203-s10-16": {
        "text": "The site had everything."
      },
      "a203-s10-17": {
        "text": "There was no technique for forgetting."
      },
      "a203-s10-18": {
        "text": "Those things, no matter how long passed, he remembered."
      },
      "a203-s11-01": {
        "text": "A few days later, her sister sent him a private message."
      },
      "a203-s11-02": {
        "text": "Mom told me to live well. I said I will."
      },
      "a203-s11-03": {
        "text": "That avatar never lit up again."
      },
      "a203-s12-01": {
        "text": "He sat at the desk, the computer on, a blank next page on the screen."
      },
      "a203-s12-02": {
        "text": "On it was the title:"
      },
      "a203-s12-03": {
        "text": "\"Why did Dissociation kill too?\""
      },
      "a203-s12-04": {
        "text": "He thought of her last drawing."
      },
      "a203-s12-05": {
        "text": "A window."
      },
      "a203-s12-06": {
        "text": "The evening sky."
      },
      "a203-s12-07": {
        "text": "The lower right corner left empty."
      },
      "a203-s12-08": {
        "text": "He still hadn't worked it out."
      }
    }
  },
  "finale": {
    "numberLabel": "Finale",
    "title": "The Second Afterglow",
    "date": "2026",
    "scenes": {
      "fin-s1": {
        "label": "The blank conclusion",
        "time": "Night"
      },
      "fin-s2": {
        "label": "Going back",
        "time": "The first afterglow"
      },
      "fin-s3": {
        "label": "The schoolyard and the magnesium ribbon",
        "time": "The first afterglow"
      },
      "fin-s4": {
        "label": "Waking",
        "time": "Early morning"
      },
      "fin-s5": {
        "label": "Falling",
        "time": ""
      },
      "fin-s6": {
        "label": "No dream",
        "time": ""
      },
      "fin-s7": {
        "label": "Just past six in the morning",
        "time": "Early morning"
      },
      "fin-s7b": {
        "label": "Afterglow",
        "time": ""
      },
      "fin-s8": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "fin-s8-c": {
        "prompt": "Oder, do you want to escape the Plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "Afterglow"
        }
      },
      "fin-s1-01": {
        "text": "By the time he closed the laptop, it was already dark."
      },
      "fin-s1-02": {
        "text": "The light in the room was off."
      },
      "fin-s1-03": {
        "text": "On the desk lay the book, Recovery Techniques, its last page still blank."
      },
      "fin-s1-04": {
        "text": "He picked up a pen and wrote on it:"
      },
      "fin-s1-05": {
        "text": "Hypothesis: Afterglow can be triggered."
      },
      "fin-s1-06": {
        "text": "Procedure: ……"
      },
      "fin-s1-07": {
        "text": "Phenomenon: ……"
      },
      "fin-s1-08": {
        "text": "Conclusion:"
      },
      "fin-s1-09": {
        "text": "The pen stopped after \"Conclusion\"."
      },
      "fin-s1-10": {
        "text": "He remembered a question Ayaka had asked him."
      },
      "fin-s1-11": {
        "text": "Bocchi, if a teacher says a problem has no solution, does that really mean there's no answer?"
      },
      "fin-s1-12": {
        "text": "Depends on the range you look in."
      },
      "fin-s1-13": {
        "text": "Not in the real numbers. There is one in the complex numbers."
      },
      "fin-s1-14": {
        "text": "It's called an imaginary root."
      },
      "fin-s1-15": {
        "text": "Then does it count as existing?"
      },
      "fin-s1-16": {
        "text": "It exists in its own place."
      },
      "fin-s1-17": {
        "text": "Like me…"
      },
      "fin-s1-18": {
        "text": "After \"Conclusion\" he wrote:"
      },
      "fin-s1-19": {
        "text": "No real solution."
      },
      "fin-s1-20": {
        "text": "He looked at it a while, then crossed it out."
      },
      "fin-s1-21": {
        "text": "A long time later, he put the pen down."
      },
      "fin-s1-22": {
        "text": "He thought of the patch of white paper Ayaka had left empty in the lower right corner."
      },
      "fin-s1-23": {
        "text": "Of Gin's water-wrinkled task list, still reading \"MgT\" on the first line."
      },
      "fin-s1-23b": {
        "text": "Of the time Ayaka said, \"Deal.\""
      },
      "fin-s1-24": {
        "text": "Of his own life, which seemed to have been spent always writing conclusions for other people, while the one page that was his own stayed empty forever."
      },
      "fin-s1-24b": {
        "text": "After the glass broke, what came clear was not the world. It was that he had no way out left."
      },
      "fin-s1-24c": {
        "text": "\"Abuse for the weak,\" he wrote. Only later did he understand: he had written it about himself."
      },
      "fin-s1-25": {
        "text": "He stood up, drew the curtain closed, then opened it again."
      },
      "fin-s1-26": {
        "text": "He set what was left within reach on the desk."
      },
      "fin-s1-27": {
        "text": "The way he had the first time."
      },
      "fin-s1-28": {
        "text": "\"One last time,\" he said."
      },
      "fin-s1-29": {
        "text": "Not clear who he was saying it to."
      },
      "fin-s2-01": {
        "text": "When the second Afterglow came, there was no schoolyard."
      },
      "fin-s2-02": {
        "text": "First came a wind."
      },
      "fin-s2-03": {
        "text": "In the wind were street sounds, the burnt-sweet smell of roasting chestnuts, the sound of a television."
      },
      "fin-s2-04": {
        "text": "When he opened his eyes again, he was back in the first Afterglow."
      },
      "fin-s2-05": {
        "text": "The day the results came out, the flat was unnaturally quiet."
      },
      "fin-s2-06": {
        "text": "No yelling, no slammed doors. The TV went on as usual."
      },
      "fin-s2-07": {
        "text": "That quiet was harder to sit through than any scolding."
      },
      "fin-s2-08": {
        "text": "He sat by the balcony and swallowed the pills one by one."
      },
      "fin-s2-09": {
        "text": "The pills were bitter."
      },
      "fin-s2-10": {
        "text": "But life is more bitter."
      },
      "fin-s2-11": {
        "text": "He leaned on the railing and waited."
      },
      "fin-s2-12": {
        "text": "He didn't know how long he waited. The street sounds got further and further away, as if someone were slowly turning the volume down."
      },
      "fin-s2-13": {
        "text": "Then he was sitting at the edge of the schoolyard."
      },
      "fin-s3-01": {
        "text": "It was daytime."
      },
      "fin-s3-02": {
        "text": "Cloud after cloud, so white they looked soft."
      },
      "fin-s3-03": {
        "text": "Sunlight on his cheeks, warm and solid, more solid than any he remembered."
      },
      "fin-s3-04": {
        "text": "Some boys were playing basketball on the schoolyard."
      },
      "fin-s3-05": {
        "text": "Sneakers scraping the ground, the ball hitting the backboard, someone calling a name. Every sound arrived clear, and every sound came through a layer of warm water."
      },
      "fin-s3-06": {
        "text": "He couldn't see their faces clearly, but he knew who they were: the one who loved to steal the ball, the one with the ugly shot, the one over there shouting, \"Come play!\""
      },
      "fin-s3-07": {
        "text": "He waved at them."
      },
      "fin-s3-08": {
        "text": "He didn't know if they saw."
      },
      "fin-s3-09": {
        "text": "Suddenly he didn't care about that at all."
      },
      "fin-s3-10": {
        "text": "He looked down at his hands."
      },
      "fin-s3-11": {
        "text": "Hands resting on his knees. A middle-schooler's hands. No calluses, no scars."
      },
      "fin-s3-12": {
        "text": "The bell rang."
      },
      "fin-s3-13": {
        "text": "He walked with the crowd toward the classroom building."
      },
      "fin-s3-14": {
        "text": "The light in the corridor came in slantways and showed the dust hanging in the air."
      },
      "fin-s3-15": {
        "text": "Someone ran past him, knocked his shoulder, shouted something he didn't catch."
      },
      "fin-s3-16": {
        "text": "No need to catch it."
      },
      "fin-s3-17": {
        "text": "The chemistry classroom."
      },
      "fin-s3-18": {
        "text": "A strip of magnesium burned in the crucible, so white he screwed his eyes shut."
      },
      "fin-s3-19": {
        "text": "The teacher said something. The whole class laughed, and he laughed along."
      },
      "fin-s3-20": {
        "text": "He didn't know what at."
      },
      "fin-s3-21": {
        "text": "Laughing doesn't need to know."
      },
      "fin-s3-22": {
        "text": "In that white light he thought: this world is so interesting."
      },
      "fin-s3-23": {
        "text": "He was happy."
      },
      "fin-s3-24": {
        "text": "In a dream, that needs no reason."
      },
      "fin-s3-25": {
        "text": "When school let out, someone was roasting chestnuts at the gate."
      },
      "fin-s3-26": {
        "text": "The paper bag burned his hands. The burnt-sweet smell followed him out the gate."
      },
      "fin-s3-27": {
        "text": "He peeled one. It was hot. He couldn't bring himself to spit it out."
      },
      "fin-s3-28": {
        "text": "He wanted it to stay like this."
      },
      "fin-s4-01": {
        "text": "After that, the dream began to come apart."
      },
      "fin-s4-02": {
        "text": "A very long road, it seemed. Someone far off calling—"
      },
      "fin-s4-03": {
        "text": "\"Food's ready!\""
      },
      "fin-s4-04": {
        "text": "He raised his head."
      },
      "fin-s4-05": {
        "text": "It was just getting light. The wind still came in through the window."
      },
      "fin-s4-06": {
        "text": "He was standing in that same building."
      },
      "fin-s4-07": {
        "text": "Downstairs someone was pushing a cart selling breakfast. A tin lid clinked."
      },
      "fin-s4-08": {
        "text": "The streetlights in the distance were still on."
      },
      "fin-s4-09": {
        "text": "He stood there a while."
      },
      "fin-s4-10": {
        "text": "Then he turned."
      },
      "fin-s4-11": {
        "text": "The first time, he went back inside and shut the balcony window."
      },
      "fin-s4-12": {
        "text": "This time, he didn't go back inside."
      },
      "fin-s4-13": {
        "text": "He walked back to the edge of the balcony."
      },
      "fin-s4-14": {
        "text": "Below was the street."
      },
      "fin-s4-15": {
        "text": "The streetlights were still on."
      },
      "fin-s4-16": {
        "text": "Far off, someone rode an e-bike past, a bag of greens in the basket."
      },
      "fin-s4-17": {
        "text": "Steam rose from the breakfast stall at the mouth of the alley."
      },
      "fin-s4-18": {
        "text": "The convenience store door opened once, then closed."
      },
      "fin-s4-19": {
        "text": "He looked down."
      },
      "fin-s4-20": {
        "text": "Wind came up from below and pressed the curtain against the railing."
      },
      "fin-s4-21": {
        "text": "He remembered the first time."
      },
      "fin-s4-22": {
        "text": "The first time, he leaned on this railing and swallowed the pills one by one, waiting for the world to slowly go mute."
      },
      "fin-s4-23": {
        "text": "Then he woke up, went inside, and shut the balcony window."
      },
      "fin-s4-24": {
        "text": "Back then, someone had called him to eat."
      },
      "fin-s4-25": {
        "text": "This time, no one called."
      },
      "fin-s4-26": {
        "text": "He raised a hand and set it on the railing."
      },
      "fin-s4-27": {
        "text": "The iron was cold."
      },
      "fin-s4-28": {
        "text": "He climbed over."
      },
      "fin-s5-01": {
        "text": "The moment his feet left the balcony, wind rushed in from every side."
      },
      "fin-s5-02": {
        "text": "Not flying."
      },
      "fin-s5-03": {
        "text": "Not the lightness of a dream either."
      },
      "fin-s5-04": {
        "text": "His body was heavy."
      },
      "fin-s5-05": {
        "text": "His clothes pulled tight in the wind."
      },
      "fin-s5-06": {
        "text": "Wind filled his ears. Nothing else was left."
      },
      "fin-s5-07": {
        "text": "The world turned over."
      },
      "fin-s5-08": {
        "text": "Streetlights, trees, windows, the steam from the breakfast stall, one by one pulling upward."
      },
      "fin-s5-09": {
        "text": "His eyes were open."
      },
      "fin-s5-10": {
        "text": "He didn't shout."
      },
      "fin-s5-11": {
        "text": "As he fell, he saw many things."
      },
      "fin-s5-12": {
        "text": "The evening in Ayaka's drawing."
      },
      "fin-s5-13": {
        "text": "Ultramarine and white."
      },
      "fin-s5-14": {
        "text": "The white cat face Gin had sent."
      },
      "fin-s5-15": {
        "text": "The first line of the task list: MgT."
      },
      "fin-s5-15b": {
        "text": "\"Deal.\""
      },
      "fin-s5-15c": {
        "text": "\"When I finish it.\""
      },
      "fin-s5-15d": {
        "text": "\"I want to walk out of this.\""
      },
      "fin-s5-16": {
        "text": "Then a burst of white light."
      },
      "fin-s5-17": {
        "text": "Someone downstairs shouted once."
      },
      "fin-s5-18": {
        "text": "Very short."
      },
      "fin-s5-19": {
        "text": "Then the sound of brakes."
      },
      "fin-s5-20": {
        "text": "Then nothing."
      },
      "fin-s6-01": {
        "text": "No dream."
      },
      "fin-s6-02": {
        "text": "No crossing of time."
      },
      "fin-s6-03": {
        "text": "He jumped from that building."
      },
      "fin-s7-01": {
        "text": "A little after six in the morning, a small ring of people gathered downstairs."
      },
      "fin-s7-02": {
        "text": "Someone called the ambulance."
      },
      "fin-s7-03": {
        "text": "The ambulance came, and left again."
      },
      "fin-s7-04": {
        "text": "The doctor shook his head."
      },
      "fin-s7-05": {
        "text": "His phone was still upstairs."
      },
      "fin-s7-06": {
        "text": "The screen lit once, then dimmed."
      },
      "fin-s7-07": {
        "text": "The computer in that room was still on."
      },
      "fin-s7-08": {
        "text": "The document was stopped on the last page."
      },
      "fin-s7-09": {
        "text": "The four words were crossed out. The conclusion column was empty."
      },
      "fin-s7-10": {
        "text": "Wind came in through the window and made the paper crackle once."
      },
      "fin-s7-11": {
        "text": "No one knows what he saw at the very end."
      },
      "fin-s7-12": {
        "text": "The last stretch of light left in the sky before the sun goes down."
      },
      "fin-s7b-01": {
        "text": "The drawing hung on the wall."
      },
      "fin-s7b-02": {
        "text": "A window, and beyond it the evening sky."
      },
      "fin-s7b-03": {
        "text": "The lower right corner was left empty."
      },
      "fin-s7b-04": {
        "text": "Light came in through the window and reached the empty space."
      },
      "fin-s7b-05": {
        "text": "It stopped there for a while."
      },
      "fin-s7b-06": {
        "text": "Then it moved on."
      }
    }
  },
  "epilogue": {
    "numberLabel": "Epilogue",
    "title": "Where Will People Go",
    "date": "Later",
    "scenes": {
      "epi-s1": {
        "label": "Cold tail",
        "time": ""
      }
    },
    "beats": {
      "epi-s1-01": {
        "text": "They call themselves oder."
      },
      "epi-s1-02": {
        "text": "People outside call them junkies, lunatics, people who can't let things go."
      },
      "epi-s1-03": {
        "text": "Someone still on medication wrote online:"
      },
      "epi-s1-04": {
        "text": "SSRIs did nothing for me at all."
      },
      "epi-s1-05": {
        "text": "They're used all over psychiatry for one reason only: they don't make you happy. That's all."
      },
      "epi-s1-06": {
        "text": "If it weren't for dextromethorphan and pregabalin, I'd have jumped off a building long ago."
      },
      "epi-s1-07": {
        "text": "They're what made me a whole person."
      },
      "epi-s1-08": {
        "text": "But you can't buy the drugs anymore."
      },
      "epi-s1-09": {
        "text": "The doctor only tells me to be stable first."
      },
      "epi-s1-10": {
        "text": "Below it, the most upvoted reply:"
      },
      "epi-s1-11": {
        "text": "Aren't you mentally ill people just weak inside?"
      },
      "epi-s1-12": {
        "text": "Just die earlier and stop wasting society's resources."
      },
    }
  }
}


export const EN_STORY_INSERTS: Record<string, Record<string, StorySceneInsertEn>> = {
  "p-night": {
    "ins-p-window": {
      "alt": "Ayaka's drawing: a window, the evening sky beyond it, bright clouds, and a blank patch in the lower right corner."
    }
  },
  "a100-s3": {
    "ins-a100-task": {
      "kicker": "New document",
      "lines": {
        "l1": "Anti-Dissociation Task List",
        "l2": "Item one: MgT.",
        "l3": "Item two: theanine.",
        "l4": "Item three: keep a record."
      }
    }
  },
  "a101-s1": {
    "ins-a101-task": {
      "kicker": "Anti-Dissociation Task List",
      "lines": {
        "l1": "3g MgT.",
        "l2": "3g theanine.",
        "l3": "2t sertraline.",
        "l4": "Eat first. Take them after you eat.",
        "l5": "Report when you've taken them.",
        "l6": "Subject: Gin"
      }
    }
  },
  "a101-s4": {
    "ins-a101-add": {
      "kicker": "Anti-Dissociation Task List",
      "lines": {
        "l1": "Eight grams. Right on the line he had drawn.",
        "l2": "Note:",
        "l3": "She isn't chasing a high.",
        "l4": "She just wants to be a little brighter.",
        "l5": "She won't know."
      }
    }
  },
  "a102-s3": {
    "ins-a102-report": {
      "kicker": "Experiment Report",
      "lines": {
        "l1": "Subject: Gin.",
        "l2": "Phenomenon: the voyage.",
        "l3": "Five grams of MgT + fifteen grams of cheese.",
        "l4": "Memory: a winter family dinner.",
        "l5": "Note: possible evidence that Afterglow exists."
      }
    }
  },
  "a103-s5": {
    "ins-a103-longmsg": {
      "kicker": "Unread message",
      "lines": {
        "l1": "sorry teacher i saw everything in the world woven together in my brain the lights and the sounds and that car downstairs and the fridge and the words on the old newspaper and my heartbeat all in one place they are all talking in the same place i cant tell which one is me anymore teacher i feel awful bye bye teacher",
        "l2": "Sent at 3:04 in the morning."
      }
    }
  },
  "a103-s6": {
    "ins-a103-lastmsgs": {
      "kicker": "The last few messages",
      "lines": {
        "l1": "Teacher… I'm sorry.",
        "l2": "Teacher, did I let you down again?",
        "l3": "Teacher, it's not your fault…",
        "l4": "Teacher… I can't hold on.",
        "l5": "Teacher, don't come looking for me this time.",
        "l6": "In my next life I'll get what I want for sure."
      }
    }
  },
  "a103-s8": {
    "ins-a103-draft": {
      "kicker": "Report draft",
      "lines": {
        "l1": "We cannot find the reporter at all.",
        "l2": "The police cannot find her either.",
        "l3": "She isn't dead.",
        "l4": "She's only hiding."
      }
    }
  },
  "a104-s2": {
    "ins-a104-paper": {
      "kicker": "The task sheet on the desk",
      "lines": {
        "l1": "Anti-Dissociation Task List",
        "l2": "Item one: MgT.",
        "l3": "Item two: theanine.",
        "l4": "Item three: keep a record."
      }
    }
  },
  "a105-s1": {
    "ins-a105-wet": {
      "kicker": "Anti-Dissociation Task List (copy)",
      "lines": {
        "l1": "Item one: MgT.",
        "l2": "……"
      }
    }
  },
  "a105-s7": {
    "ins-a105-back": {
      "kicker": "Back of the task sheet",
      "lines": {
        "l1": "Teacher, if I die, did I do wrong by you?"
      }
    }
  },
  "a105-s9": {
    "ins-a105-dead": {
      "kicker": "Death report",
      "lines": {
        "l1": "We cannot find the reporter at all.",
        "l2": "Later, we concluded that the reporter was deceased.",
        "l3": "She isn't dead."
      }
    }
  },
  "a201-s1": {
    "ins-a201-request": {
      "kicker": "Friend request",
      "lines": {
        "l1": "I've read all your articles."
      }
    }
  },
  "a201-s2": {
    "ins-a201-cat": {
      "alt": "Ayaka's drawing: a scruffy cat with a crooked ear and very fierce eyes, in heavy pencil lines."
    },
    "ins-a201-ultramarine": {
      "alt": "Ayaka's painting: a heavy deep grey-blue field with one narrow strip of light left along the edge of the paper."
    }
  },
  "a201-s3": {
    "ins-a201-kitchen": {
      "alt": "Ayaka's painting: a late-night kitchen, a pot on the stove, a fogged window and the fuzzy glow of a streetlight outside."
    },
    "ins-a201-sketches": {
      "alt": "Ayaka's sketches: a cat downstairs, a puddle after rain, a convenience store still lit in the small hours."
    }
  },
  "a202-s7": {
    "ins-a202-meds": {
      "alt": "A photo from Ayaka: a box of antidepressants on the desk, shrink wrap unopened.",
      "lines": {
        "l1": "I'll start tomorrow."
      }
    }
  },
  "a203-s3": {
    "ins-a203-post": {
      "kicker": "April 30",
      "lines": {
        "l1": "A post (deleted later)",
        "l2": "Someone took a screenshot."
      }
    }
  },
  "a203-s7": {
    "ins-a203-draft": {
      "kicker": "Unsent draft",
      "lines": {
        "l1": "Bocchi.",
        "l2": "I want to walk out of this."
      }
    }
  },
  "a203-s8": {
    "ins-a203-window": {
      "alt": "Ayaka's drawing: a window, the evening sky beyond it, bright clouds, and a blank patch in the lower right corner."
    }
  },
  "a203-s9": {
    "ins-a203-hanging": {
      "alt": "Ayaka's drawing: a window, the evening sky beyond it, bright clouds, and a blank patch in the lower right corner.",
      "lines": {
        "l1": "For Bocchi. Wait until I finish it."
      }
    }
  },
  "a203-s10": {
    "ins-a203-meds2": {
      "alt": "A photo from Ayaka: a box of antidepressants on the desk, shrink wrap unopened.",
      "lines": {
        "l1": "The shrink wrap was still on."
      }
    },
    "ins-a203-deathreport": {
      "kicker": "Death report",
      "lines": {
        "l1": "Reporter: Ayaka.",
        "l2": "Handler: Goto.",
        "l3": "Time alive: sixteen years, two months.",
        "l4": "Cause of death: ......"
      }
    }
  },
  "a203-s11": {
    "ins-a203-dm": {
      "kicker": "Private message · the Sister",
      "lines": {
        "l1": "Mom told me to live well. I said I will."
      }
    }
  },
  "a203-s12": {
    "ins-a203-doc": {
      "kicker": "Blank document",
      "lines": {
        "l1": "\"Why did Dissociation kill too?\""
      }
    },
    "ins-a203-memory": {
      "alt": "Ayaka's drawing: a window, the evening sky beyond it, bright clouds, and a blank patch in the lower right corner."
    }
  },
  "fin-s1": {
    "ins-fin-book": {
      "kicker": "Recovery Techniques · last page",
      "lines": {
        "l1": "Hypothesis: Afterglow can be triggered.",
        "l2": "Procedure: ……",
        "l3": "Phenomenon: ……",
        "l4": "Conclusion:",
        "l5": "No real solution."
      }
    },
    "ins-fin-window": {
      "alt": "Ayaka's drawing: a window, the evening sky beyond it, bright clouds, and a blank patch in the lower right corner."
    }
  },
  "fin-s5": {
    "ins-fin-falling": {
      "alt": "Ayaka's drawing: a window, the evening sky beyond it, bright clouds, and a blank patch in the lower right corner."
    }
  },
  "fin-s7": {
    "ins-fin-book-final": {
      "kicker": "Recovery Techniques · last page",
      "lines": {
        "l1": "Hypothesis: Afterglow can be triggered.",
        "l2": "Procedure: ……",
        "l3": "Phenomenon: ……",
        "l4": "Conclusion:",
        "l5": "No real solution."
      }
    }
  },
  "epi-s1": {
    "ins-epi-post": {
      "kicker": "A post · someone still on medication",
      "lines": {
        "l1": "SSRIs did nothing for me at all.",
        "l2": "They're used all over psychiatry for one reason only: they don't make you happy. That's all.",
        "l3": "If it weren't for dextromethorphan and pregabalin, I'd have jumped off a building long ago.",
        "l4": "They're what made me a whole person.",
        "l5": "But you can't buy the drugs anymore.",
        "l6": "The doctor only tells me to be stable first.",
        "l7": "Top reply",
        "l8": "Aren't you mentally ill people just weak inside?",
        "l9": "Just die earlier and stop wasting society's resources."
      }
    }
  }
}
