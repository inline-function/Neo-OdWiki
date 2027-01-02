import { TEXT } from '../../../texts/text'
import type { StoryChapter } from '../types'

// Generated from 项目资料/剧情/四段式/正文 by scripts pipeline; only split into beats and tagged speakers.
export const FINALE_CHAPTERS: StoryChapter[] = [
  {
    "id": "finale",
    "order": 10,
    "numberLabel": TEXT.story_chapters_finale.finale_numberLabel,
    "title": TEXT.story_chapters_finale.finale_title,
    "date": TEXT.story_chapters_finale.finale_date,
    "source": "四段式/正文/终章_第二次余晖.md",
    "scenes": [
      {
        "id": "fin-s1",
        "label": TEXT.story_chapters_finale.fin_s1_label,
        "time": TEXT.story_chapters_finale.fin_s1_time,
        "motif": "report-night",
        "mood": {
          "goto": "soft",
          "ayaka": "main"
        },
        "inserts": [
          {
            "id": "ins-fin-book",
            "layout": "book",
            "from": "fin-s1-03",
            "to": "fin-s1-21",
            "kicker": TEXT.story_chapters_finale.ins_fin_book_kicker,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_finale.l1_text,
                "style": "item",
                "at": "fin-s1-05"
              },
              {
                "id": "l2",
                "text": TEXT.story_chapters_finale.l2_text,
                "style": "item",
                "at": "fin-s1-06"
              },
              {
                "id": "l3",
                "text": TEXT.story_chapters_finale.l3_text,
                "style": "item",
                "at": "fin-s1-07"
              },
              {
                "id": "l4",
                "text": TEXT.story_chapters_finale.l4_text,
                "style": "item",
                "at": "fin-s1-08"
              },
              {
                "id": "l5",
                "text": TEXT.story_chapters_finale.l5_text,
                "style": "signature",
                "at": "fin-s1-19",
                "strikeAt": "fin-s1-20"
              }
            ]
          },
          {
            "id": "ins-fin-window",
            "layout": "drawing",
            "from": "fin-s1-22",
            "to": "fin-s1-22",
            "art": "/media/story/inserts/ayaka-unfinished-window.png",
            "alt": TEXT.story_chapters_finale.ins_fin_window_alt
          }
        ],
        "beats": [
          {
            "id": "fin-s1-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_01_text
          },
          {
            "id": "fin-s1-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_02_text
          },
          {
            "id": "fin-s1-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_03_text
          },
          {
            "id": "fin-s1-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_04_text
          },
          {
            "id": "fin-s1-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_05_text
          },
          {
            "id": "fin-s1-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_06_text
          },
          {
            "id": "fin-s1-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_07_text
          },
          {
            "id": "fin-s1-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_08_text
          },
          {
            "id": "fin-s1-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_09_text
          },
          {
            "id": "fin-s1-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_10_text
          },
          {
            "id": "fin-s1-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_finale.fin_s1_11_text
          },
          {
            "id": "fin-s1-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_finale.fin_s1_12_text
          },
          {
            "id": "fin-s1-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_finale.fin_s1_13_text
          },
          {
            "id": "fin-s1-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_finale.fin_s1_14_text
          },
          {
            "id": "fin-s1-15",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_finale.fin_s1_15_text
          },
          {
            "id": "fin-s1-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": TEXT.story_chapters_finale.fin_s1_16_text
          },
          {
            "id": "fin-s1-17",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": TEXT.story_chapters_finale.fin_s1_17_text
          },
          {
            "id": "fin-s1-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_18_text
          },
          {
            "id": "fin-s1-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_19_text
          },
          {
            "id": "fin-s1-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_20_text
          },
          {
            "id": "fin-s1-21",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_21_text
          },
          {
            "id": "fin-s1-22",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_22_text
          },
          {
            "id": "fin-s1-23",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_23_text
          },
          {
            "id": "fin-s1-23b",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_23b_text
          },
          {
            "id": "fin-s1-24",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_24_text
          },
          {
            "id": "fin-s1-24b",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_24b_text
          },
          {
            "id": "fin-s1-24c",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_24c_text
          },
          {
            "id": "fin-s1-25",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_25_text
          },
          {
            "id": "fin-s1-26",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_26_text
          },
          {
            "id": "fin-s1-27",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_27_text
          },
          {
            "id": "fin-s1-28",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_28_text
          },
          {
            "id": "fin-s1-29",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s1_29_text
          }
        ]
      },
      {
        "id": "fin-s2",
        "label": TEXT.story_chapters_finale.fin_s2_label,
        "time": TEXT.story_chapters_finale.fin_s2_time,
        "motif": "home-dusk",
        "mood": {
          "goto": "tired"
        },
        "beats": [
          {
            "id": "fin-s2-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_01_text
          },
          {
            "id": "fin-s2-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_02_text
          },
          {
            "id": "fin-s2-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_03_text
          },
          {
            "id": "fin-s2-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_04_text
          },
          {
            "id": "fin-s2-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_05_text
          },
          {
            "id": "fin-s2-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_06_text
          },
          {
            "id": "fin-s2-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_07_text
          },
          {
            "id": "fin-s2-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_08_text
          },
          {
            "id": "fin-s2-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_09_text
          },
          {
            "id": "fin-s2-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_10_text
          },
          {
            "id": "fin-s2-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_11_text
          },
          {
            "id": "fin-s2-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_12_text
          },
          {
            "id": "fin-s2-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s2_13_text
          }
        ]
      },
      {
        "id": "fin-s3",
        "label": TEXT.story_chapters_finale.fin_s3_label,
        "time": TEXT.story_chapters_finale.fin_s3_time,
        "motif": "school",
        "beats": [
          {
            "id": "fin-s3-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_01_text
          },
          {
            "id": "fin-s3-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_02_text
          },
          {
            "id": "fin-s3-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_03_text
          },
          {
            "id": "fin-s3-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_04_text
          },
          {
            "id": "fin-s3-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_05_text
          },
          {
            "id": "fin-s3-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_06_text
          },
          {
            "id": "fin-s3-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_07_text
          },
          {
            "id": "fin-s3-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_08_text
          },
          {
            "id": "fin-s3-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_09_text
          },
          {
            "id": "fin-s3-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_10_text
          },
          {
            "id": "fin-s3-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_11_text
          },
          {
            "id": "fin-s3-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_12_text
          },
          {
            "id": "fin-s3-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_13_text
          },
          {
            "id": "fin-s3-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_14_text
          },
          {
            "id": "fin-s3-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_15_text
          },
          {
            "id": "fin-s3-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_16_text
          },
          {
            "id": "fin-s3-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_17_text
          },
          {
            "id": "fin-s3-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_18_text
          },
          {
            "id": "fin-s3-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_19_text
          },
          {
            "id": "fin-s3-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_20_text
          },
          {
            "id": "fin-s3-21",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_21_text
          },
          {
            "id": "fin-s3-22",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_22_text
          },
          {
            "id": "fin-s3-23",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_23_text
          },
          {
            "id": "fin-s3-24",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_24_text
          },
          {
            "id": "fin-s3-25",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_25_text
          },
          {
            "id": "fin-s3-26",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_26_text
          },
          {
            "id": "fin-s3-27",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_27_text
          },
          {
            "id": "fin-s3-28",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s3_28_text
          }
        ]
      },
      {
        "id": "fin-s4",
        "label": TEXT.story_chapters_finale.fin_s4_label,
        "time": TEXT.ui["清晨"].zh,
        "motif": "balcony-dawn",
        "beats": [
          {
            "id": "fin-s4-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_01_text
          },
          {
            "id": "fin-s4-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_02_text
          },
          {
            "id": "fin-s4-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_03_text
          },
          {
            "id": "fin-s4-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_04_text
          },
          {
            "id": "fin-s4-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_05_text
          },
          {
            "id": "fin-s4-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_06_text
          },
          {
            "id": "fin-s4-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_07_text
          },
          {
            "id": "fin-s4-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_08_text
          },
          {
            "id": "fin-s4-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_09_text
          },
          {
            "id": "fin-s4-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_10_text
          },
          {
            "id": "fin-s4-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_11_text
          },
          {
            "id": "fin-s4-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_12_text
          },
          {
            "id": "fin-s4-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_13_text
          },
          {
            "id": "fin-s4-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_14_text
          },
          {
            "id": "fin-s4-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_15_text
          },
          {
            "id": "fin-s4-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_16_text
          },
          {
            "id": "fin-s4-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_17_text
          },
          {
            "id": "fin-s4-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_18_text
          },
          {
            "id": "fin-s4-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_19_text
          },
          {
            "id": "fin-s4-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_20_text
          },
          {
            "id": "fin-s4-21",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_21_text
          },
          {
            "id": "fin-s4-22",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_22_text
          },
          {
            "id": "fin-s4-23",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_23_text
          },
          {
            "id": "fin-s4-24",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_24_text
          },
          {
            "id": "fin-s4-25",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_25_text
          },
          {
            "id": "fin-s4-26",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_26_text
          },
          {
            "id": "fin-s4-27",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_27_text
          },
          {
            "id": "fin-s4-28",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s4_28_text
          }
        ]
      },
      {
        "id": "fin-s5",
        "label": TEXT.story_chapters_finale.fin_s5_label,
        "time": "",
        "motif": "void",
        "inserts": [
          {
            "id": "ins-fin-falling",
            "layout": "drawing",
            "from": "fin-s5-12",
            "to": "fin-s5-12",
            "art": "/media/story/inserts/ayaka-unfinished-window.png",
            "alt": TEXT.story_chapters_finale.ins_fin_falling_alt
          }
        ],
        "beats": [
          {
            "id": "fin-s5-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_01_text
          },
          {
            "id": "fin-s5-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_02_text
          },
          {
            "id": "fin-s5-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_03_text
          },
          {
            "id": "fin-s5-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_04_text
          },
          {
            "id": "fin-s5-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_05_text
          },
          {
            "id": "fin-s5-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_06_text
          },
          {
            "id": "fin-s5-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_07_text
          },
          {
            "id": "fin-s5-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_08_text
          },
          {
            "id": "fin-s5-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_09_text
          },
          {
            "id": "fin-s5-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_10_text
          },
          {
            "id": "fin-s5-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_11_text
          },
          {
            "id": "fin-s5-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_12_text
          },
          {
            "id": "fin-s5-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_13_text
          },
          {
            "id": "fin-s5-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_14_text
          },
          {
            "id": "fin-s5-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_15_text
          },
          {
            "id": "fin-s5-15b",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_15b_text
          },
          {
            "id": "fin-s5-15c",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_15c_text
          },
          {
            "id": "fin-s5-15d",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_15d_text
          },
          {
            "id": "fin-s5-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_16_text
          },
          {
            "id": "fin-s5-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_17_text
          },
          {
            "id": "fin-s5-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_18_text
          },
          {
            "id": "fin-s5-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_19_text
          },
          {
            "id": "fin-s5-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s5_20_text
          }
        ]
      },
      {
        "id": "fin-s6",
        "label": TEXT.story_chapters_finale.fin_s6_label,
        "time": "",
        "motif": "void",
        "beats": [
          {
            "id": "fin-s6-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s6_01_text
          },
          {
            "id": "fin-s6-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s6_02_text
          },
          {
            "id": "fin-s6-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s6_03_text
          }
        ]
      },
      {
        "id": "fin-s7",
        "label": TEXT.story_chapters_finale.fin_s7_label,
        "time": TEXT.ui["清晨"].zh,
        "motif": "dawn",
        "inserts": [
          {
            "id": "ins-fin-book-final",
            "layout": "book",
            "from": "fin-s7-07",
            "to": "fin-s7-09",
            "kicker": TEXT.story_chapters_finale.ins_fin_book_final_kicker,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_finale.l1_text,
                "style": "item"
              },
              {
                "id": "l2",
                "text": TEXT.story_chapters_finale.l2_text,
                "style": "item"
              },
              {
                "id": "l3",
                "text": TEXT.story_chapters_finale.l3_text,
                "style": "item"
              },
              {
                "id": "l4",
                "text": TEXT.story_chapters_finale.l4_text,
                "style": "item"
              },
              {
                "id": "l5",
                "text": TEXT.story_chapters_finale.l5_text,
                "style": "signature",
                "strikeAt": "fin-s7-07"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "fin-s7-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_01_text
          },
          {
            "id": "fin-s7-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_02_text
          },
          {
            "id": "fin-s7-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_03_text
          },
          {
            "id": "fin-s7-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_04_text
          },
          {
            "id": "fin-s7-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_05_text
          },
          {
            "id": "fin-s7-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_06_text
          },
          {
            "id": "fin-s7-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_07_text
          },
          {
            "id": "fin-s7-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_08_text
          },
          {
            "id": "fin-s7-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_09_text
          },
          {
            "id": "fin-s7-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_10_text
          },
          {
            "id": "fin-s7-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_11_text
          },
          {
            "id": "fin-s7-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7_12_text
          }
        ]
      },
      {
        "id": "fin-s7b",
        "label": TEXT.story_chapters_finale.fin_s7b_label,
        "time": "",
        "motif": "cover",
        "beats": [
          {
            "id": "fin-s7b-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7b_01_text
          },
          {
            "id": "fin-s7b-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7b_02_text
          },
          {
            "id": "fin-s7b-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7b_03_text
          },
          {
            "id": "fin-s7b-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7b_04_text
          },
          {
            "id": "fin-s7b-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7b_05_text
          },
          {
            "id": "fin-s7b-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.fin_s7b_06_text
          }
        ]
      },
      {
        "id": "fin-s8",
        "label": TEXT.story_chapters_finale.fin_s8_label,
        "time": "",
        "motif": "void",
        "beats": [
          {
            "id": "fin-s8-c",
            "kind": "choice",
            "prompt": TEXT.story_chapters_finale.fin_s8_c_prompt,
            "options": [
              {
                "id": "o1",
                "label": TEXT.story_chapters_finale.o1_label
              },
              {
                "id": "o2",
                "label": TEXT.story_chapters_finale.o2_label
              },
              {
                "id": "o3",
                "label": TEXT.story_chapters_finale.o3_label
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "epilogue",
    "order": 11,
    "numberLabel": TEXT.story_chapters_finale.epilogue_numberLabel,
    "title": TEXT.story_chapters_finale.epilogue_title,
    "date": TEXT.story_chapters_finale.epilogue_date,
    "source": "四段式/正文/尾声_冷尾_人们将往何处去.md",
    "scenes": [
      {
        "id": "epi-s1",
        "label": TEXT.story_chapters_finale.epi_s1_label,
        "time": "",
        "motif": "epilogue",
        "inserts": [
          {
            "id": "ins-epi-post",
            "layout": "post",
            "from": "epi-s1-03",
            "to": "epi-s1-12",
            "kicker": TEXT.story_chapters_finale.ins_epi_post_kicker,
            "lines": [
              {
                "id": "l1",
                "text": TEXT.story_chapters_finale.l1_text_2,
                "style": "item",
                "at": "epi-s1-04"
              },
              {
                "id": "l2",
                "text": TEXT.story_chapters_finale.l2_text_2,
                "style": "item",
                "at": "epi-s1-05"
              },
              {
                "id": "l3",
                "text": TEXT.story_chapters_finale.l3_text_2,
                "style": "item",
                "at": "epi-s1-06"
              },
              {
                "id": "l4",
                "text": TEXT.story_chapters_finale.l4_text_2,
                "style": "item",
                "at": "epi-s1-07"
              },
              {
                "id": "l5",
                "text": TEXT.story_chapters_finale.l5_text_2,
                "style": "item",
                "at": "epi-s1-08"
              },
              {
                "id": "l6",
                "text": TEXT.story_chapters_finale.l6_text,
                "style": "item",
                "at": "epi-s1-09"
              },
              {
                "id": "l7",
                "text": TEXT.story_chapters_finale.l7_text,
                "style": "meta",
                "at": "epi-s1-10"
              },
              {
                "id": "l8",
                "text": TEXT.story_chapters_finale.l8_text,
                "style": "note",
                "at": "epi-s1-11"
              },
              {
                "id": "l9",
                "text": TEXT.story_chapters_finale.l9_text,
                "style": "note",
                "at": "epi-s1-12"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "epi-s1-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_01_text
          },
          {
            "id": "epi-s1-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_02_text
          },
          {
            "id": "epi-s1-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_03_text
          },
          {
            "id": "epi-s1-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_04_text
          },
          {
            "id": "epi-s1-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_05_text
          },
          {
            "id": "epi-s1-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_06_text
          },
          {
            "id": "epi-s1-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_07_text
          },
          {
            "id": "epi-s1-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_08_text
          },
          {
            "id": "epi-s1-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_09_text
          },
          {
            "id": "epi-s1-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_10_text
          },
          {
            "id": "epi-s1-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_11_text
          },
          {
            "id": "epi-s1-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": TEXT.story_chapters_finale.epi_s1_12_text
          }
        ]
      }
    ]
  }
]
