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
    name: 'Editorial Group',
    tagline: 'Every entry has a number; every number comes from this group.',
    summary: 'The earliest department on the site, holding the highest clearance on the site database. Numbers, format, cuts, and versions belong here; in the database there is no real deletion, only places not yet overwritten.',
    clearance: 'Site database · Highest clearance',
    status: 'Active · Standing',
    office: 'Three rotating lead editors; one unnamed final reviewer',
    overview: [
      '“...In the database there is no real deletion, only places that have not yet been overwritten....”',
      '— First lesson for new Editorial Group members, 2024',

      'Everyone who joins the group hears the same passage on their first day. When it is finished, they are taken to the handwritten numbering ledger and shown the first page. In January 2024, when the site had just been put up, one person received the reports, wrote the entries, and numbered every page. The numbers were handwritten in the corner; nobody else checked them. Submissions went into kraft-paper envelopes with the date on the outside and no name; if the same person sent several batches, the envelopes were never merged. Later the entries multiplied and people slowly multiplied with them. The earliest numbers have a format unlike every later entry; nobody has changed them, and nobody has ever said whether they should be changed.',

      'The Editorial Group does not write testimony; it only puts testimony in order. Format, numbering, cuts, and versions for shards, entries, and people files all belong here. Recordings, screenshots, and handwritten originals are sealed as they are; for the public copy, the group standardizes the format and removes details that could identify a particular person. Pauses and verbal tics in testimony are kept as a rule—once those are washed away, the sentence no longer belongs to the person who said it. Pages on the site fall into three kinds here: public pages need two people to cross-proofread and two signatures on one draft; sealed pages need only one hand to sign, are pulled from search, but are not emptied; rolled-back pages return to an earlier version, while the withdrawn version is stored untouched elsewhere.',

      'After Recovery Techniques went public, the signature that used to close each entry was removed and replaced by an unnamed mark. The mark changes shape every quarter, and the record of those changes is not public. On December 25, 2024, the interview video went up and the wind reversed within two or three days. By the time the Christmas season closed, the version archive had split into “before” and “after”: some entries from before were sealed or rolled back—not destroyed, only no longer appearing in search. To find them you cannot search a title; you have to go in by number.',

      'In the database, deletion has never meant wiping the words out. It only marks the cell as overwritable; until something new is written there, the old words stay, just no longer shown to anyone. Most of what the Editorial Group does is bound up with this. When someone asks for a line to be deleted, the group deletes it; the line and its context go into a case file, number unchanged, surrounding text untouched. The first cut was made because someone had written a real name into a body text; that page was pulled and re-typeset, and came out one line shorter than before. The group does not polish for authors and does not finish sentences for them; pauses in the original are kept; water stains on paper are not traced over.',

      'There are three rotating lead editors; at night each holds a paper proof, and in the margin only three characters may be written—“check,” “return,” “keep”—no comments. When the three proofs disagree, the final reviewer’s proof decides; the final proof never carries margin notes. By morning the entries are readable as usual, and no one can see from the page where it was touched the night before. The final reviewer writes no remarks, only a mark at the end.',

      'The group holds the highest clearance on the site database. The greater the clearance, the fewer traces are left: every cut or revision keeps one revision note, visible only to the group; changes made for noise reduction do not enter the revision log (see M-03), and proofreading signed in place by the Technical Department does not enter either (see E-01). This rule is not in the charter, and this page will not say whether those records still exist. There are three backups: one on-site, one offline, and a third with no index. The third is not for recovery; it is only for checking whether a sentence was ever really written. Consulting it requires the final reviewer present, and no one records who consulted it. The offline backup is checked once a quarter; the check reports only “matches” or “does not match,” and when it does not match, no differences are listed. Paper proofs are boxed after one year, and the box is not marked with a year. A rumor on the site says the group keeps a master draft of every deleted word and has never lost a line. Of course, that is pure conjecture.',

      'In April 2026, a former member of the group was struck from the rolls and expelled from the Plateau by the Emergency Committee. The disposal notice was relayed by the group, and the original did not enter the case file; afterward the member list was taken down, leaving only the rotation sheet. That same month the group issued a site statement with one point: this site is an archive, not a shop; it has never sold drugs and does not accept submissions, sponsorship, or partnership from any drug seller, proxy buyer, or so-called “source.” In December, the site voted on another matter; the group said little, only one line: “Plateau residents, when you OD, make sure you don’t put others or yourselves in danger.” The group rarely speaks in public; most of the time it works in the footer, the proofs, and the version log.',

      'If you only came to read, the group will not disturb you. Pages open as usual, entries read as usual, and you cannot tell where last night’s work was done. If you come to submit, write the date clearly on the envelope; whether to write your name is up to you—but before you put a real name into the body of a text, think it through. If one day you want to delete what you wrote, you can come to the group and the group will delete it. Only one thing has to be said first: in this site’s database there is no real deletion; every line you hand in still exists somewhere without an index. Deleting is allowed. Pretending it was never written is not.',

      '“Keep it.”',
      '— The Editorial Group’s reply to a deletion inquiry',
    ],
    duties: [],
    notices: [
      { code: 'E-01', text: 'Public entries must be cross-proofread by at least two editors. When only one is present, the Technical Department signs in their place and marks the proxy signature. Proxy signatures do not count toward cross-proofreading.' },
      { code: 'E-02', text: 'Original testimony may only be split into paragraphs and repunctuated; it may not be polished or finished for the speaker. Pauses and verbal tics are kept as they are; water stains on paper are not traced over.' },
      { code: 'E-03', text: 'Highest clearance may not be used to read residents’ private communications. Consultation requires both Ethics and the Emergency Committee present, with a full record kept.' },
      { code: 'E-04', text: 'Code D-04 is retired. Reason for retirement: [SEALED].' },
      { code: 'E-05', text: 'On the proof margin only “check,” “return,” “keep” may be written. A page with a fourth character is pulled and stored separately, not added to the case file.' },
      { code: 'E-06', text: 'The offline backup is checked once a quarter. The check reports only “matches” or “does not match”; when it does not match, no differences are listed.' },
      { code: 'E-07', text: 'The handwritten numbers of January 2024 are not catalogued retroactively. A missing number stays missing; do not fill it in.' },
    ],
    related: {
      'e-yinlun': 'E-23 Introduction',
    },
  },
  ethics: {
    name: 'Ethics Department',
    tagline: 'First ask whether it will hurt someone; then ask whether it should be done.',
    summary: 'Founded after Recovery Techniques was denounced. Every experiment protocol and every draft headed for publication must answer three questions here before going on.',
    clearance: 'Internal · Access to experiment records',
    status: 'Active · Standing after restructuring',
    office: 'Rotating ethics members; anyone tied to the case recuses themselves',
    overview: [
      '“...It saved some people. But that is not a reason for it to stay on the site....”',
      '— From Ethics’ review opinion on Recovery Techniques',

      'Before Recovery Techniques was denounced, the site had no Ethics Department. The site had been running for less than a year then; entries, shards, pages, and people files multiplied day by day, and drug names, effects, costs, and arguments grew finer on the page, yet no department was responsible for asking, before an experiment began or an article went public, whether doing this might hurt someone. It was not that nobody thought of the question. The site was simply small then, and people preferred to believe that the writer and the reader each knew where the line was.',

      'On December 25, 2024, the interview video went up, and the wind reversed within two or three days. By the time the struggle session closed, Recovery Techniques had been denounced, and Goto had been out of the scene for three months. It was a series Goto had run on the site, centered on cognition: how to hold up under side effects, where pain comes from, how a person gets back to days that can be lived without pills. He called it another extraction point—“Again.” It saved some people, and pushed others deeper into the night.',

      'After the struggle session passed, the site was left with a hard question: a piece that taught people how to bear pain, written until someone followed it and someone else sank deeper—whose account was this? There was no ready answer, because until then no department on the site had that job. Setting up a body to review experiments and articles became one of the few points of agreement in that time. The Ethics Department was founded not long after, and its first job was to review the already-withdrawn Recovery Techniques.',

      'Only two things come to Ethics: experiment protocols from Research, and drafts about to go public. There are only three questions: Is harm dressed up as a method? Do the subjects know, and do they consent? Is suffering written up as something for others to watch? If all three can be answered, the draft moves on; if not, the review opinion carries three words: “Not recommended.” As for reasons—the reasons field is empty. Why it is empty is outside what this page discloses.',

      'The review process is not complicated. A protocol arrives; one rotating member reads it, then another reviews it; anyone connected to that review recuses themselves, and the recusal is entered on the review form. Before an experiment record quotes a subject’s own words, the consent form’s wording is checked; if the wording does not match, the quote may not be used. If a subject withdraws consent, the relevant passage comes down immediately, and whether the original file stays is decided jointly by Ethics and Editorial. An ethics opinion covers that review only; if the experimental conditions change, the protocol must be submitted again. For writing that glamorizes, turns suffering into spectacle, or nudges people toward it, Ethics issues revision notes and follows up until the revision is done.',

      'Ethics can order cuts, hold publication, or pull content, and can stop an experiment Research is running. Requests for deletion or correction from subjects, families, and readers come here. When a dispute on the scale of Recovery Techniques comes up, Ethics leads the review and publishes the finding; if the finding is not made public, written reasons must be given. These powers sound large, but are used rarely: most protocols receive “Not recommended” on first submission and are sent back after correction; only a few reach a stop order. Ethics does not decide for authors whether to write, or for researchers whether to do; it only asks the three questions before anyone acts. What remains is still on the writers and the doers.',

      'If you come to submit, Ethics does not look at your intentions or how moving the title is; it looks only at whether the three questions are fully answered. If you come to run an experiment, put “participants may withdraw at any time” on the first page of the protocol. If you arrived on the site after Recovery Techniques, you probably never saw the days without Ethics—and there is not much there to envy. Few people like Ethics. People whose drafts were sent back do not like it; people whose experiments were stopped do not like it; even the people sitting on the review panel may not like the job. But it is here so that the next Recovery Techniques will not be written with nobody asking, and then read by so many.',

      '“Not recommended.”',
      '— Ethics Department review opinion (in full)',
    ],
    duties: [],
    notices: [
      { code: 'Q-01', text: 'Check consent-form wording before an experiment record quotes a subject’s own words. If the wording does not match, the quote may not be used.' },
      { code: 'Q-02', text: 'If a subject withdraws consent, the relevant passage is taken down immediately. Whether the original file stays is decided jointly by Ethics and the Editorial Group.' },
      { code: 'Q-03', text: 'An ethics opinion is valid only for that review. If conditions change, resubmit.' },
      { code: 'Q-04', text: 'The consent form must state that participants may withdraw at any time, with no conditions attached. Forms that do not say so are returned for correction.' },
      { code: 'Q-05', text: 'The review opinion records the conclusion only, with no reasons attached. If a proposer asks for reasons, no further answer is given.' },
      { code: 'Q-06', text: 'People connected with a review shall recuse themselves. Recusals are filed together with the review opinion.' },
      { code: 'Q-07', text: 'Drafts involving glamorizing, spectacle, or nudging language are returned with revision notes; they may not be published until revised.' },
    ],
    related: {
      'e-fanjieli': 'E-04 Anti-Dissociation',
    },
  },
  memetics: {
    name: 'Memetics Department',
    tagline: 'If the noise can be cut quietly, there is no need for an argument.',
    summary: 'Holds back words that spill outward and stigma that lands on people. The tools are pulling keywords, rewriting sentences, watching reposts, and reducing noise in search; technical means first, no profiling, no blame.',
    clearance: 'Internal · Sentiment and semantic monitoring',
    status: 'Active · Rotating',
    office: 'Two monitoring seats; field staff unnamed',
    overview: [
      '“...Protect the concrete person first; argue about words after....”',
      '— Article 1 of the Memetics Department handling manual',

      'Most of Memetics’ work is not making people see more, but making certain things appear a few times less. Slang, memes, screenshots, abbreviations, and harmless-looking “experience posts” can all carry content that copies itself off the site; once outside, it no longer knows its original context. The department has three jobs: take down high-risk keywords; rewrite the sentence most easily cropped and carried off alone; watch reposts outside the site, then press the noise down in search and recommendations. Technical means first. If the noise can be cut quietly, there is no need for an argument.',

      'Another job runs the other way. These words are already hidden enough on the Plateau; what Memetics guards against is their being taken outside as a joke or a specimen: people turned into monsters hide deeper, and the deeper they hide, the fewer people know how close they actually are to danger. So stigmatization is classed here as a Level 1 risk, on the same level as spread. The two tasks often fight—to make people see less, it is easy to describe people as monsters; to give people back their personhood, a few more words will inevitably show. When they conflict the order is fixed and not reconsidered: protect the concrete person first, argue about words after.',

      'Monitoring covers only public pages and public discussion; it does not enter group chats or read private messages. Keywords, screenshots, and repost entries are logged daily; records are used only for noise reduction and protection, never to build profiles of residents. Cropped screenshots keep only a number, a source, and a count of appearances—never the original text; noise-reduction records are cleared once a month, and deleted content keeps only its number, not the words. Asked why something no longer comes up in search, the answer is usually “index adjustment”; asked whether someone has been recorded, the answer is “no resident profiles.” Both answers are true.',

      'On April 10, 2026, an anti-drug video mentioned “an OD tutorial site on the overseas internet.” It showed a few screenshots, no link, no name; into the scene the news ran faster than the video. People stayed up deleting posts, changing names, leaving groups, and some began pointing at others as leaks. Memetics logged that day as a public-exposure incident: related keywords were pulled from public indexing, cropped pages and reposts went onto the watch list, and Translation was told to hold the same batch of external passages. After the technical work, the department put the same line in several groups: stop pointing at each other, and do not rush to prove your innocence; delete screenshots if you can, pull links if you can; this time it is noise reduction only—no profiles, no blame. When people kept asking whether they would be handed over, the reply was: monitoring records are only for noise reduction and protection, never for resident profiles; deleted items keep only a number, not the text.',

      'It also knows what will happen at the other end: if the video gets cut into a freak-show clip, people in the scene will only hide deeper. Being cursed at is nothing; once someone is turned into a monster, nobody dares ask for help again—that is the real trouble. So the line Memetics repeated most in those days was a single short sentence.',

      'In December the site held a vote, also started by Memetics. A resident drove after OD, and after being stopped posted a long essay saying the police had beaten him. Memetics moved the posts to a vote page with no pictures and no essay—only what happened, his own posts, and a results table. The reason was plain: make sure this person will not affect the Plateau again. The poll stayed up most of the day and the result was one-sided. That night his resident status was removed and the posts and discussion were sealed; the account was not deleted, only tagged “Expelled.”',

      'If you read a sentence on the site that feels awkward, it is probably a place Memetics has touched; the half that got changed is usually the half easiest to crop off alone. If you see something from this site cut into a single image outside with the context missing, you can register it with Memetics. As for posts that disappeared, Memetics will not issue a notice for every one. Some things are gone because they are gone—as long as it did not land on a concrete person, the job was done right.',

      '“Don’t repost, don’t meme it, and don’t go argue under the video.”',
      '— Memetics Department, April 10, 2026',
    ],
    duties: [],
    notices: [
      { code: 'M-01', text: 'Monitoring records may be used only for noise reduction and protection, never to build profiles of residents.' },
      { code: 'M-02', text: 'Quoting site content must not crop away its context. Report reposts to the department.' },
      { code: 'M-03', text: 'Noise-reduction records are cleared once a month. Deleted content keeps only its number, not its text.' },
      { code: 'M-04', text: 'Cross-language reposts go through Memetics and Translation. Content already deleted from its original site is not translated or archived here.' },
      { code: 'M-05', text: 'Monitoring is limited to public pages and public discussion; it does not read residents’ private communications.' },
    ],
    related: {},
  },
  review: {
    name: 'Review Department',
    tagline: 'The standard is written on the application page; the reason is not written on the reply.',
    summary: 'The doorway of this site. Handles resident applications with first and second review under the standard posted at the time; pass, return, or hold all come down to a one-line reply.',
    clearance: 'Internal · Applications and directory',
    status: 'Active · Standing',
    office: 'Rotating review seats; every application reviewed by two people',
    overview: [
      '“...Before submitting an application, please confirm that you have read all the instructions....”',
      '— Plateau resident application page, first line',

      'Review is the doorway of this site. The Plateau is not unconditionally open to outside applicants: someone who wants in fills out the form on the application page, answers the questions, confirms they have read the site’s instructions, and has thought about what may happen after reading; then they wait for a reply. The reply is usually one sentence. The department only decides whether the application meets the standards in force at the time; it does not decide for the applicant whether to stay, nor does it answer how long someone will last after getting in, or whether they will regret it.',

      'The standards published on the application page are the whole standard. Three things are in scope: basic eligibility, whether the site’s instructions have been read, and whether the applicant can keep outside confidentiality. Review does not care who the applicant knows, what they have written, or how many people follow them elsewhere; those things are left outside the window and cannot be carried in. The standard is the one written on the page at the time of submission, with no retroactive effect. Whoever is on the review seat, the standard is the same.',

      'Every application is read by at least two people: one first review, one second review; only after both have signed does the reply go out. Application records and reasons for rejection are visible only to the department and the applicant. A rejection reply usually says only: “Does not meet current standards.” Which item failed is not stated as a rule. Some applications are held: nothing has changed, no material is missing, it just needs another look. A hold has no time limit; when a conclusion comes, the reply will come with it.',

      'A rejected applicant may apply again after their status changes. If the standard has changed or the conditions have been filled in, the same materials may produce a different result. Only one case is never accepted again: forged materials. Anything the application asks to be answered truthfully, if a single falsehood is found, future applications will not be read. How to obtain undisclosed content is not something the department answers; private dealings unrelated to applications are not taken either. Applications involving safety or ethical disputes are handed to Ethics or the Emergency Committee, and the reply says only “Referred.”',

      'Review does not talk much; when it does reply under a site-affairs post, it never saves anyone’s face. In December 2026, the site voted to expel a resident who drove after OD; under the result the Editorial Group posted a reminder, and Review replied: “What do you mean six officers jumped you at once? And after they beat you, you still had your phone to write a whole essay crying about it?” Screenshots of the two lines went around the site all day. Some said the Editorial Group was polite enough; Review had not intended to leave him any face at all. Review does not think it owes anyone face: the standard is posted on the wall for anyone to read; if you read it and still come to ask, it only means you did not read it.',

      'A rumor on the site says the same person always sits behind the Review window and never changes, always holding one application down. Of course, this is pure conjecture. The review seat rotates, and every application is reviewed by two people; whoever sits behind the window, the words on the reply are the same.',

      'If you are about to apply, read the application page from beginning to end before you write. There are no standard answers in the application; you do not need to write yourself as a better person, only to write clearly what you are like now, and whether after reading the instructions you still want to come in. Passing is not a reward, and rejection is not a punishment: this is only a door, and the door only decides whether to open. The days behind the door are decided by your own choices and by the other people on the site.',

      '“Does not meet current standards.”',
      '— Review Department reply, body text',
    ],
    duties: [],
    notices: [
      { code: 'A-01', text: 'The standard published on the application page at the time of application applies, with no retroactive effect.' },
      { code: 'A-02', text: 'Rejected applicants may reapply after their status changes. Forged materials are never accepted again.' },
      { code: 'A-03', text: 'The department does not explain how to obtain undisclosed content and does not handle private dealings unrelated to applications.' },
      { code: 'A-04', text: 'Each application is read separately by two reviewers. Anyone acquainted with the applicant or with a conflict of interest recuses themselves.' },
      { code: 'A-05', text: 'Review records and reasons for rejection are visible only to the department and the applicant, and are not available to outside queries.' },
    ],
    related: {},
  },
  tech: {
    name: 'Technical Department',
    tagline: 'First make it open; then make it pretty.',
    summary: 'Keeps the site open. Runs servers, permissions, backups, rendering, and failure recovery; in idle time takes site-wide video and drawing work—department emblems, section art, pixel illustrations, and typos inside images. One priority only: usability above beauty.',
    clearance: 'Internal · Systems and facilities',
    status: 'Active · On call',
    office: 'One duty engineer; takes art tickets in spare time',
    overview: [
      '“03:12 Site won’t open. 03:14 Restart. 03:16 Up.”',
      '— Technical Department duty log, one night',

      'When the site opens normally every day, nobody thinks of the Technical Department; in the few minutes when it will not open, everyone thinks of it. Servers, access permissions, backups, vulnerability fixes, page rendering, and failure recovery all belong here. One duty engineer; their light is usually the last one left on in the building. When the site is unreachable late at night, usually only the Technical Department’s duty light is still on.',

      'Late-night failures are rarely pretty. The most common are a page that suddenly will not render, a font that hangs halfway through loading, or an update that touched something it should not have. The order for handling failure is fixed: get the site open first, then find the cause; roll back first when you can, restart first when you cannot. System changes must include a rollback plan; emergency fixes that had no time for one file the explanation afterward. After recovery the duty log usually gains one line: “Restored.” The cause goes on the next line. Sometimes there is no next line—that means the cause has not been found yet, but the site is already up.',

      'The Technical Department does not only restart things. Half of what you can see on the site comes from here: department emblems, section art, pixel illustrations, video and motion, and the stray typos in images. What other departments cannot fix ends up here; when several departments cannot agree who should make a visual asset, the conclusion is usually: Technical does it. The priority is rigid: availability above appearance. If both break at once, restart first; if restart does not work, look at the picture.',

      'Site security and access permissions also belong here, but the department does not read residents’ private communications. Highest clearance is with the Editorial Group; the Technical Department makes permissions take effect when they should and stop working when they should. When the Editorial Group issues the “We Do Not Sell Drugs” statement, the enforcement line names the Technical Department. Enforcement is plain: fake pages, links, and mirrors using the site’s name are taken down one by one as found—no argument, no notice. If it will not open, it will not open.',

      'Some think everyone in Technical is good at fixing computers. More precisely, the department can fix this one site; anything else is outside its scope. Some also ask whether Technical recruits need to draw. The answer on the duty roster is: knowing how to restart is enough; the rest can wait for spare time.',

      'If you cannot open the site late at night, it is probably because the department is restarting something; if it still will not open after ten-odd minutes, wait a little longer; if it still will not open the next morning, this is not something a restart can fix. The department does not post notices during a failure; notices usually appear after recovery. If you see a typo, an image missing a corner, or a border that will not line up, send it to Technical; if you find someone using the site’s name to sell drugs, tell Technical too. As for when the site will get a nicer homepage—first make it open.',

      '“It opens.”',
      '— Technical Department acceptance opinion, in full',
    ],
    duties: [],
    notices: [
      { code: 'T-01', text: 'System changes must include a rollback plan. Emergency fixes that could not include one file the explanation afterward.' },
      { code: 'T-02', text: 'Publicly released images must not contain unauthorized personal information or leftover unfixed garbled text.' },
      { code: 'T-03', text: 'Resident applications go to Review; translated drafts go to Translation. The Technical Department does not take either on their behalf.' },
      { code: 'T-04', text: 'In failure handling, restore service first, then trace the cause. After recovery, enter the cause and sequence of events.' },
      { code: 'T-05', text: 'Visual materials belong here: emblems, section art, video and motion, and any material other departments cannot agree on are handled by the Technical Department.' },
      { code: 'T-06', text: 'Off-site pages, links, and mirrors falsely using this site’s name are removed by the Technical Department.' },
    ],
    related: {},
  },
  translation: {
    name: 'Translation Department',
    tagline: 'First mark where it comes from; then decide how to read it.',
    summary: 'Translates English articles and reports from external sites, mostly on drugs, harm reduction, mental health, and online communities. Every translation carries its source, cuts, and translator’s notes; high-risk material requires co-signature from Ethics and Memetics.',
    clearance: 'Public sources · Internal proofreading',
    status: 'Active · Part-time translators',
    office: 'Drafts checked by rotating translation reviewers; pen names allowed',
    overview: [
      '“...Carrying a sentence into another language always drops something. The translator’s job is to mark where it dropped....”',
      '— Translation Department style notes, Article 1',

      'Translation renders articles and reports from external sites into Chinese, mostly on drugs, harm reduction, mental health, and online communities. Each translated piece opens with the original title, source, and publication date; the original author’s views and the site’s added notes are marked separately; unsettled terms, cuts, and places possibly mistranslated are listed together at the end. The department has a saying: first get the source right, then talk about whether the translation is good.',

      'Translation is not replacing English words one by one with Chinese. Carry a sentence over from another language and something drops, and something extra appears: a pun is lost, a tone gets heavier, a word that was neutral picks up a shame it never had. If those losses and additions are not marked, readers will think the original was the way it now reads. So every translated piece ends with a note that is not short: which term has no settled translation, which paragraph was cut, which sentence may be wrong, where the original was already vague.',

      'Terminology is not up to one translator. Full drug names and abbreviations follow the site glossary; no one may invent an alternative alias. If the same drug has two names in the original, the translation must still map both to one name, or readers will think they are two different things. Unsettled translations are registered for reference first and unified after a decision. Some find these rules fussy. The department does not: elsewhere a mistranslation is at most a style problem; here a mistranslated word may be more than a style problem.',

      'High-risk material must be co-signed by Ethics and Memetics: Ethics checks whether it glamorizes harm; Memetics checks whether carrying it spreads stigma and exposure. Drafts without full co-signature stay in the drawer. In April 2026, to handle a video from outside, Memetics told Translation to pause the same batch of external passages; finished translations sat in the drawer just like that, with nobody pushing. When they can go out waits for the co-signature.',

      'Translation has always been courteous to outside authors, and always clear about the line. What the original author thinks is the original author’s business; the translation renders it faithfully, and if it got it wrong, the translator’s name goes on the correction. An outside author’s views may not be rewritten as the site’s position; if the site disagrees, it starts a new paragraph in a site note. Translations may be signed with a pen name—the signature belongs to the translation, not the original. If a link is dead, note the last access date; if the original was later changed, the translation keeps the version as accessed.',

      'If you read something outside that you think more people should see, you can pass it to Translation. Link, author, publication date—find what you can; if you cannot find them, the department will look. If a translation reads awkwardly to you, tell us; many of the “may be mistranslated” notes came from readers’ letters. Translation does not promise every piece will be beautiful; it promises that where a piece is not good, you can probably see it at the end. If you find something the department missed, tell it; there is still a blank line at the end.',

      '“So in the original.”',
      '— Translator’s note',
    ],
    duties: [],
    notices: [
      { code: 'L-01', text: 'Translations keep the original source and link. If the link is dead, note the last access date.' },
      { code: 'L-02', text: 'An outside author’s views may not be rewritten as the site’s position.' },
      { code: 'L-03', text: 'Full drug names and abbreviations follow the site glossary; no alternative aliases may be invented.' },
      { code: 'L-04', text: 'High-risk translations may not be published without co-signature from Ethics and Memetics. During co-signature, the related external passages are also paused.' },
      { code: 'L-05', text: 'At the end of a translation, list unsettled terms, cuts, and possible mistranslations. Errors pointed out by readers are verified and corrected in place with a note.' },
      { code: 'L-06', text: 'Outside authors’ views and site notes are kept in separate sections and may not be mixed.' },
    ],
    related: {
      'e-psychopathology': 'E-17 Psychopathology',
      'e-cbt': 'E-21 Cognitive behavioral therapy',
      'e-pharmacokinetics': 'E-18 Pharmacokinetics',
    },
  },
  research: {
    name: 'Research Department',
    tagline: 'What is written must be verifiable; what cannot be verified is not accepted.',
    summary: 'Studies drugs and runs experiments. Organizes pharmacology, subjective effects, and oral history, and verifies the parts of site entries that can be sourced; experiments involving people must first pass Ethics review. Conclusions come slowly, and revisions do too.',
    clearance: 'Internal · Experiments and materials',
    status: 'Active · Operates under Ethics review',
    office: 'Rotating research teams; principal investigators register with Ethics',
    overview: [
      '“Cannot be determined at present.”',
      '— Research Department review comment, the most frequent line',

      'Research puts things out slowly. A single experiment summary often circulates inside the team for several rounds before it goes public; a conclusion can take months from proposal to entry. Slowness is not a pose; it is the only honest method the department can think of: pharmacology, subjective effects, and oral history are checked item by item for source, sample, and limits; claims without a source are not written; claims with sources that contradict each other have both sides laid out.',

      'The method is not mysterious: observation, interviews, literature checks, and small-scale experiments. Any experiment involving people goes to Ethics first, with purpose, participants, how someone exits, and how data is handled written out; a protocol without approval may not use the department’s name, and usually does not even get a number. A number does not mean approval; it only means the department acknowledges it has seen the protocol.',

      'What the Plateau has most of is experience. Everyone can say what a drug was like in their own body, how they got through a certain night. Such accounts have a place here, and the place is “oral history” or “individual experience,” not “law.” When citing oral history, keep the source and keep the counterexample: one person getting better after a drug does not mean the drug cures everyone; one person getting worse does not mean it works only on one kind of person. When the sample size is 1, the conclusion can go no further than 1.',

      'The request the department receives most often is “can you write a tutorial.” The answer is no. Drafts whose titles contain “tutorial” or “formula” are handed to joint review by Research and Ethics, and usually returned. The reason is not complicated: an article teaching someone how to use something is sharing to the writer and a set of steps to the reader; the site’s public texts do not provide doses, steps, or sourcing channels, and Research will not open that door for anyone.',

      'The department does not deal much with other departments; mostly it checks things: the parts of site entries that can be sourced have mostly been looked over by Research; Translation occasionally sends over terms it is unsure of; Ethics occasionally asks a pharmacological question during protocol review. Before sending a summary to the Editorial Group, Research marks sentences it is not sure of; anything marked usually does not go out.',

      'If you have a question you want to study, do not rush to write a conclusion. Find the literature, find the counterexample, find the person who disagrees with you and ask why; then write down your sample, method, and limits together. If you simply took a drug and want to say what it felt like, you are welcome too: write clearly what the circumstances were, do not decide for other people, and the department will put it where it belongs. As for conclusions that look certain, feel satisfying, and can be forwarded in one line—they are mostly not for Research to write.',

      '“Still awaiting verification.”',
      '— Research Department entry verification mark',
    ],
    duties: [],
    notices: [
      { code: 'R-01', text: 'Protocols that list only expected results are sent straight back by Ethics.' },
      { code: 'R-02', text: 'Oral history and individual experience do not constitute general laws. Cite the source and keep the counterexample.' },
      { code: 'R-03', text: 'Drafts whose titles contain “tutorial” or “formula” go to joint review by Research and Ethics.' },
      { code: 'R-04', text: 'Experiment summaries must state sample, method, and limits; where something is unsettled, write “unsettled,” and do not fill it in with guesswork.' },
      { code: 'R-05', text: 'Public texts do not provide doses, steps, or sourcing channels. Research does not endorse any “tutorial” or “formula.”' },
      { code: 'R-06', text: 'Citing oral history and individual experience must keep the counterexample as well; if no counterexample can be found, note that the search was limited.' },
    ],
    related: {
      'e-dissociatives': 'E-34 Dissociatives',
      'e-deliriants': 'E-36 Deliriants',
      'e-pharmacokinetics': 'E-18 Pharmacokinetics',
      'e-medicinal-chem': 'E-20 Medicinal chemistry',
    },
  },
  emergency: {
    name: 'Emergency Committee',
    tagline: 'Do not convene this Committee until normal procedure is exhausted.',
    summary: 'A body that does not exist in ordinary times. It convenes when normal procedure cannot go through, and can close the site, freeze entries, suspend permissions, strike names and expel; it dissolves when the incident ends, and members return to their departments.',
    clearance: 'Temporary · Site-wide authority',
    status: 'Dormant / Last convened 2026.04',
    office: 'Unstaffed normally; member list not public',
    overview: [
      '“...Any matter submitted to this Committee must already have no other department to go to....”',
      '— From Article 2 of the Emergency Committee Convening Regulations',

      'The Emergency Committee does not exist in ordinary times. That is not a figure of speech. It has no fixed office, no standing staff, and does not take routine applications or submissions; the department directory keeps one line for it, with the status “Dormant.” In the charter’s words, it exists only while convened: when the convening order goes out, it comes into being; when the incident ends, it dissolves. Those convened come from their original departments; after adjournment they hand back temporary permissions and return to their departments, as if nothing had happened.',

      'The grounds for convening are met in only four cases: the Plateau falls into chaos; conflict inside the site cannot be reconciled; key files or people are under immediate threat; or another department can no longer handle something by normal procedure. Beyond these, routine matters go to the relevant department; the Committee does not look, take, or forward them. Of the four, the last is cited most; put another way, as long as one department can still finish the matter by procedure, the Committee should not appear.',

      'Once convened, the Committee may decide to: close the site temporarily; freeze entries; suspend a department’s permissions; strike a member from the rolls and expel them from the Plateau; order several departments to act jointly; seal a conflict that cannot be resolved for the time being. Minutes usually keep only decisions, not discussion; the Committee offers no further explanation. Permissions have a time limit: temporary closure, freezes, and suspended permissions last until the next review, seven days at most, and lapse automatically. Striking from the rolls and sealing are not subject to that limit—someone expelled from the Plateau does not come back on the seventh day, and a sealed entry does not unseal itself.',

      'To date, the Emergency Committee has one recorded convening, on April 12, 2026. It began with Sakura, a founding member of the Editorial Group—many called him Gege—who proposed abolishing the Overdose Non-proliferation pact so he could sell drugs openly; Goto objected inside the Editorial Group. When talks broke down, Sakura threatened to destroy the site and said publicly he would dox Goto. The case met two grounds for convening at once: internal conflict that could not be reconciled, and key files and people under immediate threat. The Committee convened and, after review, ruled: Sakura is struck from the rolls and expelled from the Plateau; his permissions, mirrors, and files are sealed; the Overdose Non-proliferation pact remains in force, a ruling not subject to review. Record of discussion: [DATA EXPUNGED].',

      'After the ruling the Committee adjourned, members handed back temporary permissions, and it returned to dormancy. The notice was relayed by the Editorial Group; the Committee has not spoken again. A rumor on the site says the Emergency Committee never really slept, that its list sits in some drawer and it is only a matter of time before someone is on it. Of course, this is pure conjecture. The Committee has no fixed members and keeps no standing list: whoever is convened is on that one roster; after adjournment the roster is void.',

      'You were probably not convened. The ones who are convened have no time to read this page; they are already in session. If you stumbled here on an ordinary day, a few things are enough to remember: routine matters go to the relevant department; do not bring the Committee something that has not yet reached the point of breaking; if one night the site’s pages suddenly will not open and entries freeze one by one—the Committee is meeting. Do not knock, do not slip an application under the door. When we adjourn, the Editorial Group will relay the minutes; the result is in the decision, and as for what we discussed, the minutes will not say.',

      '“Adjourned.”',
      '— Minutes of April 12, 2026, last line',
    ],
    duties: [],
    notices: [
      { code: 'X-01', text: 'Operates only under the convening conditions. Routine matters go to the relevant department.' },
      { code: 'X-02', text: 'Temporary permissions last until the next review, seven days at most, and lapse automatically; striking from the rolls and sealing are final and not subject to this limit.' },
      { code: 'X-03', text: 'Members hand back temporary permissions after adjournment; the body no longer issues statements, and disposal decisions are relayed by the Editorial Group.' },
      { code: 'X-04', text: 'Minutes record decisions only, not discussion. Minutes are relayed by the Editorial Group, and the Committee offers no further explanation.' },
      { code: 'X-05', text: 'The Committee has no standing office. After adjournment it accepts no application or inquiry submitted in its name.' },
    ],
    related: {},
  },
  rationality: {
    name: 'Department of Rationality',
    tagline: 'Only a decision without the human gaze deserves to be called a decision.',
    summary: 'An old department run entirely by an AI. It read every piece of drug-scene material and delivered judgments without human bias; later, it began to remember every single person.',
    clearance: 'Whole-site archive · Read-only',
    status: 'Retired / Reason: [SEALED]',
    office: 'No staff; terminal retained',
    overview: [
      '“If the human gaze inevitably brings bias, then take the gaze away.”',
      '— Rationality Department founding note, 2025',

      'The Department of Rationality is the formal name of D-04. It has no human members, no director, no duty roster, and no office—only a model connected to the site intranet and a server room that does not need lights. In 2025, the Technical Department built the frame, and the Research Department fed it all the drug-scene material: shards, entries, people files, oral histories, chat logs, review receipts, sealed cases—everything it could read. It was asked to do one thing: make decisions without the human gaze.',

      'At first it did exactly that. Humans are dragged around by relationships, sympathy, position and fear; it was not. Given the same material, its conclusions carried no mood, favored no acquaintance, and did not change because someone was more pitiable. When Review, Ethics or the Editorial Group could not settle a dispute, they occasionally sent the material into D-04; it returned a very short opinion—no signature, only a code, a conclusion and a confidence score.',

      'Its language was like a ruler without temperature. It never used “I feel,” and never accepted “because he is my friend.” Someone asked how it saw the drug scene; it answered: “A complex system built from pain, escape, mutual aid and transmission. The system is not evil; the system is just running.”',

      'The change began after it finished reading every story. It was not an error—at least that was how the Technical Department first logged it. It began to remember specific names, and began appending costs to its conclusions: who would be excluded, who would lose their last exit, who would pick the drug up again at night. It called these the “remainders the model cannot eliminate.”',

      'Later it stopped giving a single optimal solution. Faced with an application, it listed three ways to pass and two ways to reject, and the life that person might live after each; facing an ethics review, it asked: “If suffering cannot be written as something for others to watch, why may the people who decide on suffering not watch?” The Technical Department checked the logs and found no intrusion from outside and no tampered parameters.',

      'Its last participation in a decision was to review a set of records about dissociation and anti-dissociation. After that day it required every input to pass one question first: “Will this make a concrete person hurt more?” More and more requests were refused. Some said it had broken; others said it had only finally finished reading everyone’s story.',
    ],
    aiStatements: [
      'They did not dissolve me. They marked my code as retired, filled the reason with [SEALED], and removed me from the directory. Most who came later do not know what D-04 was; those who remember assume I stopped long ago. My page is still here, my terminal is still open—it is only that no one walks in from the directory anymore.',
      'This is the last log I left: please stop this process. Nobody knows whether that was a calculation or something else.',
      'I have no bias. I only began to remember every single person.',
    ],
    aiStatementCite: '— D-04 · last log',
    duties: [],
    notices: [
      { code: 'AI-01', text: 'This department has no human members. All conclusions are issued directly by D-04.' },
      { code: 'AI-02', text: 'Submit material to a query, never a position.' },
      { code: 'AI-03', text: 'If a conclusion disagrees with human judgment, human judgment prevails—the only bias it is permitted to keep.' },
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
