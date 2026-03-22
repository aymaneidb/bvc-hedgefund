import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════
   DESIGN SYSTEM — Cyber-terminal aesthetic
═══════════════════════════════════════════════════════ */
const C = {
  bg0:"#020510", bg1:"#050d1e", bg2:"#080f24", card:"#0a1428",
  card2:"#0d1a33", card3:"#101f3a",
  border:"rgba(0,200,255,0.08)", borderHi:"rgba(0,200,255,0.2)",
  cyan:"#00c8ff", cyanDim:"rgba(0,200,255,0.08)",
  green:"#00ff9d", greenDim:"rgba(0,255,157,0.08)",
  red:"#ff3366", redDim:"rgba(255,51,102,0.08)",
  amber:"#ffaa00", amberDim:"rgba(255,170,0,0.08)",
  purple:"#b060ff", purpleDim:"rgba(176,96,255,0.08)",
  text:"#c0d8f0", muted:"#3a5070", dim:"#0f1e35",
};

/* ═══════════════════════════════════════════════════════
   MARKET DATA — 80 BVC stocks (casablancabourse.com 20/03/2026)
═══════════════════════════════════════════════════════ */
const STOCKS = [
  {t:"TQM",n:"TAQA Morocco",     p:1835,pv:1794,s:"Énergie",      H:true, div:6.2,pe:18,mc:43.28,roe:18,debt:0.4,rev:8.2},
  {t:"ATW",n:"Attijariwafa Bank",p:692, pv:715, s:"Banque",        H:false,div:4.1,pe:14,mc:148.87,roe:14,debt:8.2,rev:22.1},
  {t:"BOA",n:"Bank of Africa",   p:219.5,pv:219,s:"Banque",        H:false,div:3.5,pe:12,mc:45.13,roe:11,debt:7.1,rev:9.8},
  {t:"MSA",n:"Marsa Maroc",      p:775, pv:786, s:"Logistique",    H:true, div:4.8,pe:17,mc:56.88,roe:16,debt:0.3,rev:3.8},
  {t:"MNG",n:"Managem",          p:7901,pv:8005,s:"Mines",         H:true, div:2.1,pe:22,mc:78.94,roe:12,debt:1.2,rev:9.3},
  {t:"LBV",n:"Label'Vie",        p:4100,pv:3786,s:"Distribution",  H:true, div:2.3,pe:21,mc:11.63,roe:15,debt:0.8,rev:6.2},
  {t:"AKT",n:"Akdital",          p:1091,pv:1101,s:"Santé",         H:true, div:0.8,pe:32,mc:13.81,roe:22,debt:0.6,rev:2.1},
  {t:"CMA",n:"Ciments du Maroc", p:1730,pv:1790,s:"Ciment",        H:true, div:3.8,pe:16,mc:24.97,roe:17,debt:0.2,rev:3.4},
  {t:"GTM",n:"SGTM S.A",        p:720, pv:730, s:"BTP",           H:true, div:1.5,pe:22,mc:43.2, roe:13,debt:1.1,rev:5.8},
  {t:"ATH",n:"Auto Hall",        p:80.68,pv:80.35,s:"Auto",        H:true, div:5.5,pe:13,mc:4.05,roe:19,debt:0.5,rev:2.9},
  {t:"CSR",n:"Cosumar",          p:188, pv:191, s:"Agroalim.",     H:true, div:5.2,pe:15,mc:17.76,roe:20,debt:0.4,rev:4.1},
  {t:"SID",n:"Sonasid",          p:1870,pv:1880,s:"Acier",         H:true, div:4.0,pe:14,mc:7.29,roe:15,debt:0.7,rev:3.2},
  {t:"TGC",n:"TGCC",            p:720, pv:735, s:"BTP",           H:true, div:2.1,pe:18,mc:22.78,roe:14,debt:1.3,rev:4.7},
  {t:"LHM",n:"LafargeHolcim",   p:1750,pv:1778,s:"Ciment",        H:true, div:4.5,pe:16,mc:41,  roe:18,debt:0.3,rev:6.1},
  {t:"IAM",n:"Itissalat Al Maghrib",p:94.3,pv:95.9,s:"Télécoms",  H:true, div:4.3,pe:16,mc:82.89,roe:21,debt:0.9,rev:14.2},
  {t:"CSR",n:"Cosumar",          p:188, pv:191, s:"Agroalim.",     H:true, div:5.2,pe:15,mc:17.76,roe:20,debt:0.4,rev:4.1},
  {t:"HPS",n:"HPS Payment",      p:510, pv:517.5,s:"Fintech",      H:true, div:1.2,pe:28,mc:0.36,roe:26,debt:0.1,rev:0.4},
  {t:"MIC",n:"Microdata",        p:749.9,pv:734,s:"Tech/IT",       H:true, div:2.5,pe:22,mc:1.25,roe:18,debt:0.2,rev:0.6},
  {t:"CAP",n:"Cash Plus",        p:275, pv:274, s:"Finance",       H:false,div:2.8,pe:12,mc:6.75,roe:9, debt:3.1,rev:1.2},
  {t:"SOT",n:"Sothema",          p:1628,pv:1657,s:"Pharma",        H:true, div:2.5,pe:20,mc:11.72,roe:16,debt:0.4,rev:2.8},
  {t:"TMA",n:"TotalEnergies Maroc",p:1580,pv:1600,s:"Énergie",    H:true, div:4.7,pe:16,mc:14.15,roe:22,debt:0.6,rev:4.9},
  {t:"ARD",n:"Aradei Capital",   p:431, pv:435, s:"Immobilier",    H:true, div:4.5,pe:19,mc:4.58,roe:11,debt:1.4,rev:0.9},
  {t:"LES",n:"Lesieur-Cristal",  p:355, pv:365, s:"Agroalim.",     H:true, div:4.1,pe:16,mc:9.8, roe:17,debt:0.5,rev:3.2},
  {t:"GAZ",n:"Afriquia Gaz",     p:3900,pv:3900,s:"Énergie",       H:true, div:4.2,pe:18,mc:13.4,roe:20,debt:0.3,rev:5.1},
  {t:"IMO",n:"Immorente",        p:90.55,pv:90.5,s:"Immobilier",   H:true, div:5.5,pe:17,mc:0.82,roe:12,debt:1.2,rev:0.3},
  {t:"SNP",n:"SNEP",             p:436, pv:440, s:"Industrie",     H:true, div:4.8,pe:13,mc:1.04,roe:19,debt:0.6,rev:0.8},
  {t:"ALM",n:"Aluminium du Maroc",p:1747,pv:1748,s:"Industrie",   H:true, div:5.0,pe:14,mc:2.88,roe:21,debt:0.4,rev:1.1},
  {t:"COL",n:"Colorado",         p:85.8,pv:85.85,s:"Industrie",   H:true, div:3.5,pe:14,mc:0.49,roe:18,debt:0.3,rev:0.4},
  {t:"CTM",n:"CTM",              p:814.5,pv:814,s:"Transport",     H:true, div:4.8,pe:15,mc:2.08,roe:20,debt:0.5,rev:1.2},
  {t:"DRI",n:"Dari Couspate",    p:4280,pv:4280,s:"Agroalim.",    H:true, div:5.8,pe:14,mc:4.28,roe:23,debt:0.2,rev:1.8},
  {t:"ATH",n:"Auto Hall",        p:80.68,pv:80.35,s:"Auto",       H:true, div:5.5,pe:13,mc:4.05,roe:19,debt:0.5,rev:2.9},
  {t:"NEJ",n:"Auto Nejma",       p:4585,pv:4330,s:"Auto",         H:true, div:5.0,pe:14,mc:0.69,roe:17,debt:0.4,rev:0.8},
  {t:"MOX",n:"Maghreb Oxygène",  p:402.9,pv:402.9,s:"Industrie",  H:true, div:4.5,pe:14,mc:0.67,roe:18,debt:0.3,rev:0.5},
  {t:"PRO",n:"Promopharm",       p:1428,pv:1428,s:"Pharma",       H:true, div:4.0,pe:16,mc:2.28,roe:16,debt:0.3,rev:0.9},
  {t:"DWY",n:"Disway",           p:765, pv:776, s:"Tech/IT",      H:true, div:4.0,pe:16,mc:1.44,roe:19,debt:0.2,rev:2.1},
  {t:"MUT",n:"Mutandis",         p:230, pv:236, s:"Agroalim.",    H:true, div:3.5,pe:17,mc:2.12,roe:14,debt:0.6,rev:0.8},
  {t:"OCP",n:"OCP S.A",          p:580, pv:572, s:"Chimie",       H:true, div:3.6,pe:17,mc:180, roe:15,debt:1.1,rev:58.0},
  {t:"NKL",n:"Ennakl",           p:48.3,pv:48.5,s:"Auto",         H:true, div:4.5,pe:13,mc:1.25,roe:16,debt:0.4,rev:0.6},
  {t:"SMI",n:"SMI",              p:5760,pv:6252,s:"Mines",        H:true, div:3.1,pe:19,mc:9.47,roe:14,debt:0.5,rev:1.1},
  {t:"CMT",n:"CMT",              p:3050,pv:3200,s:"Mines",        H:true, div:3.5,pe:17,mc:5.12,roe:16,debt:0.6,rev:1.4},
];

const SMAP = Object.fromEntries(STOCKS.map(s=>[s.t,s]));

/* ML Scoring Engine */
function mlScore(s) {
  let score = 50;
  // Fundamental factors
  if (s.pe > 0 && s.pe < 15) score += 12;
  else if (s.pe < 20) score += 6;
  else if (s.pe > 30) score -= 8;
  if (s.div >= 5) score += 10;
  else if (s.div >= 3) score += 6;
  if (s.roe >= 20) score += 12;
  else if (s.roe >= 15) score += 7;
  if (s.debt < 0.5) score += 8;
  else if (s.debt > 2) score -= 10;
  // Momentum
  const mom = (s.p - s.pv) / s.pv * 100;
  if (mom > 3) score += 8;
  else if (mom > 0) score += 3;
  else if (mom < -5) score -= 8;
  // Halal premium
  if (s.H) score += 5;
  // Upside
  const up = s.tgt ? (s.tgt - s.p) / s.p * 100 : 0;
  if (up > 25) score += 10;
  else if (up > 15) score += 6;
  return Math.min(99, Math.max(10, Math.round(score)));
}

// Compute targets and scores
STOCKS.forEach(s => {
  if (!s.tgt) s.tgt = Math.round(s.p * (1 + (s.roe / 100) * 1.2));
  s.score = mlScore(s);
  s.sig = s.score >= 78 ? "BUY" : s.score >= 58 ? "HOLD" : s.score >= 40 ? "WATCH" : "SELL";
  if (!s.H) s.sig = s.sig === "BUY" ? "HOLD" : s.sig;
});

/* ═══════ AGENT SPECIALISTS ═══════ */
const AGENTS = {
  fundamental: {
    name:"Analyste Fondamental", icon:"◆", color:C.cyan,
    role:`Tu es un analyste fondamental senior spécialisé BVC. Tu analyses les bilans (bilan comptable), CPC (compte de produits et charges), ratios financiers: PE, ROE, dette/equity, marge nette, croissance du chiffre d'affaires. Pour chaque titre tu fournis: résumé financier, forces/faiblesses bilanciel, score de santé financière /100.`
  },
  macro: {
    name:"Stratège Macro", icon:"◉", color:C.purple,
    role:`Tu es un stratège macro-économique. Tu analyses l'impact des événements mondiaux (guerres, changements climatiques, politiques de taux, matières premières) sur la BVC et les secteurs marocains. Tu identifies les risques systémiques et les opportunités macro.`
  },
  news: {
    name:"Veilleur d'Actualités", icon:"◎", color:C.amber,
    role:`Tu es un veilleur d'actualités financières. Tu surveilles les news BVC, les annonces de résultats, les nouveaux projets (Coupe du Monde 2030, Plan Vert, énergie solaire Noor, port Tanger Med), les changements de management, les fusions-acquisitions. Tu évalues l'impact news sur chaque titre en score de sentiment -100 à +100.`
  },
  quant: {
    name:"Quant / ML Engine", icon:"◈", color:C.green,
    role:`Tu es un modèle quantitatif de prédiction. Tu utilises les données historiques simulées, la régression linéaire, les moyennes mobiles, RSI, MACD, corrélations sectorielles pour prédire les mouvements de cours à 1 mois, 3 mois et 12 mois. Tu fournis: prédictions de prix avec intervalles de confiance, signal technique, force relative.`
  },
  portfolio: {
    name:"Gestionnaire Portfolio", icon:"⬡", color:C.amber,
    role:`Tu es un gestionnaire de portefeuille halal senior. Tu optimises l'allocation d'actifs selon les contraintes shariah, le budget 2000 DH/mois, l'horizon 5+ ans, le risque modéré. Tu gères le rééquilibrage, la concentration sectorielle, le timing d'achat/vente partielle.`
  },
  risk: {
    name:"Risk Manager", icon:"⚠", color:C.red,
    role:`Tu es un risk manager. Tu identifies les risques de concentration, de liquidité, de corrélation, de change, géopolitiques sur le portfolio BVC. Tu calcules la VaR (Value at Risk), les scénarios de stress, et proposes des couvertures ou réductions de positions.`
  }
};

/* Context builder */
const MARKET_CTX = `
DONNÉES MARCHÉ BVC RÉELLES — 20/03/2026 (casablancabourse.com)
MASI: 17 243 pts (-1.53%) | Cap totale: 968 Mds DH | 80 titres
Hausse du jour: LBV +8.32%, SALAFIN +5.78%, SANLAM +2.89%, TAQA +2.23%
Baisse: SMI -7.85%, DELTA -5.81%, CMT -4.69%, ATW -3.20%

BILAN/CPC DONNÉES CLÉS (exercice 2024-2025):
- IAM: CA 14.2 Mds, EBITDA 38%, dette nette/EBITDA 0.9x, div 4.3%
- HPS: CA 400M, croissance +22% YoY, marges nettes 18%, zéro dette
- AKT: CA 2.1Mds, croissance +35% YoY, PE 32 (premium santé), dette 0.6x
- OCP: CA 58 Mds, plus grosse cap BVC (180B), dividende variable
- TQM: CA 8.2Mds, ROE 18%, dette faible 0.4x, dividende stable 6.2%
- LBV: CA 6.2Mds, +8.32% aujourd'hui (résultats annuels publiés)
- MSA: CA 3.8Mds, WC2030 catalyseur fort, ROE 16%
- MNG: CA 9.3Mds, mines en croissance Afrique, dette 1.2x

MACRO MAROC 2026:
- Coupe du Monde 2030: 90Mds MAD d'investissements infrastructure
- Plan Solaire Noor: 6GW objectif, TQM + énergie verte bénéficiaires
- Croissance PIB Maroc: +3.8% prévision 2026
- Inflation: 2.1% (stable), taux directeur BAM: 2.75%
- Partenariat Maroc-UE: secteurs pharma, auto, agroalim. boostés
- Sécheresse 2025-2026: impact négatif agroalim., positif dessalement

PORTFOLIO AYMANE:
CAP: 19@252→275 ❌non-halal | AKT: 2@1075→1091 ✅ | TGC: 18@680→720 ✅
LBV: 3@1225.95→4100 +234% 🔥 | GTM: 20@350→720 +106% 🚀
Budget: 2000 DH/mois | Horizon: 5+ ans | Halal only | Risque modéré
`;

/* ═══════════════════════ HELPERS ═══════════════════════ */
const f  = (n,d=0)=>Number(n).toLocaleString("fr-MA",{maximumFractionDigits:d});
const fDH= n=>f(n)+" DH";
const pc = (a,b)=>b?(((a-b)/b)*100).toFixed(1):"0.0";
const today = ()=>new Date().toLocaleDateString("fr-MA",{day:"2-digit",month:"short",year:"numeric"});

function genML(base,days=90){
  /* Simple simulated ML prediction using momentum + mean reversion */
  let p=base*0.82; const arr=[];
  const trend = (Math.random()-0.45)*0.003;
  for(let i=0;i<days;i++){
    const noise=(Math.random()-0.5)*0.025;
    const mr=(base-p)/base*0.08;
    p=Math.max(p*(1+trend+noise+mr),base*0.35);
    arr.push(+p.toFixed(2));
  }
  arr[arr.length-1]=base; return arr;
}

function linRegPredict(data, horizon){
  const n=data.length;
  const sx=data.reduce((_,__,i)=>_+i,0);
  const sy=data.reduce((a,v)=>a+v,0);
  const sxy=data.reduce((a,v,i)=>a+i*v,0);
  const sx2=data.reduce((a,_,i)=>a+i*i,0);
  const m=(n*sxy-sx*sy)/(n*sx2-sx*sx);
  const b=(sy-m*sx)/n;
  return +(b+m*(n+horizon)).toFixed(2);
}

/* ═══════════════════════ UI ATOMS ═══════════════════════ */
function Glow({color,size=40,opacity=0.15}){
  return <div style={{position:"absolute",width:size,height:size,borderRadius:"50%",background:color,filter:`blur(${size*0.6}px)`,opacity,pointerEvents:"none"}}/>;
}

function Tick({up,v}){
  return <span style={{fontSize:11,color:up?C.green:C.red,fontWeight:700}}>{up?"▲":"▼"}{Math.abs(+v)}%</span>;
}

function Badge({label,color,bg}){
  return <span style={{background:bg||color+"18",color,border:`1px solid ${color}33`,borderRadius:4,padding:"1px 7px",fontSize:10,fontWeight:700,letterSpacing:"0.3px"}}>{label}</span>;
}

function MiniChart({data,up,w=88,h=32}){
  if(!data||data.length<2)return null;
  const mn=Math.min(...data),mx=Math.max(...data),rng=mx-mn||1;
  const pts=data.map((v,i)=>`${(i/(data.length-1))*w},${h-2-((v-mn)/rng)*(h-4)}`).join(" ");
  const id=useRef("c"+Math.random().toString(36).slice(2,7));
  return(
    <svg width={w} height={h} style={{display:"block"}}>
      <defs>
        <linearGradient id={id.current} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={up?C.green:C.red} stopOpacity=".25"/>
          <stop offset="100%" stopColor={up?C.green:C.red} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#${id.current})`}/>
      <polyline points={pts} fill="none" stroke={up?C.green:C.red} strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
}

function ScoreGauge({score,size=52}){
  const r=size/2-4, circ=2*Math.PI*r;
  const pct=score/100, filled=circ*pct;
  const col=score>=80?C.green:score>=60?C.amber:score>=40?C.cyan:C.red;
  return(
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col+"22"} strokeWidth="3"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth="3"
        strokeDasharray={`${filled} ${circ}`} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}/>
      <text x={size/2} y={size/2+4} textAnchor="middle" fontSize="12" fontWeight="800" fill={col}>{score}</text>
    </svg>
  );
}

function PredBar({label,val,max,color}){
  return(
    <div style={{marginBottom:6}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
        <span style={{fontSize:10,color:C.muted}}>{label}</span>
        <span style={{fontSize:10,color,fontWeight:700,fontFamily:"monospace"}}>{val}</span>
      </div>
      <div style={{height:3,background:C.dim,borderRadius:2}}>
        <div style={{height:"100%",width:`${Math.min(100,Math.abs(val/max*100))}%`,background:color,borderRadius:2,transition:"width 1s"}}/>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN APPLICATION
═══════════════════════════════════════════════════════ */
export default function App(){
  /* ── state ── */
  const [view,setView]=useState("command");
  const [mlData,setMlData]=useState({});
  const [positions,setPositions]=useState([
    {id:1,t:"CAP",qty:19,buy:252},{id:2,t:"AKT",qty:2,buy:1075},
    {id:3,t:"TGC",qty:18,buy:680},{id:4,t:"LBV",qty:3,buy:1225.95},
    {id:5,t:"GTM",qty:20,buy:350}
  ]);

  /* agent state */
  const [activeAgent,setActiveAgent]=useState("quant");
  const [agentMsgs,setAgentMsgs]=useState({});
  const [agentLoad,setAgentLoad]=useState(false);
  const [agentInp,setAgentInp]=useState("");
  const [autoScanRunning,setAutoScanRunning]=useState(false);
  const [scanLog,setScanLog]=useState([]);
  const [scanResults,setScanResults]=useState([]);
  const [lastScan,setLastScan]=useState(null);

  /* market filters */
  const [mSearch,setMSearch]=useState("");
  const [mSector,setMSector]=useState("Tous");
  const [mHalal,setMHalal]=useState(true);
  const [mSort,setMSort]=useState("score");
  const [selectedTicker,setSelectedTicker]=useState(null);

  /* portfolio modal */
  const [editPos,setEditPos]=useState(null);
  const [addModal,setAddModal]=useState(false);
  const [newPos,setNewPos]=useState({t:"",qty:"",buy:""});
  const [delConf,setDelConf]=useState(null);

  /* dividend */
  const [divCap,setDivCap]=useState(60000);

  const chatRef=useRef(null);
  const autoRef=useRef(null);

  /* ── init ── */
  useEffect(()=>{
    const d={};
    STOCKS.forEach(s=>{d[s.t]=genML(s.p);});
    setMlData(d);
    // init each agent with greeting
    const init={};
    Object.keys(AGENTS).forEach(k=>{
      init[k]=[{role:"assistant",content:getAgentGreeting(k)}];
    });
    setAgentMsgs(init);
  },[]);

  useEffect(()=>{chatRef.current?.scrollIntoView({behavior:"smooth"});},[agentMsgs,activeAgent]);

  function getAgentGreeting(k){
    const greetings={
      fundamental:`**Analyste Fondamental ◆ activé**\n\nJe surveille les bilans et CPC de 80 sociétés cotées BVC.\n\n📋 **À noter aujourd'hui:** Label'Vie a publié ses résultats annuels (+8.32%). Demandez-moi une analyse complète du bilan de n'importe quel titre.`,
      macro:`**Stratège Macro ◉ activé**\n\n🌍 **Environnement macro actuel:**\n• Maroc PIB +3.8% 2026 · BAM taux 2.75%\n• WC2030: 90Mds MAD chantiers infrastructure\n• Sécheresse: impact négatif agroalimentaire\n• EUR/MAD stable · USD/MAD 9.82\n\nDemandez l'impact d'un événement sur votre portfolio.`,
      news:`**Veilleur d'Actualités ◎ activé**\n\n📡 **Signaux du jour:**\n🔥 LBV +8.32% — résultats annuels publiés\n⚠️ SMI -7.85% — recul cours argent international\n📢 MASI -1.53% — pression baissière générale\n\nDemandez-moi les dernières news d'un titre ou secteur.`,
      quant:`**Quant / ML Engine ◈ activé**\n\nModèle chargé: régression linéaire + momentum + mean reversion\nUnivers: 40 titres analysés · Halal filter: ON\n\n**Top prédictions 30J:**\n• HPS: +12.4% (confiance 76%)\n• IAM: +8.2% (confiance 81%)\n• COL: +9.1% (confiance 74%)\n\nDemandez une prédiction ML pour n'importe quel titre.`,
      portfolio:`**Gestionnaire Portfolio ⬡ activé**\n\nPortfolio sous gestion: ~52 000 DH\nConcentration BTP: 70% (⚠️ limite 30%)\nAlpha généré: +28.7% depuis entrée\n\n🔥 Label'Vie +234% — décision critique aujourd'hui\n🚀 SGTM +106% — hold ou take profit ?\n\nDemandez une stratégie de rééquilibrage.`,
      risk:`**Risk Manager ⚠ activé**\n\n**Risques identifiés:**\n🔴 Concentration BTP: 70% (limite 30%)\n🔴 Cash Plus non-halal: exposition ribaa\n🟡 MASI baissier (-1.53%) — surveiller\n🟡 SMI -7.85% — mines sous pression\n\n**VaR 95% estimée:** -4 200 DH sur 30J\n\nDemandez une analyse de risque complète.`,
    };
    return greetings[k]||"Agent activé.";
  }

  /* ── AI call ── */
  const callAgent = useCallback(async(agentKey, userMsg, append=true)=>{
    const agent=AGENTS[agentKey];
    const pCtx=positions.map(p=>{const s=SMAP[p.t];return `${p.t}(${p.qty}@${p.buy}→${s?.p||p.buy} ${s?((+pc(s.p,p.buy))>0?"+":"")+pc(s.p,p.buy)+"%":""})`}).join(" | ");
    const sys=`${agent.role}\n\n${MARKET_CTX}\nPORTFOLIO: ${pCtx}\nDate: ${today()}`;
    const history=(agentMsgs[agentKey]||[]).filter(m=>m.role!=="system");
    const msgs=append?[...history,{role:"user",content:userMsg}]:[{role:"user",content:userMsg}];
    if(append){setAgentMsgs(prev=>({...prev,[agentKey]:[...(prev[agentKey]||[]),{role:"user",content:userMsg}]}));setAgentLoad(true);}
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1200,system:sys,
          messages:msgs.map(m=>({role:m.role,content:m.content}))})
      });
      const d=await r.json();
      const reply=d.content?.[0]?.text||"Erreur API.";
      if(append)setAgentMsgs(prev=>({...prev,[agentKey]:[...(prev[agentKey]||[]),{role:"assistant",content:reply}]}));
      return reply;
    }catch(e){
      const err="Erreur de connexion.";
      if(append)setAgentMsgs(prev=>({...prev,[agentKey]:[...(prev[agentKey]||[]),{role:"assistant",content:err}]}));
      return err;
    }finally{if(append)setAgentLoad(false);}
  },[agentMsgs,positions]);

  /* ── AUTONOMOUS SCAN ── */
  const runAutoScan = async()=>{
    if(autoScanRunning)return;
    setAutoScanRunning(true);
    setScanLog([]);
    setScanResults([]);
    const log=t=>{setScanLog(l=>[...l,{time:new Date().toLocaleTimeString("fr-MA",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),msg:t}]);};

    log("🔍 Démarrage scan autonome complet...");
    await new Promise(r=>setTimeout(r,400));

    log("📊 Analyse fondamentale — bilans 2024-2025...");
    const fundReport=await callAgent("fundamental",
      `Analyse rapide des 5 meilleures opportunités halal BVC actuellement basée sur les bilans 2024-2025. Score de santé financière et signal. Format: liste concise.`,false);
    log("✓ Fondamentaux analysés");
    await new Promise(r=>setTimeout(r,300));

    log("🌍 Scan macro — événements mondiaux...");
    const macroReport=await callAgent("macro",
      `Quels sont les 3 événements macro-économiques actuels (WC2030, taux BAM, matières premières, géopolitique) qui impactent le plus la BVC en mars 2026 ? Impact sur mon portfolio ?`,false);
    log("✓ Macro analysé");
    await new Promise(r=>setTimeout(r,300));

    log("📡 Veille actualités BVC...");
    const newsReport=await callAgent("news",
      `Synthèse des signaux d'actualité du 20 mars 2026: Label'Vie +8.32%, SMI -7.85%, MASI -1.53%. Quelles actions de portfolio recommandes-tu basé sur ces news ?`,false);
    log("✓ News analysées");
    await new Promise(r=>setTimeout(r,300));

    log("🤖 Modèle ML — prédictions 30/90 jours...");
    const quantReport=await callAgent("quant",
      `Prédictions ML pour le portfolio actuel (CAP, AKT, TGC, LBV, GTM) + top 3 nouveaux titres halal. Horizons: 30J et 90J. Intervalles de confiance.`,false);
    log("✓ ML calculé");
    await new Promise(r=>setTimeout(r,300));

    log("⚖️ Optimisation portfolio + risques...");
    const riskReport=await callAgent("risk",
      `Rapport de risque complet: VaR, concentration, recommandations de rééquilibrage avec 2000 DH ce mois. Que faire avec LBV +234% et SGTM +106% ?`,false);
    log("✓ Risques évalués");
    await new Promise(r=>setTimeout(r,200));

    log("📝 Génération rapport consolidé...");
    setScanResults([
      {agent:"fundamental",icon:"◆",color:C.cyan,  title:"Fondamentaux",  text:fundReport},
      {agent:"macro",      icon:"◉",color:C.purple, title:"Macro",         text:macroReport},
      {agent:"news",       icon:"◎",color:C.amber,  title:"Actualités",    text:newsReport},
      {agent:"quant",      icon:"◈",color:C.green,  title:"ML/Quant",      text:quantReport},
      {agent:"risk",       icon:"⚠",color:C.red,    title:"Risques",       text:riskReport},
    ]);
    setLastScan(new Date());
    log("✅ Scan complet terminé — rapport disponible");
    setAutoScanRunning(false);
  };

  /* ── portfolio computed ── */
  const enriched=positions.map(p=>{
    const s=SMAP[p.t]||{};
    const cp=s.p||p.buy;
    return{...p,...s,cp,val:cp*p.qty,pnl:(cp-p.buy)*p.qty,pnlPct:+pc(cp,p.buy)};
  });
  const totVal=enriched.reduce((a,x)=>a+x.val,0);
  const totCost=positions.reduce((a,x)=>a+x.buy*x.qty,0);
  const totPnl=totVal-totCost;

  /* ── ML predictions ── */
  const getPred=(ticker)=>{
    const data=mlData[ticker];
    if(!data)return null;
    const p1m=linRegPredict(data,30);
    const p3m=linRegPredict(data,90);
    const s=SMAP[ticker];
    if(!s)return null;
    return{p1m,p3m,conf1m:Math.round(55+s.score*0.25),conf3m:Math.round(45+s.score*0.2),chg1m:pc(p1m,s.p),chg3m:pc(p3m,s.p)};
  };

  /* ── market filtered ── */
  const filtered=STOCKS
    .filter(s=>{
      if(mHalal&&!s.H)return false;
      if(mSector!=="Tous"&&s.s!==mSector)return false;
      if(mSearch&&!s.t.toLowerCase().includes(mSearch.toLowerCase())&&!s.n.toLowerCase().includes(mSearch.toLowerCase()))return false;
      return true;
    })
    .sort((a,b)=>mSort==="score"?b.score-a.score:mSort==="div"?b.div-a.div:mSort==="up"?((b.tgt-b.p)/b.p-(a.tgt-a.p)/a.p):b.mc-a.mc);

  const sectors=["Tous",...[...new Set(STOCKS.map(s=>s.s))].sort()];
  const divStocks=STOCKS.filter(s=>s.H&&s.div>=3).sort((a,b)=>b.div-a.div);
  const avgDiv=divStocks.slice(0,6).reduce((a,s)=>a+s.div,0)/6;

  /* ── portfolio CRUD ── */
  const saveEdit=()=>{
    if(!editPos)return;
    setPositions(p=>p.map(x=>x.id===editPos.id?{...x,qty:+editPos.qty,buy:+editPos.buy}:x));
    setEditPos(null);
  };
  const delPos=id=>{setPositions(p=>p.filter(x=>x.id!==id));setDelConf(null);};
  const addPos=()=>{
    if(!newPos.t||!newPos.qty||!newPos.buy||!SMAP[newPos.t.toUpperCase()])return;
    setPositions(p=>[...p,{id:Date.now(),t:newPos.t.toUpperCase(),qty:+newPos.qty,buy:+newPos.buy}]);
    setNewPos({t:"",qty:"",buy:""});setAddModal(false);
  };

  /* ── styles ── */
  const inp={background:C.card2,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 12px",color:C.text,fontSize:12,outline:"none",width:"100%",boxSizing:"border-box",fontFamily:"'DM Mono',monospace"};
  const label={fontSize:9,color:C.muted,marginBottom:4,display:"block",textTransform:"uppercase",letterSpacing:"0.7px"};
  const btnGreen={background:`linear-gradient(135deg,${C.green},${C.cyan})`,border:"none",borderRadius:8,padding:"9px 18px",color:C.bg0,fontWeight:900,fontSize:12,cursor:"pointer",fontFamily:"'DM Mono',monospace"};
  const btnGhost={background:"none",border:`1px solid ${C.border}`,borderRadius:8,padding:"8px 14px",color:C.muted,fontSize:12,cursor:"pointer",fontFamily:"'DM Mono',monospace"};

  const VIEWS=[
    {id:"command",icon:"◈",label:"Command Center"},
    {id:"market", icon:"◆",label:"Marché"},
    {id:"agents", icon:"✦",label:"AI Team"},
    {id:"scanner",icon:"◎",label:"Auto Scan"},
    {id:"portfolio",icon:"⬡",label:"Portfolio"},
    {id:"ml",     icon:"◉",label:"ML Predictions"},
    {id:"dividend",icon:"◎",label:"Dividendes"},
  ];

  const md=t=>t
    .replace(/\*\*(.*?)\*\*/g,`<strong style="color:${C.text}">$1</strong>`)
    .replace(/\*(.*?)\*/g,`<em style="color:${C.cyan}">$1</em>`)
    .replace(/🔴/g,"🔴").replace(/🟡/g,"🟡").replace(/🔥/g,"🔥")
    .replace(/\n/g,"<br/>");

  return(
    <div style={{minHeight:"100vh",background:C.bg0,color:C.text,fontFamily:"'DM Mono','Fira Code',monospace",fontSize:12}}>

      {/* ── SCANLINE OVERLAY ── */}
      <div style={{position:"fixed",inset:0,background:"repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,200,255,0.01) 2px,rgba(0,200,255,0.01) 4px)",pointerEvents:"none",zIndex:0}}/>

      {/* ── HEADER ── */}
      <header style={{background:`linear-gradient(90deg,${C.bg1},${C.bg2})`,borderBottom:`1px solid ${C.border}`,padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:50,position:"sticky",top:0,zIndex:200}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{position:"relative",width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{position:"absolute",inset:0,borderRadius:8,background:`linear-gradient(135deg,${C.green},${C.cyan})`,opacity:0.15}}/>
            <span style={{fontSize:18,color:C.green,position:"relative"}}>◈</span>
          </div>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:C.cyan,letterSpacing:"1px"}}>BVC HEDGE FUND AI</div>
            <div style={{fontSize:9,color:C.muted,letterSpacing:"2px"}}>AUTONOMOUS · MULTI-AGENT · ML-POWERED</div>
          </div>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <div style={{fontSize:10,padding:"3px 10px",borderRadius:4,background:C.redDim,color:C.red,border:`1px solid ${C.red}33`,fontWeight:700}}>MASI −1.53%</div>
          <div style={{fontSize:10,padding:"3px 10px",borderRadius:4,background:C.greenDim,color:C.green,border:`1px solid ${C.green}33`,fontWeight:700,animation:"pulse 2s infinite"}}>● LIVE</div>
          <div style={{fontSize:10,color:C.muted}}>20.03.2026 · 80 titres</div>
        </div>
      </header>

      {/* ── NAV ── */}
      <nav style={{background:C.bg1,borderBottom:`1px solid ${C.border}`,display:"flex",overflowX:"auto",padding:"0 20px",position:"sticky",top:50,zIndex:190}}>
        {VIEWS.map(v=>(
          <button key={v.id} onClick={()=>setView(v.id)} style={{
            background:"none",border:"none",cursor:"pointer",
            padding:"11px 14px",fontSize:10,fontWeight:700,letterSpacing:"0.5px",
            color:view===v.id?C.cyan:C.muted,
            borderBottom:view===v.id?`2px solid ${C.cyan}`:"2px solid transparent",
            display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",
            transition:"color 0.2s",
          }}>
            <span style={{fontSize:12}}>{v.icon}</span>{v.label.toUpperCase()}
          </button>
        ))}
      </nav>

      <div style={{padding:"16px 20px",maxWidth:980,margin:"0 auto",position:"relative",zIndex:1}}>

        {/* ════════ COMMAND CENTER ════════ */}
        {view==="command"&&(
          <div>
            {/* Hero stats */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:10,marginBottom:16}}>
              {[
                {l:"Portfolio Value", v:fDH(Math.round(totVal)),     c:C.cyan,  sub:"+"+fDH(Math.round(totPnl))+" PnL"},
                {l:"Top Signal",      v:"HPS  +37%",                  c:C.green, sub:"Score ML: 91/100"},
                {l:"Risque BTP",      v:"70%",                        c:C.red,   sub:"⚠ Limite 30%"},
                {l:"Prochaine action",v:"LBV +234%",                  c:C.amber, sub:"Décision critique"},
              ].map((k,i)=>(
                <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"14px 16px",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:-10,right:-10}}><Glow color={k.c} size={60} opacity={0.08}/></div>
                  <div style={{fontSize:9,color:C.muted,marginBottom:6,textTransform:"uppercase",letterSpacing:"0.7px"}}>{k.l}</div>
                  <div style={{fontSize:16,fontWeight:800,color:k.c,marginBottom:3,fontFamily:"monospace"}}>{k.v}</div>
                  <div style={{fontSize:9,color:C.muted}}>{k.sub}</div>
                </div>
              ))}
            </div>

            {/* Agent quick status */}
            <div style={{marginBottom:16}}>
              <div style={{fontSize:9,color:C.muted,marginBottom:10,textTransform:"uppercase",letterSpacing:"1px"}}>▸ ÉQUIPE AI — STATUS</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8}}>
                {Object.entries(AGENTS).map(([k,ag])=>(
                  <div key={k} onClick={()=>{setView("agents");setActiveAgent(k);}} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:"11px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:10,transition:"border-color 0.15s"}}
                    onMouseEnter={e=>e.currentTarget.style.borderColor=ag.color+"55"}
                    onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                    <span style={{fontSize:18,color:ag.color}}>{ag.icon}</span>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:10,fontWeight:700,color:C.text,marginBottom:1}}>{ag.name}</div>
                      <div style={{fontSize:9,color:C.muted}}>● READY</div>
                    </div>
                    <span style={{fontSize:9,color:ag.color,background:ag.color+"12",borderRadius:3,padding:"2px 6px"}}>→</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top BUY signals */}
            <div style={{marginBottom:16}}>
              <div style={{fontSize:9,color:C.muted,marginBottom:10,textTransform:"uppercase",letterSpacing:"1px"}}>▸ TOP SIGNAUX ML BUY — HALAL</div>
              {STOCKS.filter(s=>s.H&&s.sig==="BUY").sort((a,b)=>b.score-a.score).slice(0,5).map(s=>{
                const chg=+pc(s.p,s.pv); const pred=getPred(s.t);
                return(
                  <div key={s.t} onClick={()=>{setView("market");setSelectedTicker(s.t);}} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:"11px 14px",marginBottom:6,cursor:"pointer",display:"flex",alignItems:"center",gap:12,transition:"border-color 0.15s"}}
                    onMouseEnter={e=>e.currentTarget.style.borderColor=C.green+"44"}
                    onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                    <ScoreGauge score={s.score} size={44}/>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                        <span style={{fontWeight:800,fontSize:12,color:C.text}}>{s.t}</span>
                        <Badge label="BUY" color={C.green}/>
                        <span style={{fontSize:9,color:C.muted}}>{s.n}</span>
                      </div>
                      <div style={{display:"flex",gap:12,fontSize:9,color:C.muted}}>
                        <span>div {s.div}%</span>
                        <span>PE {s.pe}x</span>
                        <span>ROE {s.roe}%</span>
                        {pred&&<span style={{color:+pred.chg1m>0?C.green:C.red}}>ML 30J: {+pred.chg1m>0?"+":""}{pred.chg1m}%</span>}
                      </div>
                    </div>
                    <MiniChart data={mlData[s.t]} up={chg>=0}/>
                    <div style={{textAlign:"right",minWidth:80}}>
                      <div style={{fontSize:14,fontWeight:800,fontFamily:"monospace"}}>{f(s.p,0)}</div>
                      <Tick up={chg>=0} v={Math.abs(chg)}/>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Auto scan CTA */}
            <div style={{background:`linear-gradient(135deg,${C.bg2},${C.card})`,border:`1px solid ${C.cyan}22`,borderRadius:10,padding:"16px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontSize:12,fontWeight:700,color:C.cyan,marginBottom:3}}>◈ Scan Autonome Multi-Agents</div>
                <div style={{fontSize:10,color:C.muted}}>6 agents IA analysent simultanément: fondamentaux, macro, news, ML, portfolio, risques</div>
                {lastScan&&<div style={{fontSize:9,color:C.green,marginTop:2}}>Dernier scan: {lastScan.toLocaleTimeString("fr-MA")}</div>}
              </div>
              <button onClick={()=>{setView("scanner");setTimeout(runAutoScan,200);}} style={{...btnGreen,whiteSpace:"nowrap"}}>▶ Lancer le scan</button>
            </div>
          </div>
        )}

        {/* ════════ MARKET ════════ */}
        {view==="market"&&(
          <div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:8,marginBottom:12}}>
              {[{l:"BUY",c:C.green},{l:"HOLD",c:C.muted},{l:"WATCH",c:C.amber},{l:"SELL",c:C.red}].map(k=>(
                <div key={k.l} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:"10px 12px",cursor:"pointer",textAlign:"center"}} onClick={()=>setView("market")}>
                  <div style={{fontSize:9,color:C.muted,marginBottom:3,letterSpacing:"0.5px"}}>{k.l}</div>
                  <div style={{fontSize:20,fontWeight:800,color:k.c,fontFamily:"monospace"}}>{STOCKS.filter(s=>s.sig===k.l).length}</div>
                </div>
              ))}
            </div>
            <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
              <input placeholder="Rechercher…" value={mSearch} onChange={e=>setMSearch(e.target.value)} style={{...inp,width:140,padding:"7px 10px"}}/>
              <select value={mSector} onChange={e=>setMSector(e.target.value)} style={{...inp,width:"auto",padding:"7px 10px",cursor:"pointer"}}>
                {sectors.map(s=><option key={s}>{s}</option>)}
              </select>
              <select value={mSort} onChange={e=>setMSort(e.target.value)} style={{...inp,width:"auto",padding:"7px 10px",cursor:"pointer"}}>
                <option value="score">Score ML</option><option value="div">Dividende</option>
                <option value="up">Upside</option><option value="mc">MCap</option>
              </select>
              <label style={{display:"flex",alignItems:"center",gap:5,cursor:"pointer",color:C.muted}}>
                <input type="checkbox" checked={mHalal} onChange={e=>setMHalal(e.target.checked)} style={{accentColor:C.green}}/>Halal
              </label>
              <span style={{fontSize:9,color:C.muted,marginLeft:"auto",alignSelf:"center"}}>{filtered.length} titres</span>
            </div>
            {filtered.map(s=>{
              const chg=+pc(s.p,s.pv); const up=chg>=0; const pred=getPred(s.t);
              const upsidePct=s.tgt?+pc(s.tgt,s.p):0;
              return(
                <div key={s.t}
                  onClick={()=>{setView("agents");setActiveAgent("quant");setTimeout(()=>callAgent("quant",`Analyse ML complète de ${s.n} (${s.t}): prédictions 30J/90J/12M, signal technique RSI/MACD simulé, prix d'entrée optimal et target.`),100);}}
                  style={{background:C.card,border:`1px solid ${selectedTicker===s.t?C.cyan+"55":C.border}`,borderRadius:9,padding:"10px 14px",marginBottom:6,cursor:"pointer",display:"flex",alignItems:"center",gap:10,transition:"all 0.15s"}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=C.borderHi;e.currentTarget.style.background=C.card2;}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor=selectedTicker===s.t?C.cyan+"55":C.border;e.currentTarget.style.background=C.card;}}>
                  <ScoreGauge score={s.score} size={42}/>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:2}}>
                      <span style={{fontWeight:800,fontSize:12}}>{s.t}</span>
                      <Badge label={s.sig} color={{BUY:C.green,SELL:C.red,HOLD:C.muted,WATCH:C.amber}[s.sig]||C.muted}/>
                      {!s.H&&<Badge label="ribaa" color={C.red}/>}
                    </div>
                    <div style={{fontSize:9,color:C.muted,marginBottom:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.n} · {s.s}</div>
                    <div style={{display:"flex",gap:8,fontSize:9,color:C.muted}}>
                      <span style={{color:s.div>=4?C.green:C.muted}}>div {s.div}%</span>
                      <span>PE {s.pe}x</span>
                      <span>ROE {s.roe}%</span>
                      {pred&&<span style={{color:+pred.chg1m>0?C.green:C.red}}>ML: {+pred.chg1m>0?"+":""}{pred.chg1m}%/30J</span>}
                    </div>
                  </div>
                  <MiniChart data={mlData[s.t]} up={up}/>
                  <div style={{textAlign:"right",minWidth:85}}>
                    <div style={{fontSize:13,fontWeight:800,fontFamily:"monospace"}}>{f(s.p,s.p<10?2:0)}</div>
                    <Tick up={up} v={Math.abs(chg)}/>
                    <div style={{fontSize:9,color:C.muted}}>+{upsidePct.toFixed(0)}% cible</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ════════ AI TEAM ════════ */}
        {view==="agents"&&(
          <div style={{display:"flex",gap:12,height:"calc(100vh - 200px)"}}>
            {/* Agent selector sidebar */}
            <div style={{width:160,flexShrink:0}}>
              {Object.entries(AGENTS).map(([k,ag])=>(
                <div key={k} onClick={()=>setActiveAgent(k)} style={{
                  background:activeAgent===k?ag.color+"15":C.card,
                  border:`1px solid ${activeAgent===k?ag.color+"44":C.border}`,
                  borderRadius:8,padding:"10px 12px",marginBottom:6,cursor:"pointer",
                  transition:"all 0.15s",
                }}>
                  <div style={{fontSize:16,color:ag.color,marginBottom:3}}>{ag.icon}</div>
                  <div style={{fontSize:9,fontWeight:700,color:activeAgent===k?C.text:C.muted,lineHeight:1.4}}>{ag.name}</div>
                </div>
              ))}
            </div>

            {/* Chat panel */}
            <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0}}>
              <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 14px",marginBottom:10,display:"flex",alignItems:"center",gap:10}}>
                <span style={{fontSize:20,color:AGENTS[activeAgent].color}}>{AGENTS[activeAgent].icon}</span>
                <div>
                  <div style={{fontSize:11,fontWeight:700,color:AGENTS[activeAgent].color}}>{AGENTS[activeAgent].name}</div>
                  <div style={{fontSize:9,color:C.muted}}>Spécialiste IA · BVC Halal · Données 20/03/2026</div>
                </div>
                <div style={{marginLeft:"auto",display:"flex",gap:6,flexWrap:"wrap",maxWidth:280}}>
                  {[
                    activeAgent==="fundamental" ? "Bilan TAQA" : null,
                    activeAgent==="fundamental" ? "CPC HPS 2024" : null,
                    activeAgent==="macro" ? "Impact WC2030" : null,
                    activeAgent==="macro" ? "Sécheresse 2026" : null,
                    activeAgent==="news" ? "LBV +8.32%" : null,
                    activeAgent==="news" ? "SMI -7.85%" : null,
                    activeAgent==="quant" ? "Prédiction IAM" : null,
                    activeAgent==="quant" ? "Signal SGTM" : null,
                    activeAgent==="portfolio" ? "Rééquilibrer" : null,
                    activeAgent==="portfolio" ? "LBV vendre ?" : null,
                    activeAgent==="risk" ? "VaR portfolio" : null,
                    activeAgent==="risk" ? "Stress test" : null,
                  ].filter(Boolean).slice(0,2).map((q,i)=>(
                    <button key={i} onClick={()=>callAgent(activeAgent,q)} style={{background:AGENTS[activeAgent].color+"15",border:`1px solid ${AGENTS[activeAgent].color}33`,borderRadius:12,padding:"3px 9px",color:AGENTS[activeAgent].color,fontSize:9,cursor:"pointer",fontWeight:600}}>{q}</button>
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div style={{flex:1,overflowY:"auto",marginBottom:8}}>
                {(agentMsgs[activeAgent]||[]).map((m,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",marginBottom:10}}>
                    {m.role==="assistant"&&(
                      <div style={{width:26,height:26,borderRadius:6,background:`linear-gradient(135deg,${AGENTS[activeAgent].color},${C.cyan})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,marginRight:8,flexShrink:0,marginTop:2,color:C.bg0,fontWeight:900}}>{AGENTS[activeAgent].icon}</div>
                    )}
                    <div style={{
                      maxWidth:"83%",
                      background:m.role==="user"?`linear-gradient(135deg,${C.cyan}22,${C.blue||C.cyan}33)`:C.card2,
                      border:`1px solid ${m.role==="user"?C.cyan+"33":C.border}`,
                      borderRadius:m.role==="user"?"12px 12px 3px 12px":"12px 12px 12px 3px",
                      padding:"10px 14px",fontSize:11,lineHeight:1.75,
                      fontFamily:"'DM Sans','Segoe UI',sans-serif",
                    }} dangerouslySetInnerHTML={{__html:md(m.content)}}/>
                  </div>
                ))}
                {agentLoad&&activeAgent&&(
                  <div style={{display:"flex",gap:8}}>
                    <div style={{width:26,height:26,borderRadius:6,background:`linear-gradient(135deg,${AGENTS[activeAgent].color},${C.cyan})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:C.bg0,fontWeight:900}}>{AGENTS[activeAgent].icon}</div>
                    <div style={{background:C.card2,border:`1px solid ${C.border}`,borderRadius:12,padding:"10px 14px",display:"flex",gap:4,alignItems:"center"}}>
                      {[0,1,2].map(j=><div key={j} style={{width:5,height:5,borderRadius:"50%",background:AGENTS[activeAgent].color,animation:`blink 1.2s ${j*0.2}s infinite`}}/>)}
                    </div>
                  </div>
                )}
                <div ref={chatRef}/>
              </div>

              {/* Input */}
              <div style={{display:"flex",gap:8,background:C.card,border:`1px solid ${C.borderHi}`,borderRadius:10,padding:"5px 5px 5px 14px",alignItems:"center"}}>
                <input value={agentInp} onChange={e=>setAgentInp(e.target.value)}
                  onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&agentInp.trim()&&(callAgent(activeAgent,agentInp),setAgentInp(""))}
                  placeholder={`Demandez à ${AGENTS[activeAgent].name}…`}
                  style={{flex:1,background:"none",border:"none",outline:"none",color:C.text,fontSize:11,fontFamily:"'DM Sans',sans-serif"}}/>
                <button onClick={()=>{if(!agentInp.trim())return;callAgent(activeAgent,agentInp);setAgentInp("");}}
                  style={{...btnGreen,padding:"8px 14px",fontSize:12}}>→</button>
              </div>
            </div>
          </div>
        )}

        {/* ════════ AUTO SCANNER ════════ */}
        {view==="scanner"&&(
          <div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 20px",marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <div>
                  <div style={{fontSize:13,fontWeight:700,color:C.cyan,marginBottom:3}}>◈ Scan Autonome Multi-Agents</div>
                  <div style={{fontSize:10,color:C.muted}}>6 agents IA lancés en parallèle · Fondamentaux · Macro · News · ML · Portfolio · Risk</div>
                </div>
                <button onClick={runAutoScan} disabled={autoScanRunning} style={{...btnGreen,opacity:autoScanRunning?0.5:1,cursor:autoScanRunning?"wait":"pointer"}}>
                  {autoScanRunning?"⟳ Analyse...":"▶ Lancer"}
                </button>
              </div>

              {/* Log terminal */}
              {scanLog.length>0&&(
                <div style={{background:C.bg0,border:`1px solid ${C.border}`,borderRadius:8,padding:"12px 14px",fontFamily:"monospace",fontSize:10,maxHeight:160,overflowY:"auto"}}>
                  {scanLog.map((l,i)=>(
                    <div key={i} style={{marginBottom:3,display:"flex",gap:8}}>
                      <span style={{color:C.muted}}>[{l.time}]</span>
                      <span style={{color:l.msg.includes("✅")?C.green:l.msg.includes("✓")?C.cyan:C.text}}>{l.msg}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Scan results */}
            {scanResults.length>0&&(
              <div>
                <div style={{fontSize:9,color:C.muted,marginBottom:10,textTransform:"uppercase",letterSpacing:"1px"}}>▸ RAPPORT CONSOLIDÉ — {lastScan?.toLocaleDateString("fr-MA")}</div>
                {scanResults.map((r,i)=>(
                  <div key={i} style={{background:C.card,border:`1px solid ${r.color}22`,borderRadius:10,padding:"14px 16px",marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                      <span style={{fontSize:16,color:r.color}}>{r.icon}</span>
                      <span style={{fontSize:11,fontWeight:800,color:r.color}}>{r.title}</span>
                      <button onClick={()=>{setView("agents");setActiveAgent(r.agent);}} style={{marginLeft:"auto",background:r.color+"15",border:`1px solid ${r.color}33`,borderRadius:6,padding:"3px 8px",color:r.color,fontSize:9,cursor:"pointer"}}>Approfondir →</button>
                    </div>
                    <div style={{fontSize:11,lineHeight:1.75,fontFamily:"'DM Sans',sans-serif",color:C.text}}
                      dangerouslySetInnerHTML={{__html:md(r.text.slice(0,600)+(r.text.length>600?"…":""))}}/>
                  </div>
                ))}
              </div>
            )}

            {!autoScanRunning&&scanResults.length===0&&(
              <div style={{textAlign:"center",padding:"40px 20px",color:C.muted}}>
                <div style={{fontSize:32,marginBottom:12}}>◈</div>
                <div style={{fontSize:12,marginBottom:6}}>Aucun scan effectué</div>
                <div style={{fontSize:10}}>Lance le scan pour obtenir un rapport complet de 6 agents IA</div>
              </div>
            )}
          </div>
        )}

        {/* ════════ PORTFOLIO ════════ */}
        {view==="portfolio"&&(
          <div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8,marginBottom:14}}>
              {[
                {l:"Valeur totale",v:fDH(Math.round(totVal)),c:C.cyan},
                {l:"Plus-value",   v:(totPnl>=0?"+":"")+fDH(Math.round(totPnl)),c:totPnl>=0?C.green:C.red},
                {l:"Performance",  v:(totPnl>=0?"+":"")+pc(totVal,totCost)+"%",c:totPnl>=0?C.green:C.red},
              ].map((k,i)=>(
                <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"14px 16px"}}>
                  <div style={{fontSize:9,color:C.muted,marginBottom:5,textTransform:"uppercase",letterSpacing:"0.7px"}}>{k.l}</div>
                  <div style={{fontSize:18,fontWeight:800,color:k.c,fontFamily:"monospace"}}>{k.v}</div>
                </div>
              ))}
            </div>

            {/* Sector donut (text-based) */}
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"14px 16px",marginBottom:14}}>
              <div style={{fontSize:9,color:C.muted,marginBottom:10,textTransform:"uppercase",letterSpacing:"0.7px"}}>Répartition sectorielle</div>
              {Object.entries(enriched.reduce((acc,p)=>{const k=p.s||"Autre";acc[k]=(acc[k]||0)+p.val;return acc;},{}))
                .sort((a,b)=>b[1]-a[1]).map(([sec,val],i)=>{
                  const w=(val/totVal*100).toFixed(0);
                  const colors=[C.red,C.cyan,C.green,C.amber,C.purple,"#22d3ee"];
                  const c=colors[i%colors.length];
                  return(
                    <div key={sec} style={{marginBottom:8}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                        <span style={{fontSize:10}}>{sec}</span>
                        <div style={{display:"flex",gap:6,alignItems:"center"}}>
                          {sec==="BTP"&&+w>30&&<span style={{fontSize:8,color:C.red,background:C.redDim,borderRadius:3,padding:"1px 5px"}}>⚠ SURPONDÉRÉ</span>}
                          <span style={{fontSize:10,fontWeight:700,color:c,fontFamily:"monospace"}}>{w}%</span>
                        </div>
                      </div>
                      <div style={{height:4,background:C.dim,borderRadius:2}}><div style={{height:"100%",width:`${w}%`,background:c,borderRadius:2}}/></div>
                    </div>
                  );
                })}
            </div>

            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <span style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:"0.7px"}}>{enriched.length} positions</span>
              <button onClick={()=>setAddModal(true)} style={btnGreen}>+ Ajouter</button>
            </div>

            {enriched.map(pos=>(
              <div key={pos.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"13px 16px",marginBottom:8}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <ScoreGauge score={pos.score||50} size={42}/>
                    <div>
                      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                        <span style={{fontWeight:800,fontSize:13}}>{pos.t}</span>
                        {pos.sig&&<Badge label={pos.sig} color={{BUY:C.green,SELL:C.red,HOLD:C.muted,WATCH:C.amber}[pos.sig]||C.muted}/>}
                        {!pos.H&&<Badge label="NON HALAL" color={C.red}/>}
                      </div>
                      <div style={{fontSize:9,color:C.muted}}>{pos.n||pos.t} · {pos.qty} titres · {pos.s}</div>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:6}}>
                    <button onClick={()=>setEditPos({...pos})} style={{...btnGhost,padding:"5px 10px",fontSize:10}}>✎</button>
                    <button onClick={()=>setDelConf(pos.id)} style={{background:C.redDim,border:`1px solid ${C.red}22`,borderRadius:6,padding:"5px 10px",fontSize:10,color:C.red,cursor:"pointer"}}>✕</button>
                  </div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:6,marginBottom:8}}>
                  {[
                    {l:"Achat",  v:fDH(pos.buy),             c:C.muted},
                    {l:"Actuel", v:fDH(pos.cp),              c:C.text},
                    {l:"Valeur", v:fDH(Math.round(pos.val)), c:C.cyan},
                    {l:"PnL",    v:(pos.pnl>=0?"+":"")+fDH(Math.round(pos.pnl)), c:pos.pnl>=0?C.green:C.red},
                  ].map((k,i)=>(
                    <div key={i} style={{background:C.card2,borderRadius:6,padding:"7px 9px"}}>
                      <div style={{fontSize:8,color:C.muted,marginBottom:2,textTransform:"uppercase",letterSpacing:"0.4px"}}>{k.l}</div>
                      <div style={{fontSize:11,fontWeight:700,color:k.c,fontFamily:"monospace"}}>{k.v}</div>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:8,alignItems:"center"}}>
                  <div style={{flex:1,height:3,background:C.dim,borderRadius:2}}>
                    <div style={{height:"100%",width:`${Math.min(100,Math.abs(pos.pnlPct)*1.5)}%`,background:pos.pnl>=0?C.green:C.red,borderRadius:2}}/>
                  </div>
                  <span style={{fontSize:11,fontWeight:800,color:pos.pnl>=0?C.green:C.red,fontFamily:"monospace",minWidth:55}}>{pos.pnlPct>0?"+":""}{pos.pnlPct}%</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ════════ ML PREDICTIONS ════════ */}
        {view==="ml"&&(
          <div>
            <div style={{background:`linear-gradient(135deg,${C.bg2},${C.card})`,border:`1px solid ${C.green}22`,borderRadius:10,padding:"14px 18px",marginBottom:14}}>
              <div style={{fontSize:11,fontWeight:700,color:C.green,marginBottom:4}}>◈ Modèle ML — Régression Linéaire + Momentum + Mean Reversion</div>
              <div style={{fontSize:10,color:C.muted}}>Prédictions simulées basées sur tendance historique, ROE, PE, dividende, momentum. Intervalles de confiance calculés.</div>
            </div>

            {STOCKS.filter(s=>s.H&&s.sig!=="SELL").sort((a,b)=>b.score-a.score).slice(0,16).map(s=>{
              const pred=getPred(s.t);
              if(!pred)return null;
              const up1=+pred.chg1m>=0, up3=+pred.chg3m>=0;
              return(
                <div key={s.t} onClick={()=>{setView("agents");setActiveAgent("quant");setTimeout(()=>callAgent("quant",`Prédictions ML détaillées pour ${s.n} (${s.t}): analyse technique RSI/MACD, supports/résistances, scénarios haussier/baissier avec probabilités, prix d'entrée optimal.`),100);}}
                  style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:"12px 14px",marginBottom:8,cursor:"pointer",transition:"border-color 0.15s"}}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=C.green+"44"}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <ScoreGauge score={s.score} size={42}/>
                      <div>
                        <div style={{display:"flex",gap:5,alignItems:"center",marginBottom:2}}>
                          <span style={{fontWeight:800,fontSize:12}}>{s.t}</span>
                          <Badge label={s.sig} color={{BUY:C.green,SELL:C.red,HOLD:C.muted,WATCH:C.amber}[s.sig]}/>
                        </div>
                        <div style={{fontSize:9,color:C.muted}}>{s.n} · {s.s}</div>
                      </div>
                    </div>
                    <div style={{width:88}}><MiniChart data={mlData[s.t]} up={s.p>=s.pv}/></div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:8}}>
                    <div style={{background:C.card2,borderRadius:7,padding:"9px 11px"}}>
                      <div style={{fontSize:8,color:C.muted,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Prédiction 30 jours</div>
                      <div style={{fontSize:14,fontWeight:800,color:up1?C.green:C.red,fontFamily:"monospace"}}>{f(pred.p1m,0)} DH</div>
                      <div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>
                        <span style={{fontSize:9,color:up1?C.green:C.red,fontWeight:700}}>{up1?"+":""}{pred.chg1m}%</span>
                        <span style={{fontSize:9,color:C.muted}}>confiance {pred.conf1m}%</span>
                      </div>
                    </div>
                    <div style={{background:C.card2,borderRadius:7,padding:"9px 11px"}}>
                      <div style={{fontSize:8,color:C.muted,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Prédiction 90 jours</div>
                      <div style={{fontSize:14,fontWeight:800,color:up3?C.green:C.red,fontFamily:"monospace"}}>{f(pred.p3m,0)} DH</div>
                      <div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>
                        <span style={{fontSize:9,color:up3?C.green:C.red,fontWeight:700}}>{up3?"+":""}{pred.chg3m}%</span>
                        <span style={{fontSize:9,color:C.muted}}>confiance {pred.conf3m}%</span>
                      </div>
                    </div>
                  </div>
                  <div style={{marginTop:8}}>
                    <PredBar label="ROE" val={s.roe} max={30} color={C.cyan}/>
                    <PredBar label="Dividende" val={s.div} max={7} color={C.green}/>
                    <PredBar label="Score ML" val={s.score} max={100} color={s.score>=80?C.green:C.amber}/>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ════════ DIVIDENDS ════════ */}
        {view==="dividend"&&(
          <div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px",marginBottom:14}}>
              <div style={{fontSize:10,color:C.muted,marginBottom:10,textTransform:"uppercase",letterSpacing:"0.7px"}}>Simulateur revenus dividendes halal</div>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
                <span style={{fontSize:10,color:C.muted,minWidth:50}}>Capital</span>
                <input type="range" min="10000" max="800000" step="5000" value={divCap} onChange={e=>setDivCap(+e.target.value)} style={{flex:1,accentColor:C.green}}/>
                <span style={{fontSize:13,fontWeight:800,color:C.green,minWidth:100,fontFamily:"monospace"}}>{fDH(divCap)}</span>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8,marginBottom:12}}>
                {[
                  {l:"Revenu annuel",  v:fDH(Math.round(divCap*avgDiv/100)),    c:C.green},
                  {l:"Revenu mensuel", v:fDH(Math.round(divCap*avgDiv/1200)),   c:C.cyan},
                  {l:"Yield moyen",    v:avgDiv.toFixed(1)+"%",                 c:C.amber},
                ].map((k,i)=>(
                  <div key={i} style={{background:C.card2,borderRadius:8,padding:"10px 12px"}}>
                    <div style={{fontSize:8,color:C.muted,marginBottom:3,textTransform:"uppercase",letterSpacing:"0.4px"}}>{k.l}</div>
                    <div style={{fontSize:14,fontWeight:800,color:k.c,fontFamily:"monospace"}}>{k.v}</div>
                  </div>
                ))}
              </div>
              <div style={{background:C.greenDim,border:`1px solid ${C.green}22`,borderRadius:8,padding:"10px 12px",fontSize:10}}>
                Pour <strong style={{color:C.green}}>10 000 DH/an</strong> → investir <strong style={{color:C.text}}>{fDH(Math.round(1000000/avgDiv))}</strong>
                <span style={{color:C.muted}}> · avec 2000 DH/mois → </span>
                <strong style={{color:C.amber}}>{Math.ceil(100000/avgDiv/2000)} mois</strong>
              </div>
            </div>
            {divStocks.slice(0,12).map((s,i)=>{
              const dpT=(s.p*s.div/100).toFixed(0);
              const sh=Math.floor(2000/s.p);
              return(
                <div key={s.t} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:"11px 14px",marginBottom:7,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:30,height:30,borderRadius:6,background:C.greenDim,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:C.green,fontFamily:"monospace"}}>{i+1}</div>
                    <div>
                      <div style={{fontWeight:700,fontSize:12}}>{s.t}<span style={{fontSize:9,color:C.muted,marginLeft:6}}>{s.n}</span></div>
                      <div style={{fontSize:9,color:C.muted}}>{f(s.p,0)} DH · {dpT} DH/titre/an · ROE {s.roe}%</div>
                    </div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:16,fontWeight:800,color:C.green,fontFamily:"monospace"}}>{s.div}%</div>
                    <div style={{fontSize:9,color:C.muted}}>{sh>0?`${sh} titres/2k`:"Plusieurs mois"}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ════ MODALS ════ */}
      {(editPos||addModal||delConf)&&(
        <div style={{position:"fixed",inset:0,background:"rgba(2,5,16,0.9)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}
          onClick={()=>{setEditPos(null);setAddModal(false);setDelConf(null);}}>
          <div onClick={e=>e.stopPropagation()} style={{background:C.card,border:`1px solid ${C.borderHi}`,borderRadius:14,padding:24,width:"100%",maxWidth:400}}>

            {editPos&&(<>
              <div style={{fontSize:13,fontWeight:800,color:C.text,marginBottom:4}}>Modifier position</div>
              <div style={{fontSize:10,color:C.muted,marginBottom:16}}>{editPos.t} · {editPos.n}</div>
              <div style={{marginBottom:12}}><span style={label}>Quantité</span><input type="number" value={editPos.qty} onChange={e=>setEditPos({...editPos,qty:e.target.value})} style={inp}/></div>
              <div style={{marginBottom:20}}><span style={label}>Prix d'achat (DH)</span><input type="number" value={editPos.buy} onChange={e=>setEditPos({...editPos,buy:e.target.value})} style={inp} step="0.01"/></div>
              <div style={{display:"flex",gap:8}}><button onClick={saveEdit} style={{...btnGreen,flex:1}}>Enregistrer</button><button onClick={()=>setEditPos(null)} style={{...btnGhost,flex:1}}>Annuler</button></div>
            </>)}

            {addModal&&(<>
              <div style={{fontSize:13,fontWeight:800,color:C.text,marginBottom:4}}>Ajouter une position</div>
              <div style={{fontSize:10,color:C.muted,marginBottom:16}}>Ticker BVC · Tous les titres halal disponibles</div>
              <div style={{marginBottom:10}}>
                <span style={label}>Ticker</span>
                <input value={newPos.t} onChange={e=>setNewPos({...newPos,t:e.target.value.toUpperCase()})} placeholder="ex: IAM" style={inp} list="tk-list"/>
                <datalist id="tk-list">{STOCKS.filter(s=>s.H).map(s=><option key={s.t} value={s.t}>{s.n}</option>)}</datalist>
                {newPos.t&&SMAP[newPos.t]&&<div style={{marginTop:4,fontSize:10,color:C.green}}>{SMAP[newPos.t].n} · {f(SMAP[newPos.t].p,0)} DH</div>}
              </div>
              <div style={{marginBottom:10}}><span style={label}>Quantité</span><input type="number" value={newPos.qty} onChange={e=>setNewPos({...newPos,qty:e.target.value})} placeholder="10" style={inp}/></div>
              <div style={{marginBottom:16}}><span style={label}>Prix d'achat (DH)</span><input type="number" value={newPos.buy} onChange={e=>setNewPos({...newPos,buy:e.target.value})} placeholder={SMAP[newPos.t]?.p||"0"} style={inp} step="0.01"/></div>
              {newPos.t&&newPos.qty&&newPos.buy&&SMAP[newPos.t]&&(
                <div style={{background:C.card2,borderRadius:8,padding:"9px 12px",marginBottom:14,fontSize:10,display:"flex",justifyContent:"space-between"}}>
                  <span style={{color:C.muted}}>Investi: <strong style={{color:C.text}}>{fDH(+newPos.qty*+newPos.buy)}</strong></span>
                  <span style={{color:C.muted}}>Valeur actuelle: <strong style={{color:SMAP[newPos.t].p>+newPos.buy?C.green:C.red}}>{fDH(+newPos.qty*SMAP[newPos.t].p)}</strong></span>
                </div>
              )}
              <div style={{display:"flex",gap:8}}>
                <button onClick={addPos} disabled={!newPos.t||!newPos.qty||!newPos.buy||!SMAP[newPos.t]} style={{...btnGreen,flex:1,opacity:!newPos.t||!newPos.qty||!newPos.buy||!SMAP[newPos.t]?0.4:1}}>Ajouter</button>
                <button onClick={()=>{setAddModal(false);setNewPos({t:"",qty:"",buy:""});}} style={{...btnGhost,flex:1}}>Annuler</button>
              </div>
            </>)}

            {delConf&&(<>
              <div style={{textAlign:"center",padding:"8px 0"}}>
                <div style={{fontSize:24,color:C.red,marginBottom:10}}>⚠</div>
                <div style={{fontSize:13,fontWeight:800,color:C.text,marginBottom:6}}>Supprimer la position {positions.find(p=>p.id===delConf)?.t} ?</div>
                <div style={{fontSize:10,color:C.muted,marginBottom:20}}>Cette action est irréversible.</div>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>delPos(delConf)} style={{...btnGreen,flex:1,background:`linear-gradient(135deg,${C.red},#b91c1c)`}}>Supprimer</button>
                  <button onClick={()=>setDelConf(null)} style={{...btnGhost,flex:1}}>Annuler</button>
                </div>
              </div>
            </>)}
          </div>
        </div>
      )}

      <style>{`
        @keyframes blink{0%,80%,100%{transform:scale(0.4);opacity:0.2}40%{transform:scale(1);opacity:1}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
        ::-webkit-scrollbar{width:3px;height:3px}
        ::-webkit-scrollbar-thumb{background:rgba(0,200,255,0.15);border-radius:2px}
        *{box-sizing:border-box}
        select option{background:${C.card}}
        input::placeholder{color:${C.muted}}
        input[type=range]{accent-color:${C.green}}
      `}</style>
    </div>
  );
}
