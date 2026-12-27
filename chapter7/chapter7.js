/* FINAL CHAPTER — THE PARALLAX CORE
   This chapter uses everything: binary, Fibonacci, symmetry, sequences, modular arithmetic, story memory.
   16 puzzles — must reach 60% to reveal Final Insight.
*/

(function(){
  const questions = [
    { q:"1) Story — The Parallax Core displayed how many overlapping mathematical motifs?", A:"2", B:"3", C:"4", D:"5", correct:"C" },
    { q:"2) Binary — Convert 1110 to decimal.", A:"12", B:"13", C:"14", D:"15", correct:"C" },
    { q:"3) Fibonacci — What is the 7th Fibonacci number?", A:"8", B:"13", C:"21", D:"34", correct:"B" },
    { q:"4) Composite — Add answers of Q2 (14) + Q3 (13).", A:"26", B:"27", C:"28", D:"25", correct:"C" },
    { q:"5) Symmetry — Which digit is vertically and horizontally symmetric?", A:"0", B:"3", C:"7", D:"9", correct:"A" },
    { q:"6) Geometry — Two intersecting circles form what classical figure?", A:"Ellipse", B:"Vesica Piscis", C:"Lune", D:"Segment", correct:"B" },
    { q:"7) Logic — If n=5, what is 2n² - n ?", A:"45", B:"40", C:"20", D:"15", correct:"D" },
    { q:"8) Modular — 29 mod 6 equals?", A:"4", B:"5", C:"3", D:"2", correct:"B" },
    { q:"9) Sequence — Next term: 3, 6, 12, 24…?", A:"36", B:"48", C:"60", D:"72", correct:"B" },
    { q:"10) Inversion callback — Which number is a palindrome?", A:"1231", B:"1441", C:"2213", D:"3142", correct:"B" },
    { q:"11) Binary pattern — 1001 is symmetric because:", A:"Digits mirror perfectly", B:"Sum is prime", C:"Its decimal is 9", D:"It's even", correct:"A" },
    { q:"12) Critical — Take Q8 (5) × Q9 (48).", A:"240", B:"230", C:"48", D:"243", correct:"A" },
    { q:"13) Rooftop reminder — 3,1,4 correspond to?", A:"e", B:"π", C:"phi", D:"i", correct:"B" },
    { q:"14) Logic — If f(n)=n³, then f(3)=?", A:"9", B:"18", C:"27", D:"36", correct:"C" },
    { q:"15) Composite Gate — Add Q12 (240) + Q14 (27).", A:"260", B:"267", C:"247", D:"280", correct:"B" },
    { q:"16) Final — The Parallax Key equals (Q4 + Q15) mod 10. (28 + 267) mod 10 = ?", A:"5", B:"6", C:"7", D:"8", correct:"A" }
  ];

  function render(){
    const area = document.getElementById('questionArea');
    area.innerHTML = '';
    questions.forEach((q,idx)=>{
      const block = document.createElement('div');
      block.className = 'question';
      let html = `<p>${q.q}</p>`;
      ['A','B','C','D'].forEach(l=>{
        html += `<label><input type="radio" name="q${idx}" value="${l}"> ${l}) ${q[l]}</label>`;
      });
      block.innerHTML = html;
      area.appendChild(block);
    });
  }

  const beginBtn = document.getElementById('beginBtn');
  const intro = document.getElementById('intro');
  const quiz = document.getElementById('quiz');

  if(beginBtn){
    beginBtn.addEventListener('click', ()=>{
      intro.classList.add('hidden');
      quiz.classList.remove('hidden');
      render();
      window.scrollTo({top:0,behavior:'smooth'});
    });
  } else render();

  function computeScore(){
    let s=0;
    questions.forEach((q,idx)=>{
      const sel=document.querySelector(`input[name="q${idx}"]:checked`);
      if(sel && sel.value===q.correct) s++;
    });
    return s;
  }

  function revealFact(){
    const facts = [
      "Final Insight: The Parallax Constant is the idea that multiple mathematical domains — sequences, symmetry, binary, geometry — converge to produce a unified key.",
      "Rift Theory: A parallax effect means two perspectives seeing different numeric patterns but producing a single truth.",
      "The Rift responds not to single answers, but composite operations — sums, mod values, and overlaps."
    ];
    document.getElementById('factText').innerText =
      facts[Math.floor(Math.random()*facts.length)];

    document.getElementById('fact').classList.remove('hidden');
    document.getElementById('nextLink').style.display='inline-block';

    try{ localStorage.setItem('projectpi_ch7_solved','1'); }catch(e){}
  }

  window.submitAnswers = function(){
    const score = computeScore();
    const txt=document.getElementById('scoreText');
    txt.innerText = `Score: ${score}/${questions.length} (${Math.round(score/questions.length*100)}%)`;

    if(score >= Math.ceil(questions.length*0.6)){
      revealFact();
    } else {
      txt.style.color='#ffb7b7';
      const g=document.querySelector('.glitch');
      g.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:420});
    }
  };

  document.getElementById('submitBtn')?.addEventListener('click',()=>window.submitAnswers());
  document.getElementById('resetBtn')?.addEventListener('click',()=>{
    document.querySelectorAll('input[type=radio]').forEach(r=>r.checked=false);
    const t=document.getElementById('scoreText');
    t.innerText=''; t.style.color='';
  });

  // Auto-load if solved earlier
  try{
    if(localStorage.getItem('projectpi_ch7_solved')==='1'){
      render();
      intro.classList.add('hidden');
      quiz.classList.remove('hidden');
      revealFact();
    }
  }catch(e){}
})();
