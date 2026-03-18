
const key='relicCartographerV1'; let state;
const $=id=>document.getElementById(id), logEl=$('log');
function log(t){logEl.innerHTML=`<div>${t}</div>`+logEl.innerHTML}
function newGame(){state={energy:20,relics:0,traps:0,hero:0,exit:63,seen:{0:true},cells:[]}; for(let i=0;i<64;i++){let type='empty'; if(i!==0&&i!==63){const r=Math.random(); if(r<.12) type='trap'; else if(r<.22) type='relic'; else if(r<.28) type='boost';} state.cells.push({type,seen:i===0})} save(); render(); log('New expedition launched.')}
function save(){localStorage.setItem(key,JSON.stringify(state))}
function load(){state=JSON.parse(localStorage.getItem(key)||'null'); if(!state)newGame()}
function neighbors(i){const arr=[],x=i%8,y=Math.floor(i/8); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const nx=x+dx,ny=y+dy;if(nx>=0&&nx<8&&ny>=0&&ny<8)arr.push(ny*8+nx)}); return arr}
function move(to){if(!neighbors(state.hero).includes(to)||state.energy<=0)return; state.hero=to; state.energy--; state.cells[to].seen=true; const c=state.cells[to]; if(c.type==='trap'){state.energy-=2; state.traps++; c.type='empty'; log('A trap drains 2 extra energy.')} if(c.type==='relic'){state.relics++; c.type='empty'; log('You recovered a relic.')} if(c.type==='boost'){state.energy+=3; c.type='empty'; log('You found supplies: +3 energy.')} if(state.hero===state.exit){log(`Extraction reached with ${state.relics} relics.`); state.energy=0} if(state.energy<=0&&state.hero!==state.exit) log('Expedition failed. Out of energy.'); save(); render()}
function render(){energy.textContent=state.energy; relics.textContent=state.relics; traps.textContent=state.traps; board.innerHTML=''; state.cells.forEach((c,i)=>{const d=document.createElement('button'); d.className='tile'+(i===state.hero?' hero':'')+(i===state.exit?' goal':'')+(c.seen?' revealed':''); d.textContent=i===state.hero?'🧭':(c.seen?(i===state.exit?'⬢':c.type==='relic'?'◆':c.type==='boost'?'✚':'·'):'?'); d.onclick=()=>move(i); board.appendChild(d)})}
reset.onclick=newGame; load(); render(); log('Explore carefully.')
