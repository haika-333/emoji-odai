/**
 * 週番号を取得（JST 日曜リセット）
 */
export function getWeekInfo() {
  const now = new Date();
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const year = jst.getUTCFullYear();

  const startOfYear = new Date(Date.UTC(year, 0, 1));
  const dayOfYear = Math.floor((jst - startOfYear) / 86400000);
  const dayOfWeek = startOfYear.getUTCDay(); // 0=Sun
  const week = Math.floor((dayOfYear + dayOfWeek) / 7) + 1;

  return { year, week };
}

/**
 * シード付き乱数（mulberry32）
 */
export function seededRandom(seed) {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 週番号から絵文字3つを選ぶ
 */
export function getWeeklyEmojis(pool, year, week) {
  const seed = year * 1000 + week;
  const rand = seededRandom(seed);
  const copy = [...pool];
  const result = [];
  while (result.length < 3) {
    const idx = Math.floor(rand() * copy.length);
    result.push(copy.splice(idx, 1)[0]);
  }
  return result;
}

/**
 * X ハッシュタグを生成
 */
export function getTags(year, week) {
  const fixed = "#絵文字お題";
  const weekly = `#絵文字お題_${year}W${String(week).padStart(2, "0")}`;
  return { fixed, weekly };
}
