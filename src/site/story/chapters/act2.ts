import { TEXT } from '../../../texts/text'
import type { StoryChapter } from '../types'

// Generated from 项目资料/剧情/四段式/正文 by scripts pipeline; only split into beats and tagged speakers.
export const ACT2_CHAPTERS: StoryChapter[] = [
  {
    "id": "act2-01",
    "order": 7,
    "numberLabel": TEXT.story_chapters_act2.act2_01_numberLabel,
    "title": TEXT.story_chapters_act2.act2_01_title,
    "date": TEXT.story_chapters_act2.act2_01_date,
    "source": "四段式/正文/第二幕_01_群青加白.md",
    "scenes": [
      {
        "id": "a201-s1",
        "label": TEXT.story_chapters_act2.a201_s1_label,
        "time": TEXT.story_chapters_act2.a201_s1_time,
        "motif": "ayaka-chat",
        "mood": {
          "goto": "main",
          "ayaka": "main"
        },
        "inserts": [
          {
            "id": "ins-a201-request",
            "layout": "message",
            "from": "a201-s1-09",
            "to": "a201-s1-10",
            "kicker": TEXT.story_chapters_act2.ins_a201_request_kicker,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_act2.l1_text,
                "style": "item",
                "at": "a201-s1-10"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "a201-s1-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s1_01_text
          },
          {
            "id": "a201-s1-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s1_02_text
          },
          {
            "id": "a201-s1-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s1_03_text,
            "emote": "exclaim"
          },
          {
            "id": "a201-s1-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s1_04_text,
            "emote": "heart"
          },
          {
            "id": "a201-s1-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s1_05_text
          },
          {
            "id": "a201-s1-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s1_06_text
          },
          {
            "id": "a201-s1-07",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s1_07_text
          },
          {
            "id": "a201-s1-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s1_08_text
          },
          {
            "id": "a201-s1-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s1_09_text
          },
          {
            "id": "a201-s1-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s1_10_text
          },
          {
            "id": "a201-s1-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s1_11_text
          },
          {
            "id": "a201-s1-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s1_12_text
          }
        ]
      },
      {
        "id": "a201-s2",
        "label": TEXT.story_chapters_act2.a201_s2_label,
        "time": TEXT.story_chapters_act2.a201_s2_time,
        "motif": "ayaka-room",
        "mood": {
          "goto": "main",
          "ayaka": "main"
        },
        "inserts": [
          {
            "id": "ins-a201-cat",
            "layout": "drawing",
            "from": "a201-s2-06",
            "to": "a201-s2-10",
            "art": "/media/story/inserts/ayaka-feral-cat.png",
            "alt": TEXT.story_chapters_act2.ins_a201_cat_alt
          },
          {
            "id": "ins-a201-ultramarine",
            "layout": "drawing",
            "from": "a201-s2-11",
            "to": "a201-s2-21",
            "art": "/media/story/inserts/ayaka-ultramarine.png",
            "alt": TEXT.story_chapters_act2.ins_a201_ultramarine_alt
          }
        ],
        "beats": [
          {
            "id": "a201-s2-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_01_text
          },
          {
            "id": "a201-s2-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s2_02_text
          },
          {
            "id": "a201-s2-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s2_03_text
          },
          {
            "id": "a201-s2-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s2_04_text
          },
          {
            "id": "a201-s2-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_05_text
          },
          {
            "id": "a201-s2-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_06_text
          },
          {
            "id": "a201-s2-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_07_text
          },
          {
            "id": "a201-s2-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s2_08_text
          },
          {
            "id": "a201-s2-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s2_09_text
          },
          {
            "id": "a201-s2-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s2_10_text
          },
          {
            "id": "a201-s2-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_11_text
          },
          {
            "id": "a201-s2-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_12_text
          },
          {
            "id": "a201-s2-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s2_13_text
          },
          {
            "id": "a201-s2-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s2_14_text
          },
          {
            "id": "a201-s2-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_15_text
          },
          {
            "id": "a201-s2-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_16_text
          },
          {
            "id": "a201-s2-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_17_text
          },
          {
            "id": "a201-s2-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_18_text
          },
          {
            "id": "a201-s2-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_19_text
          },
          {
            "id": "a201-s2-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_20_text
          },
          {
            "id": "a201-s2-21",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s2_21_text
          }
        ]
      },
      {
        "id": "a201-s3",
        "label": TEXT.story_chapters_act2.a201_s3_label,
        "time": TEXT.story_chapters_act2.a201_s3_time,
        "motif": "kitchen-night",
        "mood": {
          "goto": "main",
          "ayaka": "main"
        },
        "filter": "dissociation",
        "inserts": [
          {
            "id": "ins-a201-kitchen",
            "layout": "drawing",
            "from": "a201-s3-02",
            "to": "a201-s3-09",
            "art": "/media/story/inserts/ayaka-kitchen.png",
            "alt": TEXT.story_chapters_act2.ins_a201_kitchen_alt
          },
          {
            "id": "ins-a201-sketches",
            "layout": "drawing",
            "from": "a201-s3-10",
            "to": "a201-s3-10",
            "art": "/media/story/inserts/ayaka-sketches.png",
            "alt": TEXT.story_chapters_act2.ins_a201_sketches_alt
          }
        ],
        "beats": [
          {
            "id": "a201-s3-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s3_01_text
          },
          {
            "id": "a201-s3-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s3_02_text
          },
          {
            "id": "a201-s3-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s3_03_text
          },
          {
            "id": "a201-s3-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s3_04_text
          },
          {
            "id": "a201-s3-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s3_05_text,
            "emote": "heart"
          },
          {
            "id": "a201-s3-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s3_06_text
          },
          {
            "id": "a201-s3-07",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s3_07_text
          },
          {
            "id": "a201-s3-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s3_08_text
          },
          {
            "id": "a201-s3-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s3_09_text
          },
          {
            "id": "a201-s3-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s3_10_text
          },
          {
            "id": "a201-s3-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s3_11_text
          },
          {
            "id": "a201-s3-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s3_12_text,
            "expression": "blank"
          },
          {
            "id": "a201-s3-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s3_13_text
          },
          {
            "id": "a201-s3-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s3_14_text
          },
          {
            "id": "a201-s3-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s3_15_text
          },
          {
            "id": "a201-s3-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s3_16_text
          },
          {
            "id": "a201-s3-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s3_17_text
          },
          {
            "id": "a201-s3-18",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s3_18_text
          },
          {
            "id": "a201-s3-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s3_19_text
          }
        ]
      },
      {
        "id": "a201-s4",
        "label": TEXT.story_chapters_act2.a201_s4_label,
        "time": TEXT.story_chapters_act2.a201_s4_time,
        "motif": "clinic",
        "mood": {
          "goto": "soft",
          "ayaka": "sad"
        },
        "beats": [
          {
            "id": "a201-s4-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_01_text
          },
          {
            "id": "a201-s4-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_02_text
          },
          {
            "id": "a201-s4-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_03_text
          },
          {
            "id": "a201-s4-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_04_text
          },
          {
            "id": "a201-s4-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_05_text
          },
          {
            "id": "a201-s4-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_06_text
          },
          {
            "id": "a201-s4-07",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_07_text
          },
          {
            "id": "a201-s4-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_08_text
          },
          {
            "id": "a201-s4-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_09_text
          },
          {
            "id": "a201-s4-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_10_text
          },
          {
            "id": "a201-s4-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_11_text
          },
          {
            "id": "a201-s4-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_12_text,
            "emote": "question"
          },
          {
            "id": "a201-s4-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_13_text
          },
          {
            "id": "a201-s4-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_14_text
          },
          {
            "id": "a201-s4-15",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_15_text
          },
          {
            "id": "a201-s4-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_16_text
          },
          {
            "id": "a201-s4-17",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_17_text
          },
          {
            "id": "a201-s4-18",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_18_text
          },
          {
            "id": "a201-s4-19",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_19_text
          },
          {
            "id": "a201-s4-20",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_20_text
          },
          {
            "id": "a201-s4-21",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_21_text
          },
          {
            "id": "a201-s4-22",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_22_text
          },
          {
            "id": "a201-s4-23",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_23_text
          },
          {
            "id": "a201-s4-24",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_24_text
          },
          {
            "id": "a201-s4-25",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_25_text
          },
          {
            "id": "a201-s4-26",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_26_text
          },
          {
            "id": "a201-s4-27",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_27_text
          },
          {
            "id": "a201-s4-28",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_28_text
          },
          {
            "id": "a201-s4-29",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_29_text
          },
          {
            "id": "a201-s4-30",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_30_text
          },
          {
            "id": "a201-s4-31",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_31_text
          },
          {
            "id": "a201-s4-32",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_32_text,
            "effect": "big"
          },
          {
            "id": "a201-s4-33",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_33_text
          },
          {
            "id": "a201-s4-34",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_34_text
          },
          {
            "id": "a201-s4-35",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_35_text
          },
          {
            "id": "a201-s4-36",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_36_text
          },
          {
            "id": "a201-s4-37",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_37_text
          },
          {
            "id": "a201-s4-38",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_38_text
          },
          {
            "id": "a201-s4-39",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_39_text
          },
          {
            "id": "a201-s4-40",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_40_text
          },
          {
            "id": "a201-s4-41",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s4_41_text
          },
          {
            "id": "a201-s4-42",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_42_text
          },
          {
            "id": "a201-s4-43",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s4_43_text,
            "emote": "dots"
          },
          {
            "id": "a201-s4-44",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_44_text
          },
          {
            "id": "a201-s4-45",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_45_text
          },
          {
            "id": "a201-s4-46",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_46_text
          },
          {
            "id": "a201-s4-47",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_47_text
          },
          {
            "id": "a201-s4-48",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_48_text
          },
          {
            "id": "a201-s4-49",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_49_text
          },
          {
            "id": "a201-s4-50",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_50_text
          },
          {
            "id": "a201-s4-51",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_51_text
          },
          {
            "id": "a201-s4-52",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_52_text
          },
          {
            "id": "a201-s4-53",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_53_text
          },
          {
            "id": "a201-s4-54",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s4_54_text
          }
        ]
      },
      {
        "id": "a201-s5",
        "label": TEXT.story_chapters_act2.a201_s5_label,
        "time": TEXT.story_chapters_act2.a201_s5_time,
        "motif": "ayaka-chat",
        "mood": {
          "goto": "main",
          "ayaka": "main"
        },
        "beats": [
          {
            "id": "a201-s5-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s5_01_text
          },
          {
            "id": "a201-s5-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s5_02_text
          },
          {
            "id": "a201-s5-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s5_03_text
          },
          {
            "id": "a201-s5-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s5_04_text
          },
          {
            "id": "a201-s5-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s5_05_text
          },
          {
            "id": "a201-s5-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s5_06_text
          },
          {
            "id": "a201-s5-07",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s5_07_text
          },
          {
            "id": "a201-s5-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s5_08_text
          },
          {
            "id": "a201-s5-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s5_09_text
          },
          {
            "id": "a201-s5-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s5_10_text,
            "expression": "sad",
            "emote": "heart"
          },
          {
            "id": "a201-s5-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s5_11_text
          },
          {
            "id": "a201-s5-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s5_12_text
          },
          {
            "id": "a201-s5-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s5_13_text
          },
          {
            "id": "a201-s5-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s5_14_text
          },
          {
            "id": "a201-s5-15",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s5_15_text
          },
          {
            "id": "a201-s5-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s5_16_text
          },
          {
            "id": "a201-s5-17",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s5_17_text,
            "expression": "sad"
          },
          {
            "id": "a201-s5-18",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s5_18_text
          },
          {
            "id": "a201-s5-19",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s5_19_text
          },
          {
            "id": "a201-s5-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s5_20_text
          }
        ]
      },
      {
        "id": "a201-s6",
        "label": TEXT.story_chapters_act2.a201_s6_label,
        "time": TEXT.story_chapters_act2.a201_s6_time,
        "motif": "ayaka-chat-dawn",
        "mood": {
          "goto": "main",
          "ayaka": "sad"
        },
        "beats": [
          {
            "id": "a201-s6-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s6_01_text
          },
          {
            "id": "a201-s6-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s6_02_text
          },
          {
            "id": "a201-s6-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s6_03_text
          },
          {
            "id": "a201-s6-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s6_04_text
          },
          {
            "id": "a201-s6-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s6_05_text
          },
          {
            "id": "a201-s6-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.ui["我是疯子。（结论）"].zh,
            "effect": "big"
          },
          {
            "id": "a201-s6-07",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s6_07_text
          },
          {
            "id": "a201-s6-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s6_08_text
          },
          {
            "id": "a201-s6-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s6_09_text,
            "expression": "main",
            "emote": "exclaim"
          },
          {
            "id": "a201-s6-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s6_10_text
          },
          {
            "id": "a201-s6-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s6_11_text
          },
          {
            "id": "a201-s6-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s6_12_text
          }
        ]
      },
      {
        "id": "a201-s7",
        "label": TEXT.story_chapters_act2.a201_s7_label,
        "time": TEXT.story_chapters_act2.a201_s7_time,
        "motif": "classroom",
        "mood": {
          "goto": "soft",
          "ayaka": "main"
        },
        "beats": [
          {
            "id": "a201-s7-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s7_01_text
          },
          {
            "id": "a201-s7-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s7_02_text
          },
          {
            "id": "a201-s7-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s7_03_text
          },
          {
            "id": "a201-s7-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s7_04_text,
            "emote": "heart"
          },
          {
            "id": "a201-s7-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s7_05_text
          },
          {
            "id": "a201-s7-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s7_06_text
          },
          {
            "id": "a201-s7-07",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s7_07_text,
            "emote": "question"
          },
          {
            "id": "a201-s7-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s7_08_text
          },
          {
            "id": "a201-s7-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s7_09_text
          },
          {
            "id": "a201-s7-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s7_10_text
          },
          {
            "id": "a201-s7-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s7_11_text
          },
          {
            "id": "a201-s7-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s7_12_text
          }
        ]
      },
      {
        "id": "a201-s8",
        "label": TEXT.story_chapters_act2.a201_s8_label,
        "time": TEXT.story_chapters_act2.a201_s8_time,
        "motif": "ayaka-chat",
        "mood": {
          "goto": "main",
          "ayaka": "main"
        },
        "beats": [
          {
            "id": "a201-s8-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s8_01_text
          },
          {
            "id": "a201-s8-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s8_02_text
          },
          {
            "id": "a201-s8-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s8_03_text
          },
          {
            "id": "a201-s8-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s8_04_text
          },
          {
            "id": "a201-s8-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s8_05_text
          },
          {
            "id": "a201-s8-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s8_06_text
          },
          {
            "id": "a201-s8-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s8_07_text
          },
          {
            "id": "a201-s8-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s8_08_text
          },
          {
            "id": "a201-s8-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s8_09_text
          },
          {
            "id": "a201-s8-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s8_10_text
          },
          {
            "id": "a201-s8-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s8_11_text
          },
          {
            "id": "a201-s8-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s8_12_text
          },
          {
            "id": "a201-s8-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s8_13_text,
            "expression": "sad",
            "emote": "question"
          },
          {
            "id": "a201-s8-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s8_14_text
          },
          {
            "id": "a201-s8-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s8_15_text
          },
          {
            "id": "a201-s8-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s8_16_text,
            "expression": "soft",
            "emote": "heart"
          }
        ]
      },
      {
        "id": "a201-s9",
        "label": TEXT.story_chapters_act2.a201_s9_label,
        "time": TEXT.story_chapters_act2.a201_s9_time,
        "motif": "night",
        "mood": {
          "goto": "soft",
          "ayaka": "sad"
        },
        "beats": [
          {
            "id": "a201-s9-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s9_01_text
          },
          {
            "id": "a201-s9-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s9_02_text
          },
          {
            "id": "a201-s9-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s9_03_text
          },
          {
            "id": "a201-s9-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s9_04_text
          },
          {
            "id": "a201-s9-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s9_05_text
          },
          {
            "id": "a201-s9-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s9_06_text
          },
          {
            "id": "a201-s9-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s9_07_text
          },
          {
            "id": "a201-s9-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s9_08_text
          },
          {
            "id": "a201-s9-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s9_09_text
          },
          {
            "id": "a201-s9-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s9_10_text
          },
          {
            "id": "a201-s9-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a201_s9_11_text
          }
        ]
      },
      {
        "id": "a201-s10",
        "label": TEXT.story_chapters_act2.a201_s10_label,
        "time": TEXT.story_chapters_act2.a201_s10_time,
        "motif": "night",
        "mood": {
          "goto": "main",
          "ayaka": "sad"
        },
        "beats": [
          {
            "id": "a201-s10-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s10_01_text
          },
          {
            "id": "a201-s10-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a201_s10_02_text
          },
          {
            "id": "a201-s10-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s10_03_text
          },
          {
            "id": "a201-s10-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a201_s10_04_text
          }
        ]
      },
      {
        "id": "a201-s11",
        "label": TEXT.story_chapters_act2.a201_s11_label,
        "time": "",
        "motif": "void",
        "beats": [
          {
            "id": "a201-s11-c",
            "kind": "choice",
            "prompt": TEXT.story_chapters_act2.a201_s11_c_prompt,
            "options": [
              {
                "id": "o1",
                "label": TEXT.story_chapters_act2.o1_label
              },
              {
                "id": "o2",
                "label": TEXT.story_chapters_act2.o2_label
              },
              {
                "id": "o3",
                "label": TEXT.story_chapters_act2.o3_label
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "act2-02",
    "order": 8,
    "numberLabel": TEXT.story_chapters_act2.act2_02_numberLabel,
    "title": TEXT.story_chapters_act2.act2_02_title,
    "date": TEXT.story_chapters_act2.act2_02_date,
    "source": "四段式/正文/第二幕_02_来得及.md",
    "scenes": [
      {
        "id": "a202-s1",
        "label": TEXT.story_chapters_act2.a202_s1_label,
        "time": TEXT.story_chapters_act2.a202_s1_time,
        "motif": "clinic-night",
        "mood": {
          "goto": "tired",
          "ayaka": "sad"
        },
        "beats": [
          {
            "id": "a202-s1-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s1_01_text
          },
          {
            "id": "a202-s1-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s1_02_text
          },
          {
            "id": "a202-s1-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s1_03_text
          },
          {
            "id": "a202-s1-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s1_04_text
          },
          {
            "id": "a202-s1-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s1_05_text
          },
          {
            "id": "a202-s1-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s1_06_text
          },
          {
            "id": "a202-s1-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s1_07_text
          },
          {
            "id": "a202-s1-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s1_08_text
          },
          {
            "id": "a202-s1-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s1_09_text,
            "effect": "shake-red"
          },
          {
            "id": "a202-s1-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s1_10_text
          },
          {
            "id": "a202-s1-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s1_11_text
          },
          {
            "id": "a202-s1-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s1_12_text
          },
          {
            "id": "a202-s1-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s1_13_text
          },
          {
            "id": "a202-s1-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s1_14_text
          },
          {
            "id": "a202-s1-15",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s1_15_text
          },
          {
            "id": "a202-s1-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s1_16_text
          }
        ]
      },
      {
        "id": "a202-s2",
        "label": TEXT.story_chapters_act2.a202_s2_label,
        "time": TEXT.story_chapters_act2.a202_s2_time,
        "motif": "ayaka-chat",
        "mood": {
          "goto": "main",
          "ayaka": "scared"
        },
        "filter": "delirium",
        "beats": [
          {
            "id": "a202-s2-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s2_01_text
          },
          {
            "id": "a202-s2-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_02_text,
            "expression": "blank"
          },
          {
            "id": "a202-s2-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_03_text,
            "expression": "blank"
          },
          {
            "id": "a202-s2-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_04_text
          },
          {
            "id": "a202-s2-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_05_text
          },
          {
            "id": "a202-s2-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_06_text
          },
          {
            "id": "a202-s2-07",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_07_text
          },
          {
            "id": "a202-s2-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_08_text,
            "expression": "scared",
            "effect": "shake-red"
          },
          {
            "id": "a202-s2-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_09_text
          },
          {
            "id": "a202-s2-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_10_text
          },
          {
            "id": "a202-s2-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s2_11_text
          },
          {
            "id": "a202-s2-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_12_text
          },
          {
            "id": "a202-s2-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_13_text
          },
          {
            "id": "a202-s2-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_14_text
          },
          {
            "id": "a202-s2-15",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_15_text
          },
          {
            "id": "a202-s2-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_16_text
          },
          {
            "id": "a202-s2-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s2_17_text
          },
          {
            "id": "a202-s2-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s2_18_text
          },
          {
            "id": "a202-s2-19",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s2_19_text
          },
          {
            "id": "a202-s2-20",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s2_20_text
          }
        ]
      },
      {
        "id": "a202-s3",
        "label": TEXT.story_chapters_act2.a202_s3_label,
        "time": TEXT.story_chapters_act2.a202_s3_time,
        "motif": "balcony-night",
        "mood": {
          "goto": "tired",
          "ayaka": "blank"
        },
        "filter": "dissociation",
        "beats": [
          {
            "id": "a202-s3-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_01_text
          },
          {
            "id": "a202-s3-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s3_02_text
          },
          {
            "id": "a202-s3-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s3_03_text,
            "effect": "shake-red"
          },
          {
            "id": "a202-s3-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_04_text
          },
          {
            "id": "a202-s3-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_05_text
          },
          {
            "id": "a202-s3-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_06_text
          },
          {
            "id": "a202-s3-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_07_text
          },
          {
            "id": "a202-s3-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_08_text
          },
          {
            "id": "a202-s3-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_09_text
          },
          {
            "id": "a202-s3-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_10_text
          },
          {
            "id": "a202-s3-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_11_text
          },
          {
            "id": "a202-s3-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_12_text
          },
          {
            "id": "a202-s3-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_13_text
          },
          {
            "id": "a202-s3-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_14_text
          },
          {
            "id": "a202-s3-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_15_text
          },
          {
            "id": "a202-s3-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s3_16_text
          }
        ]
      },
      {
        "id": "a202-s4",
        "label": TEXT.story_chapters_act2.a202_s4_label,
        "time": TEXT.story_chapters_act2.a202_s4_time,
        "motif": "ward-night",
        "mood": {
          "goto": "tired",
          "ayaka": "sad"
        },
        "beats": [
          {
            "id": "a202-s4-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s4_01_text
          },
          {
            "id": "a202-s4-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s4_02_text
          },
          {
            "id": "a202-s4-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s4_03_text
          },
          {
            "id": "a202-s4-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s4_04_text
          },
          {
            "id": "a202-s4-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s4_05_text
          },
          {
            "id": "a202-s4-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s4_06_text
          },
          {
            "id": "a202-s4-07",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s4_07_text
          }
        ]
      },
      {
        "id": "a202-s5",
        "label": TEXT.story_chapters_act2.a202_s5_label,
        "time": TEXT.story_chapters_act2.a202_s5_time,
        "motif": "ayaka-chat",
        "mood": {
          "goto": "soft",
          "ayaka": "sad"
        },
        "beats": [
          {
            "id": "a202-s5-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s5_01_text
          },
          {
            "id": "a202-s5-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_02_text
          },
          {
            "id": "a202-s5-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_03_text
          },
          {
            "id": "a202-s5-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_04_text
          },
          {
            "id": "a202-s5-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_05_text
          },
          {
            "id": "a202-s5-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_06_text,
            "expression": "sad"
          },
          {
            "id": "a202-s5-07",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_07_text
          },
          {
            "id": "a202-s5-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_08_text
          },
          {
            "id": "a202-s5-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_09_text
          },
          {
            "id": "a202-s5-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_10_text
          },
          {
            "id": "a202-s5-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_11_text,
            "expression": "main"
          },
          {
            "id": "a202-s5-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_12_text
          },
          {
            "id": "a202-s5-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_13_text
          },
          {
            "id": "a202-s5-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s5_14_text
          },
          {
            "id": "a202-s5-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s5_15_text
          },
          {
            "id": "a202-s5-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s5_16_text,
            "expression": "soft"
          },
          {
            "id": "a202-s5-17",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s5_17_text,
            "expression": "soft"
          },
          {
            "id": "a202-s5-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s5_18_text
          },
          {
            "id": "a202-s5-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s5_19_text
          },
          {
            "id": "a202-s5-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s5_20_text
          },
          {
            "id": "a202-s5-21",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s5_21_text
          }
        ]
      },
      {
        "id": "a202-s6",
        "label": TEXT.story_chapters_act2.a202_s6_label,
        "time": TEXT.story_chapters_act2.a202_s6_time,
        "motif": "ayaka-sunlight",
        "mood": {
          "goto": "soft",
          "ayaka": "main"
        },
        "beats": [
          {
            "id": "a202-s6-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s6_01_text
          },
          {
            "id": "a202-s6-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_02_text
          },
          {
            "id": "a202-s6-03",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_03_text
          },
          {
            "id": "a202-s6-04",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_04_text
          },
          {
            "id": "a202-s6-05",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s6_05_text
          },
          {
            "id": "a202-s6-06",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_06_text
          },
          {
            "id": "a202-s6-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s6_07_text
          },
          {
            "id": "a202-s6-08",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_08_text
          },
          {
            "id": "a202-s6-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_09_text
          },
          {
            "id": "a202-s6-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_10_text
          },
          {
            "id": "a202-s6-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_11_text
          },
          {
            "id": "a202-s6-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_12_text,
            "expression": "scared"
          },
          {
            "id": "a202-s6-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_13_text
          },
          {
            "id": "a202-s6-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s6_14_text
          },
          {
            "id": "a202-s6-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s6_15_text
          },
          {
            "id": "a202-s6-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s6_16_text
          },
          {
            "id": "a202-s6-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s6_17_text
          },
          {
            "id": "a202-s6-18",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_18_text,
            "emote": "question"
          },
          {
            "id": "a202-s6-19",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_19_text,
            "emote": "question"
          },
          {
            "id": "a202-s6-20",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s6_20_text
          },
          {
            "id": "a202-s6-21",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s6_21_text,
            "expression": "soft",
            "effect": "big"
          },
          {
            "id": "a202-s6-22",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s6_22_text,
            "expression": "soft"
          },
          {
            "id": "a202-s6-23",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_23_text
          },
          {
            "id": "a202-s6-24",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s6_24_text
          },
          {
            "id": "a202-s6-25",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_25_text
          },
          {
            "id": "a202-s6-26",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s6_26_text
          }
        ]
      },
      {
        "id": "a202-s7",
        "label": TEXT.story_chapters_act2.a202_s7_label,
        "time": TEXT.story_chapters_act2.a202_s7_time,
        "motif": "ayaka-sunlight",
        "mood": {
          "goto": "soft",
          "ayaka": "main"
        },
        "inserts": [
          {
            "id": "ins-a202-meds",
            "layout": "photo",
            "from": "a202-s7-08",
            "to": "a202-s7-10",
            "art": "/media/story/inserts/ayaka-meds-box.png",
            "alt": TEXT.story_chapters_act2.ins_a202_meds_alt,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_act2.l1_text_2,
                "style": "caption",
                "at": "a202-s7-10"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "a202-s7-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_01_text
          },
          {
            "id": "a202-s7-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_02_text
          },
          {
            "id": "a202-s7-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_03_text
          },
          {
            "id": "a202-s7-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_04_text
          },
          {
            "id": "a202-s7-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_05_text
          },
          {
            "id": "a202-s7-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_06_text
          },
          {
            "id": "a202-s7-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_07_text
          },
          {
            "id": "a202-s7-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_08_text
          },
          {
            "id": "a202-s7-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_09_text
          },
          {
            "id": "a202-s7-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_10_text
          },
          {
            "id": "a202-s7-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_11_text
          },
          {
            "id": "a202-s7-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_12_text
          },
          {
            "id": "a202-s7-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_13_text
          },
          {
            "id": "a202-s7-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_14_text
          },
          {
            "id": "a202-s7-15",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_15_text
          },
          {
            "id": "a202-s7-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_16_text
          },
          {
            "id": "a202-s7-17",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_17_text
          },
          {
            "id": "a202-s7-18",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_18_text
          },
          {
            "id": "a202-s7-19",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_19_text
          },
          {
            "id": "a202-s7-20",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_20_text
          },
          {
            "id": "a202-s7-21",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_21_text
          },
          {
            "id": "a202-s7-22",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_22_text
          },
          {
            "id": "a202-s7-23",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_23_text
          },
          {
            "id": "a202-s7-24",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_24_text
          },
          {
            "id": "a202-s7-25",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_25_text,
            "expression": "sad"
          },
          {
            "id": "a202-s7-26",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_26_text
          },
          {
            "id": "a202-s7-27",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_27_text
          },
          {
            "id": "a202-s7-28",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_28_text
          },
          {
            "id": "a202-s7-29",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_29_text
          },
          {
            "id": "a202-s7-30",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_30_text
          },
          {
            "id": "a202-s7-31",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_31_text
          },
          {
            "id": "a202-s7-32",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_32_text
          },
          {
            "id": "a202-s7-33",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_33_text
          },
          {
            "id": "a202-s7-34",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_34_text
          },
          {
            "id": "a202-s7-35",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_35_text,
            "emote": "heart"
          },
          {
            "id": "a202-s7-36",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_36_text
          },
          {
            "id": "a202-s7-37",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_37_text,
            "expression": "main",
            "emote": "heart"
          },
          {
            "id": "a202-s7-38",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_38_text
          },
          {
            "id": "a202-s7-39",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_39_text,
            "expression": "main",
            "emote": "question"
          },
          {
            "id": "a202-s7-40",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_40_text
          },
          {
            "id": "a202-s7-41",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_41_text
          },
          {
            "id": "a202-s7-42",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_42_text
          },
          {
            "id": "a202-s7-43",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_43_text,
            "emote": "question"
          },
          {
            "id": "a202-s7-44",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_44_text
          },
          {
            "id": "a202-s7-45",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a202_s7_45_text,
            "expression": "main",
            "emote": "heart"
          },
          {
            "id": "a202-s7-46",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a202_s7_46_text,
            "expression": "soft"
          },
          {
            "id": "a202-s7-47",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_47_text
          },
          {
            "id": "a202-s7-48",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_48_text
          },
          {
            "id": "a202-s7-49",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_49_text
          },
          {
            "id": "a202-s7-50",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_50_text
          },
          {
            "id": "a202-s7-50b",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_50b_text
          },
          {
            "id": "a202-s7-50c",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_50c_text
          },
          {
            "id": "a202-s7-51",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_51_text
          },
          {
            "id": "a202-s7-52",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_52_text
          },
          {
            "id": "a202-s7-53",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_53_text
          },
          {
            "id": "a202-s7-54",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_54_text
          },
          {
            "id": "a202-s7-55",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a202_s7_55_text
          }
        ]
      },
      {
        "id": "a202-s8",
        "label": TEXT.story_chapters_act2.a202_s8_label,
        "time": "",
        "motif": "void",
        "beats": [
          {
            "id": "a202-s8-c",
            "kind": "choice",
            "prompt": TEXT.story_chapters_act2.a202_s8_c_prompt,
            "options": [
              {
                "id": "o1",
                "label": TEXT.story_chapters_act2.o1_label
              },
              {
                "id": "o2",
                "label": TEXT.story_chapters_act2.o2_label
              },
              {
                "id": "o3",
                "label": TEXT.story_chapters_act2.o3_label_2
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "act2-03",
    "order": 9,
    "numberLabel": TEXT.story_chapters_act2.act2_03_numberLabel,
    "title": TEXT.story_chapters_act2.act2_03_title,
    "date": TEXT.story_chapters_act2.act2_03_date,
    "source": "四段式/正文/第二幕_03_房间里好多虫子.md",
    "scenes": [
      {
        "id": "a203-s1",
        "label": TEXT.story_chapters_act2.a203_s1_label,
        "time": TEXT.story_chapters_act2.a203_s1_time,
        "motif": "ward-night",
        "beats": [
          {
            "id": "a203-s1-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_01_text
          },
          {
            "id": "a203-s1-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_02_text
          },
          {
            "id": "a203-s1-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_03_text
          },
          {
            "id": "a203-s1-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_04_text
          },
          {
            "id": "a203-s1-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_05_text
          },
          {
            "id": "a203-s1-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_06_text
          },
          {
            "id": "a203-s1-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_07_text
          },
          {
            "id": "a203-s1-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_08_text
          },
          {
            "id": "a203-s1-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_09_text
          },
          {
            "id": "a203-s1-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_10_text
          },
          {
            "id": "a203-s1-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_11_text
          },
          {
            "id": "a203-s1-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_12_text
          },
          {
            "id": "a203-s1-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_13_text
          },
          {
            "id": "a203-s1-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_14_text
          },
          {
            "id": "a203-s1-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_15_text
          },
          {
            "id": "a203-s1-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s1_16_text
          }
        ]
      },
      {
        "id": "a203-s2",
        "label": TEXT.story_chapters_act2.a203_s2_label,
        "time": TEXT.story_chapters_act2.a203_s2_time,
        "motif": "glass-room",
        "mood": {
          "goto": "main",
          "ayaka": "scared"
        },
        "filter": "delirium",
        "beats": [
          {
            "id": "a203-s2-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s2_01_text
          },
          {
            "id": "a203-s2-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s2_02_text
          },
          {
            "id": "a203-s2-03",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_03_text
          },
          {
            "id": "a203-s2-04",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_04_text
          },
          {
            "id": "a203-s2-05",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_05_text
          },
          {
            "id": "a203-s2-06",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_06_text
          },
          {
            "id": "a203-s2-07",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_07_text
          },
          {
            "id": "a203-s2-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s2_08_text
          },
          {
            "id": "a203-s2-09",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_09_text
          },
          {
            "id": "a203-s2-10",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_10_text
          },
          {
            "id": "a203-s2-11",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_11_text
          },
          {
            "id": "a203-s2-12",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_12_text
          },
          {
            "id": "a203-s2-13",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s2_13_text
          },
          {
            "id": "a203-s2-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s2_14_text
          },
          {
            "id": "a203-s2-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s2_15_text
          },
          {
            "id": "a203-s2-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a203_s2_16_text,
            "effect": "glitch"
          },
          {
            "id": "a203-s2-17",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a203_s2_17_text,
            "expression": "scared",
            "effect": "glitch"
          },
          {
            "id": "a203-s2-18",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a203_s2_18_text
          },
          {
            "id": "a203-s2-19",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a203_s2_19_text,
            "expression": "soft"
          },
          {
            "id": "a203-s2-20",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a203_s2_20_text
          },
          {
            "id": "a203-s2-21",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a203_s2_21_text,
            "expression": "scared",
            "effect": "glitch"
          },
          {
            "id": "a203-s2-22",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s2_22_text
          },
          {
            "id": "a203-s2-23",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a203_s2_23_text,
            "expression": "sad",
            "emote": "dots"
          }
        ]
      },
      {
        "id": "a203-s3",
        "label": TEXT.story_chapters_act2.a203_s3_label,
        "time": TEXT.story_chapters_act2.a203_s3_time,
        "motif": "ayaka-rain",
        "inserts": [
          {
            "id": "ins-a203-post",
            "layout": "post",
            "from": "a203-s3-01",
            "to": "a203-s3-05",
            "kicker": TEXT.story_chapters_act2.ins_a203_post_kicker,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_act2.l1_text_3,
                "style": "title",
                "at": "a203-s3-02"
              },
              {
                "id": "l2",
                "text": TEXT.story_chapters_act2.l2_text,
                "style": "note",
                "at": "a203-s3-03"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "a203-s3-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s3_01_text
          },
          {
            "id": "a203-s3-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s3_02_text
          },
          {
            "id": "a203-s3-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s3_03_text
          },
          {
            "id": "a203-s3-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s3_04_text
          },
          {
            "id": "a203-s3-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s3_05_text
          },
          {
            "id": "a203-s3-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s3_06_text
          }
        ]
      },
      {
        "id": "a203-s4",
        "label": TEXT.story_chapters_act2.a203_s4_label,
        "time": TEXT.story_chapters_act2.a203_s4_time,
        "motif": "chat",
        "beats": [
          {
            "id": "a203-s4-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s4_01_text
          },
          {
            "id": "a203-s4-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s4_02_text
          },
          {
            "id": "a203-s4-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s4_03_text
          },
          {
            "id": "a203-s4-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s4_04_text
          },
          {
            "id": "a203-s4-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s4_05_text
          },
          {
            "id": "a203-s4-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s4_06_text
          },
          {
            "id": "a203-s4-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s4_07_text
          },
          {
            "id": "a203-s4-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s4_08_text
          },
          {
            "id": "a203-s4-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s4_09_text
          }
        ]
      },
      {
        "id": "a203-s5",
        "label": TEXT.story_chapters_act2.a203_s5_label,
        "time": TEXT.story_chapters_act2.a203_s5_time,
        "motif": "ayaka-gaming-night",
        "beats": [
          {
            "id": "a203-s5-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_01_text
          },
          {
            "id": "a203-s5-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_02_text
          },
          {
            "id": "a203-s5-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_03_text
          },
          {
            "id": "a203-s5-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_04_text
          },
          {
            "id": "a203-s5-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_05_text
          },
          {
            "id": "a203-s5-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_06_text
          },
          {
            "id": "a203-s5-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_07_text
          },
          {
            "id": "a203-s5-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_08_text
          },
          {
            "id": "a203-s5-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_09_text
          },
          {
            "id": "a203-s5-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_10_text
          },
          {
            "id": "a203-s5-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_11_text
          },
          {
            "id": "a203-s5-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_12_text
          },
          {
            "id": "a203-s5-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_13_text
          },
          {
            "id": "a203-s5-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_14_text
          },
          {
            "id": "a203-s5-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_15_text
          },
          {
            "id": "a203-s5-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_16_text
          },
          {
            "id": "a203-s5-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_17_text
          },
          {
            "id": "a203-s5-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_18_text
          },
          {
            "id": "a203-s5-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_19_text
          },
          {
            "id": "a203-s5-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_20_text
          },
          {
            "id": "a203-s5-21",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s5_21_text
          }
        ]
      },
      {
        "id": "a203-s6",
        "label": TEXT.ui["06:49"].zh,
        "time": TEXT.story_chapters_act2.a203_s6_time,
        "motif": "group-chat",
        "mood": {
          "goto": "soft",
          "ayaka": "sad"
        },
        "beats": [
          {
            "id": "a203-s6-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s6_01_text
          },
          {
            "id": "a203-s6-02",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s6_02_text
          },
          {
            "id": "a203-s6-03",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s6_03_text
          },
          {
            "id": "a203-s6-04",
            "kind": "line",
            "mode": "message",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s6_04_text
          },
          {
            "id": "a203-s6-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s6_05_text
          },
          {
            "id": "a203-s6-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s6_06_text
          },
          {
            "id": "a203-s6-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s6_07_text
          },
          {
            "id": "a203-s6-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s6_08_text
          },
          {
            "id": "a203-s6-09",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a203_s6_09_text
          },
          {
            "id": "a203-s6-10",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_act2.a203_s6_10_text,
            "expression": "soft"
          },
          {
            "id": "a203-s6-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s6_11_text
          },
          {
            "id": "a203-s6-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a203_s6_12_text,
            "expression": "main"
          },
          {
            "id": "a203-s6-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_act2.a203_s6_13_text,
            "expression": "main"
          },
          {
            "id": "a203-s6-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s6_14_text
          }
        ]
      },
      {
        "id": "a203-s7",
        "label": TEXT.story_chapters_act2.a203_s7_label,
        "time": TEXT.story_chapters_act2.a203_s7_time,
        "motif": "ayaka-empty",
        "inserts": [
          {
            "id": "ins-a203-draft",
            "layout": "note",
            "from": "a203-s7-01",
            "to": "a203-s7-04",
            "kicker": TEXT.story_chapters_act2.ins_a203_draft_kicker,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_act2.l1_text_4,
                "style": "item",
                "at": "a203-s7-03"
              },
              {
                "id": "l2",
                "text": TEXT.story_chapters_act2.l2_text_2,
                "style": "item",
                "at": "a203-s7-04"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "a203-s7-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s7_01_text
          },
          {
            "id": "a203-s7-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s7_02_text
          },
          {
            "id": "a203-s7-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s7_03_text
          },
          {
            "id": "a203-s7-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s7_04_text
          }
        ]
      },
      {
        "id": "a203-s8",
        "label": TEXT.story_chapters_act2.a203_s8_label,
        "time": TEXT.story_chapters_act2.a203_s8_time,
        "motif": "cover",
        "inserts": [
          {
            "id": "ins-a203-window",
            "layout": "drawing",
            "from": "a203-s8-03",
            "to": "a203-s8-11",
            "art": "/media/story/inserts/ayaka-unfinished-window.png",
            "alt": TEXT.story_chapters_act2.ins_a203_window_alt
          }
        ],
        "beats": [
          {
            "id": "a203-s8-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_01_text
          },
          {
            "id": "a203-s8-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_02_text
          },
          {
            "id": "a203-s8-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_03_text
          },
          {
            "id": "a203-s8-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_04_text
          },
          {
            "id": "a203-s8-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_05_text
          },
          {
            "id": "a203-s8-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_06_text
          },
          {
            "id": "a203-s8-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_07_text
          },
          {
            "id": "a203-s8-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_08_text
          },
          {
            "id": "a203-s8-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_09_text
          },
          {
            "id": "a203-s8-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_10_text
          },
          {
            "id": "a203-s8-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s8_11_text
          }
        ]
      },
      {
        "id": "a203-s9",
        "label": TEXT.story_chapters_act2.a203_s9_label,
        "time": TEXT.story_chapters_act2.a203_s9_time,
        "motif": "cover",
        "inserts": [
          {
            "id": "ins-a203-hanging",
            "layout": "drawing",
            "from": "a203-s9-01",
            "to": "a203-s9-09",
            "art": "/media/story/inserts/ayaka-unfinished-window.png",
            "alt": TEXT.story_chapters_act2.ins_a203_hanging_alt,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_act2.l1_text_5,
                "style": "caption",
                "at": "a203-s9-05"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "a203-s9-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s9_01_text
          },
          {
            "id": "a203-s9-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s9_02_text
          },
          {
            "id": "a203-s9-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s9_03_text
          },
          {
            "id": "a203-s9-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s9_04_text
          },
          {
            "id": "a203-s9-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s9_05_text
          },
          {
            "id": "a203-s9-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s9_06_text
          },
          {
            "id": "a203-s9-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s9_07_text
          },
          {
            "id": "a203-s9-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s9_08_text
          },
          {
            "id": "a203-s9-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s9_09_text
          }
        ]
      },
      {
        "id": "a203-s10",
        "label": TEXT.story_chapters_act2.a203_s10_label,
        "time": TEXT.story_chapters_act2.a203_s10_time,
        "motif": "ayaka-empty",
        "inserts": [
          {
            "id": "ins-a203-meds2",
            "layout": "photo",
            "from": "a203-s10-01",
            "to": "a203-s10-05",
            "art": "/media/story/inserts/ayaka-meds-box.png",
            "alt": TEXT.story_chapters_act2.ins_a203_meds2_alt,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_act2.l1_text_6,
                "style": "caption",
                "at": "a203-s10-01"
              }
            ]
          },
          {
            "id": "ins-a203-deathreport",
            "layout": "report",
            "from": "a203-s10-06",
            "to": "a203-s10-10",
            "kicker": TEXT.story_chapters_act2.ins_a203_deathreport_kicker,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_act2.l1_text_7,
                "style": "meta",
                "at": "a203-s10-07"
              },
              {
                "id": "l2",
                "text": TEXT.story_chapters_act2.l2_text_3,
                "style": "meta",
                "at": "a203-s10-08"
              },
              {
                "id": "l3",
                "text": TEXT.story_chapters_act2.l3_text,
                "style": "meta",
                "at": "a203-s10-09"
              },
              {
                "id": "l4",
                "text": TEXT.story_chapters_act2.l4_text,
                "style": "meta",
                "at": "a203-s10-10"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "a203-s10-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_01_text
          },
          {
            "id": "a203-s10-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_02_text
          },
          {
            "id": "a203-s10-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_03_text
          },
          {
            "id": "a203-s10-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_04_text
          },
          {
            "id": "a203-s10-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_05_text
          },
          {
            "id": "a203-s10-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_06_text
          },
          {
            "id": "a203-s10-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_07_text
          },
          {
            "id": "a203-s10-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_08_text
          },
          {
            "id": "a203-s10-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_09_text
          },
          {
            "id": "a203-s10-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_10_text
          },
          {
            "id": "a203-s10-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_11_text
          },
          {
            "id": "a203-s10-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_12_text
          },
          {
            "id": "a203-s10-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_13_text
          },
          {
            "id": "a203-s10-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_14_text
          },
          {
            "id": "a203-s10-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_15_text
          },
          {
            "id": "a203-s10-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_16_text
          },
          {
            "id": "a203-s10-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_17_text
          },
          {
            "id": "a203-s10-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s10_18_text
          }
        ]
      },
      {
        "id": "a203-s11",
        "label": TEXT.story_chapters_act2.a203_s11_label,
        "time": TEXT.story_chapters_act2.a203_s11_time,
        "motif": "chat",
        "inserts": [
          {
            "id": "ins-a203-dm",
            "layout": "message",
            "from": "a203-s11-01",
            "to": "a203-s11-02",
            "kicker": TEXT.story_chapters_act2.ins_a203_dm_kicker,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_act2.l1_text_8,
                "style": "item",
                "at": "a203-s11-02"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "a203-s11-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s11_01_text
          },
          {
            "id": "a203-s11-02",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayakaSister",
            "text": TEXT.story_chapters_act2.a203_s11_02_text
          },
          {
            "id": "a203-s11-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s11_03_text
          }
        ]
      },
      {
        "id": "a203-s12",
        "label": TEXT.story_chapters_act2.a203_s12_label,
        "time": TEXT.story_chapters_act2.a203_s12_time,
        "motif": "report-desk",
        "inserts": [
          {
            "id": "ins-a203-doc",
            "layout": "doc",
            "from": "a203-s12-01",
            "to": "a203-s12-03",
            "kicker": TEXT.story_chapters_act2.ins_a203_doc_kicker,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_act2.l1_text_9,
                "style": "title",
                "at": "a203-s12-03"
              }
            ]
          },
          {
            "id": "ins-a203-memory",
            "layout": "drawing",
            "from": "a203-s12-04",
            "to": "a203-s12-08",
            "art": "/media/story/inserts/ayaka-unfinished-window.png",
            "alt": TEXT.story_chapters_act2.ins_a203_memory_alt
          }
        ],
        "beats": [
          {
            "id": "a203-s12-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s12_01_text
          },
          {
            "id": "a203-s12-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s12_02_text
          },
          {
            "id": "a203-s12-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s12_03_text
          },
          {
            "id": "a203-s12-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s12_04_text
          },
          {
            "id": "a203-s12-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s12_05_text
          },
          {
            "id": "a203-s12-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s12_06_text
          },
          {
            "id": "a203-s12-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s12_07_text
          },
          {
            "id": "a203-s12-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_act2.a203_s12_08_text
          }
        ]
      },
      {
        "id": "a203-s13",
        "label": TEXT.story_chapters_act2.a203_s13_label,
        "time": "",
        "motif": "void",
        "beats": [
          {
            "id": "a203-s13-c",
            "kind": "choice",
            "prompt": TEXT.story_chapters_act2.a203_s13_c_prompt,
            "options": [
              {
                "id": "o1",
                "label": TEXT.story_chapters_act2.o1_label
              },
              {
                "id": "o2",
                "label": TEXT.story_chapters_act2.o2_label
              },
              {
                "id": "o3",
                "label": TEXT.story_chapters_act2.o3_label_3
              }
            ]
          }
        ]
      }
    ]
  }
]
