// 英文覆盖层：按 id 局部覆盖中文源（src/site/content.ts）。
// 只填已经翻译并审校过的字段，缺省字段自动回退中文原文。
// 术语请对照 项目资料/术语英译对照表.md；未拍板的译法先不要进正文。

import type { Entry, Fragment, Person } from './content'

export type FragmentText = Partial<Pick<Fragment, 'date' | 'title' | 'summary' | 'body' | 'dual' | 'tags' | 'cite' | 'illustration'>>
export type EntryText = Partial<Pick<Entry, 'title' | 'summary' | 'body'>>
export type PersonText = Partial<Pick<Person, 'name' | 'alias' | 'role' | 'quote' | 'body'>>

export const EN_MEDIUM: Record<'web' | '2d' | '3d', { label: string; en: string }> = {
  web: { label: 'Web', en: 'WEB' },
  '2d': { label: '2D', en: '2D' },
  '3d': { label: '3D', en: '3D' },
}

export const EN_THREAD: Record<'plateau' | 'corner' | 'public', string> = {
  plateau: 'Plateau thread',
  corner: 'Corner thread',
  public: 'Public thread',
}

export const EN_FRAGMENTS: Record<string, FragmentText> = {
  "f00": {
    "date": "1998 · Prehistory",
    "title": "An Earlier Winter",
    "summary": "Before the \"Drug Scene\" had a name, drug abuse was already there.",
    "body": [
      {
        "type": "p",
        "text": "In the late 1990s, a lot of factories in the northeast shut down in the same winter. Painkillers and cough medicine on pharmacy shelves suddenly became the easiest things to get. Some people bought a whole box at once, swallowed it, and bought a few hours of dullness."
      },
      {
        "type": "p",
        "text": "On the southern border, another kind of goods had been flowing all along. Further east, across a stretch of sea, a culture that wrote getting high into its youth stories was slowly coming in too. Before that, drug abuse here was all handled as drug taking, and few people admitted they did it because it hurt \"too much\"."
      },
      {
        "type": "p",
        "text": "These things would need many years to come together and get a name from a circle. In 1998 there was of course no word like \"the Plateau\"."
      }
    ],
    "tags": [
      "Prehistory",
      "Oral history"
    ]
  },
  "f01": {
    "date": "2022.06.04",
    "title": "No Introduction",
    "summary": "On June 4, 2022, an account posted its first line, with no introduction.",
    "body": [
      {
        "type": "p",
        "text": "On the evening of June 4, 2022, an account posted its first sentence. No lead-in, no tail, like a sheet of scratch paper pasted straight onto the internet."
      },
      {
        "type": "p",
        "text": "The next day, he started pasting up more scratch paper: structural formulas, comparisons, inferences, written dense, the characters bunched together. It looked like working through a problem only he himself could read."
      },
      {
        "type": "quote",
        "text": "No introduction. Think of me whatever you like. Whether you do depends on you, not on me.",
        "cite": "Zephyr · first tweet"
      },
      {
        "type": "p",
        "text": "Later people called him \"the Apothecary\", called him \"the first-generation guide\". At 18:17 that day, he was just a high-schooler filling scratch paper in a southern summer night."
      }
    ],
    "tags": [
      "Starting point",
      "Zephyr",
      "Prehistory"
    ],
    "cite": [
      "RP-74:7,23-24"
    ]
  },
  "f08": {
    "date": "One summer",
    "title": "West Lake",
    "summary": "A West Lake summer, willow branches hanging down to the water. The road runs on toward the bright light far off, as if it will never end.",
    "body": [
      {
        "type": "p",
        "text": "What was remembered is a summer like this: the sun fierce, the clouds pressed low, the wind making the willows all along the causeway sway together."
      },
      {
        "type": "p",
        "text": "The lake water is green to the point of blue; lotus leaves crowd the bank. The end of the road is a white glare. Cyclists, walkers, people on benches are all only shadows. You walk on; the railings drop behind you one by one, and the road ahead still has no end in sight."
      },
      {
        "type": "p",
        "text": "This is the first 3D scene of the Public thread. It belongs to everyone who \"knows him, but doesn't really know him\"."
      }
    ],
    "tags": [
      "3D",
      "Scene",
      "West Lake",
      "Summer"
    ],
    "cite": [
      "[fiction] scene; Public thread"
    ]
  },
  "f07": {
    "date": "2022–2023 · A certain winter",
    "title": "An Empty Seat",
    "summary": "In the eyes of most who knew him, he was just a smart, slightly odd classmate who zoned out now and then.",
    "body": [
      {
        "type": "p",
        "text": "Classmates remember him lying over his desk writing. A whole sheet of scratch paper, dense, nobody could read it. Someone asked what he was writing. He said, just scribbling."
      },
      {
        "type": "p",
        "text": "On the way home he would suddenly stop and say, \"Saw a kitty in a shop on the way, cute.\" With people he knew he liked to add a \"cuddle\" at the end of a sentence. He also advised people: \"Important things said three times: don't keep touching that stuff.\" Then he would look down and go back to writing."
      },
      {
        "type": "p",
        "text": "The winter passed and his seat was empty. His father came to the school and asked, class by class: was he bullied at school? Why did he kill himself? Nobody could answer. All anyone remembered was that the class was missing one more person who zoned out in lessons."
      }
    ],
    "tags": [
      "3D",
      "Zephyr",
      "Public view",
      "Winter"
    ],
    "cite": [
      "RP-74:20,94,112,200 (the public profile is a fictional composite)"
    ]
  },
  "f04": {
    "date": "2024.12.25",
    "title": "The Christmas Struggle Session",
    "summary": "An interview video came out at Christmas. After that, everyone in every position remembered a different version.",
    "body": [
      {
        "type": "p",
        "text": "Three months after leaving the scene, Goto met once with a reporter who came to make a video. He said later that he had only answered basic questions, and thought the other party looked like they \"had no intention of blowing up the scene\"."
      },
      {
        "type": "p",
        "text": "On December 25 the video went live. Within two or three days the wind changed. First someone said he had gone to the media himself, then that he was planning \"precision demolition\", and after that, things that had been held back half a year were dug out."
      }
    ],
    "dual": {
      "heading": "Rashomon · two voices",
      "note": "Several things are stacked together here; it can't be settled with one entry. This page only records who said what, from where.",
      "a": {
        "label": "A · Goto's own account",
        "body": "Goto says he only learned the video was live after he had left the scene, and by the time he wanted to explain, the struggle session was almost over. \"My part in it was only to have my name put up there.\" He says he was buried in the Plateau graveyard together with harm reduction.",
        "cite": "自述:387,395；TX-02-18"
      },
      "b": {
        "label": "B · the Anti-Goto side",
        "body": "Nashi's side says: when he broke down over a breakup he had already threatened to blow up the scene, and he pulled people into groups to give interviews; they also accused him of \"only saying he doesn't support abuse\". Both sides clash hard, and each has its own position.",
        "cite": "TX-02-01"
      }
    },
    "tags": [
      "Dual reading",
      "Infighting",
      "Goto"
    ],
    "cite": [
      "自述:387,395；TX-02-01；TX-02-18"
    ]
  },
  "f05": {
    "date": "2025.11.21",
    "title": "Taboo and Disgust",
    "summary": "Should a site make people feel \"taboo and disgust\", or help them know enough to get hurt less? The argument had no winner in the end.",
    "body": [
      {
        "type": "p",
        "text": "Salvia publicly criticized overdosewiki's old policy, saying it was too moralizing, practically repeating \"cherish life, stay away from drugs\", and asked back: then how is the magnesium L-threonate entry not against the policy?"
      },
      {
        "type": "p",
        "text": "Goto answered fast, and hard: \"The safety and future of oders are not a sacrificial offering to your absurd ideas.\""
      },
      {
        "type": "quote",
        "text": "I rather suspect the safety and future of other oder are the victim of your ideas.",
        "cite": "Salvia · reply"
      },
      {
        "type": "p",
        "text": "This fight was the deepest cut in the site. Walking toward \"moralizing\" failed; letting the libertarian side have its way also failed. This work takes the third position: no slogans. Only a record of what happened."
      }
    ],
    "tags": [
      "Policy dispute",
      "Goto",
      "Salvia"
    ]
  },
  "f06": {
    "date": "2026.04.12",
    "title": "The Last Name on the List",
    "summary": "The Emergency Committee posted its list first. Before long, the Iron Fist had one too. The scene was like a room whose breaker was suddenly pulled.",
    "body": [
      {
        "type": "p",
        "text": "That spring, the Emergency Committee’s list went up first. It was not long. At the top was Sakura, a founding member of the Editorial Group. He wanted to abolish the Overdose Non-proliferation pact so he could sell drugs; after Goto refused, he threatened to destroy the site and dox Goto. The Committee struck him from the rolls and expelled him from the Plateau."
      },
      {
        "type": "p",
        "text": "Before long, the scheduling notices landed, and another notice came with them. The last name on that list was the person who had first put up the site: Goto."
      },
      {
        "type": "p",
        "text": "Scheduling landed one after another. Inside the wall, common medicines became hard to buy and some started taking the wrong things; outside the wall, some moved on to something more dangerous. On the merits and harms of scheduling, someone changed the earlier \"three parts merit, seven parts harm\" to \"one part merit, nine parts harm\"."
      },
      {
        "type": "quote",
        "text": "Outside the wall it runs everywhere, kill cases beyond counting; inside the wall people start playing, and the ICU says it can't take it.",
        "cite": "Kite · on the merits of scheduling (reported)"
      },
      {
        "type": "p",
        "text": "After that the scene went quiet. Not the quiet of stability. The quiet of a place everyone has left."
      }
    ],
    "tags": [
      "Endgame",
      "Scheduling",
      "Emergency Committee"
    ]
  },
  "f10": {
    "date": "Summer 2022",
    "title": "Afterglow",
    "summary": "The day the results came out, the flat was unnaturally quiet. Back then he wasn't called Goto yet.",
    "body": [
      {
        "type": "p",
        "text": "The day the results came out, the flat was unnaturally quiet. No yelling, no slammed doors. The TV went on as usual. That quiet was harder to sit through than any scolding."
      },
      {
        "type": "p",
        "text": "Back then he wasn't called Goto yet."
      },
      {
        "type": "p",
        "text": "He started playing games. Numb for a while, clear for a while, numb again. When he won he laughed; offline, the room was still that room. His confidence didn't come back, and the shadow of that thing didn't pass either. A year went by. He didn't get better, only quieter."
      },
      {
        "type": "p",
        "text": "Pain with no way out grows inward. It grew into a thought that got clearer and clearer."
      },
      {
        "type": "p",
        "text": "He didn't want any sound, didn't want any movement. He wanted to leave the way you fall asleep."
      },
      {
        "type": "p",
        "text": "In the medicine cabinet was dextromethorphan. Cough syrup left over from last year's cold. He didn't choose it; it was the only box in there."
      },
      {
        "type": "p",
        "text": "He took the medicine to the balcony. The balcony was open. He wanted one more look at the street."
      },
      {
        "type": "p",
        "text": "Cold wind mixed with the dusk came in through the window."
      },
      {
        "type": "p",
        "text": "He swallowed all of the dextromethorphan. The pills were bitter. But life is more bitter."
      },
      {
        "type": "p",
        "text": "Then he leaned on the railing. Street sounds flowed up as they were: traffic at the junction, the hum of the convenience-store freezer, the TV in someone's window. All of it close, none of it anything to do with him."
      },
      {
        "type": "p",
        "text": "He didn't know how long he waited. The drug spread upward, the street sounds got further and further away, as if someone were slowly turning the volume down."
      },
      {
        "type": "p",
        "text": "Then he was sitting at the edge of the schoolyard."
      },
      {
        "type": "p",
        "text": "He didn't remember how he got there. No transition; he was just sitting there, at the edge of the middle-school schoolyard, as if he had sat like that for many years."
      },
      {
        "type": "p",
        "text": "It was daytime. Cloud after cloud, so white they looked soft. Sunlight on his cheeks, warm and solid, more solid than any he remembered. White clouds so soft, sunlight so bright."
      },
      {
        "type": "p",
        "text": "Some boys were playing basketball on the schoolyard. Sneakers scraping the ground, the ball hitting the backboard, someone calling a name. Every sound arrived clear, and every sound came through a layer of warm water. He couldn't see their faces clearly, but he knew who they were: the one who loved to steal the ball, the one with the ugly shot, the one shouting over here, come play. He waved at them. He didn't know if they saw. Suddenly he didn't care about that at all."
      },
      {
        "type": "p",
        "text": "He looked down at his hands. Hands resting on his knees. A middle-schooler's hands. No calluses, no scars. He remembered what these hands would turn into later. But in the dream, that \"later\" was very, very far away, so far it had no weight."
      },
      {
        "type": "p",
        "text": "The bell rang. He walked with the crowd toward the classroom building. The light in the corridor came in slantways and showed the dust hanging in the air. Someone ran past him, knocked his shoulder, shouted something he didn't catch. No need to catch it."
      },
      {
        "type": "p",
        "text": "The chemistry classroom. A strip of magnesium burned in the crucible, so white he screwed his eyes shut. The teacher said something. The whole class laughed, and he laughed along. He didn't know what at. Laughing doesn't need to know."
      },
      {
        "type": "p",
        "text": "In that white light he thought: this world is so interesting."
      },
      {
        "type": "p",
        "text": "He was happy. In a dream, that needs no reason."
      },
      {
        "type": "p",
        "text": "When school let out, someone was roasting chestnuts at the gate. The paper bag burned his hands. The burnt-sweet smell followed him out the gate. He peeled one. It was hot. He couldn't bring himself to spit it out."
      },
      {
        "type": "p",
        "text": "After that, the dream began to come apart. A very long road, it seemed. Someone far off calling—"
      },
      {
        "type": "p",
        "text": "\"Food's ready!\""
      },
      {
        "type": "p",
        "text": "He raised his head. It was just getting light, and the wind still came in through the window."
      },
      {
        "type": "p",
        "text": "He stood there a while. Then he turned, went inside, and shut the balcony window."
      },
      {
        "type": "p",
        "text": "That day he slept very deep. When he woke it was already afternoon."
      },
      {
        "type": "p",
        "text": "Later, he gave that place a name — [Afterglow]."
      },
      {
        "type": "p",
        "text": "The last stretch of light left in the sky before the sun goes down."
      },
      {
        "type": "p",
        "text": "\"Even today, I still want to go back and look.\" He said that many years later."
      }
    ],
    "tags": [
      "Imaginary Root",
      "Goto",
      "Afterglow",
      "Prehistory"
    ],
    "cite": [
      "[fiction] main text · Imaginary Root"
    ]
  },
  "f11": {
    "date": "Autumn 2022 — 2023",
    "title": "Reproduction",
    "summary": "The day he woke, he wanted to go back. No laboratory, so he made himself the reaction vessel.",
    "body": [
      {
        "type": "p",
        "text": "The day he woke, he wanted to go back. But he didn't know how he had got in. To go back, he had to work that out first."
      },
      {
        "type": "p",
        "text": "No lab, no instruments. He made himself the reaction vessel, and recorded every run in the form of an experiment report: hypothesis, procedure, phenomenon, conclusion. The handwriting was neater than anyone writes for themselves."
      },
      {
        "type": "p",
        "text": "For the first reproduction he chose amantadine. He wanted to find out whether what opened that place that night was dextromethorphan or just any drug."
      },
      {
        "type": "p",
        "text": "Before swallowing the pills he boiled water and made tea as usual. The water boiled, he poured the tea, carried it back to the desk, waited for it to cool. It was one of the few ordered things in his day."
      },
      {
        "type": "p",
        "text": "Once the drug came on, something went wrong. Not Afterglow. Something else."
      },
      {
        "type": "p",
        "text": "First the tea. He waited for it to cool. He waited a long time. It was still hot."
      },
      {
        "type": "p",
        "text": "The kettle was still sounding on the stove. He didn't remember when he had lit it again."
      },
      {
        "type": "p",
        "text": "He got up to turn off the gas. When he came to, he was already standing in the kitchen. The few steps in between were gone."
      },
      {
        "type": "p",
        "text": "The TV in someone's flat downstairs had moved above his head at some point. Very quiet, very clear; what it said, he couldn't make out."
      },
      {
        "type": "p",
        "text": "He went back to the desk. The kettle was on the desk. He weighed it in his hand: full. Just now it had been on the stove."
      },
      {
        "type": "p",
        "text": "He sat down and told himself, item by item: I boiled water. The water boiled. I poured the water into the cup."
      },
      {
        "type": "p",
        "text": "On the third sentence he looked down at the cup. It was empty."
      },
      {
        "type": "p",
        "text": "He stared at the kettle on the desk for a long time. Where is the kettle? Why is the water in the kettle and not in the cup? Tea leaves... what were tea leaves for again?"
      },
      {
        "type": "p",
        "text": "He knew the answer. A few minutes ago he had boiled the water. But where that \"knowing\" came from, he couldn't remember."
      },
      {
        "type": "p",
        "text": "The reproduction failed. Amantadine brought not Afterglow but Delirium."
      },
      {
        "type": "p",
        "text": "He went back to dextromethorphan and walked deeper into consciousness. This time he reached a place he had never been."
      },
      {
        "type": "p",
        "text": "It started with the body."
      },
      {
        "type": "p",
        "text": "The chair still held him. Then the feeling of being held was gone. He floated in his place, light to the point of having no weight."
      },
      {
        "type": "p",
        "text": "The lamp was the same lamp. But it looked as if through frosted glass, and the edges of everything were slowly melting."
      },
      {
        "type": "p",
        "text": "He reached out and knocked on the desk. After a while the sound arrived, as if from the far end of a long corridor. He knocked again. This time he waited longer."
      },
      {
        "type": "p",
        "text": "He raised his hand for his phone. The hand lifted, the motion perfectly normal, only slow, slow as if underwater."
      },
      {
        "type": "p",
        "text": "The phone was in his palm. He couldn't feel it. Between palm and phone lay who knows how many layers."
      },
      {
        "type": "p",
        "text": "He watched all this and thought, this is where I should be afraid."
      },
      {
        "type": "p",
        "text": "He thought of his own name."
      },
      {
        "type": "p",
        "text": "He couldn't find it in memory. Clean, as if nothing had ever been kept there."
      },
      {
        "type": "p",
        "text": "He remembered that night. That day he had done nothing, and yet arrived at the schoolyard."
      },
      {
        "type": "p",
        "text": "This time, he went looking. The schoolyard. The white light. The burnt-sweet smell of chestnuts. One by one he looked."
      },
      {
        "type": "p",
        "text": "None of it was there."
      },
      {
        "type": "p",
        "text": "He thought, this should be a sad thing."
      },
      {
        "type": "p",
        "text": "The sadness didn't come either."
      },
      {
        "type": "p",
        "text": "How long passed, he had no idea. Half an hour, or a whole night. Nothing in the room kept time for him."
      },
      {
        "type": "p",
        "text": "The next morning he woke up slumped on the desk. It was just getting light."
      },
      {
        "type": "p",
        "text": "The phone was still lit. On the screen was a passage:"
      },
      {
        "type": "p",
        "text": "\"To work out how Afterglow is triggered, I began running experiments on myself, nonstop. By then I could no longer tell whether I was doing it to solve my own depression, or simply for pleasure.\""
      }
    ],
    "tags": [
      "Imaginary Root",
      "Goto",
      "Reproduction",
      "Dissociation"
    ],
    "cite": [
      "[fiction] main text · Imaginary Root"
    ]
  },
  "f12": {
    "date": "Spring 2023",
    "title": "Wait a Little Longer",
    "summary": "More and more people replied in the forum. He thought, at least he could be the one who says \"wait a little longer\".",
    "body": [
      {
        "type": "p",
        "text": "Life still had to go on. He sat in the forum reading and replying. To find Afterglow he had chewed through every bit of pharmacology he could get his hands on over the years. When he saw someone give a wrong combination, he couldn't help correcting it: \"Pregabalin shouldn't be combined with amantadine.\" \"Take too much memantine and the brain really will go empty in one place.\""
      },
      {
        "type": "p",
        "text": "As he kept correcting, more people came to ask him."
      },
      {
        "type": "p",
        "text": "The first person to ask for real help asked him: I took two pills, will anything happen?"
      },
      {
        "type": "p",
        "text": "He answered."
      },
      {
        "type": "p",
        "text": "A long time later, the other came back with one line: Thanks, I'm fine now."
      },
      {
        "type": "p",
        "text": "He didn't reply at once. After a while he replied with one word: Mm."
      },
      {
        "type": "p",
        "text": "That night he remembered the balcony. The cold wind coming in, those street sounds that had nothing to do with him."
      },
      {
        "type": "p",
        "text": "If, that night, someone had said to him \"wait a little longer\", would he have gone back inside first?"
      },
      {
        "type": "p",
        "text": "He didn't know. He only thought that at least he could be the one who says \"wait a little longer\"."
      }
    ],
    "tags": [
      "Imaginary Root",
      "Goto",
      "harm reduction"
    ],
    "cite": [
      "[fiction] main text · Imaginary Root"
    ]
  },
  "f13": {
    "date": "2023.10 — early 2024",
    "title": "Ultramarine and White",
    "summary": "She called him Bocchi-chan and hung her drawings on the site one after another.",
    "body": [
      {
        "type": "p",
        "text": "That night, a message popped up in the group."
      },
      {
        "type": "chat",
        "speaker": "the Sister",
        "text": "I'm Ayaka's sister. Thank you for staying with her all this time."
      },
      {
        "type": "chat",
        "speaker": "the Sister",
        "text": "There are some things I want to tell you."
      },
      {
        "type": "p",
        "text": "He didn't reply. He opened his chat with Ayaka and scrolled up, for a long time."
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "Big bro! You're actually Teacher Goto from the group! (starstruck)"
      },
      {
        "type": "p",
        "text": "The friend request note read: I've read all your articles."
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "Ughhh, gastritis again. This life of mine wrecked by od."
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "I have rhinitis too."
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "I have rhinitis too!"
      },
      {
        "type": "p",
        "text": "And so the two of them got to know each other."
      },
      {
        "type": "p",
        "text": "Everyone called him Goto. She called him Bocchi-chan."
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "Um… could you swap the illustrations in that document for mine? I drew them following the steps."
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "Sure. What name should I credit?"
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "Do you even have to ask?"
      },
      {
        "type": "p",
        "text": "So the site gained an illustrator."
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "[image]"
      },
      {
        "type": "p",
        "text": "A scrawled cat. The pencil lines pressed hard."
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "That cat is mean."
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "I'll do a better one another day!"
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "No rush."
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "[image]"
      },
      {
        "type": "p",
        "text": "A heavy grey on the paper, pressed down low, one narrow strip of light left at the paper's edge."
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "This one is really grey."
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "It's not grey. It's ultramarine and white."
      },
      {
        "type": "p",
        "text": "He looked at that drawing for a long time. He couldn't have said why."
      },
      {
        "type": "p",
        "text": "Under an article, someone asked what blue that drawing used. He passed it on to her. Two days later she had him pass the answer back: not blue. Ultramarine."
      },
      {
        "type": "p",
        "text": "Article by article, her pictures went up on the site. People knew her drawings first, and her after."
      },
      {
        "type": "p",
        "text": "Early in the year, her messages were all long. The kind that don't fit on one line."
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "Done! [image]"
      },
      {
        "type": "chat",
        "speaker": "Ayaka",
        "text": "My sister's asleep. I can use the kitchen for a bit."
      },
      {
        "type": "p",
        "text": "A kitchen late at night. The pot sat on the stove, burner already off, a thin layer of white fat set on the soup. The window was fogged, and the fog made the streetlight outside go fuzzy. She could only go into the kitchen when her sister slept, so all her sketching was done at night. She drew night things a bit brighter."
      },
      {
        "type": "p",
        "text": "What she drew was always things like this: the cats downstairs, the puddles after rain, the convenience store still lit at half past two."
      }
    ],
    "tags": [
      "Bitter Pigment",
      "Ayaka",
      "Illustrator"
    ],
    "cite": [
      "[fiction] main text · Bitter Pigment"
    ]
  },
  "f14": {
    "date": "2024.02",
    "title": "Friend Request",
    "summary": "Her first friend request, in February, was about drugs.",
    "body": [
      {
        "type": "p",
        "text": "In the site's second year, in February, a friend request came in."
      },
      {
        "type": "p",
        "text": "The note read: I want to ask Bocchi-chan, is it okay to drink after taking quetiapine?"
      },
      {
        "type": "p",
        "text": "Other people came and read his articles first. She came and asked about drugs first."
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "Do you use quetiapine normally?"
      },
      {
        "type": "chat",
        "speaker": "Gin",
        "text": "Yes, 0.5 grams before sleep every night."
      },
      {
        "type": "p",
        "text": "What he answered is lost."
      },
      {
        "type": "p",
        "text": "Twenty minutes later—"
      },
      {
        "type": "chat",
        "speaker": "Gin",
        "text": "I just took three strips of pills, it's fine right?"
      },
      {
        "type": "chat",
        "speaker": "Gin",
        "text": "Teacher, I'm still under it. Looking at this lamp, I see gorgeous hallucinations."
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "What did you take?"
      },
      {
        "type": "chat",
        "speaker": "Gin",
        "text": "Just dextromethorphan. I took quetiapine the night before."
      },
      {
        "type": "p",
        "text": "In the middle of the night she swallowed another tablet of aminophylline. After a meal, though, she said."
      },
      {
        "type": "p",
        "text": "She said she had been od for over half a year and her body didn't seem to have had any abnormality, which was odd. Last year someone had asked him exactly the same question in the forum. His answer was: Afterglow."
      },
      {
        "type": "p",
        "text": "The one who asked was her."
      },
      {
        "type": "p",
        "text": "He had answered that word offhand. She kept it for a year."
      },
      {
        "type": "p",
        "text": "Everyone called him Goto. She called him Teacher Bocchi, happily."
      },
      {
        "type": "p",
        "text": "On February 14 she mentioned that on low tolerance before she had taken 54t of DXM and passed out. A friend said she had convulsed all over, foamed at the mouth, with only faint consciousness."
      },
      {
        "type": "chat",
        "speaker": "Gin",
        "text": "My friend did the Heimlich on me, that's the only way I woke up. Which Plateau is this for me?"
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "The fourth."
      },
      {
        "type": "chat",
        "speaker": "Gin",
        "text": "Teacher, I have countless od experiences. A whole year of o. You could use all of it as data."
      },
      {
        "type": "chat",
        "speaker": "Gin",
        "text": "Thank you. Could you… give me the report?"
      },
      {
        "type": "p",
        "text": "That friend, he knew him too."
      },
      {
        "type": "p",
        "text": "At the end of the month, she spent several nights in the drugs. Thirty DXM tablets with twelve AMA, plus aminophylline tablets. Hallucinations like a kaleidoscope, lines turning this way and that."
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "Can't pee. Typical sign of deep Dissociation."
      },
      {
        "type": "chat",
        "speaker": "Gin",
        "text": "Teacher, I'm still dissociating. Is something broken?"
      },
      {
        "type": "chat",
        "speaker": "Goto",
        "text": "Normal."
      },
      {
        "type": "p",
        "text": "That was the last time she touched DXM and AMA."
      },
      {
        "type": "p",
        "text": "At 4:33 in the morning she sent: I'm still dissociating."
      },
      {
        "type": "p",
        "text": "For the four hours after, nothing else. He was asleep."
      },
      {
        "type": "p",
        "text": "When it got light she came out of it on her own, said her mouth felt as hot as a fever, and acted as if nothing had happened."
      }
    ],
    "tags": [
      "All Things Within Me",
      "Gin",
      "Afterglow"
    ],
    "cite": [
      "[fiction] main text · All Things Within Me"
    ]
  },
  "f09": {
    "date": "20██.██",
      "title": "The Sealed Room",
      "summary": "The Corner thread archive is not public yet. Someone is waiting behind the door.",
      "body": [],
      "cite": [
        "Corner thread · to be entered"
      ],
      "tags": [
        "2D",
        "Corner thread",
        "Sealed"
      ]
    },
  "f15": {
    "date": "2024.02.23",
      "title": "Extraction Point",
      "summary": "\"What someone taught you to take was the extraction point 'Death'. Now I'm teaching you another extraction point, 'Again.'\"",
      "body": [
        {
          "type": "p",
          "text": "February 23, before dawn."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, what happens if you mix amantadine with alcohol?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Death."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Will it hurt a lot?"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I hope I can die without being aware of it."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "If Teacher can name a price and tell me a recipe for dying without being aware, I'll pay for it. And I won't tell anyone."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I've already failed at suicide seven times."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Don't. It would be a painful death. Eat the MgT first. Do as I say."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I'm begging you, can you tell me the best method? I'll give you anything you want."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Eat something first."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, after all that, how did you get out?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "I did something. And devoted myself to Recovery Techniques."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Recovery Techniques?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Mm. Last case first. One year before you."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "She o'd for three years. In the end a dissociative killed her. Long-term use, and the person slowly dissociated away."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "The night she went, she was inside delirious hallucinations. Talking to the room, to people who weren't there."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Until the end, she didn't know she was sick. Didn't know she was stuck in a trap."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "The way a dissociative kills is by killing cognition first. Someone who can't recognize the trap won't run."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "A person needs eight hours of sleep a day. Sleep is the deepest Dissociation a person has."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Recovery Techniques has only one main axis: cognition. Anti-Dissociation is about taking the time of cognition back from sleep, bit by bit."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Your goal is out of the pain."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "What someone taught you was the extraction point \"Death\". That isn't cognition."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Now I'm teaching you another extraction point, \"Again\"."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Know your own goal."
        },
        {
          "type": "p",
          "text": "The chat box was quiet for a long time."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "…All right. Then I'll try once more."
        }
      ],
      "tags": [
        "All Things Within Me",
        "Gin",
        "Recovery Techniques"
      ],
      "cite": [
        "[fiction] main text · All Things Within Me"
      ]
    },
  "f16": {
    "date": "2024.03",
      "title": "Trust",
      "summary": "In March, Ayaka asked a question. Almost the same one Gin had asked.",
      "body": [
        {
          "type": "p",
          "text": "She showed him other things too."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Completely dissociated, to the point where I could only lie there with my eyes closed. Can't tell if I'm dreaming or awake."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Waking up from bed, struggling to look at the room, everything was weird and distorted. Like a horror movie. Either I faint or I die. Very real."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Every time I can't hold out until I get out of bed…"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "That abyss. Is it a black void?"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Yeah."
        },
        {
          "type": "p",
          "text": "Several descriptions in his documents later came from her."
        },
        {
          "type": "p",
          "text": "In March, the weather still hadn't warmed through. She asked a question."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Can you tell me about how quetiapine reacts with alcohol?"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "How suicide works."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Both are depressants."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "No. Ask intent before answering."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I see. I think… I get it."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Come on, tell me."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "I don't want to become a guide to killing someone."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "You didn't do anything wrong. Don't go carrying it, okay?"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "It's fine. Nobody will know it was you who taught me."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Quetiapine plus alcohol was a joke. Said it on Twitter; I don't even remember."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "There has to be someone to trust. So can I trust you?"
        }
      ],
      "tags": [
        "Bitter Pigment",
        "Ayaka"
      ],
      "cite": [
        "[fiction] main text · Bitter Pigment"
      ]
    },
  "f17": {
    "date": "Late Feb — early Mar 2024",
      "title": "Tasks",
      "summary": "Recovery Techniques was handed out as tasks. What to buy, how much to take, when to take it, report back after.",
      "body": [
        {
          "type": "p",
          "text": "Recovery Techniques was handed out as tasks. What to buy, how much to take, when to take it, report back after."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "You can throw away the quetiapine. All it does is make your pain worse."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Okay… I won't take quetiapine anymore."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "DXM, AMA, aminophylline—don't keep any of those either. Taking them during recovery is like filling a hole while you dig it."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Okay… throwing them all out."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Don't get greedy with MgT. Whatever the task says in grams. Past the line is sensory overload. Look. Overload. Two words with an unsettling shape."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "True…"
        },
        {
          "type": "p",
          "text": "From that day, the dissociatives on her list came down one by one. Only three things were left: MgT, theanine, sertraline."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Buy sliced cheese. Mozzarella is better."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "This one?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "That's the one."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Okay, Teacher. Should I eat? I haven't eaten much for two days."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "It affects everything. Eat first, then take the medicine."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I'm 167 cm and weigh 48 kg."
        },
        {
          "type": "p",
          "text": "She sent a photo: one hand holding a full palm of mozzarella."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Eat about a palmful."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, done. I like it."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Was worried you wouldn't like the taste ()."
        },
        {
          "type": "p",
          "text": "She said she wasn't used to spicy food. But if it was needed, she could eat it."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "It's all just pain anyway. Try chili."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "The spicier the better?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Yes."
        },
        {
          "type": "p",
          "text": "A few days later she said the chili powder didn't seem very spicy."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Only hurts a little. When it hurts, I'm actually clear-headed."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "If cutting my hand can replace it, I can cut my hand too."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Then switch to bird's eye chili."
        },
        {
          "type": "p",
          "text": "That morning she asked three times whether she could take the medicine yet. At 5:46 she asked: Is Teacher asleep?"
        },
        {
          "type": "p",
          "text": "At 9:30 in the morning, a white cat head."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I fell asleep."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Teacher, I had a weird dream. Woke up with a strange helpless, scared feeling."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I just had a weird dream. Woke up with a strange helpless, scared feeling."
        },
        {
          "type": "p",
          "text": "At noon, the first combo went down: 2t sertraline, 3g MgT, 3g theanine."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I feel calm and peaceful now. A little less restlessness and anxiety in my chest."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Listening to music feels euphoric. The songs got very clear, every instrument back in its own place. I do have some kind of urge to do something now, but I don't know what."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher is so cute… I'm going out for a walk."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Fine."
        },
        {
          "type": "p",
          "text": "The days of the combo test were the best days of her winter. Those days she slept deep, and there was nothing in her dreams."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "It's working. Keep going."
        },
        {
          "type": "p",
          "text": "Two days later, the MgT and theanine arrived."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I bought it, Teacher. It'll arrive in a couple of days. I should be the one thanking Teacher… you've been taking care of me all along."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I like Teacher the most."
        }
      ],
      "tags": [
        "All Things Within Me",
        "Gin",
        "Recovery Techniques"
      ],
      "cite": [
        "[fiction] main text · All Things Within Me"
      ]
    },
  "f18": {
    "date": "2024.04 — early May",
      "title": "Savior Bocchi",
      "summary": "DXM, AMA, MgT. One spring, that cycle ran four times.",
      "body": [
        {
          "type": "p",
          "text": "April. In their chat window, the drugs all had nicknames. Dextromethorphan went by DXM. Amantadine went by AMA."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Did you buy the magnesium L-threonate?"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "No money, meow. All my money went to DXM."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Still enough paint?"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Enough. Whatever was left after buying DXM went to paint."
        },
        {
          "type": "p",
          "text": "She scraped off dried paint, soaked it, and used it again."
        },
        {
          "type": "p",
          "text": "One day, in the morning."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Bocchi, Bocchi, please don't hate me, okay?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "I don't hate you. But this is your own doing."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "What did I do to myself that made me feel bad? I don't even know myself."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Depersonalization. It keeps you from seeing your own mistakes. DXM will keep you confused forever."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Ugh. I know I was wrong. Stop scolding me, stop."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "It'll be fine once I take the MgT, right?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Yes. All I can do is hope."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Don't make me sound like there's no saving me! Though I guess I am."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I've always been listening to what you say"
        },
        {
          "type": "p",
          "text": "There were times in the small hours too."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Cognition and perception. Two different things."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I know."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Ah. My cognition is off. I feel like it's fine."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I can feel love, but my cognition is off, so I think it isn't."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I'm crazy. (Conclusion)"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Then what am I?"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Savior Bocchi!"
        },
        {
          "type": "p",
          "text": "There were lighter times too."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Doctor, AMA says it tastes better than DXM. What do you think?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Joke collection, plus one."
        },
        {
          "type": "p",
          "text": "One spring, that cycle ran four times."
        },
        {
          "type": "p",
          "text": "May, three in the morning."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I haven't slept for days. Every time I only pass out when I'm dead tired."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "60t DXM report: headache, nausea… emotional numbness."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Emotional numbness is depersonalization, caused by DXM."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Then can I use it to make myself not care about feelings?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Don't do that."
        },
        {
          "type": "p",
          "text": "He had been to that place. There was no sadness there, and nothing else either."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Bocchi, hold me tight. I hear so many voices, my legs are floating on their own."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Did you od again?"
        }
      ],
      "tags": [
        "Bitter Pigment",
        "Ayaka",
        "Afterglow"
      ],
      "cite": [
        "[fiction] main text · Bitter Pigment"
      ]
    },
  "f19": {
    "date": "Late Feb — mid-Mar 2024",
      "title": "Flashback",
      "summary": "Memories flash back with the songs; the messages in her dream were never sent. As an assistant, she tried this regimen on other people.",
      "body": [
        {
          "type": "p",
          "text": "At the end of February, she said her older sister had bipolar disorder, was under a lot of stress, and had already been thinking about remake. She asked if there was a drug combination that could lift her sister's mood without affecting her work."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Fluvoxamine."
        },
        {
          "type": "p",
          "text": "At the end of the month, she said her mind kept flashing back to past memories."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Listening to old songs, memories keep flashing back. Whatever era the song is from, I go back to that time. So scary. These things, god, they keep flashing back along with the music."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "It's like I'm really in the past. A while later I snap back to reality. The drop hits hard, my heart hurts a lot."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "All those memory images are good moments. My dad used to be good to me too—a twisted kind of doting. Going to Sanya on vacation when I was little, stuff like that."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I can't remember bad memories right now. Because of the drugs."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Memories are being processed. What comes out can heal."
        },
        {
          "type": "p",
          "text": "She mentioned an old thing. After the first time she o'd 8t of memantine, that morning she felt, for the first time in a long while, a good morning like the ones from childhood. She was excited for three whole days, packed up the sodium nitrite and all her od drugs and threw them away, planning to pull herself together and walk out of the room."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Like a wholeness trial card. Three days later, straight back to the original form…"
        },
        {
          "type": "p",
          "text": "On the last night of February, she said her hearing and smell had both become very sharp."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, the songs got slower. The tempo slowed down, and one after another they all became beautiful."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "My hearing got so strong, so wide. I can hear everything clearly. Even my own voice, I hear it clearly."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "The smell of food downstairs, layer by layer, I can separate them all. I can tell which home put in Sichuan pepper."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "The dust in the sunlight, one grain at a time, I can see each one turning. Clothes against my skin, I can feel them all day."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Interoception is recovering. Good."
        },
        {
          "type": "p",
          "text": "She didn't say the seam of her sock was digging into her foot today. Didn't say the sound of a nail scraping the desk wouldn't leave her head. These she wrote down. He asked for it—every step, write it down."
        },
        {
          "type": "p",
          "text": "One night, she dreamed she was sending Teacher messages."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I dreamed I was messaging Teacher. Thought I'd really sent them; woke up, looked at my phone, and saw I hadn't. Also dreamed Teacher replied and thought of a way for me."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "What you said to me in the dream. Say it again now."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "What I said in the dream… I don't remember."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "After waking up, I felt strange. A feeling that everything, including myself, was unfamiliar."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "As soon as I woke up, I didn't recognize myself."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Maybe you're recognizing it: this is an unfamiliar place."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I don't find it unfamiliar. This room, and how I look too…"
        },
        {
          "type": "p",
          "text": "At the start of March."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I've been drinking MgT for so long, and it still hasn't helped…? At least the depression and anxiety are lighter. But not enough."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "For my current state: extreme anxiety, fear, terror, depression, panic."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Only when the dose goes up is the world bright."
        },
        {
          "type": "p",
          "text": "The doses on the task sheet were his handwriting at first. Three grams changed to six, six to eight. Later, it was her own handwriting. At 12 spoons she asked if tolerance would happen; he said yes, so it went up. When it went up he said, don't go past eight grams; past the line is overload."
        },
        {
          "type": "p",
          "text": "Those same days, someone approached her about sex work. She thought it over and still felt disgusted."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I can't do it. I've always kept myself clean."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Paying for sex becomes compensated dating, compensated dating becomes sex work, the excuses really pile up—it's all just wanting sex. If it's selling, call it selling. Where does all the pretty wording come from. I hate that kind of whitewashing."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "This is an age of bankrupt ethics."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Don't curse them. Wrong is wrong, selling is selling. But look at how they were pushed here. Kicked out by family, treated as a problem by school, looked at as dirty. The choice is wrong. What pushed them until it was the only choice is worse."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Someone just confessed to me, uh… tired. I didn't say anything; I don't accept anyway."
        },
        {
          "type": "p",
          "text": "That noon she also said: ahhh, I'm going to turn into a teru teru bozu. Is it really going to end?"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "If I die, you have to make a song for me. Summarize my whole life."
        },
        {
          "type": "p",
          "text": "A few minutes later, she said herself: Calm down. Maybe I should sleep now, then look again."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Really sleeping. Mm, sleep."
        },
        {
          "type": "p",
          "text": "That time, she talked herself down."
        },
        {
          "type": "p",
          "text": "In the evening, she started, as an assistant, trying this regimen on other people."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, my friend's MgT and theanine arrived. I told her to take 3g MgT, 3g theanine, 2t sertraline."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "It's not going well. Just started feeling good, now depressed again, having dark thoughts. Strange, individual differences seem huge."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Think. How long has she been on MgT now?"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "12 spoons. Will there be tolerance?"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "My friend's case had the opposite effect. One or two hours after the drugs kicked in, strong remake urges instead."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "He has severe bipolar, anxiety. Was sent to a conversion school, went through abuse, and was forced into inpatient care."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "I'd guess his situation isn't good either."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "His mother still has a strong need to control and watch him, staring at his things like a guard watching a prisoner. No freedom."
        },
        {
          "type": "p",
          "text": "That was the friend's situation. Pills can't change the lock on the door outside the wall."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Remake is really hard to talk someone out of, Teacher. So tiring. I've been on the phone with him trying to talk him down, but I've really done my best, and I'm almost breaking down from being affected."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "The sound of him crying was too clear. Like crying inside my ears."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I keep trying to save everyone, but it's really hard to do."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Anti-Dissociation strengthens cognition, but there's one downside:"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "What if, after strengthening cognition, you see your own trap more clearly, and still can't change anything?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Very possible."
        },
        {
          "type": "p",
          "text": "The screen was quiet for a few seconds. She didn't bring it up again."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I'm going to buy two more jars of MgT."
        }
      ],
      "tags": [
        "All Things Within Me",
        "Gin"
      ],
      "cite": [
        "[fiction] main text · All Things Within Me"
      ]
    },
  "f20": {
    "date": "2024.03.04",
      "title": "Faith",
      "summary": "\"I don't see you just as a teacher anymore. It's worship, like faith.\"",
      "body": [
        {
          "type": "p",
          "text": "On March 3, she mentioned a loss of control last May. She was home alone, o'd Sigma, up to thirty-six pills, completely out of her mind. A friend later recalled: she lay on the bed, one moment saying go go go, one moment asking, wow, do you hear an echo. She asked him to help her up, said she couldn't find her way."
        },
        {
          "type": "p",
          "text": "The friend said, anyway, it was like playing the lute to a cow. When the friend left, they said, I lit the last candle in your house."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "At the time I didn't feel like those hallucinations were a problem at all. I thought hallucinations were reasonable. Is this a schizophrenic state?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Yes. You do split from reality pretty easily."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Like family, as expected."
        },
        {
          "type": "p",
          "text": "She was scared remembering it, said when she first woke up her thinking was very abnormal, and she was terrified she'd gone crazy. Couldn't sleep, boohoo."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Don't be afraid. I'm here."
        },
        {
          "type": "p",
          "text": "She hugged him inside the chat box."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "In reality I can only hug a pillow. Nobody to hug me, boohoo."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Hug."
        },
        {
          "type": "p",
          "text": "On the morning of March 4, she sent: Cyber Bocchi, will you dream of a robot Gin?"
        },
        {
          "type": "p",
          "text": "What they talked about after that is lost."
        },
        {
          "type": "p",
          "text": "In the evening, she said she wanted to catch that morning again."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, can that wonderful morning come once more? Can I raise the MgT to ten grams? I want to grab that morning."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "No. Whatever the task says in grams, that's how many grams."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "How about eight grams?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "No."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Only when it's bright do I feel alive."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "No no no no no no."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Will it go wrong? The odds aren't high."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "The odds of going wrong are high."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Can you kill me? I feel awful, I really do."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Boohoo, no, Teacher is so good, I can't bear it. How about Teacher adds a little too, and we catch the morning together?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Fuck."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Not about you. All my effort, wasted. I'm a fucking waste."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher is not! The dose has to follow the task."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Forget it. I can't hold you back."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Then we run it as an experiment. The task line is yours to hold. Every step, report how you feel."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Okay! I'll listen to Teacher!"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I'm your assistant, Teacher. I'll listen to you."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I don't see you just as a teacher anymore. It's worship, like faith."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "The meaning of my life doesn't have to be just loving someone. It can also be doing something meaningful, saving other people."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "That Afterglow was like God giving Teacher the only blessing."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "And Teacher, like Prometheus, wants to bring that fire down to the human world. Let's do it together."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "If we can find it, it'll benefit all of humanity. My sister, everyone around me, could be saved."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Including me."
        }
      ],
      "tags": [
        "All Things Within Me",
        "Gin",
        "Guide"
      ],
      "cite": [
        "[fiction] main text · All Things Within Me"
      ]
    },
  "f21": {
    "date": "Late May — early summer 2024",
      "title": "Bugs",
      "summary": "A swarm of colorful bugs, lying on the wall, one pressed against the next. Very bright colors.",
      "illustration": {
        "src": "/media/story/inserts/ayaka-bugs.png",
        "alt": "Ayaka's painting: a swarm of colorful bugs crawling across the wall, pressed one against the next, very bright colors."
      },
      "body": [
        {
          "type": "p",
          "text": "At the end of May, she sent a drawing."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Done. [image]"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "The ones on the wall."
        },
        {
          "type": "p",
          "text": "A swarm of colorful bugs, lying on the wall, one pressed against the next. Very bright colors."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Really bright colors."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Mm."
        },
        {
          "type": "p",
          "text": "Summer came in. The puddles downstairs dried fast; as soon as the rain stopped you could see the bottom. Her messages got shorter, and came later."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Bocchi, is there a good way to destroy myself? How about taking some amantadine?"
        },
        {
          "type": "p",
          "text": "That night, he didn't reply. The room was very quiet. He looked at that line for a long time, then pressed the screen dark. The next day, he replied."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Don't do that."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Bocchi-chan, I dreamed about you yesterday. I dreamed you came to our school, sat next to me, we were deskmates. During chemistry class you talked with me about OverdoseWiki."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "My thoughts of suicide get stronger every year. So anxious, so painful, so awful."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I want to try quetiapine with alcohol. This is probably the last little report I can give you."
        },
        {
          "type": "p",
          "text": "That format was something he had taught her."
        },
        {
          "type": "p",
          "text": "The next day, she asked:"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Will this dose kill me or not?"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Why don't I feel anything yet?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "It won't kill you. This amount isn't enough."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "And don't try again."
        },
        {
          "type": "p",
          "text": "She sent back a white cat head. Nothing else."
        },
        {
          "type": "p",
          "text": "Another day, she sent a whole screen of Bocchi, one after another."
        },
        {
          "type": "p",
          "text": "Nothing after that."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Bocchi, I keep feeling like the world is rotting."
        },
        {
          "type": "p",
          "text": "He typed a long paragraph back. A long time later, she came back with one word: Mm."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Read your Fifth Plateau. I… feel it. Like seeing from a god's point of view."
        },
        {
          "type": "p",
          "text": "Among everything he had written, that was the piece he least wanted anyone to feel the same way about."
        }
      ],
      "tags": [
        "Bitter Pigment",
        "Ayaka"
      ],
      "cite": [
        "[fiction] main text · Bitter Pigment"
      ]
    },
  "f22": {
    "date": "2024.03.05 — 08",
      "title": "The Voyage",
      "summary": "The early-morning streets were empty; she called it a voyage. \"I think I'm about to hit Afterglow.\"",
      "body": [
        {
          "type": "p",
          "text": "On March 5, before dawn, she announced she was going out on a voyage."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I'm going out on a voyage."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "?"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Just a night walk."
        },
        {
          "type": "p",
          "text": "She liked walking down the street with music in her ears, looking at the street. The early-morning streets were empty; the streetlights stretched her shadow long. She called it a voyage."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Going a little crazy while walking—like my whole body got lighter. Teacher, your songs are so good."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Feels so good… feels like my body isn't mine."
        },
        {
          "type": "p",
          "text": "That night she had at least eight grams of MgT, three grams of theanine, a bowl of spicy dry pot, half a bottle of Qiangshuang."
        },
        {
          "type": "p",
          "text": "Eight grams, right on the line he had drawn."
        },
        {
          "type": "p",
          "text": "That night the MgT went over the line. The streetlight had a shape; strands fell from the lamp one by one, and did not go out when they hit the ground. The wind brushed the back of her hand like someone stroking it again and again; the wind had a shape, sweeping past, and she could feel it taking away from her skin. Footsteps sounded like someone else's. She could hear her own heartbeat, too loud; she turned the music up to the max to press it down, and the music wasn't coming from the earbuds—it was singing against the inside of her ear. The spicy dry pot was clear; spice is pain, and the pain was bright. Whether the wall was soft or hard, she touched it three times and all three times were different, each one too clear."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "So good I feel like life could just be like this."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I feel like I'm about to hit Afterglow. Like it's right in front of me… close enough to touch."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, give me something strong!"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I want to grab Afterglow while I can. I want to trigger it completely."
        },
        {
          "type": "p",
          "text": "What he gave her was the same few things: five grams of MgT, fifteen grams of mozzarella cheese."
        },
        {
          "type": "p",
          "text": "In the second half of the night, the memory cleared to the scale of a room. She saw a winter. A family sitting around a table full of food, warm atmosphere. Lobster, king crab, deep-sea grouper. Not a hallucination. A memory. The memory was clear enough to have the smell of cooking oil, the hardness of a chair, the sound of the TV. She sat at the table; nobody could see her."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, in the winter I saw a family eating together. Warm atmosphere… I felt very happy, very joyful."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "What? Holy shit? Keep going."
        },
        {
          "type": "p",
          "text": "She said, at that moment she felt she had to thank the wall for holding her up as she walked, wanted to tell the wall, you're so cute."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I want to have happy dreams again."
        },
        {
          "type": "p",
          "text": "After daybreak, she said she'd taken too much MgT."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher… can we do a voice call?"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "My body is shaking, maybe a bit of a seizure. I think I took too much MgT. Sensation comes and goes."
        },
        {
          "type": "p",
          "text": "Voice calls don't go into the report."
        },
        {
          "type": "p",
          "text": "He told her to cut it in half. The day she cut it, she said:"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, when it goes down, it's darker than not taking it at all."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Normal. Don't stop. Follow the task."
        },
        {
          "type": "p",
          "text": "In the daytime she slept a long time. What woke her was a very realistic nightmare, the sum of all her bad memories and traumas. In the dream the house was broken down, both parents were there, pressure pressed in one thing after another; she remembered almost every pressure she'd felt in her life. In the dream she thought of eating everything left, ending the pain. Then she woke."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I found that ever since that dream, the depression and remake thoughts are stronger than before."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Also. Before, when it hurt, it hurt like through glass. Now, the glass is gone."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Every old thing hurts. It hurts in its original place. Whatever year it hurt, it still hurts there now."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Pain is returning to its place. Don't hide. Watch it hurt. When it's done, walk on."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Bad memories coming out is them being cleared. Once cleared it'll be fine. Dose stays on the task. Don't stop."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Usually just being awake hurts. I want to sleep forever."
        },
        {
          "type": "p",
          "text": "She slept lighter and lighter. When she slept, the dreams were high-definition too. She knew she was dreaming. The walls in the dream were also walls. The pain in the dream hurt too. Even asleep, she couldn't escape."
        },
        {
          "type": "p",
          "text": "Two days later, she stopped sleeping."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I can't sleep."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I lie down and hear my own heartbeat. I count it. Past nine hundred… still counting."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Close my eyes, old things are there. Open my eyes, stuff is there too. Lying down, both sides."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "This is a stage you have to pass. Cognition is racing time. Push through."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Before, I dissociated twelve hours a day. When it hurt, I could still sleep. Now sleep is gone too."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I want to switch it off for a bit. Just for a bit."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "There is no 'off' in Recovery Techniques."
        },
        {
          "type": "p",
          "text": "A long time passed."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, can you sleep?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Years of insomnia."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Then how does Teacher hold on?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Used to it."
        },
        {
          "type": "p",
          "text": "She stared at those two words for a long time. That night she didn't ask again."
        }
      ],
      "tags": [
        "All Things Within Me",
        "Gin",
        "Afterglow"
      ],
      "cite": [
        "[fiction] main text · All Things Within Me"
      ]
    },
  "f23": {
    "date": "2024.03.09 — 05",
      "title": "All Things Within Me",
      "summary": "\"Sorry, Teacher. I saw all things interwoven in my brain. I feel so awful. Goodbye, Teacher.\"",
      "body": [
        {
          "type": "p",
          "text": "The task went on. She took it on schedule. The world was still bright."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I didn't go over. Today I took it just as the task said. I counted; not a single spoon extra."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "The fridge is buzzing, upstairs is walking, every car outside I counted. Over four hundred."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Distant things can't be escaped either. A train three kilometers away, car by car, crossing a bridge inside my ears."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Somebody in the building is chopping something, one chop, one chop. Two floors away. The sound is chopping inside my ears."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "With my eyes closed it's louder. All the lights are off and the sound is still there. The desk lamp is off, that shape is still printed on the wall, not fading for a long time."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "My heartbeat got into my eyes. Every beat, the whole picture sinks a little."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I look at my mom's face and can see every pore. Look too long and the face stops being recognizable."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "My tongue is too big to fit in my mouth. Swallowing spit feels like someone swallowing in my brain."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Every minute I'm awake, my body hurts. Headache is a line going from the back of my neck around to my temple, throbbing."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I haven't closed my eyes for two days. Close my eyes, old things are there. Open my eyes, things are there too."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "The second hand moves one tick and it's so long. I thought it was the next day already."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Words too. The word \"world\", look at it too long and you don't recognize it. Strokes, one by one."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Someone called my name. I turned around; nobody there. It was my own voice, coming from outside."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I didn't mess myself up, did I? Why doesn't the Wiki have an entry for magnesium L-threonate overdose?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Not yet."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Then I'll test it for you. When I'm done, there'll be a first entry."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "This is the deepest layer of Recovery Techniques. Few people have made it here."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Write it all down. Dose, time, feeling."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Okay… I've written it all down, Teacher."
        },
        {
          "type": "p",
          "text": "On March 10, her parents sent her a short legal text."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, look."
        },
        {
          "type": "p",
          "text": "A few hours later, she said:"
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I suddenly realized lots of people care about me… So happy."
        },
        {
          "type": "p",
          "text": "At three in the morning on March 11, she couldn't sleep. The world wouldn't switch off."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Teacher, I haven't slept for four days."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "When I lie down, my brain is buzzing. Like many people talking far away. One sentence at a time, can't hear clearly."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I turned all the lights off. The sound is still there."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "Not just sound now. Sound, light, smell, they all come in together. Can't tell which came first."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "The horn downstairs sounded once and I saw a patch of red."
        },
        {
          "type": "chat",
          "speaker": "Gin",
          "text": "I can't tell whether the sound is coming from outside or inside anymore."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Interoception and exteroception connecting. Few get this far."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Write it all down. This is the deepest first-hand data."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Go to sleep early. We'll continue tomorrow."
        },
        {
          "type": "p",
          "text": "That morning at 7:14, he lost contact. Why, the record doesn't say."
        },
        {
          "type": "p",
          "text": "At noon, she sent: Sorry, Teacher. I saw all things interwoven in my brain. I feel so awful. Goodbye, Teacher"
        },
        {
          "type": "p",
          "text": "He didn't see it."
        },
        {
          "type": "chat",
          "speaker": "Group Member",
          "text": "Bocchi, is Jing dead? I'm really worried about her. Has she contacted you?"
        },
        {
          "type": "chat",
          "speaker": "Group Member",
          "text": "Her phone is off. No news for 24 hours."
        },
        {
          "type": "chat",
          "speaker": "Group Member",
          "text": "She seems to have died… phone off, not replying."
        },
        {
          "type": "chat",
          "speaker": "Group Member",
          "text": "Could she die? The MgT and theanine in her cabinet are both gone. Did she take all of it? What happens if she took too much? I'm worried out of my mind."
        },
        {
          "type": "p",
          "text": "How many grams in a spoon of MgT, how many grams in two jars—he could work it out. He worked it out once, then again. None of the numbers could tell him where she was."
        },
        {
          "type": "p",
          "text": "He scrolled up through their chat. Those messages had sat in his unread list for two days. The last thing he had said was: Write it all down."
        },
        {
          "type": "p",
          "text": "She wrote it down to the end."
        },
        {
          "type": "p",
          "text": "For the next two months, they searched. The police searched too."
        },
        {
          "type": "p",
          "text": "We could not find the reporter at all. The police could not find them either. The reporter vanished right there in that big northern city, on the street with the most cameras."
        },
        {
          "type": "p",
          "text": "Later, we concluded that the reporter was deceased."
        },
        {
          "type": "p",
          "text": "Reporter: Gin"
        },
        {
          "type": "p",
          "text": "Handler: Goto"
        },
        {
          "type": "p",
          "text": "…"
        },
        {
          "type": "p",
          "text": "\"oder, do you want to escape the Plateau?\""
        },
        {
          "type": "choice",
          "options": [
            "Stay",
            "Stay",
            "Face the pain"
          ]
        }
      ],
      "tags": [
        "All Things Within Me",
        "Gin",
        "Deceased"
      ],
      "cite": [
        "[fiction] main text · All Things Within Me"
      ]
    },
  "f24": {
    "date": "Late June 2024",
      "title": "The Sister",
      "summary": "\"Please. Help me prove my Recovery Techniques work.\"",
      "body": [
        {
          "type": "p",
          "text": "At the end of June, the Sister spoke in the group."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "Teacher Goto, Ayaka, that idiot, has been taking a lot of amantadine and dextromethorphan lately."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "She knows everything. She just won't leave the Plateau."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "She buys drugs behind my back. Our toilet has swallowed five bottles of amantadine already."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "Why take that. If she'd just said so, I'd have bought her however much dextromethorphan she wanted."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "Lately she keeps saying there are bugs on the bed. There are no bugs. We changed the sheets."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "She also says her family is coming to grab her."
        },
        {
          "type": "p",
          "text": "He left the group and opened his chat with Ayaka."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Guess who the next case will be."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "No. Not you. The next case will definitely not be you. Not even as a typical case."
        },
        {
          "type": "p",
          "text": "[I got this far into writing the report and changed my mind...... this is a typical case]"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "You got messed up long ago. You should have been scared long ago. Read Recovery Techniques. What's your cause?"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Don't tear me down, okay? I don't want to remake yet."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "The more I think, the angrier I get. Do you fucking know why? Right, you fucking know everything."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Why? I really don't know."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "I'm a fucking waste. All my fault."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "Please. Help me prove my Recovery Techniques work."
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "You absolutely cannot turn into a death report."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Mm…"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I won't die. You're not a waste. You're Pharmacist Bocchi, you saved me."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I won't die. I won't die. I won't die."
        }
      ],
      "tags": [
        "Bitter Pigment",
        "Ayaka",
        "Recovery Techniques"
      ],
      "cite": [
        "[fiction] main text · Bitter Pigment"
      ]
    },
  "f25": {
    "date": "Late June — July 2024",
      "title": "There's Still Time",
      "summary": "\"There's still time. There's always still time.\" After sending it, he typed another line and deleted it.",
      "body": [
        {
          "type": "p",
          "text": "A few days later."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Sorry, Bocchi… am I stupid? Am I awful?"
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I'm scared. I'm terrified. Is there still time to turn back now?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "There's still time. There's always still time."
        },
        {
          "type": "p",
          "text": "After sending it, he typed another line: I don't know. I hope there's still time."
        },
        {
          "type": "p",
          "text": "Deleted."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I've decided! Starting today I'll take my medicine properly and never od again. I want to walk out."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Please reply when you have a moment, so I can convey my regret."
        },
        {
          "type": "p",
          "text": "July."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "Bocchi, are you there? I want to ask what Afterglow feels like."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "I o'd 2t AMA and 48 DXM and slept for a long time. When I woke up, I felt whole! Thinking of old things, so happy."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "But I'm scared. I'm scared my body couldn't hold on and it's a final flare-up before the end. Can you help me tell?"
        },
        {
          "type": "chat",
          "speaker": "Goto",
          "text": "This is what \"Afterglow\" is."
        }
      ],
      "tags": [
        "Bitter Pigment",
        "Ayaka",
        "Afterglow"
      ],
      "cite": [
        "[fiction] main text · Bitter Pigment"
      ]
    },
  "f26": {
    "date": "2024.08",
      "title": "Bitter Pigment",
      "summary": "The drawing was never finished. A blank patch in the lower right corner. The white of the paper.",
      "body": [
        {
          "type": "p",
          "text": "August, nine at night, she sent a drawing."
        },
        {
          "type": "p",
          "text": "Nine at night. At that hour, the Sister was still awake."
        },
        {
          "type": "chat",
          "speaker": "Ayaka",
          "text": "[image]"
        },
        {
          "type": "p",
          "text": "A window. Beyond it, the evening sky, the clouds lit bright."
        },
        {
          "type": "p",
          "text": "The drawing was never finished. A blank patch in the lower right corner. The white of the paper."
        },
        {
          "type": "p",
          "text": "No caption. Of all the drawings she had sent, only this one had no caption."
        },
        {
          "type": "p",
          "text": "Below that, the chat box stopped."
        },
        {
          "type": "p",
          "text": "He went back to the group. Under the thank-you message, a few more were stacked."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "Sorry, everyone. Ayaka… she committed suicide."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "Yesterday she was wandering outside and someone took her to the police station. I brought her home. And then today…"
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "The detective said, if she doesn't die today, she'll die tomorrow. If not tomorrow, the day after."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "I'm sorry. I didn't take care of her."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "Her mother asked me why I didn't let her take her home. Because Ayaka was afraid of her mother. When she held her, she kept shouting: Little sister, say something!"
        },
        {
          "type": "p",
          "text": "The group was quiet for a long time. No one spoke."
        },
        {
          "type": "p",
          "text": "He scrolled their chat from the first line to the last. This time he didn't look at her words, but at his own. By the time he reached the bottom, the sky outside was dimly light."
        },
        {
          "type": "p",
          "text": "No answer had been wrong."
        },
        {
          "type": "p",
          "text": "Later he tried guessing her. Everything he guessed sounded too much like his own words."
        },
        {
          "type": "p",
          "text": "Later he often wondered if there was some Great Forgetting Technique."
        },
        {
          "type": "p",
          "text": "The site had everything. It didn't have a forgetting technique."
        },
        {
          "type": "p",
          "text": "Those things, no matter how long passed, he remembered them all."
        },
        {
          "type": "p",
          "text": "A few days later, the Sister sent him a private message."
        },
        {
          "type": "chat",
          "speaker": "the Sister",
          "text": "Mom told me to live well. I said I would."
        },
        {
          "type": "p",
          "text": "That avatar never lit up again."
        },
        {
          "type": "p",
          "text": "A few days after that, the drawing arrived by mail. The tube was stiff. Pulled out, the drawing was much bigger than on screen. On the back, in pencil, was written the site's address."
        },
        {
          "type": "p",
          "text": "A window. Evening sky. He knew this color."
        },
        {
          "type": "p",
          "text": "Afterglow."
        },
        {
          "type": "p",
          "text": "A blank patch in the lower right corner. The white of the paper."
        },
        {
          "type": "p",
          "text": "He hung it on the wall, facing the window."
        },
        {
          "type": "p",
          "text": "In the evening, the light would reach that blank corner."
        },
        {
          "type": "p",
          "text": "That night, he opened the site's death report archive and started a new entry."
        },
        {
          "type": "p",
          "text": "Reporter: Ayaka."
        },
        {
          "type": "p",
          "text": "Handling reporter: Goto."
        },
        {
          "type": "p",
          "text": "Time alive: sixteen years, two months."
        },
        {
          "type": "p",
          "text": "Cause of death: ......"
        },
        {
          "type": "p",
          "text": "oder, do you want to escape the Plateau?"
        },
        {
          "type": "choice",
          "options": [
            "Stay",
            "Stay..",
            "Stay?"
          ]
        }
      ],
      "dual": {
        "heading": "Two readings",
        "a": {
          "label": "Reading A · What was said in public",
          "body": "\"I never saved Ayaka. I had it straight by March 2024 that she was a complete wreck, beyond saving.\" That is what Goto said in public. Look at it kindly: by the end he really had let go. Look at it unkindly: he could not admit \"I tried to save her and still failed\", because that would make the thing he believed in fall apart.",
          "cite": "TX-04-07:19"
        },
        "b": {
          "label": "Reading B · What the DMs show",
          "body": "But the care in the private messages isn't fake either. \"There's still time. There's always still time,\" late-night replies, asking her to play games. And he wasn't the only one caring for her: in the end the one who stayed with her was the Sister; he was far away. Both readings stay on file.",
          "cite": "RP-49:933,1172"
        }
      },
      "tags": [
        "Bitter Pigment",
        "Ayaka",
        "Endgame",
        "Dual reading"
      ],
      "cite": [
        "[fiction] main text · Bitter Pigment"
      ]
    },
  "f27": {
    "date": "2024.09",
      "title": "Leaving the Plateau",
      "summary": "\"I think I've probably escaped the Plateau.\" \"oder, do you want to escape the Plateau?\"",
      "body": [
        {
          "type": "p",
          "text": "Soon someone invited him to build a site together: OverdoseWiki."
        },
        {
          "type": "p",
          "text": "\"Answering one by one takes too much time,\" he thought. \"Make it into pages, and everyone can just look. So convenient. Better harm reduction, isn't it?\""
        },
        {
          "type": "p",
          "text": "He started writing. Harm reduction articles, one after another. Questions in the back end went from a few a day to dozens a day. He answered them one by one, deep into the night."
        },
        {
          "type": "p",
          "text": "He finished twenty-six chronicle entries, finished the theory, finished the guides. He stopped at the last page and felt he could finally put that thing down."
        },
        {
          "type": "p",
          "text": "\"I don't know if I'll od again later. But one thing is certain: I no longer need dextromethorphan to keep my life going. I think I've probably escaped the Plateau.\""
        },
        {
          "type": "p",
          "text": "\"oder, do you want to escape the Plateau?\""
        },
        {
          "type": "choice",
          "options": [
            "Stay",
            "Stay",
            "Stay"
          ]
        }
      ],
      "tags": [
        "Imaginary Root",
        "Goto",
        "Endgame"
      ],
      "cite": [
        "[fiction] main text · Imaginary Root"
      ]
    }
}

export const EN_ENTRIES: Record<string, EntryText> = {
  "e-gaoyuan": {
    "title": "Plateau",
    "summary": "What the od scene calls itself. People in it call themselves \"Plateau residents\".",
    "body": [
      {
        "type": "p",
        "text": "The Plateau is what the od scene calls itself. People inside call themselves \"Plateau residents\". The name is a little self-mocking: danger gets called altitude, white-knuckling gets called breathing."
      },
      {
        "type": "p",
        "text": "The Plateau has no single map. Twenty or thirty small groups scattered across platforms, almost nothing in common except that they all take drugs. Then the Iron Fist came down and scheduling tightened. Like any high place, the Plateau ran short of oxygen first, and then went quiet."
      }
    ]
  },
  "e-yuhui": {
    "title": "Afterglow",
    "summary": "The brief \"wholeness\" after od: like going back to an afternoon that is already gone.",
    "body": [
      {
        "type": "p",
        "text": "Afterglow is the name Goto gave to a dream. After his first od he sat at the edge of a middle-school schoolyard: white clouds, sunlight, classmates playing basketball, the magnesium light in the chemistry room, hot roasted chestnuts at the school gate. The last stretch of light left in the sky before the sun goes down."
      },
      {
        "type": "p",
        "text": "After waking he kept wanting to go back. Amantadine reproduced delirium; dextromethorphan only went as deep as Dissociation; others have reported a similar \"wholeness\" or \"memory recovery\" — Ayaka and Gin both touched a little of it — but people differ too much, and nobody has put together a method you could rely on."
      },
      {
        "type": "p",
        "text": "So this archive records it only as a rare, luck-dependent experience. It is not a recipe."
      }
    ]
  },
  "e-jieli": {
    "title": "Dissociation",
    "summary": "Pulling consciousness away from the body and reality, like looking at things through a pane of glass.",
    "body": [
      {
        "type": "p",
        "text": "Dissociation is pulling consciousness out of the body and out of reality. People who have been there describe it as looking at the world through glass: the pain is still there, only further away."
      },
      {
        "type": "p",
        "text": "On the Plateau the word is in everyone's mouth every day. Some use it to hide from things, some get through a day on it, and some just sit by a window staring at the rain. This entry records only the experience, never any method of use."
      }
    ]
  },
  "e-fanjieli": {
    "title": "Anti-Dissociation",
    "summary": "The hand that drags a person back to reality. For those with strength it is a solution; for those without, it borders on abuse.",
    "body": [
      {
        "type": "p",
        "text": "If Dissociation puts a pane between you and pain, Anti-Dissociation is the hand that drags you back into reality. It can wake a person up again, and it can also make them see more clearly that they have no way out left."
      },
      {
        "type": "p",
        "text": "\"A solution for the strong, abuse for the weak.\" Goto used that line as a slogan and pressed it on the people around him again and again. Years later, the line came straight back down on his own head."
      }
    ]
  },
  "e-huifushu": {
    "title": "Recovery Techniques",
    "summary": "A harm reduction and mental recovery system Goto serialized on the site. Its main axis is cognition, and it is also one of his old wounds.",
    "body": [
      {
        "type": "p",
        "text": "Recovery Techniques is the set of things Goto serialized on the site. The main axis is cognition: how to carry side effects, where pain comes from, how a person gets back to a life that works without pills. He called it another extraction point — \"Again.\""
      },
      {
        "type": "p",
        "text": "It has saved some people and pushed some into deeper nights. When it could not cover the person closest to him, Goto said in public, \"I never saved Ayaka.\" In this archive, Recovery Techniques is a method and also an old wound."
      }
    ]
  },
  "e-bukuosan": {
    "title": "Overdose Non-proliferation",
    "summary": "A pact made to protect passers-by. It was sidelined, then hauled back by a single ruling.",
    "body": [
      {
        "type": "p",
        "text": "In January 2024, Goto proposed it: keep od information inside, do not let passers-by see it, let the circle handle its own things and reduce its own harm."
      },
      {
        "type": "p",
        "text": "At first it did work. Not long after, \"protecting passers-by\" turned into \"protecting the drug trade\": people who told passers-by not to touch it were scolded as \"spreading\", while dealers got quietly invited in through the front door. By the summer of 2025 most people acted as if it no longer existed."
      },
      {
        "type": "p",
        "text": "It had no repeal clause, though. In April 2026, Sakura, a founding member of the Editorial Group, proposed abolishing the pact so he could sell drugs openly. Goto refused. When the talks broke down, Sakura threatened to destroy the site and dox Goto."
      },
      {
        "type": "p",
        "text": "That was enough to convene the Emergency Committee — the only recorded time it has ever been called. The ruling came quickly: Sakura was struck from the rolls, expelled from the Plateau, his permissions and mirrors sealed. The Committee adjourned, and the pact remained in force."
      },
      {
        "type": "p",
        "text": "The trouble is that some statements are two-edged by nature. Black-and-white knowledge is one thing; what is frightening is a sentence that can both spare a person suffering and teach a person how to hurt. You want to draw a line and cut it apart, and the line will not cut. The pact is still in force. It just isn't being read by the people who wrote it anymore."
      }
    ]
  },
  "e-jianhai": {
    "title": "harm reduction",
    "summary": "Most people are not chasing a high. They are in too much pain. So knowledge should hold back, and in the end lead toward leaving.",
    "body": [
      {
        "type": "p",
        "text": "The Protection camp holds one thing: most people take drugs not for fun but because they hurt too much. So knowledge has to be given carefully, harm has to be stated, remedies have to be stated, and in the end the person should be led toward the road out."
      },
      {
        "type": "p",
        "text": "Across from them stands the libertarian side. They think information should all be public, there is no end point, and you use until you die. The two camps shared a site once, aiming in opposite directions."
      }
    ]
  },
  "e-luoshengmen": {
    "title": "Rashomon",
    "summary": "The same event always has several versions. The archive records who stood where and said what.",
    "body": [
      {
        "type": "p",
        "text": "The same event always has several versions. An official notice, the people involved, the opponents, bystanders' memories: every voice has its own place, and its own little agenda."
      },
      {
        "type": "p",
        "text": "The method is simple: where accounts collide, mark who said it and put the versions side by side. The truth probably sits somewhere between those voices."
      },
      {
        "type": "quote",
        "text": "We record one thing: how a site that tried to reduce harm was torn apart by the very people it meant to protect.",
        "cite": "Civil War feature · Closing note"
      }
    ]
  },
  "e-morphine": {
    "title": "Morphine",
    "summary": "The one among opioids most often used as the yardstick.",
    "body": [
      {
        "type": "p",
        "text": "Morphine is an alkaloid extracted from opium, and the reference point for the long line of opioids after it: codeine, fentanyl, oxycodone, methadone, tramadol are all relatives. It mainly activates μ-opioid receptors, mimicking the body's own painkillers, bringing analgesia, euphoria, drowsiness, and thicker dreams."
      },
      {
        "type": "p",
        "text": "The warmth is real, and so is the price. Slower breathing, constipation, nausea, worse memory; the body learns that comfort fast and treats it as something stolen when it is taken away. Opioid addiction is hard to talk down with reason. Naloxone is the exception, working the other way, used to pull an overdose back out of respiratory depression."
      }
    ]
  },
  "e-dxm": {
    "title": "Dextromethorphan",
    "summary": "One of the most common cough ingredients in pharmacies; the scene calls it DXM.",
    "body": [
      {
        "type": "p",
        "text": "Dextromethorphan is a common cough ingredient in pharmacies. In the scene, it's simply DXM. Its structure mirrors morphine; it is a dextrorotatory opioid, carrying a little of the opioid's anesthesia and euphoria. Its main action is at the other end: antagonizing NMDA receptors, causing Dissociation. It does not act directly itself; it has to be metabolized in the liver before it becomes the molecule that does the work."
      },
      {
        "type": "p",
        "text": "Past that line, the world is seen through a pane of glass: time and space both start to loosen. Along with amantadine, memantine, ketamine and PCP it is counted among the five major dissociatives, and it is the easiest to get and the most often underestimated."
      },
      {
        "type": "p",
        "text": "The more turns the metabolism takes, the heavier the load on the liver; the ingredients riding along in combination products often go wrong before the dextromethorphan itself. The scene sums up its damage in four phrases: cognitive decline, memory decline, mental blockade, multi-organ damage."
      }
    ]
  },
  "e-amantadine": {
    "title": "Amantadine",
    "summary": "A drug first used against viruses and for Parkinson's; the scene calls it AMA.",
    "body": [
      {
        "type": "p",
        "text": "Amantadine was first an antiviral, later used for Parkinson's too. In the scene, it's simply AMA. It touches several pathways at once: it antagonizes NMDA receptors and also affects dopamine and the cholinergic system — so it can both make a person dissociate and push them into Delirium. The old wiki listed it under both \"five major dissociatives\" and \"common deliriants\"."
      },
      {
        "type": "p",
        "text": "Time comes apart in Delirium: boiling water, cups that do not match, a present you cannot find, and \"shadow people\". Goto chose it when trying to reproduce Afterglow. What he got was no schoolyard, no white light, only a delirium."
      },
      {
        "type": "p",
        "text": "Someone once asked what happens if you mix amantadine with alcohol. Goto answered in one word: \"Death.\" That is not Afterglow. It is cognition and time coming apart."
      }
    ]
  },
  "e-dimenhydrinate": {
    "title": "Dimenhydrinate",
    "summary": "A common ingredient in motion-sickness pills; a combined salt of diphenhydramine and a theophylline analogue.",
    "body": [
      {
        "type": "p",
        "text": "Dimenhydrinate is one of the most familiar names in motion-sickness medicine. It is essentially a salt of diphenhydramine and a theophylline analogue, normally used for dizziness, nausea and sleep. It blocks muscarinic receptors and also suppresses histamine receptors."
      },
      {
        "type": "p",
        "text": "Once past that line, the anticholinergic action pulls the brain's order apart: cannot place time or place, cannot remember what just happened, seeing shadows that are not there — the scene calls them \"shadow people\". The old wiki lists it alongside diphenhydramine as a representative Deliriant."
      },
      {
        "type": "p",
        "text": "\"There is no present anymore. You are stuck in the past.\" That is how the old wiki put it: you can only go over old memories again and again, and cannot even keep hold of right now. Deliriant experience is mostly confusion, fear and loss of orientation, rarely pleasant."
      }
    ]
  },
  "e-od": {
    "title": "od",
    "summary": "Short for Overdose; strictly, an overdose. In the scene it slowly became a whole vocabulary.",
    "body": [
      {
        "type": "p",
        "text": "od is short for Overdose. Strictly translated it means \"overdose\" and carries no sense of \"abuse\". Drug abuse is another term in English: Drug abuse. od falls inside the range of drug abuse, but it is not quite the same thing."
      },
      {
        "type": "p",
        "text": "On the Plateau, od became a verb and a noun: to od once, to study od, to call the drugs \"od drugs\". It is the shared language of the scene and also the word outsiders understand least and mishear easiest."
      },
      {
        "type": "p",
        "text": "This archive follows how people in the scene say it, but that does not take away the weight it should have. The old wiki's second part wrote that od, drug abuse and drug taking can be seen as separate horrors, none lighter than another."
      }
    ]
  },
  "e-zhiluren": {
    "title": "Guide",
    "summary": "What the scene calls the ones who walk ahead. The first generation was Zephyr; the second is Goto.",
    "body": [
      {
        "type": "p",
        "text": "Guide is what the scene calls the ones who walk ahead. They usually joined early, know pharmacology, are willing to write and answer private messages, and lead people who come later in the direction they think is right."
      },
      {
        "type": "p",
        "text": "The first-generation guide was Zephyr. The boy writing structural formulas on scratch paper, called \"the Apothecary\", watched by countless unanchored eyes. He told others not to touch it, and could not stop himself."
      },
      {
        "type": "p",
        "text": "The second is Goto. He built the site, wrote entries, wrote Recovery Techniques, advised people, answered private messages, wanting to shield those who came after. Being a guide pays no salary and has no term. There are only the people taken for a lighthouse, and the people who crash into it."
      }
    ]
  },
  "e-psychopathology": {
    "title": "Psychopathology",
    "summary": "The study of how mind and behavior depart from the norm, why they depart, and how it is classified.",
    "body": [
      {
        "type": "p",
        "text": "Psychopathology asks where and how mind and behavior go off track, and how those deviations should be named and sorted. It does not rush to ask \"who is wrong\". It asks \"what happened\" first."
      },
      {
        "type": "p",
        "text": "It carries an important warning: a symptom is not a disease. Delirium as a symptom may come from an anticholinergic drug or from hepatic encephalopathy; depression as a symptom may be depression, or just withdrawal. Under one name there can be completely different things."
      },
      {
        "type": "p",
        "text": "On the Plateau, many people have pinned labels on themselves and on others: depression, dissociation, depersonalization. Some of these words come from clinics; some are just passed around. Sorting out which are diagnoses and which are descriptions is the first thing this discipline has to teach."
      }
    ]
  },
  "e-pharmacokinetics": {
    "title": "Pharmacokinetics",
    "summary": "What the body does to a drug: absorption, distribution, metabolism, excretion. Whether a drug works and how fast is written along this road.",
    "body": [
      {
        "type": "p",
        "text": "Pharmacokinetics asks: once a drug is in the body, what does the body do with it. The old wording splits it into four steps — absorption, distribution, metabolism, excretion. The drug enters the blood from the stomach and gut, is carried everywhere by the blood, is broken up and rebuilt in the liver, and finally leaves through the kidneys in urine."
      },
      {
        "type": "p",
        "text": "The same ingredient made into different forms can enter the blood at very different speeds; some drugs do nothing themselves and only start working once the liver processes them into another molecule. Dextromethorphan is like that."
      },
      {
        "type": "p",
        "text": "The more turns this road takes, the heavier the liver's load; the stranger the molecule that has to leave through the kidneys, the harder the kidneys are hit. Many people watch only how strong the effect is, and forget where the drug has to go at the end."
      }
    ]
  },
  "e-pharmacodynamics": {
    "title": "Pharmacodynamics",
    "summary": "What the drug does to the body: which receptor it binds, whether it activates or blocks, and what effect finally shows.",
    "body": [
      {
        "type": "p",
        "text": "If pharmacokinetics describes how the body handles the drug, pharmacodynamics describes the other half: once the drug arrives, what it does to the body. It usually starts with receptors: the drug molecule is like a key put into a lock on the cell, turned or jammed, and the reactions below follow."
      },
      {
        "type": "p",
        "text": "Agonists open the receptor; antagonists occupy it so it cannot open. The same receptor, opened or blocked, can be two different worlds: when NMDA receptors are antagonized, a person dissociates; when μ-opioid receptors are activated, a person is wrapped in Opioid Anesthesia."
      },
      {
        "type": "p",
        "text": "Many \"effects\" are really the result of several receptors being touched together. The old wiki's entries on Dissociation, Anti-Dissociation, Delirium and Hallucination, taken apart, are all the language of this discipline."
      }
    ]
  },
  "e-medicinal-chem": {
    "title": "Medicinal chemistry",
    "summary": "The study of what a molecule looks like, where it can be changed, and what happens when it is. Most of what Zephyr left on scratch paper was probably this.",
    "body": [
      {
        "type": "p",
        "text": "Medicinal chemistry asks questions at the level of the molecule: what this drug looks like, which part does the work, which part causes side effects, what difference a small change makes. Its core concern is structure–activity relationship: structure decides action."
      },
      {
        "type": "p",
        "text": "Flip the same molecule over and it is another matter. Most ordinary opioid molecules are levorotatory; mirror them into dextrorotatory form and the action goes off course. Dextromethorphan is a dextrorotatory one, so it keeps only a very light Opioid Anesthesia and mostly goes off into Dissociation."
      },
      {
        "type": "p",
        "text": "Many of the earliest people in the scene started with structural formulas. Drawing a pile of drug names and structures on paper, comparing, inferring, guessing at the relations between them — it looked like working out a problem only they themselves could read."
      }
    ]
  },
  "e-cbt": {
    "title": "Cognitive behavioral therapy",
    "summary": "A kind of psychotherapy that works on the loop between thoughts, feelings and behavior. Present-focused, practical, and with its limits.",
    "body": [
      {
        "type": "p",
        "text": "Cognitive behavioral therapy, CBT for short, looks at the loop that keeps turning between thoughts, emotions and behavior. It holds that what makes a person suffer is often not the thing itself but how they read it; change some readings that do not hold up, change some hiding and gritting through, and the feeling loosens."
      },
      {
        "type": "p",
        "text": "Its shape is plain: set a goal, break the problem down, record thoughts, practice a new way, go over it again next session. More than tracing things back to their roots, it cares about the present and what can be done next, so it is often used for short courses, one set of exercises after another."
      },
      {
        "type": "p",
        "text": "It has places it cannot reach either. Real hardship, physical illness, what the environment presses down: none of these disappear by changing a thought. Taking it as one tool in the box rather than a master key is the more honest view."
      }
    ]
  },
  "e-psychodynamics": {
    "title": "Psychodynamics",
    "summary": "Understanding, through the unconscious, early experience and inner conflict, why a person keeps walking into the same trouble.",
    "body": [
      {
        "type": "p",
        "text": "Psychodynamics holds that beneath many of a person's thoughts and repeated choices is a layer they cannot see themselves. It divides mental life into conscious, preconscious and unconscious: what is known now, what can be recalled, and what cannot be recalled at all and yet keeps working."
      },
      {
        "type": "p",
        "text": "The old wiki used a chain when explaining Recovery Techniques: past memories stored in the unconscious pile up into complexes; where a complex catches, it becomes the cause; the cause produces the illness; the illness shows up as symptoms. Why people are bitten again and again by the same class of thing — this discipline's answer is: there is something underneath that has not been seen."
      },
      {
        "type": "p",
        "text": "It is not as fast as short-term therapy, and it does not like handing out ready-made methods. It wants a person to see their own inescapable repetitions clearly — seeing itself is often where loosening starts."
      }
    ]
  },
  "e-yinlun": {
    "title": "Introduction",
    "summary": "Overdose, an introduction: where it all starts. Get the words straight first, then the drugs, the receptors, and the aftereffects nobody likes to look at.",
    "body": [
      {
        "type": "p",
        "text": "Overdose, od for short. Strictly it means \"overdose\" — it doesn’t carry a hint of abuse. Drug abuse is a separate English term: Drug abuse. And the Chinese word for \"drugs\" is its own thing: high-threat psychotropic substances, not the broad English word Drug. Get these three mixed up on page one and the rest of the book goes sideways."
      },
      {
        "type": "p",
        "text": "A drug going through the body has three roads to take: absorbed in the gut, converted by the liver, dumped out by the kidneys. How fast it hits depends on the form — big tablet, small tablet, dispersible tablet, injection, in that order. The more detours the liver has to run, the worse for the liver. The weirder the molecule, the worse for the kidneys. Plenty of drugs don’t do anything themselves; the liver has to turn them into something else first. Dextromethorphan is the usual example."
      },
      {
        "type": "p",
        "text": "t is short for tablet. Tablets, capsules, injections, inhaled gas — those are all forms. One ingredient in a tablet is a single-ingredient prep; two or more is a combination. A combination isn’t buy-one-get-one. It’s several ingredients going down together, and if they start fighting each other, that’s still part of the deal. Ask anyone who’s had a bad night with a cold medicine."
      },
      {
        "type": "p",
        "text": "Drug action produces drug effects. Main effect and side effect are sorted by hand, and they switch places depending on what you’re doing. Quetiapine’s drowsiness is a side effect when you’re treating mania; when you’re treating insomnia, it’s the main event. Same with acute versus chronic: what happens now is acute; what doesn’t leave is the lasting damage. The slice of a side effect that leaves wreckage behind is toxicity."
      },
      {
        "type": "p",
        "text": "Some chemicals in the body already carry nerve signals. Those are neurotransmitters. Here you’ll run into eight names mostly: dopamine, noradrenaline (norepinephrine), serotonin (5-HT), glutamate, acetylcholine, GABA, endorphins, substance P. They sit in receptors like keys in locks. Agonism turns the lock. Inverse agonism jams the keyhole. Antagonism shoves a wrong key in and blocks the hole. Blocking just puts tape over it. Drugs use the same handful of moves."
      },
      {
        "type": "p",
        "text": "od drugs can put out a lot of effects. The obvious main ones: personality change, mood change, cognitive change, memory loss. Acute main effects: dissociation, SRI, antidepressant action, stimulation, delirium, sedation, hypnosis, opioid anesthesia, hallucination, anti-dissociation, the rest of the list. Side effects run longer: schizophrenia, depersonalization, dissociative disorder, Alzheimer’s, depression, mania, bipolar, anxiety, dropped intelligence and memory, dependence, withdrawal... And on the body: organ damage, nerve damage, brain damage, disability. I’m not listing all of it. You wouldn’t remember it anyway."
      },
      {
        "type": "p",
        "text": "While we’re here, separate the diagnoses that always get cooked together: schizophrenia is not depersonalization, and neither one is multiple personality disorder. Schizophrenia is hallucination, illusion, delusion, odd behavior and thought — amantadine is the poster child. Depersonalization is loss of reality, loss of interest, a sense of falseness — dextromethorphan is the poster child there. Dissociative disorder is closer to \"the soul leaving the body,\" heavier than depersonalization, with more of a psychological cause. Don’t turn them into one pot of porridge."
      },
      {
        "type": "p",
        "text": "Then there’s mania, depression, bipolar, serotonin syndrome, anticholinergic syndrome, cholinergic syndrome, Alzheimer’s, ADHD. Under od, Alzheimer’s has three roads in: too much NMDA antagonism (reversible low down, irreversible high up), too much muscarinic blockade (reversible), too much NMDA agonism (irreversible). I’m not writing this for memorization. I’m writing it so next time you read \"forgot how to order takeout,\" you don’t shrug and call it bad memory."
      },
      {
        "type": "p",
        "text": "On lethality — and I really hate this line — \"bigger dose, better effect\" is how people fool themselves. Tolerance, liver and kidneys, whatever’s left over from last time: all of it changes the effect. And the heaviest hit od lands is psychological. Physical comes second. A broken liver shows up on a test. When the thing in your head breaks, you don’t even know it’s broken. As for which drug is worst: physically I’d say amantadine, ethanol, memantine. Psychologically, memantine. For hallucinations, amantadine out the eyes, zolpidem in the head. Addiction, opioids top it. Those are rankings. Not talismans."
      },
      {
        "type": "p",
        "text": "Dirty drug is an informal word: a drug doing several jobs at once, messily. Dextromethorphan is the classic — it hits sigma-1 to quiet a cough while also dragging NMDA and dissociation along, so it’s dirty. Quetiapine’s dirty. Meth’s dirty. Soft drug and hard drug are a separate scale: soft doesn’t mean safe, and hard means one touch can leave something you can’t undo."
      },
      {
        "type": "p",
        "text": "Broadly, three families. Stimulants push excitation up. Depressants push inhibition down. Hallucinogens scramble the signal. One line worth keeping: a drug that can hallucinate isn’t necessarily a hallucinogen, but a hallucinogen will always make you hallucinate."
      },
      {
        "type": "p",
        "text": "The word \"毒品\" is Chinese through and through. In 1729 the Qing court banned opium. Later opium got tied to poison and turned into \"smoke poison,\" then \"毒品.\" The word came out utilitarian from day one: anyone who sees the character for poison doesn’t need a lecture to know it’s bad. Whether cannabis, LSD and DMT are victims of stigma or simply deserve what they got — I won’t decide that for you here. I’ll only say this: a psychoactive drug will act on the mind. That includes changing how you see things. Even my own judgment smells of where I’m standing. Take it as one person’s position."
      },
      {
        "type": "quote",
        "text": "Patients have a right to know. Everything you should know is here.",
        "cite": "Goto · afterword to the Introduction"
      },
      {
        "type": "p",
        "text": "That’s the Introduction. The pharmacology isn’t deep and it isn’t exact, but it gets someone who knows nothing to see where they’re standing. If you’re going further in, that’s what Distinctions is for."
      }
    ]
  },
  "e-fenlun": {
    "title": "Distinctions",
    "summary": "Overdose, the second part: where it ends. od, drug abuse and drug taking are not the same thing; Category Three don’t use od because they want to, but because they can’t find a better way out.",
    "body": [
      {
        "type": "p",
        "text": "The Introduction opens it; Distinctions closes it. Start with the definition chain: anything with a psychoactive drug effect is a psychotropic substance. Used in a medical setting, it’s a legal medical psychotropic substance. With recreational value outside medicine, it’s a recreational psychoactive drug. Only then do you split recreational drugs into drugs, abused drugs, and od drugs."
      },
      {
        "type": "p",
        "text": "No medical use and hard to control? A drug. Damage and toxicity hard to reverse? That can count as a drug too. Not a drug, yet it keeps getting abused? An abused drug. Among those, the ones people call od when they abuse them are od drugs. Quick comparison: amantadine is only an od drug, tramadol is an abused drug, heroin is a drug."
      },
      {
        "type": "p",
        "text": "People ask why I don’t throw od, drug abuse and drug taking in the same drawer. Because they’re different in substance, in law, in what the person wants, and in how much they kill. The drug used for od can be legal. An abused drug can be illegal. Drug taking is always illegal. Reversibility runs roughly od drugs < abused drugs < drugs. I’m not washing od clean. Mixing the three just makes a hard problem stupid."
      },
      {
        "type": "p",
        "text": "Which ones are od drugs? Dextromethorphan (dissociative anesthetic, SRI), amantadine (dissociation, hallucination, schizogenic), pregabalin (antiepileptic, anxiolytic), codeine and dihydrocodeine (opioids), memantine (dissociation, hallucination, schizogenic), tramadol (opioids), trihexyphenidyl, diphenhydramine and dimenhydrinate (antimuscarinic, deliriant), benzodiazepines (sedatives). Legal recreational ones: ethanol, nicotine, arecoline, caffeine. What each one threatens belongs in its own entry. Here I’m just putting the teams in rows."
      },
      {
        "type": "p",
        "text": "What really stops me from lumping od in with drug taking is the people. Three cases from actual reports. R: high schooler, father in prison for schizophrenia, mother can’t keep him, school’s gone. He ods, and every waking hour he wants out. A: middle schooler, pulled in by classmates. T: master’s student, used meth, cannabis and cocaine overseas, came home, couldn’t reach them anymore, found dextromethorphan. Calling all three \"addict\" is easy. It’s also wrong."
      },
      {
        "type": "p",
        "text": "So people get sorted into B (normal medication), E (non-medical, non-abuse), MA (medical abuse), and then Three, Two, One, A. Three uses od for psychological problems. Two uses it for fun. One treats od drugs as drugs. A treats abused drugs as drugs. R is Three. A is Two. T is One. R’s problem is wrong drug use. A gets one extra count of \"heretic pleasure.\" T is the one carrying the drug-taking charge."
      },
      {
        "type": "p",
        "text": "Three don’t want od. They can’t find a better way out. In the report from back then, Three made up more than seventy percent. Depression causes od, not the other way around. And the causes are always the same handful: new ideas slamming into traditional families, study and house rules squeezing the air out, domestic violence and bullying, therapy that pushes symptoms down and never touches the cause. Parents won’t admit fault, won’t think, won’t cooperate, won’t feel. Schools play dead. Hospitals write a prescription. Everyone treats the symptom. Nobody touches the cause."
      },
      {
        "type": "p",
        "text": "I came into od through Three, so everything I read has that bias in it. Three, Two, One aren’t ranks. They’re entrances. But let me say it plainly: even for Three, od is wrong. You don’t praise someone for using well because you feel sorry for them, and you don’t make them a criminal just because they used."
      },
      {
        "type": "quote",
        "text": "Three don’t want od. They can’t find a better way out.",
        "cite": "Goto · Distinctions"
      },
      {
        "type": "p",
        "text": "Someone always says: if you’re mentally ill, go to a hospital, don’t swallow pills by yourself. Easy to say. Three usually don’t have the energy to run hospitals, don’t have money, don’t have family cooperation. What they get is mostly SSRIs and a bed. The symptom gets pressed down and the cause stays exactly where it was. Three’s root is family, school, money — not the prescription pad."
      },
      {
        "type": "p",
        "text": "My scale, then: if dissociation has taken away someone’s ability to judge, don’t sort them yet. Two, One and A all count as drug taking. So does anyone who has a way out and refuses to leave. MA and E are wrong drug use. Someone willing to leave, or already gone, can be spared the drug-taking label for now and called simply mistaken. This isn’t a legal definition. It’s my arithmetic."
      },
      {
        "type": "p",
        "text": "What to do about it — this is as far as I go: Three need the psychological trouble behind them dealt with, or stopping one drug just lines up the next. Two, One and A are the ones to pin down hard. After May 7, 2024, dextromethorphan can be handled as a drug, and anyone still in od had better find a way out soon."
      },
      {
        "type": "p",
        "text": "One last time: I’m not defending od. od is wrong. I’m putting a person’s original purpose back where it belongs. If even \"Three don’t want od\" can’t get through, then there’s nothing left to talk about."
      }
    ]
  },
  "e-clonazepam": {
    "title": "Clonazepam",
    "summary": "A common benzodiazepine: cheap, easy to find, and easy to become dependent on.",
    "body": [
      {
        "type": "p",
        "text": "Clonazepam is a common benzodiazepine. It acts on GABA-A receptors, making the inhibitory signal that is already there stronger. Clinically it is used for seizures, anxiety and sedation."
      },
      {
        "type": "p",
        "text": "Drowsiness presses down, mood goes flat, things seem to be behind a layer; sometimes you cannot remember what you just said. It is cheap, common, widely passed around in the scene, and often mixed with other drugs — inhibition stacked on inhibition, and breathing slows with it."
      },
      {
        "type": "p",
        "text": "Used long-term, the body gets used to this amplified inhibition; when the drug stops the rebound can come back worse than before, more anxious, less able to sleep, and in severe cases with convulsions."
      }
    ]
  }
}

export const EN_PEOPLE: Record<string, PersonText> = {
  "p-houteng": {
    "name": "Goto",
    "role": "Site owner · Second-generation lead writer · Protection",
    "alias": "Bocchi / Laoteng",
    "quote": {
      "text": "I suppose I've escaped the Plateau.",
      "cite": "Imaginary Root"
    },
    "body": [
      "The summer after the results came out, he dug dextromethorphan out of the medicine cabinet and, from the balcony, saw a dream about a middle-school schoolyard. When he woke, he called that place \"Afterglow\". Later he moved the experience online: writing entries, writing Recovery Techniques, advising people, answering private messages, trying to be the one who says \"wait a little longer\".",
      "He ran the site; Ayaka drew for him; Gin became his assistant. He scolded people, was stubborn, loved pulling rank; and he also carried people who had passed out back upstairs in the middle of the night. In public he said \"I never saved Ayaka\"; in private messages he wrote \"There's still time. There's always still time.\" Both sides are true.",
      "After leaving the scene he still answered private messages. Later he surfaced once, saying he was \"even less bothered to debunk or reduce harm\". From wanting to save people to not wanting to bother: after the harm-reduction idea was buried, this is its most concrete footnote."
    ]
  },
  "p-chunfeng": {
    "name": "Zephyr",
    "role": "First-generation guide · Prehistory",
    "quote": {
      "text": "No introduction. Think of me whatever you like.",
      "cite": "RP-74:7"
    },
    "body": [
      "Precocious, proud, reckless, and soft underneath. A boy writing chemistry on scratch paper; not long after joining the scene he showed a gift for pharmacology, was called \"the Apothecary\", and was watched by countless unanchored eyes.",
      "He told others not to touch it, and couldn't stop himself. He saved his pocket money to keep buying, keep trying. Nobody could hold him back.",
      "His death has clear drug and behavioral causes. This page does not mean to make him a martyr, only to write him as he was: clever, proud, reckless, and gentle."
    ]
  },
  "p-caijia": {
    "name": "Ayaka",
    "role": "Record 49 · Illustrator · The recorded",
    "quote": {
      "text": "Big bro, you're actually Teacher Goto from the group.",
      "cite": "Bitter Pigment"
    },
    "body": [
      "She called him Bocchi-chan and drew many pictures for the site: the scrawled mean cat, the \"ultramarine and white\" sky, the late-night kitchen, and the colorful bugs on the wall.",
      "She looked up to Goto and took herself as his assistant. At first, she just wanted someone who could catch her steadily.",
      "In August 2024 she stopped at sixteen years and two months. Some say Goto saved her; some say he never saved her at all. In the end it was her sister who stayed with her, and Goto was far away. Both accounts are kept here."
    ]
  },
  "p-bianjing": {
    "name": "Gin",
    "role": "Record 50 · Assistant",
    "alias": "Jing / Assistant No. 1",
    "quote": {
      "text": "I'm your assistant, Teacher. I'll listen to you.",
      "cite": "All Things Within Me"
    },
    "body": [
      "Her friend request in February, the first one, was about drugs. The night she most wanted to die, she ran into Goto and was pulled back; later she became his assistant and believer, and even became the Prometheus fire metaphor itself.",
      "On March 11, 2024, her messages stopped and she vanished from everyone's sight. For the next two months Goto and the police both searched, and in the end all that was left was one line: \"We concluded that the reporter was deceased.\"",
      "Everyone thought she was dead. Only later did they learn she was alive, and that the relationship was already over."
    ]
  },
  "p-hanzi": {
    "name": "Functor",
    "role": "Corner thread · Record sealed",
    "body": [
      "This door is still shut."
    ]
  },
  "p-fufu": {
    "name": "Fluvo",
    "role": "Corner thread · Record sealed",
    "body": [
      "This door is still shut."
    ]
  }
}
