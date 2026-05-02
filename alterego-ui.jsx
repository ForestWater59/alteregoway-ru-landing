// AlteregoWay — UI primitives, Quiz modal
// Quiz v2 (2026-05-02): переписан под формат-предпочтения вместо health-data
// (избежание спецкатегории ПД по 152-ФЗ ст. 10). Health-вопросы тренер задаёт устно.

const QUIZ_STEPS = [
  {
    q: "Что вас больше привлекает?",
    opts: [
      "Драйв и энергия — джампинг",
      "Мягкие тренировки — без перегруза",
      "Йога и осознанность",
      "Хочу попробовать всё"
    ]
  },
  {
    q: "Когда удобнее тренироваться?",
    opts: [
      "Утром (до работы)",
      "Днём",
      "Вечером (после работы)",
      "Онлайн в любое удобное время"
    ]
  },
  {
    q: "Сколько раз в неделю готовы заниматься?",
    opts: ["1-2 раза", "2-3 раза", "3-4 раза", "5+ раз"]
  },
  {
    q: "Где удобнее заниматься?",
    opts: [
      "Альметьевск (офлайн)",
      "Другой город — нужен онлайн",
      "Альметьевск + хочу пробовать онлайн",
      "Пока не определилась"
    ]
  },
  {
    q: "Какой у вас опыт занятий фитнесом?",
    opts: [
      "Новичок — раньше не занималась регулярно",
      "Пробовала разное, но без системы",
      "Занимаюсь регулярно, ищу новый формат",
      "Возвращаюсь к тренировкам после паузы"
    ]
  }
];

const QUIZ_RESULTS = [
  {
    type: "Любитель драйва",
    desc: "Вам нужны яркие эмоции, групповая энергия и быстрый видимый результат. Джампинг — это интенсивность + дофамин + поддержка группы. Идеальный старт для тех, кому скучны размеренные форматы.",
    rec: "Джампинг-фитнес офлайн · ТЦ Шиша, Альметьевск (InFitness)",
    emoji: "🥁"
  },
  {
    type: "Ищущая баланс",
    desc: "Вам ближе мягкое и осознанное движение — без перегруза, с фокусом на ощущения и дыхание. Сочетание мягких тренировок и кундалини-йоги даст плавный, но устойчивый эффект.",
    rec: "Мягкие тренировки + кундалини-йога · онлайн или офлайн",
    emoji: "🌿"
  },
  {
    type: "Время для себя",
    desc: "Вам нужна гибкость — заниматься в своём ритме, без привязки к месту. Онлайн-программа адаптируется под вас, а не наоборот: расписание, формат, нагрузка.",
    rec: "Онлайн-программа на выбор: мягкие тренировки или кундалини-йога",
    emoji: "💻"
  }
];

function QuizModal({ onClose, tweaks }) {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState([]);
  const [result, setResult] = React.useState(null);
  const [form, setForm] = React.useState({ name: '', phone: '', agree1: false, agree2: false });
  const [submitted, setSubmitted] = React.useState(false);

  const accent = tweaks?.accentColor || '#C67A5A';
  const dark = tweaks?.darkColor || '#243B33';

  function pick(opt) {
    const next = [...answers, opt];
    setAnswers(next);
    if (step < QUIZ_STEPS.length - 1) {
      setStep(step + 1);
    } else {
      // Scoring v2: priority online → driver → balance (по предпочтениям, не health)
      const wantsOnline = next.some(a =>
        a === 'Другой город — нужен онлайн' ||
        a === 'Онлайн в любое удобное время'
      );
      const wantsDriver = next.some(a => a === 'Драйв и энергия — джампинг');
      const wantsBalance = next.some(a =>
        a === 'Мягкие тренировки — без перегруза' ||
        a === 'Йога и осознанность'
      );

      let idx;
      if (wantsOnline && !wantsDriver) idx = 2;     // «Время для себя» — онлайн в приоритете
      else if (wantsDriver) idx = 0;                // «Любитель драйва» — джампинг
      else if (wantsBalance) idx = 1;               // «Ищущая баланс» — мягкие/йога
      else idx = 1;                                 // default — баланс

      setResult(QUIZ_RESULTS[idx]);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Отправка заявки через Telegram deep-link на @lenapav_lova
    // (без backend — все данные уходят прямо в Telegram владельцу студии)
    const text = encodeURIComponent(
      `Заявка с сайта AlterEgo Way\n\n` +
      `👤 Имя: ${form.name}\n` +
      `📞 Контакт: ${form.phone}\n` +
      `✅ Согласие на обработку ПД: ${form.agree1 ? 'да' : 'нет'}\n` +
      `📨 Согласие на маркетинг: ${form.agree2 ? 'да' : 'нет'}\n` +
      (result ? `\n🎯 Результат квиза: ${result.type}\n${result.desc || ''}` : '')
    );
    // Открываем Telegram-чат с предзаполненным сообщением — пользователь жмёт «Отправить»
    window.open(`https://t.me/lenapav_lova?text=${text}`, '_blank');
    setSubmitted(true);
  }

  const progress = result ? 100 : Math.round((step / QUIZ_STEPS.length) * 100);

  return (
    <div style={{position:'fixed',inset:0,zIndex:9999,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(36,59,51,0.55)',backdropFilter:'blur(4px)',padding:'16px'}}>
      <div style={{background:'#F7F5F2',borderRadius:24,maxWidth:560,width:'100%',padding:'40px 36px',position:'relative',boxShadow:'0 24px 80px rgba(0,0,0,0.18)',maxHeight:'90vh',overflowY:'auto'}}>
        <button onClick={onClose} style={{position:'absolute',top:20,right:20,background:'none',border:'none',cursor:'pointer',fontSize:22,color:'#7A706A',lineHeight:1}}>✕</button>

        {/* Progress bar */}
        <div style={{height:4,background:'#E3D6C7',borderRadius:2,marginBottom:32,overflow:'hidden'}}>
          <div style={{height:'100%',background:accent,borderRadius:2,width:`${progress}%`,transition:'width 0.4s ease'}}/>
        </div>

        {submitted ? (
          <div style={{textAlign:'center',padding:'20px 0'}}>
            <div style={{fontSize:56,marginBottom:16}}>🎉</div>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,color:dark,marginBottom:12}}>Готово!</h3>
            <p style={{color:'#6B6460',lineHeight:1.6}}>Мы свяжемся с вами в течение нескольких часов и подберём лучший формат для старта.</p>
            <button onClick={onClose} style={{marginTop:24,background:accent,color:'#fff',border:'none',borderRadius:9999,padding:'14px 32px',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:"'Inter',sans-serif"}}>Закрыть</button>
          </div>
        ) : result ? (
          <div>
            <div style={{textAlign:'center',marginBottom:28}}>
              <div style={{fontSize:48,marginBottom:12}}>{result.emoji}</div>
              <div style={{fontSize:13,fontWeight:600,letterSpacing:'0.1em',textTransform:'uppercase',color:accent,marginBottom:8,fontFamily:"'Inter',sans-serif"}}>Ваш тип</div>
              <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:30,color:dark,marginBottom:16}}>{result.type}</h3>
              <p style={{color:'#4A4240',lineHeight:1.7,fontSize:16}}>{result.desc}</p>
            </div>
            <div style={{background:'#EDE8E0',borderRadius:16,padding:'20px 24px',marginBottom:28}}>
              <div style={{fontSize:13,color:'#7A706A',marginBottom:4,fontFamily:"'Inter',sans-serif"}}>Рекомендуем</div>
              <div style={{fontWeight:600,color:dark,fontSize:16,fontFamily:"'Inter',sans-serif"}}>{result.rec}</div>
            </div>
            <form onSubmit={handleSubmit}>
              <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:dark,marginBottom:16}}>Получите персональный план — бесплатно</p>
              <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Ваше имя" style={inputStyle}/>
              <input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Телефон или Telegram" style={inputStyle}/>
              <label style={checkStyle}>
                <input type="checkbox" required checked={form.agree1} onChange={e=>setForm({...form,agree1:e.target.checked})} style={{marginRight:8,accentColor:accent}}/>
                <span style={{fontSize:13,color:'#7A706A',lineHeight:1.5}}>Согласна на обработку персональных данных в соответствии с <a href="/privacy.html" target="_blank" rel="noopener" style={{color:accent}}>Политикой конфиденциальности</a></span>
              </label>
              <label style={checkStyle}>
                <input type="checkbox" checked={form.agree2} onChange={e=>setForm({...form,agree2:e.target.checked})} style={{marginRight:8,accentColor:accent}}/>
                <span style={{fontSize:13,color:'#7A706A',lineHeight:1.5}}>Согласна получать информацию о программах и мероприятиях</span>
              </label>
              <button type="submit" style={{width:'100%',background:accent,color:'#fff',border:'none',borderRadius:9999,padding:'16px',fontSize:16,fontWeight:600,cursor:'pointer',marginTop:8,fontFamily:"'Inter',sans-serif",letterSpacing:'0.01em'}}>
                Получить персональный план →
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div style={{fontSize:13,fontWeight:600,letterSpacing:'0.08em',textTransform:'uppercase',color:accent,marginBottom:12,fontFamily:"'Inter',sans-serif"}}>Вопрос {step+1} из {QUIZ_STEPS.length}</div>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:26,color:dark,marginBottom:24,lineHeight:1.3}}>{QUIZ_STEPS[step].q}</h3>
            <div style={{display:'flex',flexDirection:'column',gap:10}}>
              {QUIZ_STEPS[step].opts.map((opt,i) => (
                <button key={i} onClick={()=>pick(opt)} style={{textAlign:'left',background:'#fff',border:'1.5px solid #E3D6C7',borderRadius:12,padding:'14px 18px',fontSize:15,color:'#2A2220',cursor:'pointer',fontFamily:"'Inter',sans-serif",transition:'all 0.2s',lineHeight:1.4}}>
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  display:'block',width:'100%',background:'#fff',border:'1.5px solid #E3D6C7',borderRadius:10,padding:'13px 16px',fontSize:15,marginBottom:12,fontFamily:"'Inter',sans-serif",color:'#2A2220',boxSizing:'border-box',outline:'none'
};
const checkStyle = {display:'flex',alignItems:'flex-start',marginBottom:10,cursor:'pointer',fontFamily:"'Inter',sans-serif"};

// Image placeholder utility
function ImgPlaceholder({ label, aspectRatio='3/2', style={} }) {
  const uid = React.useId().replace(/:/g,'');
  return (
    <div style={{aspectRatio,background:'#E3D6C7',borderRadius:16,overflow:'hidden',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',...style}}>
      <svg width="100%" height="100%" style={{position:'absolute',inset:0}}>
        <defs>
          <pattern id={`stripe_${uid}`} patternUnits="userSpaceOnUse" width="24" height="24" patternTransform="rotate(45)">
            <rect width="24" height="24" fill="#E3D6C7"/>
            <line x1="0" y1="0" x2="0" y2="24" stroke="#D9CCBB" strokeWidth="10"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#stripe_${uid})`}/>
      </svg>
      <span style={{position:'relative',fontSize:12,color:'#8A7E74',fontFamily:"'Inter',sans-serif",textAlign:'center',padding:'8px 12px',background:'rgba(247,245,242,0.85)',borderRadius:8,lineHeight:1.4}}>{label}</span>
    </div>
  );
}

// Scroll-animate wrapper
function FadeIn({ children, delay=0 }) {
  const ref = React.useRef();
  const [vis, setVis] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{opacity: vis?1:0, transform: vis?'none':'translateY(28px)', transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`}}>
      {children}
    </div>
  );
}

// ── BookClassModal — CRO fast-track (no quiz, direct Telegram pre-fill) ─────
function BookClassModal({ onClose, tweaks }) {
  const accent = '#B97F6D';
  const oxblood = '#62302A';
  const ink = '#231F1A';
  const inkSec = '#665E55';
  const inkMuted = '#8E867E';
  const hairline = 'rgba(35,31,26,0.12)';
  const serif = "'Cormorant Garamond', Georgia, serif";
  const sans = "'Manrope', -apple-system, system-ui, sans-serif";

  const [direction, setDirection] = React.useState('soft');
  const [name, setName] = React.useState('');
  const [tg, setTg] = React.useState('');
  const [agree, setAgree] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const directions = [
    { id:'soft',    label:'Мягкие тренировки',  meta:'Старт 4 мая · Пн+Ср · онлайн',         color:accent },
    { id:'yoga',    label:'Кундалини-йога',      meta:'Старт 5 мая · Вт+Чт · 6:00 · онлайн',  color:'#8A7AB0' },
    { id:'jumping', label:'Джампинг (офлайн)',   meta:'ТЦ Шиша · Строителей 10А · InFitness', color:oxblood },
    { id:'unsure',  label:'Не уверена что выбрать', meta:'Подберём вместе по короткому диалогу', color:inkSec },
  ];

  function handleSubmit(e) {
    e.preventDefault();
    if (!agree) return;
    const sel = directions.find(d => d.id === direction);
    const text = encodeURIComponent(
      `Запись на сайт AlterEgo Way\n\n` +
      `Направление: ${sel.label}\n` +
      `Расписание: ${sel.meta}\n` +
      `Имя: ${name}\n` +
      (tg ? `Telegram/контакт: ${tg}\n` : '') +
      `\nСогласие на обработку ПД: да`
    );
    window.open(`https://t.me/lenapav_lova?text=${text}`, '_blank');
    setSubmitted(true);
  }

  return (
    <div style={{position:'fixed',inset:0,zIndex:9999,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(35,31,26,0.55)',backdropFilter:'blur(6px)',padding:16}}>
      <div style={{background:'#F7F5F2',maxWidth:560,width:'100%',padding:'40px 36px 32px',position:'relative',boxShadow:'0 32px 96px rgba(0,0,0,0.18)',maxHeight:'90vh',overflowY:'auto'}}>
        <button onClick={onClose} style={{position:'absolute',top:16,right:16,background:'transparent',border:`1px solid ${hairline}`,width:32,height:32,cursor:'pointer',fontSize:13,color:inkMuted,fontFamily:sans,display:'flex',alignItems:'center',justifyContent:'center'}}>✕</button>

        {submitted ? (
          <div style={{textAlign:'center',padding:'32px 0'}}>
            <div style={{fontFamily:serif,fontSize:48,fontWeight:300,fontStyle:'italic',color:accent,lineHeight:1,marginBottom:16}}>Спасибо</div>
            <h3 style={{fontFamily:serif,fontSize:28,fontWeight:400,color:ink,marginBottom:16,letterSpacing:'-0.01em'}}>Открыли Telegram</h3>
            <p style={{color:inkSec,lineHeight:1.65,fontFamily:sans,fontSize:15,maxWidth:360,margin:'0 auto'}}>
              Сообщение уже&nbsp;готово&nbsp;— осталось нажать «Отправить» в&nbsp;Telegram. Мы&nbsp;ответим в&nbsp;течение часа.
            </p>
            <button onClick={onClose} style={{marginTop:32,background:'transparent',color:ink,border:`1px solid ${ink}`,padding:'14px 28px',fontSize:12,fontWeight:600,cursor:'pointer',fontFamily:sans,letterSpacing:'0.12em',textTransform:'uppercase'}}>Закрыть</button>
          </div>
        ) : (
          <>
            <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.22em',textTransform:'uppercase',color:accent,fontFamily:sans,marginBottom:16}}>Прямая запись</div>
            <h2 style={{fontFamily:serif,fontSize:'clamp(1.625rem,2vw + 1rem,2.25rem)',fontWeight:400,color:ink,marginBottom:8,letterSpacing:'-0.015em',lineHeight:1.1}}>
              Запишитесь на&nbsp;<span style={{fontStyle:'italic',color:accent}}>ближайший набор.</span>
            </h2>
            <p style={{fontSize:14,color:inkSec,fontFamily:sans,marginBottom:32,lineHeight:1.55}}>
              Без анкет и&nbsp;форм. Сообщение откроется в&nbsp;Telegram — вы&nbsp;нажмёте «Отправить».
            </p>

            <form onSubmit={handleSubmit}>
              <div style={{fontSize:10,fontWeight:600,letterSpacing:'0.18em',textTransform:'uppercase',color:inkMuted,fontFamily:sans,marginBottom:12}}>Направление</div>
              <div style={{display:'flex',flexDirection:'column',gap:8,marginBottom:24}}>
                {directions.map(d => (
                  <label key={d.id} style={{display:'flex',gap:14,padding:'14px 16px',cursor:'pointer',border: direction===d.id ? `1.5px solid ${d.color}` : `1px solid ${hairline}`,background: direction===d.id ? '#fff' : 'transparent',transition:'all 0.2s'}}>
                    <input type="radio" name="direction" value={d.id} checked={direction===d.id} onChange={e=>setDirection(e.target.value)} style={{accentColor:d.color,marginTop:2}}/>
                    <div style={{flex:1}}>
                      <div style={{fontFamily:sans,fontSize:14,fontWeight:600,color:ink,letterSpacing:'-0.005em'}}>{d.label}</div>
                      <div style={{fontSize:12,color:inkMuted,fontFamily:sans,marginTop:2}}>{d.meta}</div>
                    </div>
                  </label>
                ))}
              </div>

              <input
                required
                value={name}
                onChange={e=>setName(e.target.value)}
                placeholder="Ваше имя"
                style={{display:'block',width:'100%',background:'#fff',border:`1px solid ${hairline}`,borderRadius:0,padding:'14px 16px',fontSize:15,marginBottom:12,fontFamily:sans,color:ink,boxSizing:'border-box',outline:'none'}}
              />
              <input
                value={tg}
                onChange={e=>setTg(e.target.value)}
                placeholder="@telegram или телефон (если в TG не вы)"
                style={{display:'block',width:'100%',background:'#fff',border:`1px solid ${hairline}`,borderRadius:0,padding:'14px 16px',fontSize:15,marginBottom:20,fontFamily:sans,color:ink,boxSizing:'border-box',outline:'none'}}
              />

              <label style={{display:'flex',alignItems:'flex-start',gap:10,marginBottom:24,cursor:'pointer'}}>
                <input
                  type="checkbox"
                  required
                  checked={agree}
                  onChange={e=>setAgree(e.target.checked)}
                  style={{marginTop:3,accentColor:oxblood,flexShrink:0}}
                />
                <span style={{fontSize:12,color:inkSec,lineHeight:1.5,fontFamily:sans}}>
                  Согласна на&nbsp;обработку персональных данных в&nbsp;соответствии с&nbsp;<a href="/privacy.html" target="_blank" rel="noopener noreferrer" style={{color:accent}}>Политикой конфиденциальности</a>
                </span>
              </label>

              <button
                type="submit"
                disabled={!agree}
                style={{width:'100%',background: agree ? oxblood : hairline,color: agree ? '#F7F5F2' : inkMuted,border:'none',borderRadius:0,padding:'18px',fontSize:13,fontWeight:600,cursor: agree ? 'pointer' : 'not-allowed',fontFamily:sans,letterSpacing:'0.12em',textTransform:'uppercase'}}
              >
                Записаться через Telegram →
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { QuizModal, BookClassModal, ImgPlaceholder, FadeIn });
