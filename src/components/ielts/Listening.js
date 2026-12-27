'use client';
import {useState} from 'react';
import {listening} from '../../lib/ieltsData';
import Quiz from './Quiz';
export default function Listening(){const [show,setShow]=useState(false);const play=()=>{const u=new SpeechSynthesisUtterance(listening.script);u.lang='en-GB';u.rate=0.92;speechSynthesis.cancel();speechSynthesis.speak(u);};return <section><h2>🎧 Listening</h2><p>{listening.title}. Press play, listen carefully, then answer. In the real test you hear the recording once.</p><button onClick={play} style={{background:'#15803d',color:'#fff',border:0,borderRadius:10,padding:'12px 22px',fontWeight:800,cursor:'pointer'}}>▶ Play recording</button> <button onClick={()=>setShow(!show)} style={{borderRadius:10,padding:'12px 22px',fontWeight:700,cursor:'pointer'}}>{show?'Hide':'Show'} transcript</button>{show&&<p style={{background:'#f0fdf4',padding:16,borderRadius:12}}>{listening.script}</p>}<Quiz questions={listening.questions}/></section>;}
