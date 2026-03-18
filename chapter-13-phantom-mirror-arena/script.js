
const cvs=document.getElementById('game'),ctx=cvs.getContext('2d'),logEl=document.getElementById('log'); let round=1, player, orb, hist=[], ghostHist=[], tickNo=0,collected=0,keys={};
function log(t){logEl.innerHTML=`<div>${t}</div>`+logEl.innerHTML}
function randOrb(){return {x:30+Math.random()*460,y:30+Math.random()*300}}
function newRound(){ghostHist=hist.slice(); hist=[]; tickNo=0; player={x:40,y:180}; orb=randOrb(); collected=0; roundNo.textContent=round; orbs.textContent=collected; log(`Round ${round} begins.`)}
function step(){let dx=0,dy=0;if(keys['ArrowLeft'])dx=-2;if(keys['ArrowRight'])dx=2;if(keys['ArrowUp'])dy=-2;if(keys['ArrowDown'])dy=2; player.x=Math.max(12,Math.min(508,player.x+dx)); player.y=Math.max(12,Math.min(348,player.y+dy)); hist.push([player.x,player.y]);
ctx.clearRect(0,0,520,360); ctx.fillStyle='#0f172a'; ctx.fillRect(0,0,520,360);
if(ghostHist[tickNo]){const [gx,gy]=ghostHist[tickNo]; ctx.fillStyle='#f472b6'; ctx.beginPath(); ctx.arc(gx,gy,10,0,Math.PI*2); ctx.fill(); if(Math.hypot(player.x-gx,player.y-gy)<18){round++; log('Mirror phantom touched you. New round.'); newRound()}}
ctx.fillStyle='#fde047'; ctx.beginPath(); ctx.arc(orb.x,orb.y,8,0,Math.PI*2); ctx.fill();
ctx.fillStyle='#7dd3fc'; ctx.beginPath(); ctx.arc(player.x,player.y,10,0,Math.PI*2); ctx.fill();
if(Math.hypot(player.x-orb.x,player.y-orb.y)<18){collected++; orbs.textContent=collected; orb=randOrb(); if(collected>=6){round++; log('Arena cleared. Mirror evolves.'); newRound()}}
tickNo++; requestAnimationFrame(step)}
document.addEventListener('keydown',e=>keys[e.key]=true); document.addEventListener('keyup',e=>keys[e.key]=false); newRound(); step()
