import {reading} from '../../lib/ieltsData';
import Quiz from './Quiz';
export default function Reading(){return <section><h2>📖 Reading</h2><h3>{reading.title}</h3><p style={{background:'#f0fdf4',padding:18,borderRadius:12,lineHeight:1.8}}>{reading.passage}</p><p>Tip: skim for the main idea first, then scan for keywords in each question.</p><Quiz questions={reading.questions}/></section>;}
