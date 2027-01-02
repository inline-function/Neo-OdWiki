import { TEXT } from '../texts/text'
// 英文覆盖层：按 id 局部覆盖中文源（src/site/content.ts）。
// 只填已经翻译并审校过的字段，缺省字段自动回退中文原文。
// 术语请对照 项目资料/术语英译对照表.md；未拍板的译法先不要进正文。

import type { Entry } from './content'

export type EntryText = Partial<Pick<Entry, 'title' | 'summary' | 'body'>>

export const EN_ENTRIES: Record<string, EntryText> = {
  "e-yuhui": {
    "title": TEXT.content_en.EN_ENTRIES_e_yuhui_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_yuhui_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yuhui_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yuhui_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yuhui_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yuhui_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yuhui_body_text_5
      }
    ]
  },
  "e-jieli": {
    "title": TEXT.content_en.EN_ENTRIES_e_jieli_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_jieli_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_jieli_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_jieli_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_jieli_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_jieli_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_jieli_body_text_5
      }
    ]
  },
  "e-fanjieli": {
    "title": TEXT.content_en.EN_ENTRIES_e_fanjieli_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_fanjieli_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fanjieli_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fanjieli_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fanjieli_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fanjieli_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fanjieli_body_text_5
      }
    ]
  },
  "e-delirium": {
    "title": TEXT.content_en.EN_ENTRIES_e_delirium_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_delirium_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_delirium_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_delirium_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_delirium_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_delirium_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_delirium_body_text_5
      }
    ]
  },
  "e-hallucination": {
    "title": TEXT.content_en.EN_ENTRIES_e_hallucination_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_hallucination_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_hallucination_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_hallucination_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_hallucination_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_hallucination_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_hallucination_body_text_5
      }
    ]
  },
  "e-sedation": {
    "title": TEXT.content_en.EN_ENTRIES_e_sedation_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_sedation_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_sedation_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_sedation_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_sedation_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_sedation_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_sedation_body_text_5
      }
    ]
  },
  "e-anesthesia": {
    "title": TEXT.content_en.EN_ENTRIES_e_anesthesia_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_anesthesia_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anesthesia_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anesthesia_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anesthesia_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anesthesia_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anesthesia_body_text_5
      }
    ]
  },
  "e-mania": {
    "title": TEXT.content_en.EN_ENTRIES_e_mania_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_mania_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_mania_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_mania_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_mania_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_mania_body_text_4
      }
    ]
  },
  "e-depression": {
    "title": TEXT.content_en.EN_ENTRIES_e_depression_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_depression_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_depression_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_depression_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_depression_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_depression_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_depression_body_text_5
      }
    ]
  },
  "e-anxiety": {
    "title": TEXT.content_en.EN_ENTRIES_e_anxiety_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_anxiety_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anxiety_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anxiety_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anxiety_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anxiety_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anxiety_body_text_5
      }
    ]
  },
  "e-obsession": {
    "title": TEXT.content_en.EN_ENTRIES_e_obsession_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_obsession_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_obsession_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_obsession_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_obsession_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_obsession_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_obsession_body_text_5
      }
    ]
  },
  "e-huifushu": {
    "title": TEXT.content_en.EN_ENTRIES_e_huifushu_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_huifushu_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_6
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_7
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_8
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_9
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_10
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_11,
        "cite": TEXT.content_en.EN_ENTRIES_e_huifushu_body_cite
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_12
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_13
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_huifushu_body_text_14
      }
    ]
  },
  "e-dissociatives": {
    "title": TEXT.content_en.EN_ENTRIES_e_dissociatives_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_dissociatives_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_dissociatives_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_dissociatives_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_dissociatives_body_text_3
      }
    ]
  },
  "e-psychedelics": {
    "title": TEXT.content_en.EN_ENTRIES_e_psychedelics_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_psychedelics_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychedelics_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychedelics_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychedelics_body_text_3
      }
    ]
  },
  "e-deliriants": {
    "title": TEXT.content_en.EN_ENTRIES_e_deliriants_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_deliriants_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_deliriants_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_deliriants_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_deliriants_body_text_3
      }
    ]
  },
  "e-stimulants": {
    "title": TEXT.content_en.EN_ENTRIES_e_stimulants_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_stimulants_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_stimulants_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_stimulants_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_stimulants_body_text_3
      }
    ]
  },
  "e-sedatives": {
    "title": TEXT.content_en.EN_ENTRIES_e_sedatives_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_sedatives_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_sedatives_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_sedatives_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_sedatives_body_text_3
      }
    ]
  },
  "e-hypnotics": {
    "title": TEXT.content_en.EN_ENTRIES_e_hypnotics_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_hypnotics_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_hypnotics_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_hypnotics_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_hypnotics_body_text_3
      }
    ]
  },
  "e-cognitive-enhancers": {
    "title": TEXT.content_en.EN_ENTRIES_e_cognitive_enhancers_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_cognitive_enhancers_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cognitive_enhancers_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cognitive_enhancers_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cognitive_enhancers_body_text_3
      }
    ]
  },
  "e-motivation-enhancers": {
    "title": TEXT.content_en.EN_ENTRIES_e_motivation_enhancers_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_motivation_enhancers_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_motivation_enhancers_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_motivation_enhancers_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_motivation_enhancers_body_text_3
      }
    ]
  },
  "e-memory-enhancers": {
    "title": TEXT.content_en.EN_ENTRIES_e_memory_enhancers_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_memory_enhancers_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_memory_enhancers_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_memory_enhancers_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_memory_enhancers_body_text_3
      }
    ]
  },
  "e-dream-enhancers": {
    "title": TEXT.content_en.EN_ENTRIES_e_dream_enhancers_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_dream_enhancers_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_dream_enhancers_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_dream_enhancers_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_dream_enhancers_body_text_3
      }
    ]
  },
  "e-antidissociatives": {
    "title": TEXT.content_en.EN_ENTRIES_e_antidissociatives_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_antidissociatives_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_antidissociatives_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_antidissociatives_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_antidissociatives_body_text_3
      }
    ]
  },
  "e-mood-stabilizers": {
    "title": TEXT.content_en.EN_ENTRIES_e_mood_stabilizers_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_mood_stabilizers_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_mood_stabilizers_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_mood_stabilizers_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_mood_stabilizers_body_text_3
      }
    ]
  },
  "e-antidepressants": {
    "title": TEXT.content_en.EN_ENTRIES_e_antidepressants_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_antidepressants_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_antidepressants_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_antidepressants_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_antidepressants_body_text_3
      }
    ]
  },
  "e-anxiolytics": {
    "title": TEXT.content_en.EN_ENTRIES_e_anxiolytics_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_anxiolytics_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anxiolytics_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anxiolytics_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anxiolytics_body_text_3
      }
    ]
  },
  "e-anti-obsessives": {
    "title": TEXT.content_en.EN_ENTRIES_e_anti_obsessives_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_anti_obsessives_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anti_obsessives_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anti_obsessives_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_anti_obsessives_body_text_3
      }
    ]
  },
  "e-adhd": {
    "title": TEXT.content_en.EN_ENTRIES_e_adhd_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_adhd_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_adhd_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_adhd_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_adhd_body_text_3
      }
    ]
  },
  "e-antipsychotics": {
    "title": TEXT.content_en.EN_ENTRIES_e_antipsychotics_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_antipsychotics_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_antipsychotics_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_antipsychotics_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_antipsychotics_body_text_3
      }
    ]
  },
  "e-reversal-agents": {
    "title": TEXT.content_en.EN_ENTRIES_e_reversal_agents_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_reversal_agents_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_reversal_agents_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_reversal_agents_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_reversal_agents_body_text_3
      }
    ]
  },
  "e-empathogens": {
    "title": TEXT.content_en.EN_ENTRIES_e_empathogens_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_empathogens_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_empathogens_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_empathogens_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_empathogens_body_text_3
      }
    ]
  },
  "e-memory-inhibitors": {
    "title": TEXT.content_en.EN_ENTRIES_e_memory_inhibitors_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_memory_inhibitors_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_memory_inhibitors_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_memory_inhibitors_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_memory_inhibitors_body_text_3
      }
    ]
  },
  "e-psychopathology": {
    "title": TEXT.content_en.EN_ENTRIES_e_psychopathology_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_psychopathology_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_6
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_7
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_8
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_9,
        "cite": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_cite
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_10
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_11
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychopathology_body_text_12
      }
    ]
  },
  "e-pharmacokinetics": {
    "title": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_summary,
    "body": [
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text,
        "cite": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_cite
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_6
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_7
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_8
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_9
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_10
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_11
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_12
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacokinetics_body_text_13
      }
    ]
  },
  "e-pharmacodynamics": {
    "title": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_2
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_2,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_3
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_3,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_4
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_4,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_5
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_5,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_6
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_7
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_8
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_9,
        "cite": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_cite
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_10
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_11,
        "cite": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_cite_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_12
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_13
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_14
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_6,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_15
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_7,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_16
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_8,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_17
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_9,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_18
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_19
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_10,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_20
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_11,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_21
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_12,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_22
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_13,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_23
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_14,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_24
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_15,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_25
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_16,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_26
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_17,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_27
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_18,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_28
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_19,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_29
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_20,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_30
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_21,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_31
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_22,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_32
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_label_23,
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_33
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pharmacodynamics_body_text_34
      }
    ]
  },
  "e-medicinal-chem": {
    "title": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_6
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_7
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_8
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_9
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_label,
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_10
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_label_2,
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_11
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_label_3,
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_12
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_label_4,
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_13
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_label_5,
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_14
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_label_6,
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_15
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_label_7,
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_16
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_medicinal_chem_body_text_17
      }
    ]
  },
  "e-cbt": {
    "title": TEXT.content_en.EN_ENTRIES_e_cbt_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_cbt_summary,
    "body": [
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text,
        "cite": TEXT.content_en.EN_ENTRIES_e_cbt_body_cite
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_4
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_cbt_body_label,
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_5
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_cbt_body_label_2,
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_6
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_cbt_body_label_3,
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_7
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_cbt_body_label_4,
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_8
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_cbt_body_label_5,
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_9
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_10
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_11
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_12
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_13
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_cbt_body_text_14
      }
    ]
  },
  "e-psychodynamics": {
    "title": TEXT.content_en.EN_ENTRIES_e_psychodynamics_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_psychodynamics_summary,
    "body": [
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text,
        "cite": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_cite
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text_6
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text_7
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text_8
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text_9
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_psychodynamics_body_text_10
      }
    ]
  },
  "e-yinlun": {
    "title": TEXT.content_en.EN_ENTRIES_e_yinlun_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_yinlun_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_6
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_7
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_8
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_9
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_10
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_11,
        "cite": TEXT.content_en.EN_ENTRIES_e_yinlun_body_cite
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_yinlun_body_text_12
      }
    ]
  },
  "e-fenlun": {
    "title": TEXT.content_en.EN_ENTRIES_e_fenlun_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_fenlun_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_6
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_7,
        "cite": TEXT.content_en.EN_ENTRIES_e_fenlun_body_cite
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_8
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_9
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_10
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_11
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_12
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_fenlun_body_text_13
      }
    ]
  },
  "e-pujin-coma": {
    "title": TEXT.content_en.EN_ENTRIES_e_pujin_coma_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_pujin_coma_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_text
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_label,
        "text": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_text_2
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_label_2,
        "text": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_text_3
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_label_3,
        "text": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_text_6
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_text_7,
        "cite": TEXT.content_en.EN_ENTRIES_e_pujin_coma_body_cite
      }
    ]
  },
  "e-valproate-detox": {
    "title": TEXT.content_en.EN_ENTRIES_e_valproate_detox_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_valproate_detox_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text_6
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text_7,
        "cite": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_cite
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text_8,
        "cite": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_cite_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text_9
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_text_10,
        "cite": TEXT.content_en.EN_ENTRIES_e_valproate_detox_body_cite_3
      }
    ]
  },
  "e-pregabalin-gabapentin": {
    "title": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_body_text
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_body_label,
        "text": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_body_text_2
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_body_label_2,
        "text": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_body_text_3
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_body_text_5
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_body_text_6,
        "cite": TEXT.content_en.EN_ENTRIES_e_pregabalin_gabapentin_body_cite
      }
    ]
  },
  "e-pregnenolone-antidissociation": {
    "title": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_text
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_label,
        "text": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_text_2
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_label_2,
        "text": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_text_3
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_label_3,
        "text": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_text_6
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_text_7
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_text_8
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_text_9,
        "cite": TEXT.content_en.EN_ENTRIES_e_pregnenolone_antidissociation_body_cite
      }
    ]
  },
  "e-afterglow-project": {
    "title": TEXT.content_en.EN_ENTRIES_e_afterglow_project_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_afterglow_project_summary,
    "body": [
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_label,
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_label_2,
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_2
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_label_3,
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_2
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_label_4,
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_3
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_label_5,
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_2
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_label_6,
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_4
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_label_7,
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_2
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_6
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_7
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_8
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_9
      },
      {
        "type": "quote",
        "text": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_text_10,
        "cite": TEXT.content_en.EN_ENTRIES_e_afterglow_project_body_cite
      }
    ]
  },
  "e-methadone-operation": {
    "title": TEXT.content_en.EN_ENTRIES_e_methadone_operation_title,
    "summary": TEXT.content_en.EN_ENTRIES_e_methadone_operation_summary,
    "body": [
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_text
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_label,
        "text": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_text_2
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_label_2,
        "text": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_text_3
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_label_3,
        "text": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_text_3
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_label_4,
        "text": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_text_3
      },
      {
        "type": "field",
        "label": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_label_5,
        "text": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_text_4
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_text_5
      },
      {
        "type": "p",
        "text": TEXT.content_en.EN_ENTRIES_e_methadone_operation_body_text_6
      }
    ]
  }
}
