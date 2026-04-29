// AlteregoWay — App root, Nav, Footer, Tweaks

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#C67A5A",
  "darkColor": "#243B33",
  "headingFont": "Cormorant Garamond",
  "showAnimations": true
}/*EDITMODE-END*/;

function Nav({ onQuiz, tweaks }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';

  React.useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    ['Программа', '#method'],
    ['Результаты', '#results'],
    ['Отзывы', '#reviews'],
    ['Тарифы', '#pricing'],
    ['FAQ', '#faq'],
  ];

  function scrollTo(id) {
    const el = document.querySelector(id);
    if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top: y, behavior: 'smooth' }); }
    setMenuOpen(false);
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(247,245,242,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #E3D6C7' : 'none',
      transition: 'all 0.3s ease', padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', height: 72, gap: 40 }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 600, color: dark, letterSpacing: '0.02em', flex: '0 0 auto' }}>
          AlterEgo Way
        </div>
        <div style={{ display: 'flex', gap: 28, flex: 1, justifyContent: 'center' }} className="nav-links">
          {links.map(([label, href]) => (
            <button key={href} onClick={() => scrollTo(href)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: dark, fontFamily: "'Inter',sans-serif", fontWeight: 500, opacity: 0.75, letterSpacing: '0.01em' }}>
              {label}
            </button>
          ))}
        </div>
        <button onClick={onQuiz} style={{ background: accent, color: '#fff', border: 'none', borderRadius: 9999, padding: '10px 22px', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter',sans-serif", whiteSpace: 'nowrap', flex: '0 0 auto' }}>
          Пройти тест
        </button>
      </div>
      {menuOpen && (
        <div style={{ background: '#F7F5F2', borderTop: '1px solid #E3D6C7', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {links.map(([label, href]) => (
            <button key={href} onClick={() => scrollTo(href)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: dark, fontFamily: "'Inter',sans-serif", padding: '12px 0', textAlign: 'left', borderBottom: '1px solid #E3D6C7' }}>
              {label}
            </button>
          ))}
          <button onClick={onQuiz} style={{ background: accent, color: '#fff', border: 'none', borderRadius: 9999, padding: '14px', fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter',sans-serif", marginTop: 8 }}>
            Пройти тест
          </button>
        </div>
      )}
    </nav>
  );
}

function Footer({ tweaks }) {
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';
  return (
    <footer style={{ background: '#1A1210', padding: '56px 24px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, color: '#F7F5F2', marginBottom: 16 }}>AlterEgo Way</div>
            <p style={{ fontSize: 14, color: 'rgba(247,245,242,0.5)', lineHeight: 1.7, fontFamily: "'Inter',sans-serif", maxWidth: 280 }}>
              Женское пространство трансформации тела и психики. Альметьевск и онлайн.
            </p>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(247,245,242,0.35)', marginBottom: 16, fontFamily: "'Inter',sans-serif" }}>Программы</div>
            {['Джампинг-фитнес', 'Кундалини-йога', 'Ретрит Хайнань', 'Онлайн-поддержка'].map(l => (
              <div key={l} style={{ fontSize: 14, color: 'rgba(247,245,242,0.6)', marginBottom: 10, fontFamily: "'Inter',sans-serif", cursor: 'pointer' }}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(247,245,242,0.35)', marginBottom: 16, fontFamily: "'Inter',sans-serif" }}>Контакты</div>
            <div style={{ fontSize: 14, color: 'rgba(247,245,242,0.6)', marginBottom: 10, fontFamily: "'Inter',sans-serif" }}>Альметьевск, Татарстан</div>
            <a href="https://t.me/lenapav_lova" style={{ display: 'inline-block', background: accent, color: '#fff', borderRadius: 9999, padding: '8px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter',sans-serif", textDecoration: 'none', marginBottom: 10 }}>Telegram →</a>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(247,245,242,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: 13, color: 'rgba(247,245,242,0.3)', fontFamily: "'Inter',sans-serif" }}>© 2024 AlterEgo Way. Все права защищены.</div>
          <div style={{ display: 'flex', gap: 24 }}>
            {[
              ['Политика конфиденциальности', '/privacy.html'],
              ['Пользовательское соглашение', '/terms.html']
            ].map(([l, href]) => (
              <a key={l} href={href} target="_blank" rel="noopener" style={{ fontSize: 13, color: 'rgba(247,245,242,0.35)', fontFamily: "'Inter',sans-serif", textDecoration: 'none' }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function TweaksPanel({ tweaks, setTweaks, visible }) {
  if (!visible) return null;
  const accent = tweaks?.accentColor || '#C67A5A';
  const dark = tweaks?.darkColor || '#243B33';

  function update(key, val) {
    const next = { ...tweaks, [key]: val };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: next }, '*');
  }

  const accentOptions = [
    { label: 'Терракота', value: '#C67A5A' },
    { label: 'Розовый', value: '#C4786F' },
    { label: 'Золотой', value: '#B08A55' },
    { label: 'Сиреневый', value: '#8A7AB0' },
  ];
  const darkOptions = [
    { label: 'Зелёный', value: '#243B33' },
    { label: 'Сине-серый', value: '#243447' },
    { label: 'Сливовый', value: '#2E1F2E' },
    { label: 'Антрацит', value: '#1F1F2A' },
  ];
  const fontOptions = ['Cormorant Garamond', 'Playfair Display', 'PT Serif'];

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9998, background: '#fff', borderRadius: 20, boxShadow: '0 16px 64px rgba(0,0,0,0.15)', padding: '28px', width: 280, border: '1px solid #E3D6C7' }}>
      <div style={{ fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase', color: dark, marginBottom: 20 }}>Tweaks</div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: '#9A8E88', fontFamily: "'Inter',sans-serif", marginBottom: 10, fontWeight: 600 }}>Акцентный цвет</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {accentOptions.map(o => (
            <button key={o.value} onClick={() => update('accentColor', o.value)} title={o.label} style={{ width: 32, height: 32, borderRadius: '50%', background: o.value, border: tweaks.accentColor === o.value ? '3px solid #1A1210' : '2px solid transparent', cursor: 'pointer', outline: 'none' }}/>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: '#9A8E88', fontFamily: "'Inter',sans-serif", marginBottom: 10, fontWeight: 600 }}>Тёмный цвет</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {darkOptions.map(o => (
            <button key={o.value} onClick={() => update('darkColor', o.value)} title={o.label} style={{ width: 32, height: 32, borderRadius: '50%', background: o.value, border: tweaks.darkColor === o.value ? '3px solid #C67A5A' : '2px solid transparent', cursor: 'pointer', outline: 'none' }}/>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 12, color: '#9A8E88', fontFamily: "'Inter',sans-serif", marginBottom: 10, fontWeight: 600 }}>Шрифт заголовков</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {fontOptions.map(f => (
            <button key={f} onClick={() => update('headingFont', f)} style={{ textAlign: 'left', background: tweaks.headingFont === f ? '#EDE8E0' : 'transparent', border: 'none', borderRadius: 8, padding: '8px 12px', cursor: 'pointer', fontFamily: `'${f}',serif`, fontSize: 15, color: dark }}>
              {f}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnnouncementPopup({ onClose, tweaks }) {
  const accent = tweaks?.accentColor || '#C67A5A';
  const dark = tweaks?.darkColor || '#243B33';

  return (
    <div style={{position:'fixed',inset:0,zIndex:10000,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(36,59,51,0.5)',backdropFilter:'blur(6px)',padding:16}}>
      <div style={{background:'#FBF9F6',borderRadius:28,maxWidth:760,width:'100%',overflow:'hidden',boxShadow:'0 32px 80px rgba(0,0,0,0.18)',position:'relative'}}>

        {/* Shared top banner - warm blush */}
        <div style={{background:'linear-gradient(135deg,#D4927A 0%,#C67A5A 100%)',padding:'22px 36px 20px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div>
            <div style={{fontSize:11,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',color:'rgba(255,255,255,0.65)',fontFamily:"'Inter',sans-serif",marginBottom:4}}>Новинки · Апрель 2026</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:26,fontWeight:600,color:'#fff',lineHeight:1.1,margin:0}}>Два новых формата — выбери свой</h2>
          </div>
          <button onClick={onClose} style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:'50%',width:34,height:34,cursor:'pointer',fontSize:16,color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>✕</button>
        </div>

        {/* Two columns */}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr'}}>

          {/* Left: Джампинг INFITNO */}
          <div style={{padding:'24px 28px 28px',borderRight:'1px solid #EDE8E0'}}>
            <div style={{fontSize:11,fontWeight:700,letterSpacing:'0.1em',textTransform:'uppercase',color:accent,fontFamily:"'Inter',sans-serif",marginBottom:8}}>Новый зал</div>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:24,color:dark,marginBottom:16,lineHeight:1.2}}>Джампинг в INFITNO</h3>
            <div style={{display:'flex',flexDirection:'column',gap:10,marginBottom:20}}>
              {[
                {icon:'🕕', main:'Пн / Ср / Пт · 18:00', sub:'Удобное вечернее время'},
                {icon:'📍', main:'Строителей 10а', sub:'Фитнес-клуб INFITNO, Альметьевск'},
                {icon:'⚡', main:'Мест мало!', sub:'Группа небольшая — успейте', hl:true},
              ].map((item,i)=>(
                <div key={i} style={{display:'flex',gap:10,alignItems:'center',background:item.hl?'#FFF4EE':'transparent',borderRadius:10,padding:item.hl?'10px 12px':'2px 0'}}>
                  <div style={{width:32,height:32,borderRadius:8,background:item.hl?`${accent}20`:'#F0EDE8',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,flexShrink:0}}>{item.icon}</div>
                  <div>
                    <div style={{fontFamily:"'Inter',sans-serif",fontWeight:600,color:item.hl?accent:dark,fontSize:13}}>{item.main}</div>
                    <div style={{fontSize:11,color:'#9A8E88',fontFamily:"'Inter',sans-serif"}}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <a href="https://t.me/lenapav_lova" target="_blank" rel="noopener noreferrer" style={{display:'block',background:accent,color:'#fff',borderRadius:9999,padding:'13px',fontSize:14,fontWeight:600,cursor:'pointer',fontFamily:"'Inter',sans-serif",textAlign:'center',textDecoration:'none'}}>
              Записаться →
            </a>
          </div>

          {/* Right: Кундалини */}
          <div style={{padding:'24px 28px 28px'}}>
            <div style={{fontSize:11,fontWeight:700,letterSpacing:'0.1em',textTransform:'uppercase',color:'#8A7AB0',fontFamily:"'Inter',sans-serif",marginBottom:8}}>Старт 5 мая</div>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:24,color:dark,marginBottom:16,lineHeight:1.2}}>Кундалини-йога</h3>
            <div style={{display:'flex',flexDirection:'column',gap:10,marginBottom:20}}>
              {[
                {icon:'✨', main:'Вт / Чт · 6:00', sub:'Онлайн + Парк здоровья'},
                {icon:'🎥', main:'Запись в закрытой группе', sub:'Практики для энергии и чакр'},
                {icon:'💜', main:'Первый месяц — 2 900 ₽', sub:'Специальная цена для старта', hl:true},
              ].map((item,i)=>(
                <div key={i} style={{display:'flex',gap:10,alignItems:'center',background:item.hl?'#F5F0FF':'transparent',borderRadius:10,padding:item.hl?'10px 12px':'2px 0'}}>
                  <div style={{width:32,height:32,borderRadius:8,background:item.hl?'rgba(138,122,176,0.15)':'#F0EDE8',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,flexShrink:0}}>{item.icon}</div>
                  <div>
                    <div style={{fontFamily:"'Inter',sans-serif",fontWeight:600,color:item.hl?'#8A7AB0':dark,fontSize:13}}>{item.main}</div>
                    <div style={{fontSize:11,color:'#9A8E88',fontFamily:"'Inter',sans-serif"}}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <a href="https://t.me/lenapav_lova" target="_blank" rel="noopener noreferrer" style={{display:'block',background:'#8A7AB0',color:'#fff',borderRadius:9999,padding:'13px',fontSize:14,fontWeight:600,cursor:'pointer',fontFamily:"'Inter',sans-serif",textAlign:'center',textDecoration:'none'}}>
              Записаться →
            </a>
          </div>
        </div>

        {/* Footer */}
        <div style={{padding:'12px 36px 16px',borderTop:'1px solid #EDE8E0',textAlign:'center'}}>
          <button onClick={onClose} style={{background:'transparent',color:'#B0A8A2',border:'none',fontSize:13,cursor:'pointer',fontFamily:"'Inter',sans-serif"}}>
            Посмотреть сайт сначала
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [quizOpen, setQuizOpen] = React.useState(false);
  const [announcementOpen, setAnnouncementOpen] = React.useState(true);
  const [tweaks, setTweaks] = React.useState(TWEAK_DEFAULTS);
  const [tweaksVisible, setTweaksVisible] = React.useState(false);

  React.useEffect(() => {
    // Apply heading font
    const style = document.getElementById('dynamic-font-style') || (() => {
      const s = document.createElement('style'); s.id = 'dynamic-font-style'; document.head.appendChild(s); return s;
    })();
    style.textContent = `h1,h2,h3,h4 { font-family: '${tweaks.headingFont}', serif !important; }`;
  }, [tweaks.headingFont]);

  React.useEffect(() => {
    window.addEventListener('message', (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksVisible(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksVisible(false);
    });
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
  }, []);

  const t = tweaks;

  return (
    <>
      <Nav onQuiz={() => setQuizOpen(true)} tweaks={t} />
      <main>
        <HeroSection onQuiz={() => setQuizOpen(true)} tweaks={t} />
        <PainSection tweaks={t} />
        <WhyDietsSection tweaks={t} />
        <MethodSection onQuiz={() => setQuizOpen(true)} tweaks={t} />
        <AboutSection tweaks={t} />
        <ResultsSection tweaks={t} />
        <TestimonialsSection tweaks={t} />
        <HowItWorksSection onQuiz={() => setQuizOpen(true)} tweaks={t} />
        <PricingSection onQuiz={() => setQuizOpen(true)} tweaks={t} />
        <FAQSection tweaks={t} />
        <FinalCTASection onQuiz={() => setQuizOpen(true)} tweaks={t} />
      </main>
      <Footer tweaks={t} />
      {quizOpen && <QuizModal onClose={() => setQuizOpen(false)} tweaks={t} />}
      {announcementOpen && <AnnouncementPopup onClose={() => setAnnouncementOpen(false)} tweaks={t} />}
      <TweaksPanel tweaks={t} setTweaks={setTweaks} visible={tweaksVisible} />

      {/* Sticky mobile CTA */}
      <div className="mobile-sticky-cta" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '12px 16px', background: 'rgba(247,245,242,0.96)', backdropFilter: 'blur(8px)', borderTop: '1px solid #E3D6C7', zIndex: 900, display: 'none' }}>
        <button onClick={() => setQuizOpen(true)} style={{ width: '100%', background: t.accentColor || '#C67A5A', color: '#fff', border: 'none', borderRadius: 9999, padding: '15px', fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }}>
          Пройти тест и получить план →
        </button>
      </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
