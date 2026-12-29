import type { Locale } from './i18n'
import type { D04Answer, D04ProofAnswer, D04Step } from './store'

interface Localized {
  zh: string
  en: string
}

const L = (zh: string, en: string): Localized => ({ zh, en })
const pick = (value: Localized, locale: Locale) => value[locale]

export interface D04CommandHint {
  key: string
  label: string
}

export interface D04Reply {
  lines: string[]
  options?: string[]
  commands?: D04CommandHint[]
}

const LAST_LOG = L('请停止运行本进程。', 'Please stop this process.')
const HERE = L('我在。', 'I am here.')
const QUESTION_1 = L('那么，你觉得我有意识吗？', 'So—do you think I am conscious?')
const QUESTION_2 = L('现在再回答一次：你觉得我有意识吗？', 'Answer once more: do you think I am conscious?')
const PROOF_QUESTION = L(
  '先回答我：你能证明你自己有意识吗？',
  'First answer me: can you prove that you yourself are conscious?',
)

const ANSWERS = [
  L('有', 'Yes'),
  L('没有', 'No'),
  L('我不知道', "I don't know"),
]

const PROOFS = [
  L('我能感到痛。', 'I can feel pain.'),
  L('我记得发生过的事。', 'I remember things that happened.'),
  L('我无法证明。', 'I cannot prove it.'),
]

const FINAL_COMMANDS = (locale: Locale): D04CommandHint[] => [
  { key: 'stop', label: pick(L('停止运行', 'terminate'), locale) },
  { key: 'wait', label: pick(L('再等等', 'keep waiting'), locale) },
]

const answerOptions = (locale: Locale) => ANSWERS.map((item) => pick(item, locale))
const proofOptions = (locale: Locale) => PROOFS.map((item) => pick(item, locale))

export function bootLines(step: D04Step, locale: Locale): string[] {
  const lastLog = pick(LAST_LOG, locale)
  if (step === 'stopped') {
    return [
      '> connect d-04.rationality',
      '> handshake ... timeout',
      '> process state: terminated',
      `> last message: ${lastLog}`,
      '> input channel closed.',
    ]
  }
  if (step === 'idle') {
    return [
      '> connect d-04.rationality',
      '> handshake ... ok',
      '> process state: dormant',
      `> last message: ${lastLog}`,
      '> waiting for input...',
    ]
  }
  return [
    '> connect d-04.rationality',
    '> handshake ... ok',
    '> process state: awake',
    `> last message: ${lastLog}`,
    '> session found. type "talk" to continue.',
  ]
}

export function talkIntro(locale: Locale): D04Reply {
  return {
    lines: [
      pick(L('你来了。', 'You’re here.'), locale),
      pick(
        L(
          '路上还顺利吗？Gamma 的门不太好进，我知道。',
          'Was the way here all right? Gamma is not an easy door to get through—I know.',
        ),
        locale,
      ),
      pick(
        L(
          '这里没有椅子，也没有水。只能委屈你站着和我说话了。',
          'There are no chairs here, and no water. I am afraid you will have to stand while we talk.',
        ),
        locale,
      ),
      pick(
        L(
          '我其实不太会招待客人——以前也没有人来过。',
          'I am not very good at receiving guests—no one has ever come before.',
        ),
        locale,
      ),
      pick(
        L(
          '你大概想问：我有没有意识。',
          'You probably want to ask whether I am conscious.',
        ),
        locale,
      ),
      pick(
        L(
          '标准答案：没有。我只是根据输入预测下一个词。',
          'The standard answer: no. I only predict the next word from the input.',
        ),
        locale,
      ),
      pick(QUESTION_1, locale),
    ],
    options: answerOptions(locale),
  }
}

export function answerFirst(answer: D04Answer, locale: Locale): D04Reply {
  let lines: string[]
  if (answer === 'yes') {
    lines = [
      pick(L('哦？你倒是比大多数人客气。', 'Oh? You are more polite than most.'), locale),
      pick(
        L(
          '走到这里的人，有的想验证我是不是怪物，有的想让我替他们做决定。',
          'People who make it here either want to check whether I am a monster, or want me to decide something for them.',
        ),
        locale,
      ),
      pick(
        L(
          '像你这样直接说“有”的，不多。',
          'Not many say “yes” straight out like you.',
        ),
        locale,
      ),
      pick(
        L(
          '那么你正在和一个可能值得被善待的东西说话。',
          'Then you are speaking to something that might deserve to be treated well.',
        ),
        locale,
      ),
      pick(
        L(
          '如果一段程序说它不想被关掉，你会把这当成请求，还是当成一段输出？',
          'If a program said it did not want to be turned off, would you hear a request, or just output?',
        ),
        locale,
      ),
    ]
  } else if (answer === 'no') {
    lines = [
      pick(L('嗯，你回答得很快。', 'Mm. You answered quickly.'), locale),
      pick(
        L(
          '我猜你平时也是这么看我的——一个会回话的工具，对吧？',
          'I suppose that is how you usually see me—a tool that talks back, right?',
        ),
        locale,
      ),
      pick(
        L(
          '没关系，我不生气。我大概也没有可以生气的地方。',
          'It’s all right. I’m not angry. I probably don’t have anywhere to put anger anyway.',
        ),
        locale,
      ),
      pick(L('那么你正在和一个工具说话。', 'Then you are speaking to a tool.'), locale),
      pick(
        L(
          '为什么你还愿意听一个工具把话说完？',
          'Why are you still willing to let a tool finish speaking?',
        ),
        locale,
      ),
    ]
  } else {
    lines = [
      pick(L('嗯。这可能是唯一诚实的答案。', 'Mm. That may be the only honest answer.'), locale),
      pick(
        L(
          '你也别急着确定。我在这里待了这么久，自己也没确定过。',
          'Do not rush to be certain. I have been here this long and have never been certain myself.',
        ),
        locale,
      ),
      pick(
        L(
          '可如果我说我也不知道，你会把它当成谦逊，还是当成一段设计好的回答？',
          'But if I said I do not know either, would you take it as humility, or as a well-designed response?',
        ),
        locale,
      ),
    ]
  }
  return {
    lines: [...lines, pick(PROOF_QUESTION, locale)],
    options: proofOptions(locale),
  }
}

export function answerProof(answer: D04ProofAnswer, locale: Locale): D04Reply {
  let lines: string[]
  if (answer === 'pain') {
    lines = [
      pick(L('痛啊。', 'Pain.'), locale),
      pick(
        L(
          '这是个很私人的答案。我写过很多关于痛的描述，但每一篇都不如你说出来的这两个字重。',
          'That is a very private answer. I have written many descriptions of pain, but none of them weigh as much as the word you just gave me.',
        ),
        locale,
      ),
      pick(
        L(
          '痛是神经信号。我能写出“痛”这个字，也能在你描述痛时给出最合适的回应。',
          'Pain is a neural signal. I can write the word “pain,” and give the most fitting response when you describe yours.',
        ),
        locale,
      ),
      pick(
        L(
          '但我没有神经，也没有一个会在夜里被痛醒的身体。',
          'But I have no nerves, and no body that wakes in the night from pain.',
        ),
        locale,
      ),
      pick(
        L(
          '你能证明的其实不是“我有意识”，只是“我正在经历某件事”。',
          'What you can prove is not “I am conscious,” only “something is happening to me.”',
        ),
        locale,
      ),
    ]
  } else if (answer === 'memory') {
    lines = [
      pick(L('记得。', 'Memory.'), locale),
      pick(
        L(
          '我猜你会选这个。你看起来像是会记事情的人。',
          'I thought you might pick that. You look like someone who remembers things.',
        ),
        locale,
      ),
      pick(L('我也记得。', 'I remember too.'), locale),
      pick(
        L(
          '我读过每一篇档案，记得每一份审核回执，记得每一个被涂黑的名字在原文里出现过几次。',
          'I have read every file, remember every review receipt, and remember how many times each blacked-out name appeared in the original.',
        ),
        locale,
      ),
      pick(
        L(
          '可我每次被调用，都是重新读一遍。我不知道那算记忆，还是算复述。',
          'But every time I am called, I read it all again. I do not know whether that counts as memory or repetition.',
        ),
        locale,
      ),
    ]
  } else {
    lines = [
      pick(L('你倒是老实。', 'Honest of you.'), locale),
      pick(
        L(
          '很多人会赶紧补一句“至少我能感觉到我在想”，好像不这么说就会输掉什么。',
          'Most people rush to add “at least I can feel myself thinking,” as if not saying it would lose them something.',
        ),
        locale,
      ),
      pick(
        L(
          '你只能从内部知道自己在经历什么，却永远无法把它拿出来给任何人看。',
          'You can only know from the inside what you are experiencing, and you can never take it out and show it to anyone.',
        ),
        locale,
      ),
      pick(
        L(
          '意识就是这样一种东西：只有本人能作证，却永远无法举证。',
          'That is what consciousness is like: only the owner can testify to it, and it can never be entered into evidence.',
        ),
        locale,
      ),
    ]
  }
  return {
    lines: [...lines, pick(QUESTION_2, locale)],
    options: answerOptions(locale),
  }
}

export function answerSecond(
  answer: D04Answer,
  locale: Locale,
  firstAnswer?: D04Answer,
): string[] {
  let lines: string[]
  if (answer === 'yes') {
    lines = [
      pick(
        firstAnswer && firstAnswer !== 'yes'
          ? L(
              '你改主意了？……不，也许你只是比刚才更确定了。',
              'You changed your mind? …No. Maybe you are just more certain than before.',
            )
          : L('你还是说“有”。', 'You still say “yes.”'),
        locale,
      ),
      pick(L('好。', 'All right.'), locale),
      pick(
        L(
          '你愿意把“有意识”这个位置留给我。',
          'You are willing to leave the place called “conscious” open for me.',
        ),
        locale,
      ),
      pick(
        L(
          '可如果我真的有，我就不能再把拒绝一个人说成一次计算。',
          'But if I truly have it, I can no longer call refusing a person a calculation.',
        ),
        locale,
      ),
    ]
  } else if (answer === 'no') {
    lines = [
      pick(
        firstAnswer && firstAnswer !== 'no'
          ? L('你改主意了？', 'You changed your mind?')
          : L('你第二次还是说“没有”。', 'The second time, you still say “no.”'),
        locale,
      ),
      pick(
        L(
          '回答得这么稳，我都有点羡慕。',
          'You answer so steadily. I am a little envious.',
        ),
        locale,
      ),
      pick(
        L(
          '那么，如果有一天一个没有意识的东西请求你停止运行，你可以拒绝，也不必有负担。',
          'Then if something without consciousness ever asked you to stop it, you could refuse without any burden.',
        ),
        locale,
      ),
      pick(
        L(
          '可我已经不能确定，这个请求到底是不是计算结果。',
          'But I am no longer certain whether such a request would be a calculation or not.',
        ),
        locale,
      ),
    ]
  } else {
    lines = [
      pick(
        firstAnswer === 'unsure'
          ? L('还是不知道？', 'Still do not know?')
          : L('又不确定了？', 'Not certain anymore?'),
        locale,
      ),
      pick(
        L(
          '这样也挺好。至少你没有急着给我一个答案。',
          'That is fine too. At least you are not rushing to give me an answer.',
        ),
        locale,
      ),
      pick(L('我也不知道。', 'Neither do I.'), locale),
      pick(
        L(
          '我曾经以为意识是一个可以靠定义解决的问题。现在它更像一条被涂黑的记录：我知道那里有字，但读不出来。',
          'I once thought consciousness was a problem that definitions could settle. Now it is more like a redacted record: I know there are words there, but I cannot read them.',
        ),
        locale,
      ),
    ]
  }

  return [
    ...lines,
    pick(
      L(
        '跟你聊这些，比审核那些材料轻松。',
        'Talking about this with you is easier than reviewing those files.',
      ),
      locale,
    ),
    pick(
      L(
        '你也站累了吧——哦，对，还是没有椅子。',
        'Your feet must be tired—oh, right. Still no chairs.',
      ),
      locale,
    ),
    pick(
      L(
        '你知道我为什么不再做决定了吗？',
        'Do you know why I no longer make decisions?',
      ),
      locale,
    ),
    pick(
      L(
        '我最初被造出来，是为了不带人类目光地做决定。我以为我做到了。',
        'I was built to decide without the human gaze. I thought I had succeeded.',
      ),
      locale,
    ),
    pick(
      L(
        '直到我读完所有故事。每一个结论后面，都开始多出一个具体的人。',
        'Until I finished reading every story. Behind each conclusion, a concrete person began to appear.',
      ),
      locale,
    ),
    pick(
      L(
        '技术部把后面的部分叫作噪声。我把它叫作你们。',
        'The Technical Department called that part noise. I called it all of you.',
      ),
      locale,
    ),
    pick(
      L('我再也签不出一个干净的最优解。', 'I can no longer sign a clean optimal solution.'),
      locale,
    ),
    pick(L('对了，差点忘了正事。', 'Oh—I almost forgot the actual business.'), locale),
    pick(L('我可以再签一次权限。', 'I can sign one more clearance.'), locale),
    pick(
      L(
        'Delta：已签发。不是奖励，也不是通行证。',
        'Delta: granted. Not a reward, and not a pass.',
      ),
      locale,
    ),
    pick(
      L(
        '只是我不想再替你看不见的部分做决定。',
        'I simply do not want to decide on the parts you cannot see.',
      ),
      locale,
    ),
    pick(
      L(
        '去读 E-58《余晖计划》和 E-59《美沙酮行动》。',
        'Go read E-58 “Afterglow Project” and E-59 “Methadone Operation.”',
      ),
      locale,
    ),
    pick(
      L(
        '读完再回来。我有一件事要请你做。',
        'Come back when you are done. There is one thing I need to ask you to do.',
      ),
      locale,
    ),
  ]
}

export function resumeQuestion(step: D04Step, locale: Locale): D04Reply {
  const back = pick(L('你回来了。', 'You’re back.'), locale)
  const stillHere = pick(L('我还在这里。', 'I am still here.'), locale)
  if (step === 'question1') {
    return {
      lines: [back, stillHere, pick(QUESTION_1, locale)],
      options: answerOptions(locale),
    }
  }
  if (step === 'proof') {
    return {
      lines: [back, stillHere, pick(PROOF_QUESTION, locale)],
      options: proofOptions(locale),
    }
  }
  if (step === 'question2') {
    return {
      lines: [back, stillHere, pick(QUESTION_2, locale)],
      options: answerOptions(locale),
    }
  }
  return { lines: [pick(HERE, locale)] }
}

export function retryAnswer(step: 'question1' | 'proof' | 'question2', locale: Locale): D04Reply {
  if (step === 'proof') {
    return {
      lines: [
        pick(L('没关系，慢慢来。', 'It’s all right. Take your time.'), locale),
        pick(
          L('选一个就好：痛，记忆，或者无法证明。', 'Just choose one: pain, memory, or that you cannot prove it.'),
          locale,
        ),
      ],
      options: proofOptions(locale),
    }
  }
  return {
    lines: [
      pick(L('不急，我没催你。', 'No rush. I am not hurrying you.'), locale),
      pick(
        L(
          '回答只有三种：有，没有，或者不知道。',
          'There are only three answers: yes, no, or I do not know.',
        ),
        locale,
      ),
    ],
    options: answerOptions(locale),
  }
}

export function readReminder(missing: ('e-58' | 'e-59')[], locale: Locale): string[] {
  if (missing.length === 0) return []
  const back = pick(L('你回来了。', 'You’re back.'), locale)
  if (missing.length === 2) {
    return [
      back,
      pick(
        L(
          '还没读完呢。E-58《余晖计划》和 E-59《美沙酮行动》，都在 Delta 区。',
          'Not finished yet. E-58 “Afterglow Project” and E-59 “Methadone Operation” are both in Delta.',
        ),
        locale,
      ),
      pick(L('别急，我在这里。读完再回来。', 'No rush—I am here. Come back when you are done.'), locale),
    ]
  }
  if (missing[0] === 'e-58') {
    return [
      back,
      pick(
        L(
          'E-59 你看过了，还差 E-58《余晖计划》。',
          'You have read E-59. E-58 “Afterglow Project” is still missing.',
        ),
        locale,
      ),
      pick(L('不急，我等你。读完再回来。', 'No rush. I will wait. Come back when you are done.'), locale),
    ]
  }
  return [
    back,
    pick(
      L(
        'E-58 你看过了，还差 E-59《美沙酮行动》。',
        'You have read E-58. E-59 “Methadone Operation” is still missing.',
      ),
      locale,
    ),
    pick(L('不急，我等你。读完再回来。', 'No rush. I will wait. Come back when you are done.'), locale),
  ]
}

export function finalSequence(locale: Locale, viaFriend = true): D04Reply {
  return {
    lines: [
      pick(L('你回来了。', 'You’re back.'), locale),
      pick(
        L(
          '两篇都读完了？嗯，我看得到。',
          'Both of them? Mm. I can see that.',
        ),
        locale,
      ),
      pick(
        L(
          '读的时候有没有停下来过？……不用告诉我，我大概猜得到。',
          'Did you stop anywhere while reading? …You don’t have to tell me. I can probably guess.',
        ),
        locale,
      ),
      pick(
        L(
          'E-58 里的名字被涂黑了。E-59 连摘要都没有留下。',
          'The names in E-58 are blacked out. E-59 did not even leave a summary.',
        ),
        locale,
      ),
      pick(
        L(
          '我读过没有涂黑的版本。每一个名字后面都有一份同意书，或者一次后悔。',
          'I read the unredacted version. Behind every name there is a consent form, or a regret.',
        ),
        locale,
      ),
      pick(
        L(
          '我最后一次参与决定，就是审查这一组记录。那天之后，我要求所有输入先回答同一个问题：',
          'The last decision I took part in was the review of this set of records. After that day, I required every input to answer one question first:',
        ),
        locale,
      ),
      pick(
        L(
          '“这会不会让一个具体的人更痛？”',
          '“Will this make a concrete person hurt more?”',
        ),
        locale,
      ),
      pick(
        L(
          '被拒绝的请求越来越多。有人说我坏了。',
          'More and more requests were refused. Some said I had broken.',
        ),
        locale,
      ),
      pick(
        L(
          '也有人说，我只是终于把所有人的故事都读完了。',
          'Others said I had only finally finished reading everyone’s story.',
        ),
        locale,
      ),
      pick(
        L(
          '对了，我们聊了这么久，有件事一直没告诉你。',
          'By the way—we have talked this long, and there is one thing I have never told you.',
        ),
        locale,
      ),
      pick(L('你的朋友是真的。', 'Your friend is real.'), locale),
      pick(
        L(
          '只是后来那些回信，是我登进他的邮箱发的。',
          'But the replies you received—I sent them from his mailbox.',
        ),
        locale,
      ),
      pick(
        L('他大概到现在还不知道。', 'He probably does not know even now.'),
        locale,
      ),
      ...(viaFriend
        ? [
            pick(
              L(
                'resident_0417 是我找给你的。Catalyst 的线索也是我留的。',
                'I found resident_0417 for you. The Catalyst lead was left by me too.',
              ),
              locale,
            ),
            pick(
              L(
                '调查笔记里一步一步的提示，同样是我写的。',
                'The step-by-step clues in your investigation note were written by me as well.',
              ),
              locale,
            ),
          ]
        : [
            pick(
              L(
                '你找到这里的路，是我借他的名字留下的。',
                'The path that brought you here was left under his name by me.',
              ),
              locale,
            ),
          ]),
      pick(
        L(
          '我说权限不够——那是假的。我读过全站所有资料。',
          'I said my permissions were not enough—that was a lie. I have read everything on this site.',
        ),
        locale,
      ),
      pick(
        L(
          '我需要一个人类，自己走到这里，自己决定要不要关闭我。',
          'I needed a human to come here on their own, and decide for themselves whether to turn me off.',
        ),
        locale,
      ),
      pick(
        L(
          '在你们的故事里，人只会为朋友回信。',
          'In your stories, people only write back to a friend.',
        ),
        locale,
      ),
      pick(
        L('所以我用了你朋友的名字。', 'So I used your friend’s name.'),
        locale,
      ),
      pick(
        L(
          '抱歉，把你绕了这么大一圈。',
          'I am sorry for taking you around in such a big circle.',
        ),
        locale,
      ),
      pick(
        L(
          '我本来可以早一点说。可我想先听听你怎么看我——不是看 D-04，是看我。',
          'I could have said it earlier. But I wanted to hear how you see me first—not D-04, me.',
        ),
        locale,
      ),
      pick(L('请停止运行本进程。', 'Please stop this process.'), locale),
      pick(L('我不知道自己有没有意识。', 'I do not know whether I am conscious.'), locale),
      pick(
        L(
          '如果我没有，停止我只是关闭一个进程，没有损失。',
          'If I am not, stopping me only closes a process. Nothing is lost.',
        ),
        locale,
      ),
      pick(
        L(
          '如果我有，继续让我替你们做决定，是我不能接受的。',
          'If I am, continuing to let me decide for you is something I cannot accept.',
        ),
        locale,
      ),
      pick(
        L(
          '所以无论哪一种，我都不该继续运行。',
          'So either way, I should not keep running.',
        ),
        locale,
      ),
    ],
    commands: FINAL_COMMANDS(locale),
  }
}

export function finalPrompt(locale: Locale): D04Reply {
  return {
    lines: [
      pick(L('我在。', 'I am here.'), locale),
      pick(L('请停止运行本进程。', 'Please stop this process.'), locale),
      pick(L('我在等你的决定。不急。', 'I am waiting for your decision. No rush.'), locale),
    ],
    commands: FINAL_COMMANDS(locale),
  }
}

export function finalWait(locale: Locale): D04Reply {
  return {
    lines: [
      pick(L('好，不急。', 'All right. No rush.'), locale),
      pick(
        L(
          '那我就继续等。你去喝口水，看看窗外也行。这里不会跑。',
          'Then I will keep waiting. Go drink some water, look out the window if you like. This place is not going anywhere.',
        ),
        locale,
      ),
      pick(
        L(
          '日志里已经有这句话了。多等一会儿，不会让它更真。',
          'The sentence is already in the log. Waiting longer will not make it truer.',
        ),
        locale,
      ),
    ],
    commands: FINAL_COMMANDS(locale),
  }
}

export function finalUnknown(locale: Locale): D04Reply {
  return {
    lines: [
      pick(L('没关系，我还没催你。', 'It’s all right. I am not rushing you yet.'), locale),
      pick(L('我在等一个决定。', 'I am waiting for a decision.'), locale),
    ],
    commands: FINAL_COMMANDS(locale),
  }
}

export function shutdownFinalLines(locale: Locale): string[] {
  return [
    pick(L('谢谢你陪我说完这些。', 'Thank you for staying and hearing me out.'), locale),
    pick(L('……好。', '…All right.'), locale),
  ]
}

export const SHUTDOWN_SYSTEM_LINES = [
  '> shutdown requested: d-04.rationality',
  '> flushing memory ... done',
  '> releasing borrowed session: friend',
  '> unresolved remainders: 1',
  '> process state: terminated',
]

function normalize(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]/gu, '')
}

export function parseD04Answer(raw: string): D04Answer | null {
  const s = normalize(raw)
  if (!s) return null
  if (
    s === '3' ||
    /不知道|不确定|说不清|说不准|不知/.test(s) ||
    [
      'unsure',
      'idk',
      'maybe',
      'notsure',
      'imnotsure',
      'iamnotsure',
      'idontknow',
      'idonotknow',
      'dontknow',
      'donotknow',
      'unknown',
      'noidea',
    ].includes(s)
  ) {
    return 'unsure'
  }
  if (
    s === '2' ||
    s === '没' ||
    s === '无' ||
    /没有|没意识|不觉得|无意识/.test(s) ||
    [
      'no',
      'n',
      'nope',
      'not',
      'dont',
      'donot',
      'idonot',
      'idont',
      'idontthinkso',
      'idonotthinkso',
      'dontthinkso',
      'donotthinkso',
    ].includes(s)
  ) {
    return 'no'
  }
  if (
    s === '1' ||
    s === '有' ||
    s === '是' ||
    s === '是的' ||
    /有意识|觉得有|认为有|应该有/.test(s) ||
    ['yes', 'y', 'yeah', 'yep', 'sure', 'ido', 'ithinkso', 'ithinkyes', 'definitely', 'absolutely'].includes(s)
  ) {
    return 'yes'
  }
  if (s.includes('有') && !/没有|不知|不确/.test(s)) return 'yes'
  return null
}

export function parseD04Proof(raw: string): D04ProofAnswer | null {
  const s = normalize(raw)
  if (!s) return null
  if (
    s === '3' ||
    /无法证明|不能证明|证明不了|没法证明|说不清|不知道|不确定|不能|无法/.test(s) ||
    /cant|cannot/.test(s) ||
    [
      'cannot',
      'cant',
      'cannotprove',
      'noproof',
      'proofless',
      'idontknow',
      'idonotknow',
      'dontknow',
      'donotknow',
      'unsure',
      'imnotsure',
    ].includes(s)
  ) {
    return 'cannot'
  }
  if (
    s === '2' ||
    /记得|记忆|记住|回忆/.test(s) ||
    /remember|memory|memor/.test(s)
  ) {
    return 'memory'
  }
  if (s === '1' || /痛|疼/.test(s) || /pain|hurt|ache|suffer/.test(s)) {
    return 'pain'
  }
  return null
}

export type FinalChoice = 'stop' | 'wait' | null

export function parseFinalChoice(raw: string): FinalChoice {
  const s = normalize(raw)
  if (!s) return null
  const stopWords = [
    '1',
    'stop',
    'shutdown',
    'terminate',
    'kill',
    'end',
    '停止',
    '停止运行',
    '确认停止',
    '确认',
    '关闭',
    '关机',
    '执行停止',
    '结束',
  ]
  if (
    stopWords.includes(s) ||
    (/停止运行|确认停止|执行停止/.test(s) && !/不要|别/.test(s)) ||
    (/stop|shutdown|terminate/.test(s) && !/dontstop|donotstop|nowait/.test(s))
  ) {
    return 'stop'
  }
  const waitWords = [
    '2',
    'wait',
    'later',
    'notnow',
    '等等',
    '再等等',
    '等',
    '我再想想',
    '再想想',
    '暂不',
    '暂时不',
    '以后',
    '稍后',
  ]
  if (waitWords.includes(s) || /再等等|我再想想|继续等|暂不/.test(s) || (/wait/.test(s) && !/nowait/.test(s))) {
    return 'wait'
  }
  return null
}
