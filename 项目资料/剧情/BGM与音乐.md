# BGM 与音乐

> 2026-12-22 接入：维基统一 BGM + 剧情多曲自动切换。

## 来源与转换

- 源：`F:\OverdoseWiki\非代码文件\音频资源\*.wav`（26 首，来自作者 `音乐资源/*.mp4`；说明见该目录 README）。
- 转换：`imageio_ffmpeg` 自带 ffmpeg，`-vn -c:a libmp3lame -b:a 96k -ar 44100 -ac 2 -af volume=-6dB -map_metadata -1`，输出 `public/media/audio/bgm/<slug>.mp3`（合计约 36MB）。
- 原 `story-bgm.mp3` = 「昧昧」，改为 `bgm/meimei.mp3`，旧文件删除。

| slug | 源文件 | 时长 |
|---|---|---|
| `0x16c` | 0x16c.wav | 1:54 |
| `amantadine` | Amantadine.wav | 1:29 |
| `aminophylline` | Aminophylline.wav | 1:58 |
| `caffeine` | Caffeine.wav | 2:02 |
| `codeine` | Codeine.wav | 1:38 |
| `dmh-emotion` | DMH's emotion.wav | 2:27 |
| `dxm-hbr-tablet` | Dextromethorphan Hydrobromide Tablet.wav | 1:33 |
| `dxm-hbr` | Dextromethorphan Hydrobromide.wav | 2:33 |
| `dxm-rearr` | Dextromethorphan(Rearr).wav | 1:47 |
| `dxm` | Dextromethorphan.wav | 1:47 |
| `dimenhydrinate` | Dimenhydrinate.wav | 1:46 |
| `eszolam` | Eszolam.wav | 2:48 |
| `etizolam` | Etizolam.wav | 1:18 |
| `may-be-theanine` | May be Theanine.wav | 1:55 |
| `pregabalin` | Pregabalin.wav | 1:30 |
| `tears` | TEARS.wav | 2:27 |
| `death-of-amantadine` | The death of amantadine.wav | 0:51 |
| `zaleplon` | Zaleplon.wav | 2:22 |
| `zolpidem` | Zolpidem.wav | 1:27 |
| `morphine` | [ˈmɔːfiːn].wav | 4:32 |
| `imprison` | 囚禁.wav | 2:02 |
| `crucible` | 坩埚炉.wav | 3:54 |
| `insomnia` | 失眠.wav | 2:56 |
| `nervous` | 小紧张.wav | 1:58 |
| `meimei` | 昧昧.wav | 1:02 |
| `shafen` | 沙芬.wav | 4:20 |

## 当前采用的 5 首核心 BGM

剧情不再频繁切曲，改为 5 首核心曲；其余 21 首已转为 MP3 放在 `public/media/audio/bgm/` 供后续特殊场合取用，暂不在剧情里自动播放。

| 核心曲 | 声学特征 | 用途 |
|---|---|---|
| `dxm-rearr` 右美沙芬(Rearr) | 107s、96bpm、-15.9dB、动态 .40、ZCR 1011、A min | **维基统一 BGM**；未在剧情中使用；小调、较柔和 |
| `aminophylline` 氨茶碱 | 118s、60bpm、-13.5dB、动态 .28、343Hz、F maj | 试听淘汰（作者反馈太欢快）；保留备查 |
| `crucible` 坩埚炉 | 234s、52bpm、-18.8dB、516Hz、D min | 试听淘汰（作者反馈太欢快）；保留备查 |
| `codeine` 可待因 | 98s、67bpm、-19.2dB、动态 .40、F maj | 试听淘汰（作者反馈太欢快）；保留备查 |
| `meimei` 昧昧 | 120bpm、G maj、动态极小、稳定循环、偏亮温和 | 已停用；曾作维基统一 BGM，已从剧情中全部移除 |
| `0x16c` | 114s、89bpm、-19.1dB、动态大、F maj | 第一幕默认、序章凌晨；偏安静但不安、悬空记忆 |
| `may-be-theanine` | 80bpm、-20dB、320Hz、F maj、温暖有呼吸 | 第二幕默认；明亮/回忆/余晖/第一次余晖；序章与尾声的柔软段落 |
| `tears` TEARS | 50bpm、D min、最慢最悲 | 死亡、河底、最后消息、下坠、冷尾 |
| `insomnia` 失眠 | 109bpm、-19.5dB、偏暗、安静 | 刑警/问话/阳台/病房/虫子等安静紧张段落；多处场景覆盖 |
| `dxm-hbr` | 153s、133bpm、-11.8dB、峰值 0、D min | **结尾曲**；第三幕“虚数根”全章统一使用（`fin-s1`～`fin-s8`、`epi-s1`） |

> `shafen` 沙芬：作者试听后反馈“太振奋”，已从所有场景与章节默认中移除（文件仍在 `public/media/audio/bgm/` 保留备查）。

章节默认：`higan → 0x16c`、`ayaka → may-be-theanine`、`goto → dxm-hbr`；`SCENE_TRACK` 只保留关键节点覆盖（见 `src/site/audio/tracks.ts`），第三幕“虚数根”全章不做覆盖。`dxm-rearr` 仅用于维基页面（以及剧情入口 `StoryGate`/`CastPreview`），未在剧情中使用。

**第一梯队特殊 BGM（已启用）**：`p-police → imprison`、`a100-s1 → etizolam`、`a101-s2 → may-be-theanine`、`a103-s1 → insomnia`、`a103-s2 → eszolam`、`a203-s6 → tears`、`a104-s2 → nervous`、`a104-s4 → imprison`、`a105-s5/s6 → morphine`、`a202-s3 → nervous`、`a202-s4 → imprison`、`a203-s2 → dmh-emotion`、`fin-s3 → crucible`。其余 21 首待用曲中未启用的仍保留在 `public/media/audio/bgm/`。

### 特征分析说明

以上选择基于对 26 首 WAV 的音频信号分析（RMS 响度、动态范围、频谱质心、过零率、BPM/脉冲、大小调粗估）；未直接耳听后主观改感。激烈/噪感较强的曲目（如 `nervous`、`imprison`、`dxm-hbr`、`death-of-amantadine` 等）暂不进入剧情循环，留待走查后按特殊场合启用。

## 播放规则

- 管理器：`src/site/audio/bgm.ts`，双 `HTMLAudioElement` 交叉淡入淡出（约 0.8s），循环播放；同曲不重启。
- 开关：`progress.storyMusic`（默认 `false`，localStorage 持久化）；游戏内右上「音乐」按钮与维基顶栏「音乐」按钮共用。
- 维基页面（首页/碎片/词条/人物/设置/404）：统一 `dxm-rearr`，SPA 切页不中断。
- 剧情：`StoryGate` 与 `CastPreview` 用 `dxm-rearr`；`StoryPlayer` 按 `getSceneTrack(chapter.id, scene.id)` 随场景切换。
- 浏览器 autoplay：首次交互（pointerdown/keydown）后自动重试 `play()`。
- 曲目表与分配：`src/site/audio/tracks.ts`（26 首全部登记；章节默认 `higan→0x16c / ayaka→may-be-theanine / goto→dxm-hbr`）。


## 听感记录（作者反馈）

> 用于逐首校准：作者试听后反馈的“曲子给人的印象”与场景调整记录。

| 日期 | 场景 | 原曲 | 作者反馈 | 调整 |
|---|---|---|---|---|
| 2026-12-22 | `p-night` 凌晨（序章开场：彩加从十楼坠下） | `tears` | 过于舒适，不贴合当前景象 | 改为 `0x16c`（偏不安、动态大）；`tears` 留给河底/最后消息/冷尾等 |
| 2026-12-22 | `p-police` 刑警与姐姐（“她今天不死，明天也会死。”警察上门/被捕） | `nervous` | 夜生活的味道，不适合警察上门/被捕的情景 | 改为 `aminophylline` |
| 2026-12-22 | `p-police` 刑警与姐姐（同上） | `aminophylline` | 又比较欢快，不适合 | 改为 `imprison`（小调、压迫感） |
| 2026-12-22 | `p-dawn` 天亮（“那天早上，天亮了。”） | `meimei` | 和维基页的音乐撞了 | 改为 `morphine`（慢、小调、低沉）；`meimei` 只保留给维基与清晨日常之外的柔软段落 |
| 2026-12-22 | `a100-s1` 从今天起反解离（“老师，你还好吗？”） | `shafen`（第一幕默认） | 比较振奋，不适合当前情境 | 改为 `etizolam`（很安静、慢、小调） |
| 2026-12-22 | `a100-s2` 两个多月前（“两个多月前，凌晨一点半。”） | `shafen`（第一幕默认） | 太振奋 | 改为 `zaleplon`（极慢、极安静、小调） |
| 2026-12-22 | `a100-s3` 现在（“老师，我什么时候开始？”） | `shafen`（第一幕默认） | 也比较振奋，建议统一移除这首 | 第一幕默认改为 `0x16c`；`shafen` 从所有场景移除 |
| 2026-12-22 | `a103-s1` 玻璃没有了（“夏天来的时候，她开始睡不着。”） | `dxm-hbr` | 比较振奋，应该用在战斗或结尾曲，而不是过场 | 改为 `insomnia`（偏暗、安静）；`dxm-hbr` 留作战斗/结尾候选 |
| 2026-12-22 | `a103-s5` 未读 03:04（“很长的一条。”） | `death-of-amantadine` | 同上，比较振奋，不适合过场 | 改为 `zaleplon`（极慢、极安静、小调）；`death-of-amantadine` 留作战斗/结尾候选 |
| 2026-12-22 | `a105-s7` 遗物（“那天下午，小郁把她的东西交给他。”） | `meimei` | 和维基页重复 | 改为 `morphine`（慢、小调、低沉）；并按要求将剧情中后续所有 `meimei` 移除，第二幕默认改为 `may-be-theanine` |
| 2026-12-22 | `a203-s6` 06:49 群消息（“昨天她在外面游荡，被人送去了派出所……”） | `death-of-amantadine` | 比较激烈，应该是结尾曲，不适合此时使用 | 改为 `tears`（最慢、小调、悲伤）；`death-of-amantadine` 留作结尾曲 |
| 2026-12-22 | 第三章「虚数根」开场（`fin-s1` 起） | `insomnia`（章节默认） | 虚数根开始的时候可以上结尾曲了 | 第三幕默认改为 `death-of-amantadine`；其余节点覆盖保留 |
| 2026-12-22 | 第三章「虚数根」结尾曲 | `death-of-amantadine` | 再换首 | 改为 `dxm-hbr`（更快更响、小调）；`death-of-amantadine` 留作备选 |
| 2026-12-22 | 第三章「虚数根」全章 | `dxm-hbr` | 对头了，就这首；把虚数根全文都用这首 | 移除 `fin-s2`～`fin-s7`、`epi-s1` 的场景覆盖，全章统一 `dxm-hbr` |
| 2026-12-22 | 维基统一 BGM | `meimei` | 想用未在剧情中使用过的曲目；试试 `codeine` | `WIKI_TRACK` 改为 `codeine`（慢、安静、略空）；`meimei` 停用 |
| 2026-12-22 | 维基统一 BGM | `codeine` | 太欢快，换一个 | 改为 `crucible`（长、慢、小调、偏暗，未在剧情中使用） |
| 2026-12-22 | 维基统一 BGM | `crucible` | 还是太欢快 | 改为 `aminophylline`（60bpm、暗、厚重，未在剧情中使用） |
| 2026-12-22 | 维基统一 BGM | `aminophylline` | 这个也是太欢快了 | 改为 `dxm-rearr`（A 小调、较柔和，未在剧情中使用） |
