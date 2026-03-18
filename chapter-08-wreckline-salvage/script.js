
let state; const $=id=>document.getElementById(id), logEl=$('log');
function log(t){logEl.innerHTML=`<div>${t}</div>`+logEl.innerHTML}
function newGame(){state={oxy:18,scrap:0,threat:0,pos:0,cells:[]}; for(let i=0;i<49;i++){let t='empty'; if(i!==0){const r=Math.random(); if(r<.18)t='scrap'; else if(r<.27)t='air'; else if(r<.34)t='drone'} state.cells.push(t)} render(); log('Drift field initialized.')}
function nbr(i){const x=i%7,y=Math.floor(i/7),a=[]; [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const nx=x+dx,ny=y+dy;if(nx>=0&&nx<7&&ny>=0&&ny<7)a.push(ny*7+nx)}); return a}
function step(i){if(!nbr(state.pos).includes(i)||state.oxy<=0)return; state.pos=i; state.oxy--; let t=state.cells[i]; if(t==='scrap'){state.scrap+=2; state.cells[i]='empty'; log('Recovered 2 scrap.')} if(t==='air'){state.oxy+=3; state.cells[i]='empty'; log('Found oxygen tank.')} if(t==='drone'){state.threat+=2; state.oxy-=2; state.cells[i]='empty'; log('Defense drone attack! Lost 2 extra oxygen.')} if(state.oxy<=0) log(`Extraction forced. Final scrap ${state.scrap}.`); render()}
function render(){oxy.textContent=state.oxy; scrap.textContent=state.scrap; threat.textContent=state.threat; board.innerHTML=''; state.cells.forEach((t,i)=>{const b=document.createElement('button'); b.className='tile'+(i===state.pos?' hero':''); b.textContent=i===state.pos?'🧑‍🚀':t==='empty'?'·':t==='scrap'?'◈':t==='air'?'O':'✖'; b.onclick=()=>step(i); board.appendChild(b)})}
newGame.onclick=newGame; newGame()
