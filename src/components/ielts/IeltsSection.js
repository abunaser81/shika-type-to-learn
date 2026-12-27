'use client';
import {useState} from 'react';
import Listening from './Listening';
import Reading from './Reading';
import Writing from './Writing';
import Speaking from './Speaking';
import Vocabulary from './Vocabulary';
import Grammar from './Grammar';
import MockTest from './MockTest';
const tabs=[['Listening',Listening],['Reading',Reading],['Writing',Writing],['Speaking',Speaking],['Vocabulary',Vocabulary],['Grammar',Grammar],['Mock Test',MockTest]];
export default function IeltsSection(){const [tab,setTab]=useState(0);const Active=tabs[tab][1];return <main style={{maxWidth:900,margin:'0 auto',padding:'24px 16px 60px',fontFamily:'system-ui,sans-serif',color:'#14532d'}}><a href="/" style={{color:'#15803d',fontWeight:800}}>← Shika home</a><h1 style={{fontSize:40,margin:'12px 0 4px'}}>🎓 IELTS Preparation</h1><p>Listening, reading, writing, speaking, vocabulary, grammar and a mock test — practise every module for your target band.</p><nav style={{display:'flex',flexWrap:'wrap',gap:8,margin:'18px 0'}}>{tabs.map(([name],i)=><button key={name} onClick={()=>setTab(i)} style={{padding:'11px 18px',borderRadius:999,border:0,fontWeight:800,cursor:'pointer',background:tab===i?'#15803d':'#dcfce7',color:tab===i?'#fff':'#14532d'}}>{name}</button>)}</nav><Active/></main>;}
