'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

const CDN = 'https://a2.storyblok.com/f/285210';
const p = (path: string) =>
  `/api/image?src=${encodeURIComponent(`${CDN}${path}`).replace(/\(/g,'%28').replace(/\)/g,'%29')}`;

const IMGS = {
  hero1:    p('/2400x1260/f36ca8491c/meta-home.png/m/1920x1080/smart/filters:quality(85)'),
  hero2:    p('/1920x1192/c517728084/from-the-pass-7.jpg/m/1920x1080/smart/filters:quality(85)'),
  hero3:    p('/8256x5504/1354834e4c/terrace_pdr_2025.jpg/m/1920x1080/smart/filters:quality(85)'),
  hero4:    p('/3696x5544/49d1c2a8c3/luca_people_hilda.jpg/m/1920x1080/smart/filters:quality(85)'),
  hero5:    p('/2000x2667/a786f8ae5a/dscf6232.png/m/1920x1080/smart/filters:quality(85)'),
  fromPass: p('/1920x1192/c517728084/from-the-pass-7.jpg/m/1200x900/smart/filters:quality(82)'),
  terrace:  p('/8256x5504/1354834e4c/terrace_pdr_2025.jpg/m/1200x900/smart/filters:quality(82)'),
  banner:   p('/8256x5504/1354834e4c/terrace_pdr_2025.jpg/m/1920x900/smart/filters:quality(80)'),
  story1:   p('/1920x1192/c517728084/from-the-pass-7.jpg/m/800x600/smart/filters:quality(80)'),
  story2:   p('/8256x5504/1354834e4c/terrace_pdr_2025.jpg/m/800x600/smart/filters:quality(80)'),
  story3:   p('/3696x5544/49d1c2a8c3/luca_people_hilda.jpg/m/800x600/smart/filters:quality(80)'),
};

const SLIDES = [
  { id:'dining',  tag:'MICHELIN STAR · CLERKENWELL',      title:'A Modern Italian',        subtitle:'The heart of Clerkenwell',      href:'/about',                 bg:IMGS.hero1 },
  { id:'pass',    tag:'SCALLOPS · VENISON · TART',        title:'From the Pass',           subtitle:'The arrival of Spring',         href:'/stories/from-the-pass', bg:IMGS.hero2 },
  { id:'private', tag:'TERRACE',                          title:'Private Dining',          subtitle:'Together in comfort and ease',  href:'/private-dining',        bg:IMGS.hero3 },
  { id:'careers', tag:'CAREERS',                          title:'Life at Luna',            subtitle:'Join our team',                 href:'/careers',               bg:IMGS.hero4 },
  { id:'gifting', tag:'GIFTING',                          title:'From our table to yours', subtitle:'Shop our collection',           href:'/shop',                  bg:IMGS.hero5 },
];

const NAV_EXPLORE = [
  { label:'A Modern Italian',        href:'/about' },
  { label:'Tales from Little Italy', href:'/stories' },
  { label:'Careers',                 href:'/careers' },
  { label:'Shop',                    href:'/shop' },
];

const NAV_MENUS = [
  { label:'A La Carte', href:`${CDN}/x/2bd0f9b4da/alc_180526.pdf` },
  { label:'Bar Lunch',  href:`${CDN}/x/012d123ffc/210526_barlunch.pdf` },
  { label:'Desserts',   href:`${CDN}/x/5b43c951d1/210526_dessert.pdf` },
  { label:'Drinks',     href:`${CDN}/x/1a6edc0223/drinks_180526.pdf` },
  { label:'Wine',       href:`${CDN}/x/2254d37111/winelist_080526.pdf` },
];

/* ── NAVBAR ── */
function Navbar({ onReserve }: { onReserve: () => void }) {
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [menusOpen,   setMenusOpen]   = useState(false);
  const [scrolled,    setScrolled]    = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const lnk: React.CSSProperties = {
    fontFamily:'var(--font-sans)', fontSize:'0.62rem', letterSpacing:'0.16em',
    fontWeight:'400', color:'white', textDecoration:'none',
    textTransform:'uppercase' as const, background:'none', border:'none',
    cursor:'pointer', padding:0, transition:'opacity 0.2s',
  };

  const dropInner: React.CSSProperties = {
    background:'var(--color-primary-dark)', minWidth:'210px',
    boxShadow:'0 8px 32px rgba(0,0,0,0.25)',
  };

  return (
    <>
      <header style={{
        position:'fixed', inset:'0 0 auto 0', zIndex:100, height:'68px',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0 clamp(1.5rem,4.5vw,3.5rem)',
        background: scrolled || menuOpen ? 'var(--color-primary-dark)'
          : 'linear-gradient(to bottom,rgba(0,0,0,0.4) 0%,transparent 100%)',
        transition:'background 0.45s ease',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:'2.75rem' }}>
          {/* Hamburger mobile only */}
          <button onClick={() => setMenuOpen(v => !v)} aria-label="Menu" className="hamburger-btn"
            style={{ background:'none', border:'none', cursor:'pointer', padding:'6px 2px', display:'flex', flexDirection:'column', gap:'5px' }}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                display:'block', width:'20px', height:'1px', background:'white',
                transformOrigin:'center', transition:'transform 0.32s ease, opacity 0.32s ease',
                transform: menuOpen ? i===0 ? 'translateY(6px) rotate(45deg)' : i===2 ? 'translateY(-6px) rotate(-45deg)' : 'scaleX(0)' : 'none',
                opacity: menuOpen && i===1 ? 0 : 1,
              }} />
            ))}
          </button>

          <nav className="desk-nav" style={{ display:'flex', gap:'2.25rem', alignItems:'center' }}>
            {/* EXPLORE — wrapper covers button + gap + panel so mouseLeave never fires mid-travel */}
            <div style={{ position:'relative' }}
              onMouseEnter={() => setExploreOpen(true)}
              onMouseLeave={() => setExploreOpen(false)}>
              <button style={lnk} onMouseEnter={e=>(e.currentTarget.style.opacity='0.55')} onMouseLeave={e=>(e.currentTarget.style.opacity='1')}>Explore</button>
              <div style={{
                position:'absolute', top:'100%', left:'-1.5rem',
                paddingTop:'16px',              /* invisible bridge fills the gap */
                opacity: exploreOpen ? 1 : 0,
                pointerEvents: exploreOpen ? 'auto' : 'none',
                transition:'opacity 0.18s ease', zIndex:200,
              }}>
                <div style={dropInner}>
                  {NAV_EXPLORE.map(item => (
                    <a key={item.label} href={item.href} style={{ ...lnk, display:'block', padding:'0.85rem 1.6rem', fontSize:'0.58rem', borderBottom:'1px solid rgba(255,255,255,0.07)' }}
                      onMouseEnter={e=>(e.currentTarget.style.opacity='0.55')} onMouseLeave={e=>(e.currentTarget.style.opacity='1')}>
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* MENUS */}
            <div style={{ position:'relative' }}
              onMouseEnter={() => setMenusOpen(true)}
              onMouseLeave={() => setMenusOpen(false)}>
              <button style={lnk} onMouseEnter={e=>(e.currentTarget.style.opacity='0.55')} onMouseLeave={e=>(e.currentTarget.style.opacity='1')}>Menus</button>
              <div style={{
                position:'absolute', top:'100%', left:'-1.5rem',
                paddingTop:'16px',
                opacity: menusOpen ? 1 : 0,
                pointerEvents: menusOpen ? 'auto' : 'none',
                transition:'opacity 0.18s ease', zIndex:200,
              }}>
                <div style={dropInner}>
                  {NAV_MENUS.map(item => (
                    <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                      style={{ ...lnk, display:'block', padding:'0.85rem 1.6rem', fontSize:'0.58rem', borderBottom:'1px solid rgba(255,255,255,0.07)' }}
                      onMouseEnter={e=>(e.currentTarget.style.opacity='0.55')} onMouseLeave={e=>(e.currentTarget.style.opacity='1')}>
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a href="/private-dining" style={lnk} onMouseEnter={e=>(e.currentTarget.style.opacity='0.55')} onMouseLeave={e=>(e.currentTarget.style.opacity='1')}>Private Dining</a>
          </nav>
        </div>

        <a href="/" style={{ fontFamily:'var(--font-brand)', fontSize:'clamp(1.55rem,2.4vw,2.2rem)', fontWeight:'700', color:'white', textDecoration:'none', letterSpacing:'0.01em', position:'absolute', left:'50%', transform:'translateX(-50%)', whiteSpace:'nowrap' }}>Luna</a>

        <div style={{ display:'flex', alignItems:'center', gap:'1.75rem' }}>
          <button onClick={onReserve} className="desk-nav" style={{ ...lnk, opacity:0.7 }}
            onMouseEnter={e=>(e.currentTarget.style.opacity='1')} onMouseLeave={e=>(e.currentTarget.style.opacity='0.7')}>
            Reservations
          </button>
          <button onClick={onReserve} style={{ fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.14em', textTransform:'uppercase', color:'white', background:'none', border:'1px solid rgba(255,255,255,0.5)', padding:'0.55rem 1.4rem', cursor:'pointer', transition:'border-color 0.2s,background 0.2s' }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor='white'; e.currentTarget.style.background='rgba(255,255,255,0.07)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(255,255,255,0.5)'; e.currentTarget.style.background='none'; }}>
            Book
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div className="mobile-menu" style={{ position:'fixed', inset:0, zIndex:90, background:'var(--color-primary-dark)', transform: menuOpen?'translateX(0)':'translateX(-100%)', transition:'transform 0.55s cubic-bezier(0.77,0,0.175,1)', display:'flex', flexDirection:'column', justifyContent:'center', padding:'5rem 2.5rem', overflowY:'auto' }}>
        <div style={{ marginBottom:'2rem' }}>
          <p style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.56rem', letterSpacing:'0.22em', textTransform:'uppercase', marginBottom:'1.25rem' }}>Explore</p>
          {NAV_EXPLORE.map((item,i) => (
            <a key={item.label} href={item.href} onClick={()=>setMenuOpen(false)} style={{ display:'block', fontFamily:'var(--font-heading)', fontSize:'clamp(1.6rem,5vw,2.2rem)', fontWeight:'300', color:'white', textDecoration:'none', lineHeight:'1.35', marginBottom:'0.1rem', opacity:menuOpen?1:0, transform:menuOpen?'translateX(0)':'translateX(-28px)', transition:`opacity 0.45s ease ${0.07+i*0.07}s,transform 0.45s ease ${0.07+i*0.07}s` }}>
              {item.label}
            </a>
          ))}
        </div>
        <div style={{ marginBottom:'2rem' }}>
          <p style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.56rem', letterSpacing:'0.22em', textTransform:'uppercase', marginBottom:'1.25rem' }}>Menus</p>
          {NAV_MENUS.map((item,i) => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" onClick={()=>setMenuOpen(false)} style={{ display:'block', fontFamily:'var(--font-heading)', fontSize:'clamp(1rem,3vw,1.4rem)', fontWeight:'300', color:'rgba(255,255,255,0.55)', textDecoration:'none', lineHeight:'1.5', opacity:menuOpen?1:0, transform:menuOpen?'translateX(0)':'translateX(-28px)', transition:`opacity 0.45s ease ${0.32+i*0.06}s,transform 0.45s ease ${0.32+i*0.06}s` }}>
              {item.label}
            </a>
          ))}
        </div>
        <a href="/private-dining" onClick={()=>setMenuOpen(false)} style={{ fontFamily:'var(--font-sans)', fontSize:'0.6rem', letterSpacing:'0.18em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', textDecoration:'none', marginBottom:'3rem' }}>Private Dining</a>
        <div style={{ display:'flex', gap:'2rem' }}>
          {['Instagram','Vimeo'].map(s => (
            <a key={s} href={s==='Instagram'?'https://www.instagram.com/luca.restaurant':'https://vimeo.com/user210556534'} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily:'var(--font-sans)', fontSize:'0.56rem', letterSpacing:'0.16em', textTransform:'uppercase', color:'rgba(255,255,255,0.3)', textDecoration:'none' }}>{s}</a>
          ))}
        </div>
      </div>

      <style>{`
        .desk-nav{display:flex !important} .hamburger-btn{display:none !important} .mobile-menu{display:none !important}
        @media(max-width:820px){.desk-nav{display:none !important}.hamburger-btn{display:flex !important}.mobile-menu{display:flex !important}}
      `}</style>
    </>
  );
}

/* ── HERO SLIDER ── */
function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [textKey, setTextKey] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>|null>(null);

  const goTo = useCallback((idx:number) => {
    if (idx===current) return;
    setCurrent(idx); setTextKey(k=>k+1);
  },[current]);

  useEffect(() => {
    timer.current = setTimeout(()=>goTo((current+1)%SLIDES.length),6800);
    return ()=>{ if(timer.current) clearTimeout(timer.current); };
  },[current,goTo]);

  return (
    <section style={{ position:'relative', width:'100%', height:'100svh', minHeight:'560px', overflow:'hidden', background:'#1a2618' }}>
      {SLIDES.map((s,i) => (
        <div key={s.id} style={{ position:'absolute', inset:0, backgroundImage:`url(${s.bg})`, backgroundSize:'cover', backgroundPosition:'center', opacity:i===current?1:0, transform:i===current?'scale(1.04)':'scale(1)', transition:i===current?'opacity 1.1s ease,transform 8s ease':'opacity 1.1s ease' }} />
      ))}
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(160deg,rgba(0,0,0,0.05) 0%,rgba(0,0,0,0.08) 40%,rgba(0,0,0,0.6) 100%)', zIndex:1 }} />
      <a key={textKey} href={SLIDES[current].href} style={{ position:'absolute', bottom:'clamp(4.5rem,10vh,7rem)', left:'clamp(1.5rem,5vw,4.5rem)', zIndex:2, textDecoration:'none', animation:'slideIn 0.85s cubic-bezier(0.22,1,0.36,1) both' }}>
        <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.6rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.6)', marginBottom:'0.7rem' }}>{SLIDES[current].tag}</p>
        <h2 style={{ fontFamily:'var(--font-heading)', fontSize:'clamp(2.8rem,8vw,6.5rem)', fontWeight:'300', color:'white', lineHeight:'0.95', letterSpacing:'-0.03em', marginBottom:'0.7rem' }}>{SLIDES[current].title}</h2>
        <p style={{ fontFamily:'var(--font-sans)', fontSize:'clamp(0.75rem,1.5vw,0.9rem)', fontWeight:'300', color:'rgba(255,255,255,0.62)', letterSpacing:'0.06em' }}>{SLIDES[current].subtitle}</p>
      </a>
      <div style={{ position:'absolute', bottom:'clamp(1.75rem,3.5vh,2.75rem)', left:'50%', transform:'translateX(-50%)', zIndex:2, display:'flex', gap:'0.55rem', alignItems:'center' }}>
        {SLIDES.map((_,i) => (
          <button key={i} onClick={()=>goTo(i)} aria-label={`Slide ${i+1}`} style={{ width:i===current?'30px':'6px', height:'2px', borderRadius:'1px', background:i===current?'white':'rgba(255,255,255,0.3)', border:'none', cursor:'pointer', padding:0, transition:'width 0.4s ease,background 0.4s ease' }} />
        ))}
      </div>
      <div style={{ position:'absolute', right:'clamp(1.25rem,2.5vw,2.25rem)', bottom:'clamp(1.75rem,3.5vh,2.75rem)', zIndex:2, display:'flex', flexDirection:'column', alignItems:'center', gap:'0.5rem' }}>
        <span style={{ fontFamily:'var(--font-sans)', fontSize:'0.5rem', letterSpacing:'0.14em', textTransform:'uppercase', color:'rgba(255,255,255,0.38)', writingMode:'vertical-rl' }}>Scroll</span>
        <span style={{ width:'1px', height:'48px', display:'block', background:'linear-gradient(to bottom,rgba(255,255,255,0.5),rgba(255,255,255,0))', animation:'scrollDrop 2.4s ease-in-out infinite' }} />
      </div>
      <style>{`
        @keyframes slideIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        @keyframes scrollDrop{0%{transform:scaleY(0) translateY(-100%);opacity:0}30%{transform:scaleY(1) translateY(0);opacity:1}70%{transform:scaleY(1) translateY(0);opacity:1}100%{transform:scaleY(0) translateY(100%);opacity:0}}
      `}</style>
    </section>
  );
}

/* ── INTRO ── */
function Intro() {
  return (
    <section className="intro-section" style={{ background:'var(--color-background-secondary)', padding:'clamp(4rem,10vh,7rem) clamp(1.5rem,8vw,8rem)' }}>
      <div style={{ maxWidth:'900px' }}>
        <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.6rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'var(--color-primary)', marginBottom:'1.5rem' }}>Michelin Star · Clerkenwell, London</p>
        <h2 style={{ fontFamily:'var(--font-heading)', fontSize:'clamp(2.2rem,5vw,4rem)', fontWeight:'300', color:'var(--color-primary-dark)', lineHeight:'1.15', letterSpacing:'-0.02em', marginBottom:'2rem' }}>
          Elevated Italian cuisine rooted in<br />the finest British ingredients.
        </h2>
        <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.9rem', fontWeight:'300', color:'var(--color-text-secondary)', lineHeight:'1.9', letterSpacing:'0.02em', maxWidth:'600px', marginBottom:'2.5rem' }}>
          Luna is a modern Italian restaurant in the heart of Clerkenwell. Our kitchen celebrates the seasons — drawing on Italy's rich culinary heritage while championing exceptional British produce. Every plate is a conversation between two great food cultures.
        </p>
        <a href="/about" style={{ fontFamily:'var(--font-sans)', fontSize:'0.6rem', letterSpacing:'0.18em', textTransform:'uppercase', color:'var(--color-primary-dark)', textDecoration:'none', borderBottom:'1px solid var(--color-primary-dark)', paddingBottom:'0.2rem', transition:'opacity 0.2s' }}
          onMouseEnter={e=>(e.currentTarget.style.opacity='0.55')} onMouseLeave={e=>(e.currentTarget.style.opacity='1')}>
          Our Story
        </a>
      </div>
    </section>
  );
}

/* ── SPLIT FEATURE ── */
function SplitFeature({ imgSrc, tag, title, body, href, linkLabel, reverse=false }: {
  imgSrc:string; tag:string; title:string; body:string; href:string; linkLabel:string; reverse?:boolean;
}) {
  return (
    <section style={{ display:'grid', minHeight:'560px' }} className="split-section">
      <div style={{ order:reverse?1:0, position:'relative', overflow:'hidden', minHeight:'420px' }} className="split-img-wrap">
        <div style={{ position:'absolute', inset:0, backgroundImage:`url(${imgSrc})`, backgroundSize:'cover', backgroundPosition:'center', transition:'transform 0.7s ease' }} className="split-img" />
      </div>
      <div style={{ order:reverse?0:1, background:reverse?'var(--color-primary-dark)':'var(--color-background)', display:'flex', flexDirection:'column', justifyContent:'center', padding:'clamp(3rem,6vw,6rem)' }} className="split-text">
        <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.2em', textTransform:'uppercase', color: reverse ? 'rgba(255,255,255,0.45)' : 'var(--color-primary)', marginBottom:'1.25rem' }}>{tag}</p>
        <h3 style={{ fontFamily:'var(--font-heading)', fontSize:'clamp(2rem,4vw,3rem)', fontWeight:'300', color: reverse ? 'white' : 'var(--color-primary-dark)', lineHeight:'1.1', letterSpacing:'-0.02em', marginBottom:'1.5rem' }}>{title}</h3>
        <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.88rem', fontWeight:'300', color: reverse ? 'rgba(255,255,255,0.6)' : 'var(--color-text-secondary)', lineHeight:'1.85', letterSpacing:'0.02em', marginBottom:'2.5rem' }}>{body}</p>
        <a href={href} style={{ fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.18em', textTransform:'uppercase', color: reverse ? 'rgba(255,255,255,0.8)' : 'var(--color-primary-dark)', textDecoration:'none', borderBottom: reverse ? '1px solid rgba(255,255,255,0.35)' : '1px solid var(--color-primary-dark)', paddingBottom:'0.2rem', width:'fit-content', transition:'opacity 0.2s' }}
          onMouseEnter={e=>(e.currentTarget.style.opacity='0.5')} onMouseLeave={e=>(e.currentTarget.style.opacity='1')}>
          {linkLabel}
        </a>
      </div>
      <style>{`.split-section{grid-template-columns:1fr 1fr}.split-img:hover{transform:scale(1.04)}@media(max-width:768px){.split-section{grid-template-columns:1fr !important}.split-section>div{order:unset !important}}`}</style>
    </section>
  );
}

/* ── AWARD STRIP ── */
function AwardStrip() {
  const awards = [
    { symbol:'✦', label:'Michelin Star',   sub:'Awarded 2023' },
    { symbol:'◈', label:'Sunday Times',    sub:'Top 100 Restaurants' },
    { symbol:'◇', label:'Time Out London', sub:'Best Italian' },
    { symbol:'✦', label:'Hardens Guide',   sub:'Exceptional Rating' },
  ];
  return (
    <section style={{ background:'var(--color-primary-dark)', padding:'clamp(2.5rem,5vh,4rem) clamp(1.5rem,6vw,5rem)' }}>
      <div style={{ display:'grid', gap:'2rem', textAlign:'center' }} className="awards-grid">
        {awards.map((a,i) => (
          <div key={i} style={{ borderLeft:i>0?'1px solid rgba(255,255,255,0.1)':'none', paddingLeft:i>0?'2rem':0 }} className="award-item">
            <p style={{ fontFamily:'var(--font-heading)', fontSize:'1.5rem', color:'rgba(255,255,255,0.4)', marginBottom:'0.75rem' }}>{a.symbol}</p>
            <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.62rem', letterSpacing:'0.14em', textTransform:'uppercase', color:'white', marginBottom:'0.3rem' }}>{a.label}</p>
            <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.08em', color:'rgba(255,255,255,0.35)', textTransform:'uppercase' }}>{a.sub}</p>
          </div>
        ))}
      </div>
      <style>{`.awards-grid{grid-template-columns:repeat(4,1fr)}@media(max-width:600px){.awards-grid{grid-template-columns:repeat(2,1fr)}}`}</style>
    </section>
  );
}

/* ── STORIES GRID ── */
function StoriesGrid() {
  const stories = [
    { tag:'FROM THE PASS',  title:'Savouring Late Spring', href:'/stories/from-the-pass', img:IMGS.story1 },
    { tag:'PRIVATE DINING', title:'Together in comfort',   href:'/private-dining',        img:IMGS.story2 },
    { tag:'CAREERS',        title:'Life at Luna',          href:'/careers',               img:IMGS.story3 },
  ];
  return (
    <section className="stories-section" style={{ background:'var(--color-background-secondary)', padding:'clamp(3rem,8vh,6rem) clamp(1.5rem,6vw,5rem)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:'2.5rem', flexWrap:'wrap', gap:'1rem' }}>
        <div>
          <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'var(--color-primary)', marginBottom:'0.5rem' }}>Tales from Little Italy</p>
          <h2 style={{ fontFamily:'var(--font-heading)', fontSize:'clamp(1.8rem,3.5vw,2.8rem)', fontWeight:'300', color:'var(--color-primary-dark)', letterSpacing:'-0.02em' }}>Stories & Journal</h2>
        </div>
        <a href="/stories" style={{ fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.18em', textTransform:'uppercase', color:'var(--color-text-tertiary)', textDecoration:'none', borderBottom:'1px solid var(--color-border)', paddingBottom:'0.2rem' }}>View all</a>
      </div>
      <div style={{ display:'grid', gap:'1.5rem' }} className="stories-grid">
        {stories.map(s => (
          <a key={s.title} href={s.href} style={{ textDecoration:'none', display:'block', overflow:'hidden' }}>
            <div style={{ position:'relative', paddingTop:'70%', overflow:'hidden', marginBottom:'1.25rem' }}>
              <div style={{ position:'absolute', inset:0, backgroundImage:`url(${s.img})`, backgroundSize:'cover', backgroundPosition:'center', transition:'transform 0.6s ease' }} className="story-img" />
            </div>
            <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.56rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'var(--color-primary)', marginBottom:'0.4rem' }}>{s.tag}</p>
            <h3 style={{ fontFamily:'var(--font-heading)', fontSize:'1.35rem', fontWeight:'300', color:'var(--color-primary-dark)', letterSpacing:'-0.01em', lineHeight:'1.2' }}>{s.title}</h3>
          </a>
        ))}
      </div>
      <style>{`.stories-grid{grid-template-columns:repeat(3,1fr)}.story-img:hover{transform:scale(1.05)}@media(max-width:768px){.stories-grid{grid-template-columns:1fr !important}}@media(min-width:481px) and (max-width:768px){.stories-grid{grid-template-columns:repeat(2,1fr) !important}}`}</style>
    </section>
  );
}

/* ── QUOTE ── */
function Quote() {
  return (
    <section className="quote-section" style={{ background:'var(--color-background)', padding:'clamp(4rem,10vh,7rem) clamp(1.5rem,10vw,12rem)', textAlign:'center', borderTop:'1px solid var(--color-border)', borderBottom:'1px solid var(--color-border)' }}>
      <p style={{ fontFamily:'var(--font-heading)', fontSize:'clamp(1.5rem,3.5vw,2.6rem)', fontWeight:'300', color:'var(--color-primary-dark)', lineHeight:'1.4', fontStyle:'italic', letterSpacing:'-0.01em', marginBottom:'1.5rem' }}>
        "One of London's finest Italian restaurants — the cooking is technically brilliant and deeply pleasurable."
      </p>
      <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.6rem', letterSpacing:'0.18em', textTransform:'uppercase', color:'var(--color-text-tertiary)' }}>The Sunday Times</p>
    </section>
  );
}

/* ── PRIVATE DINING BANNER ── */
function PrivateDiningBanner() {
  return (
    <section style={{ position:'relative', minHeight:'420px', overflow:'hidden', display:'flex', alignItems:'center' }}>
      <div style={{ position:'absolute', inset:0, backgroundImage:`url(${IMGS.banner})`, backgroundSize:'cover', backgroundPosition:'center 40%' }} />
      <div style={{ position:'absolute', inset:0, background:'rgba(20,30,18,0.72)' }} />
      <div style={{ position:'relative', zIndex:1, padding:'clamp(3rem,8vw,7rem)', maxWidth:'640px' }}>
        <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', marginBottom:'1.25rem' }}>Private Dining & Events</p>
        <h2 style={{ fontFamily:'var(--font-heading)', fontSize:'clamp(2rem,5vw,3.8rem)', fontWeight:'300', color:'white', lineHeight:'1.1', letterSpacing:'-0.02em', marginBottom:'1.5rem' }}>Together in comfort and ease</h2>
        <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.88rem', fontWeight:'300', color:'rgba(255,255,255,0.6)', lineHeight:'1.85', letterSpacing:'0.02em', marginBottom:'2.5rem' }}>
          Our three private dining rooms offer understated elegance and seclusion, with Michelin Star cooking and a warmth of service that makes every occasion feel extraordinary.
        </p>
        <a href="/private-dining" style={{ display:'inline-block', fontFamily:'var(--font-sans)', fontSize:'0.6rem', letterSpacing:'0.18em', textTransform:'uppercase', color:'white', border:'1px solid rgba(255,255,255,0.6)', padding:'0.85rem 2.25rem', textDecoration:'none', transition:'background 0.25s,border-color 0.25s' }}
          onMouseEnter={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor='white'; }}
          onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.borderColor='rgba(255,255,255,0.6)'; }}>
          Enquire Now
        </a>
      </div>
    </section>
  );
}

/* ── FOOTER — 4 columns ── */
function Footer({ onReserve }: { onReserve: () => void }) {
  const [done,  setDone]  = useState(false);
  const [first, setFirst] = useState('');
  const [last,  setLast]  = useState('');
  const [email, setEmail] = useState('');

  const lbl: React.CSSProperties = { fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.18em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', marginBottom:'1.1rem' };
  const txt: React.CSSProperties = { fontFamily:'var(--font-sans)', fontSize:'0.82rem', fontWeight:'300', color:'rgba(255,255,255,0.65)', lineHeight:'1.85', letterSpacing:'0.015em' };
  const it:  React.CSSProperties = { ...txt, fontStyle:'italic', color:'rgba(255,255,255,0.38)', marginBottom:'0.1rem' };
  const inp: React.CSSProperties = { fontFamily:'var(--font-sans)', fontSize:'0.82rem', fontWeight:'300', background:'transparent', border:'none', borderBottom:'1px solid rgba(255,255,255,0.15)', color:'rgba(255,255,255,0.7)', padding:'0.65rem 0', outline:'none', width:'100%', letterSpacing:'0.02em' };

  return (
    <footer style={{ background:'var(--color-primary-dark)' }}>
      <div className="footer-grid" style={{ padding:'clamp(3rem,6vh,5rem) clamp(1.5rem,5vw,4.5rem)', display:'grid', gap:'clamp(2rem,4vw,3.5rem)', borderBottom:'1px solid rgba(255,255,255,0.08)' }}>

        <div>
          <p style={lbl}>Opening Times</p>
          <p style={it}>Lunch + Dinner</p>
          <p style={txt}>Monday – Saturday</p>
          <p style={txt}>12pm – 2pm and 5.30pm – 10pm</p>
          <p style={{ ...txt, marginTop:'0.5rem' }}>Bar open from 12pm</p>
        </div>

        <div>
          <p style={lbl}>Contact</p>
          <p style={it}>Address</p>
          <p style={txt}>88 St John St, Clerkenwell,</p>
          <p style={txt}>London EC1M 4EH</p>
          <p style={{ ...it, marginTop:'0.9rem' }}>Telephone</p>
          <a href="tel:+442038593000" style={{ ...txt, textDecoration:'none', display:'block', marginBottom:'0.75rem' }}>+44 (0)20 3859 3000</a>
          <p style={{ ...txt, fontSize:'0.72rem', color:'rgba(255,255,255,0.3)', lineHeight:'1.7' }}>Wheelchair accessible. Corkage £50 per bottle, max two.</p>
        </div>

        <div>
          <p style={lbl}>Reservations</p>
          <p style={txt}>Office open Mon – Fri</p>
          <p style={txt}>10am – 5pm</p>
          <a href="mailto:reservations@luna.restaurant" style={{ ...txt, display:'block', marginTop:'0.75rem', marginBottom:'1.75rem', textDecoration:'none', borderBottom:'1px solid rgba(255,255,255,0.15)', paddingBottom:'0.05rem', width:'fit-content' }}>reservations@luna.restaurant</a>
          <button onClick={onReserve} style={{ fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.16em', textTransform:'uppercase', color:'white', background:'none', border:'1px solid rgba(255,255,255,0.4)', padding:'0.75rem 1.5rem', cursor:'pointer', width:'fit-content', transition:'border-color 0.2s,background 0.2s' }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor='white'; e.currentTarget.style.background='rgba(255,255,255,0.07)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(255,255,255,0.4)'; e.currentTarget.style.background='none'; }}>
            Reservations
          </button>
        </div>

        <div>
          <p style={lbl}>Our Newsletter</p>
          <p style={{ ...txt, marginBottom:'1.5rem' }}>Sign up to stay in touch</p>
          {done ? (
            <p style={{ fontFamily:'var(--font-heading)', fontSize:'1.2rem', fontWeight:'300', color:'rgba(255,255,255,0.55)', fontStyle:'italic' }}>Thank you.</p>
          ) : (
            <div style={{ display:'flex', flexDirection:'column' }}>
              <input type="text"  placeholder="First name" value={first} onChange={e=>setFirst(e.target.value)} style={inp} />
              <input type="text"  placeholder="Last name"  value={last}  onChange={e=>setLast(e.target.value)}  style={inp} />
              <input type="email" placeholder="Email"      value={email} onChange={e=>setEmail(e.target.value)} style={{ ...inp, marginBottom:'1.25rem' }} />
              <button onClick={()=>email&&setDone(true)} style={{ fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.16em', textTransform:'uppercase', color:'white', background:'none', border:'1px solid rgba(255,255,255,0.4)', padding:'0.75rem 1.5rem', cursor:'pointer', width:'fit-content', transition:'border-color 0.2s,background 0.2s' }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor='white'; e.currentTarget.style.background='rgba(255,255,255,0.07)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(255,255,255,0.4)'; e.currentTarget.style.background='none'; }}>
                Submit
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="footer-bottom" style={{ padding:'1.1rem clamp(1.5rem,5vw,4.5rem)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'0.75rem' }}>
        <div style={{ display:'flex', flexWrap:'wrap', gap:'0', alignItems:'center' }}>
          {['©2026 All rights reserved','Privacy Policy'].map((t,i) => (
            <span key={i} style={{ fontFamily:'var(--font-sans)', fontSize:'0.55rem', letterSpacing:'0.07em', color:'rgba(255,255,255,0.22)' }}>
              {i>0 && <span style={{ margin:'0 1rem', color:'rgba(255,255,255,0.1)' }}>/</span>}
              {t}
            </span>
          ))}
        </div>
        <div style={{ display:'flex', gap:'1.25rem', alignItems:'center' }}>
          <a href="https://www.instagram.com/luca.restaurant" target="_blank" rel="noopener noreferrer" style={{ color:'rgba(255,255,255,0.35)', textDecoration:'none', transition:'color 0.2s' }} onMouseEnter={e=>(e.currentTarget.style.color='white')} onMouseLeave={e=>(e.currentTarget.style.color='rgba(255,255,255,0.35)')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://vimeo.com/user210556534" target="_blank" rel="noopener noreferrer" style={{ color:'rgba(255,255,255,0.35)', textDecoration:'none', transition:'color 0.2s' }} onMouseEnter={e=>(e.currentTarget.style.color='white')} onMouseLeave={e=>(e.currentTarget.style.color='rgba(255,255,255,0.35)')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 7.42c-.09 2.01-1.5 4.76-4.2 8.26C15 19.38 12.67 21 10.67 21c-1.27 0-2.35-1.18-3.23-3.53L6.05 12.9C5.42 10.55 4.75 9.38 4.03 9.38c-.16 0-.71.33-1.66.98L1 9.05c1.05-.92 2.08-1.85 3.1-2.77 1.4-1.21 2.45-1.85 3.15-1.91 1.65-.16 2.67.97 3.05 3.39.41 2.6.7 4.22.85 4.85.47 2.15.99 3.22 1.56 3.22.44 0 1.1-.7 1.98-2.09.88-1.4 1.35-2.46 1.41-3.2.13-1.2-.35-1.81-1.41-1.81-.5 0-1.02.12-1.55.34.88-2.88 2.57-4.28 5.06-4.21 1.85.05 2.72 1.25 2.8 3.55z"/></svg>
          </a>
        </div>
      </div>

      <style>{`
        .footer-grid{grid-template-columns:repeat(4,1fr)}
        @media(max-width:900px){.footer-grid{grid-template-columns:repeat(2,1fr) !important}}
        @media(max-width:500px){.footer-grid{grid-template-columns:1fr !important}}
        input::placeholder{color:rgba(255,255,255,0.28)}
      `}</style>
    </footer>
  );
}

/* ── RESERVATION MODAL ── */
function ReservationModal({ open, onClose }: { open:boolean; onClose:()=>void }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, zIndex:300, background:'rgba(0,0,0,0.6)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', padding:'1.5rem', animation:'fadeIn 0.22s ease' }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'white', maxWidth:'460px', width:'100%', padding:'clamp(2rem,5vw,3.75rem)', animation:'popUp 0.28s ease' }}>
        <h2 style={{ fontFamily:'var(--font-heading)', fontSize:'clamp(2rem,5vw,2.9rem)', fontWeight:'300', color:'var(--color-primary-dark)', marginBottom:'0.5rem', letterSpacing:'-0.02em' }}>Reservations</h2>
        <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.84rem', fontWeight:'300', color:'var(--color-text-secondary)', marginBottom:'2.25rem', lineHeight:'1.75', letterSpacing:'0.02em' }}>
          Office open Mon–Fri, 10am–5pm. Parties up to 6 book online. Larger groups:{' '}
          <a href="tel:+442038593000" style={{ color:'var(--color-primary-dark)', textDecoration:'none', borderBottom:'1px solid var(--color-border)' }}>+44 (0)20 3859 3000</a>
        </p>
        <a href="https://resy.com" target="_blank" rel="noopener noreferrer" style={{ display:'block', textAlign:'center', fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.16em', textTransform:'uppercase', color:'white', background:'var(--color-primary-dark)', padding:'1.15rem', textDecoration:'none', marginBottom:'0.75rem', transition:'background 0.22s' }}
          onMouseEnter={e=>(e.currentTarget.style.background='var(--color-primary)')} onMouseLeave={e=>(e.currentTarget.style.background='var(--color-primary-dark)')}>
          Book a Table
        </a>
        <a href="mailto:reservations@luna.restaurant" style={{ display:'block', textAlign:'center', fontFamily:'var(--font-sans)', fontSize:'0.58rem', letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--color-text-secondary)', textDecoration:'none', padding:'0.75rem', border:'1px solid var(--color-border)', marginBottom:'0.75rem' }}>Email Us</a>
        <button onClick={onClose} style={{ display:'block', width:'100%', textAlign:'center', fontFamily:'var(--font-sans)', fontSize:'0.56rem', letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--color-text-tertiary)', background:'none', border:'none', padding:'0.6rem', cursor:'pointer' }}>Close</button>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes popUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}

/* ── ROOT ── */
export default function Home() {
  const [reserveOpen, setReserveOpen] = useState(false);
  return (
    <>
      <Navbar onReserve={() => setReserveOpen(true)} />
      {/* Global responsive styles */}
      <style>{`
        /* ── DESKTOP (default, >1024px) ── already handled by clamp() values */

        /* ── TABLET (481px – 820px) ── */
        @media (max-width: 820px) {
          /* Intro */
          .intro-section { padding: 3rem 2rem !important; }

          /* Split sections — stack vertically */
          .split-section { grid-template-columns: 1fr !important; }
          .split-section > div { order: unset !important; }
          .split-img-wrap { min-height: 300px !important; padding-top: 60% !important; }

          /* Awards — 2 columns on tablet */
          .awards-grid { grid-template-columns: repeat(2,1fr) !important; }
          .award-item:nth-child(3) { border-left: none !important; padding-left: 0 !important; }

          /* Stories — 2 columns on tablet */
          .stories-grid { grid-template-columns: repeat(2,1fr) !important; }

          /* Quote — less padding */
          .quote-section { padding: 3rem 2rem !important; }

          /* Banner — full width padding */
          .banner-section { padding: 3rem 2rem !important; }

          /* Footer — 2 columns */
          .footer-grid { grid-template-columns: repeat(2,1fr) !important; }
        }

        /* ── MOBILE / iPhone (≤480px) ── */
        @media (max-width: 480px) {
          /* Intro */
          .intro-section { padding: 2.5rem 1.25rem !important; }
          .intro-section h2 { font-size: 1.9rem !important; }

          /* Split — single column, image shorter */
          .split-img-wrap { min-height: 240px !important; }
          .split-text { padding: 2rem 1.25rem !important; }

          /* Awards — 2 cols, no borders */
          .awards-grid { grid-template-columns: repeat(2,1fr) !important; gap: 1.25rem !important; }
          .award-item { border-left: none !important; padding-left: 0 !important; }

          /* Stories — single column */
          .stories-grid { grid-template-columns: 1fr !important; }
          .stories-section { padding: 2.5rem 1.25rem !important; }

          /* Quote */
          .quote-section { padding: 2.5rem 1.25rem !important; }

          /* Banner */
          .banner-content { padding: 2.5rem 1.25rem !important; max-width: 100% !important; }

          /* Footer — single column */
          .footer-grid { grid-template-columns: 1fr !important; }
          .footer-main { padding: 2.5rem 1.25rem !important; }
          .footer-bottom { padding: 1rem 1.25rem !important; flex-direction: column !important; align-items: flex-start !important; gap: 0.75rem !important; }

          /* Newsletter inputs full width */
          .nl-grid { grid-template-columns: 1fr !important; }

          /* Hero text */
          .hero-text { left: 1.25rem !important; bottom: 5rem !important; }
        }

        /* ── Safe area for iPhone notch / home bar ── */
        @supports (padding: max(0px)) {
          .footer-bottom {
            padding-bottom: max(1rem, env(safe-area-inset-bottom)) !important;
          }
        }
      `}</style>
      <main>
        <HeroSlider />
        <Intro />
        <SplitFeature
          imgSrc={IMGS.fromPass}
          tag="Seasonal Menu · Spring 2026"
          title="From the Pass"
          body="Our kitchen celebrates the very best of the season. Head Chef Robert Chambers and his team craft dishes that honour Italian tradition while championing exceptional British produce — from Orkney scallops to Cornish halibut."
          href="/stories/from-the-pass"
          linkLabel="Read the story"
        />
        <AwardStrip />
        <div style={{ height: '3px', background: 'var(--color-background-secondary)' }} />
        <SplitFeature
          imgSrc={IMGS.terrace}
          tag="Private Dining"
          title="Together in comfort and ease"
          body="Three intimate private dining rooms — The Garden Room, The Terrace, and The Pasta Room — each designed for seclusion and warmth. Michelin Star cooking, a curated wine list, and service that makes every occasion feel like home."
          href="/private-dining"
          linkLabel="Explore private dining"
          reverse
        />
        <StoriesGrid />
        <Quote />
        <PrivateDiningBanner />
      </main>
      <Footer onReserve={() => setReserveOpen(true)} />
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </>
  );
}
