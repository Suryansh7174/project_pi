/* Chapter 6 — THE THRESHOLD
   - rooftop ambient
   - 14 tougher questions (composite puzzles)
   - scoring & reveal
   - exposes global submitAnswers()
   - saves solved state to localStorage
*/

(function(){
  // ambient floats (subtle)
  const pCount = 40;
  function spawnAmbient(){
    const layer = document.getElementById('ambient');
    if(!layer) return;
    layer.innerHTML = '';
    for(let i=0;i<pCount;i++){
      const el = document.createElement('div');
      el.style.position = 'absolute';
      el.style.width = (Math.random()*6+2)+'px';
      el.style.height = el.style.width;
      el.style.left = (Math.random()*100)+'%';
      el.style.top = (Math.random()*100)+'%';
      el.style.background = Math.random()<0.5 ? 'rgba(255,123,107,0.06)' : 'rgba(107,224,255,0.05)';
      el.style.borderRadius = '50%';
      el.style.opacity = (Math.random()*0.5+0.02).toString();
      layer.appendChild(el);
      const dx = (Math.random()-0.5)*120;
      const dy = (Math.random()-0.5)*120;
      el.animate([{transform:'translate(0,0)'},{transform:`translate(${dx}px,${dy}px)`}],{duration:12000+Math.random()*22000,iterations:Infinity,direction:'alternate'});
    }
  }
  spawnAmbient();

  // tougher questions (14) — composite: story + multi-step math + logic
  const questions = [
    { q:"1) Story — At the Threshold, which two motifs overlapped visibly?", A:"Fibonacci & Binary", B:"Primes & Geometry", C:"Palindromes & Sine", D:"Factorials & Logs", correct:"A" },
    { q:"2) Logic — Binary 1011 in decimal is?", A:"11", B:"13", C:"9", D:"12", correct:"A" },
    { q:"3) Number pattern — The sequence 1,2,3,5,8 corresponds to which series?", A:"Prime", B:"Fibonacci", C:"Geometric", D:"Triangular", correct:"B" },
    { q:"4) Composite — Take Q2 decimal (11). Add Q3's 5th term (8). 11+8=?", A:"18", B:"19", C:"20", D:"21", correct:"B" },
    { q:"5) Geometry — A circle is split into 6 equal slices. Each central angle is?", A:"30°", B:"45°", C:"60°", D:"90°", correct:"C" },
    { q:"6) Fracture clue — A broken circle glyph shows two overlapping circles. The common area between them is called?", A:"Lens", B:"Vesica Piscis", C:"Ellipse", D:"Sector", correct:"B" },
    { q:"7) Algebra — Solve for x: 2x + 3 = 11", A:"4", B:"3", C:"5", D:"2", correct:"A" },
    { q:"8) Sequence — Which next after 2,4,8,16 ?", A:"18", B:"32", C:"24", D:"20", correct:"B" },
    { q:"9) Inference — If a pattern repeats every 5 beats and you heard 12 beats, how many full cycles passed?", A:"2", B:"2.4", C:"2 with remainder 2", D:"3", correct:"C" },
    { q:"10) Critical — The sutra index requires combining letters (A=1,B=2...) for answers of Q1–Q3; if answers are A, A, B => 1+1+2 = ?", A:"3", B:"4", C:"2", D:"5", correct:"A" },
    { q:"11) Binary trick — '1010' equals decimal?", A:"8", B:"10", C:"12", D:"14", correct:"B" },
    { q:"12) Observation — The rooftop pulse showed 3,1,4 (pi). Which constant does this begin?", A:"e", B:"pi", C:"phi", D:"gamma", correct:"B" },
    { q:"13) Logic — If f(n)=n^2, f(6)=?", A:"36", B:"12", C:"18", D:"30", correct:"A" },
    { q:"14) Finale — Combine these: take Q4 answer (19) modulo Q5 angle (60). 19 mod 60 = ?", A:"19", B:"1", C:"-41", D:"null", correct:"A" }
  ];

  // render
  function render(){
    const area = document.getElementById('questionArea');
    if(!area) return;
    area.innerHTML = '';
    questions.forEach((it, idx)=>{
      const block = document.createElement('div');
      block.className = 'question';
      let html = `<p>${it.q}</p>`;
      ['A','B','C','D'].forEach(letter=>{
        html += `<label><input type="radio" name="q${idx}" value="${letter}"> ${letter}) ${it[letter]}</label>`;
      });
      block.innerHTML = html;
      area.appendChild(block);
    });
  }

  // begin
  const beginBtn = document.getElementById('beginBtn');
  const intro = document.getElementById('intro');
  const quiz = document.getElementById('quiz');
  if(beginBtn){
    beginBtn.addEventListener('click', ()=>{
      if(intro) intro.classList.add('hidden');
      if(quiz) quiz.classList.remove('hidden');
      render();
      window.scrollTo({top:0,behavior:'smooth'});
    });
  } else {
    render();
  }

  // scoring
  function computeScore(){
    let s=0;
    questions.forEach((it, idx)=>{
      const sel = document.querySelector(`input[name="q${idx}"]:checked`);
      if(sel && sel.value === it.correct) s++;
    });
    return s;
  }

  function revealFact(){
    const facts = [
      "Threshold Insight: The Rift responds to composite keys — combining Fibonacci indices and binary offsets can produce unlock keys.",
      "Practical tip: Convert binary to decimal, then combine with Fibonacci numbers when puzzles ask composite sums.",
      "Many of the rooftop clues used modular thinking (remainders) — that will be crucial in Chapter 7."
    ];
    const ft = document.getElementById('factText');
    if(ft) ft.innerText = facts[Math.floor(Math.random()*facts.length)];
    const f = document.getElementById('fact');
    if(f) f.classList.remove('hidden');
    const next = document.getElementById('nextLink');
    if(next) next.style.display = 'inline-block';
    try{ localStorage.setItem('projectpi_ch6_solved','1'); }catch(e){}
  }

  // expose global submitAnswers
  window.submitAnswers = function(){
    const score = computeScore();
    const txt = document.getElementById('scoreText');
    if(txt) txt.innerText = `Score: ${score}/${questions.length} (${Math.round((score/questions.length)*100)}%)`;
    if(score >= Math.ceil(questions.length * 0.6)){
      revealFact();
    } else {
      if(txt) txt.style.color = '#ffd1d1';
      const g = document.querySelector('.glitch');
      if(g) g.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:420,iterations:1});
    }
  };

  // attach submit
  const submitBtn = document.getElementById('submitBtn');
  if(submitBtn) submitBtn.addEventListener('click', ()=>{ window.submitAnswers(); });

  // reset
  const resetBtn = document.getElementById('resetBtn');
  if(resetBtn) resetBtn.addEventListener('click', ()=>{
    document.querySelectorAll('input[type=radio]').forEach(el=>el.checked=false);
    const t = document.getElementById('scoreText');
    if(t){ t.innerText=''; t.style.color=''; }
  });

  // auto-load
  try{
    if(localStorage.getItem('projectpi_ch6_solved') === '1'){
      render();
      if(intro) intro.classList.add('hidden');
      if(quiz) quiz.classList.remove('hidden');
      revealFact();
    }
  }catch(e){}
})();
