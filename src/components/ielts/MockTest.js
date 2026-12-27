import {mockQuestions} from '../../lib/ieltsData';
import Quiz from './Quiz';
export default function MockTest(){return <section><h2>🏆 Mock Test</h2><p>Mixed listening, reading, vocabulary and grammar questions. Answer all {mockQuestions.length}, then check your score and estimated band: 90%+ ≈ Band 8, 75%+ ≈ Band 7, 60%+ ≈ Band 6, 40%+ ≈ Band 5.</p><Quiz questions={mockQuestions}/></section>;}
