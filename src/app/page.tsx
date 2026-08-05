"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Question = { question: string; choices: string[]; answer: number; explanation: string };

const questions: Question[] = [
  { question: "Which engines were offered across the original Boeing 777 family?", choices: ["GE90, PW4000 and Trent 800", "CFM56, V2500 and LEAP-1A", "GE9X only", "Trent 900 and GP7000"], answer: 0, explanation: "Original 777s were offered with GE90, PW4000 or Trent 800 engines. The newer 777X uses the GE9X." },
  { question: "What do the numbers at the end of a runway mean?", choices: ["Runway length in hundreds of metres", "Nearest tenth of its magnetic direction", "Airport elevation", "Takeoffs allowed per hour"], answer: 1, explanation: "Runway 27 points roughly 270° magnetic. The other end is 09, roughly 90° magnetic." },
  { question: "What was the largest aircraft ever built?", choices: ["Airbus A380", "Boeing 747-8", "Antonov An-225 Mriya", "Boeing 777X"], answer: 2, explanation: "The Antonov An-225 Mriya was the largest aircraft ever built. The A380 is the largest passenger aircraft." },
  { question: "What does squawk code 7700 mean?", choices: ["Radio failure", "Unlawful interference", "General emergency", "Low fuel only"], answer: 2, explanation: "7700 means a general emergency. 7600 is radio failure and 7500 signals unlawful interference." },
  { question: "In aviation, what is V1?", choices: ["Flap retraction speed", "Takeoff decision speed", "Maximum landing speed", "Visual approach category"], answer: 1, explanation: "V1 is the critical takeoff decision speed." },
  { question: "Which four forces act on an aeroplane in flight?", choices: ["Lift, gravity, speed and fuel", "Lift, weight, thrust and drag", "Thrust, power, wind and pressure", "Weight, velocity, drag and altitude"], answer: 1, explanation: "The four forces are lift, weight, thrust and drag." },
  { question: "What is the main job of a winglet or raked wingtip?", choices: ["Increase cabin pressure", "Reduce induced drag", "Cool the engines", "Make painting easier"], answer: 1, explanation: "Wingtips reduce induced drag from wingtip vortices, improving fuel efficiency." },
  { question: "Where is an airliner’s APU normally found?", choices: ["Inside the nose cone", "In the tail cone", "In the wing root", "Below the cockpit floor"], answer: 1, explanation: "The auxiliary power unit is usually in the tail and provides power when the main engines are off." },
  { question: "Why can Mach 1 have different speeds at different heights?", choices: ["It depends on air temperature", "It depends only on aircraft weight", "It is always 1,000 km/h", "It changes with runway heading"], answer: 0, explanation: "Mach 1 is the local speed of sound, which changes mainly with air temperature." },
  { question: "What letters identify three parallel runways?", choices: ["A, B and C", "N, S and W", "L, C and R", "1, 2 and 3"], answer: 2, explanation: "Parallel runways use L (left), C (centre) and R (right), viewed from the approach direction." },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const item = questions[current];

  function choose(index: number) {
    if (selected !== null) return;
    setSelected(index);
    if (index === item.answer) setScore((oldScore) => oldScore + 1);
  }
  async function next() {
    if (current === questions.length - 1) {
      const finalScore = score;
      setFinished(true);
      setSaveState("saving");
      const { error } = await supabase.from("quiz_scores").insert({ score: finalScore, question_total: questions.length });
      setSaveState(error ? "error" : "saved");
      return;
    }
    setCurrent((oldQuestion) => oldQuestion + 1);
    setSelected(null);
  }
  function restart() { setCurrent(0); setSelected(null); setScore(0); setFinished(false); setSaveState("idle"); }
  const rank = score === 10 ? "Aviation legend!" : score >= 7 ? "Sky expert!" : score >= 4 ? "First officer!" : "Future pilot!";

  return <main className="site-shell">
    <header className="topbar"><span>✈</span><p>HARD MODE</p><strong>THE PLANE QUIZ</strong></header>
    <section className="hero"><p className="eyebrow">READY FOR TAKEOFF?</p><h1>How much do you really know about planes?</h1><p>Ten tricky questions about aircraft, airports and flying.</p></section>
    {!finished ? <section className="quiz-card" aria-live="polite">
      <div className="quiz-meta"><span>QUESTION {current + 1} / {questions.length}</span><span>SCORE {score}</span></div>
      <div className="progress"><span style={{ width: `${((current + 1) / questions.length) * 100}%` }} /></div>
      <h2>{item.question}</h2>
      <div className="answers">{item.choices.map((choice, index) => {
        const state = selected === null ? "" : index === item.answer ? "correct" : index === selected ? "wrong" : "muted";
        return <button className={`answer ${state}`} key={choice} type="button" onClick={() => choose(index)}><b>{String.fromCharCode(65 + index)}</b>{choice}</button>;
      })}</div>
      {selected !== null && <div className={selected === item.answer ? "result right" : "result not-right"}><p><strong>{selected === item.answer ? "Correct!" : "Not quite!"}</strong> {item.explanation}</p><button className="next-button" type="button" onClick={next}>{current === questions.length - 1 ? "See my result" : "Next question"} →</button></div>}
    </section> : <section className="result-card"><span className="trophy">🏆</span><p className="eyebrow">QUIZ COMPLETE</p><h2>{rank}</h2><p className="score-number">{score}<small> / {questions.length}</small></p><p>You&apos;ve finished the hard plane quiz. Try again for a perfect score!</p>{saveState === "saving" && <p className="save-status">Saving your anonymous score…</p>}{saveState === "saved" && <p className="save-status saved">✓ Score saved!</p>}{saveState === "error" && <p className="save-status error">Score could not be saved yet.</p>}<button className="next-button" type="button" onClick={restart}>Fly again ↻</button></section>}
    <footer>Facts checked with Boeing, the FAA, Airbus and NASA.</footer>
  </main>;
}
