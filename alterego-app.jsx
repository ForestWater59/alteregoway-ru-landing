// AlteregoWay — App root, Nav, Footer, Tweaks (v2 redesign 2026-04-30)

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#B97F6D",
  "darkColor": "#2C2620",
  "headingFont": "Cormorant Garamond",
  "showAnimations": true
}/*EDITMODE-END*/;

// Premium TOKENS — mirror of sections.jsx for consistency
const APP_T = {
  bg:        '#F7F5F2',
  bgDeep:    '#2C2620',
  ink:       '#231F1A',
  inkSec:    '#665E55',
  inkMuted:  '#8E867E',
  warm:      '#B97F6D',
  oxblood:   '#62302A',
  hairline:  'rgba(35,31,26,0.12)',
  hairlineL: 'rgba(247,245,242,0.16)',
  serif:     "'Cormorant Garamond', Georgia, serif",
  sans:      "'Manrope', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
};

function Nav({ onQuiz, onBookClass, tweaks }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    ['Программа', '#method'],
    ['Расписание', '#schedule'],
    ['Локация', '#location'],
    ['О тренере', '#about'],
    ['Тарифы', '#pricing'],
    ['FAQ', '#faq'],
  ];

  function scrollTo(id) {
    const el = document.querySelector(id);
    if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 72; window.scrollTo({ top: y, behavior: 'smooth' }); }
    setMenuOpen(false);
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(247,245,242,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? `1px solid ${APP_T.hairline}` : '1px solid transparent',
      transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)', padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', height: 72, gap: 40 }}>
        <button onClick={()=>scrollTo('#hero')} style={{ background:'none',border:'none',cursor:'pointer',fontFamily: APP_T.serif, fontSize: 22, fontWeight: 500, color: APP_T.ink, letterSpacing: '-0.005em', flex: '0 0 auto', padding:0 }}>
          AlterEgo <span style={{fontStyle:'italic',fontWeight:300,color:APP_T.warm}}>Way</span>
        </button>
        <div style={{ display: 'flex', gap: 32, flex: 1, justifyContent: 'center' }} className="nav-links">
          {links.map(([label, href]) => (
            <button key={href} onClick={() => scrollTo(href)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: APP_T.ink, fontFamily: APP_T.sans, fontWeight: 500, opacity: 0.7, letterSpacing: '0.06em', textTransform:'uppercase' }}>
              {label}
            </button>
          ))}
        </div>
        <button onClick={onBookClass} className="nav-cta-desktop" style={{ background: APP_T.oxblood, color: '#F7F5F2', border: 'none', borderRadius: 0, padding: '12px 24px', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: APP_T.sans, whiteSpace: 'nowrap', flex: '0 0 auto', letterSpacing:'0.12em', textTransform:'uppercase' }}>
          Записаться
        </button>
        <button onClick={()=>setMenuOpen(!menuOpen)} className="nav-burger" style={{display:'none',background:'none',border:'none',cursor:'pointer',padding:8,flexDirection:'column',gap:5}}>
          <span style={{width:22,height:1,background:APP_T.ink,display:'block'}}/>
          <span style={{width:22,height:1,background:APP_T.ink,display:'block'}}/>
        </button>
      </div>
      {menuOpen && (
        <div style={{ background: APP_T.bg, borderTop: `1px solid ${APP_T.hairline}`, padding: '8px 24px 24px', display: 'flex', flexDirection: 'column', gap: 0 }}>
          {links.map(([label, href]) => (
            <button key={href} onClick={() => scrollTo(href)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: APP_T.ink, fontFamily: APP_T.sans, padding: '16px 0', textAlign: 'left', borderBottom: `1px solid ${APP_T.hairline}`, fontWeight:500, letterSpacing:'-0.005em' }}>
              {label}
            </button>
          ))}
          <button onClick={onBookClass} style={{ background: APP_T.oxblood, color: '#F7F5F2', border: 'none', borderRadius: 0, padding: '16px', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: APP_T.sans, marginTop: 16, letterSpacing:'0.12em', textTransform:'uppercase' }}>
            Записаться
          </button>
          <button onClick={()=>{onQuiz();setMenuOpen(false);}} style={{ background: 'transparent', color: APP_T.ink, border: `1px solid ${APP_T.ink}`, borderRadius: 0, padding: '14px', fontSize: 12, fontWeight: 500, cursor: 'pointer', fontFamily: APP_T.sans, marginTop: 8, letterSpacing:'0.08em', textTransform:'uppercase' }}>
            Пройти тест
          </button>
        </div>
      )}
    </nav>
  );
}

function Footer({ tweaks }) {
  return (
    <footer style={{ background: '#1A1612', padding: '80px 24px 32px', borderTop: `1px solid ${APP_T.hairlineL}` }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 64 }}>
          <div>
            <div style={{ fontFamily: APP_T.serif, fontSize: 28, color: '#F7F5F2', marginBottom: 20, letterSpacing:'-0.005em' }}>
              AlterEgo <span style={{fontStyle:'italic',fontWeight:300,color:APP_T.warm}}>Way</span>
            </div>
            <p style={{ fontSize: 14, color: 'rgba(247,245,242,0.55)', lineHeight: 1.65, fontFamily: APP_T.sans, maxWidth: 320 }}>
              Студия трансформации тела и&nbsp;психики для женщин. <span style={{fontStyle:'italic',fontFamily:APP_T.serif}}>Десять лет в&nbsp;Альметьевске.</span>
            </p>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,242,0.4)', marginBottom: 20, fontFamily: APP_T.sans }}>Программа</div>
            {[
              ['Джампинг (офлайн)', '#location'],
              ['Мягкие тренировки', '#schedule'],
              ['Кундалини-йога', '#schedule'],
              ['Архив ретритов', '#pricing'],
            ].map(([l, href]) => (
              <a key={l} href={href} style={{ display:'block',fontSize: 14, color: 'rgba(247,245,242,0.6)', marginBottom: 10, fontFamily: APP_T.sans, cursor: 'pointer',textDecoration:'none' }}>{l}</a>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,242,0.4)', marginBottom: 20, fontFamily: APP_T.sans }}>Локация</div>
            <div style={{ fontSize: 14, color: 'rgba(247,245,242,0.6)', marginBottom: 10, fontFamily: APP_T.sans, lineHeight:1.5 }}>
              Альметьевск, Татарстан<br/>
              <span style={{fontStyle:'italic',fontFamily:APP_T.serif}}>ТЦ «Шиша», Строителей 10А</span><br/>
              Фитнес-клуб InFitness
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,242,0.4)', marginBottom: 20, fontFamily: APP_T.sans }}>Связь</div>
            <a href="https://t.me/lenapav_lova" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: APP_T.oxblood, color: '#F7F5F2', borderRadius: 0, padding: '12px 22px', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: APP_T.sans, textDecoration: 'none', letterSpacing:'0.12em', textTransform:'uppercase' }}>Telegram →</a>
          </div>
        </div>
        <div style={{ borderTop: `1px solid rgba(247,245,242,0.08)`, paddingTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ fontSize: 12, color: 'rgba(247,245,242,0.35)', fontFamily: APP_T.sans, letterSpacing:'0.02em' }}>© 2026 AlterEgo Way · ИП Павлова Е. Е.</div>
          <div style={{ display: 'flex', gap: 32 }}>
            {[
              ['Политика конфиденциальности', '/privacy.html'],
              ['Пользовательское соглашение', '/terms.html']
            ].map(([l, href]) => (
              <a key={l} href={href} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: 'rgba(247,245,242,0.45)', fontFamily: APP_T.sans, textDecoration: 'none', letterSpacing:'0.02em' }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function TweaksPanel({ tweaks, setTweaks, visible }) {
  if (!visible) return null;

  function update(key, val) {
    const next = { ...tweaks, [key]: val };
    setTweaks(next);
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: next }, '*'); } catch (e) {}
  }

  const accentOptions = [
    { label: 'Терракота', value: '#B97F6D' },
    { label: 'Оксблад', value: '#62302A' },
    { label: 'Сэйдж', value: '#969B89' },
    { label: 'Розовый', value: '#C4786F' },
  ];

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9998, background: '#fff', borderRadius: 0, boxShadow: '0 16px 64px rgba(0,0,0,0.15)', padding: '24px', width: 240, border: `1px solid ${APP_T.hairline}` }}>
      <div style={{ fontFamily: APP_T.sans, fontWeight: 700, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: APP_T.ink, marginBottom: 20 }}>Tweaks · ?dev=1</div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: APP_T.inkMuted, fontFamily: APP_T.sans, marginBottom: 10, fontWeight: 600, letterSpacing:'0.12em', textTransform:'uppercase' }}>Акцент</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {accentOptions.map(o => (
            <button key={o.value} onClick={() => update('accentColor', o.value)} title={o.label} style={{ width: 28, height: 28, borderRadius: 0, background: o.value, border: tweaks.accentColor === o.value ? '2px solid #1A1612' : '1px solid rgba(0,0,0,0.1)', cursor: 'pointer', outline: 'none' }}/>
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [quizOpen, setQuizOpen] = React.useState(false);
  const [bookClassOpen, setBookClassOpen] = React.useState(false);
  const [announcementOpen, setAnnouncementOpen] = React.useState(false);
  const [tweaks, setTweaks] = React.useState(TWEAK_DEFAULTS);
  const [tweaksVisible, setTweaksVisible] = React.useState(false);

  // First-load: only show announcement popup if user hasn't seen v2 + URL allows
  React.useEffect(() => {
    try {
      const seen = localStorage.getItem('aew_popup_seen_v2');
      if (!seen) {
        // Defer 800ms so user sees hero first
        setTimeout(() => setAnnouncementOpen(true), 800);
      }
    } catch (e) {}
  }, []);

  function closeAnnouncement() {
    setAnnouncementOpen(false);
    try { localStorage.setItem('aew_popup_seen_v2', '1'); } catch (e) {}
  }

  React.useEffect(() => {
    // Apply heading font
    const style = document.getElementById('dynamic-font-style') || (() => {
      const s = document.createElement('style'); s.id = 'dynamic-font-style'; document.head.appendChild(s); return s;
    })();
    style.textContent = `h1,h2,h3,h4 { font-family: '${tweaks.headingFont}', serif !important; }`;
  }, [tweaks.headingFont]);

  React.useEffect(() => {
    // TweaksPanel is gated by ?dev=1 URL param OR postMessage from Claude design studio
    const params = new URLSearchParams(window.location.search);
    if (params.has('dev')) setTweaksVisible(true);

    const msgHandler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksVisible(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksVisible(false);
    };
    window.addEventListener('message', msgHandler);
    try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch (e) {}
    return () => window.removeEventListener('message', msgHandler);
  }, []);

  const t = tweaks;

  return (
    <>
      <Nav onQuiz={() => setQuizOpen(true)} onBookClass={() => setBookClassOpen(true)} tweaks={t} />
      <main>
        <HeroSection onQuiz={() => setQuizOpen(true)} onBookClass={() => setBookClassOpen(true)} tweaks={t} />
        <NewLocationBanner tweaks={t} />
        <PainSection tweaks={t} />
        <WhyDietsSection tweaks={t} />
        <MethodSection onQuiz={() => setQuizOpen(true)} onBookClass={() => setBookClassOpen(true)} tweaks={t} />
        <ScheduleSection tweaks={t} />
        <LocationSection tweaks={t} />
        <AboutSection tweaks={t} />
        <ResultsSection tweaks={t} />
        <TestimonialsSection tweaks={t} />
        <HowItWorksSection onQuiz={() => setQuizOpen(true)} onBookClass={() => setBookClassOpen(true)} tweaks={t} />
        <PricingSection onQuiz={() => setQuizOpen(true)} onBookClass={() => setBookClassOpen(true)} tweaks={t} />
        <FAQSection tweaks={t} />
        <FinalCTASection onQuiz={() => setQuizOpen(true)} onBookClass={() => setBookClassOpen(true)} tweaks={t} />
      </main>
      <Footer tweaks={t} />
      {quizOpen && <QuizModal onClose={() => setQuizOpen(false)} tweaks={t} />}
      {bookClassOpen && <BookClassModal onClose={() => setBookClassOpen(false)} tweaks={t} />}
      {announcementOpen && <AnnouncementPopup onClose={closeAnnouncement} tweaks={t} />}
      <TweaksPanel tweaks={t} setTweaks={setTweaks} visible={tweaksVisible} />

      {/* Sticky mobile CTA — display:none default, .mobile-sticky-cta CSS rule shows on mobile */}
      <div className="mobile-sticky-cta" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '12px 16px 14px', background: 'rgba(247,245,242,0.96)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderTop: `1px solid ${APP_T.hairline}`, zIndex: 900, display: 'none' }}>
        <button onClick={() => setBookClassOpen(true)} style={{ width: '100%', background: APP_T.oxblood, color: '#F7F5F2', border: 'none', borderRadius: 0, padding: '15px', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: APP_T.sans, letterSpacing:'0.12em', textTransform:'uppercase' }}>
          Записаться на ближайший набор →
        </button>
      </div>
    </>
  );
}

// ── ANNOUNCEMENT POPUP — shown once per visitor (localStorage) ─────────
function AnnouncementPopup({ onClose, tweaks }) {
  return (
    <div style={{position:'fixed',inset:0,zIndex:10000,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(35,31,26,0.55)',backdropFilter:'blur(8px)',padding:16}}>
      <div style={{background:'#FBF9F6',maxWidth:760,width:'100%',overflow:'hidden',boxShadow:'0 32px 96px rgba(0,0,0,0.18)',position:'relative'}}>
        <div style={{background:APP_T.bgDeep,padding:'28px 36px 24px',display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:24}}>
          <div>
            <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.22em',textTransform:'uppercase',color:APP_T.warm,fontFamily:APP_T.sans,marginBottom:8}}>Открытия · апрель–май 2026</div>
            <h2 style={{fontFamily:APP_T.serif,fontSize:'clamp(1.5rem,2vw + 1rem,2rem)',fontWeight:400,color:'#F7F5F2',lineHeight:1.05,margin:0,letterSpacing:'-0.015em'}}>Два новых формата<br/><span style={{fontStyle:'italic',color:APP_T.warm}}>и одна новая локация.</span></h2>
          </div>
          <button onClick={onClose} style={{background:'transparent',border:`1px solid rgba(247,245,242,0.3)`,width:36,height:36,cursor:'pointer',fontSize:14,color:'#F7F5F2',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,fontFamily:APP_T.sans}}>✕</button>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr'}}>
          <div style={{padding:'28px 32px',borderRight:`1px solid ${APP_T.hairline}`}}>
            <div style={{fontSize:10,fontWeight:600,letterSpacing:'0.22em',textTransform:'uppercase',color:APP_T.oxblood,fontFamily:APP_T.sans,marginBottom:12}}>Новая локация</div>
            <h3 style={{fontFamily:APP_T.serif,fontSize:24,fontWeight:400,color:APP_T.ink,marginBottom:20,lineHeight:1.15,letterSpacing:'-0.01em'}}>Джампинг в&nbsp;ТЦ&nbsp;Шиша</h3>
            <div style={{display:'flex',flexDirection:'column',gap:12,marginBottom:24,fontSize:13,fontFamily:APP_T.sans,lineHeight:1.5,color:APP_T.inkSec}}>
              <div><span style={{color:APP_T.inkMuted,fontSize:11,fontWeight:600,letterSpacing:'0.16em',textTransform:'uppercase',display:'block',marginBottom:2}}>Адрес</span>ул. Строителей, 10А · InFitness</div>
              <div><span style={{color:APP_T.inkMuted,fontSize:11,fontWeight:600,letterSpacing:'0.16em',textTransform:'uppercase',display:'block',marginBottom:2}}>Формат</span>Только офлайн · группа</div>
              <div style={{color:APP_T.warm,fontStyle:'italic',fontFamily:APP_T.serif,fontSize:15}}>Места ограничены — запись открыта</div>
            </div>
            <a href={`https://t.me/lenapav_lova?text=${encodeURIComponent('Запись на джампинг в новую группу (ТЦ Шиша, Строителей 10А)')}`} target="_blank" rel="noopener noreferrer" style={{display:'block',background:APP_T.oxblood,color:'#F7F5F2',padding:'13px',fontSize:12,fontWeight:600,cursor:'pointer',fontFamily:APP_T.sans,textAlign:'center',textDecoration:'none',letterSpacing:'0.12em',textTransform:'uppercase'}}>
              Записаться →
            </a>
          </div>
          <div style={{padding:'28px 32px'}}>
            <div style={{fontSize:10,fontWeight:600,letterSpacing:'0.22em',textTransform:'uppercase',color:'#8A7AB0',fontFamily:APP_T.sans,marginBottom:12}}>Старты 4 и 5 мая</div>
            <h3 style={{fontFamily:APP_T.serif,fontSize:24,fontWeight:400,color:APP_T.ink,marginBottom:20,lineHeight:1.15,letterSpacing:'-0.01em'}}>Мягкие тренировки <span style={{fontStyle:'italic'}}>и&nbsp;йога</span></h3>
            <div style={{display:'flex',flexDirection:'column',gap:12,marginBottom:24,fontSize:13,fontFamily:APP_T.sans,lineHeight:1.5,color:APP_T.inkSec}}>
              <div><span style={{color:APP_T.inkMuted,fontSize:11,fontWeight:600,letterSpacing:'0.16em',textTransform:'uppercase',display:'block',marginBottom:2}}>Мягкие · 4 мая</span>Пн / Ср · онлайн</div>
              <div><span style={{color:APP_T.inkMuted,fontSize:11,fontWeight:600,letterSpacing:'0.16em',textTransform:'uppercase',display:'block',marginBottom:2}}>Йога · 5 мая</span>Вт / Чт, 6:00 · онлайн</div>
              <div style={{color:'#8A7AB0',fontStyle:'italic',fontFamily:APP_T.serif,fontSize:15}}>Видимый результат — 2 недели</div>
            </div>
            <a href="#schedule" onClick={onClose} style={{display:'block',background:'transparent',color:APP_T.ink,padding:'12px',border:`1px solid ${APP_T.ink}`,fontSize:12,fontWeight:600,cursor:'pointer',fontFamily:APP_T.sans,textAlign:'center',textDecoration:'none',letterSpacing:'0.12em',textTransform:'uppercase'}}>
              Расписание →
            </a>
          </div>
        </div>
        <div style={{padding:'14px 36px 16px',borderTop:`1px solid ${APP_T.hairline}`,textAlign:'center'}}>
          <button onClick={onClose} style={{background:'transparent',color:APP_T.inkMuted,border:'none',fontSize:12,cursor:'pointer',fontFamily:APP_T.sans,letterSpacing:'0.04em'}}>
            Посмотреть сайт сначала
          </button>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
