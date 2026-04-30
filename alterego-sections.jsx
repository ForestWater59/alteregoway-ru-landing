// AlteregoWay — Page Sections (v2 redesign 2026-04-30, premium US-tier)

// Premium TOKENS — editorial wellness, warm-cream + oxblood + dusty-terracotta
const TOKENS = {
  color: {
    bgPrimary:    '#F7F5F2',                       // warm cream
    bgSecondary:  '#EFEAE2',                       // cream-deeper
    bgDeep:       '#2C2620',                       // warm near-black
    inkPrimary:   '#231F1A',                       // warm dark
    inkSecondary: '#665E55',                       // warm taupe
    inkMuted:     '#8E867E',                       // captions
    accentWarm:   '#B97F6D',                       // dusty terracotta — links, hover, photo tint
    accentDeep:   '#62302A',                       // oxblood — primary CTA only
    accentSage:   '#969B89',                       // sage — secondary chips
    hairline:     'rgba(35,31,26,0.12)',
    hairlineLight:'rgba(247,245,242,0.16)',
  },
  font: {
    serif: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
    sans:  "'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
  },
};
const T = TOKENS;

// ── Atomic helpers ──────────────────────────────────────────
function SectionLabel({ text, color, light }) {
  return (
    <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.18em',textTransform:'uppercase',color: color || (light ? 'rgba(247,245,242,0.55)' : T.color.accentWarm),marginBottom:24,fontFamily:T.font.sans}}>
      {text}
    </div>
  );
}

function Numeral({ n, light }) {
  return (
    <div style={{fontFamily:T.font.serif,fontSize:'clamp(2.5rem,4vw,3.5rem)',fontWeight:300,color: light ? 'rgba(247,245,242,0.45)' : 'rgba(35,31,26,0.35)',letterSpacing:'-0.02em',lineHeight:1,fontStyle:'italic'}}>
      {n}
    </div>
  );
}

function PrimaryCTA({ children, onClick, href, target }) {
  const style = {
    display:'inline-flex',alignItems:'center',gap:10,
    background:T.color.accentDeep,color:'#F7F5F2',
    border:'none',borderRadius:0,
    padding:'18px 36px',
    fontSize:14,fontWeight:600,letterSpacing:'0.12em',textTransform:'uppercase',
    cursor:'pointer',fontFamily:T.font.sans,
    textDecoration:'none',
    transition:'background 0.25s cubic-bezier(0.16,1,0.3,1)',
  };
  if (href) return <a href={href} target={target} rel="noopener noreferrer" style={style}>{children}</a>;
  return <button onClick={onClick} style={style}>{children}</button>;
}

function SecondaryCTA({ children, onClick, href, target, light }) {
  const ink = light ? '#F7F5F2' : T.color.inkPrimary;
  const style = {
    display:'inline-flex',alignItems:'center',gap:8,
    background:'transparent',color:ink,
    border:'none',borderBottom:`1px solid ${ink}`,
    paddingBottom:6,paddingLeft:0,paddingRight:0,paddingTop:0,
    fontSize:13,fontWeight:500,letterSpacing:'0.08em',textTransform:'uppercase',
    cursor:'pointer',fontFamily:T.font.sans,
    textDecoration:'none',
  };
  if (href) return <a href={href} target={target} rel="noopener noreferrer" style={style}>{children}</a>;
  return <button onClick={onClick} style={style}>{children}</button>;
}

// ── HERO — editorial split with serif headline ────────────────────────
function HeroSection({ onQuiz, onBookClass, tweaks }) {
  return (
    <section id="hero" data-screen-label="Hero" style={{background:T.color.bgPrimary,minHeight:'100vh',display:'flex',alignItems:'center',paddingTop:120,paddingBottom:80}}>
      <div style={{maxWidth:1280,margin:'0 auto',padding:'0 32px',display:'grid',gridTemplateColumns:'minmax(0,1.05fr) minmax(0,0.95fr)',gap:80,alignItems:'center',width:'100%'}}>
        <div>
          <FadeIn>
            <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.22em',textTransform:'uppercase',color:T.color.inkSecondary,marginBottom:32,fontFamily:T.font.sans}}>
              Альметьевск · Онлайн · 10 лет практики
            </div>
            <h1 style={{fontFamily:T.font.serif,fontSize:'clamp(2.75rem,6vw + 1rem,5.75rem)',fontWeight:400,color:T.color.inkPrimary,lineHeight:0.98,marginBottom:32,letterSpacing:'-0.02em'}}>
              Тело,<br/>
              <span style={{fontStyle:'italic',fontWeight:300,color:T.color.accentWarm}}>в которое возвращаешься.</span>
            </h1>
            <p style={{fontSize:'clamp(1rem,0.4vw + 1rem,1.25rem)',color:T.color.inkSecondary,lineHeight:1.6,marginBottom:40,fontFamily:T.font.sans,maxWidth:520}}>
              Джампинг офлайн в&nbsp;Альметьевске, мягкие тренировки и&nbsp;кундалини-йога — онлайн или офлайн. Без жёстких диет, без надрыва. Десять лет одной студии.
            </p>
            <div style={{display:'flex',flexWrap:'wrap',gap:24,alignItems:'center',marginBottom:32}}>
              <PrimaryCTA onClick={onBookClass}>Записаться на ближайший набор →</PrimaryCTA>
              <SecondaryCTA onClick={onQuiz}>Пройти тест и подобрать формат</SecondaryCTA>
            </div>
            <div style={{display:'flex',gap:24,flexWrap:'wrap',fontSize:13,color:T.color.inkMuted,fontFamily:T.font.sans,letterSpacing:'0.04em'}}>
              <span>Старты <strong style={{color:T.color.inkPrimary,fontWeight:600}}>4 и 5 мая</strong></span>
              <span style={{color:T.color.hairline}}>·</span>
              <span>Бесплатная консультация</span>
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.18}>
          <div style={{position:'relative'}}>
            <div style={{aspectRatio:'4/5',overflow:'hidden',background:T.color.bgSecondary}}>
              <img src="uploads/photo_2026-04-25_16-02-21.jpg" alt="Тренер AlterEgo Way" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
            </div>
            <div style={{position:'absolute',bottom:32,left:-32,background:T.color.bgPrimary,padding:'24px 28px',minWidth:200,borderLeft:`2px solid ${T.color.accentDeep}`,boxShadow:'0 24px 48px rgba(35,31,26,0.06)'}}>
              <div style={{fontFamily:T.font.serif,fontSize:48,fontWeight:300,color:T.color.inkPrimary,lineHeight:1,letterSpacing:'-0.03em'}}>10</div>
              <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.18em',textTransform:'uppercase',color:T.color.inkSecondary,fontFamily:T.font.sans,marginTop:8}}>лет одной студии<br/>в&nbsp;Альметьевске</div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ── NEW LOCATION BANNER — full-width strip immediately after Hero ──
function NewLocationBanner({ tweaks }) {
  return (
    <section id="location-banner" style={{background:T.color.bgDeep,padding:'24px 24px',borderBottom:`1px solid ${T.color.hairlineLight}`}}>
      <div style={{maxWidth:1280,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between',gap:24,flexWrap:'wrap'}} className="mobile-stack">
        <div style={{display:'flex',alignItems:'center',gap:16,flex:'1 1 auto'}}>
          <div style={{width:40,height:40,borderRadius:'50%',background:T.color.accentDeep,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,fontFamily:T.font.serif,fontSize:18,color:'#F7F5F2',fontStyle:'italic',fontWeight:300}}>
            ↗
          </div>
          <div>
            <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.18em',textTransform:'uppercase',color:T.color.accentWarm,fontFamily:T.font.sans,marginBottom:4}}>Открытие · набор открыт</div>
            <div style={{fontFamily:T.font.serif,fontSize:'clamp(1.125rem,1.5vw + 0.5rem,1.5rem)',color:'#F7F5F2',lineHeight:1.3}}>
              Новая группа джампинга — <span style={{fontStyle:'italic',color:T.color.accentWarm}}>ТЦ Шиша, ул. Строителей 10А</span>, фитнес-клуб InFitness
            </div>
          </div>
        </div>
        <SecondaryCTA href="#location" light>Подробнее →</SecondaryCTA>
      </div>
    </section>
  );
}

// ── PAIN ─────────────────────────────────────────────────
function PainSection({ tweaks }) {
  const pains = [
    'Сели на диету, похудели — и снова набрали всё обратно',
    'Стыдно идти в зал — кажется, что все смотрят и осуждают',
    'Вечером после стресса рука сама тянется к сладкому',
    'Нет времени, сил и мотивации — откладываете «с понедельника»',
    'Уже перепробовали всё: диеты, марафоны, приложения — не работает',
    'Думаете о еде слишком много, контролируете каждый кусок',
    'Хроническая усталость — нет энергии ни на спорт, ни на себя',
    'Избегаете фотографий и зеркал — тело воспринимается как чужое',
  ];
  return (
    <section id="pain" data-screen-label="Pain" style={{background:T.color.bgSecondary,padding:'120px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,marginBottom:64,alignItems:'end'}}>
          <FadeIn>
            <SectionLabel text="Узнаёте себя?"/>
            <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,3vw + 1rem,3.5rem)',fontWeight:400,color:T.color.inkPrimary,lineHeight:1.1,letterSpacing:'-0.015em'}}>
              Почему похудеть так сложно — <span style={{fontStyle:'italic',fontWeight:300}}>честный разговор</span>.
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p style={{fontSize:18,color:T.color.inkSecondary,lineHeight:1.65,fontFamily:T.font.sans,maxWidth:480}}>
              Вы&nbsp;не&nbsp;слабовольная и&nbsp;не «без силы воли». Проблема не&nbsp;в&nbsp;вас — в&nbsp;системе, которую вы&nbsp;применяете.
            </p>
          </FadeIn>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:0,borderTop:`1px solid ${T.color.hairline}`}}>
          {pains.map((p,i)=>(
            <FadeIn key={i} delay={i*0.05}>
              <div style={{padding:'32px 28px',borderRight:`1px solid ${T.color.hairline}`,borderBottom:`1px solid ${T.color.hairline}`,height:'100%',boxSizing:'border-box',display:'flex',flexDirection:'column',gap:16}}>
                <div style={{fontFamily:T.font.serif,fontSize:24,fontWeight:300,fontStyle:'italic',color:T.color.accentWarm,letterSpacing:'-0.01em'}}>0{i+1}</div>
                <p style={{fontSize:15,color:T.color.inkPrimary,lineHeight:1.6,fontFamily:T.font.sans,margin:0}}>{p}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── WHY DIETS FAIL ────────────────────────────────────────
function WhyDietsSection({ tweaks }) {
  return (
    <section id="why" data-screen-label="Why Diets Fail" style={{background:T.color.bgPrimary,padding:'120px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:96,alignItems:'center'}}>
        <FadeIn>
          <div style={{aspectRatio:'1/1',overflow:'hidden',background:T.color.bgSecondary,position:'relative'}}>
            <img src="uploads/photo_2026-04-25_16-30-02.jpg" alt="Цикл диет" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
            <div style={{position:'absolute',inset:0,background:'rgba(185,127,109,0.08)',mixBlendMode:'multiply',pointerEvents:'none'}}/>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <SectionLabel text="Правда о диетах"/>
          <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,2.5vw + 1rem,3rem)',fontWeight:400,color:T.color.inkPrimary,lineHeight:1.1,letterSpacing:'-0.015em',marginBottom:40}}>
            Почему диеты не&nbsp;работают <span style={{fontStyle:'italic',fontWeight:300}}>в&nbsp;долгую</span>
          </h2>
          {[
            ['Они борются со следствием, а не причиной', 'Лишний вес — это сигнал тела, за которым стоят стресс, подавленные эмоции и нерешённые паттерны поведения.'],
            ['Ограничение запускает тягу', 'Чем жёстче запрет, тем сильнее срыв. Мозг воспринимает диету как угрозу выживанию.'],
            ['Тело держит вес как защиту', 'Жир — это буфер безопасности. Пока психика не почувствует себя в безопасности, тело сопротивляется похудению.'],
          ].map(([title, text], i) => (
            <div key={i} style={{marginBottom:32,paddingTop:24,borderTop:i===0?`1px solid ${T.color.hairline}`:'none'}}>
              <div style={{display:'flex',gap:24}}>
                <div style={{fontFamily:T.font.serif,fontSize:20,fontWeight:300,fontStyle:'italic',color:T.color.accentWarm,minWidth:32}}>0{i+1}</div>
                <div>
                  <div style={{fontFamily:T.font.serif,fontWeight:500,color:T.color.inkPrimary,fontSize:20,marginBottom:8,letterSpacing:'-0.005em'}}>{title}</div>
                  <div style={{fontSize:15,color:T.color.inkSecondary,lineHeight:1.65,fontFamily:T.font.sans}}>{text}</div>
                </div>
              </div>
            </div>
          ))}
          <p style={{fontSize:17,color:T.color.inkSecondary,fontFamily:T.font.serif,fontStyle:'italic',marginTop:32,paddingTop:32,borderTop:`1px solid ${T.color.hairline}`,maxWidth:480,lineHeight:1.5}}>
            Именно поэтому наш подход — это&nbsp;не&nbsp;ещё одна диета. Это&nbsp;работа с&nbsp;телом и&nbsp;психикой как единым целым.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

// ── METHOD — 3 PILLARS (was 4: retreats demoted) ─────────────
function MethodSection({ onQuiz, onBookClass, tweaks }) {
  const pillars = [
    {
      num:'01',
      title:'Джампинг-фитнес',
      sub:'Только офлайн',
      formats:['Офлайн'],
      lead:'Высокоинтенсивные тренировки на батутах. Сжигают до 1000 ккал за&nbsp;занятие, убирают объёмы и&nbsp;целлюлит — ощущаются как игра, а&nbsp;не&nbsp;истязание.',
      bullets:null,
      tagline:'Новая группа в&nbsp;ТЦ Шиша · ул.&nbsp;Строителей 10А',
      tag:'Альметьевск',
      badge:'Новая группа',
      media:<video src="uploads/video_2026-04-25_16-01-39.mp4" autoPlay muted loop playsInline style={{width:'100%',aspectRatio:'4/5',objectFit:'cover',display:'block'}}/>,
      ctaLabel:'Записаться в&nbsp;группу',
      ctaTarget:'#location',
    },
    {
      num:'02',
      title:'Мягкие тренировки',
      sub:'Онлайн + офлайн',
      formats:['Онлайн','Офлайн'],
      lead:'Без надрыва и&nbsp;прыжков. Бережная, точечная работа с&nbsp;телом.',
      bullets:['Силовые упражнения','Растяжка','Упражнения с&nbsp;резинками','Работа с&nbsp;мячом','Дыхание'],
      tagline:'Видимый результат за&nbsp;2&nbsp;недели регулярных тренировок.',
      tag:'Старт 4 мая',
      badge:'Новый формат',
      media:<img src="uploads/soft-training.jpg" alt="Мягкие тренировки — резинка-эспандер" style={{width:'100%',aspectRatio:'4/5',objectFit:'cover',objectPosition:'center top',display:'block'}}/>,
      ctaLabel:'Записаться на&nbsp;старт',
      ctaTarget:'#schedule',
    },
    {
      num:'03',
      title:'Кундалини-йога',
      sub:'Онлайн + офлайн',
      formats:['Онлайн','Офлайн'],
      lead:'Дыхательные практики, мантры и&nbsp;медитации. Снимают напряжение, перепрограммируют реакции на&nbsp;стресс, убирают тягу к&nbsp;заеданию.',
      bullets:null,
      tagline:'Утренние группы 6:00 — Альметьевск офлайн или онлайн.',
      tag:'Старт 5 мая · 6:00',
      badge:null,
      media:<video src="uploads/video_2026-04-29_15-12-29.mp4" autoPlay muted loop playsInline style={{width:'100%',aspectRatio:'4/5',objectFit:'cover',display:'block'}}/>,
      ctaLabel:'Записаться на&nbsp;старт',
      ctaTarget:'#schedule',
    },
  ];

  function scrollTo(id) {
    const el = document.querySelector(id);
    if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top: y, behavior: 'smooth' }); }
  }

  return (
    <section id="method" data-screen-label="Method" style={{background:T.color.bgDeep,padding:'140px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Программа" light/>
          <div style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:80,marginBottom:80,alignItems:'end'}}>
            <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2.25rem,3.5vw + 1rem,4.25rem)',fontWeight:400,color:'#F7F5F2',lineHeight:1.04,letterSpacing:'-0.02em'}}>
              Три направления для тела, психики <span style={{fontStyle:'italic',fontWeight:300,color:T.color.accentWarm}}>и образа жизни.</span>
            </h2>
            <p style={{fontSize:17,color:'rgba(247,245,242,0.65)',fontFamily:T.font.sans,lineHeight:1.6,maxWidth:380}}>
              Джампинг&nbsp;— энергия и&nbsp;кардио офлайн. Мягкие тренировки и&nbsp;кундалини-йога&nbsp;— глубина и&nbsp;восстановление, онлайн или офлайн.
            </p>
          </div>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:32,alignItems:'stretch'}}>
          {pillars.map((p,i)=>(
            <FadeIn key={i} delay={i*0.12}>
              <div style={{display:'flex',flexDirection:'column',gap:24,height:'100%'}}>
                <div style={{position:'relative',overflow:'hidden'}}>
                  {p.media}
                  {p.badge && <div style={{position:'absolute',top:16,left:16,background:T.color.accentDeep,color:'#F7F5F2',padding:'6px 14px',fontSize:10,fontWeight:600,fontFamily:T.font.sans,letterSpacing:'0.16em',textTransform:'uppercase'}}>{p.badge}</div>}
                </div>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingTop:8}}>
                  <div style={{fontFamily:T.font.serif,fontSize:32,fontWeight:300,fontStyle:'italic',color:'rgba(247,245,242,0.5)',lineHeight:1}}>{p.num}</div>
                  <div style={{display:'flex',gap:8}}>
                    {p.formats.map(f=>(
                      <span key={f} style={{fontSize:10,fontWeight:600,letterSpacing:'0.16em',textTransform:'uppercase',color: f==='Офлайн' ? T.color.accentWarm : 'rgba(247,245,242,0.6)',fontFamily:T.font.sans,padding:'4px 10px',border:`1px solid ${f==='Офлайн' ? T.color.accentWarm : 'rgba(247,245,242,0.25)'}`}}>{f}</span>
                    ))}
                  </div>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.18em',textTransform:'uppercase',color:'rgba(247,245,242,0.45)',fontFamily:T.font.sans,marginBottom:8}}>{p.tag}</div>
                  <h3 style={{fontFamily:T.font.serif,fontSize:32,fontWeight:400,color:'#F7F5F2',lineHeight:1.05,letterSpacing:'-0.015em',marginBottom:16}}>{p.title}</h3>
                  <p style={{fontSize:15,color:'rgba(247,245,242,0.72)',lineHeight:1.65,fontFamily:T.font.sans,marginBottom:p.bullets?20:16}} dangerouslySetInnerHTML={{__html:p.lead}}/>
                  {p.bullets && (
                    <ul style={{listStyle:'none',padding:0,margin:'0 0 20px 0',display:'flex',flexDirection:'column',gap:10}}>
                      {p.bullets.map((b,j)=>(
                        <li key={j} style={{display:'flex',gap:12,alignItems:'baseline',fontSize:14,color:'rgba(247,245,242,0.85)',fontFamily:T.font.sans}}>
                          <span style={{width:6,height:1,background:T.color.accentWarm,flexShrink:0,position:'relative',top:-4}}/>
                          <span dangerouslySetInnerHTML={{__html:b}}/>
                        </li>
                      ))}
                    </ul>
                  )}
                  {p.tagline && (
                    <p style={{fontSize:14,fontFamily:T.font.serif,fontStyle:'italic',color:T.color.accentWarm,lineHeight:1.5}} dangerouslySetInnerHTML={{__html:p.tagline}}/>
                  )}
                </div>
                <button onClick={()=>scrollTo(p.ctaTarget)} style={{background:'transparent',color:'#F7F5F2',border:`1px solid rgba(247,245,242,0.3)`,padding:'14px 20px',fontSize:13,fontWeight:500,letterSpacing:'0.08em',textTransform:'uppercase',cursor:'pointer',fontFamily:T.font.sans,textAlign:'center',transition:'all 0.25s'}} dangerouslySetInnerHTML={{__html:p.ctaLabel + ' →'}}/>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── SCHEDULE — NEW: 3 cards (Soft, Yoga, Jumping) ───────────
function ScheduleSection({ tweaks }) {
  const slots = [
    {
      kind:'Старт 4 мая',
      kindColor:T.color.accentDeep,
      title:'Мягкие тренировки',
      schedule:'Понедельник + Среда',
      time:'Время уточняется',
      format:'Онлайн',
      detail:'Силовые · Растяжка · Резинки · Мяч · Дыхание',
      promise:'Видимый результат — 2 недели',
      tg:'Запись на мягкие тренировки с 4 мая (Пн+Ср)',
    },
    {
      kind:'Старт 5 мая',
      kindColor:'#8A7AB0',
      title:'Кундалини-йога',
      schedule:'Вторник + Четверг',
      time:'6:00 утра',
      format:'Онлайн',
      detail:'Дыхание · Мантры · Медитации',
      promise:'Энергия и снятие напряжения',
      tg:'Запись на кундалини-йогу с 5 мая (Вт+Чт, 6:00)',
    },
    {
      kind:'Набор открыт',
      kindColor:T.color.accentWarm,
      title:'Джампинг-фитнес',
      schedule:'ТЦ Шиша · Строителей 10А',
      time:'Расписание уточняется',
      format:'Только офлайн',
      detail:'InFitness, Альметьевск · Места ограничены',
      promise:'1000 ккал за тренировку',
      tg:'Запись в новую группу джампинга (ТЦ Шиша, Строителей 10А, InFitness)',
    },
  ];

  function tgLink(text) {
    return `https://t.me/lenapav_lova?text=${encodeURIComponent(text)}`;
  }

  return (
    <section id="schedule" data-screen-label="Schedule" style={{background:T.color.bgPrimary,padding:'140px 24px',borderTop:`1px solid ${T.color.hairline}`}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Ближайшие старты"/>
          <div style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:80,marginBottom:80,alignItems:'end'}}>
            <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,3vw + 1rem,3.5rem)',fontWeight:400,color:T.color.inkPrimary,lineHeight:1.05,letterSpacing:'-0.02em'}}>
              Старты <span style={{fontStyle:'italic',color:T.color.accentDeep}}>4 и 5 мая</span>.<br/>
              Места ограничены.
            </h2>
            <p style={{fontSize:17,color:T.color.inkSecondary,fontFamily:T.font.sans,lineHeight:1.6,maxWidth:420}}>
              Запись напрямую в&nbsp;Telegram — без анкет и&nbsp;форм. Мы&nbsp;сами свяжемся в&nbsp;течение часа.
            </p>
          </div>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:0,borderTop:`1px solid ${T.color.hairline}`,borderLeft:`1px solid ${T.color.hairline}`}}>
          {slots.map((s,i)=>(
            <FadeIn key={i} delay={i*0.1}>
              <div style={{padding:'48px 36px 40px',borderRight:`1px solid ${T.color.hairline}`,borderBottom:`1px solid ${T.color.hairline}`,height:'100%',boxSizing:'border-box',display:'flex',flexDirection:'column',gap:24}}>
                <div style={{fontSize:10,fontWeight:700,letterSpacing:'0.22em',textTransform:'uppercase',color:s.kindColor,fontFamily:T.font.sans}}>{s.kind}</div>
                <h3 style={{fontFamily:T.font.serif,fontSize:36,fontWeight:400,color:T.color.inkPrimary,lineHeight:1.05,letterSpacing:'-0.015em'}}>{s.title}</h3>
                <div style={{display:'flex',flexDirection:'column',gap:14,paddingTop:8,borderTop:`1px solid ${T.color.hairline}`}}>
                  <div style={{display:'grid',gridTemplateColumns:'88px 1fr',gap:16,fontSize:14,fontFamily:T.font.sans}}>
                    <span style={{color:T.color.inkMuted,fontSize:11,fontWeight:600,letterSpacing:'0.16em',textTransform:'uppercase',paddingTop:2}}>Дни</span>
                    <span style={{color:T.color.inkPrimary}}>{s.schedule}</span>
                  </div>
                  <div style={{display:'grid',gridTemplateColumns:'88px 1fr',gap:16,fontSize:14,fontFamily:T.font.sans}}>
                    <span style={{color:T.color.inkMuted,fontSize:11,fontWeight:600,letterSpacing:'0.16em',textTransform:'uppercase',paddingTop:2}}>Время</span>
                    <span style={{color:T.color.inkPrimary}}>{s.time}</span>
                  </div>
                  <div style={{display:'grid',gridTemplateColumns:'88px 1fr',gap:16,fontSize:14,fontFamily:T.font.sans}}>
                    <span style={{color:T.color.inkMuted,fontSize:11,fontWeight:600,letterSpacing:'0.16em',textTransform:'uppercase',paddingTop:2}}>Формат</span>
                    <span style={{color:T.color.inkPrimary,fontWeight:600}}>{s.format}</span>
                  </div>
                </div>
                <p style={{fontSize:13,color:T.color.inkSecondary,fontFamily:T.font.sans,lineHeight:1.6,paddingTop:8,marginTop:'auto'}}>{s.detail}</p>
                <p style={{fontSize:14,fontFamily:T.font.serif,fontStyle:'italic',color:T.color.accentWarm}}>{s.promise}</p>
                <a href={tgLink(s.tg)} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',justifyContent:'center',background:T.color.accentDeep,color:'#F7F5F2',padding:'16px 24px',fontSize:13,fontWeight:600,letterSpacing:'0.12em',textTransform:'uppercase',fontFamily:T.font.sans,textDecoration:'none',transition:'background 0.25s'}}>
                  Записаться →
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── LOCATION SECTION — full block with Yandex Maps ───────────
function LocationSection({ tweaks }) {
  const [mapVisible, setMapVisible] = React.useState(false);
  const ref = React.useRef();
  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setMapVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const tgLink = `https://t.me/lenapav_lova?text=${encodeURIComponent('Запись в новую группу джампинга (ТЦ Шиша, ул. Строителей 10А, InFitness)')}`;

  return (
    <section id="location" ref={ref} data-screen-label="Location" style={{background:T.color.bgSecondary,padding:'140px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Новая локация"/>
          <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,3vw + 1rem,3.75rem)',fontWeight:400,color:T.color.inkPrimary,lineHeight:1.05,letterSpacing:'-0.02em',marginBottom:64,maxWidth:880}}>
            Открываем новую группу джампинга в&nbsp;<span style={{fontStyle:'italic',color:T.color.accentDeep}}>ТЦ&nbsp;«Шиша»</span>.
          </h2>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'start'}}>
          <FadeIn>
            <div style={{display:'flex',flexDirection:'column',gap:0}}>
              {[
                ['Город','Альметьевск, Татарстан'],
                ['Адрес','ул. Строителей, 10А'],
                ['ТЦ','«Шиша»'],
                ['Фитнес-клуб','InFitness'],
                ['Формат','Только офлайн · группа'],
                ['Места','Ограниченное количество'],
              ].map(([k,v],i)=>(
                <div key={i} style={{display:'grid',gridTemplateColumns:'140px 1fr',gap:24,padding:'20px 0',borderTop:i===0?`1px solid ${T.color.hairline}`:'none',borderBottom:`1px solid ${T.color.hairline}`}}>
                  <span style={{fontSize:11,fontWeight:600,letterSpacing:'0.18em',textTransform:'uppercase',color:T.color.inkMuted,fontFamily:T.font.sans,paddingTop:4}}>{k}</span>
                  <span style={{fontFamily:T.font.serif,fontSize:22,fontWeight:400,color:T.color.inkPrimary,letterSpacing:'-0.005em'}}>{v}</span>
                </div>
              ))}
            </div>
            <p style={{fontSize:17,fontFamily:T.font.serif,fontStyle:'italic',color:T.color.inkSecondary,lineHeight:1.5,marginTop:32,maxWidth:480}}>
              Группа собирается прямо&nbsp;сейчас. Мы&nbsp;берём небольшое количество участниц, чтобы тренер видел каждую и&nbsp;корректировал технику.
            </p>
            <div style={{marginTop:40}}>
              <PrimaryCTA href={tgLink} target="_blank">Забронировать место →</PrimaryCTA>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{aspectRatio:'4/5',background:T.color.bgPrimary,overflow:'hidden',position:'relative'}}>
              {mapVisible ? (
                <iframe
                  src="https://yandex.ru/map-widget/v1/?ll=52.297501%2C54.901330&mode=search&sctx=ZAAAAAgBEAAaKAoSCQAAAACAekkAEQAAAACAekkAEhIJAAAAAAAA8D8RAAAAAAAA8D8iBgABAgMEBQYoCjAAOL%2BhppjJlf6ABEAAQAFIAVgAYABoAHAAegCCAQDqAQDyAQD9AQAAAAD%2BAQCCAgxBbGRwbWNuJjBQHIICEDEwQYICDoCcINKBxIBfdKEKigIAkgIA&text=ТЦ%20Шиша%20Альметьевск%20Строителей%2010А&z=15"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen=""
                  loading="lazy"
                  style={{border:0,display:'block'}}
                  title="ТЦ Шиша — InFitness, ул. Строителей 10А, Альметьевск"
                />
              ) : (
                <div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',color:T.color.inkMuted,fontFamily:T.font.sans,fontSize:13}}>
                  Загрузка карты…
                </div>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ── ABOUT — 10 лет hero metric ─────────────────────────
function AboutSection({ tweaks }) {
  const stats = [
    {n:'10', l:'лет студии в&nbsp;Альметьевске'},
    {n:'сотни', l:'клиенток прошли через нас'},
    {n:'возвращаются', l:'большинство — на&nbsp;новые направления'},
    {n:'3', l:'направления тренировок'},
  ];
  return (
    <section id="about" data-screen-label="About Author" style={{background:T.color.bgPrimary,padding:'140px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <FadeIn>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,marginBottom:80,alignItems:'end'}}>
            <div>
              <SectionLabel text="Опыт основателя · 10 лет"/>
              <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,3vw + 1rem,3.75rem)',fontWeight:400,color:T.color.inkPrimary,lineHeight:1.05,letterSpacing:'-0.02em'}}>
                10&nbsp;лет в&nbsp;Альметьевске. <span style={{fontStyle:'italic',color:T.color.accentWarm}}>Сотни клиенток.</span><br/>Большинство&nbsp;— возвращаются.
              </h2>
            </div>
            <p style={{fontSize:18,color:T.color.inkSecondary,fontFamily:T.font.sans,lineHeight:1.65,maxWidth:480}}>
              Я&nbsp;— основательница AlterEgo Way. Студия работает в&nbsp;Альметьевске уже&nbsp;десять лет. За&nbsp;это время через нас прошли сотни женщин, и&nbsp;большинство возвращаются — на&nbsp;новые направления, ретриты, индивидуальную работу.
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:0,borderTop:`1px solid ${T.color.hairline}`,marginBottom:96}}>
            {stats.map((s,i)=>(
              <div key={i} style={{padding:'40px 28px',borderRight:i<stats.length-1?`1px solid ${T.color.hairline}`:'none',borderBottom:`1px solid ${T.color.hairline}`}}>
                <div style={{fontFamily:T.font.serif,fontSize:'clamp(2.5rem,4vw + 1rem,4.5rem)',fontWeight:300,color:T.color.inkPrimary,lineHeight:0.95,letterSpacing:'-0.03em',marginBottom:16}} dangerouslySetInnerHTML={{__html:s.n}}/>
                <div style={{fontSize:13,color:T.color.inkSecondary,fontFamily:T.font.sans,lineHeight:1.5}} dangerouslySetInnerHTML={{__html:s.l}}/>
              </div>
            ))}
          </div>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'center'}}>
          <FadeIn>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
              <div style={{aspectRatio:'3/4',overflow:'hidden',background:T.color.bgSecondary}}>
                <img src="uploads/photo_2026-04-25_16-01-53.jpg" alt="Диплом психолога" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
              </div>
              <div style={{aspectRatio:'3/4',overflow:'hidden',background:T.color.bgSecondary,marginTop:48}}>
                <img src="uploads/photo_2026-04-25_16-02-04.jpg" alt="Тренировка" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p style={{fontSize:'clamp(1.0625rem,0.4vw + 1rem,1.25rem)',fontFamily:T.font.serif,fontStyle:'italic',color:T.color.inkPrimary,lineHeight:1.5,marginBottom:32,letterSpacing:'-0.005em'}}>
              «Я&nbsp;не&nbsp;верю в&nbsp;жёсткие диеты и&nbsp;изматывающие тренировки. Я&nbsp;верю в&nbsp;то, что работает: системную, бережную работу с&nbsp;телом и&nbsp;нервной системой.»
            </p>
            <div style={{display:'flex',flexDirection:'column',gap:0,borderTop:`1px solid ${T.color.hairline}`}}>
              {[
                'Студия в Альметьевске, 10 лет работы',
                'Тренер по джампинг-фитнесу',
                'Преподаватель кундалини-йоги',
                'Дипломированный психолог · Институт современной психологии',
              ].map((c,i)=>(
                <div key={i} style={{padding:'18px 0',borderBottom:`1px solid ${T.color.hairline}`,display:'flex',gap:24,alignItems:'baseline'}}>
                  <span style={{fontFamily:T.font.serif,fontSize:14,color:T.color.accentWarm,fontStyle:'italic',minWidth:24}}>0{i+1}</span>
                  <span style={{fontSize:15,color:T.color.inkPrimary,fontFamily:T.font.sans}}>{c}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ── RESULTS ──────────────────────────────────────────────
function ResultsSection({ tweaks }) {
  const stats = [
    { num:'10 лет', label:'студия в&nbsp;Альметьевске' },
    { num:'сотни', label:'женщин прошли через наше пространство' },
    { num:'9 из 10', label:'остаются после первого пробного' },
    { num:'8 нед', label:'до видимого результата' },
  ];
  const cases = [
    {
      result:'Силуэт · уход целлюлита',
      text:'«Не верила, что тело может измениться так быстро. Уже через месяц увидела разницу в зеркале.»',
      imgSrc:'uploads/photo_2026-04-25_16-55-25.jpg',
    },
    {
      result:'Овал лица · лёгкость',
      text:'«Ушли отёки, подтянулось лицо, появилась энергия — без диет, просто тренировки и работа с собой.»',
      imgSrc:'uploads/photo_2026-04-25_16-55-22.jpg',
    },
    {
      result:'Возврат к себе',
      text:'«Я не верила, что это возможно без жёстких диет. Тело изменилось, но главное — я наконец-то полюбила себя.»',
      imgSrc:'uploads/photo_2026-04-25_16-30-06.jpg',
    },
  ];
  return (
    <section id="results" data-screen-label="Results" style={{background:T.color.bgSecondary,padding:'140px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Результаты"/>
          <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,3vw + 1rem,3.5rem)',fontWeight:400,color:T.color.inkPrimary,marginBottom:64,maxWidth:680,lineHeight:1.05,letterSpacing:'-0.02em'}}>
            Реальные истории <span style={{fontStyle:'italic'}}>реальных женщин.</span>
          </h2>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:0,marginBottom:80,borderTop:`1px solid ${T.color.hairline}`,borderLeft:`1px solid ${T.color.hairline}`}}>
          {stats.map((s,i)=>(
            <FadeIn key={i} delay={i*0.06}>
              <div style={{padding:'36px 28px',borderRight:`1px solid ${T.color.hairline}`,borderBottom:`1px solid ${T.color.hairline}`}}>
                <div style={{fontFamily:T.font.serif,fontSize:'clamp(2.25rem,3vw + 1rem,3.5rem)',fontWeight:300,color:T.color.inkPrimary,lineHeight:1,letterSpacing:'-0.02em'}} dangerouslySetInnerHTML={{__html:s.num}}/>
                <div style={{fontSize:13,color:T.color.inkSecondary,marginTop:16,lineHeight:1.5,fontFamily:T.font.sans}} dangerouslySetInnerHTML={{__html:s.label}}/>
              </div>
            </FadeIn>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:32}}>
          {cases.map((c,i)=>(
            <FadeIn key={i} delay={i*0.1}>
              <div>
                <div style={{aspectRatio:'4/5',overflow:'hidden',background:T.color.bgPrimary,marginBottom:24,position:'relative'}}>
                  <img src={c.imgSrc} alt={c.result} style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/>
                  <div style={{position:'absolute',inset:0,background:'rgba(185,127,109,0.06)',mixBlendMode:'multiply',pointerEvents:'none'}}/>
                </div>
                <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.18em',textTransform:'uppercase',color:T.color.accentWarm,fontFamily:T.font.sans,marginBottom:12}}>{c.result}</div>
                <p style={{fontSize:17,fontFamily:T.font.serif,fontStyle:'italic',fontWeight:300,color:T.color.inkPrimary,lineHeight:1.5,letterSpacing:'-0.005em'}}>{c.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        <p style={{fontSize:12,color:T.color.inkMuted,fontFamily:T.font.sans,marginTop:48,fontStyle:'italic',lineHeight:1.6}}>
          AlterEgo Way не&nbsp;даёт медицинских гарантий и&nbsp;не&nbsp;заменяет консультацию врача. Тренировочные программы подбираются индивидуально с&nbsp;учётом вашего самочувствия.
        </p>
      </div>
    </section>
  );
}

// ── TESTIMONIALS — editorial italic pull-quotes ───────────
function TestimonialsSection({ tweaks }) {
  const reviews = [
    {
      img: 'uploads/photo_2026-04-25_16-30-02.jpg',
      name: 'Семья Наумовых',
      src: 'ВКонтакте',
      quote: 'Второй месяц у меня нет жора сладкого, нет негативных всплесков… Фигура точится, муж стал делать комплименты чаще. Джампинг — это безумно эмоционально, драйвово, сумасшедше.'
    },
    {
      img: 'uploads/photo_2026-04-25_16-29-59.jpg',
      name: 'Диляра Талипова',
      src: 'ВКонтакте',
      quote: 'Елена — тренер от Бога, ко всем находит подход и время. Результаты дают о себе знать. Занятия не однообразные, а каждый раз что-нибудь новенькое. Огромное спасибо за всё!'
    },
    {
      img: 'uploads/photo_2026-04-25_16-29-56.jpg',
      name: 'Камилла',
      src: 'WhatsApp',
      quote: 'Хожу с января. До этого весила 51, а сейчас 48–49. У меня практически перестали болеть ноги. Мне очень нравится к вам приходить.'
    },
    {
      img: 'uploads/photo_2026-04-25_16-32-15.jpg',
      name: 'Клиентка',
      src: 'WhatsApp',
      quote: 'А я после ваших тренировок забеременела. Скоро дочке 2 годика! Очень много кто не мог забеременеть — после джампинга получилось.'
    },
    {
      img: 'uploads/photo_2026-04-25_16-38-06.jpg',
      name: 'Рината',
      src: 'ВКонтакте',
      quote: 'Твои тренировки заставили меня заново родиться, такая лёгкость стала… для меня уже джампинг — это как вторая семья. Влюбилась с самого первого раза.'
    },
    {
      img: 'uploads/photo_2026-04-25_16-38-18.jpg',
      name: 'Анжела Наумова',
      src: 'WhatsApp',
      quote: 'Джампинг — как опора. Место, где тебя точно ждут, куда можно прийти в любом виде и настроении. Никто не оценивает, каждая отпускает тут свои переживания. Тело работает — мысли в покое.'
    },
  ];

  return (
    <section id="reviews" data-screen-label="Testimonials" style={{background:T.color.bgPrimary,padding:'140px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Отзывы"/>
          <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,3vw + 1rem,3.5rem)',fontWeight:400,color:T.color.inkPrimary,marginBottom:64,maxWidth:680,lineHeight:1.05,letterSpacing:'-0.02em'}}>
            Что говорят женщины, <span style={{fontStyle:'italic'}}>которые уже изменились.</span>
          </h2>
        </FadeIn>
        <div style={{columns:'3 320px',columnGap:32}}>
          {reviews.map((r,i)=>(
            <FadeIn key={i} delay={i*0.07}>
              <div style={{breakInside:'avoid',marginBottom:32,paddingBottom:32,borderBottom:`1px solid ${T.color.hairline}`}}>
                <p style={{fontFamily:T.font.serif,fontSize:'clamp(1.0625rem,0.6vw + 1rem,1.375rem)',fontStyle:'italic',fontWeight:300,color:T.color.inkPrimary,lineHeight:1.45,letterSpacing:'-0.005em',marginBottom:24}}>
                  «{r.quote}»
                </p>
                <div style={{display:'flex',alignItems:'center',gap:14}}>
                  <div style={{width:44,height:44,overflow:'hidden',background:T.color.bgSecondary,flexShrink:0}}>
                    <img src={r.img} alt={r.name} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                  </div>
                  <div>
                    <div style={{fontFamily:T.font.sans,fontWeight:600,color:T.color.inkPrimary,fontSize:14,letterSpacing:'-0.005em'}}>{r.name}</div>
                    <div style={{fontSize:11,color:T.color.inkMuted,fontFamily:T.font.sans,letterSpacing:'0.12em',textTransform:'uppercase',marginTop:2}}>{r.src}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── HOW IT WORKS — collapsed to 3 steps ───────────────────
function HowItWorksSection({ onQuiz, onBookClass, tweaks }) {
  const steps = [
    { n:'01', title:'Выбираете направление', text:'Джампинг офлайн в&nbsp;Альметьевске, мягкие тренировки или кундалини-йога — онлайн или офлайн. Можно начать с&nbsp;одного, добавить остальные позже.' },
    { n:'02', title:'Записываетесь', text:'Прямо в&nbsp;Telegram — без анкет и&nbsp;форм. Если не&nbsp;уверены, что&nbsp;выбрать — пройдите 7-вопросный тест, мы&nbsp;подберём формат.' },
    { n:'03', title:'Тренируетесь регулярно', text:'2&nbsp;раза в&nbsp;неделю достаточно для видимого результата. Куратор на&nbsp;связи в&nbsp;чате, мягкая коррекция привычек, ответы на&nbsp;вопросы.' },
  ];
  return (
    <section id="steps" data-screen-label="How It Works" style={{background:T.color.bgSecondary,padding:'140px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Как это работает"/>
          <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,3vw + 1rem,3.5rem)',fontWeight:400,color:T.color.inkPrimary,marginBottom:64,maxWidth:680,lineHeight:1.05,letterSpacing:'-0.02em'}}>
            Три шага <span style={{fontStyle:'italic'}}>к результату.</span>
          </h2>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:0,borderTop:`1px solid ${T.color.hairline}`}}>
          {steps.map((s,i)=>(
            <FadeIn key={i} delay={i*0.1}>
              <div style={{padding:'48px 32px 40px',borderRight:i<steps.length-1?`1px solid ${T.color.hairline}`:'none',borderBottom:`1px solid ${T.color.hairline}`,height:'100%',boxSizing:'border-box'}}>
                <div style={{fontFamily:T.font.serif,fontSize:'clamp(3rem,5vw + 1rem,5rem)',fontWeight:300,fontStyle:'italic',color:T.color.accentWarm,lineHeight:1,letterSpacing:'-0.03em',marginBottom:32}}>{s.n}</div>
                <h3 style={{fontFamily:T.font.serif,fontSize:28,fontWeight:400,color:T.color.inkPrimary,marginBottom:16,letterSpacing:'-0.01em'}}>{s.title}</h3>
                <p style={{fontSize:15,color:T.color.inkSecondary,lineHeight:1.65,fontFamily:T.font.sans}} dangerouslySetInnerHTML={{__html:s.text}}/>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.3}>
          <div style={{display:'flex',gap:24,marginTop:64,flexWrap:'wrap',alignItems:'center'}}>
            <PrimaryCTA onClick={onBookClass}>Записаться напрямую →</PrimaryCTA>
            <SecondaryCTA onClick={onQuiz}>Не уверены? Пройдите тест</SecondaryCTA>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ── PRICING — 3 plans, retreats DEMOTED to archive teaser ─
function PricingSection({ onQuiz, onBookClass, tweaks }) {
  const plans = [
    {
      name:'Старт',
      tag:'Знакомство',
      price:'от 500 ₽',
      period:'пробное занятие',
      highlight:false,
      features:['Пробная тренировка: джампинг, мягкая или йога','Знакомство с&nbsp;форматом','Консультация после занятия','Подбор программы','Чат-поддержка на&nbsp;3 дня'],
      cta:'Записаться на&nbsp;пробную',
      onClick:'book',
    },
    {
      name:'Трансформация',
      tag:'Популярный',
      price:'от 4 500 ₽',
      period:'в месяц',
      highlight:true,
      features:['Доступ ко&nbsp;всем 3&nbsp;направлениям','Джампинг офлайн (Альметьевск)','Мягкие тренировки и&nbsp;йога — онлайн или офлайн','Куратор в&nbsp;личном чате','Работа с&nbsp;привычками питания','Еженедельный разбор прогресса'],
      cta:'Выбрать программу',
      onClick:'book',
    },
    {
      name:'Архив ретритов',
      tag:'Прошлые сессии',
      price:'смотреть',
      period:'будущие даты — TBD',
      highlight:false,
      features:['Хайнань — прошедшая программа','Альметьевск-выезды (сезонно)','Камчатка 2024','Подписка на&nbsp;анонсы новых дат','Фото и&nbsp;видео в&nbsp;закрытом канале'],
      cta:'Подписаться на&nbsp;анонсы',
      onClick:'tg-archive',
    },
  ];

  function handleCTA(plan) {
    if (plan.onClick === 'book') return onBookClass();
    if (plan.onClick === 'tg-archive') {
      window.open(`https://t.me/lenapav_lova?text=${encodeURIComponent('Подписаться на анонсы будущих ретритов')}`, '_blank');
    }
  }

  return (
    <section id="pricing" data-screen-label="Pricing" style={{background:T.color.bgPrimary,padding:'140px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Форматы и тарифы"/>
          <div style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:80,alignItems:'end',marginBottom:64}}>
            <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,3vw + 1rem,3.5rem)',fontWeight:400,color:T.color.inkPrimary,lineHeight:1.05,letterSpacing:'-0.02em'}}>
              Выберите свой <span style={{fontStyle:'italic'}}>путь.</span>
            </h2>
            <p style={{fontSize:15,color:T.color.inkSecondary,fontFamily:T.font.sans,maxWidth:380,lineHeight:1.6}}>
              Ближайшие наборы: <strong style={{color:T.color.inkPrimary}}>4 мая</strong> (мягкие тренировки) и&nbsp;<strong style={{color:T.color.inkPrimary}}>5 мая</strong> (йога). Джампинг офлайн в&nbsp;ТЦ Шиша — набор открыт.
            </p>
          </div>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:0,borderTop:`1px solid ${T.color.hairline}`,borderLeft:`1px solid ${T.color.hairline}`}}>
          {plans.map((p,i)=>(
            <FadeIn key={i} delay={i*0.1}>
              <div style={{padding:'48px 36px 40px',display:'flex',flexDirection:'column',gap:24,borderRight:`1px solid ${T.color.hairline}`,borderBottom:`1px solid ${T.color.hairline}`,background: p.highlight ? T.color.bgDeep : 'transparent',height:'100%',boxSizing:'border-box',position:'relative'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:16}}>
                  <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.18em',textTransform:'uppercase',color: p.highlight ? T.color.accentWarm : T.color.inkSecondary,fontFamily:T.font.sans}}>{p.tag}</div>
                </div>
                <div>
                  <h3 style={{fontFamily:T.font.serif,fontSize:36,fontWeight:400,color: p.highlight ? '#F7F5F2' : T.color.inkPrimary,marginBottom:8,letterSpacing:'-0.015em'}}>{p.name}</h3>
                  <div style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,2.5vw + 1rem,3rem)',fontWeight:300,color: p.highlight ? T.color.accentWarm : T.color.inkPrimary,lineHeight:1,letterSpacing:'-0.02em'}}>{p.price}</div>
                  <div style={{fontSize:12,fontWeight:500,letterSpacing:'0.12em',textTransform:'uppercase',color: p.highlight ? 'rgba(247,245,242,0.5)' : T.color.inkMuted,fontFamily:T.font.sans,marginTop:8}}>{p.period}</div>
                </div>
                <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:12,flex:1,paddingTop:16,borderTop:`1px solid ${p.highlight ? T.color.hairlineLight : T.color.hairline}`}}>
                  {p.features.map((f,j)=>(
                    <li key={j} style={{display:'flex',gap:16,alignItems:'baseline',fontSize:14,color: p.highlight ? 'rgba(247,245,242,0.78)' : T.color.inkPrimary,fontFamily:T.font.sans,lineHeight:1.55}}>
                      <span style={{width:8,height:1,background: p.highlight ? T.color.accentWarm : T.color.accentDeep,flexShrink:0,position:'relative',top:-4}}/>
                      <span dangerouslySetInnerHTML={{__html:f}}/>
                    </li>
                  ))}
                </ul>
                <button onClick={()=>handleCTA(p)} style={{background: p.highlight ? T.color.accentDeep : 'transparent',color: p.highlight ? '#F7F5F2' : T.color.inkPrimary,border: p.highlight ? 'none' : `1px solid ${T.color.inkPrimary}`,padding:'16px 24px',fontSize:13,fontWeight:600,letterSpacing:'0.12em',textTransform:'uppercase',cursor:'pointer',fontFamily:T.font.sans,width:'100%'}} dangerouslySetInnerHTML={{__html:p.cta + ' →'}}/>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FAQ ───────────────────────────────────────────────────
function FAQSection({ tweaks }) {
  const [open, setOpen] = React.useState(null);
  const faqs = [
    ['Я никогда не занималась спортом. Подойдёт ли мне джампинг?', 'Да. Джампинг адаптируется под любой уровень. Тренер покажет модификации. Большинство наших клиенток начинали с&nbsp;нуля.'],
    ['Что такое мягкие тренировки?', 'Бережный формат без прыжков и&nbsp;кардио-надрыва. Пять элементов: силовые, растяжка, упражнения с&nbsp;резинками, мяч и&nbsp;дыхание. Регулярные занятия 2&nbsp;недели — видимый результат. Доступно онлайн и&nbsp;офлайн.'],
    ['Где проходит джампинг?', 'Только офлайн в&nbsp;Альметьевске. Открываем новую группу в&nbsp;ТЦ&nbsp;Шиша, ул.&nbsp;Строителей 10А, фитнес-клуб InFitness. Места ограничены — записывайтесь.'],
    ['Я не из Альметьевска. Как мне участвовать?', 'Онлайн-формат доступен для всей России: мягкие тренировки и&nbsp;кундалини-йога — живые эфиры, записи в&nbsp;закрытой группе, куратор в&nbsp;чате.'],
    ['Мне стыдно за своё тело. Как у вас принято?', 'Закрытое женское пространство без осуждения. Все&nbsp;— разные, и&nbsp;это сила. Безопасная атмосфера с&nbsp;первого занятия.'],
    ['Нет времени — максимум 2–3 раза в неделю.', 'Этого достаточно для начала. Программа строится под ваш ритм жизни, а&nbsp;не&nbsp;наоборот.'],
    ['Чем это отличается от обычного фитнес-клуба?', 'Фитнес-клуб даёт тренировки, марафон — мотивацию на&nbsp;срок. Мы&nbsp;работаем с&nbsp;психологией питания и&nbsp;тела&nbsp;— это даёт устойчивый результат, а&nbsp;не&nbsp;временный.'],
  ];
  return (
    <section id="faq" data-screen-label="FAQ" style={{background:T.color.bgSecondary,padding:'140px 24px'}}>
      <div style={{maxWidth:1280,margin:'0 auto',display:'grid',gridTemplateColumns:'0.9fr 1.1fr',gap:96,alignItems:'start'}}>
        <FadeIn>
          <SectionLabel text="FAQ"/>
          <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2rem,3vw + 1rem,3.5rem)',fontWeight:400,color:T.color.inkPrimary,lineHeight:1.05,letterSpacing:'-0.02em',marginBottom:32}}>
            Ответы на&nbsp;<span style={{fontStyle:'italic'}}>частые вопросы.</span>
          </h2>
          <p style={{fontSize:16,color:T.color.inkSecondary,lineHeight:1.65,fontFamily:T.font.sans,maxWidth:380}}>Если не&nbsp;нашли ответ — напишите в&nbsp;Telegram, ответим в&nbsp;течение часа.</p>
        </FadeIn>
        <div style={{display:'flex',flexDirection:'column',borderTop:`1px solid ${T.color.hairline}`}}>
          {faqs.map(([q,a],i)=>(
            <FadeIn key={i} delay={i*0.04}>
              <div style={{borderBottom:`1px solid ${T.color.hairline}`}}>
                <button className="faq-btn" onClick={()=>setOpen(open===i?null:i)} style={{width:'100%',textAlign:'left',background:'none',border:'none',padding:'24px 0',cursor:'pointer',display:'flex',justifyContent:'space-between',alignItems:'center',gap:24}}>
                  <span style={{fontFamily:T.font.serif,fontWeight:400,color:T.color.inkPrimary,fontSize:'clamp(1.0625rem,0.6vw + 1rem,1.375rem)',lineHeight:1.3,letterSpacing:'-0.005em'}}>{q}</span>
                  <span style={{fontSize:18,fontFamily:T.font.serif,fontWeight:300,color:T.color.accentWarm,flexShrink:0,transform:open===i?'rotate(45deg)':'none',transition:'transform 0.3s cubic-bezier(0.16,1,0.3,1)',display:'inline-flex',alignItems:'center',justifyContent:'center',width:32,height:32}}>+</span>
                </button>
                {open===i && <div style={{padding:'0 0 28px',fontSize:16,color:T.color.inkSecondary,lineHeight:1.7,fontFamily:T.font.sans,maxWidth:560}} dangerouslySetInnerHTML={{__html:a}}/>}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FINAL CTA ────────────────────────────────────────────
function FinalCTASection({ onQuiz, onBookClass, tweaks }) {
  return (
    <section id="cta" data-screen-label="Final CTA" style={{background:T.color.bgDeep,padding:'140px 24px',textAlign:'center'}}>
      <div style={{maxWidth:880,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Сделайте первый шаг" light/>
          <h2 style={{fontFamily:T.font.serif,fontSize:'clamp(2.25rem,4vw + 1rem,5rem)',fontWeight:400,color:'#F7F5F2',lineHeight:1.0,marginBottom:32,letterSpacing:'-0.02em'}}>
            Старты <span style={{fontStyle:'italic',color:T.color.accentWarm}}>4 и 5 мая.</span><br/>
            Джампинг — <span style={{fontStyle:'italic',color:T.color.accentWarm}}>набор в&nbsp;ТЦ&nbsp;Шиша.</span>
          </h2>
          <p style={{fontSize:18,color:'rgba(247,245,242,0.65)',lineHeight:1.6,fontFamily:T.font.sans,marginBottom:48,maxWidth:560,margin:'0 auto 48px'}}>
            Запишитесь напрямую на&nbsp;ближайший набор или пройдите короткий тест — мы&nbsp;подберём формат под&nbsp;вас.
          </p>
          <div style={{display:'flex',flexWrap:'wrap',gap:24,justifyContent:'center',alignItems:'center'}}>
            <PrimaryCTA onClick={onBookClass}>Записаться на&nbsp;ближайший набор →</PrimaryCTA>
            <SecondaryCTA onClick={onQuiz} light>Пройти тест и&nbsp;получить план</SecondaryCTA>
          </div>
          <p style={{marginTop:48,fontSize:13,color:'rgba(247,245,242,0.4)',fontFamily:T.font.sans,letterSpacing:'0.04em'}}>
            10 лет в&nbsp;Альметьевске · 3 направления · онлайн для всей России
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

Object.assign(window, {
  HeroSection, NewLocationBanner, PainSection, WhyDietsSection, MethodSection,
  ScheduleSection, LocationSection, AboutSection, ResultsSection, TestimonialsSection,
  HowItWorksSection, PricingSection, FAQSection, FinalCTASection
});
