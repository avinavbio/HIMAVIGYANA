import { useState } from 'react'
import { Atom, BookOpen, ChevronRight, CircleHelp, Compass, GraduationCap, Landmark, MonitorSmartphone, ShieldCheck, Sparkles, Users, X } from 'lucide-react'

type Pathway = 'MSc Year 1' | 'MSc Year 2' | 'MSc Year 3 / equivalent' | 'PhD researcher' | 'Faculty / Professor' | 'Student or researcher from another institution' | 'Independent researcher / guest'
type Affiliation = 'CUHP' | 'Another institution' | 'Independent' | 'Prefer not to say'
type House = 'ANVIKSHA' | 'SUTRIX' | 'MANOVIA' | 'TATTVARA' | 'DRAVYA' | 'YANTRIKA' | 'Guest / unassigned'

const pathways: {name: Pathway; detail: string}[] = [
  {name:'MSc Year 1',detail:'Foundations, guided exploration and scientific vocabulary'},
  {name:'MSc Year 2',detail:'Applied methods, interpretation and interdisciplinary work'},
  {name:'MSc Year 3 / equivalent',detail:'Independent project thinking and research synthesis'},
  {name:'PhD researcher',detail:'Critical appraisal, reproducibility and advanced research design'},
  {name:'Faculty / Professor',detail:'Mentorship, peer review and optional challenge authoring'},
  {name:'Student or researcher from another institution',detail:'Join cross-institution teams without claiming CUHP affiliation'},
  {name:'Independent researcher / guest',detail:'Open learning and public campaign participation'}
]
const houses: {name:House; field:string; color:string}[] = [
  {name:'ANVIKSHA',field:'Structural bioinformatics',color:'#8cb8df'},
  {name:'SUTRIX',field:'Protein engineering',color:'#d9b66d'},
  {name:'MANOVIA',field:'Neuroscience',color:'#b5a0dc'},
  {name:'TATTVARA',field:'Systems biology',color:'#9ac9a6'},
  {name:'DRAVYA',field:'Molecular biology & drug discovery',color:'#d99a91'},
  {name:'YANTRIKA',field:'Computational bioinformatics',color:'#83c8c9'},
  {name:'Guest / unassigned',field:'Join without selecting a house',color:'#aab4c0'}
]

export default function App() {
  const [step,setStep] = useState(0)
  const [name,setName] = useState('')
  const [pathway,setPathway] = useState<Pathway>('MSc Year 1')
  const [affiliation,setAffiliation] = useState<Affiliation>('Prefer not to say')
  const [institution,setInstitution] = useState('')
  const [house,setHouse] = useState<House>('Guest / unassigned')
  const [publicProfile,setPublicProfile] = useState(false)
  const [saved,setSaved] = useState(false)
  const [showHelp,setShowHelp] = useState(false)

  const selected = pathways.find(p=>p.name===pathway)!
  const chosenHouse = houses.find(h=>h.name===house)!
  const next = () => setStep(s=>Math.min(2,s+1))
  const back = () => setStep(s=>Math.max(0,s-1))
  const saveProfile = () => {
    const profile = {displayName:name.trim() || 'Research Explorer', pathway, affiliation, institution:affiliation==='Another institution'?institution.trim():'', house, publicProfile, profileVersion:1}
    localStorage.setItem('himavigyana-player-profile',JSON.stringify(profile))
    setSaved(true)
  }

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" aria-label="HIMAVIGYANA home"><span className="brand-mark"><Atom size={21}/></span><span>HIMAVIGYĀNA<small>KNOWLEDGE WITHOUT BOUNDARIES</small></span></a>
      <div className="top-actions"><span className="status"><i/> PRE-ALPHA</span><button className="icon-button" onClick={()=>setShowHelp(true)} aria-label="Help"><CircleHelp size={19}/></button></div>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14}/> RESEARCH ALLIANCE NETWORK</div>
        <h1>Every mind has<br/><em>a place in discovery.</em></h1>
        <p>Create a player profile to enter a shared world of scientific exploration. Your academic pathway guides the learning experience—not your value or your score.</p>
        <div className="hero-points"><span><MonitorSmartphone size={16}/> Phone · Tablet · Laptop</span><span><Users size={16}/> Cross-institution play</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract scientific network illustration">
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="core"><Atom size={56}/></div>
        <span className="node node-a">STRUCTURE</span><span className="node node-b">NEURO</span><span className="node node-c">SYSTEMS</span><span className="node node-d">DATA</span>
      </div>
    </section>

    <section className="onboard">
      <div className="form-head"><div><div className="eyebrow">PLAYER SETUP · STEP {step+1} OF 3</div><h2>{step===0?'Your player identity':step===1?'Your research pathway':'Your research affiliation'}</h2></div><span className="step-count">{String(step+1).padStart(2,'0')} / 03</span></div>
      <div className="progress"><span style={{width:`${(step+1)*33.333}%`}}/></div>

      {step===0 && <div className="form-section">
        <label className="field-label" htmlFor="display-name">DISPLAY NAME <span>Optional</span></label>
        <input id="display-name" value={name} onChange={e=>setName(e.target.value)} placeholder="How should other players see you?" maxLength={40}/>
        <p className="field-note">You can use a nickname. Your legal name is not required.</p>
        <div className="privacy-note"><ShieldCheck size={18}/><span><b>Privacy by design</b>Your profile is private in this prototype. No account or real identity verification is required.</span></div>
      </div>}

      {step===1 && <div className="form-section">
        <p className="intro-note">Choose the pathway that best describes your current learning or research stage. You can change it later.</p>
        <div className="pathway-grid">{pathways.map((p,i)=><button key={p.name} className={pathway===p.name?'path-card selected':'path-card'} onClick={()=>setPathway(p.name)}><span className="path-icon">{i===4?<Landmark size={19}/>:i===5?<Users size={19}/>:i===6?<Compass size={19}/>:<GraduationCap size={19}/>}</span><span className="path-text"><b>{p.name}</b><small>{p.detail}</small></span><span className="radio-dot"/></button>)}</div>
      </div>}

      {step===2 && <div className="form-section">
        <label className="field-label" htmlFor="affiliation">REAL-WORLD AFFILIATION</label>
        <select id="affiliation" value={affiliation} onChange={e=>setAffiliation(e.target.value as Affiliation)}><option>Prefer not to say</option><option>CUHP</option><option>Another institution</option><option>Independent</option></select>
        {affiliation==='Another institution' && <><label className="field-label second-label" htmlFor="institution">INSTITUTION NAME <span>Optional</span></label><input id="institution" value={institution} onChange={e=>setInstitution(e.target.value)} placeholder="Enter university or organisation" maxLength={100}/></>}
        <label className="field-label second-label">IN-GAME RESEARCH HOUSE</label>
        <div className="house-grid">{houses.map(h=><button key={h.name} className={house===h.name?'house-card chosen':'house-card'} onClick={()=>setHouse(h.name)}><span className="house-dot" style={{background:h.color}}/><b>{h.name}</b><small>{h.field}</small></button>)}</div>
        <label className="privacy-toggle"><input type="checkbox" checked={publicProfile} onChange={e=>setPublicProfile(e.target.checked)}/><span><b>Show my pathway on my public player profile</b><small>Off by default. Your real-world affiliation is never made public by this setting.</small></span></label>
      </div>}

      <div className="form-footer"><button className="back-button" onClick={back} disabled={step===0}>Back</button>{step<2?<button className="primary-button" onClick={next}>Continue <ChevronRight size={17}/></button>:<button className="primary-button" onClick={saveProfile}>Save player profile <ChevronRight size={17}/></button>}</div>
      {saved && <div className="success-panel"><ShieldCheck size={20}/><div><b>Local profile saved</b><p>Your demo profile is stored on this device only. Cross-device account sync is not implemented yet.</p><button onClick={()=>setSaved(false)}>Edit profile</button></div></div>}
    </section>

    <section className="preview-strip"><div className="preview-title"><BookOpen size={17}/><span>YOUR PATHWAY PREVIEW</span></div><div className="preview-content"><div><small>SELECTED PATHWAY</small><b>{pathway}</b><p>{selected.detail}</p></div><div><small>IN-GAME HOUSE</small><b style={{color:chosenHouse.color}}>{house}</b><p>{chosenHouse.field}</p></div></div></section>
    <footer><span>HIMAVIGYĀNA · CONCEPT PROTOTYPE 0.1.1</span><span>Scientific integrity · Collaboration · Respect</span></footer>

    {showHelp && <div className="modal-backdrop" onClick={()=>setShowHelp(false)}><div className="help-modal" onClick={e=>e.stopPropagation()}><button className="close-button" onClick={()=>setShowHelp(false)} aria-label="Close"><X size={18}/></button><div className="eyebrow">PLAYER SETUP GUIDE</div><h3>Three choices. No hierarchy.</h3><p><b>Player pathway</b> adapts learning support. <b>Affiliation</b> tells the game whether you are with CUHP, another institution or independent. <b>Research house</b> is your fictional in-game team. They are separate by design.</p><p>This prototype saves a demo profile locally in this browser. It does not create a GitHub or game account and does not synchronise between devices.</p><button className="primary-button" onClick={()=>setShowHelp(false)}>Got it</button></div></div>}
  </main>
}
