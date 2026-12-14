import {useState,useEffect} from 'react';
export default function DemoPlayer({title,video}) {
 const [playing,setPlaying]=useState(false),[position,setPosition]=useState(0);
 useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setPosition(p=>Math.min(p+1,120)),1000);return()=>clearInterval(timer)},[playing]);
 useEffect(()=>{if(position===120)setPlaying(false)},[position]);
 return <div className="demo-player"><small>DEMO · Ingen mediefil</small>{video&&<div className="demo-screen">{playing?'Simuleret afspilning':'▶'}<span>{title}</span></div>}<div className="demo-controls"><button onClick={()=>{if(position===120)setPosition(0);setPlaying(p=>!p)}}>{playing?'Ⅱ':'▶'}</button><input aria-label="Afspilningsposition" type="range" min="0" max="120" value={position} onChange={e=>setPosition(+e.target.value)}/><span>{Math.floor(position/60)}:{String(position%60).padStart(2,'0')}</span></div></div>
}
