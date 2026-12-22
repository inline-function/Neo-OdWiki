import type { StoryChapter } from '../types'

// Generated from 项目资料/剧情/四段式/正文 by scripts pipeline; only split into beats and tagged speakers.
export const FINALE_CHAPTERS: StoryChapter[] = [
  {
    "id": "finale",
    "order": 10,
    "numberLabel": "终章",
    "title": "第二次余晖",
    "date": "2026",
    "source": "四段式/正文/终章_第二次余晖.md",
    "scenes": [
      {
        "id": "fin-s1",
        "label": "结论空栏",
        "time": "夜",
        "motif": "report-night",
        "mood": {
          "goto": "soft",
          "ayaka": "main"
        },
        "inserts": [
          {
            "id": "ins-fin-book",
            "layout": "book",
            "from": "fin-s1-03",
            "to": "fin-s1-21",
            "kicker": "《恢复术》最后一页",
            "lines": [
              {
                "id": "l1",
                "text": "假设：余晖可以被触发。",
                "style": "item",
                "at": "fin-s1-05"
              },
              {
                "id": "l2",
                "text": "步骤：……",
                "style": "item",
                "at": "fin-s1-06"
              },
              {
                "id": "l3",
                "text": "现象：……",
                "style": "item",
                "at": "fin-s1-07"
              },
              {
                "id": "l4",
                "text": "结论：",
                "style": "item",
                "at": "fin-s1-08"
              },
              {
                "id": "l5",
                "text": "无实数解。",
                "style": "signature",
                "at": "fin-s1-19",
                "strikeAt": "fin-s1-20"
              }
            ]
          },
          {
            "id": "ins-fin-window",
            "layout": "drawing",
            "from": "fin-s1-22",
            "to": "fin-s1-22",
            "art": "/media/story/inserts/ayaka-unfinished-window.png",
            "alt": "彩加的画：一扇窗，窗外是傍晚的天，云是亮的，右下角空着一块。"
          }
        ],
        "beats": [
          {
            "id": "fin-s1-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他合上电脑的时候，天已经黑了。"
          },
          {
            "id": "fin-s1-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "房间里没有开灯。"
          },
          {
            "id": "fin-s1-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "桌上摊着那本《恢复术》，最后一页还空着。"
          },
          {
            "id": "fin-s1-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他拿起笔，在上面写："
          },
          {
            "id": "fin-s1-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "假设：余晖可以被触发。"
          },
          {
            "id": "fin-s1-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "步骤：……"
          },
          {
            "id": "fin-s1-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "现象：……"
          },
          {
            "id": "fin-s1-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "结论："
          },
          {
            "id": "fin-s1-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "笔停在“结论”后面。"
          },
          {
            "id": "fin-s1-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他想起彩加问过他一道题。"
          },
          {
            "id": "fin-s1-11",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": "波奇，一道题如果出题老师说无解，是不是就真的没有答案了？"
          },
          {
            "id": "fin-s1-12",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": "看你在哪个范围里找。"
          },
          {
            "id": "fin-s1-13",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": "在实数里没有，在复数里有。"
          },
          {
            "id": "fin-s1-14",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": "叫虚数根。"
          },
          {
            "id": "fin-s1-15",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": "那它算存在吗？"
          },
          {
            "id": "fin-s1-16",
            "kind": "line",
            "mode": "dialogue",
            "who": "goto",
            "text": "在它自己的地方存在。"
          },
          {
            "id": "fin-s1-17",
            "kind": "line",
            "mode": "dialogue",
            "who": "ayaka",
            "text": "像我一样……"
          },
          {
            "id": "fin-s1-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他在“结论”后面写了四个字："
          },
          {
            "id": "fin-s1-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "无实数解。"
          },
          {
            "id": "fin-s1-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "看了一会儿，又划掉。"
          },
          {
            "id": "fin-s1-21",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "很久之后，他把笔放下。"
          },
          {
            "id": "fin-s1-22",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他想起彩加右下角空着的那块纸白。"
          },
          {
            "id": "fin-s1-23",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "想起境那张泡皱的任务表，第一行还写着“左苏”。"
          },
          {
            "id": "fin-s1-23b",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "想起彩加说“说定了”的时候。"
          },
          {
            "id": "fin-s1-24",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "想起自己这一生，好像总是在给别人写结论，唯独自己的那一页，永远空着。"
          },
          {
            "id": "fin-s1-24b",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "玻璃碎了以后，看清的不是世界，是自己已经没路可走。"
          },
          {
            "id": "fin-s1-24c",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "“对无力者是虐待。”他写过。后来才看懂，是写给他自己的。"
          },
          {
            "id": "fin-s1-25",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他站起身，把窗帘拉上，又拉开。"
          },
          {
            "id": "fin-s1-26",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他把手边剩下的东西摆在桌上。"
          },
          {
            "id": "fin-s1-27",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "像第一次那样。"
          },
          {
            "id": "fin-s1-28",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "“最后一次。”他说。"
          },
          {
            "id": "fin-s1-29",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "不知道是对谁说。"
          }
        ]
      },
      {
        "id": "fin-s2",
        "label": "回去",
        "time": "第一次余晖",
        "motif": "home-dusk",
        "mood": {
          "goto": "tired"
        },
        "beats": [
          {
            "id": "fin-s2-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "第二次余晖来的时候，没有操场。"
          },
          {
            "id": "fin-s2-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "先来的是一阵风。"
          },
          {
            "id": "fin-s2-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "风里有街声，有炒栗子的焦甜味，有电视的声音。"
          },
          {
            "id": "fin-s2-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "等他再睁开眼，已经回到了第一次余晖里。"
          },
          {
            "id": "fin-s2-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "成绩出来那天，家里安静得反常。"
          },
          {
            "id": "fin-s2-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "没有骂声，没有摔门，电视照常响着。"
          },
          {
            "id": "fin-s2-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "那种安静，比任何一顿骂都难熬。"
          },
          {
            "id": "fin-s2-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他坐在阳台边上，把药片一颗一颗吞下去。"
          },
          {
            "id": "fin-s2-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "药片很苦。"
          },
          {
            "id": "fin-s2-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "但生活更苦。"
          },
          {
            "id": "fin-s2-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他靠在栏杆上，等。"
          },
          {
            "id": "fin-s2-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "不知道等了多久，街上的声音越来越远，像有人慢慢关掉了音量。"
          },
          {
            "id": "fin-s2-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "然后，他坐在了操场边上。"
          }
        ]
      },
      {
        "id": "fin-s3",
        "label": "操场与镁条",
        "time": "第一次余晖",
        "motif": "school",
        "beats": [
          {
            "id": "fin-s3-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "是白天。"
          },
          {
            "id": "fin-s3-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "云一朵一朵，白得发软。"
          },
          {
            "id": "fin-s3-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "阳光晒在他的脸颊上，暖得很实，比他记忆里任何一次都要实。"
          },
          {
            "id": "fin-s3-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "操场上有男生在打篮球。"
          },
          {
            "id": "fin-s3-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "球鞋擦地的声音，球砸在篮板上的声音，喊人的声音，一声一声，都到得很清楚，又都像隔着一层温水。"
          },
          {
            "id": "fin-s3-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他看不清他们的脸，但他知道是谁：那个爱抢断的，那个投篮姿势很难看的，那个朝这边喊“来玩啊”的。"
          },
          {
            "id": "fin-s3-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他朝他们挥了挥手。"
          },
          {
            "id": "fin-s3-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "不知道他们看见没有。"
          },
          {
            "id": "fin-s3-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他忽然一点也不在意这件事了。"
          },
          {
            "id": "fin-s3-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他低头看自己的手。"
          },
          {
            "id": "fin-s3-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "手搭在膝盖上，是一双初中生的手，没有茧，没有疤。"
          },
          {
            "id": "fin-s3-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "上课铃响了。"
          },
          {
            "id": "fin-s3-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他跟着人流往教学楼走。"
          },
          {
            "id": "fin-s3-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "走廊里的光是斜的，照见空气里浮着的灰。"
          },
          {
            "id": "fin-s3-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "有人从他旁边跑过去，撞了他一下肩膀，喊了句什么，他没听清。"
          },
          {
            "id": "fin-s3-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "不用听清。"
          },
          {
            "id": "fin-s3-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "化学教室。"
          },
          {
            "id": "fin-s3-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "镁条在坩埚里烧起来，白得他眯起了眼。"
          },
          {
            "id": "fin-s3-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "老师说了句什么，全班都笑，他也跟着笑。"
          },
          {
            "id": "fin-s3-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他不知道在笑什么。"
          },
          {
            "id": "fin-s3-21",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "笑不需要知道。"
          },
          {
            "id": "fin-s3-22",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "白光里，他想：这个世界太有意思了。"
          },
          {
            "id": "fin-s3-23",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他很幸福。"
          },
          {
            "id": "fin-s3-24",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "在梦里，这件事不需要理由。"
          },
          {
            "id": "fin-s3-25",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "放学的时候，校门口有人在炒栗子。"
          },
          {
            "id": "fin-s3-26",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "纸袋烫手，焦甜味一路跟到校门外。"
          },
          {
            "id": "fin-s3-27",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他剥了一颗，很烫，舍不得吐。"
          },
          {
            "id": "fin-s3-28",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他想一直这样下去。"
          }
        ]
      },
      {
        "id": "fin-s4",
        "label": "醒来",
        "time": "清晨",
        "motif": "balcony-dawn",
        "beats": [
          {
            "id": "fin-s4-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "再往后，梦开始散了。"
          },
          {
            "id": "fin-s4-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "好像有很长的路，好像有谁在很远的地方喊——"
          },
          {
            "id": "fin-s4-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "“吃饭了！”"
          },
          {
            "id": "fin-s4-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他抬起头。"
          },
          {
            "id": "fin-s4-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "天蒙蒙亮，风还从窗口灌进来。"
          },
          {
            "id": "fin-s4-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他站在当初那栋楼里。"
          },
          {
            "id": "fin-s4-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "楼下有人推着车卖早点，铁皮的盖子碰了一下。"
          },
          {
            "id": "fin-s4-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "远处的路灯还亮着。"
          },
          {
            "id": "fin-s4-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他在原地站了一会儿。"
          },
          {
            "id": "fin-s4-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "然后，他转过身。"
          },
          {
            "id": "fin-s4-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "第一次，他回了屋，关上了阳台的窗。"
          },
          {
            "id": "fin-s4-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "这一次，他没有回屋。"
          },
          {
            "id": "fin-s4-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他走回阳台边。"
          },
          {
            "id": "fin-s4-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "楼下是街。"
          },
          {
            "id": "fin-s4-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "路灯还亮着。"
          },
          {
            "id": "fin-s4-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "有人在很远的地方骑电动车经过，车筐里放着一袋青菜。"
          },
          {
            "id": "fin-s4-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "早点摊的蒸汽从巷口升起来。"
          },
          {
            "id": "fin-s4-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "便利店的门开了一下，又合上。"
          },
          {
            "id": "fin-s4-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他往下看了一眼。"
          },
          {
            "id": "fin-s4-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "风从下面吹上来，吹得窗帘贴在栏杆上。"
          },
          {
            "id": "fin-s4-21",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他想起第一次。"
          },
          {
            "id": "fin-s4-22",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "第一次，他靠着这根栏杆，把药片一颗一颗吞下去，等世界慢慢静音。"
          },
          {
            "id": "fin-s4-23",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "后来他醒过来，回了屋，关上了阳台的窗。"
          },
          {
            "id": "fin-s4-24",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "那时候，有人喊他吃饭。"
          },
          {
            "id": "fin-s4-25",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "这一次，没有人喊。"
          },
          {
            "id": "fin-s4-26",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他抬起手，按在栏杆上。"
          },
          {
            "id": "fin-s4-27",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "铁很凉。"
          },
          {
            "id": "fin-s4-28",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他翻了过去。"
          }
        ]
      },
      {
        "id": "fin-s5",
        "label": "下坠",
        "time": "",
        "motif": "void",
        "inserts": [
          {
            "id": "ins-fin-falling",
            "layout": "drawing",
            "from": "fin-s5-12",
            "to": "fin-s5-12",
            "art": "/media/story/inserts/ayaka-unfinished-window.png",
            "alt": "彩加的画：一扇窗，窗外是傍晚的天，云是亮的，右下角空着一块。"
          }
        ],
        "beats": [
          {
            "id": "fin-s5-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "脚离开阳台的那一下，风从四面八方灌上来。"
          },
          {
            "id": "fin-s5-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "不是飞。"
          },
          {
            "id": "fin-s5-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "也不是梦里那种轻。"
          },
          {
            "id": "fin-s5-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "身体很重。"
          },
          {
            "id": "fin-s5-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "衣服被风扯紧。"
          },
          {
            "id": "fin-s5-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "耳朵里全是风声，别的声音都没有了。"
          },
          {
            "id": "fin-s5-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "世界翻了过来。"
          },
          {
            "id": "fin-s5-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "路灯、树、窗户、早点摊的蒸汽，一样一样往上退。"
          },
          {
            "id": "fin-s5-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他睁着眼。"
          },
          {
            "id": "fin-s5-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他没有喊。"
          },
          {
            "id": "fin-s5-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "下坠的时候，他看见很多东西。"
          },
          {
            "id": "fin-s5-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "彩加画里的傍晚。"
          },
          {
            "id": "fin-s5-13",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "群青加白。"
          },
          {
            "id": "fin-s5-14",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "境发来的那只白色猫头。"
          },
          {
            "id": "fin-s5-15",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "任务表第一行：左苏。"
          },
          {
            "id": "fin-s5-15b",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "“说定了。”"
          },
          {
            "id": "fin-s5-15c",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "“等我画完。”"
          },
          {
            "id": "fin-s5-15d",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "“我想走出去了。”"
          },
          {
            "id": "fin-s5-16",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "然后是一阵白光。"
          },
          {
            "id": "fin-s5-17",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "楼下有人喊了一声。"
          },
          {
            "id": "fin-s5-18",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "很短。"
          },
          {
            "id": "fin-s5-19",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "然后是刹车声。"
          },
          {
            "id": "fin-s5-20",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "然后是空。"
          }
        ]
      },
      {
        "id": "fin-s6",
        "label": "没有梦",
        "time": "",
        "motif": "void",
        "beats": [
          {
            "id": "fin-s6-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "没有梦。"
          },
          {
            "id": "fin-s6-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "没有时间穿越。"
          },
          {
            "id": "fin-s6-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他从那栋楼上跳了下去。"
          }
        ]
      },
      {
        "id": "fin-s7",
        "label": "早上六点多",
        "time": "清晨",
        "motif": "dawn",
        "inserts": [
          {
            "id": "ins-fin-book-final",
            "layout": "book",
            "from": "fin-s7-07",
            "to": "fin-s7-09",
            "kicker": "《恢复术》最后一页",
            "lines": [
              {
                "id": "l1",
                "text": "假设：余晖可以被触发。",
                "style": "item"
              },
              {
                "id": "l2",
                "text": "步骤：……",
                "style": "item"
              },
              {
                "id": "l3",
                "text": "现象：……",
                "style": "item"
              },
              {
                "id": "l4",
                "text": "结论：",
                "style": "item"
              },
              {
                "id": "l5",
                "text": "无实数解。",
                "style": "signature",
                "strikeAt": "fin-s7-07"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "fin-s7-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "早上六点多，楼下围了一小圈人。"
          },
          {
            "id": "fin-s7-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "有人打了急救电话。"
          },
          {
            "id": "fin-s7-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "急救车来了，又走了。"
          },
          {
            "id": "fin-s7-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "医生摇了摇头。"
          },
          {
            "id": "fin-s7-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他的手机还在楼上。"
          },
          {
            "id": "fin-s7-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "屏幕亮了一下，又暗下去。"
          },
          {
            "id": "fin-s7-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "那间屋子的电脑没有关。"
          },
          {
            "id": "fin-s7-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "文档停在最后一页。"
          },
          {
            "id": "fin-s7-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "那四个字被划掉了，结论那一栏空着。"
          },
          {
            "id": "fin-s7-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "风从窗口灌进来，把纸吹得响了一下。"
          },
          {
            "id": "fin-s7-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "没有人知道，他最后究竟看见了什么。"
          },
          {
            "id": "fin-s7-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "太阳落下去之前，天上剩下的最后一段光。"
          }
        ]
      },
      {
        "id": "fin-s7b",
        "label": "余晖",
        "time": "",
        "motif": "cover",
        "beats": [
          {
            "id": "fin-s7b-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "墙上挂着那幅画。"
          },
          {
            "id": "fin-s7b-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "一扇窗，窗外是傍晚的天。"
          },
          {
            "id": "fin-s7b-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "右下角空着一块。"
          },
          {
            "id": "fin-s7b-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "光从窗口进来，走到那块空白上。"
          },
          {
            "id": "fin-s7b-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "停了一会儿。"
          },
          {
            "id": "fin-s7b-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "又走了。"
          }
        ]
      },
      {
        "id": "fin-s8",
        "label": "篇末",
        "time": "",
        "motif": "void",
        "beats": [
          {
            "id": "fin-s8-c",
            "kind": "choice",
            "prompt": "oder，你想逃出高原吗？",
            "options": [
              {
                "id": "o1",
                "label": "留下"
              },
              {
                "id": "o2",
                "label": "留下.."
              },
              {
                "id": "o3",
                "label": "余晖"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "epilogue",
    "order": 11,
    "numberLabel": "尾声",
    "title": "人们将往何处去",
    "date": "之后",
    "source": "四段式/正文/尾声_冷尾_人们将往何处去.md",
    "scenes": [
      {
        "id": "epi-s1",
        "label": "冷尾",
        "time": "",
        "motif": "epilogue",
        "inserts": [
          {
            "id": "ins-epi-post",
            "layout": "post",
            "from": "epi-s1-03",
            "to": "epi-s1-12",
            "kicker": "一条帖子 · 一个还在吃药的人",
            "lines": [
              {
                "id": "l1",
                "text": "五朵金花对我压根没有用。",
                "style": "item",
                "at": "epi-s1-04"
              },
              {
                "id": "l2",
                "text": "它广泛用在精神科，只是因为它吃起来不会让人开心，仅此而已。",
                "style": "item",
                "at": "epi-s1-05"
              },
              {
                "id": "l3",
                "text": "要不是右美沙芬和普瑞巴林，我早就跳楼了。",
                "style": "item",
                "at": "epi-s1-06"
              },
              {
                "id": "l4",
                "text": "是它们让我变成一个健全人。",
                "style": "item",
                "at": "epi-s1-07"
              },
              {
                "id": "l5",
                "text": "可药买不到了。",
                "style": "item",
                "at": "epi-s1-08"
              },
              {
                "id": "l6",
                "text": "医生只让我先稳定。",
                "style": "item",
                "at": "epi-s1-09"
              },
              {
                "id": "l7",
                "text": "最高赞回复",
                "style": "meta",
                "at": "epi-s1-10"
              },
              {
                "id": "l8",
                "text": "你们精神有病的不就是自己心里脆弱吗？",
                "style": "note",
                "at": "epi-s1-11"
              },
              {
                "id": "l9",
                "text": "早点死了算了，不要浪费社会资源。",
                "style": "note",
                "at": "epi-s1-12"
              }
            ]
          }
        ],
        "beats": [
          {
            "id": "epi-s1-01",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "他们管自己叫 oder。"
          },
          {
            "id": "epi-s1-02",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "外面的人管他们叫毒虫、神经病、想不开的人。"
          },
          {
            "id": "epi-s1-03",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "一个还在吃药的人在网上写："
          },
          {
            "id": "epi-s1-04",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "五朵金花对我压根没有用。"
          },
          {
            "id": "epi-s1-05",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "它广泛用在精神科，只是因为它吃起来不会让人开心，仅此而已。"
          },
          {
            "id": "epi-s1-06",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "要不是右美沙芬和普瑞巴林，我早就跳楼了。"
          },
          {
            "id": "epi-s1-07",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "是它们让我变成一个健全人。"
          },
          {
            "id": "epi-s1-08",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "可药买不到了。"
          },
          {
            "id": "epi-s1-09",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "医生只让我先稳定。"
          },
          {
            "id": "epi-s1-10",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "下面最高赞的一条回复："
          },
          {
            "id": "epi-s1-11",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "你们精神有病的不就是自己心里脆弱吗？"
          },
          {
            "id": "epi-s1-12",
            "kind": "line",
            "mode": "narration",
            "who": "narrator",
            "text": "早点死了算了，不要浪费社会资源。"
          }
        ]
      }
    ]
  }
]
