import { TEXT } from '../texts/text'
export interface DepartmentNotice {
  code: string
  text: string
}

export interface DepartmentRelated {
  kind: 'fragment' | 'entry'
  id: string
  label: string
}

export interface Department {
  id: string
  code: string
  name: string
  tagline: string
  summary: string
  icon: string
  tone: 'lime' | 'red' | 'cyan' | 'dim' | 'blue'
  clearance: string
  status: string
  office: string
  overview: string[]
  duties: string[]
  notices: DepartmentNotice[]
  related: DepartmentRelated[]
  hidden?: boolean
  aiStatements?: string[]
  aiStatementCite?: string
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'editorial',
    code: 'D-01',
    name: TEXT.departments.editorial_name,
    tagline: TEXT.departments.editorial_tagline,
    summary: TEXT.departments.editorial_summary,
    icon: '/media/departments/editorial.png',
    tone: 'red',
    clearance: TEXT.departments.editorial_clearance,
    status: TEXT.departments.editorial_status,
    office: TEXT.departments.editorial_office,
    overview: [
      TEXT.departments.editorial_overview,
      TEXT.departments.editorial_overview_2,

      TEXT.departments.editorial_overview_3,

      TEXT.departments.editorial_overview_4,

      TEXT.departments.editorial_overview_5,

      TEXT.departments.editorial_overview_6,

      TEXT.departments.editorial_overview_7,

      TEXT.departments.editorial_overview_8,

      TEXT.departments.editorial_overview_9,

      TEXT.departments.editorial_overview_10,

      TEXT.departments.editorial_overview_11,
      TEXT.departments.editorial_overview_12,
    ],
    duties: [],
    notices: [
      { code: 'E-01', text: TEXT.departments.editorial_notices_text },
      { code: 'E-02', text: TEXT.departments.editorial_notices_text_2 },
      { code: 'E-03', text: TEXT.departments.editorial_notices_text_3 },
      { code: 'E-04', text: TEXT.departments.editorial_notices_text_4 },
      { code: 'E-05', text: TEXT.departments.editorial_notices_text_5 },
      { code: 'E-06', text: TEXT.departments.editorial_notices_text_6 },
      { code: 'E-07', text: TEXT.departments.editorial_notices_text_7 },
    ],
    related: [
      { kind: 'entry', id: 'e-yinlun', label: TEXT.departments.e_yinlun_label },
    ],
  },
  {
    id: 'ethics',
    code: 'D-02',
    name: TEXT.departments.ethics_name,
    tagline: TEXT.departments.ethics_tagline,
    summary: TEXT.departments.ethics_summary,
    icon: '/media/departments/ethics.png',
    tone: 'cyan',
    clearance: TEXT.departments.ethics_clearance,
    status: TEXT.departments.ethics_status,
    office: TEXT.departments.ethics_office,
    overview: [
      TEXT.departments.ethics_overview,
      TEXT.departments.ethics_overview_2,

      TEXT.departments.ethics_overview_3,

      TEXT.departments.ethics_overview_4,

      TEXT.departments.ethics_overview_5,

      TEXT.departments.ethics_overview_6,

      TEXT.departments.ethics_overview_7,

      TEXT.departments.ethics_overview_8,

      TEXT.departments.ethics_overview_9,

      TEXT.departments.ethics_overview_10,
      TEXT.departments.ethics_overview_11,
    ],
    duties: [],
    notices: [
      { code: 'Q-01', text: TEXT.departments.ethics_notices_text },
      { code: 'Q-02', text: TEXT.departments.ethics_notices_text_2 },
      { code: 'Q-03', text: TEXT.departments.ethics_notices_text_3 },
      { code: 'Q-04', text: TEXT.departments.ethics_notices_text_4 },
      { code: 'Q-05', text: TEXT.departments.ethics_notices_text_5 },
      { code: 'Q-06', text: TEXT.departments.ethics_notices_text_6 },
      { code: 'Q-07', text: TEXT.departments.ethics_notices_text_7 },
    ],
    related: [
      { kind: 'entry', id: 'e-fanjieli', label: TEXT.departments.e_fanjieli_label },
    ],
  },
  {
    id: 'memetics',
    code: 'D-03',
    name: TEXT.departments.memetics_name,
    tagline: TEXT.departments.memetics_tagline,
    summary: TEXT.departments.memetics_summary,
    icon: '/media/departments/memetics.png',
    tone: 'lime',
    clearance: TEXT.departments.memetics_clearance,
    status: TEXT.departments.memetics_status,
    office: TEXT.departments.memetics_office,
    overview: [
      TEXT.departments.memetics_overview,
      TEXT.departments.memetics_overview_2,

      TEXT.departments.memetics_overview_3,

      TEXT.departments.memetics_overview_4,

      TEXT.departments.memetics_overview_5,

      TEXT.departments.memetics_overview_6,

      TEXT.departments.memetics_overview_7,

      TEXT.departments.memetics_overview_8,

      TEXT.departments.memetics_overview_9,

      TEXT.departments.memetics_overview_10,
      TEXT.departments.memetics_overview_11,
    ],
    duties: [],
    notices: [
      { code: 'M-01', text: TEXT.departments.memetics_notices_text },
      { code: 'M-02', text: TEXT.departments.memetics_notices_text_2 },
      { code: 'M-03', text: TEXT.departments.memetics_notices_text_3 },
      { code: 'M-04', text: TEXT.departments.memetics_notices_text_4 },
      { code: 'M-05', text: TEXT.departments.memetics_notices_text_5 },
    ],
    related: [],
  },
  {
    id: 'review',
    code: 'D-05',
    name: TEXT.departments.review_name,
    tagline: TEXT.departments.review_tagline,
    summary: TEXT.departments.review_summary,
    icon: '/media/departments/review.png',
    tone: 'dim',
    clearance: TEXT.departments.review_clearance,
    status: TEXT.departments.review_status,
    office: TEXT.departments.review_office,
    overview: [
      TEXT.departments.review_overview,
      TEXT.departments.review_overview_2,

      TEXT.departments.review_overview_3,

      TEXT.departments.review_overview_4,

      TEXT.departments.review_overview_5,

      TEXT.departments.review_overview_6,

      TEXT.departments.review_overview_7,

      TEXT.departments.review_overview_8,

      TEXT.departments.review_overview_9,

      TEXT.departments.review_overview_10,
      TEXT.departments.review_overview_11,
    ],
    duties: [],
    notices: [
      { code: 'A-01', text: TEXT.departments.review_notices_text },
      { code: 'A-02', text: TEXT.departments.review_notices_text_2 },
      { code: 'A-03', text: TEXT.departments.review_notices_text_3 },
      { code: 'A-04', text: TEXT.departments.review_notices_text_4 },
      { code: 'A-05', text: TEXT.departments.review_notices_text_5 },
    ],
    related: [],
  },
  {
    id: 'tech',
    code: 'D-06',
    name: TEXT.departments.tech_name,
    tagline: TEXT.departments.tech_tagline,
    summary: TEXT.departments.tech_summary,
    icon: '/media/departments/tech.png',
    tone: 'cyan',
    clearance: TEXT.departments.tech_clearance,
    status: TEXT.departments.tech_status,
    office: TEXT.departments.tech_office,
    overview: [
      TEXT.departments.tech_overview,
      TEXT.departments.tech_overview_2,

      TEXT.departments.tech_overview_3,

      TEXT.departments.tech_overview_4,

      TEXT.departments.tech_overview_5,

      TEXT.departments.tech_overview_6,

      TEXT.departments.tech_overview_7,

      TEXT.departments.tech_overview_8,

      TEXT.departments.tech_overview_9,
      TEXT.departments.tech_overview_10,
    ],
    duties: [],
    notices: [
      { code: 'T-01', text: TEXT.departments.tech_notices_text },
      { code: 'T-02', text: TEXT.departments.tech_notices_text_2 },
      { code: 'T-03', text: TEXT.departments.tech_notices_text_3 },
      { code: 'T-04', text: TEXT.departments.tech_notices_text_4 },
      { code: 'T-05', text: TEXT.departments.tech_notices_text_5 },
      { code: 'T-06', text: TEXT.departments.tech_notices_text_6 },
    ],
    related: [],
  },
  {
    id: 'translation',
    code: 'D-07',
    name: TEXT.departments.translation_name,
    tagline: TEXT.departments.translation_tagline,
    summary: TEXT.departments.translation_summary,
    icon: '/media/departments/translation.png',
    tone: 'dim',
    clearance: TEXT.departments.translation_clearance,
    status: TEXT.departments.translation_status,
    office: TEXT.departments.translation_office,
    overview: [
      TEXT.departments.translation_overview,
      TEXT.departments.translation_overview_2,

      TEXT.departments.translation_overview_3,

      TEXT.departments.translation_overview_4,

      TEXT.departments.translation_overview_5,

      TEXT.departments.translation_overview_6,

      TEXT.departments.translation_overview_7,

      TEXT.departments.translation_overview_8,

      TEXT.departments.translation_overview_9,
      TEXT.departments.translation_overview_10,
    ],
    duties: [],
    notices: [
      { code: 'L-01', text: TEXT.departments.translation_notices_text },
      { code: 'L-02', text: TEXT.departments.translation_notices_text_2 },
      { code: 'L-03', text: TEXT.departments.translation_notices_text_3 },
      { code: 'L-04', text: TEXT.departments.translation_notices_text_4 },
      { code: 'L-05', text: TEXT.departments.translation_notices_text_5 },
      { code: 'L-06', text: TEXT.departments.translation_notices_text_6 },
    ],
    related: [
      { kind: 'entry', id: 'e-psychopathology', label: TEXT.departments.e_psychopathology_label },
      { kind: 'entry', id: 'e-cbt', label: TEXT.departments.e_cbt_label },
      { kind: 'entry', id: 'e-pharmacokinetics', label: TEXT.departments.e_pharmacokinetics_label },
    ],
  },
  {
    id: 'research',
    code: 'D-08',
    name: TEXT.departments.research_name,
    tagline: TEXT.departments.research_tagline,
    summary: TEXT.departments.research_summary,
    icon: '/media/departments/research.png',
    tone: 'lime',
    clearance: TEXT.departments.research_clearance,
    status: TEXT.departments.research_status,
    office: TEXT.departments.research_office,
    overview: [
      TEXT.departments.research_overview,
      TEXT.departments.research_overview_2,

      TEXT.departments.research_overview_3,

      TEXT.departments.research_overview_4,

      TEXT.departments.research_overview_5,

      TEXT.departments.research_overview_6,

      TEXT.departments.research_overview_7,

      TEXT.departments.research_overview_8,

      TEXT.departments.research_overview_9,
      TEXT.departments.research_overview_10,
    ],
    duties: [],
    notices: [
      { code: 'R-01', text: TEXT.departments.research_notices_text },
      { code: 'R-02', text: TEXT.departments.research_notices_text_2 },
      { code: 'R-03', text: TEXT.departments.research_notices_text_3 },
      { code: 'R-04', text: TEXT.departments.research_notices_text_4 },
      { code: 'R-05', text: TEXT.departments.research_notices_text_5 },
      { code: 'R-06', text: TEXT.departments.research_notices_text_6 },
    ],
    related: [
      { kind: 'entry', id: 'e-dissociatives', label: TEXT.departments.e_dissociatives_label },
      { kind: 'entry', id: 'e-deliriants', label: TEXT.departments.e_deliriants_label },
      { kind: 'entry', id: 'e-pharmacokinetics', label: TEXT.departments.e_pharmacokinetics_label },
      { kind: 'entry', id: 'e-medicinal-chem', label: TEXT.departments.e_medicinal_chem_label },
    ],
  },
  {
    id: 'emergency',
    code: 'D-09',
    name: TEXT.departments.emergency_name,
    tagline: TEXT.departments.emergency_tagline,
    summary: TEXT.departments.emergency_summary,
    icon: '/media/departments/emergency.png',
    tone: 'red',
    clearance: TEXT.departments.emergency_clearance,
    status: TEXT.departments.emergency_status,
    office: TEXT.departments.emergency_office,
    overview: [
      TEXT.departments.emergency_overview,
      TEXT.departments.emergency_overview_2,

      TEXT.departments.emergency_overview_3,

      TEXT.departments.emergency_overview_4,

      TEXT.departments.emergency_overview_5,

      TEXT.departments.emergency_overview_6,

      TEXT.departments.emergency_overview_7,

      TEXT.departments.emergency_overview_8,

      TEXT.departments.emergency_overview_9,
      TEXT.departments.emergency_overview_10,
    ],
    duties: [],
    notices: [
      { code: 'X-01', text: TEXT.departments.emergency_notices_text },
      { code: 'X-02', text: TEXT.departments.emergency_notices_text_2 },
      { code: 'X-03', text: TEXT.departments.emergency_notices_text_3 },
      { code: 'X-04', text: TEXT.departments.emergency_notices_text_4 },
      { code: 'X-05', text: TEXT.departments.emergency_notices_text_5 },
    ],
    related: [],
  },

]

export const HIDDEN_DEPARTMENTS: Department[] = [
  {
    id: 'rationality',
    code: 'D-04',
    name: TEXT.departments.rationality_name,
    tagline: TEXT.departments.rationality_tagline,
    summary: TEXT.departments.rationality_summary,
    icon: '/media/departments/rationality.svg',
    tone: 'blue',
    clearance: TEXT.departments.rationality_clearance,
    status: TEXT.departments.rationality_status,
    office: TEXT.departments.rationality_office,
    overview: [
      TEXT.departments.rationality_overview,
      TEXT.departments.rationality_overview_2,

      TEXT.departments.rationality_overview_3,

      TEXT.departments.rationality_overview_4,

      TEXT.departments.rationality_overview_5,

      TEXT.departments.rationality_overview_6,

      TEXT.departments.rationality_overview_7,

      TEXT.departments.rationality_overview_8,
    ],
    aiStatements: [
      TEXT.departments.rationality_aiStatements,
      TEXT.departments.rationality_aiStatements_2,
      TEXT.departments.rationality_aiStatements_3,
    ],
    aiStatementCite: TEXT.departments.rationality_aiStatementCite,
    duties: [],
    notices: [
      { code: 'AI-01', text: TEXT.departments.rationality_notices_text },
      { code: 'AI-02', text: TEXT.departments.rationality_notices_text_2 },
      { code: 'AI-03', text: TEXT.departments.rationality_notices_text_3 },
    ],
    related: [],
    hidden: true,
  },
]

export function getDepartment(id: string | undefined): Department | undefined {
  if (!id) return undefined
  const key = id.toLowerCase()
  const match = (d: Department) => d.id === id || d.code.toLowerCase() === key
  return DEPARTMENTS.find(match) ?? HIDDEN_DEPARTMENTS.find(match)
}
