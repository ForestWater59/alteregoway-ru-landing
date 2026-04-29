// AlteregoWay — UI primitives, Quiz modal

const QUIZ_STEPS = [
  {
    q: "Что чаще всего мешает вам похудеть?",
    opts: ["Срывы и переедание", "Нет времени на спорт", "Диеты работают, но вес возвращается", "Не понимаю, с чего начать"]
  },
  {
    q: "Как вы относитесь к своему телу прямо сейчас?",
    opts: ["Стыжусь, избегаю зеркала", "Устала, нет энергии", "Нейтрально, хочу улучшить", "Принимаю, но хочу быть здоровее"]
  },
  {
    q: "Какой у вас опыт с диетами?",
    opts: ["Перепробовала всё — ничего не помогает надолго", "Диеты помогают, но я срываюсь", "Я не сижу на диетах, но вес растёт", "Только начинаю разбираться"]
  },
  {
    q: "Как вы справляетесь со стрессом?",
    opts: ["Ем больше обычного", "Закрываюсь, теряю мотивацию", "Иду на тренировку или гулять", "По-разному, нет чёткой стратегии"]
  },
  {
    q: "Какой формат занятий вам ближе?",
    opts: ["Живые групповые тренировки (Альметьевск)", "Онлайн в удобное время", "Ретрит — выехать и полностью перезагрузиться", "Не знаю, хочу попробовать разное"]
  }
];

const QUIZ_RESULTS = [
  {
    type: "Эмоциональный едок",
    desc: "Вы едите в ответ на стресс, усталость и эмоции — это самая частая причина, почему вес возвращается. Вам нужна не диета, а работа с телом и психикой.",
    rec: "Кундалини-йога + онлайн психопрактики",
    emoji: "🌿"
  },
  {
    type: "Усталая от диет",
    desc: "Вы уже пробовали многое и знаете, что краткосрочные диеты не работают. Вам нужна система, которая даёт результат и удовольствие от процесса.",
    rec: "Джампинг-фитнес + групповая поддержка",
    emoji: "⚡"
  },
  {
    type: "Готова к трансформации",
    desc: "Вы готовы идти глубже — не просто сбросить вес, а изменить отношения с телом и собой. Это ваш момент.",
    rec: "Ретрит + глубинная программа трансформации",
    emoji: "✨"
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
      // compute result
      const idx = next.filter(a => ['Срывы и переедание','Стыжусь, избегаю зеркала','Ем больше обычного'].includes(a)).length >= 2 ? 0
        : next.filter(a => ['Диеты работают, но вес возвращается','Перепробовала всё — ничего не помогает надолго'].includes(a)).length >= 1 ? 1
        : 2;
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

Object.assign(window, { QuizModal, ImgPlaceholder, FadeIn });
