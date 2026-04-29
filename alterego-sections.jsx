// AlteregoWay — Page Sections

function SectionLabel({ text, color }) {
  return (
    <div style={{fontSize:12,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',color:color||'#C67A5A',marginBottom:16,fontFamily:"'Inter',sans-serif"}}>
      {text}
    </div>
  );
}

// ── HERO ──────────────────────────────────────────────────
function HeroSection({ onQuiz, tweaks }) {
  const accent = tweaks?.accentColor || '#C67A5A';
  const dark = tweaks?.darkColor || '#243B33';
  return (
    <section id="hero" data-screen-label="Hero" style={{background:'#F7F5F2',minHeight:'100vh',display:'flex',alignItems:'center',paddingTop:96}}>
      <div style={{maxWidth:1200,margin:'0 auto',padding:'64px 24px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center',width:'100%'}}>
        <div>
          <FadeIn>
            <div style={{display:'inline-block',background:'#EDE8E0',borderRadius:9999,padding:'6px 16px',fontSize:13,color:dark,fontFamily:"'Inter',sans-serif",fontWeight:500,marginBottom:32}}>
              Альметьевск · Онлайн · Ретриты
            </div>
            <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(38px,4.5vw,62px)',fontWeight:600,color:dark,lineHeight:1.12,marginBottom:24,letterSpacing:'-0.01em'}}>
              Похудение для женщин<br/>через движение<br/>и психологию тела
            </h1>
            <p style={{fontSize:'clamp(16px,1.4vw,19px)',color:'#5A4E49',lineHeight:1.75,marginBottom:36,fontFamily:"'Inter',sans-serif",maxWidth:480}}>
              Скинь 3–10 кг, убери объёмы и целлюлит, перестань заедать стресс — через джампинг-фитнес, кундалини-йогу и мягкую работу с телом и головой. Без жёстких диет.
            </p>
            <div style={{display:'flex',flexWrap:'wrap',gap:12,marginBottom:40}}>
              {['Без жёстких диет','Оффлайн + онлайн','1000+ клиенток'].map(b=>(
                <span key={b} style={{display:'flex',alignItems:'center',gap:6,fontSize:14,color:dark,fontFamily:"'Inter',sans-serif",fontWeight:500}}>
                  <span style={{width:6,height:6,borderRadius:'50%',background:accent,display:'inline-block'}}/>
                  {b}
                </span>
              ))}
            </div>
            <div style={{display:'flex',flexWrap:'wrap',gap:12,alignItems:'center'}}>
              <button onClick={onQuiz} style={{background:accent,color:'#fff',border:'none',borderRadius:9999,padding:'16px 32px',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:"'Inter',sans-serif",letterSpacing:'0.01em',boxShadow:`0 8px 32px ${accent}44`}}>
                Пройти тест и получить план
              </button>
              <button onClick={()=>document.getElementById('pricing')?.scrollIntoView({behavior:'smooth'})} style={{background:'transparent',color:dark,border:`1.5px solid ${dark}`,borderRadius:9999,padding:'15px 28px',fontSize:15,fontWeight:500,cursor:'pointer',fontFamily:"'Inter',sans-serif"}}>
                Записаться на пробную →
              </button>
            </div>
            <p style={{marginTop:16,fontSize:13,color:'#9A8E88',fontFamily:"'Inter',sans-serif"}}>Бесплатно, ни к чему не обязывает · Ближайший набор с 1 мая</p>
          </FadeIn>
        </div>
        <FadeIn delay={0.15}>
          <div style={{position:'relative'}}>
            <div style={{borderRadius:24,overflow:'hidden',aspectRatio:'4/5',background:'#E3D6C7'}}>
              <img src="uploads/photo_2026-04-25_16-02-21.jpg" alt="Тренер AlterEgo Way" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
            </div>
            <div style={{position:'absolute',bottom:-24,left:-24,background:'#fff',borderRadius:16,padding:'20px 24px',boxShadow:'0 8px 32px rgba(0,0,0,0.08)',minWidth:180}}>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:32,fontWeight:600,color:dark}}>1000+</div>
              <div style={{fontSize:13,color:'#7A706A',fontFamily:"'Inter',sans-serif"}}>женщин прошли трансформацию</div>
            </div>
            <div style={{position:'absolute',top:-16,right:-16,background:accent,borderRadius:16,padding:'16px 20px',color:'#fff'}}>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,fontWeight:600}}>−10 кг</div>
              <div style={{fontSize:12,fontFamily:"'Inter',sans-serif",opacity:0.85}}>за 3 месяца</div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ── PAIN ─────────────────────────────────────────────────
function PainSection({ tweaks }) {
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';
  const pains = [
    { icon: '🔄', text: 'Сели на диету, похудели — и снова набрали всё обратно' },
    { icon: '😔', text: 'Стыдно идти в зал — кажется, что все смотрят и осуждают' },
    { icon: '🍫', text: 'Вечером после стресса рука сама тянется к сладкому' },
    { icon: '⏰', text: 'Нет времени, сил и мотивации — откладываете «с понедельника»' },
    { icon: '📉', text: 'Уже перепробовали всё: диеты, марафоны, приложения — не работает' },
    { icon: '💭', text: 'Думаете о еде слишком много, контролируете каждый кусок' },
    { icon: '😴', text: 'Хроническая усталость — нет энергии ни на спорт, ни на себя' },
    { icon: '🪞', text: 'Избегаете фотографий и зеркал — тело воспринимается как чужое' },
  ];
  return (
    <section id="pain" data-screen-label="Pain" style={{background:'#EDE8E0',padding:'96px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Узнаёте себя?" color={accent}/>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(30px,3.5vw,48px)',color:dark,marginBottom:16,maxWidth:640,lineHeight:1.2}}>
            Почему похудеть так сложно: честный разговор
          </h2>
          <p style={{fontSize:17,color:'#5A4E49',lineHeight:1.7,maxWidth:560,marginBottom:56,fontFamily:"'Inter',sans-serif"}}>
            Вы не слабовольная и не «без силы воли». Проблема не в вас — в системе, которую вы применяете.
          </p>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16,alignItems:'stretch'}}>
          {pains.map((p,i)=>(
            <FadeIn key={i} delay={i*0.07}>
              <div style={{background:'#F7F5F2',borderRadius:16,padding:'24px',display:'flex',gap:14,alignItems:'flex-start',height:'100%',boxSizing:'border-box'}}>
                <span style={{fontSize:26,lineHeight:1,flexShrink:0}}>{p.icon}</span>
                <p style={{fontSize:15,color:'#4A4240',lineHeight:1.6,fontFamily:"'Inter',sans-serif",margin:0}}>{p.text}</p>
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
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';
  return (
    <section id="why" data-screen-label="Why Diets Fail" style={{background:'#F7F5F2',padding:'96px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'center'}}>
        <FadeIn>
          <div style={{borderRadius:20,overflow:'hidden',background:'#EDE8E0',padding:'48px 40px',display:'flex',alignItems:'center',justifyContent:'center',minHeight:380}}>
            <svg viewBox="0 0 520 360" width="100%" style={{maxWidth:520,display:'block'}}>
              {/* Background blobs */}
              <ellipse cx="130" cy="130" rx="90" ry="90" fill="#F7F5F2" opacity="0.7"/>
              <ellipse cx="390" cy="200" rx="80" ry="80" fill="#F7F5F2" opacity="0.7"/>
              <ellipse cx="260" cy="290" rx="75" ry="75" fill="#F7F5F2" opacity="0.7"/>

              {/* Curved arrows between nodes */}
              {/* Диета → Срыв */}
              <path d="M 205 100 Q 310 60 360 145" stroke="#C67A5A" strokeWidth="2" fill="none" strokeLinecap="round"/>
              <polygon points="358,160 368,140 350,142" fill="#C67A5A"/>
              <text x="300" y="80" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#C67A5A" opacity="0.9">тяга усиливается</text>

              {/* Срыв → Вина */}
              <path d="M 375 235 Q 360 310 300 300" stroke="#C67A5A" strokeWidth="2" fill="none" strokeLinecap="round"/>
              <polygon points="288,302 302,294 300,310" fill="#C67A5A"/>
              <text x="368" y="290" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#C67A5A" opacity="0.9">«я слабая»</text>

              {/* Вина → Диета */}
              <path d="M 200 295 Q 100 270 110 170 Q 110 120 145 110" stroke="#C67A5A" strokeWidth="2" fill="none" strokeLinecap="round"/>
              <polygon points="143,97 152,112 136,110" fill="#C67A5A"/>
              <text x="85" y="210" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#C67A5A" opacity="0.9" transform="rotate(-75,85,210)">«с понедельника»</text>

              {/* Node: Диета */}
              <circle cx="155" cy="115" r="65" fill="#243B33"/>
              <text x="155" y="107" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="22" fontWeight="600" fill="#F7F5F2">Диета</text>
              <text x="155" y="126" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="rgba(247,245,242,0.6)">ограничения</text>
              <text x="155" y="141" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="rgba(247,245,242,0.6)">и запреты</text>

              {/* Node: Срыв */}
              <circle cx="390" cy="195" r="65" fill="#C67A5A"/>
              <text x="390" y="187" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="22" fontWeight="600" fill="#fff">Срыв</text>
              <text x="390" y="206" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="rgba(255,255,255,0.75)">переедание</text>
              <text x="390" y="221" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="rgba(255,255,255,0.75)">и стресс</text>

              {/* Node: Вина */}
              <circle cx="250" cy="300" r="65" fill="#7A6255"/>
              <text x="250" y="292" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="22" fontWeight="600" fill="#F7F5F2">Вина</text>
              <text x="250" y="311" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="rgba(247,245,242,0.65)">стыд и</text>
              <text x="250" y="326" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="rgba(247,245,242,0.65)">самонаказание</text>
            </svg>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <SectionLabel text="Правда о диетах" color={accent}/>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3vw,44px)',color:dark,lineHeight:1.2,marginBottom:24}}>
            Почему диеты не работают в долгую
          </h2>
          {[
            ['Они борются со следствием, а не причиной', 'Лишний вес — это сигнал тела, за которым стоят стресс, подавленные эмоции и нерешённые паттерны поведения.'],
            ['Ограничение запускает тягу', 'Чем жёстче запрет, тем сильнее срыв. Мозг воспринимает диету как угрозу выживанию.'],
            ['Тело держит вес как защиту', 'Жир — это буфер безопасности. Пока психика не почувствует себя в безопасности, тело сопротивляется похудению.'],
          ].map(([title, text], i) => (
            <div key={i} style={{marginBottom:28,paddingLeft:20,borderLeft:`3px solid ${accent}`}}>
              <div style={{fontFamily:"'Inter',sans-serif",fontWeight:600,color:dark,fontSize:16,marginBottom:6}}>{title}</div>
              <div style={{fontSize:15,color:'#5A4E49',lineHeight:1.65,fontFamily:"'Inter',sans-serif"}}>{text}</div>
            </div>
          ))}
          <p style={{fontSize:15,color:'#7A706A',fontFamily:"'Inter',sans-serif",fontStyle:'italic',marginTop:8}}>
            Именно поэтому наш подход — это не ещё одна диета. Это работа с телом и психикой как единым целым.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

// ── METHOD / SOLUTION ────────────────────────────────────
function MethodSection({ onQuiz, tweaks }) {
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';

  const pillars = [
    {
      num:'01', title:'Мягкие тренировки', sub:'Новый формат',
      text:'Без хардкора и прыжков — только бережная, точечная работа с телом 45 минут. Силовые, растяжка, МФР и дыхание. Результат виден уже после первого занятия.',
      tag:'Старт 4 мая',
      badge: 'Новинка',
      media: <img src="uploads/soft-training.jpg" alt="Мягкие тренировки — резинка-эспандер" style={{width:'100%',aspectRatio:'4/3',objectFit:'cover',objectPosition:'center top',borderRadius:12,display:'block'}}/>
    },
    {
      num:'02', title:'Джампинг-фитнес', sub:'Для тела',
      text:'Высокоинтенсивные тренировки на батутах сжигают до 1000 ккал за занятие, убирают объёмы и целлюлит — и при этом ощущаются как игра, а не истязание.',
      tag:'Тело + энергия',
      badge: null,
      media: <video src="uploads/video_2026-04-25_16-01-39.mp4" autoPlay muted loop playsInline style={{width:'100%',aspectRatio:'4/3',objectFit:'cover',borderRadius:12,display:'block'}}/>
    },
    {
      num:'03', title:'Кундалини-йога', sub:'Для психики',
      text:'Дыхательные практики, мантры и медитации снимают хроническое напряжение, перепрограммируют реакции на стресс и убирают тягу к заеданию.',
      tag:'Нервная система',
      badge: 'Новинка',
      media: <video src="uploads/video_2026-04-29_15-12-29.mp4" autoPlay muted loop playsInline style={{width:'100%',aspectRatio:'4/3',objectFit:'cover',borderRadius:12,display:'block'}}/>
    },
    {
      num:'04', title:'Ретриты', sub:'Для трансформации',
      text:'Выезды в особые места — выход за рамки привычного. Глубинная работа, перезагрузка, новый уровень отношений с собой и телом. Ближайший — на Хайнане.',
      tag:'Глубина',
      badge: null,
      media: <video src="uploads/video_2026-04-25_16-01-32.mp4" autoPlay muted loop playsInline style={{width:'100%',aspectRatio:'4/3',objectFit:'cover',borderRadius:12,display:'block'}}/>
    },
  ];

  return (
    <section id="method" data-screen-label="Method" style={{background:dark,padding:'96px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Наша система" color={accent}/>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:24,marginBottom:56}}>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3.5vw,48px)',color:'#F7F5F2',lineHeight:1.2,maxWidth:500}}>
              Четыре формата одной системы трансформации
            </h2>
            <p style={{fontSize:15,color:'rgba(247,245,242,0.65)',fontFamily:"'Inter',sans-serif",maxWidth:320,lineHeight:1.65}}>
              Каждый элемент работает самостоятельно. Вместе они создают устойчивый результат.
            </p>
          </div>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:20,alignItems:'stretch'}}>
          {pillars.map((p,i)=>(
            <FadeIn key={i} delay={i*0.1}>
              <div style={{background:'rgba(247,245,242,0.06)',border:p.badge?`1px solid rgba(198,122,90,0.5)`:'1px solid rgba(247,245,242,0.12)',borderRadius:20,padding:'32px',display:'flex',flexDirection:'column',gap:20,position:'relative',height:'100%',boxSizing:'border-box'}}>
                {p.badge && <div style={{position:'absolute',top:16,right:16,background:'#C67A5A',color:'#fff',borderRadius:9999,padding:'4px 12px',fontSize:11,fontWeight:700,fontFamily:"'Inter',sans-serif",letterSpacing:'0.05em'}}>{p.badge}</div>}
                <div style={{borderRadius:12,overflow:'hidden'}}>{p.media}</div>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <span style={{fontSize:12,fontWeight:700,letterSpacing:'0.1em',color:'rgba(247,245,242,0.4)',fontFamily:"'Inter',sans-serif"}}>{p.num}</span>
                  <span style={{fontSize:12,background:'rgba(198,122,90,0.2)',color:accent,borderRadius:9999,padding:'4px 12px',fontFamily:"'Inter',sans-serif",fontWeight:500}}>{p.tag}</span>
                </div>
                <div>
                  <div style={{fontSize:12,color:'rgba(247,245,242,0.5)',fontFamily:"'Inter',sans-serif",marginBottom:4}}>{p.sub}</div>
                  <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:26,color:'#F7F5F2',marginBottom:12}}>{p.title}</h3>
                  <p style={{fontSize:15,color:'rgba(247,245,242,0.72)',lineHeight:1.65,fontFamily:"'Inter',sans-serif"}}>{p.text}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.3}>
          <div style={{textAlign:'center',marginTop:56}}>
            <button onClick={onQuiz} style={{background:accent,color:'#fff',border:'none',borderRadius:9999,padding:'16px 40px',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:"'Inter',sans-serif",boxShadow:`0 8px 40px ${accent}55`}}>
              Подобрать мой формат →
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ── ABOUT AUTHOR ─────────────────────────────────────────
function AboutSection({ tweaks }) {
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';
  return (
    <section id="about" data-screen-label="About Author" style={{background:'#F7F5F2',padding:'96px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center'}}>
        <FadeIn>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
            <div style={{borderRadius:20,overflow:'hidden',aspectRatio:'3/4'}}>
              <img src="uploads/photo_2026-04-25_16-01-53.jpg" alt="Диплом психолога" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
            </div>
            <div style={{borderRadius:20,overflow:'hidden',aspectRatio:'3/4',marginTop:32}}>
              <img src="uploads/photo_2026-04-25_16-02-04.jpg" alt="Ретрит" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center'}}/>
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.12}>
          <SectionLabel text="Об авторе" color={accent}/>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3vw,44px)',color:dark,lineHeight:1.2,marginBottom:24}}>
            Я прошла этот путь сама — и знаю, как сопровождать тебя
          </h2>
          <p style={{fontSize:16,color:'#5A4E49',lineHeight:1.75,fontFamily:"'Inter',sans-serif",marginBottom:24}}>
            Я — основательница AlterEgo Way. Фитнес-тренер, специалист по кундалини-йоге и дипломированный психолог. Годы практики и живой путь собственной трансформации легли в основу нашего подхода.
          </p>
          <p style={{fontSize:16,color:'#5A4E49',lineHeight:1.75,fontFamily:"'Inter',sans-serif",marginBottom:32}}>
            Я не верю в жёсткие диеты и изматывающие тренировки. Я верю в то, что тело меняется, когда женщина чувствует себя в безопасности — и начинает слышать себя.
          </p>
          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            {[
              'Дипломированный психолог (Институт современной психологии)',
              'Тренер по джампинг-фитнесу · 1000+ занятий',
              'Преподаватель кундалини-йоги',
              'Организатор женских ретритов на Хайнане и других локациях',
            ].map((c,i)=>(
              <div key={i} style={{display:'flex',gap:12,alignItems:'flex-start',fontSize:15,color:'#4A4240',fontFamily:"'Inter',sans-serif"}}>
                <span style={{width:20,height:20,borderRadius:'50%',background:`${accent}18`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:1,color:accent,fontSize:11,fontWeight:700}}>✓</span>
                {c}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ── RESULTS ──────────────────────────────────────────────
function ResultsSection({ tweaks }) {
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';
  const stats = [
    { num:'1000+', label:'женщин прошли через наше пространство' },
    { num:'−10 кг', label:'максимальный результат за 3 месяца' },
    { num:'9 из 10', label:'остаются после первого пробного занятия' },
    { num:'3 года', label:'практика и живые результаты' },
  ];
  const cases = [
    {
      name:'Результат клиентки', result:'−15 кг · трансформация',
      text:'«Я не верила, что это возможно без жёстких диет. Тело изменилось, но главное — я наконец-то полюбила себя.»',
      imgSrc:'uploads/photo_2026-04-25_16-30-06.jpg', contain: true
    },
    {
      name:'Результат клиентки', result:'Уходит целлюлит · меняется силуэт',
      text:'«Не верила, что тело может измениться так быстро. Уже через месяц увидела разницу в зеркале.»',
      imgSrc:'uploads/photo_2026-04-25_16-55-25.jpg', contain: true
    },
    {
      name:'Результат клиентки', result:'Лицо · овал · лёгкость',
      text:'«Ушли отёки, подтянулось лицо, появилась энергия — и это без диет, просто тренировки и работа с собой.»',
      imgSrc:'uploads/photo_2026-04-25_16-55-22.jpg', contain: true
    },
  ];
  return (
    <section id="results" data-screen-label="Results" style={{background:'#EDE8E0',padding:'96px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Результаты" color={accent}/>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3.5vw,48px)',color:dark,marginBottom:56,maxWidth:540,lineHeight:1.2}}>
            Реальные истории реальных женщин
          </h2>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:20,marginBottom:56}}>
          {stats.map((s,i)=>(
            <FadeIn key={i} delay={i*0.08}>
              <div style={{background:'#F7F5F2',borderRadius:16,padding:'28px 24px',textAlign:'center'}}>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:40,fontWeight:600,color:dark,lineHeight:1}}>{s.num}</div>
                <div style={{fontSize:14,color:'#7A706A',marginTop:8,lineHeight:1.5,fontFamily:"'Inter',sans-serif"}}>{s.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:24}}>
          {cases.map((c,i)=>(
            <FadeIn key={i} delay={i*0.1}>
              <div style={{background:'#F7F5F2',borderRadius:20,overflow:'hidden'}}>
                <div style={{aspectRatio:'1/1',overflow:'hidden',background:'#EDE8E0',display:'flex',alignItems:'center',justifyContent:'center'}}>
                  {c.imgSrc
                    ? <img src={c.imgSrc} alt={c.name} style={{width:'100%',height:'100%',objectFit: c.contain ? 'contain' : 'cover',display:'block'}}/>
                    : <div style={{textAlign:'center',padding:24}}>
                        <div style={{fontSize:32,marginBottom:8}}>📸</div>
                        <div style={{fontSize:13,color:'#9A8E88',fontFamily:"'Inter',sans-serif",lineHeight:1.5}}>Фото до/после<br/>скоро появится</div>
                      </div>
                  }
                </div>
                <div style={{padding:'24px'}}>
                  <div style={{display:'inline-block',background:`${accent}18`,color:accent,borderRadius:9999,padding:'4px 14px',fontSize:13,fontWeight:600,fontFamily:"'Inter',sans-serif",marginBottom:12}}>{c.result}</div>
                  <div style={{fontFamily:"'Inter',sans-serif",fontWeight:600,color:dark,marginBottom:8}}>{c.name}</div>
                  <p style={{fontSize:14,color:'#5A4E49',lineHeight:1.65,fontStyle:'italic',fontFamily:"'Inter',sans-serif"}}>{c.text}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── TESTIMONIALS ─────────────────────────────────────────
function TestimonialsSection({ tweaks }) {
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';

  const reviews = [
    {
      img: 'uploads/photo_2026-04-25_16-30-02.jpg',
      name: "Семья Наумовых",
      src: 'ВКонтакте',
      vertical: true,
      quote: 'Второй месяц у меня нет жора сладкого, нет негативных всплесков... фигура точится, муж стал делать комплименты чаще. Джампинг — это безумно эмоционально, драйвово, сумасшедше.'
    },
    {
      img: 'uploads/photo_2026-04-25_16-29-59.jpg',
      name: 'Диляра Талипова',
      src: 'ВКонтакте',
      vertical: false,
      quote: 'Елена — тренер от Бога, ко всем находит подход и время. Результаты дают о себе знать. Занятия не однообразные, а каждый раз что-нибудь новенькое. Огромное спасибо за всё!'
    },
    {
      img: 'uploads/photo_2026-04-25_16-29-56.jpg',
      name: 'Камилла',
      src: 'WhatsApp',
      vertical: true,
      quote: 'Хожу с января. До этого весила 51, а сейчас 48–49. У меня практически перестали болеть ноги. Мне очень нравится к вам приходить 😊'
    },
    {
      img: 'uploads/photo_2026-04-25_16-32-15.jpg',
      name: 'Клиентка',
      src: 'WhatsApp',
      vertical: false,
      quote: 'А я после ваших тренировок забеременела 🙈 Скоро дочке 2 годика! Очень много кто не мог забеременеть — после джампинга получилось.'
    },
    {
      img: 'uploads/photo_2026-04-25_16-38-06.jpg',
      name: 'Рината',
      src: 'ВКонтакте',
      vertical: true,
      quote: 'Твои тренировки заставили меня заново родиться, такая лёгкость стала... для меня уже джампинг — это как вторая семья. Влюбилась с самого первого раза 🤩'
    },
    {
      img: 'uploads/photo_2026-04-25_16-38-18.jpg',
      name: 'Анжела Наумова',
      src: 'WhatsApp',
      vertical: true,
      quote: 'Джампинг — как опора. Место, где тебя точно ждут, куда можно прийти в любом виде и настроении. Никто не оценивает, каждая отпускает тут свои переживания. Тело работает — мысли в покое. 💙'
    },
  ];

  // Messenger-style bubble
  function ReviewCard({ r }) {
    const initials = r.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    return (
      <div style={{breakInside:'avoid',marginBottom:16,display:'inline-block',width:'100%'}}>
        {/* Messenger header */}
        <div style={{background:'#fff',borderRadius:'18px 18px 0 0',padding:'14px 18px 12px',display:'flex',alignItems:'center',gap:12,border:'1px solid #EDE8E0',borderBottom:'none'}}>
          <div style={{width:40,height:40,borderRadius:'50%',background:`${accent}22`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,fontWeight:700,color:accent,fontFamily:"'Cormorant Garamond',serif",flexShrink:0}}>
            {initials}
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontFamily:"'Inter',sans-serif",fontWeight:600,color:dark,fontSize:14,lineHeight:1.2}}>{r.name}</div>
            <div style={{fontSize:11,color:'#9A8E88',fontFamily:"'Inter',sans-serif",marginTop:3,display:'flex',alignItems:'center',gap:5}}>
              <span style={{width:6,height:6,borderRadius:'50%',background:'#4CAF50',display:'inline-block'}}/>
              {r.src}
            </div>
          </div>
          <div style={{fontSize:11,color:'#D4A056',fontFamily:"'Inter',sans-serif",letterSpacing:'0.5px'}}>★★★★★</div>
        </div>

        {/* Quote bubble — без скриншота, только текст отзыва */}
        <div style={{background:'#fff',border:'1px solid #EDE8E0',borderTop:'none',borderRadius:'0 0 18px 18px',padding:'4px 18px 18px'}}>
          <div style={{background:'#F4F1EE',borderRadius:'4px 14px 14px 14px',padding:'14px 16px',position:'relative'}}>
            <div style={{position:'absolute',top:0,left:-6,width:0,height:0,borderTop:'8px solid #F4F1EE',borderLeft:'8px solid transparent'}}/>
            <p style={{fontSize:14,color:'#3A3230',lineHeight:1.65,fontFamily:"'Inter',sans-serif",margin:0}}>
              {r.quote}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="reviews" data-screen-label="Testimonials" style={{background:'#F7F5F2',padding:'96px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Отзывы" color={accent}/>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3.5vw,48px)',color:dark,marginBottom:48,maxWidth:480,lineHeight:1.2}}>
            Что говорят женщины, которые уже изменились
          </h2>
        </FadeIn>
        <div style={{columns:'3 300px',columnGap:20}}>
          {reviews.map((r,i)=>(
            <FadeIn key={i} delay={i*0.07}>
              <ReviewCard r={r}/>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── HOW IT WORKS ─────────────────────────────────────────
function HowItWorksSection({ onQuiz, tweaks }) {
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';
  const steps = [
    { n:1, title:'Проходите тест', text:'7 вопросов — определяем ваш тип питания, главные блоки и подходящий формат.' },
    { n:2, title:'Пробное занятие', text:'Джампинг или йога — почувствуете формат без обязательств. 500 ₽.' },
    { n:3, title:'Получаете план', text:'Какие практики, сколько раз в неделю, онлайн или оффлайн — под вас.' },
    { n:4, title:'Поддержка в чате', text:'Куратор на связи, мягкая коррекция привычек, ответы на вопросы.' },
    { n:5, title:'Фиксируете результат', text:'Вес уходит, тело меняется, отношения с едой и собой становятся другими.' },
  ];
  return (
    <section id="steps" data-screen-label="How It Works" style={{background:'#EDE8E0',padding:'96px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Как это работает" color={accent}/>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3.5vw,48px)',color:dark,marginBottom:56,maxWidth:480,lineHeight:1.2}}>
            Пять шагов к результату
          </h2>
        </FadeIn>
        <div style={{display:'flex',flexDirection:'column',gap:0}}>
          {steps.map((s,i)=>(
            <FadeIn key={i} delay={i*0.08}>
              <div style={{display:'grid',gridTemplateColumns:'64px 1fr',gap:24,paddingBottom:32,position:'relative'}}>
                {i < steps.length-1 && <div style={{position:'absolute',left:31,top:64,width:2,bottom:0,background:'#D4C5B0'}}/>}
                <div style={{width:64,height:64,borderRadius:'50%',background:i===0?accent:'#F7F5F2',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Cormorant Garamond',serif",fontSize:22,fontWeight:600,color:i===0?'#fff':dark,border:`2px solid ${i===0?accent:'#D4C5B0'}`,position:'relative',zIndex:1,flexShrink:0}}>
                  {s.n}
                </div>
                <div style={{paddingTop:12}}>
                  <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,color:dark,marginBottom:6}}>{s.title}</h3>
                  <p style={{fontSize:15,color:'#5A4E49',lineHeight:1.65,fontFamily:"'Inter',sans-serif"}}>{s.text}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.4}>
          <div style={{marginTop:24}}>
            <button onClick={onQuiz} style={{background:accent,color:'#fff',border:'none',borderRadius:9999,padding:'16px 36px',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:"'Inter',sans-serif"}}>
              Начать с теста →
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ── PRICING ──────────────────────────────────────────────
function PricingSection({ onQuiz, tweaks }) {
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';
  const plans = [
    {
      name:'Старт',
      tag:'Для новичков',
      price:'от 500 ₽',
      period:'пробное занятие',
      highlight:false,
      features:['Пробная тренировка джампинг или йога','Знакомство с форматом','Консультация после занятия','Подбор программы','Доступ в чат поддержки на 3 дня'],
      cta:'Записаться на пробную'
    },
    {
      name:'Трансформация',
      tag:'Популярный',
      price:'от 4 500 ₽',
      period:'в месяц',
      highlight:true,
      features:['Неограниченный джампинг или йога','Онлайн-практики и медитации','Куратор в личном чате','Работа с привычками питания','Еженедельный разбор прогресса','Чат поддержки с сообществом'],
      cta:'Выбрать программу'
    },
    {
      name:'Ретрит Хайнань',
      tag:'Глубинная работа',
      price:'по запросу',
      period:'выездная программа',
      highlight:false,
      features:['5-дневная программа на Хайнане','Кундалини-йога и медитации каждый день','Телесные практики и работа с психикой','Питание по принципам осознанности','Малая группа (до 12 участниц)','Пожизненный доступ в закрытый клуб'],
      cta:'Забронировать место'
    },
  ];
  return (
    <section id="pricing" data-screen-label="Pricing" style={{background:'#F7F5F2',padding:'96px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <FadeIn>
          <SectionLabel text="Форматы и тарифы" color={accent}/>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:24,marginBottom:48}}>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3.5vw,48px)',color:dark,lineHeight:1.2,maxWidth:440}}>
              Выберите свой путь к трансформации
            </h2>
            <p style={{fontSize:14,color:'#9A8E88',fontFamily:"'Inter',sans-serif",maxWidth:300}}>Ближайший набор в группу с 1 мая · Осталось 8 мест</p>
          </div>
        </FadeIn>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:24,alignItems:'stretch'}}>
          {plans.map((p,i)=>(
            <FadeIn key={i} delay={i*0.1}>
              <div style={{borderRadius:20,padding:'36px',display:'flex',flexDirection:'column',gap:24,border:p.highlight?`2px solid ${accent}`:'1.5px solid #E3D6C7',background:p.highlight?dark:'#fff',height:'100%',boxSizing:'border-box',position:'relative',overflow:'hidden'}}>
                {p.highlight && <div style={{position:'absolute',top:20,right:20,background:accent,color:'#fff',borderRadius:9999,padding:'4px 14px',fontSize:12,fontWeight:700,fontFamily:"'Inter',sans-serif",letterSpacing:'0.05em'}}>{p.tag}</div>}
                {!p.highlight && <div style={{display:'inline-block',background:'#EDE8E0',color:'#7A706A',borderRadius:9999,padding:'4px 14px',fontSize:12,fontFamily:"'Inter',sans-serif",alignSelf:'flex-start'}}>{p.tag}</div>}
                <div>
                  <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,color:p.highlight?'#F7F5F2':dark,marginBottom:4}}>{p.name}</h3>
                  <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:36,fontWeight:600,color:p.highlight?accent:dark}}>{p.price}</div>
                  <div style={{fontSize:13,color:p.highlight?'rgba(247,245,242,0.5)':'#9A8E88',fontFamily:"'Inter',sans-serif"}}>{p.period}</div>
                </div>
                <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:10,flex:1}}>
                  {p.features.map((f,j)=>(
                    <li key={j} style={{display:'flex',gap:10,alignItems:'flex-start',fontSize:14,color:p.highlight?'rgba(247,245,242,0.8)':'#5A4E49',fontFamily:"'Inter',sans-serif",lineHeight:1.5}}>
                      <span style={{width:16,height:16,borderRadius:'50%',background:p.highlight?`${accent}33`:'#EDE8E0',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:1,color:accent,fontSize:10}}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button onClick={onQuiz} style={{background:p.highlight?accent:'transparent',color:p.highlight?'#fff':dark,border:`1.5px solid ${p.highlight?accent:dark}`,borderRadius:9999,padding:'14px',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:"'Inter',sans-serif",width:'100%'}}>
                  {p.cta} →
                </button>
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
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';
  const [open, setOpen] = React.useState(null);
  const faqs = [
    ['Я никогда не занималась спортом. Подойдёт ли мне джампинг?', 'Да! Джампинг адаптируется под любой уровень подготовки. Тренер покажет модификации. Большинство наших клиенток начинали с нуля.'],
    ['Мне стыдно за своё тело. Как у вас принято?', 'У нас закрытое женское пространство без осуждения. Все — разные, и это сила. Мы специально создаём безопасную атмосферу с первого занятия.'],
    ['Я не из Альметьевска. Как мне участвовать?', 'Онлайн-формат доступен для всей России: живые эфиры, записи, куратор в чате и онлайн-практики кундалини-йоги.'],
    ['Что если результата не будет?', 'У нас нет «гарантий кг», но у нас есть поддерживающая система, куратор и коррекция плана под вас. Результат есть у 9 из 10 женщин, которые проходят полный месяц.'],
    ['Нет времени — максимум 2–3 раза в неделю.', 'Этого достаточно для начала. Мы строим программу под ваш ритм жизни, а не наоборот.'],
    ['Чем это отличается от обычного фитнес-клуба или марафона?', 'Фитнес-клуб даёт тренировки, марафон — мотивацию на срок. Мы работаем с психологией питания и тела, и это даёт устойчивый результат, а не временный.'],
  ];
  return (
    <section id="faq" data-screen-label="FAQ" style={{background:'#EDE8E0',padding:'96px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'start'}}>
        <FadeIn>
          <SectionLabel text="FAQ" color={accent}/>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3.5vw,48px)',color:dark,lineHeight:1.2,marginBottom:24}}>
            Ответы на частые вопросы
          </h2>
          <p style={{fontSize:16,color:'#5A4E49',lineHeight:1.7,fontFamily:"'Inter',sans-serif"}}>Если не нашли ответ — напишите нам в Telegram, ответим в течение часа.</p>
        </FadeIn>
        <div style={{display:'flex',flexDirection:'column',gap:4}}>
          {faqs.map(([q,a],i)=>(
            <FadeIn key={i} delay={i*0.05}>
              <div style={{background:'#F7F5F2',borderRadius:12,overflow:'hidden',border:'1px solid #E3D6C7'}}>
                <button onClick={()=>setOpen(open===i?null:i)} style={{width:'100%',textAlign:'left',background:'none',border:'none',padding:'20px 24px',cursor:'pointer',display:'flex',justifyContent:'space-between',alignItems:'center',gap:16}}>
                  <span style={{fontFamily:"'Inter',sans-serif",fontWeight:600,color:dark,fontSize:15,lineHeight:1.4}}>{q}</span>
                  <span style={{fontSize:18,color:accent,flexShrink:0,transform:open===i?'rotate(45deg)':'none',transition:'transform 0.25s'}}>{open===i?'×':'+'}</span>
                </button>
                {open===i && <div style={{padding:'0 24px 20px',fontSize:15,color:'#5A4E49',lineHeight:1.7,fontFamily:"'Inter',sans-serif"}}>{a}</div>}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FINAL CTA ────────────────────────────────────────────
function FinalCTASection({ onQuiz, tweaks }) {
  const dark = tweaks?.darkColor || '#243B33';
  const accent = tweaks?.accentColor || '#C67A5A';
  return (
    <section id="cta" data-screen-label="Final CTA" style={{background:dark,padding:'96px 24px',textAlign:'center'}}>
      <div style={{maxWidth:700,margin:'0 auto'}}>
        <FadeIn>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(32px,4vw,56px)',color:'#F7F5F2',lineHeight:1.2,marginBottom:24}}>
            Ближайший набор — с 1 мая.<br/>Осталось <span style={{color:accent}}>8 мест.</span>
          </div>
          <p style={{fontSize:17,color:'rgba(247,245,242,0.7)',lineHeight:1.7,fontFamily:"'Inter',sans-serif",marginBottom:40}}>
            Пройдите короткий тест — получите персональный план и рекомендацию формата. Бесплатно, 3 минуты.
          </p>
          <div style={{display:'flex',flexWrap:'wrap',gap:16,justifyContent:'center'}}>
            <button onClick={onQuiz} style={{background:accent,color:'#fff',border:'none',borderRadius:9999,padding:'18px 44px',fontSize:16,fontWeight:600,cursor:'pointer',fontFamily:"'Inter',sans-serif",boxShadow:`0 8px 40px ${accent}66`}}>
              Пройти тест и получить план
            </button>
            <a href="https://t.me/lenapav_lova" target="_blank" rel="noopener noreferrer" style={{background:'transparent',color:'#F7F5F2',border:'1.5px solid rgba(247,245,242,0.3)',borderRadius:9999,padding:'17px 32px',fontSize:16,fontWeight:500,cursor:'pointer',fontFamily:"'Inter',sans-serif",textDecoration:'none',display:'inline-flex',alignItems:'center'}}>
              Написать в Telegram →
            </a>
          </div>
          <p style={{marginTop:24,fontSize:13,color:'rgba(247,245,242,0.4)',fontFamily:"'Inter',sans-serif"}}>
            1000+ женщин уже прошли трансформацию · Альметьевск + онлайн
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

Object.assign(window, {
  HeroSection, PainSection, WhyDietsSection, MethodSection,
  AboutSection, ResultsSection, TestimonialsSection, HowItWorksSection,
  PricingSection, FAQSection, FinalCTASection
});
