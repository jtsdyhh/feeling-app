import type { Mood } from '../types';

type EncouragementPool = string[];

const exercisedGood: EncouragementPool = [
  '春风得意马蹄疾，一日看尽长安花。🏇🌸',
  '仰天大笑出门去，我辈岂是蓬蒿人。✨',
  '会当凌绝顶，一览众山小。⛰️',
  '你今天的状态：满级人类，建议直接出道！🌟',
  '这个运动量，林黛玉看了都羡慕。💅',
  '今日MVP非你莫属，数据刷得飞起～🏆',
];

const exercisedOkay: EncouragementPool = [
  '千磨万击还坚劲，任尔东西南北风。🎋',
  '长风破浪会有时，直挂云帆济沧海。⛵',
  '宝剑锋从磨砺出，梅花香自苦寒来。🌸',
  '能动起来就已经赢了80%的人，包括昨天的你自己。😎',
  'emo是暂时的，但肌肉是永恒的。💪',
  '累了就对了，舒服是留给躺平的人的。你今天没躺！🔥',
];

const restedGood: EncouragementPool = [
  '若无闲事挂心头，便是人间好时节。🍵',
  '采菊东篱下，悠然见南山。🌼',
  '因过竹院逢僧话，偷得浮生半日闲。🎐',
  '休息日也是训练的一部分（认真脸）。😌',
  '今天负责可爱，运动交给明天。🎀',
  '松弛感拉满的一天，也很重要呀～☁️',
];

const restedBad: EncouragementPool = [
  '山重水复疑无路，柳暗花明又一村。🌿',
  '沉舟侧畔千帆过，病树前头万木春。🌱',
  '行到水穷处，坐看云起时。☁️',
  '人生就像滑滑梯，蹲下来是为了更好地滑下去。🛝',
  '允许一切发生，包括今天什么都不想干。抱抱～🫂',
  '你已经很努力了，偶尔断电是为了更好地重启。🔋',
];

const noMood: EncouragementPool = [
  '今天还没记录心情呢，选一个吧～👆',
  '快来告诉小粉你今天的心情吧！💕',
];

function pick(pool: EncouragementPool, lastIdx: number): { text: string; idx: number } {
  let idx = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && idx === lastIdx) {
    idx = (idx + 1) % pool.length;
  }
  return { text: pool[idx], idx };
}

export function getEncouragement(
  mood: Mood | null,
  hasExercised: boolean,
  lastIdx: number = -1,
): { text: string; idx: number } {
  if (!mood) {
    return pick(noMood, lastIdx);
  }

  if (hasExercised) {
    if (mood === 'great' || mood === 'good') {
      return pick(exercisedGood, lastIdx);
    }
    return pick(exercisedOkay, lastIdx);
  }

  if (mood === 'great' || mood === 'good' || mood === 'okay') {
    return pick(restedGood, lastIdx);
  }
  return pick(restedBad, lastIdx);
}
