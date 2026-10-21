import React, { useEffect, useRef, useState } from 'react';
import banner1 from '../assets/official/seasonal/banner-1.jpg';
import banner2 from '../assets/official/seasonal/banner-2.jpg';
import banner3 from '../assets/official/seasonal/banner-3.jpg';
import banner4 from '../assets/official/seasonal/banner-4.jpg';
import banner5 from '../assets/official/seasonal/banner-5.jpg';
import banner6 from '../assets/official/seasonal/banner-6.jpg';
import banner7 from '../assets/official/seasonal/banner-7.jpg';
import banner8 from '../assets/official/seasonal/banner-8.jpg';
import banner9 from '../assets/official/seasonal/banner-9.jpg';
import arrowLeft from '../assets/official/launcher/icon-carousel-arrow-left-Bz2MzoCr.svg';
import arrowLeftHover from '../assets/official/launcher/icon-carousel-arrow-left-hover-eNVDNHkx.svg';
import arrowRight from '../assets/official/launcher/icon-carousel-arrow-right-DQa18oSe.svg';
import arrowRightHover from '../assets/official/launcher/icon-carousel-arrow-right-hover-BgYn0Rd2.svg';

// Official `HS` carousel (index-UfOIYXJv.js @≈232258): .carouselContainer 480×244
// holding a 480×224 bannerWrapper at the bottom, hover-only 32px arrows at
// left/right 8, custom dots at bottom 12 (6px dots, active 16px pill), autoplay
// 5 s. The four official news tabs are 综合 / 新闻 / 公告 / 活动.
const TABS = ['综合', '新闻', '公告', '活动'];

// Official artwork recovered from the installed launcher's media cache.
// These local snapshots do not claim current online event availability.
const BANNERS = [
  { id: 'banner1', title: '活动海报', image: banner1 },
  { id: 'banner2', title: '土罐的经典袖珍罐', image: banner2 },
  { id: 'banner3', title: '终结收取的噩梦审判', image: banner3 },
  { id: 'banner4', title: '米歇尔攻坚战', image: banner4 },
  { id: 'banner5', title: '格兰竞速', image: banner5 },
  { id: 'banner6', title: '赛丽亚活动', image: banner6 },
  { id: 'banner7', title: '招募活动', image: banner7 },
  { id: 'banner8', title: '流浪乐团的魔法宝箱', image: banner8 },
  { id: 'banner9', title: '异世风华', image: banner9 },
];

export default function NewsPanel({ news, onOpenLogs, onOpenNews, collectionExpanded = false }) {
  const [tab, setTab] = useState('综合');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (BANNERS.length < 2 || paused) return undefined;
    timer.current = setInterval(() => setIndex((i) => (i + 1) % BANNERS.length), 5000);
    return () => clearInterval(timer.current);
  }, [paused]);

  const rows = (tab === '综合' ? news : news.filter((n) => n.tag === tab)).slice(0, 3);

  const step = (delta) => setIndex((i) => (i + delta + BANNERS.length) % BANNERS.length);

  return (
    <section
      className={`news-operations${collectionExpanded ? ' show-collection' : ''}`}
      data-testid="news-operations"
      data-collection={collectionExpanded ? 'expanded' : 'collapsed'}
    >
      {BANNERS.length > 0 && (
        <div className="news-carousel" data-testid="news-carousel">
          <div
            className="banner-wrapper"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {BANNERS.map((b, i) => (
              <button
                key={b.id}
                type="button"
                className={`banner-slide${i === index ? ' active' : ''}`}
                style={{ backgroundImage: `url(${b.image})` }}
                aria-label={b.title}
                data-testid={`banner-slide-${i}`}
                onClick={() => onOpenNews && onOpenNews({ tag: '活动', title: b.title, date: b.date })}
              />
            ))}
            {BANNERS.length > 1 && (
              <>
                <button
                  type="button"
                  className="carousel-arrow is-left"
                  data-testid="carousel-prev"
                  aria-label="上一张"
                  onClick={(event) => {
                    event.stopPropagation();
                    step(-1);
                  }}
                />
                <button
                  type="button"
                  className="carousel-arrow is-right"
                  data-testid="carousel-next"
                  aria-label="下一张"
                  onClick={(event) => {
                    event.stopPropagation();
                    step(1);
                  }}
                />
              </>
            )}
          </div>
          {BANNERS.length > 1 && (
            <div className="carousel-dots" data-testid="carousel-dots">
              {BANNERS.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  className={`carousel-dot${i === index ? ' active' : ''}`}
                  data-testid={`carousel-dot-${i}`}
                  aria-label={`切换到第 ${i + 1} 张`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="news-panel" data-testid="news-panel">
        <div className="news-head">
          <div className="news-tabs" data-testid="news-tabs">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                className={`news-tab${tab === t ? ' active' : ''}`}
                data-testid={`news-tab-${t}`}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <ul className="news-list" data-testid="news-list">
          {rows.map((n, i) => (
            <li
              key={i}
              className="news-item"
              title={`${n.title}（点击在浏览器窗口中打开）`}
              data-testid={`news-item-${i}`}
              onClick={() => onOpenNews && onOpenNews(n)}
            >
              <span className="title" title={n.title}>
                {n.title}
              </span>
              <span className="news-time">{n.date}</span>
            </li>
          ))}
        </ul>
        <div className="news-foot">
          <span>本地公告 · 不联网获取</span>
          <button type="button" className="btn ghost" style={{ padding: '2px 10px', fontSize: 11.5 }} onClick={onOpenLogs}>
            查看日志
          </button>
        </div>
      </div>
    </section>
  );
}
