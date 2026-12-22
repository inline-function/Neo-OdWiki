// 剧情正文英文覆盖层：按「章节 id → 场景 id / beat id」局部覆盖中文台本
// （src/site/story/chapters/*.ts）。中文是唯一事实源，这里只放已翻译并审校的字段，
// 缺省字段自动回退中文原文。界面按钮 / 标签 / 说话人名在 src/site/i18n.ts 的 EN_UI。
//
// 新增章节：在 EN_STORY_CHAPTERS 下加一个与 chapter.id 同名的条目；
// 场景用 scene.id 作 key，台词用 beat.id 作 key。

export interface StorySceneEn {
  label?: string
  time?: string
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
  prologue: {
    numberLabel: 'Prologue',
    title: "Ayaka's Death",
    date: 'May 5, 2024',
    scenes: {
      'p-night': { label: 'Early hours', time: '03:00 — 05:00' },
      'p-chat': { label: 'Group chat', time: '06:49' },
      'p-police': { label: 'Detective & Sister', time: 'The same day' },
      'p-dawn': { label: 'Daybreak', time: 'Early morning' },
      'p-dusk': { label: 'Night', time: 'That evening' },
    },
    beats: {
      p01: {
        text: 'On May 5, 2024, between three and five in the morning, Ayaka fell from the tenth floor.',
      },
      p02: {
        text: 'She was wearing only a T-shirt.',
      },
      p03: {
        text: 'The night before, she had been playing Dark Souls.',
      },
      p04: {
        text: 'The day before that, she sent a drawing: a window, and beyond it the evening sky, the clouds lit bright.',
      },
      p05: {
        text: 'The lower right corner was left empty. The white of the paper.',
      },
      p06: {
        text: 'No caption.',
      },
      p07: {
        text: 'At 6:49, a message popped up in the group chat.',
      },
      c01: {
        text: 'Ayaka…… is dead……………… fell',
      },
      c02: {
        text: 'Suicide',
      },
      p08: {
        text: 'Below it came a picture.',
      },
      g01: {
        label: 'Picture',
      },
      p09: {
        text: "A lot of people didn't open it.",
      },
      p10: {
        text: "If she doesn't die today, she'll die tomorrow. If she doesn't die tomorrow, she'll die the day after.",
      },
      p11: {
        text: "I'm sorry. I didn't take care of her well enough.",
      },
      p12: {
        text: "Her mother asked me why I didn't let her take her home.",
      },
      p13: {
        text: 'Because Ayaka was afraid of her mother.',
      },
      p14: {
        text: 'That morning, day broke.',
      },
      p15: {
        text: 'On the stone pavement below, tree shadows covered most of it; only a small patch of red was left, as if someone had knocked over paint.',
      },
      p16: {
        text: 'That evening, Goto opened the chat window with Gin.',
      },
    },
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
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "I'll listen to you"
        }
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
        "label": "“Brightness”",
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
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "Watch her"
        }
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
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "Keep reaching"
        }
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
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "She isn't dead"
        }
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
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "She isn't dead"
        }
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
        "label": "“Deceased”",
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
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Don't look back",
          "o3": "She isn't dead"
        }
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
        "label": "Yumi & Goodnight",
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
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "In time"
        }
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
        "label": "Still sealed",
        "time": "Apr 2024"
      },
      "a202-s8": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "a202-s8-c": {
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "The promise"
        }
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
        "label": "Dark Souls",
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
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "Stay?"
        }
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
      "fin-s8": {
        "label": "Closing",
        "time": ""
      }
    },
    "beats": {
      "fin-s8-c": {
        "prompt": "Oder, do you want to escape the plateau?",
        "optionLabels": {
          "o1": "Stay",
          "o2": "Stay..",
          "o3": "Afterglow"
        }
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
    "beats": {}
  }
}
