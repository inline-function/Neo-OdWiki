// 英文覆盖层：按 id 局部覆盖中文源（src/site/content.ts）。
// 只填已经翻译并审校过的字段，缺省字段自动回退中文原文。
// 术语请对照 项目资料/术语英译对照表.md；未拍板的译法先不要进正文。

import type { Entry } from './content'

export type EntryText = Partial<Pick<Entry, 'title' | 'summary' | 'body'>>

export const EN_ENTRIES: Record<string, EntryText> = {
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
        "text": "The chestnuts are hot enough to sting, the magnesium light is sharp enough to blind, and you do not flinch. Every speck of dust turns in the light, as if dancing."
      },
      {
        "type": "p",
        "text": "Three people chased the same beam of light: Goto caught the schoolyard, Gin caught a winter family dinner, Ayaka caught the wholeness of the moment she woke. In the end she painted a window, with evening outside. The lower right corner was left empty; she did not have time to keep it."
      },
      {
        "type": "p",
        "text": "So this archive records it only as a rare, luck-dependent experience. It is not a recipe."
      }
    ]
  },
  "e-jieli": {
    "title": "Dissociation",
    "summary": "Ears shut, eyes covered, the world goes quiet. The pain is still there; it just cannot get through.",
    "body": [
      {
        "type": "p",
        "text": "If someone insults you, shut your own ears; if someone gives you a look of disgust, cover your own eyes. It is the almighty god out of the dream, it is the EGO that never wavers. Stay here forever, then, because you can no longer hear the insults; why not stay here for good? You cannot see the road out anyway."
      },
      {
        "type": "p",
        "text": "Relax. I’ll make the decisions for you. You can’t escape anymore, that’s all."
      },
      {
        "type": "p",
        "text": "You sit by the window; the rain has been falling all afternoon. A fog has come up on the glass. You wipe it: the place you wipe is still glass—outside is still outside, only further away. Someone calls your name. You hear it, as if across a whole schoolyard; you mean to answer, then decide not to bother. No pain, no noise, no cold; even fear has a layer between it and you. Isn’t this nice?"
      },
      {
        "type": "p",
        "text": "Nice. Of course it’s nice. The pain is still there, only moved next door; you tape a note to the door: call me when I’m ready. The note stays up a long time; the glue dries out. Sometimes you remember the note; sometimes you can’t even be bothered to think about it. You cannot see the road out anyway."
      },
      {
        "type": "p",
        "text": "Dissociation is not the absence of feeling. The feeling is still there; it just cannot get through—someone is pounding on the door inside, and the one outside has headphones on and turns the volume up one more notch."
      }
    ]
  },
  "e-fanjieli": {
    "title": "Anti-Dissociation",
    "summary": "The hand that drags a person back to reality. For those with strength it is a solution; for those without, a kind of abuse.",
    "body": [
      {
        "type": "p",
        "text": "If someone insults you, beat them until they give in; if someone gives you a look of disgust, question that damned bastard. The illusion breaks, reality returns; the remaining fifty-odd years drift on until death takes me home. Pick up your hunting rifle, and you will never hear the insults again."
      },
      {
        "type": "p",
        "text": "It’s tiring, but you will surely get something out of it. Why not tell me what you want? You will be crushed by reality anyway."
      },
      {
        "type": "p",
        "text": "The moment the glass breaks, the world does not come back—it crashes in. The fridge hums, footsteps move upstairs, a train three kilometers away crosses the bridge car by car. Every speck of dust turns in the light. Your heartbeat is louder than the song in your headphones. Bright to the point where, like darkness, you can see nothing at all."
      },
      {
        "type": "p",
        "text": "You will miss that pane of glass. Miss the quiet that neither hurt nor itched, miss the ears that could not hear insults. Not this time. Reality hands you the bills, the names, yesterday’s unanswered messages, one at a time; you throw up, swear, cry, and still have to reach out and take them. It’s morning. Go wash your face first."
      },
      {
        "type": "p",
        "text": "\"A solution for the strong, abuse for the weak.\" Goto used that line as a slogan and pressed it on the people around him again and again. Years later, the line came straight back down on his own head."
      }
    ]
  },
  "e-delirium": {
    "title": "Delirium",
    "summary": "There is no present. You are stuck in the past, replaying the first time on the boat, the first time in the helicopter…",
    "body": [
      {
        "type": "p",
        "text": "There is no present. Dimenhydrinate is stuck in the past. Can you imagine a consciousness with no short-term memory at all—unable to hold on to any moment of now, so it can only fall back into yesterday? It cannot even think. It can only rewind, over and over: the first time on the diphenhydramine motorboat, the first time up in the helicopter, the first time… The memories keep flowing out of your eyes; covering them does not help."
      },
      {
        "type": "p",
        "text": "Hot as a hare, blind as a bat, dry as a bone, red as a beet, mad as a hatter."
      },
      {
        "type": "p",
        "text": "You see someone standing in the corner, waving at you. You recognize him—he died last year. Someone asks what year it is. You give a year that has long gone; they correct you, you nod, and a little later you give it again."
      },
      {
        "type": "p",
        "text": "Do not look in the mirror. The person in there lags half a beat behind you, and seems to know something you don’t."
      },
      {
        "type": "p",
        "text": "When this is over you will lose these few hours like a used-up bus ticket. All you will remember is someone asking you the same question, and you never answering."
      }
    ]
  },
  "e-hallucination": {
    "title": "Hallucination",
    "summary": "Perceiving what is objectively not there. Small as a dream, large as a face coming apart—sometimes funny, sometimes painful.",
    "body": [
      {
        "type": "p",
        "text": "A hallucination is something perceived that does not exist outside you. As small as a dream, as large as violent distortion; to the left, something from nothing; to the right, a second pass over the same. It always makes what was not there before—sometimes funny, sometimes painful. The only thing we can be sure of inside a hallucination is: I think, therefore I am."
      },
      {
        "type": "p",
        "text": "At least reality is not a hallucination; every hallucination is only my own rich imagination."
      },
      {
        "type": "p",
        "text": "You wake at midnight and see someone gone sitting at the foot of the bed, holding a glass of water. The glass is full; the water has no temperature. You ask how they have been. They smile—and you know it is not them. You drink the water anyway."
      },
      {
        "type": "p",
        "text": "A hallucination does not always wear a monster’s face. Sometimes it is just one extra hand resting on your shoulder; sometimes it is your mother calling you to eat from the kitchen. You go, and there is nobody in the kitchen; the pot is cold."
      },
      {
        "type": "p",
        "text": "So do not hurry to reason with it. You cannot out-argue it. It lives in the machine you use for reasoning."
      }
    ]
  },
  "e-sedation": {
    "title": "Sedation",
    "summary": "Little white pills, round and plump, smoothing out a whole day’s nerves. Eyes shut, eyes open, it is morning—as if a cloud had taken your consciousness away.",
    "body": [
      {
        "type": "p",
        "text": "Modern life is high-pressure; it leaves everyone strung tight. Insomnia in a high-pressure environment plagues everyone already living in one. Luckily, the doctor left us some little white pills, round and plump. Take one, and the whole body lets go; then you find it is tomorrow, as if a cloud had taken your consciousness away."
      },
      {
        "type": "p",
        "text": "Doctors call this family benzodiazepines. You call it goodnight."
      },
      {
        "type": "p",
        "text": "Strange—tonight I can’t sleep again. I’ll take one more, then. It’s not like I have to get up early tomorrow. It’s not like I slept yesterday either. It’s not like…"
      },
      {
        "type": "p",
        "text": "It does not make joy; it just turns the volume down. The boss’s voice goes quiet, the rent goes quiet, the old fridge in your head that never stops humming goes quiet too. You can finally lie flat and leave today’s unfinished business to tomorrow’s you."
      },
      {
        "type": "p",
        "text": "You wake at noon, three missed calls on the phone. You stare at the ceiling for a while, unable to remember when you fell asleep last night; all you remember is that lightness, as if someone had pulled a bone out of your back."
      }
    ]
  },
  "e-anesthesia": {
    "title": "Anesthesia",
    "summary": "It doesn’t hurt anymore. Not because the wound healed—because a thick quilt has been laid between you and the wound.",
    "body": [
      {
        "type": "p",
        "text": "You lie there, and it doesn’t hurt anymore. Not because the wound healed—because someone laid a thick quilt between you and the wound. The doctor calls it opioid anesthesia; you only know that it finally stops hurting. The ceiling is very white; the fluorescent tube hums. A nurse asks if it still hurts. You shake your head, then start counting the cracks in the ceiling. At the seventh, you forget what year it is."
      },
      {
        "type": "p",
        "text": "The building you can never escape, 1840 to now. You can still walk out of there yourself, because there is no cognitive hazard, and I wish you luck. A pity that those souls who wanted a shortcut and were lazy are about to bring this ruin down; when does the ascending elevator start going down?"
      },
      {
        "type": "p",
        "text": "To those who go to their death, I salute you."
      },
      {
        "type": "p",
        "text": "Don’t get it wrong: it is not in a hurry. It only puts you somewhere very soft, where you do not have to face the bills, the names and tomorrow for a while. But the elevator has to stop, the quilt has to be pulled back; when you wake, the wound is still where it was, not one bit smaller."
      },
      {
        "type": "p",
        "text": "What’s worse: from now on, you will always remember how warm that quilt was."
      }
    ]
  },
  "e-mania": {
    "title": "Mania",
    "summary": "You haven’t slept for three days. Not that you can’t—you don’t want to. Sleeping is a waste of time.",
    "body": [
      {
        "type": "p",
        "text": "You haven’t slept for three days. Not that you can’t—you don’t want to. Sleeping is a waste of time. A hundred windows are open in your head at once; every one of them is playing music, and every song is good. You start messaging people you haven’t spoken to in years, one after another until your fingers ache. You feel you have finally figured everything out; even the thing that kept you turning in bed last year seems like a joke now."
      },
      {
        "type": "p",
        "text": "Come on, five more minutes. You tell it so well. Shall we wake everyone up and let them listen?"
      },
      {
        "type": "p",
        "text": "Someone says you seem great. Someone quietly asks whether you took your medicine today. You laugh—they don’t get it. You are fast now, fast enough to step over every trouble, fast enough to need nobody. Then on the fourth day you stand at the convenience store entrance and cannot remember why you came out; there is a receipt crumpled in your hand, the number on it terrifying, and you cannot remember what you bought."
      },
      {
        "type": "p",
        "text": "Depression turns the blade inward; mania turns it outward. When this passes, you will find that half the names you woke at midnight are no longer in your contacts."
      }
    ]
  },
  "e-depression": {
    "title": "Depression",
    "summary": "You don’t want to get up. Not laziness—your body is filled with lead.",
    "body": [
      {
        "type": "p",
        "text": "You don’t want to get up. Not laziness—your body is filled with lead. The bowl has been soaking in the sink for three days; ninety-nine messages are piled up; you stare at the screen without the strength to tap any of them open. Someone says you are being dramatic; someone tells you to go out for a walk; someone else diagnoses you: you just have too much free time."
      },
      {
        "type": "p",
        "text": "Depression is not one thing. There is external and internal, psychological and physiological. An accident, a drug or lack of exercise, a belief or a thought, a congenital defect—each takes a square. Running may help one square and do nothing for another; so may drugs."
      },
      {
        "type": "p",
        "text": "Luckily, sertraline is here—Zoloft, Sertraline~ Sertraline~ You’re my Rescuer~ (Sertraline Rescuer Immediately). It keeps serotonin at the crossing a little longer, so you can wash the bowl first. The thing that made you depressed is still standing where it was, waiting for someone to go and look at it with you."
      },
      {
        "type": "p",
        "text": "At its deepest, depression turns the blade toward yourself. People say “just try to think positive”—easy for them to say; they don’t have to get you out of bed."
      },
      {
        "type": "p",
        "text": "Depression and mania are neighbors: one pulls the blow back in, one throws it out. You just happened to move into the north-facing room."
      }
    ]
  },
  "e-anxiety": {
    "title": "Anxiety",
    "summary": "Someone keeps knocking inside your chest. You open the door; the hallway is empty, but the knocking doesn’t stop.",
    "body": [
      {
        "type": "p",
        "text": "You sit in the chair, heart pounding as if someone inside is knocking. Your palms are wet, your back is cold, your breath stops at your chest and won’t go lower. No dog, no bad man, nothing has actually happened—and still you are panicking. You start counting breaths: one, two, three. At seven you forget what you were counting."
      },
      {
        "type": "p",
        "text": "Anxiety comes in three kinds. A big dog off its leash on the street and your chest tightens—realistic anxiety. A wallet on the road and you fear you might keep it—moral anxiety. You walk down a street and feel vaguely panicked for no reason, only because your first relationship ended here—that is neurotic anxiety. The first two are useful; the third keeps nagging, but it points to some old thing not yet dealt with."
      },
      {
        "type": "p",
        "text": "People who dissociate are often left with only the third. The dog and the wallet have gone far away, but the hollow panic stays, with no source to find—like invisible people hitting you all the time. Anti-dissociation opens your eyes again: you see that so many people have been hitting you all along. It hurts, but at least you know where the fists come from."
      },
      {
        "type": "p",
        "text": "Headaches often join in too. They are anxiety spread into the body: the body has taken a share of it for the mind, and now both of you ache."
      },
      {
        "type": "p",
        "text": "Don’t ask it “what’s there to be afraid of.” If it had a name, you would have been fine long ago."
      }
    ]
  },
  "e-obsession": {
    "title": "Obsession",
    "summary": "If you don’t do it, something inside stays on like a tap that won’t close—drip, drip, drip.",
    "body": [
      {
        "type": "p",
        "text": "You run from your own room into the next, stand by the dining table, and ring for the maid. You give her some trivial errand, or say nothing, wave her away, then run back to your room. You don’t know why you do it. If you don’t, something inside stays on like a tap that won’t close—drip, drip, drip."
      },
      {
        "type": "p",
        "text": "Washing until the creases of your fingers go white; checking the lock three times and twisting it once more; numbers having to stop on a lucky one; a thought popping up and having to be pressed back down by repeating something silently. You know there’s no need. You know all of it. You just can’t stop."
      },
      {
        "type": "p",
        "text": "Later someone tells you the old case: the woman was re-enacting her wedding night, putting a red ink stain back in “the right place” over and over, for the maid to see and for the husband long gone to see. You think it’s absurd. Then you look down at your wet hands and cannot laugh."
      },
      {
        "type": "p",
        "text": "Obsession is not “not trying to be reasonable,” and not “being too particular.” It is a solution the unconscious picked out to make sure that something more frightening does not catch up with you for now. The only problem is the rent: it takes your time, your hands, and every breath you have just managed to let go of."
      },
      {
        "type": "p",
        "text": "You lock the door, go downstairs, and stop at the stairwell. You still want to go back up and check once. Just once."
      }
    ]
  },
  "e-huifushu": {
    "title": "Recovery Techniques",
    "summary": "A harm-reduction and mental recovery system Goto serialized on the site: half psychoanalysis, half mutual aid grown on the Plateau itself. It saved some people and pushed some into deeper nights.",
    "body": [
      {
        "type": "p",
        "text": "Recovery Techniques is a set of things Goto serialized on the site. He called it another extraction point—“Again.”"
      },
      {
        "type": "p",
        "text": "At first glance it looks like the back of a pharmacology handbook: how to counter side effects, how to patch a body back together after drugs have hollowed it out. Read on and you find pharmacology is only its shell. What Recovery Techniques really tries to figure out is why a person needs drugs at all, and how someone gets back to a life that works without them."
      },
      {
        "type": "p",
        "text": "What makes it most like psychoanalysis is that it never treats a symptom as a pure enemy. It lays down a rule first: a symptom may not even point to an illness, but it absolutely points to a cause. The unconscious keeps the past; memory knots into complexes; a complex with bad effects becomes the cause; the cause gives rise to illness; illness shows as symptoms. A question is put in front of you: you are working out how to solve it—consciousness; you remember doing a similar one last time—preconscious; some past defeat has already set you against it in the unconscious, so you only feel “this question is annoying” without knowing where the annoyance comes from."
      },
      {
        "type": "p",
        "text": "So it always asks one question first: what is this symptom blocking for you? A person who keeps hitting the wall in social situations and ends up unable to leave the house is not “cowardly” in Recovery Techniques; the unconscious has picked an analgesic plan for him: stay inside and you cannot be rejected. A symptom is not an enemy; it is a costly solution. Press the symptom down without touching the cause, and it comes back in another shape, or goes deeper, into something like depersonalization."
      },
      {
        "type": "p",
        "text": "Nor does it stuff depression, mania and depersonalization into one drawer. External or internal, psychological or physiological—an accident, a drug or lack of exercise, a belief or a thought, a congenital defect, each takes a square. Old people like to say “just go for a run and it will pass.” Running may help one square and do nothing for another; so may drugs. Anxiety comes in three kinds: realistic, moral, neurotic. Dissociation holds the first two at a distance and makes the third even harder to trace; anti-dissociation opens your eyes and shows you “so many people have been hitting you all along”—it hurts, but at least you know where the fists come from. A solution for the strong, abuse for the weak."
      },
      {
        "type": "p",
        "text": "Further down, it touches the heaviest part. Eros turned outward builds, bakes, propagates; turned inward, it is self-respect, self-love, survival. Thanatos turned outward destroys; turned inward, it is conceit, self-harm, suicide. Recovery Techniques’ reading of suicide carries its usual cruelty and tenderness: it is often not “not trying to be reasonable,” but a person pushed by circumstance until only one road still looks like his own to choose; sometimes it is also a call for help. So it says the situation has to be moved aside with someone’s help; and after it is moved, the thought does not always scatter at once—the obsessive idea still has to be talked through, again and again."
      },
      {
        "type": "p",
        "text": "But Recovery Techniques never happened in a consulting room. It was written on the site, answered in private messages, lived in the Plateau’s group chats. Goto wrote entries, advised people, answered DMs, and was called “teacher.” For many people, “recovery” did not begin with a drug; it began the first time someone listened to them as a person."
      },
      {
        "type": "p",
        "text": "It also gave the Plateau a shared language. Three, Two, One are not ranks; they only say which entrance you came in through; “Three don’t want od, they can’t find a better way out.” That sentence let many people feel, for the first time, that they were not being tried as a “drug user.” Behind Three stand family, school, hospital and a job: colliding with a traditional family, study and house rules squeezing the air out, domestic violence and bullying, hospitals pressing symptoms down and never touching the cause. Recovery Techniques could see those structures, which is why it was never only pharmacology; it was also the Plateau’s explanation of itself, a net people caught each other with."
      },
      {
        "type": "p",
        "text": "But the other side of a net is that everyone’s weight lands on a few knots. A crowd of people put their hope on one person: “teacher,” “lighthouse,” “guide”—those names are not for nothing. Recovery Techniques gave the Plateau a password by which people recognized each other, and gave Goto an identity he may not have been able to carry. Some say he saved them; some say it was that very thing that carried them into deeper nights."
      },
      {
        "type": "p",
        "text": "It saved some people and pushed some into deeper nights. When it could not cover the person closest to him, Goto said in public—"
      },
      {
        "type": "quote",
        "text": "I never saved Ayaka.",
        "cite": "Goto · in public"
      },
      {
        "type": "p",
        "text": "That sentence opened Recovery Techniques from the root. If the method cannot save the nearest person, can it still be called a method? Or was it only giving everyone a reason to keep holding on? For followers, it was not just a method failing; it was an idealized object collapsing: so the “teacher” could also be helpless; so “Again” did not guarantee anyone could really come again."
      },
      {
        "type": "p",
        "text": "So this archive is not going to enshrine Recovery Techniques, nor to beat it to death with one stroke. It left some genuinely useful things: a symptom points to a cause; do not only press the symptom down; separate the psychological from the physiological; see dissociation, and see the old thing behind it that dares not be touched; and it wrote “Three don’t want od” into the Plateau’s dictionary for the first time. It also left questions nobody dares to answer: when recovery becomes an identity, an authority, the whole hope of a community, is it still recovery?"
      },
      {
        "type": "p",
        "text": "It calls itself “another extraction point.” But an extraction point is not the destination—“Again” is followed by ordinary days."
      }
    ]
  },
  "e-dissociatives": {
    "title": "Dissociatives",
    "summary": "Drugs that cut perception off from cognition: the world is still there, just behind a layer.",
    "body": [
      {
        "type": "p",
        "text": "Dissociatives pull “what is perceived” apart from “what is known.” Glutamate normally carries perception over to cognition through NMDA receptors; block NMDA and perception cannot get through, cognition slows, and a person drifts out of the body. The five common ones are dextromethorphan, ketamine, memantine, amantadine and PCP; there are also dizocilpine, PCP’s relatives, and a long tail of research chemicals whose names nobody bothered to remember."
      },
      {
        "type": "p",
        "text": "Dissociation has levels. Light, it is looking at the world through a pane of glass, time slow, space soft. Heavy, it runs into the “K-hole”: the senses cut out, a person folded into another room, waking with no idea where they just were. It also has an analgesic, anesthetic side; dissociative anesthesia once belonged to battlefields and emergency rooms."
      },
      {
        "type": "p",
        "text": "The most underestimated is dextromethorphan. Dressed as a cough medicine, it brings dissociation and cognitive remodeling into ordinary life: low physical lethality, extremely high psychological lethality. Dissociatives are usually not classed as strongly physically addictive, but dependence, craving, chronic derealization and depersonalization are real. People who keep hiding from reality in dissociation often end up unable to recognize what reality looked like in the first place."
      }
    ]
  },
  "e-psychedelics": {
    "title": "Psychedelics",
    "summary": "Drugs that carry a person into another set of visuals and meanings. The vision is bright; you may come back with different eyes.",
    "body": [
      {
        "type": "p",
        "text": "Psychedelics mainly make hallucinations: seeing what is not there, or seeing what is there as something else. The classics—LSD, psilocybin, DMT, DPT—mostly act on serotonin 5-HT2A, so they are called serotonergic psychedelics. A wider “hallucinogen” tent also takes in things that do not go through 5-HT2A, such as some dissociatives and hallucinatory sedatives; zolpidem makes some people see things."
      },
      {
        "type": "p",
        "text": "The experience is like a dream forced open: colors thicken, sounds take on shape, time stretches or kneads together, the border of the self dissolves; some see god, some see the thing they fear most. Dose, setting, mood and who is nearby can carry the same molecule to completely different places."
      },
      {
        "type": "p",
        "text": "They are usually not considered addictive, and tolerance comes fast—take them two days running and the second day does almost nothing. But “not addictive” is not “safe”: a bad trip can leave behind panic, dissociation and a loose grip on reality for a long time; some come back and cannot put themselves together the same way again."
      }
    ]
  },
  "e-deliriants": {
    "title": "Deliriants",
    "summary": "Drugs that scramble consciousness into knots. No present, no end; you cannot even remember what you just said.",
    "body": [
      {
        "type": "p",
        "text": "Deliriants work mainly by suppressing acetylcholine. Acetylcholine handles attention, memory and wakefulness; press it down and consciousness drops into confusion: time and place blur, what just happened is gone, shadows stand where nothing is, someone calls your name. Common members include diphenhydramine, dimenhydrinate, trihexyphenidyl, atropine and nefopam; dissociatives like amantadine and memantine also show a delirious face at the high end."
      },
      {
        "type": "p",
        "text": "The experience is rarely pleasant. The old wiki wrote of dimenhydrinate: “There is no present; it is trapped in the past.” Memory rewinds again and again—the first time on the motorboat, the first time in the helicopter, the first time…—and cannot hold on to now. The anticholinergic crisis has an old rhyme: dry as a bone, red as a beet, blind as a bat, mad as a hatter, hot as a hare."
      },
      {
        "type": "p",
        "text": "Deliriants are not addictive, but the damage to cognition is enormous, and the experience is miserable. Not the floating lightness of dissociation—more like every drawer in the head pulled out and shoved back at random."
      }
    ]
  },
  "e-stimulants": {
    "title": "Stimulants",
    "summary": "Drugs that put the gas pedal to the floor. Awake, talkative, heart racing—and you only notice how long you haven’t slept when you stop.",
    "body": [
      {
        "type": "p",
        "text": "Stimulants push excitation up in the central nervous system. Caffeine, nicotine, amphetamine, methamphetamine, methylphenidate, cocaine—from convenience stores to nightclubs to clinics, they are all around. Caffeine blocks adenosine receptors and pulls you up out of sleepiness; amphetamines push dopamine and noradrenaline out; methylphenidate and cocaine block the reuptake door and let transmitters linger in the synapse."
      },
      {
        "type": "p",
        "text": "The acute effect is plain: more energy, faster reactions, more talk, less appetite, higher heart rate and blood pressure, sleep turned into something that can be postponed. Euphoria lives here too—the more dopamine piles up, the more the world seems worth one more night."
      },
      {
        "type": "p",
        "text": "The bill usually arrives after midnight and the next day: palpitations, anxiety, tremor, insomnia, paranoia; at the heavy end, mania, psychotic symptoms and cardiovascular accidents. Stimulants are generally addictive, especially amphetamines and prescription stimulants like methylphenidate; once tolerance rises, the old amount is no longer enough and people start chasing."
      }
    ]
  },
  "e-sedatives": {
    "title": "Sedatives",
    "summary": "Drugs that loosen the tight string. Not to put you to sleep, but to make you want to run a little less.",
    "body": [
      {
        "type": "p",
        "text": "Sedatives lower central excitation and let a person step back from “always braced.” Benzodiazepines are the type specimen: alprazolam, clonazepam, diazepam… they act on GABA-A receptors and amplify the inhibition that is already there. Alcohol, some antihistamines and antipsychotics have a sedative face as well."
      },
      {
        "type": "p",
        "text": "Sedation and hypnosis are two different things. Sedation turns down the daytime noise: anxiety a little lower, muscles a little looser, a person less likely to snap. Hypnosis sends consciousness straight into the night. The same benzodiazepine, by day it is sedation, by night a sleeping pill; the border is not firm."
      },
      {
        "type": "p",
        "text": "The trouble is that the body gets used to it. On long use receptors downregulate and tolerance rises; stop and the rebound is more anxious and less able to sleep than before, with seizures at the severe end. Stacked with alcohol or opioids, inhibition sits on inhibition and breathing slows—many “went to sleep and did not wake up” stories happen this way."
      }
    ]
  },
  "e-hypnotics": {
    "title": "Hypnotics",
    "summary": "Drugs whose job is to get a person to sleep. Eyes shut, eyes open, it is morning—only the hours in between were stolen.",
    "body": [
      {
        "type": "p",
        "text": "Hypnotics have one target: sleep. Barbiturates open GABA directly, with therapeutic and lethal doses too close, and have largely left the stage. Benzodiazepines positively modulate GABA, safer but leaving a hangover into the day. Z-drugs (zolpidem, eszopiclone, triazolam) aim more cleanly at sleep and bring odd side effects like sleepwalking and hallucination."
      },
      {
        "type": "p",
        "text": "Newer routes go around GABA: orexin receptor antagonists (daridorexant, lemborexant) shut the door on orexin, the wake-keeper, and sleep comes more naturally, with nightmares as the downside. Melatonin receptor agonists are gentler, good for broken rhythms. Antihistamines are blunt: strong sedation, fast tolerance."
      },
      {
        "type": "p",
        "text": "On hypnotics for long, falling asleep slowly becomes the drug’s job instead of the body’s. Rebound insomnia after stopping is often worse than before, and sleepwalking—cooking, texting, going out—is not an urban legend. Most are Category II psychotropics, with dependence and addiction risk."
      }
    ]
  },
  "e-cognitive-enhancers": {
    "title": "Cognitive Enhancers",
    "summary": "Racetams: meant to make the head turn a little clearer—or so people hope.",
    "body": [
      {
        "type": "p",
        "text": "The representatives of cognitive enhancers are racetams: piracetam, oxiracetam, aniracetam. They are not stimulants and do not wake you by racing the heart; they are more like a pad under attention, memory and thinking speed."
      },
      {
        "type": "p",
        "text": "The exact mechanism of racetams has never been given a clean account: some say cell-membrane fluidity, some say glutamate and cholinergic systems. In the drug-using scene they are often taken for the fog left by chronic dissociation."
      },
      {
        "type": "p",
        "text": "They are not free of side effects. Piracetam can make people irritable, sleepless and heavy-headed, and it fights with some other drugs. For ordinary people the effect is often less obvious than hoped; for people already showing clear cognitive decline, the first thing is to find out whether it comes from dissociation, depression or something else, rather than grabbing a “brain booster.”"
      }
    ]
  },
  "e-motivation-enhancers": {
    "title": "Motivation Enhancers",
    "summary": "Dopaminergic drugs. They give “wanting to” its weight back.",
    "body": [
      {
        "type": "p",
        "text": "Motivation enhancers are dopaminergic. Dopamine handles not only pleasure but “is this worth doing”: when it is low, a person does not want to get up, see people, or start anything. Bupropion, methylphenidate, amphetamines, modafinil, pramipexole and selegiline all raise dopamine or noradrenaline signalling at different points."
      },
      {
        "type": "p",
        "text": "They overlap heavily with other classes: bupropion is an antidepressant; methylphenidate and amphetamine are ADHD medications and stimulants; pramipexole is a Parkinson’s drug; selegiline is an MAO inhibitor. Called “motivation enhancers,” the focus is on the result—giving a person the strength to start again."
      },
      {
        "type": "p",
        "text": "Push the dopamine pedal deep and the side effects follow: insomnia, anxiety, palpitations, lost appetite, higher risk of mania and psychotic symptoms; dopamine agonists like pramipexole can bring impulse-control problems. Most have an addictive or dependence-prone floor; amphetamines and methylphenidate are Category I psychotropics."
      }
    ]
  },
  "e-memory-enhancers": {
    "title": "Memory Enhancers",
    "summary": "Keeping acetylcholine around so memory leaks out less.",
    "body": [
      {
        "type": "p",
        "text": "Memory enhancers are mainly acetylcholinesterase inhibitors: donepezil, huperzine A, galantamine. Acetylcholine handles attention and memory; acetylcholinesterase breaks it down; block the breakdown and the transmitter lingers in the synapse. They were originally Alzheimer’s prescription drugs."
      },
      {
        "type": "p",
        "text": "In the scene they are taken for another thing: the memory decline, slow learning and cotton-wrapped head left by dissociatives and deliriants. In theory holding acetylcholine up helps cognition climb back a little; in practice it varies by person, and it is nowhere near “repair.”"
      },
      {
        "type": "p",
        "text": "They are not candy. Nausea, diarrhea, lost appetite and slow heart rate are common; stacked with other cholinergic drugs they can slide toward cholinergic crisis. Huperzine A and galantamine are stronger and ask for more care."
      }
    ]
  },
  "e-dream-enhancers": {
    "title": "Dream Enhancers",
    "summary": "Making the dreams at night thicker, brighter and easier to remember.",
    "body": [
      {
        "type": "p",
        "text": "The representatives of dream enhancers are galantamine and melatonin. Besides inhibiting acetylcholinesterase, galantamine stirs REM dreams into sharper color; melatonin sets the sleep–wake rhythm, and dreams come out more complete with it."
      },
      {
        "type": "p",
        "text": "People describe it like this: dreams gain color and plot, are still clear on waking, like living one extra short life each night. And because dreams get more real, sleepwalking, sitting up and talking at night, and not telling dream from reality come along too."
      },
      {
        "type": "p",
        "text": "They are not recreational psychedelics, and not candy for good dreams. Galantamine is an Alzheimer’s drug, with gut effects and heart-rate changes on the bill; melatonin is gentler, but daytime drowsiness, headache and too much dreaming happen to people too."
      }
    ]
  },
  "e-antidissociatives": {
    "title": "Anti-Dissociatives",
    "summary": "Letting off the brake dissociation pressed down. Magnesium threonate, citicoline, pregnenolone, theanine, ampakines.",
    "body": [
      {
        "type": "p",
        "text": "Anti-dissociatives are a word coined against dissociatives: dissociation is NMDA receptors blocked; anti-dissociation pushes NMDA transmission back up. Someone put it this way—agonizing NMDA is stepping on the gas, antagonizing it is putting the car in park; anti-dissociation starts the engine again."
      },
      {
        "type": "p",
        "text": "Common ones include magnesium threonate, citicoline, pregnenolone, theanine and ampakines. Magnesium threonate replenishes magnesium; citicoline is raw material for acetylcholine; theanine is gentle; pregnenolone is an NMDA positive allosteric modulator; ampakines act on AMPA receptors and make NMDA signalling easier to pass on."
      },
      {
        "type": "p",
        "text": "They are used against chronic dissociation, emotional numbness, brain fog, and cognitive decline after dissociative abuse. But gas held to the floor burns the engine: too much anti-dissociation brings excitotoxicity, anxiety, insomnia and a racing heart. Some want to use it to “wake up” a dissociating person; for someone without strength, waking can be a kind of abuse."
      }
    ]
  },
  "e-mood-stabilizers": {
    "title": "Mood Stabilizers",
    "summary": "Drugs that hold the mood pendulum still. People with bipolar use them to keep life flat enough to live.",
    "body": [
      {
        "type": "p",
        "text": "Mood stabilizers reduce extreme mood swings and treat and prevent manic and depressive episodes of bipolar disorder. The most familiar name is lithium (lithium carbonate), along with sodium valproate and magnesium valproate, and anticonvulsants like carbamazepine and lamotrigine."
      },
      {
        "type": "p",
        "text": "Lithium is the oldest and least clear: why it works is still not fully told. Its therapeutic window is narrow; a little too much in the blood can poison, so people on lithium check blood levels, water and salt."
      },
      {
        "type": "p",
        "text": "They have little psychological addictiveness, but physical dependence and rebound on stopping—do not stop suddenly because you feel better. Valproates ask for attention to liver and weight. For bipolar, they do not make a person happy; they keep the swinging pendulum from throwing the person out."
      }
    ]
  },
  "e-antidepressants": {
    "title": "Antidepressants",
    "summary": "Drugs that lift a fallen mood. Most make you wait; a few work fast; none simply makes you happy.",
    "body": [
      {
        "type": "p",
        "text": "Antidepressants are the biggest house. The best known are the “five golden flowers”—sertraline, fluoxetine, fluvoxamine, paroxetine, citalopram—all selective serotonin reuptake inhibitors (SSRIs); below them venlafaxine and duloxetine (SNRIs), bupropion (NDRI), mirtazapine, trazodone, agomelatine, and the largely retired TCAs and MAOIs."
      },
      {
        "type": "p",
        "text": "Most take weeks to work, while side effects arrive on day one: nausea, insomnia or drowsiness, sexual changes, emotional flattening. Slow onset does not mean useless, but it means someone has to walk that stretch with you."
      },
      {
        "type": "p",
        "text": "Some work fast: esketamine and dextromethorphan act on the glutamate system and can lift depression within hours, with as much research as controversy. Apart from scheduled psychotropics, this group has little psychological addictiveness but does carry physical dependence—stopping abruptly brings dizziness, irritability and a flu-like misery, so taper slowly."
      }
    ]
  },
  "e-anxiolytics": {
    "title": "Anxiolytics",
    "summary": "Drugs that turn the alarm down. Fast ones carry you through the acute; the long run asks for something else.",
    "body": [
      {
        "type": "p",
        "text": "Anxiolytics deal with an alarm that will not stop ringing. Benzodiazepines work fastest—alprazolam, clonazepam, diazepam are all on that shelf; buspirone and tandospirone act as 5-HT1A partial agonists, slow but less addictive; pregabalin and gabapentin are used for generalized anxiety; SSRIs are the long-term first line, even if the first weeks can make anxiety worse."
      },
      {
        "type": "p",
        "text": "Acute and long-term are two logics. In the acute, a benzodiazepine can pull a person out of panic; taken daily for long, tolerance, dependence and rebound arrive one after another. So doctors usually say short-term, as needed, not forever."
      },
      {
        "type": "p",
        "text": "Anxiolytics overlap tightly with sedatives and hypnotics: the same benzodiazepine calms by day, puts to sleep at night, and becomes sedation at higher levels. Stacked with alcohol or opioids, it presses breathing down the same way."
      }
    ]
  },
  "e-anti-obsessives": {
    "title": "Anti-Obsessives",
    "summary": "Drugs for the “cannot stop.” Slow to act, often at higher doses and for longer courses.",
    "body": [
      {
        "type": "p",
        "text": "The core of anti-obsessives is SSRIs: sertraline, fluvoxamine, fluoxetine, paroxetine, citalopram, plus the TCA clomipramine. They are the same drugs used for depression, but in obsession they often need higher doses and longer courses—no movement at four weeks does not mean failure; it often takes eight to twelve."
      },
      {
        "type": "p",
        "text": "The mechanism of obsession is less clearly told than depression’s. The more common account now is a runaway cortico-striato-thalamo-cortical loop: a thought comes again and again, a behaviour presses again and again, you know there is no need, and you still cannot stop. The drug can turn the loop’s volume down, but often not to silence."
      },
      {
        "type": "p",
        "text": "So anti-obsessives are usually paired with CBT—exposure and response prevention, letting the brain relearn that “not doing it this once will not be a disaster.” The drug does not make the thought vanish at once; it makes the thought less loud."
      }
    ]
  },
  "e-adhd": {
    "title": "ADHD Medications",
    "summary": "Drugs for attention-deficit/hyperactivity disorder. To some a key; to others, another story.",
    "body": [
      {
        "type": "p",
        "text": "ADHD medications are mainly for attention-deficit/hyperactivity disorder. Two families: stimulant and non-stimulant. Methylphenidate inhibits dopamine and noradrenaline reuptake; amphetamines also release dopamine; atomoxetine leans more on noradrenaline, slower to act, not addictive."
      },
      {
        "type": "p",
        "text": "For a person with ADHD, these drugs often feel like “it finally goes quiet”—not wired, but a jumping attention settling back in one place. For someone without ADHD, they are closer to stimulants: awake, talkative, euphoric, not sleepy."
      },
      {
        "type": "p",
        "text": "Methylphenidate and amphetamines are mostly Category I psychotropics, highly addictive; abuse brings euphoria, and also insomnia, lost appetite, anxiety, cardiovascular strain and psychotic symptoms. They are tools, not “smart pills.”"
      }
    ]
  },
  "e-antipsychotics": {
    "title": "Antipsychotics",
    "summary": "Drugs that press down hallucinations, delusions and mania. They turn an overloaded brain down a little; the price is written in the side effects.",
    "body": [
      {
        "type": "p",
        "text": "Antipsychotics are used for schizophrenia, manic episodes of bipolar disorder, delusional disorder and the like. Typical antipsychotics (chlorpromazine, haloperidol) mainly block dopamine D2, work on positive symptoms, and bring extrapyramidal effects; atypicals (quetiapine, olanzapine, clozapine, risperidone) also block 5-HT2A and touch histamine, alpha and muscarinic receptors—less extrapyramidal, more sedation, weight gain and metabolic trouble."
      },
      {
        "type": "p",
        "text": "Clozapine is a special case: best for treatment-resistant schizophrenia, yet it can cause agranulocytosis, so blood counts are checked regularly. Quetiapine, strongly sedating and easy to get, is often used in the scene as a sleeping pill or mood calmer—it is not a candy without a bill."
      },
      {
        "type": "p",
        "text": "They generally have no typical psychological addictiveness, but stopping suddenly after long use brings rebound, sometimes returning psychotic symptoms as they were or worse. Antipsychotics do not make a person stupid; they turn an overloaded signal down to a volume a person can live at."
      }
    ]
  },
  "e-reversal-agents": {
    "title": "Reversal Agents",
    "summary": "Drugs that step on the brakes for other drugs. Each recognizes only its own opponent; there is no universal antidote.",
    "body": [
      {
        "type": "p",
        "text": "Reversal agents antagonize or reverse the action of other drugs or poisons. They are like keys each cut for one lock: naloxone blocks opioid receptors for opioid overdose; flumazenil blocks the benzodiazepine site for benzodiazepine overdose; physostigmine inhibits acetylcholinesterase for anticholinergic delirium; atropine blocks muscarinic receptors for cholinergic crisis."
      },
      {
        "type": "p",
        "text": "A few more are often filed here: adrenaline for allergic reactions and shock, methylene blue for sodium nitrite poisoning, cyproheptadine for serotonin syndrome, acetylcysteine for acetaminophen poisoning."
      },
      {
        "type": "p",
        "text": "There is no universal antidote. Used on the wrong target, the reversal agent is itself a poison; and its half-life is often shorter than the drug it reverses—when it wears off, the person can slide back down. Reversal agents are the start of emergency care, not the end."
      }
    ]
  },
  "e-empathogens": {
    "title": "Empathogens",
    "summary": "Drugs that lower the wall between people for a while. The closeness is real; so is the fact that it was borrowed.",
    "body": [
      {
        "type": "p",
        "text": "Empathogens—also called entactogens—are represented by MDMA (the main ingredient in ecstasy), MDA, MDEA, MBDB, and later benzofurans such as 6-APB and 5-MAPB. Most push serotonin, dopamine and noradrenaline out at once, but the serotonin side stands out: guard drops, talk flows, people move closer, and things kept buried come out. They are not classic psychedelics working mainly through 5-HT2A, and not merely stimulants—heart rate, body temperature, sweat and jaw clenching all rise; a person just notices first that “I am finally not afraid of you.”"
      },
      {
        "type": "p",
        "text": "The experience is often described as the pane of glass between two people suddenly melting: music softens, touch becomes welcome, even strangers look worth understanding. For that reason it was once tried as an aid to psychotherapy, especially around trauma and intimacy; but research has long been dragged down by scheduling, ethics and sample problems, and the evidence is nowhere near as tidy as the legend. When the drug wears off, the emptiness left by drained serotonin comes up in its place: for days or even weeks, tiredness, low mood, irritability and hollowness, as if the color had been wrung out of the world."
      },
      {
        "type": "p",
        "text": "Empathogens are most easily misread as “safe emotional medicine.” They push body temperature, heart rate and blood pressure up together; heat, dehydration or drinking too much water can all tip a person into danger, and stacking them with antidepressants or other serotonergic drugs can run into serotonin syndrome. Used often, tolerance, emotional blunting and poorer memory move in; MDMA and some benzofurans are also watched for heart-valve trouble. It makes you believe everyone is worth loving; that instant may be real—only the closeness was padded by the drug, and when it leaves, the bill is still there."
      }
    ]
  },
  "e-memory-inhibitors": {
    "title": "Memory Inhibitors",
    "summary": "A mixed bag of drugs that keep memory from staying. They will not delete to order; they only fade the pages you wanted kept along with the ones you did not.",
    "body": [
      {
        "type": "p",
        "text": "Memory inhibitors are not a class built from chemical structure but an umbrella gathered by result: benzodiazepines (especially midazolam, triazolam, lorazepam), Z-drugs (zolpidem, eszopiclone), anticholinergics such as scopolamine and atropine, GHB and alcohol, even dissociatives like ketamine—all interrupt the writing or retrieval of memory at different points. Most had other jobs first—sedation, hypnosis, anticholinergic action, anesthesia—but at the high end, what tends to disappear first is “what just happened.”"
      },
      {
        "type": "p",
        "text": "Memory is not a recording; it is writing done while the event is still happening. Attention, the hippocampus, acetylcholine and the GABA system are all on the scene: anticholinergics scatter attention; benzodiazepines and Z-drugs darken anterograde memory, so what happens after the dose is hard to write down; alcohol and GHB tear whole pages out of the night. In the scene some call it “the memory-deleting drug,” as if it could remove one person or one particular evening. But the drug does not know which page is bad. It smears a whole patch around it, leaving blank spots, cut-outs, and another self described by other people’s mouths."
      },
      {
        "type": "p",
        "text": "The danger is not only forgetting. Benzodiazepines, Z-drugs, alcohol and opioids stacked together press breathing down; long benzodiazepine use brings tolerance, dependence and rebound insomnia, and stopping suddenly can bring seizures; anticholinergic excess pushes consciousness into delirium, where memory shatters even more thoroughly. The harder part is that memory inhibitors do not cut out pain cleanly—they often leave an unease of “the body remembers, the mind cannot.” People trying to live by forgetting usually still have to face the life that was erased and is still standing where it was."
      }
    ]
  },
  "e-psychopathology": {
    "title": "Psychopathology",
    "summary": "The study of where and how mind and behavior go off track, why they do, and what those deviations should be called. A symptom is a clue, not a verdict.",
    "body": [
      {
        "type": "p",
        "text": "Psychopathology asks where and how mind and behavior go off track, and how those deviations should be named and sorted. It does not rush to ask \"who is wrong\". It asks \"what happened\" first."
      },
      {
        "type": "p",
        "text": "A symptom is not an illness. Delirium may come from an anticholinergic drug or from hepatic encephalopathy; depression may be depression, or just withdrawal; a headache may be neurosis, or just a bad night's sleep. Under one name there can be completely different things. On the Plateau, many people have pinned labels on themselves and on others—depression, dissociation, depersonalization. Some of these words come from clinics; some are just passed around. Sorting out which are diagnoses and which are descriptions is the first thing this discipline has to teach."
      },
      {
        "type": "p",
        "text": "To sort them out, you have to look one layer down. Human consciousness rests a great deal on a crowd of shifting chemical messengers—neurotransmitters. They are not consciousness itself; they are more like the river consciousness flows in. When the water rises, falls, or runs off course, alertness, mood, memory and pain change with it."
      },
      {
        "type": "p",
        "text": "Dopamine, noradrenaline and glutamate are the foot on the gas. Dopamine handles reward and motivation: too little, and motivation drains, pleasure goes missing, mood drops, and the road can lead to Parkinson's; too much, and there is euphoria, mania, the positive symptoms of schizophrenia. Noradrenaline handles alertness and stress: too little, and attention scatters, mood drops, fatigue sets in; too much, and there is anxiety, high blood pressure, headache, vomiting. Glutamate handles learning and memory; too little or too much of it can push Alzheimer's into the room."
      },
      {
        "type": "p",
        "text": "Serotonin, GABA and endorphins are the cushion. Too little serotonin: depression, anxiety, obsession, sleep trouble; too much: serotonin syndrome. Too little GABA: anxiety, insomnia, palpitations; too much: drowsiness, dizziness, and at the heavy end, breathing suppressed. Too little endorphin: pain sensitivity, low mood; too much: analgesia, euphoria, and breathing suppressed again. Acetylcholine handles attention and memory: block it too hard and you get an anticholinergic crisis; drive it too hard and you get a cholinergic crisis."
      },
      {
        "type": "p",
        "text": "There are a few side streams too. Melatonin sets sleep and waking: too little, and falling asleep is hard, rhythms break; too much, and you are drowsy. Orexin keeps you awake: too little, and narcolepsy; too much, and insomnia, sleep broken into pieces. Substance P carries pain: too little, and there is euphoria, sedation, analgesia; too much, and there is chronic pain, irritable bowel."
      },
      {
        "type": "p",
        "text": "A river rises and falls, and sometimes the bank gives way. There are three emergencies here whose names sound bookish and whose arrival is anything but."
      },
      {
        "type": "p",
        "text": "Serotonin syndrome is a serotonin system running hot. It usually comes at you from three directions at once: in the mind—anxiety, agitation, hallucination, delirium; in the body—fast heart rate, swinging blood pressure, heavy sweating, dilated pupils, diarrhea, chills; in the muscles—tremor, hyperreflexia, stiffness, twitching. Together they are called the triad. Mild cases are only intermittent tremor and restlessness, and settle once the offending drug is stopped; moderate cases keep clonus going, run a fever, sweat, and turn agitated and hallucinating—miserable, but usually not fatal; severe cases run high fever, delirium, coma, multiple organ failure, and death. For people with depression and for Oders, it is one of the common unnatural causes of death."
      },
      {
        "type": "quote",
        "text": "Dry as a bone, red as a beet, blind as a bat, mad as a hatter, hot as a hare.",
        "cite": "Old wiki · Anticholinergic crisis"
      },
      {
        "type": "p",
        "text": "Anticholinergic crisis is acetylcholine blocked too hard. Acetylcholine carries cognition; block it too far and consciousness drops into confused delirium—which is what abusing deliriant drugs like diphenhydramine buys you. It has three faces: peripheral antimuscarinic—warm dry skin, dry mouth, dilated pupils, blurred vision, fast heart rate, high fever, urinary retention, gut sounds fading to ileus; central—delirium, confusion, agitation, hallucination, convulsion, coma; relative sympathetic excitement—fast heart rate, raised blood pressure, dilated pupils. Mild cases are just thirst, flushed face, trouble seeing close up, a heart running fast, like \"too much internal heat\"; moderate cases start seeing things that are not there, belly bloating, unable to piss; severe cases convulse, go comatose, run a malignant fever, throw arrhythmias—and can die."
      },
      {
        "type": "p",
        "text": "Cholinergic crisis runs the other way: the acetylcholine system running too hot, usually from an overdose of cholinesterase inhibitors. Its signs come in three lanes: muscarinic—salivation, tearing, heavy sweating, pinpoint pupils, chest tightness and wheezing, nausea and vomiting, diarrhea and cramps, slow heart rate; nicotinic—fasciculation, twitching, muscle weakness, and finally the breathing muscles giving out; central—dizziness, anxiety, delirium, convulsions, coma. Mild cases only drool, tear, sweat, pin their pupils, feel nausea and cramps, and twitch a little; many take it for mere discomfort, but it keeps climbing. Moderate cases cannot catch their breath, cramp, feel their limbs go soft, panic; severe cases lose the breathing muscles, convulse, fall into coma, and fail in breathing and circulation."
      },
      {
        "type": "p",
        "text": "So the first thing psychopathology teaches is not how many disease names to memorize, but how to ask a few more questions: which system has too much, and which too little? Did a drug bring this on, or was the illness already there? Is the body giving out first, or has an older cause been sitting underneath all along? A name is only a temporary house number. Who lives behind that door has to be checked room by room."
      }
    ]
  },
  "e-pharmacokinetics": {
    "title": "Pharmacokinetics",
    "summary": "What the body does to a drug: absorption, distribution, metabolism, excretion. Swallowing the pill only buys the ticket; the work starts once the trip is done.",
    "body": [
      {
        "type": "quote",
        "text": "A drug does not start working the moment it is swallowed—it has a journey to make: absorption, distribution, metabolism, excretion.",
        "cite": "Old wiki · Pharmacokinetics"
      },
      {
        "type": "p",
        "text": "That journey is pharmacokinetics. The drug squeezes from the stomach and gut into the blood, is carried through the body, is taken apart and rebuilt in the liver's workshop, and finally leaves through the kidneys or the bile. How fast it travels, how smoothly, how much gets stripped on the way—all of that decides when it starts working, how long it lasts, and whether it will make trouble in some organ."
      },
      {
        "type": "p",
        "text": "The entrance decides the speed. Swallowing is the front door: through the stomach into the gut, absorbed slowly, half an hour to a few hours before anything shows; and anything swallowed goes through the liver once before it reaches the rest of the body, getting part of it stripped away—the first-pass effect. Nitroglycerin swallowed hardly works; held under the tongue, it works. Held in the cheek or under the tongue is a shortcut: through the mucosa, into the blood in minutes. Inhaled is fastest; the alveoli are thin as paper, and it reaches the blood in seconds. Nasal mucosa, rectum, muscle, under the skin—each has its own pace. Intravenous is walking straight through the door into the vessel, counted in seconds. Patches seep slowly through the skin: not fast, but steady."
      },
      {
        "type": "p",
        "text": "Once a drug is in the blood, its concentration starts to draw a curve: up first, then down. The curve has marks on it: the minimum effective concentration, below which nothing happens; peak time and peak concentration, how high it climbs and when; trough concentration, how low it falls before the next dose; and steady-state concentration, reached after days of dosing when what goes in equals what goes out. Efficacy watches this line, and toxicity watches it too—too low and you took it for nothing, too high and it is poison."
      },
      {
        "type": "p",
        "text": "The time it takes for blood concentration to fall by half is the half-life. It sets the rhythm of dosing, and it sets how long withdrawal drags after you stop. A short half-life drug rises fast and falls fast, and needs looking after several times a day; a medium one, once or twice; a long one, only every few days. Fluoxetine's active metabolite can hang around in the blood for one or two weeks. After about five half-lives, the last round is generally cleared."
      },
      {
        "type": "p",
        "text": "The same drug in a different shell changes rhythm. A plain tablet dissolves and goes: concentration surges, then slides. Extended or controlled-release tablets wrap the drug in a slow-dissolving shell; release is steady, and one a day is enough. Sublingual tablets and orally disintegrating tablets skip first pass and act sooner. Patches seep slowly, good for holding a steady level. Long-acting injections use microspheres or oils and hold for two or three weeks or longer, common for antipsychotics—they solve \"forgot to take it\" and \"refuses to take it\"."
      },
      {
        "type": "p",
        "text": "One active ingredient in a tablet is a single preparation; several mixed together is a combination. A combination is not buy-one-get-one; it is several ingredients going down together, and if they fight, that is part of the package. Dextromethorphan alone and the combination guaifenesin tablet differ by one ingredient, and their status changes with it: the former is a Category II psychotropic, the latter a prescription drug."
      },
      {
        "type": "p",
        "text": "Getting into the blood does not mean getting to work. Bioavailability is the share that actually reaches the systemic circulation: intravenous is 100%; every other road is discounted. In the blood, a drug also binds plasma proteins, mostly albumin; the bound part is temporarily out of action, and only the free part works. Fat-soluble molecules cross the blood-brain barrier more easily—most psychiatric drugs need some fat solubility to reach the brain. Some, like diazepam, hide in fat tissue and release slowly, stretching their half-life. So in people who are heavy, low on protein, or living with cirrhosis, the share of drug that stays \"free\" in the blood shifts, and so does the effect."
      },
      {
        "type": "p",
        "text": "The liver is the main theater, and the workers there are enzymes. CYP450 is the biggest house: nearly every foreign thing—drugs, alcohol, things in food—has to be refitted by it before it can leave. It hangs hydroxyl groups and the like onto fat-soluble drugs to make them water-soluble enough to leave in urine; that step usually switches the drug off. Sometimes it is the reverse: some drugs go down as unfinished halves and only become useful molecules after CYP works on them—metabolism is not always loss; sometimes metabolism is activation. Dextromethorphan is the usual example. In a few cases the metabolite is more toxic than the parent drug; when acetaminophen is taken past its limit, that is how the liver gets burned."
      },
      {
        "type": "p",
        "text": "CYP comes in a limited number of types, drugs in the tens of thousands, so everyone crowds the same enzymes: either competing for the seat or changing how many seats there are. Drugs that block the enzyme are inhibitors—fluoxetine, paroxetine, grapefruit juice are on the list; other drugs are metabolized slower, blood levels spike, and poisoning can follow. Drugs that make the body build more enzyme are inducers—carbamazepine, St. John's wort—and other drugs are stripped faster, so their effect weakens. Most inhibition is reversible: stop the inhibitor and the enzyme recovers quickly. Irreversible inhibition destroys the enzyme; recovery waits for new enzyme to be made. Induction is slow to come on. Some people are born with different genes: poor metabolizers clear slowly and accumulate toward poisoning; ultra-rapid metabolizers may get nothing from an ordinary amount—and if the drug is a prodrug, may instead generate too much active substance and be poisoned."
      },
      {
        "type": "p",
        "text": "The exit runs two roads: the kidneys filter water-soluble metabolites into urine; the liver pours some into bile and they leave with stool. In kidney failure, drugs cannot get out and pile up."
      },
      {
        "type": "p",
        "text": "At the brain's door there is one more checkpoint: the blood-brain barrier. It lets in what should come in—fat-soluble small molecules like oxygen, carbon dioxide, ethanol, nicotine diffuse freely; glucose comes in by its own transporter, GLUT1; P-glycoprotein works like an efflux pump, pushing stray drugs back into the blood, and it is also part of cancer's \"multi-drug resistance\". Large molecules, most proteins, most antibiotics mostly cannot get through."
      },
      {
        "type": "p",
        "text": "One more thing: the gut keeps a nervous system of its own that can run without the brain—neurons in the hundreds of millions, more than the spinal cord, which is why it is called the \"second brain.\" Acetylcholine, substance P and serotonin set it moving; noradrenaline and opioid peptides slow it down; nitric oxide opens the gates. An oral drug's journey begins in the gut, tangled with that system from the first stop."
      }
    ]
  },
  "e-pharmacodynamics": {
    "title": "Pharmacodynamics",
    "summary": "What the drug does to the body: which receptor it lands on, whether it opens or blocks it, and what effect finally shows. Same key, different keyhole, two different worlds.",
    "body": [
      {
        "type": "p",
        "text": "If pharmacokinetics describes how the body handles a drug, pharmacodynamics describes the other half: once the drug arrives, what it does to the body. It starts with receptors. The receptor is a keyhole on the cell; a molecule fits in, turns or jams it, and the cell's state changes with it. The same molecule landing on different subtypes can do opposite things—which is why \"this transmitter makes people happy\" always sounds too crude."
      },
      {
        "type": "field",
        "label": "GABA",
        "text": "GABA-A: sedation, anxiolysis, muscle relaxation, anticonvulsant. GABA-B: muscle relaxation, cough suppression, some analgesia."
      },
      {
        "type": "field",
        "label": "Glutamate",
        "text": "NMDA: perceiving the world, learning and memory, synaptic strengthening."
      },
      {
        "type": "field",
        "label": "Opioids",
        "text": "μ: analgesia, euphoria, sedation, constipation, pinpoint pupils, respiratory depression. κ: analgesia, dysphoria, low mood, hallucination. δ: analgesia, antidepressant."
      },
      {
        "type": "field",
        "label": "Dopamine",
        "text": "D1-like (D1/D5): euphoria, motivation, restlessness. D2-like (D2/D3/D4): hallucination."
      },
      {
        "type": "field",
        "label": "Serotonin",
        "text": "5-HT1A: antidepressant, anxiolytic. 5-HT2A: hallucination. 5-HT2C: appetite suppression, mood. 5-HT3: vomiting. 5-HT4: gut motility."
      },
      {
        "type": "p",
        "text": "The cell surface has far more receptors than it needs. Often only a small fraction—sometimes under a tenth—has to be activated for the maximum effect to arrive; the rest are spare receptors. Think of a stadium with ten thousand exits: open five, and the whole crowd can still get out. Spare receptors do not do the work, but they make the system more sensitive to low concentrations of a drug."
      },
      {
        "type": "p",
        "text": "The reuptake transporter is not an enzyme, though it keeps being mentioned alongside them: it does not break the transmitter down, only carries the intact molecule back into the neuron to be used again, or handed over to an enzyme to be taken apart."
      },
      {
        "type": "quote",
        "text": "Competitive antagonism is fighting the agonist for the same chair: whoever is more wins. Non-competitive antagonism does not fight for the chair; it locks the chair so the agonist can sit and still not move it. Irreversible antagonism has no manners at all: it smashes the chair, and you wait for a new one to be delivered.",
        "cite": "Old wiki · Agonism and antagonism"
      },
      {
        "type": "p",
        "text": "Full agonism opens the receptor all the way; the effect tops out. Competitive antagonism takes the same binding site, and more agonist can crowd the antagonist out. Non-competitive antagonism binds elsewhere, changes the receptor's shape, and no amount of agonist helps. Irreversible antagonism binds covalently, welded in place; recovery waits for new receptors to be made. Two less common kinds: a partial agonist only opens the door a crack, and when a full agonist is around it sits there and lowers the effect; an inverse agonist produces the opposite of agonism. A positive allosteric modulator does not open the door, only puts a shoulder to it for the agonist; a negative one drags the agonist back."
      },
      {
        "type": "quote",
        "text": "The body is always correcting toward balance. On the drug it pushes down; off the drug it pushes up.",
        "cite": "Old wiki · Receptor adaptation"
      },
      {
        "type": "p",
        "text": "It pushes in four ways: desensitization, the receptor responds less, fast tolerance, more drug is needed for the old effect; sensitization, the receptor responds more, withdrawal, rebound, chronic pain and craving live here; downregulation, fewer receptors, effect fades on long use; upregulation, more receptors, abrupt stopping brings rebound, which is why tapering is slow. Stopping is often more delicate than starting—most central drugs meant for long use ask for a slow taper, not a sudden halt."
      },
      {
        "type": "p",
        "text": "Besides receptors there are doors called channels. Sodium channels carry the rising phase of the action potential, the making and conducting of excitation. Calcium channels trigger transmitter release and muscle contraction and keep the heart's pace. Potassium channels handle repolarization; resting potential rests on potassium channels that stay open, and the heart's refractory period is set there too. Chloride channels are inhibitory: they make the cell harder to fire."
      },
      {
        "type": "p",
        "text": "In the body, effect is not an on/off switch but a more-or-less slope. Raise the amount and effect rises with it, but never forever; it levels off at a plateau. Potency is how easily the key turns; efficacy is how wide the lock can finally open. A key that turns at a touch but only opens a crack, and a key that needs a hard twist but opens all the way, each has its own use."
      },
      {
        "type": "field",
        "label": "Potency",
        "text": "The amount needed for the same effect; the smaller it is, the higher the potency. It decides \"how much\", not the ceiling."
      },
      {
        "type": "field",
        "label": "Efficacy",
        "text": "The largest effect a drug can produce. It decides whether the drug works at all, and matters more than potency."
      },
      {
        "type": "field",
        "label": "Therapeutic index",
        "text": "Median lethal dose ÷ median effective dose; larger is safer. Lithium has a very narrow index; diazepam a wide one."
      },
      {
        "type": "field",
        "label": "Safety margin",
        "text": "The width between the lowest effective concentration and the lowest toxic one; closer to the clinic than the therapeutic index."
      },
      {
        "type": "p",
        "text": "Below, the common psychoactive substances sorted by subjective effect. Psychedelics, dissociatives and deliriants all sit under the big tent of hallucinogens; the rest are sorted by what they mainly treat. The full list would not fit in your head anyway; the job here is just to get the teams in line."
      },
      {
        "type": "field",
        "label": "Psychedelics",
        "text": "LSD, DPT, and zolpidem, which brings hallucinations to some people. With dissociatives and deliriants they belong to the hallucinogen family. Serotonergic ones mainly act on 5-HT2A; non-serotonergic ones do not. Usually not addictive; a bad trip tends to breed dislike."
      },
      {
        "type": "field",
        "label": "Dissociatives",
        "text": "Ketamine, memantine, dextromethorphan, guaifenesin, dizocilpine, amantadine. Blocking NMDA cuts the senses apart and gives a floating dissociative anesthesia; deep dissociation runs into the “K-hole.” In rodents, excess dissociatives leave irreversible neuronal death (Olney’s lesions); it has not been observed in humans. Traditionally not classed as addictive, but dependence and psychological addictiveness in drugs like dextromethorphan are not low; dizziness is common, and long use leaves chronic derealization and depersonalization."
      },
      {
        "type": "field",
        "label": "Deliriants",
        "text": "Memantine, amantadine, diphenhydramine, trihexyphenidyl, atropine, nefopam. They suppress acetylcholine and drop consciousness into severe confusion—delirium. Not addictive; the damage to cognition is enormous, and the experience is miserable."
      },
      {
        "type": "field",
        "label": "Antidepressants / Anxiolytics / Anti-Obsessives",
        "text": "Fluvoxamine, fluoxetine, sertraline, citalopram, paroxetine, venlafaxine, duloxetine, bupropion, trazodone, mirtazapine, agomelatine, esketamine, dextromethorphan. Most are serotonin reuptake inhibitors, the best known being the “five golden flowers” (SSRIs); there are also SNRIs, NDRIs, melatonin receptor agonists, and the largely retired TCAs and MAOIs. Esketamine and dextromethorphan act on glutamate receptors and lift depression fast. Apart from scheduled psychotropics, this group has little psychological addictiveness but does carry physical dependence."
      },
      {
        "type": "field",
        "label": "Antipsychotics",
        "text": "Quetiapine, olanzapine, clozapine, risperidone. Used for schizophrenia, manic episodes of bipolar disorder, delusional disorder and the like. Typical antipsychotics mainly block dopamine D2; atypicals also block 5-HT2A and may touch histamine, alpha-adrenergic and muscarinic receptors, which is where sedation, weight gain and metabolic side effects come from. Generally no typical psychological addictiveness."
      },
      {
        "type": "field",
        "label": "Mood stabilizers",
        "text": "Lithium carbonate, sodium valproate, magnesium valproate. They flatten mood swings and treat and prevent manic and depressive episodes of bipolar disorder. How lithium works is still not clear. Little psychological addictiveness, but physical dependence and rebound on stopping—never stop abruptly. Lithium’s therapeutic window is narrow, and poisoning comes easily."
      },
      {
        "type": "field",
        "label": "Sedatives / Hypnotics",
        "text": "Alprazolam, triazolam, eszopiclone, zolpidem, daridorexant, lemborexant, quetiapine, agomelatine. Barbiturates open GABA directly; their therapeutic and lethal doses sit too close, so they are largely gone. Benzodiazepines positively modulate GABA and are safer. Z-drugs aim more cleanly at sleep and bring odd side effects like sleepwalking and hallucination. Orexin antagonists do not touch GABA; they shut the door on orexin, the wake-keeper, and sleep comes more naturally, with nightmares as the downside. Antihistamines are blunt: strong sedation, tolerance comes fast. Melatonin receptor agonists are gentler. Most are Category II psychotropics with some addictiveness."
      },
      {
        "type": "field",
        "label": "ADHD stimulants",
        "text": "Methylphenidate, amphetamine, atomoxetine. For ADHD, stimulant and non-stimulant. Most are noradrenaline reuptake inhibitors; methylphenidate adds dopamine reuptake inhibition, amphetamine adds dopamine release as well. Most are Category I psychotropics, highly addictive, and abuse brings euphoria."
      },
      {
        "type": "field",
        "label": "Nootropics",
        "text": "A big tent for things taken to make the brain work better: cognitive enhancers are racetams (piracetam and the rest); motivation enhancers are dopaminergic drugs (bupropion, methylphenidate, amphetamines, modafinil, pramipexole, selegiline and the like); memory enhancers are donepezil, huperzine A and galantamine; dream enhancers are galantamine and melatonin; anti-dissociatives are magnesium threonate, citicoline, pregnenolone, theanine and ampakines. The boost may be faint in ordinary people, but they come up more often for cognition worn down by dissociative abuse."
      },
      {
        "type": "field",
        "label": "Empathogens",
        "text": "MDMA, MDA, 6-APB, 5-MAPB. They mainly push serotonin release, with dopamine and noradrenaline alongside, letting guard drop and making people want closeness and confession; they are not classic psychedelics. Body temperature, heart rate and blood pressure rise, and stacking them with serotonergic drugs can trigger serotonin syndrome. Frequent use leaves emotional blunting and memory decline; some members are linked to heart-valve problems."
      },
      {
        "type": "field",
        "label": "Memory Inhibitors",
        "text": "Midazolam, triazolam, zolpidem, scopolamine, GHB, alcohol. They come from different families—sedative-hypnotics, anticholinergics, anesthetics—but share the ability to interrupt memory writing or retrieval at different points. They do not delete only the part you want gone; excess can cause delirium and respiratory depression, and long benzodiazepine use carries dependence and rebound on stopping."
      },
      {
        "type": "field",
        "label": "Euphoriants",
        "text": "Morphine, methamphetamine, pregabalin, nefopam, methylphenidate. They hand out euphoria directly and most are strongly addictive. Opioids kill pain hard, and euphoria, well-being and vivid dreams are all marked—the base of psychological addiction—and most are narcotics. Dopaminergic ones like methamphetamine dump dopamine, so the euphoria hits harder. Dopamine reuptake inhibitors like nefopam and methylphenidate can give euphoria too, just not as hard as a direct dump."
      },
      {
        "type": "field",
        "label": "Legal addictive substances",
        "text": "Nicotine, caffeine, ethanol, arecoline. Nicotine lets dopamine out and gives euphoria; ethanol releases endorphins, acts on opioid receptors, and also sedates; arecoline stimulates and gives a little cognitive boost; caffeine blocks adenosine receptors and pulls you up out of sleepiness. All are addictive, only usually much milder than the things above."
      },
      {
        "type": "field",
        "label": "Reversal agents",
        "text": "Naloxone blocks opioid receptors, for opioid overdose; flumazenil blocks the benzodiazepine site, for benzodiazepine overdose; physostigmine inhibits acetylcholinesterase, for anticholinergic delirium; atropine blocks muscarinic receptors, for cholinergic crisis; adrenaline for allergic reactions and shock; methylene blue for sodium nitrite poisoning; cyproheptadine for serotonin syndrome; acetylcysteine for acetaminophen poisoning."
      },
      {
        "type": "p",
        "text": "The old wiki's entries on Dissociation, Anti-Dissociation, Delirium and Hallucination, taken apart, are all the language of this discipline."
      }
    ]
  },
  "e-medicinal-chem": {
    "title": "Medicinal chemistry",
    "summary": "A look at drugs at the molecular level: what they look like, where they can be changed, and what happens when they are. Salts, chirality, prodrugs and structure–activity relations are the craft of this discipline.",
    "body": [
      {
        "type": "p",
        "text": "Medicinal chemistry asks questions at the level of the molecule: what this drug looks like, which part does the work, which part causes side effects, what difference a small change makes. Its core concern is structure–activity relationship: structure decides action."
      },
      {
        "type": "p",
        "text": "First keep in mind one counterintuitive thing: some drugs go down as useless unfinished halves and only start working after enzymes in the liver turn them into another molecule. Metabolism is not always loss; sometimes metabolism is activation. Dextromethorphan is the usual example."
      },
      {
        "type": "p",
        "text": "Flip the same molecule over and it is another matter. Your left and right hands look identical, yet you can never rotate one to sit exactly on the other; molecules have this property too, called chirality, and the mirror pair are enantiomers. The left and right hands of one molecule can be two completely different drugs in the body: one heals, one kills."
      },
      {
        "type": "p",
        "text": "Thalidomide is the famous tragedy: one enantiomer was a sedative, the other a teratogen. This is not a joke; it really happened. Equal amounts of levo and dextro forms mixed together cancel each other's optical rotation: that is a racemate. People learned, and began taking the useful hand out by itself: escitalopram is the S-form of citalopram, over thirty times stronger at SERT than the R-form; dexmethylphenidate takes the d-form; the dextro form of eszopiclone clears faster and leaves less behind; esketamine is the S-enantiomer of ketamine, stronger as anesthetic and antidepressant, with fewer side effects."
      },
      {
        "type": "p",
        "text": "Enantiomers differ by more than \"one works and one does not.\" Sometimes only one binds the receptor (potency); sometimes one is an agonist and the other an antagonist (reversal); sometimes one is cleared fast by CYP and the other has a long half-life (metabolism—warfarin's S-form is three to five times the R-form in anticoagulant strength); sometimes only one makes a toxic metabolite (thalidomide's S-form is teratogenic); and sometimes they look different to P-glycoprotein, which changes whether they cross the blood-brain barrier (transport)."
      },
      {
        "type": "p",
        "text": "Back to dextromethorphan: ordinary opioid molecules are mostly levorotatory; mirror them into the dextrorotatory form and the action goes off course. Dextromethorphan is dextrorotatory, so it keeps only a very light opioid anesthesia and mostly goes off into dissociation. Same skeleton, turned around, a different road."
      },
      {
        "type": "p",
        "text": "One more word that gets misunderstood: salt. Many people see zolpidem tartrate and shorten it to \"tartrate\"—like calling a person by their surname alone, when the world is full of people with that surname."
      },
      {
        "type": "p",
        "text": "Turning a drug molecule into a salt is like handing a water-hating traveler a passport: they are still the same person, but getting through customs, riding trains and checking into hotels all become easier. Free base (or free acid) plus acid (or base) makes a salt."
      },
      {
        "type": "p",
        "text": "The salt form does not change how the molecule binds its receptor; it changes physical properties: solubility, dissolution speed, stability, hygroscopicity, melting point, taste, the sting of an injection... They sound like packaging problems, yet they decide whether a molecule can become a drug at all, what form it takes, and whether it can survive on the shelf until someone swallows it. One acid can pair with several drug molecules—valproic acid goes with sodium and with magnesium; one drug molecule can pair with several acids—quetiapine comes as fumarate and as hydrochloride."
      },
      {
        "type": "field",
        "label": "Hydrochloride",
        "text": "Ketamine, tramadol, methylphenidate. Good water solubility, the most general; irritating."
      },
      {
        "type": "field",
        "label": "Hydrobromide",
        "text": "Dextromethorphan. Good water solubility, fast absorption; bromide ions can cause bromism at high doses."
      },
      {
        "type": "field",
        "label": "Sulfate",
        "text": "Amphetamine, morphine. Good water solubility, fast onset; takes up moisture, less stable."
      },
      {
        "type": "field",
        "label": "Maleate",
        "text": "Fluvoxamine, enalapril, chlorpheniramine. Stable, does not pick up moisture; fairly acidic, may sting on injection, average water solubility."
      },
      {
        "type": "field",
        "label": "Citrate",
        "text": "Tandospirone, fentanyl. Gentle on the gut; average water solubility, affects taste."
      },
      {
        "type": "field",
        "label": "Tartrate",
        "text": "Zolpidem, adrenaline, metoprolol. Decent stability; average water solubility."
      },
      {
        "type": "field",
        "label": "Fumarate",
        "text": "Quetiapine, bisoprolol, ketotifen. Does not pick up moisture; poor water solubility."
      },
      {
        "type": "p",
        "text": "Many of the earliest people in the scene started with structural formulas. Drawing a pile of drug names and structures on paper, comparing, inferring, guessing at the relations between them—it looked like working out a problem only they themselves could read. Medicinal chemistry is, in the end, that craft of puzzle-solving: first see why it is shaped this way, then ask whether it can be made into another shape."
      }
    ]
  },
  "e-cbt": {
    "title": "Cognitive behavioral therapy",
    "summary": "A kind of psychotherapy that works on the loop between thoughts, emotions, behavior and bodily sensations. Present-focused, practical, and honest that changing a thought will not fix everything.",
    "body": [
      {
        "type": "quote",
        "text": "What hurts people is often not the event itself but how they read it.",
        "cite": "Old wiki · Cognitive behavioral therapy"
      },
      {
        "type": "p",
        "text": "Cognitive behavioral therapy, CBT for short, looks at the loop that keeps turning between thoughts, emotions, behavior and bodily sensation. The same event landing on different people does not leave the same wound: one person lies awake all night over a joke; another forgets it by the next step. The difference is often not the size of the event but the sentence that jumps up in the head when it happens."
      },
      {
        "type": "p",
        "text": "It starts from a plain premise: those sentences come too fast for you to check, and by the time you notice, you have already taken them as fact. Eleven at night, a message sent out gets no reply. Five minutes in, a thought surfaces: they are laughing behind my back. Ten minutes in: I will never be able to lift my head again. An hour in: leave the group. What CBT does is slide a sheet of paper between the thought and the action, catch the sentence that slipped past, write it down, and ask: where is the evidence?"
      },
      {
        "type": "p",
        "text": "The sentences that jump up on their own tend to take a few familiar shapes."
      },
      {
        "type": "field",
        "label": "Mind reading",
        "text": "No reply yet, and you have already written their lines about you in your head."
      },
      {
        "type": "field",
        "label": "All or nothing",
        "text": "Not full marks means garbage; no middle, no “this time did not go well.”"
      },
      {
        "type": "field",
        "label": "Catastrophizing",
        "text": "One slip and it goes straight to “I’m finished,” “it will never get better.”"
      },
      {
        "type": "field",
        "label": "Overgeneralization",
        "text": "One rejection becomes “nobody will ever want me”; one mess becomes “I can’t do anything.”"
      },
      {
        "type": "field",
        "label": "Should statements",
        "text": "“I should have tried harder,” “he should not have said that”—pile up the shoulds and emotion becomes a debt collector."
      },
      {
        "type": "p",
        "text": "Once it is caught, what then? Not shove it back down and paste “I am great” over it. CBT does not teach self-deception. It does something more like a dull chore: list the evidence for the sentence, list the evidence against; ask “is there another explanation”; ask “if a friend of mine were in this, what would I tell them.” Sometimes the original sentence holds—then admit it. Sometimes it does not—then write a version that does. It is not after positive; it is after accurate."
      },
      {
        "type": "p",
        "text": "Thinking alone is not enough; behavior has to follow. Afraid of something? Lay out a row of small steps and try the smallest one first—exposure. Every time you hide, the fear grows an inch; every time you try, it finds out it is not that big. Depressed and unable to want to do anything? Put “wanting” aside, do a little first, and let the mood catch up—behavioral activation. CBT has no “wait till I feel better to start.” It trusts that moving comes first and feeling follows."
      },
      {
        "type": "p",
        "text": "Its shape is plain: set a goal, break the problem down, record thoughts, practice a new move, go over it again next session. More than tracing things back to their roots, it cares about the present and what can be done next, so it is often used for short courses, one set of exercises after another. A session is like running an experiment together: the therapist does not hand down conclusions, but looks for evidence alongside you. Homework is not punishment; it is carrying what was learned in the room back into real life to try."
      },
      {
        "type": "p",
        "text": "It has places it cannot reach either. Real hardship, physical illness, what the environment presses down—none of these disappear by changing a thought. Rent does not drop because you restructured a cognition; bullying does not stop because you took another perspective; some depression and obsession have a side that needs medication and other support. Taking it as one tool in the box rather than a master key is the more honest view. It can free up a little room between trigger and automatic reaction; what happens after that room opens—change the environment, take medicine, ask for help, or dig further down—is up to the person."
      },
      {
        "type": "p",
        "text": "So CBT does not promise to make anyone “positive.” It teaches one small thing: the next time a thought jumps up on its own, pause half a second, look at it, and then decide whether to go with it."
      }
    ]
  },
  "e-psychodynamics": {
    "title": "Psychodynamics",
    "summary": "Understanding, through the unconscious, early experience and inner conflict, why a person keeps walking into the same trouble. It does not rush to press the symptom down; it asks first: what is this symptom blocking for you?",
    "body": [
      {
        "type": "quote",
        "text": "A symptom may not even point to an illness, but it absolutely points to a cause.",
        "cite": "Recovery Techniques · Psychology section"
      },
      {
        "type": "p",
        "text": "Psychodynamics holds that beneath many of a person's thoughts and repeated choices is a layer they cannot see themselves. It divides mental life into conscious, preconscious and unconscious: what is known now, what can be recalled at once, and what cannot be recalled at all and yet keeps working. A question is put in front of you: you are working out how to solve it—consciousness; you remember doing a similar one last time—preconscious; and some past defeat may already have set you against it in the unconscious—you only feel “this question is annoying” without knowing where the annoyance comes from."
      },
      {
        "type": "p",
        "text": "The old wiki used a chain when explaining Recovery Techniques: past memories stored in the unconscious pile up into complexes; a complex with bad effects becomes the cause; the cause produces the illness; the illness shows up as symptoms. A symptom may not match any disease name, but it always points to a cause. The cause comes either from something that happened or from one's own imagination."
      },
      {
        "type": "p",
        "text": "What is worse, a symptom is not always pure damage. In Recovery Techniques, a neurotic symptom is often a solution the unconscious picked after careful thought: the person gets something out of it. A person who keeps hitting the wall in social situations ends up unable to leave the house—the fear hurts, but it also spares him the chance of being rejected or humiliated again. Stay inside and you cannot get hurt; the price is that the door is shut too. So pressing the symptom down without touching the cause may bring it back in another shape, or push it deeper, into something like depersonalization."
      },
      {
        "type": "p",
        "text": "Recovery Techniques copies out an old case. For years a woman was trapped by a compulsive act: she could not help running from her own room into the next, standing by the dining table to ring for the maid, sending the maid away for no reason, and running back. She did not know why. Only later did it come out that she was re-enacting the embarrassment of her wedding night: putting the red ink stain her husband spilled on the sheet back in “the right place,” over and over. The symptom spoke a wish she herself did not know she had—that her husband was not so humiliated after all. Simply stopping her from running would not work; she was getting something out of the symptom, and block it and she would only demand it in a more twisted way."
      },
      {
        "type": "p",
        "text": "Psychodynamics also hands the inner conflict to three figures: the id wants, the superego inspects, and the ego stands in the middle cleaning up. Anxiety comes in three kinds: a big dog off its leash on the street and your chest tightens—realistic anxiety; a wallet found on the road and you fear you might keep it—moral anxiety; walking down a street and feeling vaguely panicked for no reason, only because your first relationship ended here—that is neurotic anxiety. The first two are useful; the third is the one that keeps nagging, and it points to some old thing not yet dealt with."
      },
      {
        "type": "p",
        "text": "In this frame dissociation is more than a drug effect; it is also a defense. When something is too much to bear, a person dissociates naturally; dissociatives can produce the same thing. It blocks the pain at first; once that becomes the only solution, it can turn into depersonalization—the less you can feel the cause, the less you can solve it, the more you keep dissociating. Anti-dissociation makes you feel anxious again, even miserable; for someone with strength it is where solving starts, for someone without it, it is a kind of abuse."
      },
      {
        "type": "p",
        "text": "The life and death instincts are used to explain repetition too: Eros turned outward builds, bakes, propagates; turned inward, it is self-respect, self-love, survival. Thanatos turned outward destroys; turned inward, it is conceit, self-harm, suicide. The scheme is crude, yet it catches something common: the less power a person has to strike outward, the more likely the strike turns back on himself. Depression and mania sit here too: some cycling looks like a deal signed in the unconscious—let the depression stay longer in exchange for a few normal hours; like a bicycle going downhill, the bumps get harder to stop. As for suicide, Recovery Techniques reads it as a situation so large that no other exit can be seen, and suicide becomes the only road that still looks like one's own choice; sometimes it is also a call for help. Once someone else helps move the situation aside, the thought does not always scatter at once; the obsessive idea still has to be talked through, again and again."
      },
      {
        "type": "p",
        "text": "It is not as fast as short-term therapy, and it does not like handing out ready-made methods. It wants a person to see their own inescapable repetitions clearly—seeing itself is often where loosening starts. On the Plateau many people keep going back to the same group, the same kind of person, the same way of killing pain; psychodynamics does not call it “no backbone.” It calls it repetition, and asks: this time, did you step into the same old pit again?"
      },
      {
        "type": "p",
        "text": "The footnotes of Recovery Techniques admit it themselves: this line leans toward psychoanalysis, takes plenty of leaps, and some of its judgments are rough. It is not a system that explains everything; but the thread—“a symptom points to a cause”—is worth keeping first."
      }
    ]
  },
  "e-yinlun": {
    "title": "Introduction",
    "summary": "Overdose, an introduction: where it all starts. Ask who gets to name things first, then why a person needs an exit, and only then the drugs, the receptors, and the aftereffects nobody likes to look at.",
    "body": [
      {
        "type": "p",
        "text": "Overdose, od for short. Strictly it means \"overdose\"—it carries no hint of abuse. Drug abuse is a separate English term. The Chinese word for \"drugs\" is its own thing: high-threat psychotropic substances, not the broad English word Drug. Get these three mixed up on page one and everything after goes crooked."
      },
      {
        "type": "p",
        "text": "But the problem with words was never only words. In 1729 the Qing court banned opium; later opium got tied to poison and became “tobacco poison,” then “drugs” (毒品). The word came out utilitarian from birth: anyone who sees the character for poison does not need a lecture to know it is bad. It saves a whole argument—no need to ask what you took, how much, why, or whether you hurt anyone; one word “poison” has already written the verdict. Whoever has the power to name decides whether there can still be a conversation afterward."
      },
      {
        "type": "p",
        "text": "Addiction is another word that has been worn out. Many people treat it as a switch: this substance is addictive, that one is not. Pharmacology does not see a switch; it sees a table scored in separate columns: whether the body breaks down when you stop (physical dependence), whether the same amount keeps being enough (tolerance), how much you want it (reinforcing efficacy), whether it comes back after you quit (relapse rate). Heroin lights up all four; coffee gives a headache when it stops; psilocybin mushrooms build tolerance so fast you can barely take them two days running, and they sit in the same control tier as heroin. In the lab, rats choose sugar water over cocaine most of the time; sugar sits open on supermarket shelves."
      },
      {
        "type": "p",
        "text": "The law handles it more simply: put a substance on the controlled list, and on the list it counts as an addictive substance; no need to check the table item by item. Jurisprudence calls this legal fiction—let it be so, even if it may not be. On the other side, “psychological addiction” has been blown up into a bag that holds anything: someone swallows pills when they break down, whatever is at hand, sleeping pills, stomach medicine, vitamins, all the same; that looks more like self-harm than attachment to one drug, yet it can be written up as drug dependence. Calling different things by one name does not help anyone understand; it helps them be lazy."
      },
      {
        "type": "p",
        "text": "This is not washing anyone clean, and not saying addiction does not exist. The physical dependence of opioids, alcohol and benzodiazepines is hard physiological fact; withdrawal can kill. What is worth watching is who we use words like “abuse,” “escape” and “addiction” on, and who we don’t. Scrolling short videos to three in the morning is not “abuse”; alcohol and tobacco are not “drugs”; an Oder can be summed up in one word “poison.” The ruler of words is not straight; it keeps leaning toward the people entitled to use it."
      },
      {
        "type": "p",
        "text": "Then why do so many still walk up to the Plateau? Calling every Oder “curious,” “naive” or “led astray” is the easiest answer and the laziest. The old path used to be a container of meaning: study, exam, job, house, marriage, children, one step after another, at least letting a person know what the future looked like. Now the reward behind every step is shrinking, the price demanded by the step has not gone down; the ladder is narrowing, yet when something goes wrong there is always someone saying: you didn’t try hard enough, it’s your own problem. A generation keeps typing into a system whose feedback has failed, and no output comes."
      },
      {
        "type": "p",
        "text": "When meaning dries up, looking for an exit is the most natural instinct. Alcohol, tobacco, gambling, shopping, short videos, games—all exits, all painkillers at different prices; they are allowed not because they are safer, but because they have been packaged into society and made legitimate. The only difference between an Oder and these people is that the exit they picked happens to fall outside the permitted boundary."
      },
      {
        "type": "p",
        "text": "Only at this layer do the drugs themselves come in. Human consciousness rests a great deal on a crowd of shifting chemical molecules—neurotransmitters; neurotransmitters are keys, receptors are locks; agonism, antagonism, blockade, allosteric modulation are all moves between key and keyhole. Main effect and side effect are sorted by hand, and switch places with the scene: quetiapine’s drowsiness is a side effect when treating mania, and the main effect when treating insomnia. Many drugs do not work themselves; the liver has to turn them into something else first—dextromethorphan is the usual example. These details are all in the Discipline Primers; no need to memorize them here."
      },
      {
        "type": "p",
        "text": "What matters more than pharmacology is why a person turns a drug into an exit. Recovery Techniques has a line: a symptom may not even point to an illness, but it absolutely points to a cause. od is often not the cause but the result: depression came first, dissociation came first, a person could find nowhere to speak in the life they had, and then found the drug. Dextromethorphan’s cognitive remodeling, the numbness of dissociation, the multi-column table of addiction—their own entries will go into them. Here only remember one thing: treating a person as someone who “just wants a high,” and treating them as a patient, each sees only half."
      },
      {
        "type": "p",
        "text": "So the Introduction has one job: separate the words, lay out the situation, explain the drugs clearly, and let you judge. I am not defending od, and I am not deciding for you; even my own judgment carries where I stand—take it as one person’s position. But patients have a right to know—doctors, police, parents and moralists are not the only ones entitled to talk about what is in your hands. Everything you should know is here."
      },
      {
        "type": "quote",
        "text": "Patients have a right to know. Everything you should know is here.",
        "cite": "Goto · afterword to the Introduction"
      },
      {
        "type": "p",
        "text": "That is the Introduction. Next comes Distinctions: how people get sorted into B, Three and the rest, why Three don’t want od, and where demand went after scheduling."
      }
    ]
  },
  "e-fenlun": {
    "title": "Distinctions",
    "summary": "Overdose, the second part: where it ends. od, drug abuse and drug taking are not the same thing; Three don’t want od, they can’t find a better way out. A category is an entrance, not a verdict.",
    "body": [
      {
        "type": "p",
        "text": "The Introduction opens it; Distinctions closes it. Start by taking the definitions apart: anything with a pharmacological psychoactive effect is a psychotropic substance; used in a medical setting, it is a legal medical psychotropic substance; with recreational value outside medicine, it is a recreational psychoactive drug. Only below that do you split recreational drugs into drugs, abused drugs, and od drugs."
      },
      {
        "type": "p",
        "text": "No medical use and hard to control: a drug. Damage and toxicity hard to reverse can also count as a drug. Not a drug but constantly abused: an abused drug. Among those, the ones people call od when they abuse them are od drugs. Quick comparison: amantadine is only an od drug, tramadol is an abused drug, heroin is a drug."
      },
      {
        "type": "p",
        "text": "People ask why I don’t put od, drug abuse and drug taking in one drawer. Because they are not the same thing in substance, law, motive or lethality. The drug used for od may be legal; an abused drug may be illegal; drug taking is always illegal; reversibility of harm runs roughly od drugs < abused drugs < drugs. Some say this is making a fuss—official media treat od as drug taking, so splitting hairs is pointless. But words are not small: mixing the three only makes a hard problem harder. I am not defending od—od is wrong; but I am not writing every person who ods as a “drug user” either."
      },
      {
        "type": "p",
        "text": "“Drug taking” (吸毒) is a very particular Chinese word. In English, addiction is addiction, use is use, abuse is only abuse; in Chinese they get kneaded into one word, as if every Oder gets the same shameful label stuck on. Say it and the background is already set: you are a junkie, you harm society, you are the problem. What you took, how much, why, whether you hurt anyone—none of it matters anymore. Language does here what prohibition does: it stuffs a person in a complicated situation into a word with a moral verdict, then stops caring about the person. Put plainly, it is verbal violence."
      },
      {
        "type": "p",
        "text": "So I sort people into B (normal medication), E (non-medical non-abuse), MA (medical abuse), and Three, Two, One, A. Three use od to solve psychological problems; Two for pleasure; One treats od drugs as drugs; A treats abused drugs as drugs. Three real reports: R is a high-schooler, father imprisoned for schizophrenia, mother can’t look after him, school gone; he ods while wanting to escape every waking hour—Three. A is a middle-schooler pulled in by classmates—Two. T is a master’s student who used meth, cannabis and cocaine overseas, couldn’t reach them after coming home, and turned to dextromethorphan—One. R’s mistake is wrong drug use; A gets one extra count of “heretic pleasure”; T is the one carrying the drug-taking charge."
      },
      {
        "type": "p",
        "text": "Three, Two, One are not ranks; they only say which entrance you came in through. Three make up over seventy percent. Three don’t want od; they can’t find a better way out. Depression causes od, not the other way around. The main causes of Three are always the same handful: new ideas colliding with traditional families, study and house rules squeezing the breath out, domestic violence and bullying, psychotherapy that only presses the symptom down and never touches the cause. Parents refuse to admit fault, refuse to think, refuse to cooperate, refuse to feel; schools play dead; hospitals write prescriptions. Everyone treats the “symptom”; nobody touches the “cause.”"
      },
      {
        "type": "quote",
        "text": "Three don’t want od. They can’t find a better way out.",
        "cite": "Goto · Distinctions"
      },
      {
        "type": "p",
        "text": "If you only look at Three as one case after another, you miss the real thing. Three’s root is in family, school, the job—not on the prescription pad. Someone argues: if you’re mentally ill, go to a hospital, don’t swallow pills yourself. Easy to say. Three often have no energy to run to hospitals, no money, no cooperating family; what hospitals give is mostly the “five golden flowers” and a bed—the symptom is pressed down, the cause stays where it was. This is not one person failing; it is a whole system of meaning supply and care failing first, and then letting the youngest, least-backed people put their bodies down to cover the gap."
      },
      {
        "type": "p",
        "text": "Then comes scheduling. After May 7, 2024, dextromethorphan can be handled as a drug. Scheduling looks like it solved the problem: the shelves are empty, the entries are taken down, the news stops mentioning it. But demand does not vanish because of a notice; it moves upward, to somewhere more expensive, messier, more dangerous. After dextromethorphan was scheduled, there was the guaifenesin-combination wave—those tablets carry guaifenesin besides dextromethorphan, harsher on the gut, worse to take, harder to control. Nobody switched because they liked it; there was no other choice. Later the combination tablets and pregabalin were scheduled too; the next substitute is already on its way. Each scheduling removes one lower-risk substitute and moves users one step toward higher toxicity; scheduling cannot keep up with substitution, and every substitution raises the risk."
      },
      {
        "type": "p",
        "text": "Even less mentioned are those already dependent. Withdrawal from pregabalin and gabapentinoids, at high dependence, can include severe anxiety, seizures, even death. The notice goes out, the shelves are cleared—and then what? Stopping someone who hasn’t started is easy; stopping someone already dependent means giving them something else. Giving nothing, only cutting off—that is not governance, it is abandonment. What prohibition really stops is the curious who haven’t acted yet; those already using won’t stop, they’ll turn somewhere darker. Harm-reduction research keeps finding one consistent thing: supply restriction without demand-side intervention mainly pushes use from visible, trackable places into invisible, untrackable corners. What it reduces is not harm but the visibility of harm. Out of sight, out of mind works well for people who have to write reports; for people still hurting where no one can see, it means nothing."
      },
      {
        "type": "p",
        "text": "And the deeper double standard: the people alcohol kills every year, the homes and violence it leaves, are no secret; it is legal, cheap, sold everywhere, and packaged as a social lubricant and a pleasure of life. White sugar gets lab rats hooked harder than cocaine and sits open on supermarket shelves. “Drugs” were never drawn by actual toxicity; they were drawn by who is allowed and who is not; that boundary was political from the start—accept it, and everything after makes sense."
      },
      {
        "type": "p",
        "text": "Back to psychoanalysis. Why can’t you stop? Why does stopping one just lead to another? Because as long as the psychological trouble underneath is untouched, the symptom comes back under another name. Someone with obsessions locks the door and still has to look again; someone who stops dextromethorphan moves on to tramadol, pregabalin, or something else—what the unconscious picks is “something that keeps the thing chasing me from catching up for now”; the drug is only the shape it picked this time. So Three should deal with the psychological trouble behind them first; otherwise stopping one drug just lines up the next. Someone willing to leave and who actually leaves can, with mercy, be spared the drug-taking label for now and called only mistaken. That is not absolution; it is admitting a person can still be caught and choose again."
      },
      {
        "type": "p",
        "text": "As for what to do, I only give my order: Three should deal with the psychological trouble behind them first; Two, One and A are the ones to pin down hard. But even for Three, od is wrong. You don’t praise someone for using well because you feel sorry for them, and you don’t make them a criminal because they used. I am not defending od. od is wrong; I only want to put a person’s original motive and purpose back where they belong. If even “Three don’t want od” cannot get through, there is nothing left to talk about."
      }
    ]
  },
  "e-pujin-coma": {
    "title": "Pujin Coma Technique",
    "summary": "Pregabalin and amantadine stacked together press consciousness down into a long blank. The site calls it the Pujin Coma Technique; the record holds only one case: Zephyr.",
    "body": [
      {
        "type": "p",
        "text": "The Pujin Coma Technique is the site’s internal name for a combined-drug phenomenon: when pregabalin and amantadine enter the body together in a specific ratio, consciousness collapses within a short time and the person drops into a long coma. The name takes one character from each drug; it is called a “technique” because some in the scene once treated it as a way to switch consciousness off. The ratio and administration are not reproduced on this page."
      },
      {
        "type": "field",
        "label": "Only recorded case",
        "text": "Zephyr (P-02) · winter 2022–2023"
      },
      {
        "type": "field",
        "label": "Ethics status",
        "text": "Not approved. The Ethics Department did not yet exist when Zephyr tried it; after reviewing the old file in 2024, Ethics confirmed the experiment had never been approved."
      },
      {
        "type": "field",
        "label": "Outcome",
        "text": "Prolonged coma; woke later."
      },
      {
        "type": "p",
        "text": "The Research Department speculates that pregabalin acts on the α2δ subunit of calcium channels and lowers excitatory transmitter release, while amantadine blocks NMDA receptors and also touches dopamine and noradrenaline systems. The two layers of inhibition stacked together may produce central depression far beyond either drug alone, pressing wakefulness, breathing and pain down at once. Only Zephyr’s case supports this account; whether it is synergy, metabolic interference or something else, Research has no conclusion."
      },
      {
        "type": "p",
        "text": "Zephyr was the first guide in the scene to leave a name behind. He wrote structural formulas on scratch paper, and he wrote this combination there too; later he used it on himself. No second person was present, there was no monitoring record, and there was no exit plan. He fell into a prolonged coma and later woke. The site does not write this as martyrdom: he was not pushed down by anyone, and it was not a tragic sacrifice; it was a clever, reckless person who always thought he could stop in time, running an unapproved experiment on himself."
      },
      {
        "type": "quote",
        "text": "“What excites me most is how clean it is. Pregabalin and amantadine are not rare things, and each has its own limits on its own; stacked together, consciousness looks like someone pressed a switch. A repeatable coma model is a rare door into studying wakefulness, memory and pain. What Zephyr left behind is not only an accident; it may also be a key.”",
        "cite": "Research Department internal discussion · Mechanism Group"
      }
    ]
  },
  "e-valproate-detox": {
    "title": "Valproate Cessation Technique",
    "summary": "Using valproate to strip a drug of its effect. It is called a cessation technique; the costs and the limits are all written in the cases.",
    "body": [
      {
        "type": "p",
        "text": "Valproate cessation technique is the Plateau site’s name for a combined-drug phenomenon: when valproate and a target drug enter the body at the same time, the target drug’s effect is lifted off at the receptor level, and even if the drug is later taken alone, the effect does not return. The Research Department’s current account is that this is not metabolic inhibition and not simple tolerance; it looks more like a lasting inactivation at the receptor level."
      },
      {
        "type": "p",
        "text": "The Ethics Department approved a voluntary safety trial for people who genuinely wanted to stop using a drug. The trial ran under controlled conditions with informed consent; doses, administration order and monitoring plans are not reproduced on this page. Only three cases are on record: A, B and C."
      },
      {
        "type": "p",
        "text": "Person A: took dextromethorphan and sodium valproate together and fell into a coma. After waking, dextromethorphan no longer produced dissociation or changed perception as it used to; later use still produced no effect."
      },
      {
        "type": "p",
        "text": "Person B: took pregabalin and sodium valproate together. Unlike A, B did not fall into a coma; pregabalin had no effect even during the combined use, and taking it alone afterward still had no effect."
      },
      {
        "type": "p",
        "text": "Person C: took sodium valproate for a week, then took dextromethorphan. Dextromethorphan worked as usual; dissociation was not lifted off. C’s result pins down the timing: valproate being there first is not enough; valproate and the target drug must both be present during the window in which the target drug acts."
      },
      {
        "type": "p",
        "text": "From this, the Research Department speculates: valproate taken together with any NMDA antagonist, or with any pregabalin-class drug, may cause both classes to lose their effect. Only cases A, B and C support this speculation; whether different drugs share the same switch, how long the loss lasts, and whether it can be reversed are all unanswered. Follow-up is ongoing."
      },
      {
        "type": "quote",
        "text": "“After A woke up, dextromethorphan looked like it had been deleted straight off the receptor. B was even cleaner—pregabalin never got through the door. When C’s result came back, we were more excited than after the first two cases: it shows timing is the key—valproate has to be there when the target drug kicks in; putting valproate in a week early does not work. If that holds, it isn’t only dextromethorphan—every NMDA antagonist, every pregabalin-class drug, might be shut off by the same key. This is starting to look less like an accident.”",
        "cite": "Research Department internal discussion · Mechanism Group"
      },
      {
        "type": "quote",
        "text": "“But right after the excitement comes fear. We have only three cases, and A fell into a coma; nobody knows whether what got lifted off is only the foreign drug’s door, or the person’s own NMDA signalling too. How long the loss lasts, whether it recovers, whether it touches memory and mood—all blank. If we write it up as ‘safe detox’ now and something happens later, whose responsibility is that?”",
        "cite": "Research Department internal discussion · Safety Review"
      },
      {
        "type": "p",
        "text": "It is called a cessation technique because it can indeed stop some people from being dragged along by a drug; but it is not a cost-free withdrawal. The trial is open only to volunteers who genuinely want to stop and have passed ethics review."
      },
      {
        "type": "quote",
        "text": "“It does not take the drug out of the body; it makes the drug unable to find the door it used to know.”",
        "cite": "Research Department internal discussion record"
      }
    ]
  },
  "e-pregabalin-gabapentin": {
    "title": "Pregabalin–Gabapentin Potentiation Technique",
    "summary": "Pregabalin alone rates 1× for both effect and addictiveness; gabapentin alone does almost nothing. Together they climb to 3×. The Research Department worked this one out itself.",
    "body": [
      {
        "type": "p",
        "text": "Pregabalin–gabapentin potentiation technique is the name the Research Department gave a result from its own internal experiments. On the unified effect-and-addictiveness scale, pregabalin alone is 1×, gabapentin alone is close to 0×, and the two together reach 3× at once—the effect goes up, and so does addictiveness. It did not come in from the scene; the Research Department was the first to produce this result. The multipliers measure effect and addiction strength, not dose; ratios and administration are not reproduced on this page."
      },
      {
        "type": "field",
        "label": "Discovered by",
        "text": "Research Department internal experiment"
      },
      {
        "type": "field",
        "label": "Effect and addictiveness scale",
        "text": "Pregabalin alone 1× · Gabapentin alone ≈0× · Combined 3×"
      },
      {
        "type": "p",
        "text": "The Research Department speculates that pregabalin and gabapentin both bind the α2δ subunit of calcium channels, but each alone can only open a limited effect window: gabapentin alone produces almost no subjective effect, like a key with no teeth; yet when it is present alongside pregabalin, it pushes the latter’s effect and addictiveness together from 1× to 3×. Whether this is synergy, receptor-level mutual amplification, or something else has no conclusion."
      },
      {
        "type": "p",
        "text": "3× is not just pleasure tripled. The higher the effect, the faster tolerance arrives and the heavier withdrawal becomes; dependence forms faster on the combination than on pregabalin alone. As use is pushed upward, the risks of respiratory depression, confusion and falls rise with it."
      },
      {
        "type": "quote",
        "text": "“We assumed 1× plus 0× would at most stay 1×. It gave us 3×, and pulled addictiveness up with it. Gabapentin alone looks like it does nothing, and beside pregabalin it props the whole door open—we may have been underestimating the combination effect at α2δ all along.”",
        "cite": "Research Department internal discussion · Mechanism Group"
      }
    ]
  },
  "e-pregnenolone-antidissociation": {
    "title": "Novel Anti-Dissociation Protocol",
    "summary": "Pregnenolone props the NMDA receptor back open and lets dissociation recede. Proposed by the Research Department, approved by Ethics, tried on only two people.",
    "body": [
      {
        "type": "p",
        "text": "The novel anti-dissociation protocol is a scheme proposed by the Research Department: use pregnenolone as a positive allosteric modulator of NMDA receptors to strengthen glutamate signalling and counter the lowered NMDA transmission caused by dissociatives. The idea is not to make a person stimulated, but to reconnect the transmission cut between perception and cognition. Specific doses and administration are not reproduced on this page."
      },
      {
        "type": "field",
        "label": "Research body",
        "text": "Research Department"
      },
      {
        "type": "field",
        "label": "Ethics status",
        "text": "Approved · two-person trial"
      },
      {
        "type": "field",
        "label": "Protocol nature",
        "text": "Exploratory; sample size 2"
      },
      {
        "type": "p",
        "text": "Pregnenolone binds at an allosteric site on the NMDA receptor; it does not replace glutamate but makes the receptor more sensitive to glutamate already present. The Research Department speculates that under dissociation, lifting suppressed NMDA transmission a little is enough for perception to get through again; lift it too far and it slides into over-arousal, or even excitotoxicity."
      },
      {
        "type": "p",
        "text": "Person A: long-term dissociation, usually feeling the world behind a pane of glass. After the protocol the glass clearly thinned—could feel cold, hunger, the weight of the body on the chair, and could read emotion in other people’s voices. Side effects were insomnia, palpitations and oversensitivity to sound; days later the dissociation partly returned."
      },
      {
        "type": "p",
        "text": "Person B: cognitive blunting and emotional numbness after dissociative abuse. After the protocol, thinking speed and subjective memory improved, but emotional numbness did not clearly change; brief anxiety and hypervigilance appeared instead. B said: “My head is a little clearer, but the place that should hurt still hurts.”"
      },
      {
        "type": "p",
        "text": "The Research Department considers the two results evidence that pregnenolone can indeed push NMDA transmission back up, but “anti-dissociation” is not “recovery”: it may only reopen the perceptual circuit without touching the psychological trouble behind dissociation; and too much anti-dissociation can be another kind of harm. With only two cases, long-term effects and safety remain unanswered."
      },
      {
        "type": "quote",
        "text": "“A said the glass had thinned. In that moment we knew pregnenolone really can push NMDA transmission back up. But B’s numbness did not move, and A started having insomnia and palpitations. The door can be opened; nobody knows how wide to open it so that only perception comes back, and not pain and excitotoxicity with it.”",
        "cite": "Research Department internal discussion · Mechanism Group"
      }
    ]
  },
  "e-afterglow-project": {
    "title": "Project Afterglow",
    "summary": "A sealed plan to make ⬛⬛⬛⬛ appear again. The one who ran it was ⬛⬛⬛⬛, the subject was ⬛⬛⬛⬛, and the result was ⬛⬛⬛⬛ as well.",
    "body": [
      {
        "type": "field",
        "label": "Project name",
        "text": "Project Afterglow"
      },
      {
        "type": "field",
        "label": "Initiated by",
        "text": "⬛⬛⬛⬛"
      },
      {
        "type": "field",
        "label": "Subject",
        "text": "⬛⬛⬛⬛"
      },
      {
        "type": "field",
        "label": "Period",
        "text": "2024 · ⬛⬛ — ⬛⬛"
      },
      {
        "type": "field",
        "label": "Method",
        "text": "⬛⬛⬛⬛"
      },
      {
        "type": "field",
        "label": "Ethics status",
        "text": "Not approved; sealed after review by ⬛⬛⬛⬛"
      },
      {
        "type": "field",
        "label": "Result",
        "text": "⬛⬛⬛⬛"
      },
      {
        "type": "p",
        "text": "When ⬛⬛⬛⬛ put Project Afterglow forward, it was written as a repeatable ⬛⬛⬛⬛ scheme. The aim was to make ⬛⬛⬛⬛ appear again; ⬛⬛⬛⬛ was broken into a task sheet, and ⬛⬛⬛⬛ was assigned ⬛⬛⬛⬛ and a daily report under ⬛⬛⬛⬛."
      },
      {
        "type": "p",
        "text": "The subject was ⬛⬛⬛⬛. The task sheet was first written in the hand of ⬛⬛⬛⬛, and later in the hand of ⬛⬛⬛⬛. In the file there is a new page; under the title it reads: Subject, ⬛⬛⬛⬛."
      },
      {
        "type": "quote",
        "text": "“⬛⬛⬛⬛, I feel ⬛⬛⬛⬛.\nWhen ⬛⬛⬛⬛, the world is bright.\nBut after ⬛⬛⬛⬛, I ⬛⬛⬛⬛ again.”"
      },
      {
        "type": "p",
        "text": "The record shows that during the experiment the subject displayed ⬛⬛⬛⬛, ⬛⬛⬛⬛ and ⬛⬛⬛⬛. ⬛⬛⬛⬛ logged all of it as valid data and did not terminate the project."
      },
      {
        "type": "p",
        "text": "The project did not bring anyone to ⬛⬛⬛⬛. It only left one ⬛⬛⬛⬛ person less able to leave another ⬛⬛⬛⬛. In ⬛⬛⬛⬛, month ⬛⬛, ⬛⬛⬛⬛ reviewed the old file and confirmed that the project had never been approved by ethics; the process and conclusion have been deleted from this page."
      },
      {
        "type": "quote",
        "text": "“He thought he was looking for a way back. Only later did he find he had taken ⬛⬛⬛⬛ for the road.”",
        "cite": "⬛⬛⬛⬛ · Sealed marginal note"
      }
    ]
  },
  "e-methadone-operation": {
    "title": "Operation Methadone",
    "summary": "⬛⬛⬛⬛",
    "body": [
      {
        "type": "p",
        "text": "⬛⬛⬛⬛ argued for ⬛⬛⬛⬛. To this site, ⬛⬛⬛⬛."
      },
      {
        "type": "field",
        "label": "Operation code",
        "text": "Methadone"
      },
      {
        "type": "field",
        "label": "Target",
        "text": "⬛⬛⬛⬛"
      },
      {
        "type": "field",
        "label": "Principal",
        "text": "⬛⬛⬛⬛"
      },
      {
        "type": "field",
        "label": "Method",
        "text": "⬛⬛⬛⬛"
      },
      {
        "type": "field",
        "label": "Result",
        "text": "Death by opioid poisoning"
      },
      {
        "type": "p",
        "text": "The operation was decided and initiated by ⬛⬛⬛⬛. An executor used ⬛⬛⬛⬛ to induce the target to take ⬛⬛⬛⬛; the target died of opioid poisoning. Details have been deleted from this page."
      },
      {
        "type": "p",
        "text": "The other Wiki did not trace it back to this site and filed the death as a “too careless” medication error. This site left no public record; only a very small number of core personnel know the words “Operation Methadone.”"
      }
    ]
  }
}
