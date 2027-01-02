import { TEXT } from '../../texts/text'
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
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_higan_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_higan_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_higan_date
  },
  "ayaka": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_ayaka_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_ayaka_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_ayaka_date
  },
  "goto": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_goto_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_goto_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_goto_date
  },
  "prologue": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_date,
    "scenes": {
      "p-night": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_scenes_p_night_label,
        "time": TEXT.ui["03:00 — 05:00"].zh
      },
      "p-chat": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_scenes_p_chat_label,
        "time": TEXT.ui["06:49"].zh
      },
      "p-police": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_scenes_p_police_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_scenes_p_police_time
      },
      "p-dawn": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_scenes_p_dawn_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_scenes_p_dawn_time
      },
      "p-dusk": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_scenes_p_dusk_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_scenes_p_dusk_time
      }
    },
    "beats": {
      "p01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p01_text
      },
      "p02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p02_text
      },
      "p03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p03_text
      },
      "p04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p04_text
      },
      "p05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p05_text
      },
      "p06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p06_text
      },
      "p07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p07_text
      },
      "c01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_c01_text
      },
      "c02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_c02_text
      },
      "p08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p08_text
      },
      "g01": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_g01_label
      },
      "p09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p09_text
      },
      "p09b": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p09b_text
      },
      "p10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p10_text
      },
      "p11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p11_text
      },
      "p12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p12_text
      },
      "p13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p13_text
      },
      "p14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p14_text
      },
      "p15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p15_text
      },
      "p16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_prologue_beats_p16_text
      }
    }
  },
  "act1-00": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_date,
    "scenes": {
      "a100-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_scenes_a100_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_scenes_a100_s1_time
      },
      "a100-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_scenes_a100_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_scenes_a100_s2_time
      },
      "a100-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_scenes_a100_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_scenes_a100_s3_time
      },
      "a100-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_scenes_a100_s4_label,
        "time": ""
      }
    },
    "beats": {
      "a100-s4-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s4_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s4_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s4_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s4_c_optionLabels_o3
        }
      },
      "a100-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_01_text
      },
      "a100-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_02_text
      },
      "a100-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_03_text
      },
      "a100-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_04_text
      },
      "a100-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_05_text
      },
      "a100-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_06_text
      },
      "a100-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_07_text
      },
      "a100-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_08_text
      },
      "a100-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_09_text
      },
      "a100-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_10_text
      },
      "a100-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_11_text
      },
      "a100-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_12_text
      },
      "a100-s1-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s1_13_text
      },
      "a100-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_01_text
      },
      "a100-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_02_text
      },
      "a100-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_03_text
      },
      "a100-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_04_text
      },
      "a100-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_05_text
      },
      "a100-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_06_text
      },
      "a100-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_07_text
      },
      "a100-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_08_text
      },
      "a100-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_09_text
      },
      "a100-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_10_text
      },
      "a100-s2-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_11_text
      },
      "a100-s2-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_12_text
      },
      "a100-s2-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_13_text
      },
      "a100-s2-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_14_text
      },
      "a100-s2-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_15_text
      },
      "a100-s2-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_16_text
      },
      "a100-s2-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_17_text
      },
      "a100-s2-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_18_text
      },
      "a100-s2-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_19_text
      },
      "a100-s2-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_20_text
      },
      "a100-s2-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_21_text
      },
      "a100-s2-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_22_text
      },
      "a100-s2-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_23_text
      },
      "a100-s2-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_24_text
      },
      "a100-s2-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_25_text
      },
      "a100-s2-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_26_text
      },
      "a100-s2-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_27_text
      },
      "a100-s2-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_28_text
      },
      "a100-s2-29": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_29_text
      },
      "a100-s2-30": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_30_text
      },
      "a100-s2-31": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_31_text
      },
      "a100-s2-32": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_32_text
      },
      "a100-s2-33": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_33_text
      },
      "a100-s2-34": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_34_text
      },
      "a100-s2-35": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_35_text
      },
      "a100-s2-36": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_36_text
      },
      "a100-s2-37": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_37_text
      },
      "a100-s2-38": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s2_38_text
      },
      "a100-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_01_text
      },
      "a100-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_02_text
      },
      "a100-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_03_text
      },
      "a100-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_04_text
      },
      "a100-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_05_text
      },
      "a100-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_06_text
      },
      "a100-s3-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_07_text
      },
      "a100-s3-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_08_text
      },
      "a100-s3-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_09_text
      },
      "a100-s3-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_10_text
      },
      "a100-s3-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_11_text
      },
      "a100-s3-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_12_text
      },
      "a100-s3-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_13_text
      },
      "a100-s3-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_14_text
      },
      "a100-s3-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_15_text
      },
      "a100-s3-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_16_text
      },
      "a100-s3-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_17_text
      },
      "a100-s3-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_18_text
      },
      "a100-s3-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_19_text
      },
      "a100-s3-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_20_text
      },
      "a100-s3-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_21_text
      },
      "a100-s3-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_22_text
      },
      "a100-s3-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_23_text
      },
      "a100-s3-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_00_beats_a100_s3_24_text
      }
    }
  },
  "act1-01": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_date,
    "scenes": {
      "a101-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_scenes_a101_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_scenes_a101_s1_time
      },
      "a101-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_scenes_a101_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_scenes_a101_s2_time
      },
      "a101-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_scenes_a101_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_scenes_a101_s3_time
      },
      "a101-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_scenes_a101_s4_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_scenes_a101_s4_time
      },
      "a101-s5": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_scenes_a101_s5_label,
        "time": ""
      }
    },
    "beats": {
      "a101-s5-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s5_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s5_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s5_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s5_c_optionLabels_o3
        }
      },
      "a101-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_01_text
      },
      "a101-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_02_text
      },
      "a101-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_03_text
      },
      "a101-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_04_text
      },
      "a101-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_05_text
      },
      "a101-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_06_text
      },
      "a101-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_07_text
      },
      "a101-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_08_text
      },
      "a101-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_09_text
      },
      "a101-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_10_text
      },
      "a101-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_11_text
      },
      "a101-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_12_text
      },
      "a101-s1-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_13_text
      },
      "a101-s1-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_14_text
      },
      "a101-s1-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_15_text
      },
      "a101-s1-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_16_text
      },
      "a101-s1-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_17_text
      },
      "a101-s1-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_18_text
      },
      "a101-s1-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_19_text
      },
      "a101-s1-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_20_text
      },
      "a101-s1-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_21_text
      },
      "a101-s1-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_22_text
      },
      "a101-s1-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_23_text
      },
      "a101-s1-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_24_text
      },
      "a101-s1-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_25_text
      },
      "a101-s1-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s1_26_text
      },
      "a101-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_01_text
      },
      "a101-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_02_text
      },
      "a101-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_03_text
      },
      "a101-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_04_text
      },
      "a101-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_05_text
      },
      "a101-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_06_text
      },
      "a101-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_07_text
      },
      "a101-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_08_text
      },
      "a101-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_09_text
      },
      "a101-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_10_text
      },
      "a101-s2-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s2_11_text
      },
      "a101-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_01_text
      },
      "a101-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_02_text
      },
      "a101-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_03_text
      },
      "a101-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_04_text
      },
      "a101-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_05_text
      },
      "a101-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_06_text
      },
      "a101-s3-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_07_text
      },
      "a101-s3-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_08_text
      },
      "a101-s3-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_09_text
      },
      "a101-s3-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_10_text
      },
      "a101-s3-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_11_text
      },
      "a101-s3-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_12_text
      },
      "a101-s3-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_13_text
      },
      "a101-s3-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_14_text
      },
      "a101-s3-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_15_text
      },
      "a101-s3-15b": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_15b_text
      },
      "a101-s3-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_16_text
      },
      "a101-s3-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_17_text
      },
      "a101-s3-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_18_text
      },
      "a101-s3-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_19_text
      },
      "a101-s3-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_20_text
      },
      "a101-s3-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_21_text
      },
      "a101-s3-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_22_text
      },
      "a101-s3-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_23_text
      },
      "a101-s3-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_24_text
      },
      "a101-s3-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_25_text
      },
      "a101-s3-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_26_text
      },
      "a101-s3-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_27_text
      },
      "a101-s3-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_28_text
      },
      "a101-s3-29": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_29_text
      },
      "a101-s3-30": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_30_text
      },
      "a101-s3-31": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s3_31_text
      },
      "a101-s4-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_01_text
      },
      "a101-s4-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_02_text
      },
      "a101-s4-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_03_text
      },
      "a101-s4-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_04_text
      },
      "a101-s4-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_05_text
      },
      "a101-s4-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_06_text
      },
      "a101-s4-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_07_text
      },
      "a101-s4-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_08_text
      },
      "a101-s4-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_09_text
      },
      "a101-s4-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_10_text
      },
      "a101-s4-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_11_text
      },
      "a101-s4-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_12_text
      },
      "a101-s4-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_13_text
      },
      "a101-s4-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_14_text
      },
      "a101-s4-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_15_text
      },
      "a101-s4-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_16_text
      },
      "a101-s4-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_17_text
      },
      "a101-s4-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_18_text
      },
      "a101-s4-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_19_text
      },
      "a101-s4-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_20_text
      },
      "a101-s4-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_21_text
      },
      "a101-s4-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_22_text
      },
      "a101-s4-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_23_text
      },
      "a101-s4-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_24_text
      },
      "a101-s4-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_25_text
      },
      "a101-s4-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_26_text
      },
      "a101-s4-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_27_text
      },
      "a101-s4-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_28_text
      },
      "a101-s4-29": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_01_beats_a101_s4_29_text
      }
    }
  },
  "act1-02": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_date,
    "scenes": {
      "a102-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_scenes_a102_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_scenes_a102_s1_time
      },
      "a102-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_scenes_a102_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_scenes_a102_s2_time
      },
      "a102-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_scenes_a102_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_scenes_a102_s3_time
      },
      "a102-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_scenes_a102_s4_label,
        "time": ""
      }
    },
    "beats": {
      "a102-s4-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s4_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s4_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s4_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s4_c_optionLabels_o3
        }
      },
      "a102-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_01_text
      },
      "a102-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_02_text
      },
      "a102-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_03_text
      },
      "a102-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_04_text
      },
      "a102-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_05_text
      },
      "a102-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_06_text
      },
      "a102-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_07_text
      },
      "a102-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_08_text
      },
      "a102-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_09_text
      },
      "a102-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_10_text
      },
      "a102-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_11_text
      },
      "a102-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_12_text
      },
      "a102-s1-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_13_text
      },
      "a102-s1-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_14_text
      },
      "a102-s1-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_15_text
      },
      "a102-s1-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_16_text
      },
      "a102-s1-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_17_text
      },
      "a102-s1-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_18_text
      },
      "a102-s1-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_19_text
      },
      "a102-s1-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_20_text
      },
      "a102-s1-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_21_text
      },
      "a102-s1-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_22_text
      },
      "a102-s1-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_23_text
      },
      "a102-s1-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_24_text
      },
      "a102-s1-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_25_text
      },
      "a102-s1-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_26_text
      },
      "a102-s1-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_27_text
      },
      "a102-s1-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_28_text
      },
      "a102-s1-29": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_29_text
      },
      "a102-s1-30": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_30_text
      },
      "a102-s1-31": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_31_text
      },
      "a102-s1-32": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_32_text
      },
      "a102-s1-33": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_33_text
      },
      "a102-s1-34": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_34_text
      },
      "a102-s1-35": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s1_35_text
      },
      "a102-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_01_text
      },
      "a102-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_02_text
      },
      "a102-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_03_text
      },
      "a102-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_04_text
      },
      "a102-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_05_text
      },
      "a102-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_06_text
      },
      "a102-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_07_text
      },
      "a102-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_08_text
      },
      "a102-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_09_text
      },
      "a102-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_10_text
      },
      "a102-s2-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_11_text
      },
      "a102-s2-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_12_text
      },
      "a102-s2-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_13_text
      },
      "a102-s2-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_14_text
      },
      "a102-s2-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_15_text
      },
      "a102-s2-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_16_text
      },
      "a102-s2-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_17_text
      },
      "a102-s2-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_18_text
      },
      "a102-s2-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_19_text
      },
      "a102-s2-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_20_text
      },
      "a102-s2-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_21_text
      },
      "a102-s2-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_22_text
      },
      "a102-s2-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_23_text
      },
      "a102-s2-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s2_24_text
      },
      "a102-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_01_text
      },
      "a102-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_02_text
      },
      "a102-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_03_text
      },
      "a102-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_04_text
      },
      "a102-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_05_text
      },
      "a102-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_06_text
      },
      "a102-s3-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_07_text
      },
      "a102-s3-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_08_text
      },
      "a102-s3-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_09_text
      },
      "a102-s3-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_10_text
      },
      "a102-s3-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_11_text
      },
      "a102-s3-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_12_text
      },
      "a102-s3-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_13_text
      },
      "a102-s3-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_14_text
      },
      "a102-s3-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_15_text
      },
      "a102-s3-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_16_text
      },
      "a102-s3-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_17_text
      },
      "a102-s3-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_18_text
      },
      "a102-s3-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_19_text
      },
      "a102-s3-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_20_text
      },
      "a102-s3-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_21_text
      },
      "a102-s3-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_22_text
      },
      "a102-s3-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_23_text
      },
      "a102-s3-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_02_beats_a102_s3_24_text
      }
    }
  },
  "act1-03": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_date,
    "scenes": {
      "a103-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s1_time
      },
      "a103-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s2_time
      },
      "a103-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s3_time
      },
      "a103-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s4_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s4_time
      },
      "a103-s5": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s5_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s5_time
      },
      "a103-s6": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s6_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s6_time
      },
      "a103-s7": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s7_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s7_time
      },
      "a103-s8": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s8_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s8_time
      },
      "a103-s9": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_scenes_a103_s9_label,
        "time": ""
      }
    },
    "beats": {
      "a103-s9-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s9_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s9_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s9_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s9_c_optionLabels_o3
        }
      },
      "a103-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_01_text
      },
      "a103-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_02_text
      },
      "a103-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_03_text
      },
      "a103-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_04_text
      },
      "a103-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_05_text
      },
      "a103-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_06_text
      },
      "a103-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_07_text
      },
      "a103-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_08_text
      },
      "a103-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_09_text
      },
      "a103-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_10_text
      },
      "a103-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_11_text
      },
      "a103-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_12_text
      },
      "a103-s1-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_13_text
      },
      "a103-s1-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_14_text
      },
      "a103-s1-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_15_text
      },
      "a103-s1-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_16_text
      },
      "a103-s1-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_17_text
      },
      "a103-s1-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_18_text
      },
      "a103-s1-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_19_text
      },
      "a103-s1-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_20_text
      },
      "a103-s1-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_21_text
      },
      "a103-s1-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_22_text
      },
      "a103-s1-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_23_text
      },
      "a103-s1-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_24_text
      },
      "a103-s1-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_25_text
      },
      "a103-s1-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_26_text
      },
      "a103-s1-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_27_text
      },
      "a103-s1-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_28_text
      },
      "a103-s1-29": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s1_29_text
      },
      "a103-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_01_text
      },
      "a103-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_02_text
      },
      "a103-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_03_text
      },
      "a103-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_04_text
      },
      "a103-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_05_text
      },
      "a103-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_06_text
      },
      "a103-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_07_text
      },
      "a103-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_08_text
      },
      "a103-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_09_text
      },
      "a103-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_10_text
      },
      "a103-s2-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_11_text
      },
      "a103-s2-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_12_text
      },
      "a103-s2-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_13_text
      },
      "a103-s2-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_14_text
      },
      "a103-s2-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_15_text
      },
      "a103-s2-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s2_16_text
      },
      "a103-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_01_text
      },
      "a103-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_02_text
      },
      "a103-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_03_text
      },
      "a103-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_04_text
      },
      "a103-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_05_text
      },
      "a103-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_06_text
      },
      "a103-s3-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_07_text
      },
      "a103-s3-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_08_text
      },
      "a103-s3-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_09_text
      },
      "a103-s3-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_10_text
      },
      "a103-s3-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s3_11_text
      },
      "a103-s4-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_01_text
      },
      "a103-s4-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_02_text
      },
      "a103-s4-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_03_text
      },
      "a103-s4-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_04_text
      },
      "a103-s4-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_05_text
      },
      "a103-s4-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_06_text
      },
      "a103-s4-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_07_text
      },
      "a103-s4-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_08_text
      },
      "a103-s4-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_09_text
      },
      "a103-s4-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_10_text
      },
      "a103-s4-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_11_text
      },
      "a103-s4-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_12_text
      },
      "a103-s4-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_13_text
      },
      "a103-s4-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s4_14_text
      },
      "a103-s5-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_01_text
      },
      "a103-s5-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_02_text
      },
      "a103-s5-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_03_text
      },
      "a103-s5-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_04_text
      },
      "a103-s5-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_05_text
      },
      "a103-s5-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_06_text
      },
      "a103-s5-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_07_text
      },
      "a103-s5-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_08_text
      },
      "a103-s5-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_09_text
      },
      "a103-s5-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_10_text
      },
      "a103-s5-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s5_11_text
      },
      "a103-s6-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s6_01_text
      },
      "a103-s6-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s6_02_text
      },
      "a103-s6-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s6_03_text
      },
      "a103-s6-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s6_04_text
      },
      "a103-s6-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s6_05_text
      },
      "a103-s6-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s6_06_text
      },
      "a103-s6-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s6_07_text
      },
      "a103-s6-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s6_08_text
      },
      "a103-s7-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_01_text
      },
      "a103-s7-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_02_text
      },
      "a103-s7-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_03_text
      },
      "a103-s7-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_04_text
      },
      "a103-s7-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_05_text
      },
      "a103-s7-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_06_text
      },
      "a103-s7-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_07_text
      },
      "a103-s7-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_08_text
      },
      "a103-s7-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_09_text
      },
      "a103-s7-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s7_10_text
      },
      "a103-s8-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_01_text
      },
      "a103-s8-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_02_text
      },
      "a103-s8-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_03_text
      },
      "a103-s8-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_04_text
      },
      "a103-s8-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_05_text
      },
      "a103-s8-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_06_text
      },
      "a103-s8-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_07_text
      },
      "a103-s8-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_08_text
      },
      "a103-s8-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_09_text
      },
      "a103-s8-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_10_text
      },
      "a103-s8-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_11_text
      },
      "a103-s8-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_12_text
      },
      "a103-s8-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_03_beats_a103_s8_13_text
      }
    }
  },
  "act1-04": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_date,
    "scenes": {
      "a104-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s1_time
      },
      "a104-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s2_time
      },
      "a104-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s3_time
      },
      "a104-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s4_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s4_time
      },
      "a104-s5": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s5_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s5_time
      },
      "a104-s6": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s6_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s6_time
      },
      "a104-s7": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_scenes_a104_s7_label,
        "time": ""
      }
    },
    "beats": {
      "a104-s7-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s7_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s7_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s7_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s7_c_optionLabels_o3
        }
      },
      "a104-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_01_text
      },
      "a104-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_02_text
      },
      "a104-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_03_text
      },
      "a104-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_04_text
      },
      "a104-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_05_text
      },
      "a104-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_06_text
      },
      "a104-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_07_text
      },
      "a104-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_08_text
      },
      "a104-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_09_text
      },
      "a104-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_10_text
      },
      "a104-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_11_text
      },
      "a104-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_12_text
      },
      "a104-s1-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_13_text
      },
      "a104-s1-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_14_text
      },
      "a104-s1-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_15_text
      },
      "a104-s1-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s1_16_text
      },
      "a104-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_01_text
      },
      "a104-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_02_text
      },
      "a104-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_03_text
      },
      "a104-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_04_text
      },
      "a104-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_05_text
      },
      "a104-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_06_text
      },
      "a104-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_07_text
      },
      "a104-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_08_text
      },
      "a104-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_09_text
      },
      "a104-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_10_text
      },
      "a104-s2-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_11_text
      },
      "a104-s2-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_12_text
      },
      "a104-s2-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_13_text
      },
      "a104-s2-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_14_text
      },
      "a104-s2-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_15_text
      },
      "a104-s2-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_16_text
      },
      "a104-s2-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_17_text
      },
      "a104-s2-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_18_text
      },
      "a104-s2-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_19_text
      },
      "a104-s2-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_20_text
      },
      "a104-s2-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s2_21_text
      },
      "a104-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s3_01_text
      },
      "a104-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s3_02_text
      },
      "a104-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s3_03_text
      },
      "a104-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s3_04_text
      },
      "a104-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s3_05_text
      },
      "a104-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s3_06_text
      },
      "a104-s4-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_01_text
      },
      "a104-s4-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_02_text
      },
      "a104-s4-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_03_text
      },
      "a104-s4-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_04_text
      },
      "a104-s4-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_05_text
      },
      "a104-s4-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_06_text
      },
      "a104-s4-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_07_text
      },
      "a104-s4-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_08_text
      },
      "a104-s4-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_09_text
      },
      "a104-s4-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_10_text
      },
      "a104-s4-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_11_text
      },
      "a104-s4-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_12_text
      },
      "a104-s4-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s4_13_text
      },
      "a104-s5-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_01_text
      },
      "a104-s5-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_02_text
      },
      "a104-s5-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_03_text
      },
      "a104-s5-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_04_text
      },
      "a104-s5-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_05_text
      },
      "a104-s5-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_06_text
      },
      "a104-s5-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_07_text
      },
      "a104-s5-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_08_text
      },
      "a104-s5-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_09_text
      },
      "a104-s5-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_10_text
      },
      "a104-s5-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_11_text
      },
      "a104-s5-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_12_text
      },
      "a104-s5-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_13_text
      },
      "a104-s5-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_14_text
      },
      "a104-s5-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_15_text
      },
      "a104-s5-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_16_text
      },
      "a104-s5-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_17_text
      },
      "a104-s5-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_18_text
      },
      "a104-s5-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_19_text
      },
      "a104-s5-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_20_text
      },
      "a104-s5-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_21_text
      },
      "a104-s5-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s5_22_text
      },
      "a104-s6-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_01_text
      },
      "a104-s6-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_02_text
      },
      "a104-s6-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_03_text
      },
      "a104-s6-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_04_text
      },
      "a104-s6-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_05_text
      },
      "a104-s6-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_06_text
      },
      "a104-s6-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_07_text
      },
      "a104-s6-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_08_text
      },
      "a104-s6-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_09_text
      },
      "a104-s6-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_10_text
      },
      "a104-s6-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_04_beats_a104_s6_11_text
      }
    }
  },
  "act1-05": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_date,
    "scenes": {
      "a105-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s1_time
      },
      "a105-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s2_time
      },
      "a105-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s3_time
      },
      "a105-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s4_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s4_time
      },
      "a105-s5": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s5_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s5_time
      },
      "a105-s6": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s6_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s6_time
      },
      "a105-s7": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s7_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s7_time
      },
      "a105-s8": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s8_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s8_time
      },
      "a105-s9": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s9_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s9_time
      },
      "a105-s10": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s10_label,
        "time": ""
      },
      "a105-s11": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s11_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s11_time
      },
      "a105-s12": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_scenes_a105_s12_label,
        "time": ""
      }
    },
    "beats": {
      "a105-s12-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s12_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s12_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s12_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s12_c_optionLabels_o3
        }
      },
      "a105-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_01_text
      },
      "a105-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_02_text
      },
      "a105-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_03_text
      },
      "a105-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_04_text
      },
      "a105-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_05_text
      },
      "a105-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_06_text
      },
      "a105-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_07_text
      },
      "a105-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_08_text
      },
      "a105-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_09_text
      },
      "a105-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_10_text
      },
      "a105-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_11_text
      },
      "a105-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_12_text
      },
      "a105-s1-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_13_text
      },
      "a105-s1-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_14_text
      },
      "a105-s1-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_15_text
      },
      "a105-s1-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_16_text
      },
      "a105-s1-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_17_text
      },
      "a105-s1-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_18_text
      },
      "a105-s1-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_19_text
      },
      "a105-s1-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_20_text
      },
      "a105-s1-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_21_text
      },
      "a105-s1-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_22_text
      },
      "a105-s1-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_23_text
      },
      "a105-s1-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_24_text
      },
      "a105-s1-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s1_25_text
      },
      "a105-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_01_text
      },
      "a105-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_02_text
      },
      "a105-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_03_text
      },
      "a105-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_04_text
      },
      "a105-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_05_text
      },
      "a105-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_06_text
      },
      "a105-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_07_text
      },
      "a105-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_08_text
      },
      "a105-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_09_text
      },
      "a105-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s2_10_text
      },
      "a105-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_01_text
      },
      "a105-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_02_text
      },
      "a105-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_03_text
      },
      "a105-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_04_text
      },
      "a105-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_05_text
      },
      "a105-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_06_text
      },
      "a105-s3-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_07_text
      },
      "a105-s3-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_08_text
      },
      "a105-s3-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_09_text
      },
      "a105-s3-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_10_text
      },
      "a105-s3-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_11_text
      },
      "a105-s3-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_12_text
      },
      "a105-s3-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_13_text
      },
      "a105-s3-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_14_text
      },
      "a105-s3-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s3_15_text
      },
      "a105-s4-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_01_text
      },
      "a105-s4-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_02_text
      },
      "a105-s4-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_03_text
      },
      "a105-s4-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_04_text
      },
      "a105-s4-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_05_text
      },
      "a105-s4-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_06_text
      },
      "a105-s4-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_07_text
      },
      "a105-s4-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_08_text
      },
      "a105-s4-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_09_text
      },
      "a105-s4-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_10_text
      },
      "a105-s4-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_11_text
      },
      "a105-s4-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_12_text
      },
      "a105-s4-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_13_text
      },
      "a105-s4-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_14_text
      },
      "a105-s4-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_15_text
      },
      "a105-s4-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_16_text
      },
      "a105-s4-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_17_text
      },
      "a105-s4-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_18_text
      },
      "a105-s4-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_19_text
      },
      "a105-s4-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_20_text
      },
      "a105-s4-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_21_text
      },
      "a105-s4-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_22_text
      },
      "a105-s4-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_23_text
      },
      "a105-s4-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_24_text
      },
      "a105-s4-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_25_text
      },
      "a105-s4-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s4_26_text
      },
      "a105-s5-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_01_text
      },
      "a105-s5-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_02_text
      },
      "a105-s5-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_03_text
      },
      "a105-s5-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_04_text
      },
      "a105-s5-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_05_text
      },
      "a105-s5-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_06_text
      },
      "a105-s5-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_07_text
      },
      "a105-s5-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_08_text
      },
      "a105-s5-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_09_text
      },
      "a105-s5-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_10_text
      },
      "a105-s5-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_11_text
      },
      "a105-s5-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_12_text
      },
      "a105-s5-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_13_text
      },
      "a105-s5-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_14_text
      },
      "a105-s5-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_15_text
      },
      "a105-s5-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_16_text
      },
      "a105-s5-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_17_text
      },
      "a105-s5-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_18_text
      },
      "a105-s5-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s5_19_text
      },
      "a105-s6-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_01_text
      },
      "a105-s6-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_02_text
      },
      "a105-s6-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_03_text
      },
      "a105-s6-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_04_text
      },
      "a105-s6-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_05_text
      },
      "a105-s6-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_06_text
      },
      "a105-s6-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_07_text
      },
      "a105-s6-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_08_text
      },
      "a105-s6-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_09_text
      },
      "a105-s6-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_10_text
      },
      "a105-s6-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_11_text
      },
      "a105-s6-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s6_12_text
      },
      "a105-s7-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_01_text
      },
      "a105-s7-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_02_text
      },
      "a105-s7-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_03_text
      },
      "a105-s7-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_04_text
      },
      "a105-s7-04b": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_04b_text
      },
      "a105-s7-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_05_text
      },
      "a105-s7-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_06_text
      },
      "a105-s7-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_07_text
      },
      "a105-s7-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_08_text
      },
      "a105-s7-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_09_text
      },
      "a105-s7-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_10_text
      },
      "a105-s7-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_11_text
      },
      "a105-s7-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_12_text
      },
      "a105-s7-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_13_text
      },
      "a105-s7-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_14_text
      },
      "a105-s7-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_15_text
      },
      "a105-s7-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s7_16_text
      },
      "a105-s8-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s8_01_text
      },
      "a105-s8-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s8_02_text
      },
      "a105-s8-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s8_03_text
      },
      "a105-s8-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s8_04_text
      },
      "a105-s8-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s8_05_text
      },
      "a105-s8-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s8_06_text
      },
      "a105-s9-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_01_text
      },
      "a105-s9-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_02_text
      },
      "a105-s9-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_03_text
      },
      "a105-s9-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_04_text
      },
      "a105-s9-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_05_text
      },
      "a105-s9-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_06_text
      },
      "a105-s9-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_07_text
      },
      "a105-s9-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_08_text
      },
      "a105-s9-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_09_text
      },
      "a105-s9-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_10_text
      },
      "a105-s9-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s9_11_text
      },
      "a105-s10-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s10_01_text
      },
      "a105-s10-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s10_02_text
      },
      "a105-s11-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s11_01_text
      },
      "a105-s11-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s11_02_text
      },
      "a105-s11-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s11_03_text
      },
      "a105-s11-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s11_04_text
      },
      "a105-s11-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act1_05_beats_a105_s11_05_text
      }
    }
  },
  "act2-01": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_date,
    "scenes": {
      "a201-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s1_time
      },
      "a201-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s2_time
      },
      "a201-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s3_time
      },
      "a201-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s4_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s4_time
      },
      "a201-s5": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s5_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s5_time
      },
      "a201-s6": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s6_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s6_time
      },
      "a201-s7": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s7_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s7_time
      },
      "a201-s8": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s8_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s8_time
      },
      "a201-s9": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s9_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s9_time
      },
      "a201-s10": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s10_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s10_time
      },
      "a201-s11": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_scenes_a201_s11_label,
        "time": ""
      }
    },
    "beats": {
      "a201-s11-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s11_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s11_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s11_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s11_c_optionLabels_o3
        }
      },
      "a201-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_01_text
      },
      "a201-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_02_text
      },
      "a201-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_03_text
      },
      "a201-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_04_text
      },
      "a201-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_05_text
      },
      "a201-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_06_text
      },
      "a201-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_07_text
      },
      "a201-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_08_text
      },
      "a201-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_09_text
      },
      "a201-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_10_text
      },
      "a201-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_11_text
      },
      "a201-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s1_12_text
      },
      "a201-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_01_text
      },
      "a201-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_02_text
      },
      "a201-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_03_text
      },
      "a201-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_04_text
      },
      "a201-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_05_text
      },
      "a201-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_06_text
      },
      "a201-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_07_text
      },
      "a201-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_08_text
      },
      "a201-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_09_text
      },
      "a201-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_10_text
      },
      "a201-s2-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_11_text
      },
      "a201-s2-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_12_text
      },
      "a201-s2-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_13_text
      },
      "a201-s2-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_14_text
      },
      "a201-s2-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_15_text
      },
      "a201-s2-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_16_text
      },
      "a201-s2-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_17_text
      },
      "a201-s2-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_18_text
      },
      "a201-s2-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_19_text
      },
      "a201-s2-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_20_text
      },
      "a201-s2-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s2_21_text
      },
      "a201-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_01_text
      },
      "a201-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_02_text
      },
      "a201-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_03_text
      },
      "a201-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_04_text
      },
      "a201-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_05_text
      },
      "a201-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_06_text
      },
      "a201-s3-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_07_text
      },
      "a201-s3-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_08_text
      },
      "a201-s3-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_09_text
      },
      "a201-s3-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_10_text
      },
      "a201-s3-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_11_text
      },
      "a201-s3-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_12_text
      },
      "a201-s3-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_13_text
      },
      "a201-s3-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_14_text
      },
      "a201-s3-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_15_text
      },
      "a201-s3-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_16_text
      },
      "a201-s3-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_17_text
      },
      "a201-s3-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_18_text
      },
      "a201-s3-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s3_19_text
      },
      "a201-s4-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_01_text
      },
      "a201-s4-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_02_text
      },
      "a201-s4-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_03_text
      },
      "a201-s4-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_04_text
      },
      "a201-s4-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_05_text
      },
      "a201-s4-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_06_text
      },
      "a201-s4-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_07_text
      },
      "a201-s4-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_08_text
      },
      "a201-s4-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_09_text
      },
      "a201-s4-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_10_text
      },
      "a201-s4-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_11_text
      },
      "a201-s4-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_12_text
      },
      "a201-s4-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_13_text
      },
      "a201-s4-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_14_text
      },
      "a201-s4-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_15_text
      },
      "a201-s4-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_16_text
      },
      "a201-s4-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_17_text
      },
      "a201-s4-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_18_text
      },
      "a201-s4-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_19_text
      },
      "a201-s4-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_20_text
      },
      "a201-s4-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_21_text
      },
      "a201-s4-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_22_text
      },
      "a201-s4-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_23_text
      },
      "a201-s4-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_24_text
      },
      "a201-s4-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_25_text
      },
      "a201-s4-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_26_text
      },
      "a201-s4-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_27_text
      },
      "a201-s4-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_28_text
      },
      "a201-s4-29": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_29_text
      },
      "a201-s4-30": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_30_text
      },
      "a201-s4-31": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_31_text
      },
      "a201-s4-32": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_32_text
      },
      "a201-s4-33": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_33_text
      },
      "a201-s4-34": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_34_text
      },
      "a201-s4-35": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_35_text
      },
      "a201-s4-36": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_36_text
      },
      "a201-s4-37": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_37_text
      },
      "a201-s4-38": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_38_text
      },
      "a201-s4-39": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_39_text
      },
      "a201-s4-40": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_40_text
      },
      "a201-s4-41": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_41_text
      },
      "a201-s4-42": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_42_text
      },
      "a201-s4-43": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_43_text
      },
      "a201-s4-44": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_44_text
      },
      "a201-s4-45": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_45_text
      },
      "a201-s4-46": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_46_text
      },
      "a201-s4-47": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_47_text
      },
      "a201-s4-48": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_48_text
      },
      "a201-s4-49": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_49_text
      },
      "a201-s4-50": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_50_text
      },
      "a201-s4-51": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_51_text
      },
      "a201-s4-52": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_52_text
      },
      "a201-s4-53": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_53_text
      },
      "a201-s4-54": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s4_54_text
      },
      "a201-s5-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_01_text
      },
      "a201-s5-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_02_text
      },
      "a201-s5-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_03_text
      },
      "a201-s5-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_04_text
      },
      "a201-s5-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_05_text
      },
      "a201-s5-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_06_text
      },
      "a201-s5-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_07_text
      },
      "a201-s5-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_08_text
      },
      "a201-s5-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_09_text
      },
      "a201-s5-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_10_text
      },
      "a201-s5-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_11_text
      },
      "a201-s5-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_12_text
      },
      "a201-s5-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_13_text
      },
      "a201-s5-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_14_text
      },
      "a201-s5-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_15_text
      },
      "a201-s5-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_16_text
      },
      "a201-s5-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_17_text
      },
      "a201-s5-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_18_text
      },
      "a201-s5-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_19_text
      },
      "a201-s5-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s5_20_text
      },
      "a201-s6-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_01_text
      },
      "a201-s6-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_02_text
      },
      "a201-s6-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_03_text
      },
      "a201-s6-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_04_text
      },
      "a201-s6-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_05_text
      },
      "a201-s6-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_06_text
      },
      "a201-s6-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_07_text
      },
      "a201-s6-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_08_text
      },
      "a201-s6-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_09_text
      },
      "a201-s6-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_10_text
      },
      "a201-s6-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_11_text
      },
      "a201-s6-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s6_12_text
      },
      "a201-s7-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_01_text
      },
      "a201-s7-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_02_text
      },
      "a201-s7-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_03_text
      },
      "a201-s7-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_04_text
      },
      "a201-s7-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_05_text
      },
      "a201-s7-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_06_text
      },
      "a201-s7-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_07_text
      },
      "a201-s7-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_08_text
      },
      "a201-s7-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_09_text
      },
      "a201-s7-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_10_text
      },
      "a201-s7-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_11_text
      },
      "a201-s7-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s7_12_text
      },
      "a201-s8-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_01_text
      },
      "a201-s8-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_02_text
      },
      "a201-s8-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_03_text
      },
      "a201-s8-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_04_text
      },
      "a201-s8-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_05_text
      },
      "a201-s8-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_06_text
      },
      "a201-s8-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_07_text
      },
      "a201-s8-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_08_text
      },
      "a201-s8-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_09_text
      },
      "a201-s8-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_10_text
      },
      "a201-s8-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_11_text
      },
      "a201-s8-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_12_text
      },
      "a201-s8-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_13_text
      },
      "a201-s8-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_14_text
      },
      "a201-s8-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_15_text
      },
      "a201-s8-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s8_16_text
      },
      "a201-s9-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_01_text
      },
      "a201-s9-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_02_text
      },
      "a201-s9-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_03_text
      },
      "a201-s9-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_04_text
      },
      "a201-s9-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_05_text
      },
      "a201-s9-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_06_text
      },
      "a201-s9-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_07_text
      },
      "a201-s9-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_08_text
      },
      "a201-s9-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_09_text
      },
      "a201-s9-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_10_text
      },
      "a201-s9-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s9_11_text
      },
      "a201-s10-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s10_01_text
      },
      "a201-s10-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s10_02_text
      },
      "a201-s10-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s10_03_text
      },
      "a201-s10-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_01_beats_a201_s10_04_text
      }
    }
  },
  "act2-02": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_date,
    "scenes": {
      "a202-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s1_time
      },
      "a202-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s2_time
      },
      "a202-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s3_time
      },
      "a202-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s4_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s4_time
      },
      "a202-s5": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s5_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s5_time
      },
      "a202-s6": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s6_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s6_time
      },
      "a202-s7": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s7_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s7_time
      },
      "a202-s8": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_scenes_a202_s8_label,
        "time": ""
      }
    },
    "beats": {
      "a202-s8-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s8_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s8_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s8_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s8_c_optionLabels_o3
        }
      },
      "a202-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_01_text
      },
      "a202-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_02_text
      },
      "a202-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_03_text
      },
      "a202-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_04_text
      },
      "a202-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_05_text
      },
      "a202-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_06_text
      },
      "a202-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_07_text
      },
      "a202-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_08_text
      },
      "a202-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_09_text
      },
      "a202-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_10_text
      },
      "a202-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_11_text
      },
      "a202-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_12_text
      },
      "a202-s1-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_13_text
      },
      "a202-s1-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_14_text
      },
      "a202-s1-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_15_text
      },
      "a202-s1-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s1_16_text
      },
      "a202-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_01_text
      },
      "a202-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_02_text
      },
      "a202-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_03_text
      },
      "a202-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_04_text
      },
      "a202-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_05_text
      },
      "a202-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_06_text
      },
      "a202-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_07_text
      },
      "a202-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_08_text
      },
      "a202-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_09_text
      },
      "a202-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_10_text
      },
      "a202-s2-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_11_text
      },
      "a202-s2-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_12_text
      },
      "a202-s2-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_13_text
      },
      "a202-s2-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_14_text
      },
      "a202-s2-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_15_text
      },
      "a202-s2-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_16_text
      },
      "a202-s2-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_17_text
      },
      "a202-s2-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_18_text
      },
      "a202-s2-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_19_text
      },
      "a202-s2-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s2_20_text
      },
      "a202-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_01_text
      },
      "a202-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_02_text
      },
      "a202-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_03_text
      },
      "a202-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_04_text
      },
      "a202-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_05_text
      },
      "a202-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_06_text
      },
      "a202-s3-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_07_text
      },
      "a202-s3-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_08_text
      },
      "a202-s3-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_09_text
      },
      "a202-s3-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_10_text
      },
      "a202-s3-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_11_text
      },
      "a202-s3-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_12_text
      },
      "a202-s3-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_13_text
      },
      "a202-s3-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_14_text
      },
      "a202-s3-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_15_text
      },
      "a202-s3-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s3_16_text
      },
      "a202-s4-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s4_01_text
      },
      "a202-s4-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s4_02_text
      },
      "a202-s4-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s4_03_text
      },
      "a202-s4-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s4_04_text
      },
      "a202-s4-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s4_05_text
      },
      "a202-s4-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s4_06_text
      },
      "a202-s4-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s4_07_text
      },
      "a202-s5-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_01_text
      },
      "a202-s5-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_02_text
      },
      "a202-s5-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_03_text
      },
      "a202-s5-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_04_text
      },
      "a202-s5-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_05_text
      },
      "a202-s5-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_06_text
      },
      "a202-s5-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_07_text
      },
      "a202-s5-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_08_text
      },
      "a202-s5-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_09_text
      },
      "a202-s5-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_10_text
      },
      "a202-s5-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_11_text
      },
      "a202-s5-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_12_text
      },
      "a202-s5-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_13_text
      },
      "a202-s5-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_14_text
      },
      "a202-s5-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_15_text
      },
      "a202-s5-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_16_text
      },
      "a202-s5-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_17_text
      },
      "a202-s5-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_18_text
      },
      "a202-s5-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_19_text
      },
      "a202-s5-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_20_text
      },
      "a202-s5-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s5_21_text
      },
      "a202-s6-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_01_text
      },
      "a202-s6-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_02_text
      },
      "a202-s6-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_03_text
      },
      "a202-s6-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_04_text
      },
      "a202-s6-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_05_text
      },
      "a202-s6-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_06_text
      },
      "a202-s6-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_07_text
      },
      "a202-s6-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_08_text
      },
      "a202-s6-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_09_text
      },
      "a202-s6-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_10_text
      },
      "a202-s6-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_11_text
      },
      "a202-s6-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_12_text
      },
      "a202-s6-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_13_text
      },
      "a202-s6-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_14_text
      },
      "a202-s6-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_15_text
      },
      "a202-s6-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_16_text
      },
      "a202-s6-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_17_text
      },
      "a202-s6-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_18_text
      },
      "a202-s6-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_19_text
      },
      "a202-s6-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_20_text
      },
      "a202-s6-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_21_text
      },
      "a202-s6-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_22_text
      },
      "a202-s6-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_23_text
      },
      "a202-s6-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_24_text
      },
      "a202-s6-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_25_text
      },
      "a202-s6-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s6_26_text
      },
      "a202-s7-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_01_text
      },
      "a202-s7-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_02_text
      },
      "a202-s7-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_03_text
      },
      "a202-s7-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_04_text
      },
      "a202-s7-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_05_text
      },
      "a202-s7-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_06_text
      },
      "a202-s7-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_07_text
      },
      "a202-s7-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_08_text
      },
      "a202-s7-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_09_text
      },
      "a202-s7-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_10_text
      },
      "a202-s7-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_11_text
      },
      "a202-s7-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_12_text
      },
      "a202-s7-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_13_text
      },
      "a202-s7-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_14_text
      },
      "a202-s7-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_15_text
      },
      "a202-s7-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_16_text
      },
      "a202-s7-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_17_text
      },
      "a202-s7-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_18_text
      },
      "a202-s7-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_19_text
      },
      "a202-s7-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_20_text
      },
      "a202-s7-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_21_text
      },
      "a202-s7-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_22_text
      },
      "a202-s7-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_23_text
      },
      "a202-s7-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_24_text
      },
      "a202-s7-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_25_text
      },
      "a202-s7-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_26_text
      },
      "a202-s7-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_27_text
      },
      "a202-s7-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_28_text
      },
      "a202-s7-29": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_29_text
      },
      "a202-s7-30": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_30_text
      },
      "a202-s7-31": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_31_text
      },
      "a202-s7-32": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_32_text
      },
      "a202-s7-33": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_33_text
      },
      "a202-s7-34": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_34_text
      },
      "a202-s7-35": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_35_text
      },
      "a202-s7-36": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_36_text
      },
      "a202-s7-37": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_37_text
      },
      "a202-s7-38": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_38_text
      },
      "a202-s7-39": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_39_text
      },
      "a202-s7-40": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_40_text
      },
      "a202-s7-41": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_41_text
      },
      "a202-s7-42": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_42_text
      },
      "a202-s7-43": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_43_text
      },
      "a202-s7-44": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_44_text
      },
      "a202-s7-45": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_45_text
      },
      "a202-s7-46": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_46_text
      },
      "a202-s7-47": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_47_text
      },
      "a202-s7-48": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_48_text
      },
      "a202-s7-49": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_49_text
      },
      "a202-s7-50": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_50_text
      },
      "a202-s7-50b": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_50b_text
      },
      "a202-s7-50c": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_50c_text
      },
      "a202-s7-51": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_51_text
      },
      "a202-s7-52": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_52_text
      },
      "a202-s7-53": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_53_text
      },
      "a202-s7-54": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_54_text
      },
      "a202-s7-55": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_02_beats_a202_s7_55_text
      }
    }
  },
  "act2-03": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_date,
    "scenes": {
      "a203-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s1_time
      },
      "a203-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s2_time
      },
      "a203-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s3_time
      },
      "a203-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s4_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s4_time
      },
      "a203-s5": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s5_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s5_time
      },
      "a203-s6": {
        "label": TEXT.ui["06:49"].zh,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s6_time
      },
      "a203-s7": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s7_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s7_time
      },
      "a203-s8": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s8_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s8_time
      },
      "a203-s9": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s9_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s9_time
      },
      "a203-s10": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s10_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s10_time
      },
      "a203-s11": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s11_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s11_time
      },
      "a203-s12": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s12_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s12_time
      },
      "a203-s13": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_scenes_a203_s13_label,
        "time": ""
      }
    },
    "beats": {
      "a203-s13-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s13_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s13_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s13_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s13_c_optionLabels_o3
        }
      },
      "a203-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_01_text
      },
      "a203-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_02_text
      },
      "a203-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_03_text
      },
      "a203-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_04_text
      },
      "a203-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_05_text
      },
      "a203-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_06_text
      },
      "a203-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_07_text
      },
      "a203-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_08_text
      },
      "a203-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_09_text
      },
      "a203-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_10_text
      },
      "a203-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_11_text
      },
      "a203-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_12_text
      },
      "a203-s1-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_13_text
      },
      "a203-s1-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_14_text
      },
      "a203-s1-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_15_text
      },
      "a203-s1-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s1_16_text
      },
      "a203-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_01_text
      },
      "a203-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_02_text
      },
      "a203-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_03_text
      },
      "a203-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_04_text
      },
      "a203-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_05_text
      },
      "a203-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_06_text
      },
      "a203-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_07_text
      },
      "a203-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_08_text
      },
      "a203-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_09_text
      },
      "a203-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_10_text
      },
      "a203-s2-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_11_text
      },
      "a203-s2-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_12_text
      },
      "a203-s2-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_13_text
      },
      "a203-s2-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_14_text
      },
      "a203-s2-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_15_text
      },
      "a203-s2-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_16_text
      },
      "a203-s2-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_17_text
      },
      "a203-s2-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_18_text
      },
      "a203-s2-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_19_text
      },
      "a203-s2-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_20_text
      },
      "a203-s2-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_21_text
      },
      "a203-s2-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_22_text
      },
      "a203-s2-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s2_23_text
      },
      "a203-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s3_01_text
      },
      "a203-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s3_02_text
      },
      "a203-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s3_03_text
      },
      "a203-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s3_04_text
      },
      "a203-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s3_05_text
      },
      "a203-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s3_06_text
      },
      "a203-s4-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s4_01_text
      },
      "a203-s4-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s4_02_text
      },
      "a203-s4-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s4_03_text
      },
      "a203-s4-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s4_04_text
      },
      "a203-s4-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s4_05_text
      },
      "a203-s4-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s4_06_text
      },
      "a203-s4-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s4_07_text
      },
      "a203-s4-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s4_08_text
      },
      "a203-s4-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s4_09_text
      },
      "a203-s5-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_01_text
      },
      "a203-s5-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_02_text
      },
      "a203-s5-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_03_text
      },
      "a203-s5-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_04_text
      },
      "a203-s5-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_05_text
      },
      "a203-s5-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_06_text
      },
      "a203-s5-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_07_text
      },
      "a203-s5-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_08_text
      },
      "a203-s5-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_09_text
      },
      "a203-s5-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_10_text
      },
      "a203-s5-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_11_text
      },
      "a203-s5-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_12_text
      },
      "a203-s5-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_13_text
      },
      "a203-s5-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_14_text
      },
      "a203-s5-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_15_text
      },
      "a203-s5-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_16_text
      },
      "a203-s5-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_17_text
      },
      "a203-s5-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_18_text
      },
      "a203-s5-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_19_text
      },
      "a203-s5-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_20_text
      },
      "a203-s5-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s5_21_text
      },
      "a203-s6-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_01_text
      },
      "a203-s6-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_02_text
      },
      "a203-s6-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_03_text
      },
      "a203-s6-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_04_text
      },
      "a203-s6-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_05_text
      },
      "a203-s6-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_06_text
      },
      "a203-s6-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_07_text
      },
      "a203-s6-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_08_text
      },
      "a203-s6-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_09_text
      },
      "a203-s6-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_10_text
      },
      "a203-s6-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_11_text
      },
      "a203-s6-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_12_text
      },
      "a203-s6-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_13_text
      },
      "a203-s6-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s6_14_text
      },
      "a203-s7-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s7_01_text
      },
      "a203-s7-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s7_02_text
      },
      "a203-s7-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s7_03_text
      },
      "a203-s7-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s7_04_text
      },
      "a203-s8-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_01_text
      },
      "a203-s8-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_02_text
      },
      "a203-s8-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_03_text
      },
      "a203-s8-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_04_text
      },
      "a203-s8-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_05_text
      },
      "a203-s8-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_06_text
      },
      "a203-s8-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_07_text
      },
      "a203-s8-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_08_text
      },
      "a203-s8-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_09_text
      },
      "a203-s8-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_10_text
      },
      "a203-s8-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s8_11_text
      },
      "a203-s9-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s9_01_text
      },
      "a203-s9-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s9_02_text
      },
      "a203-s9-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s9_03_text
      },
      "a203-s9-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s9_04_text
      },
      "a203-s9-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s9_05_text
      },
      "a203-s9-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s9_06_text
      },
      "a203-s9-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s9_07_text
      },
      "a203-s9-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s9_08_text
      },
      "a203-s9-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s9_09_text
      },
      "a203-s10-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_01_text
      },
      "a203-s10-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_02_text
      },
      "a203-s10-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_03_text
      },
      "a203-s10-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_04_text
      },
      "a203-s10-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_05_text
      },
      "a203-s10-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_06_text
      },
      "a203-s10-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_07_text
      },
      "a203-s10-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_08_text
      },
      "a203-s10-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_09_text
      },
      "a203-s10-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_10_text
      },
      "a203-s10-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_11_text
      },
      "a203-s10-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_12_text
      },
      "a203-s10-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_13_text
      },
      "a203-s10-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_14_text
      },
      "a203-s10-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_15_text
      },
      "a203-s10-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_16_text
      },
      "a203-s10-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_17_text
      },
      "a203-s10-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s10_18_text
      },
      "a203-s11-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s11_01_text
      },
      "a203-s11-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s11_02_text
      },
      "a203-s11-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s11_03_text
      },
      "a203-s12-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s12_01_text
      },
      "a203-s12-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s12_02_text
      },
      "a203-s12-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s12_03_text
      },
      "a203-s12-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s12_04_text
      },
      "a203-s12-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s12_05_text
      },
      "a203-s12-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s12_06_text
      },
      "a203-s12-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s12_07_text
      },
      "a203-s12-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_act2_03_beats_a203_s12_08_text
      }
    }
  },
  "finale": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_date,
    "scenes": {
      "fin-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s1_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s1_time
      },
      "fin-s2": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s2_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s2_time
      },
      "fin-s3": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s3_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s3_time
      },
      "fin-s4": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s4_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s4_time
      },
      "fin-s5": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s5_label,
        "time": ""
      },
      "fin-s6": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s6_label,
        "time": ""
      },
      "fin-s7": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s7_label,
        "time": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s7_time
      },
      "fin-s7b": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s7b_label,
        "time": ""
      },
      "fin-s8": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_scenes_fin_s8_label,
        "time": ""
      }
    },
    "beats": {
      "fin-s8-c": {
        "prompt": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s8_c_prompt,
        "optionLabels": {
          "o1": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s8_c_optionLabels_o1,
          "o2": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s8_c_optionLabels_o2,
          "o3": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s8_c_optionLabels_o3
        }
      },
      "fin-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_01_text
      },
      "fin-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_02_text
      },
      "fin-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_03_text
      },
      "fin-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_04_text
      },
      "fin-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_05_text
      },
      "fin-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_06_text
      },
      "fin-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_07_text
      },
      "fin-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_08_text
      },
      "fin-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_09_text
      },
      "fin-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_10_text
      },
      "fin-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_11_text
      },
      "fin-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_12_text
      },
      "fin-s1-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_13_text
      },
      "fin-s1-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_14_text
      },
      "fin-s1-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_15_text
      },
      "fin-s1-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_16_text
      },
      "fin-s1-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_17_text
      },
      "fin-s1-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_18_text
      },
      "fin-s1-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_19_text
      },
      "fin-s1-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_20_text
      },
      "fin-s1-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_21_text
      },
      "fin-s1-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_22_text
      },
      "fin-s1-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_23_text
      },
      "fin-s1-23b": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_23b_text
      },
      "fin-s1-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_24_text
      },
      "fin-s1-24b": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_24b_text
      },
      "fin-s1-24c": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_24c_text
      },
      "fin-s1-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_25_text
      },
      "fin-s1-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_26_text
      },
      "fin-s1-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_27_text
      },
      "fin-s1-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_28_text
      },
      "fin-s1-29": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s1_29_text
      },
      "fin-s2-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_01_text
      },
      "fin-s2-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_02_text
      },
      "fin-s2-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_03_text
      },
      "fin-s2-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_04_text
      },
      "fin-s2-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_05_text
      },
      "fin-s2-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_06_text
      },
      "fin-s2-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_07_text
      },
      "fin-s2-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_08_text
      },
      "fin-s2-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_09_text
      },
      "fin-s2-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_10_text
      },
      "fin-s2-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_11_text
      },
      "fin-s2-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_12_text
      },
      "fin-s2-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s2_13_text
      },
      "fin-s3-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_01_text
      },
      "fin-s3-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_02_text
      },
      "fin-s3-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_03_text
      },
      "fin-s3-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_04_text
      },
      "fin-s3-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_05_text
      },
      "fin-s3-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_06_text
      },
      "fin-s3-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_07_text
      },
      "fin-s3-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_08_text
      },
      "fin-s3-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_09_text
      },
      "fin-s3-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_10_text
      },
      "fin-s3-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_11_text
      },
      "fin-s3-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_12_text
      },
      "fin-s3-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_13_text
      },
      "fin-s3-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_14_text
      },
      "fin-s3-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_15_text
      },
      "fin-s3-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_16_text
      },
      "fin-s3-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_17_text
      },
      "fin-s3-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_18_text
      },
      "fin-s3-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_19_text
      },
      "fin-s3-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_20_text
      },
      "fin-s3-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_21_text
      },
      "fin-s3-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_22_text
      },
      "fin-s3-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_23_text
      },
      "fin-s3-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_24_text
      },
      "fin-s3-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_25_text
      },
      "fin-s3-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_26_text
      },
      "fin-s3-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_27_text
      },
      "fin-s3-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s3_28_text
      },
      "fin-s4-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_01_text
      },
      "fin-s4-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_02_text
      },
      "fin-s4-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_03_text
      },
      "fin-s4-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_04_text
      },
      "fin-s4-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_05_text
      },
      "fin-s4-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_06_text
      },
      "fin-s4-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_07_text
      },
      "fin-s4-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_08_text
      },
      "fin-s4-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_09_text
      },
      "fin-s4-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_10_text
      },
      "fin-s4-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_11_text
      },
      "fin-s4-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_12_text
      },
      "fin-s4-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_13_text
      },
      "fin-s4-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_14_text
      },
      "fin-s4-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_15_text
      },
      "fin-s4-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_16_text
      },
      "fin-s4-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_17_text
      },
      "fin-s4-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_18_text
      },
      "fin-s4-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_19_text
      },
      "fin-s4-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_20_text
      },
      "fin-s4-21": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_21_text
      },
      "fin-s4-22": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_22_text
      },
      "fin-s4-23": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_23_text
      },
      "fin-s4-24": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_24_text
      },
      "fin-s4-25": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_25_text
      },
      "fin-s4-26": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_26_text
      },
      "fin-s4-27": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_27_text
      },
      "fin-s4-28": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s4_28_text
      },
      "fin-s5-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_01_text
      },
      "fin-s5-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_02_text
      },
      "fin-s5-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_03_text
      },
      "fin-s5-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_04_text
      },
      "fin-s5-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_05_text
      },
      "fin-s5-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_06_text
      },
      "fin-s5-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_07_text
      },
      "fin-s5-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_08_text
      },
      "fin-s5-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_09_text
      },
      "fin-s5-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_10_text
      },
      "fin-s5-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_11_text
      },
      "fin-s5-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_12_text
      },
      "fin-s5-13": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_13_text
      },
      "fin-s5-14": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_14_text
      },
      "fin-s5-15": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_15_text
      },
      "fin-s5-15b": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_15b_text
      },
      "fin-s5-15c": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_15c_text
      },
      "fin-s5-15d": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_15d_text
      },
      "fin-s5-16": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_16_text
      },
      "fin-s5-17": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_17_text
      },
      "fin-s5-18": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_18_text
      },
      "fin-s5-19": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_19_text
      },
      "fin-s5-20": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s5_20_text
      },
      "fin-s6-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s6_01_text
      },
      "fin-s6-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s6_02_text
      },
      "fin-s6-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s6_03_text
      },
      "fin-s7-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_01_text
      },
      "fin-s7-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_02_text
      },
      "fin-s7-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_03_text
      },
      "fin-s7-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_04_text
      },
      "fin-s7-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_05_text
      },
      "fin-s7-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_06_text
      },
      "fin-s7-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_07_text
      },
      "fin-s7-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_08_text
      },
      "fin-s7-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_09_text
      },
      "fin-s7-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_10_text
      },
      "fin-s7-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_11_text
      },
      "fin-s7-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7_12_text
      },
      "fin-s7b-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7b_01_text
      },
      "fin-s7b-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7b_02_text
      },
      "fin-s7b-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7b_03_text
      },
      "fin-s7b-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7b_04_text
      },
      "fin-s7b-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7b_05_text
      },
      "fin-s7b-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_finale_beats_fin_s7b_06_text
      }
    }
  },
  "epilogue": {
    "numberLabel": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_numberLabel,
    "title": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_title,
    "date": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_date,
    "scenes": {
      "epi-s1": {
        "label": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_scenes_epi_s1_label,
        "time": ""
      }
    },
    "beats": {
      "epi-s1-01": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_01_text
      },
      "epi-s1-02": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_02_text
      },
      "epi-s1-03": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_03_text
      },
      "epi-s1-04": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_04_text
      },
      "epi-s1-05": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_05_text
      },
      "epi-s1-06": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_06_text
      },
      "epi-s1-07": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_07_text
      },
      "epi-s1-08": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_08_text
      },
      "epi-s1-09": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_09_text
      },
      "epi-s1-10": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_10_text
      },
      "epi-s1-11": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_11_text
      },
      "epi-s1-12": {
        "text": TEXT.story_content_en.EN_STORY_CHAPTERS_epilogue_beats_epi_s1_12_text
      },
    }
  }
}


export const EN_STORY_INSERTS: Record<string, Record<string, StorySceneInsertEn>> = {
  "p-night": {
    "ins-p-window": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_p_night_ins_p_window_alt
    }
  },
  "a100-s3": {
    "ins-a100-task": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a100_s3_ins_a100_task_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a100_s3_ins_a100_task_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a100_s3_ins_a100_task_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_a100_s3_ins_a100_task_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_a100_s3_ins_a100_task_lines_l4
      }
    }
  },
  "a101-s1": {
    "ins-a101-task": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a101_s1_ins_a101_task_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a101_s1_ins_a101_task_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a101_s1_ins_a101_task_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_a101_s1_ins_a101_task_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_a101_s1_ins_a101_task_lines_l4,
        "l5": TEXT.story_content_en.EN_STORY_INSERTS_a101_s1_ins_a101_task_lines_l5,
        "l6": TEXT.story_content_en.EN_STORY_INSERTS_a101_s1_ins_a101_task_lines_l6
      }
    }
  },
  "a101-s4": {
    "ins-a101-add": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a101_s4_ins_a101_add_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a101_s4_ins_a101_add_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a101_s4_ins_a101_add_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_a101_s4_ins_a101_add_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_a101_s4_ins_a101_add_lines_l4,
        "l5": TEXT.story_content_en.EN_STORY_INSERTS_a101_s4_ins_a101_add_lines_l5
      }
    }
  },
  "a102-s3": {
    "ins-a102-report": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a102_s3_ins_a102_report_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a102_s3_ins_a102_report_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a102_s3_ins_a102_report_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_a102_s3_ins_a102_report_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_a102_s3_ins_a102_report_lines_l4,
        "l5": TEXT.story_content_en.EN_STORY_INSERTS_a102_s3_ins_a102_report_lines_l5
      }
    }
  },
  "a103-s5": {
    "ins-a103-longmsg": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a103_s5_ins_a103_longmsg_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a103_s5_ins_a103_longmsg_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a103_s5_ins_a103_longmsg_lines_l2
      }
    }
  },
  "a103-s6": {
    "ins-a103-lastmsgs": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a103_s6_ins_a103_lastmsgs_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a103_s6_ins_a103_lastmsgs_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a103_s6_ins_a103_lastmsgs_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_a103_s6_ins_a103_lastmsgs_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_a103_s6_ins_a103_lastmsgs_lines_l4,
        "l5": TEXT.story_content_en.EN_STORY_INSERTS_a103_s6_ins_a103_lastmsgs_lines_l5,
        "l6": TEXT.story_content_en.EN_STORY_INSERTS_a103_s6_ins_a103_lastmsgs_lines_l6
      }
    }
  },
  "a103-s8": {
    "ins-a103-draft": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a103_s8_ins_a103_draft_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a103_s8_ins_a103_draft_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a103_s8_ins_a103_draft_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_a103_s8_ins_a103_draft_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_a103_s8_ins_a103_draft_lines_l4
      }
    }
  },
  "a104-s2": {
    "ins-a104-paper": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a104_s2_ins_a104_paper_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a104_s2_ins_a104_paper_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a104_s2_ins_a104_paper_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_a104_s2_ins_a104_paper_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_a104_s2_ins_a104_paper_lines_l4
      }
    }
  },
  "a105-s1": {
    "ins-a105-wet": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a105_s1_ins_a105_wet_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a105_s1_ins_a105_wet_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a105_s1_ins_a105_wet_lines_l2
      }
    }
  },
  "a105-s7": {
    "ins-a105-back": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a105_s7_ins_a105_back_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a105_s7_ins_a105_back_lines_l1
      }
    }
  },
  "a105-s9": {
    "ins-a105-dead": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a105_s9_ins_a105_dead_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a105_s9_ins_a105_dead_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a105_s9_ins_a105_dead_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_a105_s9_ins_a105_dead_lines_l3
      }
    }
  },
  "a201-s1": {
    "ins-a201-request": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a201_s1_ins_a201_request_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a201_s1_ins_a201_request_lines_l1
      }
    }
  },
  "a201-s2": {
    "ins-a201-cat": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_a201_s2_ins_a201_cat_alt
    },
    "ins-a201-ultramarine": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_a201_s2_ins_a201_ultramarine_alt
    }
  },
  "a201-s3": {
    "ins-a201-kitchen": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_a201_s3_ins_a201_kitchen_alt
    },
    "ins-a201-sketches": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_a201_s3_ins_a201_sketches_alt
    }
  },
  "a202-s7": {
    "ins-a202-meds": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_a202_s7_ins_a202_meds_alt,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a202_s7_ins_a202_meds_lines_l1
      }
    }
  },
  "a203-s3": {
    "ins-a203-post": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a203_s3_ins_a203_post_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a203_s3_ins_a203_post_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a203_s3_ins_a203_post_lines_l2
      }
    }
  },
  "a203-s7": {
    "ins-a203-draft": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a203_s7_ins_a203_draft_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a203_s7_ins_a203_draft_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a203_s7_ins_a203_draft_lines_l2
      }
    }
  },
  "a203-s8": {
    "ins-a203-window": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_a203_s8_ins_a203_window_alt
    }
  },
  "a203-s9": {
    "ins-a203-hanging": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_a203_s9_ins_a203_hanging_alt,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a203_s9_ins_a203_hanging_lines_l1
      }
    }
  },
  "a203-s10": {
    "ins-a203-meds2": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_a203_s10_ins_a203_meds2_alt,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a203_s10_ins_a203_meds2_lines_l1
      }
    },
    "ins-a203-deathreport": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a203_s10_ins_a203_deathreport_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a203_s10_ins_a203_deathreport_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_a203_s10_ins_a203_deathreport_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_a203_s10_ins_a203_deathreport_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_a203_s10_ins_a203_deathreport_lines_l4
      }
    }
  },
  "a203-s11": {
    "ins-a203-dm": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a203_s11_ins_a203_dm_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a203_s11_ins_a203_dm_lines_l1
      }
    }
  },
  "a203-s12": {
    "ins-a203-doc": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_a203_s12_ins_a203_doc_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_a203_s12_ins_a203_doc_lines_l1
      }
    },
    "ins-a203-memory": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_a203_s12_ins_a203_memory_alt
    }
  },
  "fin-s1": {
    "ins-fin-book": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_fin_s1_ins_fin_book_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_fin_s1_ins_fin_book_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_fin_s1_ins_fin_book_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_fin_s1_ins_fin_book_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_fin_s1_ins_fin_book_lines_l4,
        "l5": TEXT.story_content_en.EN_STORY_INSERTS_fin_s1_ins_fin_book_lines_l5
      }
    },
    "ins-fin-window": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_fin_s1_ins_fin_window_alt
    }
  },
  "fin-s5": {
    "ins-fin-falling": {
      "alt": TEXT.story_content_en.EN_STORY_INSERTS_fin_s5_ins_fin_falling_alt
    }
  },
  "fin-s7": {
    "ins-fin-book-final": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_fin_s7_ins_fin_book_final_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_fin_s7_ins_fin_book_final_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_fin_s7_ins_fin_book_final_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_fin_s7_ins_fin_book_final_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_fin_s7_ins_fin_book_final_lines_l4,
        "l5": TEXT.story_content_en.EN_STORY_INSERTS_fin_s7_ins_fin_book_final_lines_l5
      }
    }
  },
  "epi-s1": {
    "ins-epi-post": {
      "kicker": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_kicker,
      "lines": {
        "l1": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_lines_l1,
        "l2": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_lines_l2,
        "l3": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_lines_l3,
        "l4": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_lines_l4,
        "l5": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_lines_l5,
        "l6": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_lines_l6,
        "l7": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_lines_l7,
        "l8": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_lines_l8,
        "l9": TEXT.story_content_en.EN_STORY_INSERTS_epi_s1_ins_epi_post_lines_l9
      }
    }
  }
}
