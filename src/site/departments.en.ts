import { TEXT } from '../texts/text'
import type { Locale } from './i18n'
import type { Department } from './departments'

export interface DepartmentEn {
  name: string
  tagline: string
  summary: string
  clearance: string
  status: string
  office: string
  overview: string[]
  duties: string[]
  notices: { code: string; text: string }[]
  related?: Record<string, string>
  aiStatements?: string[]
  aiStatementCite?: string
}

export const EN_DEPARTMENTS: Record<string, DepartmentEn> = {
  editorial: {
    name: TEXT.departments_en.EN_DEPARTMENTS_editorial_name,
    tagline: TEXT.departments_en.EN_DEPARTMENTS_editorial_tagline,
    summary: TEXT.departments_en.EN_DEPARTMENTS_editorial_summary,
    clearance: TEXT.departments_en.EN_DEPARTMENTS_editorial_clearance,
    status: TEXT.departments_en.EN_DEPARTMENTS_editorial_status,
    office: TEXT.departments_en.EN_DEPARTMENTS_editorial_office,
    overview: [
      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview,
      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_2,

      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_3,

      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_4,

      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_5,

      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_6,

      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_7,

      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_8,

      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_9,

      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_10,

      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_11,
      TEXT.departments_en.EN_DEPARTMENTS_editorial_overview_12,
    ],
    duties: [],
    notices: [
      { code: 'E-01', text: TEXT.departments_en.EN_DEPARTMENTS_editorial_notices_text },
      { code: 'E-02', text: TEXT.departments_en.EN_DEPARTMENTS_editorial_notices_text_2 },
      { code: 'E-03', text: TEXT.departments_en.EN_DEPARTMENTS_editorial_notices_text_3 },
      { code: 'E-04', text: TEXT.departments_en.EN_DEPARTMENTS_editorial_notices_text_4 },
      { code: 'E-05', text: TEXT.departments_en.EN_DEPARTMENTS_editorial_notices_text_5 },
      { code: 'E-06', text: TEXT.departments_en.EN_DEPARTMENTS_editorial_notices_text_6 },
      { code: 'E-07', text: TEXT.departments_en.EN_DEPARTMENTS_editorial_notices_text_7 },
    ],
    related: {
      'e-yinlun': TEXT.departments_en.EN_DEPARTMENTS_editorial_related_e_yinlun,
    },
  },
  ethics: {
    name: TEXT.departments_en.EN_DEPARTMENTS_ethics_name,
    tagline: TEXT.departments_en.EN_DEPARTMENTS_ethics_tagline,
    summary: TEXT.departments_en.EN_DEPARTMENTS_ethics_summary,
    clearance: TEXT.departments_en.EN_DEPARTMENTS_ethics_clearance,
    status: TEXT.departments_en.EN_DEPARTMENTS_ethics_status,
    office: TEXT.departments_en.EN_DEPARTMENTS_ethics_office,
    overview: [
      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview,
      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_2,

      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_3,

      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_4,

      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_5,

      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_6,

      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_7,

      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_8,

      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_9,

      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_10,
      TEXT.departments_en.EN_DEPARTMENTS_ethics_overview_11,
    ],
    duties: [],
    notices: [
      { code: 'Q-01', text: TEXT.departments_en.EN_DEPARTMENTS_ethics_notices_text },
      { code: 'Q-02', text: TEXT.departments_en.EN_DEPARTMENTS_ethics_notices_text_2 },
      { code: 'Q-03', text: TEXT.departments_en.EN_DEPARTMENTS_ethics_notices_text_3 },
      { code: 'Q-04', text: TEXT.departments_en.EN_DEPARTMENTS_ethics_notices_text_4 },
      { code: 'Q-05', text: TEXT.departments_en.EN_DEPARTMENTS_ethics_notices_text_5 },
      { code: 'Q-06', text: TEXT.departments_en.EN_DEPARTMENTS_ethics_notices_text_6 },
      { code: 'Q-07', text: TEXT.departments_en.EN_DEPARTMENTS_ethics_notices_text_7 },
    ],
    related: {
      'e-fanjieli': TEXT.departments_en.EN_DEPARTMENTS_ethics_related_e_fanjieli,
    },
  },
  memetics: {
    name: TEXT.departments_en.EN_DEPARTMENTS_memetics_name,
    tagline: TEXT.departments_en.EN_DEPARTMENTS_memetics_tagline,
    summary: TEXT.departments_en.EN_DEPARTMENTS_memetics_summary,
    clearance: TEXT.departments_en.EN_DEPARTMENTS_memetics_clearance,
    status: TEXT.departments_en.EN_DEPARTMENTS_memetics_status,
    office: TEXT.departments_en.EN_DEPARTMENTS_memetics_office,
    overview: [
      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview,
      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_2,

      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_3,

      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_4,

      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_5,

      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_6,

      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_7,

      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_8,

      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_9,

      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_10,
      TEXT.departments_en.EN_DEPARTMENTS_memetics_overview_11,
    ],
    duties: [],
    notices: [
      { code: 'M-01', text: TEXT.departments_en.EN_DEPARTMENTS_memetics_notices_text },
      { code: 'M-02', text: TEXT.departments_en.EN_DEPARTMENTS_memetics_notices_text_2 },
      { code: 'M-03', text: TEXT.departments_en.EN_DEPARTMENTS_memetics_notices_text_3 },
      { code: 'M-04', text: TEXT.departments_en.EN_DEPARTMENTS_memetics_notices_text_4 },
      { code: 'M-05', text: TEXT.departments_en.EN_DEPARTMENTS_memetics_notices_text_5 },
    ],
    related: {},
  },
  review: {
    name: TEXT.departments_en.EN_DEPARTMENTS_review_name,
    tagline: TEXT.departments_en.EN_DEPARTMENTS_review_tagline,
    summary: TEXT.departments_en.EN_DEPARTMENTS_review_summary,
    clearance: TEXT.departments_en.EN_DEPARTMENTS_review_clearance,
    status: TEXT.departments_en.EN_DEPARTMENTS_review_status,
    office: TEXT.departments_en.EN_DEPARTMENTS_review_office,
    overview: [
      TEXT.departments_en.EN_DEPARTMENTS_review_overview,
      TEXT.departments_en.EN_DEPARTMENTS_review_overview_2,

      TEXT.departments_en.EN_DEPARTMENTS_review_overview_3,

      TEXT.departments_en.EN_DEPARTMENTS_review_overview_4,

      TEXT.departments_en.EN_DEPARTMENTS_review_overview_5,

      TEXT.departments_en.EN_DEPARTMENTS_review_overview_6,

      TEXT.departments_en.EN_DEPARTMENTS_review_overview_7,

      TEXT.departments_en.EN_DEPARTMENTS_review_overview_8,

      TEXT.departments_en.EN_DEPARTMENTS_review_overview_9,

      TEXT.departments_en.EN_DEPARTMENTS_review_overview_10,
      TEXT.departments_en.EN_DEPARTMENTS_review_overview_11,
    ],
    duties: [],
    notices: [
      { code: 'A-01', text: TEXT.departments_en.EN_DEPARTMENTS_review_notices_text },
      { code: 'A-02', text: TEXT.departments_en.EN_DEPARTMENTS_review_notices_text_2 },
      { code: 'A-03', text: TEXT.departments_en.EN_DEPARTMENTS_review_notices_text_3 },
      { code: 'A-04', text: TEXT.departments_en.EN_DEPARTMENTS_review_notices_text_4 },
      { code: 'A-05', text: TEXT.departments_en.EN_DEPARTMENTS_review_notices_text_5 },
    ],
    related: {},
  },
  tech: {
    name: TEXT.departments_en.EN_DEPARTMENTS_tech_name,
    tagline: TEXT.departments_en.EN_DEPARTMENTS_tech_tagline,
    summary: TEXT.departments_en.EN_DEPARTMENTS_tech_summary,
    clearance: TEXT.departments_en.EN_DEPARTMENTS_tech_clearance,
    status: TEXT.departments_en.EN_DEPARTMENTS_tech_status,
    office: TEXT.departments_en.EN_DEPARTMENTS_tech_office,
    overview: [
      TEXT.departments_en.EN_DEPARTMENTS_tech_overview,
      TEXT.departments_en.EN_DEPARTMENTS_tech_overview_2,

      TEXT.departments_en.EN_DEPARTMENTS_tech_overview_3,

      TEXT.departments_en.EN_DEPARTMENTS_tech_overview_4,

      TEXT.departments_en.EN_DEPARTMENTS_tech_overview_5,

      TEXT.departments_en.EN_DEPARTMENTS_tech_overview_6,

      TEXT.departments_en.EN_DEPARTMENTS_tech_overview_7,

      TEXT.departments_en.EN_DEPARTMENTS_tech_overview_8,

      TEXT.departments_en.EN_DEPARTMENTS_tech_overview_9,
      TEXT.departments_en.EN_DEPARTMENTS_tech_overview_10,
    ],
    duties: [],
    notices: [
      { code: 'T-01', text: TEXT.departments_en.EN_DEPARTMENTS_tech_notices_text },
      { code: 'T-02', text: TEXT.departments_en.EN_DEPARTMENTS_tech_notices_text_2 },
      { code: 'T-03', text: TEXT.departments_en.EN_DEPARTMENTS_tech_notices_text_3 },
      { code: 'T-04', text: TEXT.departments_en.EN_DEPARTMENTS_tech_notices_text_4 },
      { code: 'T-05', text: TEXT.departments_en.EN_DEPARTMENTS_tech_notices_text_5 },
      { code: 'T-06', text: TEXT.departments_en.EN_DEPARTMENTS_tech_notices_text_6 },
    ],
    related: {},
  },
  translation: {
    name: TEXT.departments_en.EN_DEPARTMENTS_translation_name,
    tagline: TEXT.departments_en.EN_DEPARTMENTS_translation_tagline,
    summary: TEXT.departments_en.EN_DEPARTMENTS_translation_summary,
    clearance: TEXT.departments_en.EN_DEPARTMENTS_translation_clearance,
    status: TEXT.departments_en.EN_DEPARTMENTS_translation_status,
    office: TEXT.departments_en.EN_DEPARTMENTS_translation_office,
    overview: [
      TEXT.departments_en.EN_DEPARTMENTS_translation_overview,
      TEXT.departments_en.EN_DEPARTMENTS_translation_overview_2,

      TEXT.departments_en.EN_DEPARTMENTS_translation_overview_3,

      TEXT.departments_en.EN_DEPARTMENTS_translation_overview_4,

      TEXT.departments_en.EN_DEPARTMENTS_translation_overview_5,

      TEXT.departments_en.EN_DEPARTMENTS_translation_overview_6,

      TEXT.departments_en.EN_DEPARTMENTS_translation_overview_7,

      TEXT.departments_en.EN_DEPARTMENTS_translation_overview_8,

      TEXT.departments_en.EN_DEPARTMENTS_translation_overview_9,
      TEXT.departments_en.EN_DEPARTMENTS_translation_overview_10,
    ],
    duties: [],
    notices: [
      { code: 'L-01', text: TEXT.departments_en.EN_DEPARTMENTS_translation_notices_text },
      { code: 'L-02', text: TEXT.departments_en.EN_DEPARTMENTS_translation_notices_text_2 },
      { code: 'L-03', text: TEXT.departments_en.EN_DEPARTMENTS_translation_notices_text_3 },
      { code: 'L-04', text: TEXT.departments_en.EN_DEPARTMENTS_translation_notices_text_4 },
      { code: 'L-05', text: TEXT.departments_en.EN_DEPARTMENTS_translation_notices_text_5 },
      { code: 'L-06', text: TEXT.departments_en.EN_DEPARTMENTS_translation_notices_text_6 },
    ],
    related: {
      'e-psychopathology': TEXT.departments_en.EN_DEPARTMENTS_translation_related_e_psychopathology,
      'e-cbt': TEXT.departments_en.EN_DEPARTMENTS_translation_related_e_cbt,
      'e-pharmacokinetics': TEXT.departments_en.EN_DEPARTMENTS_translation_related_e_pharmacokinetics,
    },
  },
  research: {
    name: TEXT.departments_en.EN_DEPARTMENTS_research_name,
    tagline: TEXT.departments_en.EN_DEPARTMENTS_research_tagline,
    summary: TEXT.departments_en.EN_DEPARTMENTS_research_summary,
    clearance: TEXT.departments_en.EN_DEPARTMENTS_research_clearance,
    status: TEXT.departments_en.EN_DEPARTMENTS_research_status,
    office: TEXT.departments_en.EN_DEPARTMENTS_research_office,
    overview: [
      TEXT.departments_en.EN_DEPARTMENTS_research_overview,
      TEXT.departments_en.EN_DEPARTMENTS_research_overview_2,

      TEXT.departments_en.EN_DEPARTMENTS_research_overview_3,

      TEXT.departments_en.EN_DEPARTMENTS_research_overview_4,

      TEXT.departments_en.EN_DEPARTMENTS_research_overview_5,

      TEXT.departments_en.EN_DEPARTMENTS_research_overview_6,

      TEXT.departments_en.EN_DEPARTMENTS_research_overview_7,

      TEXT.departments_en.EN_DEPARTMENTS_research_overview_8,

      TEXT.departments_en.EN_DEPARTMENTS_research_overview_9,
      TEXT.departments_en.EN_DEPARTMENTS_research_overview_10,
    ],
    duties: [],
    notices: [
      { code: 'R-01', text: TEXT.departments_en.EN_DEPARTMENTS_research_notices_text },
      { code: 'R-02', text: TEXT.departments_en.EN_DEPARTMENTS_research_notices_text_2 },
      { code: 'R-03', text: TEXT.departments_en.EN_DEPARTMENTS_research_notices_text_3 },
      { code: 'R-04', text: TEXT.departments_en.EN_DEPARTMENTS_research_notices_text_4 },
      { code: 'R-05', text: TEXT.departments_en.EN_DEPARTMENTS_research_notices_text_5 },
      { code: 'R-06', text: TEXT.departments_en.EN_DEPARTMENTS_research_notices_text_6 },
    ],
    related: {
      'e-dissociatives': TEXT.departments_en.EN_DEPARTMENTS_research_related_e_dissociatives,
      'e-deliriants': TEXT.departments_en.EN_DEPARTMENTS_research_related_e_deliriants,
      'e-pharmacokinetics': TEXT.departments_en.EN_DEPARTMENTS_research_related_e_pharmacokinetics,
      'e-medicinal-chem': TEXT.departments_en.EN_DEPARTMENTS_research_related_e_medicinal_chem,
    },
  },
  emergency: {
    name: TEXT.departments_en.EN_DEPARTMENTS_emergency_name,
    tagline: TEXT.departments_en.EN_DEPARTMENTS_emergency_tagline,
    summary: TEXT.departments_en.EN_DEPARTMENTS_emergency_summary,
    clearance: TEXT.departments_en.EN_DEPARTMENTS_emergency_clearance,
    status: TEXT.departments_en.EN_DEPARTMENTS_emergency_status,
    office: TEXT.departments_en.EN_DEPARTMENTS_emergency_office,
    overview: [
      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview,
      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview_2,

      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview_3,

      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview_4,

      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview_5,

      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview_6,

      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview_7,

      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview_8,

      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview_9,
      TEXT.departments_en.EN_DEPARTMENTS_emergency_overview_10,
    ],
    duties: [],
    notices: [
      { code: 'X-01', text: TEXT.departments_en.EN_DEPARTMENTS_emergency_notices_text },
      { code: 'X-02', text: TEXT.departments_en.EN_DEPARTMENTS_emergency_notices_text_2 },
      { code: 'X-03', text: TEXT.departments_en.EN_DEPARTMENTS_emergency_notices_text_3 },
      { code: 'X-04', text: TEXT.departments_en.EN_DEPARTMENTS_emergency_notices_text_4 },
      { code: 'X-05', text: TEXT.departments_en.EN_DEPARTMENTS_emergency_notices_text_5 },
    ],
    related: {},
  },
  rationality: {
    name: TEXT.departments_en.EN_DEPARTMENTS_rationality_name,
    tagline: TEXT.departments_en.EN_DEPARTMENTS_rationality_tagline,
    summary: TEXT.departments_en.EN_DEPARTMENTS_rationality_summary,
    clearance: TEXT.departments_en.EN_DEPARTMENTS_rationality_clearance,
    status: TEXT.departments_en.EN_DEPARTMENTS_rationality_status,
    office: TEXT.departments_en.EN_DEPARTMENTS_rationality_office,
    overview: [
      TEXT.departments_en.EN_DEPARTMENTS_rationality_overview,
      TEXT.departments_en.EN_DEPARTMENTS_rationality_overview_2,

      TEXT.departments_en.EN_DEPARTMENTS_rationality_overview_3,

      TEXT.departments_en.EN_DEPARTMENTS_rationality_overview_4,

      TEXT.departments_en.EN_DEPARTMENTS_rationality_overview_5,

      TEXT.departments_en.EN_DEPARTMENTS_rationality_overview_6,

      TEXT.departments_en.EN_DEPARTMENTS_rationality_overview_7,

      TEXT.departments_en.EN_DEPARTMENTS_rationality_overview_8,
    ],
    aiStatements: [
      TEXT.departments_en.EN_DEPARTMENTS_rationality_aiStatements,
      TEXT.departments_en.EN_DEPARTMENTS_rationality_aiStatements_2,
      TEXT.departments_en.EN_DEPARTMENTS_rationality_aiStatements_3,
    ],
    aiStatementCite: TEXT.departments_en.EN_DEPARTMENTS_rationality_aiStatementCite,
    duties: [],
    notices: [
      { code: 'AI-01', text: TEXT.departments_en.EN_DEPARTMENTS_rationality_notices_text },
      { code: 'AI-02', text: TEXT.departments_en.EN_DEPARTMENTS_rationality_notices_text_2 },
      { code: 'AI-03', text: TEXT.departments_en.EN_DEPARTMENTS_rationality_notices_text_3 },
    ],
    related: {},
  },
}

export function localizeDepartment(dept: Department, locale: Locale): Department {
  if (locale !== 'en') return dept
  const en = EN_DEPARTMENTS[dept.id]
  if (!en) return dept
  return {
    ...dept,
    name: en.name,
    tagline: en.tagline,
    summary: en.summary,
    clearance: en.clearance,
    status: en.status,
    office: en.office,
    overview: en.overview,
    duties: en.duties,
    notices: en.notices,
    related: dept.related.map((r) => ({ ...r, label: en.related?.[r.id] ?? r.label })),
    aiStatements: en.aiStatements ?? dept.aiStatements,
    aiStatementCite: en.aiStatementCite ?? dept.aiStatementCite,
  }
}

export function localizeDepartments(list: Department[], locale: Locale): Department[] {
  return locale === 'en' ? list.map((d) => localizeDepartment(d, locale)) : list
}
