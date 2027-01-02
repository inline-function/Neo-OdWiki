import { TEXT } from '../texts/text'
import type { AccessLevel } from './access'
import { EN_ENTRIES } from './content.en'
import type { Locale } from './i18n'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'chat'; speaker: string; text: string }
  | { type: 'choice'; options: string[] }
  | { type: 'field'; label: string; text: string }

export interface DrugTags {
  subjective: string[]
  effect: string[]
  structure: string[]
}

export interface DrugForm {
  name: string
  image: string
}

export interface DrugMeta {
  code: string
  schedule: string
  forms: DrugForm[]
}

export interface Entry {
  id: string
  code: string
  category: '药品' | '主观效应' | '文章' | '报告' | '学科引论'
  access?: AccessLevel
  title: string
  summary: string
  body: Block[]
  drugTags?: DrugTags
  drugMeta?: DrugMeta
}

// 文本遵守语料护栏：无剂量/配方/渠道，真实地名与账号泛化，双读不裁判，[虚构] 标注。
const ENTRIES_SOURCE: Entry[] = [
  {
    id: "e-yuhui",
    code: "E-02",
    category: "主观效应",
    title: TEXT.content.e_yuhui_title,
    summary: TEXT.content.e_yuhui_summary,
    body: [
      { type: 'p', text: TEXT.content.e_yuhui_body_text },
      { type: 'p', text: TEXT.content.e_yuhui_body_text_2 },
      { type: 'p', text: TEXT.content.e_yuhui_body_text_3 },
      { type: 'p', text: TEXT.content.e_yuhui_body_text_4 },
      { type: 'p', text: TEXT.content.e_yuhui_body_text_5 },
    ],
  },
  {
    id: 'e-jieli',
    code: 'E-03',
    category: '主观效应',
    title: TEXT.content.e_jieli_title,
    summary: TEXT.content.e_jieli_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_jieli_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_jieli_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_jieli_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_jieli_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_jieli_body_text_5,
      },
    ],
  },
  {
    id: 'e-fanjieli',
    code: 'E-04',
    category: '主观效应',
    title: TEXT.content.e_fanjieli_title,
    summary: TEXT.content.e_fanjieli_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_fanjieli_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_fanjieli_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_fanjieli_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_fanjieli_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_fanjieli_body_text_5,
      },
    ],
  },
  {
    id: 'e-delirium',
    code: 'E-26',
    category: '主观效应',
    title: TEXT.content.e_delirium_title,
    summary: TEXT.content.e_delirium_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_delirium_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_delirium_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_delirium_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_delirium_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_delirium_body_text_5,
      },
    ],
  },
  {
    id: 'e-hallucination',
    code: 'E-27',
    category: '主观效应',
    title: TEXT.content.e_hallucination_title,
    summary: TEXT.content.e_hallucination_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_hallucination_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_hallucination_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_hallucination_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_hallucination_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_hallucination_body_text_5,
      },
    ],
  },
  {
    id: 'e-sedation',
    code: 'E-28',
    category: '主观效应',
    title: TEXT.content.e_sedation_title,
    summary: TEXT.content.e_sedation_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_sedation_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_sedation_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_sedation_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_sedation_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_sedation_body_text_5,
      },
    ],
  },
  {
    id: 'e-anesthesia',
    code: 'E-29',
    category: '主观效应',
    title: TEXT.content.e_anesthesia_title,
    summary: TEXT.content.e_anesthesia_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_anesthesia_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_anesthesia_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_anesthesia_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_anesthesia_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_anesthesia_body_text_5,
      },
    ],
  },
  {
    id: 'e-mania',
    code: 'E-30',
    category: '主观效应',
    title: TEXT.content.e_mania_title,
    summary: TEXT.content.e_mania_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_mania_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_mania_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_mania_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_mania_body_text_4,
      },
    ],
  },
  {
    id: 'e-depression',
    code: 'E-31',
    category: '主观效应',
    title: TEXT.content.e_depression_title,
    summary: TEXT.content.e_depression_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_depression_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_depression_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_depression_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_depression_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_depression_body_text_5,
      },
    ],
  },
  {
    id: 'e-anxiety',
    code: 'E-32',
    category: '主观效应',
    title: TEXT.content.e_anxiety_title,
    summary: TEXT.content.e_anxiety_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_anxiety_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_anxiety_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_anxiety_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_anxiety_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_anxiety_body_text_5,
      },
    ],
  },
  {
    id: 'e-obsession',
    code: 'E-33',
    category: '主观效应',
    title: TEXT.content.e_obsession_title,
    summary: TEXT.content.e_obsession_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_obsession_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_obsession_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_obsession_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_obsession_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_obsession_body_text_5,
      },
    ],
  },
  {
    id: "e-huifushu",
    code: "E-05",
    category: "文章",
    title: TEXT.content.e_huifushu_title,
    summary: TEXT.content.e_huifushu_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_6,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_7,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_8,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_9,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_10,
      },
      {
        type: 'quote',
        text: TEXT.content.e_huifushu_body_text_11,
        cite: TEXT.content.e_huifushu_body_cite,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_12,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_13,
      },
      {
        type: 'p',
        text: TEXT.content.e_huifushu_body_text_14,
      },
    ],
  },
  {
    id: 'e-dissociatives',
    code: 'E-34',
    category: '药品',
    title: TEXT.ui["解离剂"].zh,
    summary: TEXT.content.e_dissociatives_summary,
    body: [
      { type: 'p', text: TEXT.content.e_dissociatives_body_text },
      { type: 'p', text: TEXT.content.e_dissociatives_body_text_2 },
      { type: 'p', text: TEXT.content.e_dissociatives_body_text_3 },
    ],
  },
  {
    id: 'e-psychedelics',
    code: 'E-35',
    category: '药品',
    title: TEXT.content.e_psychedelics_title,
    summary: TEXT.content.e_psychedelics_summary,
    body: [
      { type: 'p', text: TEXT.content.e_psychedelics_body_text },
      { type: 'p', text: TEXT.content.e_psychedelics_body_text_2 },
      { type: 'p', text: TEXT.content.e_psychedelics_body_text_3 },
    ],
  },
  {
    id: 'e-deliriants',
    code: 'E-36',
    category: '药品',
    title: TEXT.ui["谵妄剂"].zh,
    summary: TEXT.content.e_deliriants_summary,
    body: [
      { type: 'p', text: TEXT.content.e_deliriants_body_text },
      { type: 'p', text: TEXT.content.e_deliriants_body_text_2 },
      { type: 'p', text: TEXT.content.e_deliriants_body_text_3 },
    ],
  },
  {
    id: 'e-stimulants',
    code: 'E-37',
    category: '药品',
    title: TEXT.content.e_stimulants_title,
    summary: TEXT.content.e_stimulants_summary,
    body: [
      { type: 'p', text: TEXT.content.e_stimulants_body_text },
      { type: 'p', text: TEXT.content.e_stimulants_body_text_2 },
      { type: 'p', text: TEXT.content.e_stimulants_body_text_3 },
    ],
  },
  {
    id: 'e-sedatives',
    code: 'E-38',
    category: '药品',
    title: TEXT.ui["镇静剂"].zh,
    summary: TEXT.content.e_sedatives_summary,
    body: [
      { type: 'p', text: TEXT.content.e_sedatives_body_text },
      { type: 'p', text: TEXT.content.e_sedatives_body_text_2 },
      { type: 'p', text: TEXT.content.e_sedatives_body_text_3 },
    ],
  },
  {
    id: 'e-hypnotics',
    code: 'E-39',
    category: '药品',
    title: TEXT.ui["催眠剂"].zh,
    summary: TEXT.content.e_hypnotics_summary,
    body: [
      { type: 'p', text: TEXT.content.e_hypnotics_body_text },
      { type: 'p', text: TEXT.content.e_hypnotics_body_text_2 },
      { type: 'p', text: TEXT.content.e_hypnotics_body_text_3 },
    ],
  },
  {
    id: 'e-cognitive-enhancers',
    code: 'E-40',
    category: '药品',
    title: TEXT.content.e_cognitive_enhancers_title,
    summary: TEXT.content.e_cognitive_enhancers_summary,
    body: [
      { type: 'p', text: TEXT.content.e_cognitive_enhancers_body_text },
      { type: 'p', text: TEXT.content.e_cognitive_enhancers_body_text_2 },
      { type: 'p', text: TEXT.content.e_cognitive_enhancers_body_text_3 },
    ],
  },
  {
    id: 'e-motivation-enhancers',
    code: 'E-41',
    category: '药品',
    title: TEXT.content.e_motivation_enhancers_title,
    summary: TEXT.content.e_motivation_enhancers_summary,
    body: [
      { type: 'p', text: TEXT.content.e_motivation_enhancers_body_text },
      { type: 'p', text: TEXT.content.e_motivation_enhancers_body_text_2 },
      { type: 'p', text: TEXT.content.e_motivation_enhancers_body_text_3 },
    ],
  },
  {
    id: 'e-memory-enhancers',
    code: 'E-42',
    category: '药品',
    title: TEXT.content.e_memory_enhancers_title,
    summary: TEXT.content.e_memory_enhancers_summary,
    body: [
      { type: 'p', text: TEXT.content.e_memory_enhancers_body_text },
      { type: 'p', text: TEXT.content.e_memory_enhancers_body_text_2 },
      { type: 'p', text: TEXT.content.e_memory_enhancers_body_text_3 },
    ],
  },
  {
    id: 'e-dream-enhancers',
    code: 'E-43',
    category: '药品',
    title: TEXT.content.e_dream_enhancers_title,
    summary: TEXT.content.e_dream_enhancers_summary,
    body: [
      { type: 'p', text: TEXT.content.e_dream_enhancers_body_text },
      { type: 'p', text: TEXT.content.e_dream_enhancers_body_text_2 },
      { type: 'p', text: TEXT.content.e_dream_enhancers_body_text_3 },
    ],
  },
  {
    id: 'e-antidissociatives',
    code: 'E-44',
    category: '药品',
    title: TEXT.content.e_antidissociatives_title,
    summary: TEXT.content.e_antidissociatives_summary,
    body: [
      { type: 'p', text: TEXT.content.e_antidissociatives_body_text },
      { type: 'p', text: TEXT.content.e_antidissociatives_body_text_2 },
      { type: 'p', text: TEXT.content.e_antidissociatives_body_text_3 },
    ],
  },
  {
    id: 'e-mood-stabilizers',
    code: 'E-45',
    category: '药品',
    title: TEXT.content.e_mood_stabilizers_title,
    summary: TEXT.content.e_mood_stabilizers_summary,
    body: [
      { type: 'p', text: TEXT.content.e_mood_stabilizers_body_text },
      { type: 'p', text: TEXT.content.e_mood_stabilizers_body_text_2 },
      { type: 'p', text: TEXT.content.e_mood_stabilizers_body_text_3 },
    ],
  },
  {
    id: 'e-antidepressants',
    code: 'E-46',
    category: '药品',
    title: TEXT.content.e_antidepressants_title,
    summary: TEXT.content.e_antidepressants_summary,
    body: [
      { type: 'p', text: TEXT.content.e_antidepressants_body_text },
      { type: 'p', text: TEXT.content.e_antidepressants_body_text_2 },
      { type: 'p', text: TEXT.content.e_antidepressants_body_text_3 },
    ],
  },
  {
    id: 'e-anxiolytics',
    code: 'E-47',
    category: '药品',
    title: TEXT.content.e_anxiolytics_title,
    summary: TEXT.content.e_anxiolytics_summary,
    body: [
      { type: 'p', text: TEXT.content.e_anxiolytics_body_text },
      { type: 'p', text: TEXT.content.e_anxiolytics_body_text_2 },
      { type: 'p', text: TEXT.content.e_anxiolytics_body_text_3 },
    ],
  },
  {
    id: 'e-anti-obsessives',
    code: 'E-48',
    category: '药品',
    title: TEXT.content.e_anti_obsessives_title,
    summary: TEXT.content.e_anti_obsessives_summary,
    body: [
      { type: 'p', text: TEXT.content.e_anti_obsessives_body_text },
      { type: 'p', text: TEXT.content.e_anti_obsessives_body_text_2 },
      { type: 'p', text: TEXT.content.e_anti_obsessives_body_text_3 },
    ],
  },
  {
    id: 'e-adhd',
    code: 'E-49',
    category: '药品',
    title: TEXT.content.e_adhd_title,
    summary: TEXT.content.e_adhd_summary,
    body: [
      { type: 'p', text: TEXT.content.e_adhd_body_text },
      { type: 'p', text: TEXT.content.e_adhd_body_text_2 },
      { type: 'p', text: TEXT.content.e_adhd_body_text_3 },
    ],
  },
  {
    id: 'e-antipsychotics',
    code: 'E-50',
    category: '药品',
    title: TEXT.content.e_antipsychotics_title,
    summary: TEXT.content.e_antipsychotics_summary,
    body: [
      { type: 'p', text: TEXT.content.e_antipsychotics_body_text },
      { type: 'p', text: TEXT.content.e_antipsychotics_body_text_2 },
      { type: 'p', text: TEXT.content.e_antipsychotics_body_text_3 },
    ],
  },
  {
    id: 'e-reversal-agents',
    code: 'E-51',
    category: '药品',
    title: TEXT.content.e_reversal_agents_title,
    summary: TEXT.content.e_reversal_agents_summary,
    body: [
      { type: 'p', text: TEXT.content.e_reversal_agents_body_text },
      { type: 'p', text: TEXT.content.e_reversal_agents_body_text_2 },
      { type: 'p', text: TEXT.content.e_reversal_agents_body_text_3 },
    ],
  },
  {
    id: 'e-empathogens',
    code: 'E-52',
    category: '药品',
    title: TEXT.content.e_empathogens_title,
    summary: TEXT.content.e_empathogens_summary,
    body: [
      { type: 'p', text: TEXT.content.e_empathogens_body_text },
      { type: 'p', text: TEXT.content.e_empathogens_body_text_2 },
      { type: 'p', text: TEXT.content.e_empathogens_body_text_3 },
    ],
  },
  {
    id: 'e-memory-inhibitors',
    code: 'E-53',
    category: '药品',
    title: TEXT.content.e_memory_inhibitors_title,
    summary: TEXT.content.e_memory_inhibitors_summary,
    body: [
      { type: 'p', text: TEXT.content.e_memory_inhibitors_body_text },
      { type: 'p', text: TEXT.content.e_memory_inhibitors_body_text_2 },
      { type: 'p', text: TEXT.content.e_memory_inhibitors_body_text_3 },
    ],
  },
  {
    id: 'e-psychopathology',
    code: 'E-17',
    category: '学科引论',
    title: TEXT.ui["精神病理学"].zh,
    summary: TEXT.content.e_psychopathology_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_6,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_7,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_8,
      },
      {
        type: 'quote',
        text: TEXT.content.e_psychopathology_body_text_9,
        cite: TEXT.content.e_psychopathology_body_cite,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_10,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_11,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychopathology_body_text_12,
      },
    ],
  },
  {
    id: 'e-pharmacokinetics',
    code: 'E-18',
    category: '学科引论',
    title: TEXT.ui["药代动力学"].zh,
    summary: TEXT.content.e_pharmacokinetics_summary,
    body: [
      {
        type: 'quote',
        text: TEXT.content.e_pharmacokinetics_body_text,
        cite: TEXT.content.e_pharmacokinetics_body_cite,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_6,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_7,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_8,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_9,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_10,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_11,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_12,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacokinetics_body_text_13,
      },
    ],
  },
  {
    id: 'e-pharmacodynamics',
    code: 'E-19',
    category: '学科引论',
    title: TEXT.ui["药效动力学"].zh,
    summary: TEXT.content.e_pharmacodynamics_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_pharmacodynamics_body_text,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label,
        text: TEXT.content.e_pharmacodynamics_body_text_2,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_2,
        text: TEXT.content.e_pharmacodynamics_body_text_3,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_3,
        text: TEXT.content.e_pharmacodynamics_body_text_4,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_4,
        text: TEXT.content.e_pharmacodynamics_body_text_5,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_5,
        text: TEXT.content.e_pharmacodynamics_body_text_6,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacodynamics_body_text_7,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacodynamics_body_text_8,
      },
      {
        type: 'quote',
        text: TEXT.content.e_pharmacodynamics_body_text_9,
        cite: TEXT.content.e_pharmacodynamics_body_cite,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacodynamics_body_text_10,
      },
      {
        type: 'quote',
        text: TEXT.content.e_pharmacodynamics_body_text_11,
        cite: TEXT.content.e_pharmacodynamics_body_cite_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacodynamics_body_text_12,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacodynamics_body_text_13,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacodynamics_body_text_14,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_6,
        text: TEXT.content.e_pharmacodynamics_body_text_15,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_7,
        text: TEXT.content.e_pharmacodynamics_body_text_16,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_8,
        text: TEXT.content.e_pharmacodynamics_body_text_17,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_9,
        text: TEXT.content.e_pharmacodynamics_body_text_18,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacodynamics_body_text_19,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_10,
        text: TEXT.content.e_pharmacodynamics_body_text_20,
      },
      {
        type: 'field',
        label: TEXT.ui["解离剂"].zh,
        text: TEXT.content.e_pharmacodynamics_body_text_21,
      },
      {
        type: 'field',
        label: TEXT.ui["谵妄剂"].zh,
        text: TEXT.content.e_pharmacodynamics_body_text_22,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_11,
        text: TEXT.content.e_pharmacodynamics_body_text_23,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_12,
        text: TEXT.content.e_pharmacodynamics_body_text_24,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_13,
        text: TEXT.content.e_pharmacodynamics_body_text_25,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_14,
        text: TEXT.content.e_pharmacodynamics_body_text_26,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_15,
        text: TEXT.content.e_pharmacodynamics_body_text_27,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_16,
        text: TEXT.content.e_pharmacodynamics_body_text_28,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_17,
        text: TEXT.content.e_pharmacodynamics_body_text_29,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_18,
        text: TEXT.content.e_pharmacodynamics_body_text_30,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_19,
        text: TEXT.content.e_pharmacodynamics_body_text_31,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_20,
        text: TEXT.content.e_pharmacodynamics_body_text_32,
      },
      {
        type: 'field',
        label: TEXT.content.e_pharmacodynamics_body_label_21,
        text: TEXT.content.e_pharmacodynamics_body_text_33,
      },
      {
        type: 'p',
        text: TEXT.content.e_pharmacodynamics_body_text_34,
      },
    ],
  },
  {
    id: 'e-medicinal-chem',
    code: 'E-20',
    category: '学科引论',
    title: TEXT.ui["药物化学"].zh,
    summary: TEXT.content.e_medicinal_chem_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text_6,
      },
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text_7,
      },
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text_8,
      },
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text_9,
      },
      {
        type: 'field',
        label: TEXT.content.e_medicinal_chem_body_label,
        text: TEXT.content.e_medicinal_chem_body_text_10,
      },
      {
        type: 'field',
        label: TEXT.content.e_medicinal_chem_body_label_2,
        text: TEXT.content.e_medicinal_chem_body_text_11,
      },
      {
        type: 'field',
        label: TEXT.content.e_medicinal_chem_body_label_3,
        text: TEXT.content.e_medicinal_chem_body_text_12,
      },
      {
        type: 'field',
        label: TEXT.content.e_medicinal_chem_body_label_4,
        text: TEXT.content.e_medicinal_chem_body_text_13,
      },
      {
        type: 'field',
        label: TEXT.content.e_medicinal_chem_body_label_5,
        text: TEXT.content.e_medicinal_chem_body_text_14,
      },
      {
        type: 'field',
        label: TEXT.content.e_medicinal_chem_body_label_6,
        text: TEXT.content.e_medicinal_chem_body_text_15,
      },
      {
        type: 'field',
        label: TEXT.content.e_medicinal_chem_body_label_7,
        text: TEXT.content.e_medicinal_chem_body_text_16,
      },
      {
        type: 'p',
        text: TEXT.content.e_medicinal_chem_body_text_17,
      },
    ],
  },
  {
    id: 'e-cbt',
    code: 'E-21',
    category: '学科引论',
    title: TEXT.ui["认知行为疗法"].zh,
    summary: TEXT.content.e_cbt_summary,
    body: [
      {
        type: 'quote',
        text: TEXT.content.e_cbt_body_text,
        cite: TEXT.content.e_cbt_body_cite,
      },
      {
        type: 'p',
        text: TEXT.content.e_cbt_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_cbt_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_cbt_body_text_4,
      },
      {
        type: 'field',
        label: TEXT.content.e_cbt_body_label,
        text: TEXT.content.e_cbt_body_text_5,
      },
      {
        type: 'field',
        label: TEXT.content.e_cbt_body_label_2,
        text: TEXT.content.e_cbt_body_text_6,
      },
      {
        type: 'field',
        label: TEXT.content.e_cbt_body_label_3,
        text: TEXT.content.e_cbt_body_text_7,
      },
      {
        type: 'field',
        label: TEXT.content.e_cbt_body_label_4,
        text: TEXT.content.e_cbt_body_text_8,
      },
      {
        type: 'field',
        label: TEXT.content.e_cbt_body_label_5,
        text: TEXT.content.e_cbt_body_text_9,
      },
      {
        type: 'p',
        text: TEXT.content.e_cbt_body_text_10,
      },
      {
        type: 'p',
        text: TEXT.content.e_cbt_body_text_11,
      },
      {
        type: 'p',
        text: TEXT.content.e_cbt_body_text_12,
      },
      {
        type: 'p',
        text: TEXT.content.e_cbt_body_text_13,
      },
      {
        type: 'p',
        text: TEXT.content.e_cbt_body_text_14,
      },
    ],
  },
  {
    id: 'e-psychodynamics',
    code: 'E-22',
    category: '学科引论',
    title: TEXT.ui["精神动力学"].zh,
    summary: TEXT.content.e_psychodynamics_summary,
    body: [
      {
        type: 'quote',
        text: TEXT.content.e_psychodynamics_body_text,
        cite: TEXT.content.e_psychodynamics_body_cite,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychodynamics_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychodynamics_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychodynamics_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychodynamics_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychodynamics_body_text_6,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychodynamics_body_text_7,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychodynamics_body_text_8,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychodynamics_body_text_9,
      },
      {
        type: 'p',
        text: TEXT.content.e_psychodynamics_body_text_10,
      },
    ],
  },
  {
    id: "e-yinlun",
    code: "E-23",
    category: '文章',
    title: TEXT.content.e_yinlun_title,
    summary: TEXT.content.e_yinlun_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_6,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_7,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_8,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_9,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_10,
      },
      {
        type: 'quote',
        text: TEXT.content.e_yinlun_body_text_11,
        cite: TEXT.content.e_yinlun_body_cite,
      },
      {
        type: 'p',
        text: TEXT.content.e_yinlun_body_text_12,
      },
    ],
  },
  {
    id: "e-fenlun",
    code: "E-24",
    category: '文章',
    title: TEXT.content.e_fenlun_title,
    summary: TEXT.content.e_fenlun_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_6,
      },
      {
        type: 'quote',
        text: TEXT.content.e_fenlun_body_text_7,
        cite: TEXT.content.e_fenlun_body_cite,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_8,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_9,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_10,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_11,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_12,
      },
      {
        type: 'p',
        text: TEXT.content.e_fenlun_body_text_13,
      },
    ],
  },
  {
    id: 'e-pujin-coma',
    code: 'E-54',
    category: '文章',
    access: 'Gamma',
    title: TEXT.content.e_pujin_coma_title,
    summary: TEXT.content.e_pujin_coma_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_pujin_coma_body_text,
      },
      {
        type: 'field',
        label: TEXT.content.e_pujin_coma_body_label,
        text: TEXT.content.e_pujin_coma_body_text_2,
      },
      {
        type: 'field',
        label: TEXT.content.e_pujin_coma_body_label_2,
        text: TEXT.content.e_pujin_coma_body_text_3,
      },
      {
        type: 'field',
        label: TEXT.content.e_pujin_coma_body_label_3,
        text: TEXT.content.e_pujin_coma_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_pujin_coma_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_pujin_coma_body_text_6,
      },
      {
        type: 'quote',
        text: TEXT.content.e_pujin_coma_body_text_7,
        cite: TEXT.content.e_pujin_coma_body_cite,
      },
    ],
  },
  {
    id: 'e-valproate-detox',
    code: 'E-55',
    category: '文章',
    access: 'Gamma',
    title: TEXT.content.e_valproate_detox_title,
    summary: TEXT.content.e_valproate_detox_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_valproate_detox_body_text,
      },
      {
        type: 'p',
        text: TEXT.content.e_valproate_detox_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_valproate_detox_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_valproate_detox_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_valproate_detox_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_valproate_detox_body_text_6,
      },
      {
        type: 'quote',
        text: TEXT.content.e_valproate_detox_body_text_7,
        cite: TEXT.content.e_valproate_detox_body_cite,
      },
      {
        type: 'quote',
        text: TEXT.content.e_valproate_detox_body_text_8,
        cite: TEXT.content.e_valproate_detox_body_cite_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_valproate_detox_body_text_9,
      },
      {
        type: 'quote',
        text: TEXT.content.e_valproate_detox_body_text_10,
        cite: TEXT.content.e_valproate_detox_body_cite_3,
      },
    ],
  },
  {
    id: 'e-pregabalin-gabapentin',
    code: 'E-56',
    category: '文章',
    access: 'Gamma',
    title: TEXT.content.e_pregabalin_gabapentin_title,
    summary: TEXT.content.e_pregabalin_gabapentin_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_pregabalin_gabapentin_body_text,
      },
      {
        type: 'field',
        label: TEXT.content.e_pregabalin_gabapentin_body_label,
        text: TEXT.content.e_pregabalin_gabapentin_body_text_2,
      },
      {
        type: 'field',
        label: TEXT.content.e_pregabalin_gabapentin_body_label_2,
        text: TEXT.content.e_pregabalin_gabapentin_body_text_3,
      },
      {
        type: 'p',
        text: TEXT.content.e_pregabalin_gabapentin_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_pregabalin_gabapentin_body_text_5,
      },
      {
        type: 'quote',
        text: TEXT.content.e_pregabalin_gabapentin_body_text_6,
        cite: TEXT.content.e_pregabalin_gabapentin_body_cite,
      },
    ],
  },
  {
    id: 'e-pregnenolone-antidissociation',
    code: 'E-57',
    category: '文章',
    access: 'Gamma',
    title: TEXT.content.e_pregnenolone_antidissociation_title,
    summary: TEXT.content.e_pregnenolone_antidissociation_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_pregnenolone_antidissociation_body_text,
      },
      {
        type: 'field',
        label: TEXT.content.e_pregnenolone_antidissociation_body_label,
        text: TEXT.content.e_pregnenolone_antidissociation_body_text_2,
      },
      {
        type: 'field',
        label: TEXT.content.e_pregnenolone_antidissociation_body_label_2,
        text: TEXT.content.e_pregnenolone_antidissociation_body_text_3,
      },
      {
        type: 'field',
        label: TEXT.content.e_pregnenolone_antidissociation_body_label_3,
        text: TEXT.content.e_pregnenolone_antidissociation_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_pregnenolone_antidissociation_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_pregnenolone_antidissociation_body_text_6,
      },
      {
        type: 'p',
        text: TEXT.content.e_pregnenolone_antidissociation_body_text_7,
      },
      {
        type: 'p',
        text: TEXT.content.e_pregnenolone_antidissociation_body_text_8,
      },
      {
        type: 'quote',
        text: TEXT.content.e_pregnenolone_antidissociation_body_text_9,
        cite: TEXT.content.e_pregnenolone_antidissociation_body_cite,
      },
    ],
  },
  {
    id: 'e-afterglow-project',
    code: 'E-58',
    category: '文章',
    access: 'Delta',
    title: TEXT.content.e_afterglow_project_title,
    summary: TEXT.content.e_afterglow_project_summary,
    body: [
      {
        type: 'field',
        label: TEXT.content.e_afterglow_project_body_label,
        text: TEXT.content.e_afterglow_project_body_text,
      },
      {
        type: 'field',
        label: TEXT.content.e_afterglow_project_body_label_2,
        text: TEXT.content.e_afterglow_project_body_text_2,
      },
      {
        type: 'field',
        label: TEXT.content.e_afterglow_project_body_label_3,
        text: TEXT.content.e_afterglow_project_body_text_2,
      },
      {
        type: 'field',
        label: TEXT.content.e_afterglow_project_body_label_4,
        text: TEXT.content.e_afterglow_project_body_text_3,
      },
      {
        type: 'field',
        label: TEXT.content.e_afterglow_project_body_label_5,
        text: TEXT.content.e_afterglow_project_body_text_2,
      },
      {
        type: 'field',
        label: TEXT.content.e_afterglow_project_body_label_6,
        text: TEXT.content.e_afterglow_project_body_text_4,
      },
      {
        type: 'field',
        label: TEXT.content.e_afterglow_project_body_label_7,
        text: TEXT.content.e_afterglow_project_body_text_2,
      },
      {
        type: 'p',
        text: TEXT.content.e_afterglow_project_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_afterglow_project_body_text_6,
      },
      {
        type: 'quote',
        text: TEXT.content.e_afterglow_project_body_text_7,
      },
      {
        type: 'p',
        text: TEXT.content.e_afterglow_project_body_text_8,
      },
      {
        type: 'p',
        text: TEXT.content.e_afterglow_project_body_text_9,
      },
      {
        type: 'quote',
        text: TEXT.content.e_afterglow_project_body_text_10,
        cite: TEXT.content.e_afterglow_project_body_cite,
      },
    ],
  },
  {
    id: 'e-methadone-operation',
    code: 'E-59',
    category: '文章',
    access: 'Delta',
    title: TEXT.content.e_methadone_operation_title,
    summary: TEXT.content.e_methadone_operation_summary,
    body: [
      {
        type: 'p',
        text: TEXT.content.e_methadone_operation_body_text,
      },
      {
        type: 'field',
        label: TEXT.content.e_methadone_operation_body_label,
        text: TEXT.content.e_methadone_operation_body_text_2,
      },
      {
        type: 'field',
        label: TEXT.content.e_methadone_operation_body_label_2,
        text: TEXT.content.e_methadone_operation_body_text_3,
      },
      {
        type: 'field',
        label: TEXT.content.e_methadone_operation_body_label_3,
        text: TEXT.content.e_methadone_operation_body_text_3,
      },
      {
        type: 'field',
        label: TEXT.content.e_methadone_operation_body_label_4,
        text: TEXT.content.e_methadone_operation_body_text_3,
      },
      {
        type: 'field',
        label: TEXT.content.e_methadone_operation_body_label_5,
        text: TEXT.content.e_methadone_operation_body_text_4,
      },
      {
        type: 'p',
        text: TEXT.content.e_methadone_operation_body_text_5,
      },
      {
        type: 'p',
        text: TEXT.content.e_methadone_operation_body_text_6,
      },
    ],
  },
]

// 本地化集合：中文为源，英文由 content.en.ts 按 id 局部覆盖，缺译回退中文。
// 用 export let 以便 setContentLocale 切换后所有 import 处拿到最新值（ESM live binding）。
export let ENTRIES: Entry[] = ENTRIES_SOURCE

let entryMap = new Map(ENTRIES.map((e) => [e.id, e]))

export function setContentLocale(locale: Locale) {
  if (locale === 'en') {
    ENTRIES = ENTRIES_SOURCE.map((e) => {
      const tr = EN_ENTRIES[e.id]
      return tr ? { ...e, ...tr } : e
    })
  } else {
    ENTRIES = ENTRIES_SOURCE
  }
  entryMap = new Map(ENTRIES.map((e) => [e.id, e]))
}

export function getEntry(id: string | undefined): Entry | undefined {
  return id ? entryMap.get(id) : undefined
}
