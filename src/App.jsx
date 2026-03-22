import { useState, useEffect } from "react";
import { EMOJI_POOL } from "./data/emojiPool";
import { getWeekInfo, getWeeklyEmojis, getTags } from "./utils/week";
import styles from "./App.module.css";

export default function App() {
  const { year, week } = getWeekInfo();
  const emojis = getWeeklyEmojis(EMOJI_POOL, year, week);
  const { fixed, weekly } = getTags(year, week);

  const [revealed, setRevealed] = useState(false);
  const [visible, setVisible] = useState([false, false, false]);

  useEffect(() => {
    if (!revealed) {
      setVisible([false, false, false]);
      return;
    }
    emojis.forEach((_, i) => {
      setTimeout(() => {
        setVisible((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, i * 300);
    });
  }, [revealed]);

  const shareText = `今週のお題: ${emojis.join(" ")}\nこの絵文字をデザインに含んだイラストを描こう！\n${fixed} ${weekly}`;
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
  const searchUrl = `https://twitter.com/search?q=${encodeURIComponent(weekly)}&f=image`;

  return (
    <div className={styles.root}>
      {/* Background effects */}
      <div className={styles.grain} />
      <div className={styles.glow} />

      <div className={styles.container}>
        {/* Header */}
        <p className={styles.weekLabel}>
          WEEK {String(week).padStart(2, "0")} · {year}
        </p>
        <h1 className={styles.title}>絵文字お題</h1>
        <p className={styles.subtitle}>今週の絵文字をデザインに含んだイラストを描こう</p>

        {/* Emoji cards */}
        <div className={styles.emojiRow}>
          {emojis.map((emoji, i) => (
            <div
              key={i}
              className={`${styles.emojiCard} ${revealed && visible[i] ? styles.emojiCardRevealed : ""}`}
            >
              {revealed && visible[i] ? emoji : "？"}
            </div>
          ))}
        </div>

        {/* Reveal button */}
        <button
          className={styles.revealButton}
          onClick={() => setRevealed((r) => !r)}
        >
          {revealed ? "もう一度見る" : "今週のお題を見る"}
        </button>

        {/* Tags & actions */}
        {revealed && (
          <div className={styles.bottom}>
            <p className={styles.tagLabel}>今週のハッシュタグ</p>
            <div className={styles.tags}>
              <span className={styles.tag}>{fixed}</span>
              <span className={styles.tag}>{weekly}</span>
            </div>

            <div className={styles.actions}>
              <a href={shareUrl} target="_blank" rel="noopener noreferrer" className={styles.btnDark}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.852L1.546 2.25H8.34l4.261 5.636L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                </svg>
                X でシェア
              </a>
              <a href={searchUrl} target="_blank" rel="noopener noreferrer" className={styles.btnOutline}>
                みんなの投稿を見る →
              </a>
            </div>
          </div>
        )}

        <p className={styles.footer}>毎週日曜 00:00 JST 更新</p>
      </div>
    </div>
  );
}
