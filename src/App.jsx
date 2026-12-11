import React, { useEffect, useRef, useState } from 'react';

function TempleDoor({ onContinue }) {
  const [ended, setEnded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const playVideo = () => {
      video.play().catch(() => {
        // A tap-to-play fallback is shown if the browser blocks autoplay.
        setVideoError(true);
      });
    };
    playVideo();
  }, []);

  const replay = () => {
    const video = videoRef.current;
    if (!video) return;
    setEnded(false);
    setVideoError(false);
    video.currentTime = 0;
    video.play().catch(() => setVideoError(true));
  };

  return (
    <section className={`door-screen ${ended ? 'door-screen-ended' : ''}`} aria-label="Temple doors opening">
      <video
        ref={videoRef}
        className="door-video"
        src={`${import.meta.env.BASE_URL}assets/wedding-door-opening.mp4`}
        poster={`${import.meta.env.BASE_URL}assets/wedding-door-final-frame.jpg`}
        muted
        playsInline
        preload="auto"
        onEnded={() => {
          // Keep the video element mounted and paused on its final open-door frame.
          if (videoRef.current) videoRef.current.pause();
          setEnded(true);
        }}
        onError={() => setVideoError(true)}
      />
      {videoError && !ended && (
        <div className="video-fallback">
          <img src={`${import.meta.env.BASE_URL}assets/wedding-door-final-frame.jpg`} alt="The temple doors open to a Hampi-inspired invitation" />
          <button onClick={() => setEnded(true)}>Continue</button>
          <button className="video-retry" onClick={replay}>Play opening again</button>
        </div>
      )}
      {ended && (
        <div className="final-invitation-overlay">
          <div className="final-invitation-copy">
            <div className="final-lotus">❀</div>
            <p>YOU ARE CORDIALLY INVITED TO THE</p>
            <h1>Wedding Celebration</h1>
            <div className="final-of">— of —</div>
            <div className="final-couple">Rahul Megilamane<br/><i>&</i><br/>Vaishnavi Kulkarni</div>
            <div className="final-date">20 DECEMBER 2026 · KOCHI</div>
          </div>
          <button className="final-tap-open" onClick={onContinue}>♧　Tap to Open</button>
          <button className="final-replay" onClick={replay} aria-label="Replay door opening">↻</button>
        </div>
      )}
      {videoError && !ended && (
        <div className="video-error-note">If the video did not autoplay, tap Continue to view the invitation.</div>
      )}
    </section>
  );
}
function Welcome({ onContinue }) {
  return (
    <main className="welcome-screen">
      <div className="welcome-art" role="img" aria-label="Hampi inspired wedding invitation artwork">
        <div className="welcome-shade" />
        <div className="welcome-content">
          <div className="lotus">❀</div>
          <p className="invite-copy">YOU ARE CORDIALLY INVITED<br />TO THE</p>
          <h1>Wedding<br />Celebration</h1>
          <div className="of-rule"><span /> of <span /></div>
          <div className="couple-names">Rahul Megilamane<br /><i>&</i><br />Vaishnavi Kulkarni</div>
          <div className="flower-rule">— ✿ —</div>
        </div>
        <button className="tap-open" onClick={onContinue}><span>♧</span> Tap to Open</button>
        <div className="welcome-footnote">HAMPI · KARNATAKA · WITH LOVE</div>
      </div>
    </main>
  );
}

function Ornament({ children = '✥' }) {
  return <div className="ornament"><span />{children}<span /></div>;
}
function TempleLandscape({ small = false }) {
  return <div className={`temple-landscape ${small ? 'small' : ''}`} aria-hidden="true">
    <span className="palm palm-a">♣</span><span className="palm palm-b">♣</span>
    <div className="temple-line"><i /><i /><i /><b /></div>
    <span className="land-water" />
  </div>;
}
function Garland() {
  return <div className="side-garlands" aria-hidden="true"><span>✿<b>❀</b>✿</span><span>✿<b>❀</b>✿</span></div>;
}
function InvitationPages() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const wedding = new Date('2026-12-20T11:00:00+05:30');
  const diff = Math.max(0, wedding.getTime() - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };
  return <main className="invitation" id="invitation">
    <div className="floating-controls">
      <button className="sound-control" aria-label="Sound control" title="Sound coming soon">♫</button>
      <button className="menu-control" onClick={() => setMenuOpen(v => !v)} aria-label="Open invitation menu">☰</button>
      {menuOpen && <nav className="section-menu">
        {[['blessing','Blessing'],['story','Our Story'],['families','Our Families'],['wedding','The Wedding'],['venue','Venue'],['thanks','Thank You']].map(([id,label]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
      </nav>}
    </div>
    <section className="invite-section blessing-section" id="blessing">
      <Garland />
      <div className="ganesha">ॐ</div>
      <p className="devotional">॥ श्री गणेशाय नमः ॥</p>
      <Ornament />
      <p className="sanskrit">इहैव स्तं मा वि यौष्टं विश्वमायुर् व्यश्नुतम् ।<br/>क्रीळन्तौ पुत्रैर् नप्तृभिर् मोदमानौ स्वे गृहे ॥</p>
      <p className="transliteration">ihaiva staṃ mā vi yauṣṭaṃ viśvam āyur vyaśnutam |<br/>krīḷantau putrair naptr̥bhir modamānau sve gr̥he ||</p>
      <Ornament>❧</Ornament>
      <p className="blessing-translation">“Stay here together and never be parted; may you enjoy a full life, rejoicing with your children and grandchildren in your own home.”</p>
      <p className="scripture">RIGVEDA 10.85.42</p>
      <div className="lotus-pond"><span>🌸</span><span>🪷</span><span>🌸</span></div>
    </section>
    <section className="invite-section story-section" id="story">
      <Garland />
      <h2>Our Story</h2><Ornament />
      <div className="story-pair">
        <div className="portrait-frame groom-frame" role="img" aria-label="Rahul Megilamane"></div>
        <div className="story-label">Rahul Megilamane<Ornament>❧</Ornament></div>
      </div>
      <div className="story-pair reverse">
        <div className="portrait-frame bride-frame" role="img" aria-label="Vaishnavi Kulkarni"></div>
        <div className="story-label">Vaishnavi Kulkarni<Ornament>❧</Ornament></div>
      </div>
      <div className="love-line">— ♡ —</div>
      <p className="story-quote">A story written by destiny, sealed with love.</p>
      <TempleLandscape />
    </section>
    <section className="invite-section families-section" id="families">
      <TempleLandscape small />
      <div className="wave-divider">⌁　❧　⌁</div>
      <h2>Our Families</h2><Ornament />
      <div className="family-cards">
        <article className="family-card"><div className="card-flower">♧</div><h3>Groom's Family</h3><Ornament>•</Ornament><p>Mr. Ravi Raghavendra<br/>&amp; Mrs. Lakshmi Megilamane</p><small>Chennai Home<br/>Chennai, Tamil Nadu</small></article>
        <article className="family-card"><div className="card-flower">♧</div><h3>Bride's Family</h3><Ornament>•</Ornament><p>Mr. Kalanithi Kulkarni<br/>&amp; Mrs. Vaishnavi Kulkarni</p><small>Kulkarni's Bunglow<br/>Chennai, Tamil Nadu</small></article>
      </div>
      <div className="happiness">Sharing Our Happiness</div>
      <p className="family-kicker">GROOM'S SIBLINGS</p><p className="family-name">Vaishnavi Megilamane</p>
      <Ornament />
      <p className="family-kicker">WITH THE BLESSINGS OF</p><p className="family-name">Our Family &amp; Well-wishers</p>
    </section>
    <section className="invite-section wedding-section" id="wedding">
      <TempleLandscape small />
      <div className="wave-divider">⌁　❧　⌁</div>
      <h2><small>The</small>Wedding</h2><Ornament />
      <div className="event-detail"><span className="detail-icon">▦</span><div><b>Sunday,</b><br/>20 December 2026</div></div>
      <div className="event-detail"><span className="detail-icon">◷</span><div><b>Thalikettu</b><br/>11:00 AM – 2:00 PM</div></div>
      <Ornament />
      <div className="countdown"><h3>COUNTDOWN TO THE WEDDING</h3><div className="count-grid">{[[days,'Days'],[hours,'Hours'],[minutes,'Minutes'],[seconds,'Seconds']].map(([n,l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div></div>
      <a className="calendar-link" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Rahul%20%26%20Vaishnavi%20Wedding&dates=20261220T053000Z/20261220T083000Z&details=Thalikettu%20ceremony" target="_blank" rel="noreferrer">▦　Add to Google Calendar</a>
      <a className="calendar-link" href="data:text/calendar;charset=utf-8,BEGIN:VCALENDAR%0AVERSION:2.0%0ABEGIN:VEVENT%0ADTSTART:20261220T053000Z%0ADTEND:20261220T083000Z%0ASUMMARY:Rahul%20%26%20Vaishnavi%20Wedding%0ADESCRIPTION:Thalikettu%20ceremony%0AEND:VEVENT%0AEND:VCALENDAR" download="rahul-vaishnavi-wedding.ics">▦　Add to Apple Calendar</a>
    </section>
    <section className="invite-section venue-section" id="venue">
      <h2>♧<br/>Venue</h2><Ornament />
      <div className="venue-art"><TempleLandscape /></div>
      <p className="venue-name">Grand Hyatt Kochi Bolgatty</p>
      <p className="venue-address">Mulavukad, Kochi, Ernakulam,<br/>Kerala 682504</p>
      <Ornament />
      <a className="directions-link" href="https://www.google.com/maps/search/?api=1&query=Grand+Hyatt+Kochi+Bolgatty" target="_blank" rel="noreferrer">➤　Get Directions</a>
      <div className="waterline">♧　　♧　　♧</div>
      <p className="venue-note">With blessings and warm wishes<br/>as we begin this new chapter together.</p>
    </section>
    <section className="invite-section thanks-section" id="thanks">
      <Garland />
      <div className="ganesha">🪷</div>
      <h2>Thank You</h2><Ornament />
      <p className="thanks-copy">Your presence and blessings will make our day complete. Thank you for being part of our story.</p>
      <div className="love-line">— ♡ —</div>
      <p className="with-love">With Love,</p>
      <p className="signature">Rahul Megilamane &amp; Vaishnavi Kulkarni</p>
      <Ornament />
      <TempleLandscape />
    </section>
  </main>;
}

function App() {
  const [stage, setStage] = useState('doors');
  return <div className="app-shell">
    {stage === 'doors' && <TempleDoor onContinue={() => setStage('pages')} />}
    {stage === 'welcome' && <Welcome onContinue={() => setStage('pages')} />}
    {stage === 'pages' && <InvitationPages />}
  </div>;
}
export default App;
