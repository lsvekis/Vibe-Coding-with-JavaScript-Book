
let state={signal:75,power:70,panic:20,night:1}; const logEl=document.getElementById('log');
function log(t){logEl.innerHTML=`<div>${t}</div>`+logEl.innerHTML}
function render(){signalVal.textContent=state.signal; powerVal.textContent=state.power; panicVal.textContent=state.panic; nightVal.textContent=state.night}
function ghostEvent(){const r=Math.random(); if(r<.33){state.signal-=12; log('A whisper storm tears through the feed.')} else if(r<.66){state.power-=10; log('Lights flicker as something drains the generators.')} else {state.panic+=15; log('Viewers flood the lines in panic at what they saw.')} if(state.signal<0)state.signal=0; if(state.power<0)state.power=0}
fixSignal.onclick=()=>{state.signal=Math.min(100,state.signal+18); state.power=Math.max(0,state.power-4); render(); log('Signal stabilizers engaged.')}
restorePower.onclick=()=>{state.power=Math.min(100,state.power+16); state.panic+=4; render(); log('Power rerouted across the station.')}
calmAudience.onclick=()=>{state.panic=Math.max(0,state.panic-14); state.signal-=4; render(); log('You cut to a reassuring segment.')}
advance.onclick=()=>{state.night++; state.panic+=Math.max(2,20-Math.floor((state.signal+state.power)/10)); ghostEvent(); if(state.panic>=100){log('The broadcast collapses into chaos. Resetting station.'); state={signal:75,power:70,panic:20,night:1}} render()}
render(); log('Broadcast begins.')
