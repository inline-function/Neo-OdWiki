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
}

export const EN_DEPARTMENTS: Record<string, DepartmentEn> = {
  editorial: {
    name: 'Editorial Group',
    tagline: 'Turning spoken words into sentences that can be filed.',
    summary: 'The Wiki’s core department, holding the highest clearance on the site database. Style, edits, and versions all pass through it.',
    clearance: 'Site database · Highest clearance',
    status: 'Active · Standing',
    office: 'Three rotating lead editors; one unnamed final reviewer',
    overview: [
      'The Editorial Group sits at the center of the site. It holds the highest clearance on the site database, and it handles style, edits, and versioning for public entries. Whose words stay, whose words get put another way: that last call lands here.',
      'They don’t write testimony. They clean it up until other people can read it. Recordings, screenshots, and handwritten pages go into storage untouched. For the public copy, the group standardizes format and strips anything that could identify someone. If a speaker pauses a lot, or keeps using the same verbal tic, that usually stays. Once you clean all of that out, the sentence stops sounding like the person who said it.',
      'More clearance tends to mean fewer traces. There’s a rule inside the group that never made it into the charter: every edit leaves a revision note, visible only to them. Whether those notes still exist is not something anyone has checked publicly.',
    ],
    duties: [
      'Keep the style and numbering of fragments, entries, and people files in order.',
      'Take revisions from other departments and decide what goes public and what stays sealed.',
      'Hold the highest-clearance database account; handle backups, migrations, and revision trails.',
      'Keep deleted sentences together with their context. Deleting is allowed. Pretending it was never written is not.',
    ],
    notices: [
      { code: 'E-01', text: 'Every public entry gets cross-proofread by at least two editors. If only one is in the room, the Technical Department signs in their place.' },
      { code: 'E-02', text: 'Original testimony is not for polishing. Split it, punctuate it if needed. Do not finish the speaker’s sentence for them.' },
      { code: 'E-03', text: 'Highest clearance is not for reading residents’ private messages. Access needs both Ethics and the Emergency Committee present.' },
    ],
    related: {
      f00: 'F-00 The Earlier Winter',
      f27: 'F-27 Leaving the Plateau',
      'e-yinlun': 'E-23 Introduction',
    },
  },
  ethics: {
    name: 'Ethics Department',
    tagline: 'First ask who this file will hurt.',
    summary: 'Set up after Goto’s Recovery Techniques was denounced. It reviews the humanity of experiments and articles, and steps in when someone goes too far.',
    clearance: 'Internal · Access to experiment records',
    status: 'Active · Standing after restructuring',
    office: 'Rotating ethics members; anyone tied to the case recuses themselves',
    overview: [
      'Ethics was founded after the Recovery Techniques affair. Before that, nobody on the site was specifically checking whether an experiment or an article had crossed a humanitarian line. Once the fallout from Recovery Techniques went public, the gap became hard to ignore.',
      'The department doesn’t block every experiment. What it requires is that each experiment and each public article answer a few questions first: Is harm being packaged as a method? Did the people involved actually consent? Is suffering being written up as something for others to look at?',
      'Ethics can order edits, hold a publication, or pull content down. It can also stop an experiment in Research. Review notes often say only “Not recommended.” The reasons field stays blank.',
    ],
    duties: [
      'Review Research’s protocols and articles before publication for humanitarian risk.',
      'Handle removal or correction requests from subjects, families, and readers.',
      'Ask for changes when writing glamorizes harm, turns it into spectacle, or nudges people toward it. Then follow up until it’s fixed.',
      'Lead the review if another Recovery Techniques-type dispute comes up and publish the finding. If the finding stays internal, say why.',
    ],
    notices: [
      { code: 'Q-01', text: 'Before quoting a subject in an experiment record, check the wording on their consent form.' },
      { code: 'Q-02', text: 'If a subject withdraws consent, pull the relevant passages promptly. Ethics and Editorial decide together whether the original file stays.' },
      { code: 'Q-03', text: 'An ethics opinion covers that review only. If the conditions change, submit it again.' },
    ],
    related: {
      'e-huifushu': 'E-05 Recovery Techniques',
      'e-jianhai': 'E-07 Harm Reduction',
      f25: 'F-25 In Time',
    },
  },
  memetics: {
    name: 'Memetics Department',
    tagline: 'Watch the words that learn to run on their own.',
    summary: 'Stops OD from spreading and stops it from turning into stigma. Most of the job is lowering its exposure to the public.',
    clearance: 'Internal · Sentiment and semantic monitoring',
    status: 'Active · Rotating',
    office: 'Two monitoring seats; field staff unnamed',
    overview: [
      'Memetics handles two things: keep OD from spreading, and keep OD from becoming a punchline or a monster. Slang, memes, screenshots, abbreviations, even harmless-looking “experience posts” can carry things out the door.',
      'The work is messy. They split high-risk keywords, rewrite sentences that would be easy to quote out of context, watch reposts off-site, and cut noise in search and recommendations. If a technical fix works, they use it. The less the person involved notices, the better.',
      'Nobody in the department treats stigma as a small thing. People who get turned into jokes or specimens just hide deeper, and the real risk goes quiet with them. The two goals do collide sometimes. Protect the person or protect the word? The internal order is simple: the actual person comes first. Words after.',
    ],
    duties: [
      'Monitor OD-related slang, concepts, screenshots, and secondary spread.',
      'Reduce how often high-risk content shows up in public, and stop reposts with the context cut off.',
      'Push back on stigmatizing language about people who OD; undo voyeuristic framing.',
      'When Translation runs into mistranslations or labels across languages, Memetics looks at it with them.',
    ],
    notices: [
      { code: 'M-01', text: 'Monitoring records are only for noise reduction and protection. Not for profiling residents.' },
      { code: 'M-02', text: 'Don’t crop out context when quoting site content. See a repost, report it to Memetics.' },
      { code: 'M-03', text: 'Noise-reduction records get cleaned once a month. Deleted items keep only a number, not the text.' },
    ],
    related: {
      'e-od': 'E-15 OD',
      'e-bukuosan': 'E-06 Overdose Non-proliferation',
      'e-gaoyuan': 'E-01 Plateau',
      'e-yuhui': 'E-02 Afterglow',
    },
  },
  review: {
    name: 'Review Department',
    tagline: 'Review first. Then we’ll talk about whether you can stay.',
    summary: 'Reviews resident applications and checks whether applicants meet the Plateau’s standards.',
    clearance: 'Internal · Applications and roster',
    status: 'Active · Standing',
    office: 'Rotating review desks; each application gets two reviewers',
    overview: [
      'Review handles resident applications. Not everyone gets into the Plateau. Applicants need to show they understand the rules here, and that they understand what seeing this material might do to them.',
      'They only judge whether an application meets the standards. They don’t decide for the applicant whether staying is a good idea. Basic eligibility, whether the site notes were read, and whether someone can keep the parts that stay off the record all fall under review.',
      'Application records and rejection reasons are visible to Review and the applicant, nobody else. Rejection slips are usually short: “Does not meet current standards.” Which standard was missed often doesn’t get written down.',
    ],
    duties: [
      'Take in applications, register them, check materials and basic eligibility.',
      'Do first and second review under the current standards. Pass, return, or hold.',
      'Maintain the resident roster and status changes; handle eligibility re-reviews.',
      'Send applications involving safety or ethics disputes to Ethics or the Emergency Committee.',
    ],
    notices: [
      { code: 'A-01', text: 'Review uses the standards published on the application page at that time. No retroactive changes.' },
      { code: 'A-02', text: 'Rejected applicants can reapply once their status changes. Forged materials are not accepted again.' },
      { code: 'A-03', text: 'Review does not explain how to get non-public content, and it does not handle private appeals unrelated to an application.' },
    ],
    related: {
      'e-gaoyuan': 'E-01 Plateau',
      f14: 'F-14 Friend Request',
    },
  },
  tech: {
    name: 'Technical Department',
    tagline: 'Keep the site up. Make videos and drawings when there’s time.',
    summary: 'Keeps the site secure. Also makes videos and drawings when they have a spare minute.',
    clearance: 'Internal · Systems and facilities',
    status: 'Active · On call',
    office: 'One engineer on duty; takes art requests when free',
    overview: [
      'Tech handles site security: servers, access, backups, patching, page rendering, recovery. When the site won’t open at two in the morning, theirs is usually the only duty light still on.',
      'Outside of systems, they also make videos and drawings. Department emblems, section art, pixel illustrations, fixing text that came out mangled in an image, and whatever visual material other departments can’t agree on who should own. Most of it ends up on Tech’s desk anyway.',
      'Their priorities are simple. Keep the site alive first. Looking good comes after. If both break at once, reboot. If rebooting doesn’t help, edit the image.',
    ],
    duties: [
      'Maintain site security, access permissions, backups, and recovery.',
      'Keep page rendering, fonts, and images in working order; fix obvious image errors.',
      'Produce videos, motion assets, and illustrations the site needs.',
      'Support other departments with technical checks on reposts and mirror sites.',
    ],
    notices: [
      { code: 'T-01', text: 'System changes need a rollback plan. If an emergency fix had no time for one, write the explanation afterward.' },
      { code: 'T-02', text: 'No public image may contain unauthorized personal information or leftover garbled text.' },
      { code: 'T-03', text: 'Resident applications go to Review. Translations go to Translation. Tech doesn’t take either.' },
    ],
    related: {
      f08: 'F-08 Willow Shore',
      f21: 'F-21 Bugs',
    },
  },
  translation: {
    name: 'Translation Department',
    tagline: 'Bring outside words in. Note where they came from.',
    summary: 'Translates English articles and reports from external sites. Standardizes terms and cites sources.',
    clearance: 'Public sources · Internal proofreading',
    status: 'Active · Part-time translators',
    office: 'Rotating reviewers check drafts; pen names allowed',
    overview: [
      'Translation renders English articles and reports from external sites into Chinese, mostly on drugs, harm reduction, mental health, and online communities.',
      'They don’t move text word for word. Each translation records the original title, source, and publication date. What belongs to the original author and what was added by the site are marked separately. Uncertain terms, cuts, and places where the translation may be off get noted at the end.',
      'High-risk material goes past Ethics and Memetics too. Ethics checks whether it glamorizes harm; Memetics checks whether carrying it over spreads stigma and exposure. The note at the end separates what came from the original and what the site added.',
    ],
    duties: [
      'Select and translate English articles, reports, and public statements from external sites.',
      'Standardize drug names, theory terms, and slang; log terms that aren’t settled yet.',
      'Mark original sources, omissions, and translator’s notes.',
      'Send high-risk or sensitive drafts to Ethics and Memetics for sign-off.',
    ],
    notices: [
      { code: 'L-01', text: 'Keep the original source and link. If the link is dead, note the last access date.' },
      { code: 'L-02', text: 'Do not turn an outside author’s opinion into a position of the site.' },
      { code: 'L-03', text: 'Full drug names and abbreviations follow the site glossary. Don’t invent new aliases.' },
    ],
    related: {
      'e-psychopathology': 'Psychopathology',
      'e-cbt': 'Cognitive Behavioral Therapy',
      'e-pharmacokinetics': 'Pharmacokinetics',
    },
  },
  emergency: {
    name: 'Emergency Committee',
    tagline: 'Nobody’s here until something goes wrong.',
    summary: 'Only works during Plateau emergencies: the Plateau in chaos, or conflict inside the site that can’t be reconciled.',
    clearance: 'Temporary · Site-wide authority',
    status: 'Dormant / Last convened 2026.04',
    office: 'Unstaffed normally; member list not public',
    overview: [
      'The Emergency Committee doesn’t operate day to day. They get called when the Plateau falls into chaos, when conflict inside the site becomes irreconcilable, when key files or people are under immediate threat, or when no other department can handle something through normal procedure.',
      'No fixed office. They don’t handle applications or submissions. Convening has to meet the conditions and leave a record. Once the matter is over, the people woken up go back to their own departments.',
      'What they can decide: close the site temporarily, freeze entries, suspend a department’s permissions, strike a member from the rolls and expel them from the Plateau, order several departments to act together, or seal a conflict that can’t be solved and wait. Few people speak first at those meetings. The record often ends up with a decision and no discussion.',
      'The only recorded convening: April 2026. Sakura, a founding member of the Editorial Group, proposed abolishing the Overdose Non-proliferation pact so he could sell drugs; after Goto refused, he threatened to destroy the site and dox Goto. The Committee struck him from the rolls, expelled him from the Plateau, sealed his permissions and mirrors, and adjourned.',
    ],
    duties: [
      'Respond when the Plateau is in chaos or internal conflict can’t be reconciled.',
      'Decide on temporary closure, freezes, suspended permissions, expulsion, and joint cross-department action.',
      'Keep a record of what was done; hand the notes to Editorial and Ethics afterward.',
      'Dissolve the temporary arrangement when the matter ends. No standing power left behind.',
    ],
    notices: [
      { code: 'X-01', text: 'Only operates when convened. Routine matters go to the department that handles them.' },
      { code: 'X-02', text: 'Temporary permissions hold until the next review, seven days at most. Striking from the rolls and sealing are final and not subject to that limit.' },
      { code: 'X-03', text: 'Members hand back temporary permissions after the meeting. The Committee no longer issues notices itself; decisions are relayed by the Editorial Group.' },
    ],
    related: {
      f27: 'F-27 Leaving the Plateau',
      'e-bukuosan': 'E-06 Overdose Non-proliferation',
    },
  },
  research: {
    name: 'Research Department',
    tagline: 'Drugs, experiments, and what people report.',
    summary: 'Studies drugs and runs experiments. Anything involving people goes through Ethics first.',
    clearance: 'Internal · Experiments and materials',
    status: 'Active · Runs under Ethics review',
    office: 'Rotating research teams; principal investigators register with Ethics',
    overview: [
      'Research studies drugs and runs experiments. Pharmacology, subjective effects, oral history: the department organizes that material, and the parts of site entries that cite a source have usually been checked by them.',
      'Methods lean on observation, interviews, literature checks, and small-scale experiments. If an experiment involves people, the protocol goes to Ethics first: purpose, participants, how someone exits, how data is handled. Without ethics approval, it doesn’t use the department’s name.',
      'Research values claims that can be checked. Conclusions come out slow, edits go slow too; a summary can circulate inside the team for several rounds before it goes public. A protocol that fails review usually doesn’t even get a number.',
    ],
    duties: [
      'Organize drug mechanisms, subjective-effect reports, and existing research.',
      'Run Ethics-approved experiments and interviews; record samples and limits.',
      'Fact-check drug entries and terminology; flag what isn’t certain.',
      'Turn findings into public summaries and hand them to Editorial.',
    ],
    notices: [
      { code: 'R-01', text: 'If a protocol lists only expected results, Ethics sends it straight back.' },
      { code: 'R-02', text: 'Oral history and one person’s experience aren’t general laws. Keep the source and keep the counterexample.' },
      { code: 'R-03', text: 'Anything titled “tutorial” or “formula” goes to joint Research and Ethics review.' },
    ],
    related: {
      'e-dxm': 'Dextromethorphan',
      'e-amantadine': 'Amantadine',
      'e-pharmacokinetics': 'Pharmacokinetics',
      f11: 'F-11 Replication',
    },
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
  }
}

export function localizeDepartments(list: Department[], locale: Locale): Department[] {
  return locale === 'en' ? list.map((d) => localizeDepartment(d, locale)) : list
}
