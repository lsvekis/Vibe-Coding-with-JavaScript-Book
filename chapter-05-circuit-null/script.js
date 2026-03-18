
const pieces=[['N','S'],['E','W'],['N','E'],['E','S'],['S','W'],['W','N']];
let grid=[], movesCount=0; const size=6; const $=id=>document.getElementById(id), logEl=$('log');
function log(t){logEl.innerHTML=`<div>${t}</div>`+logEl.innerHTML}
function rot(piece){const order={N:'E',E:'S',S:'W',W:'N'}; return piece.map(x=>order[x])}
function newGrid(){grid=[]; movesCount=0; for(let i=0;i<size*size;i++){let p=[...pieces[Math.floor(Math.random()*pieces.length)]]; const r=Math.floor(Math.random()*4); for(let j=0;j<r;j++) p=rot(p); grid.push(p)} render(); log('Grid scrambled.')}
function idx(x,y){return y*size+x}
function connects(a,dir){return a.includes(dir)}
function solved(){const q=[0], seen=new Set([0]); while(q.length){const i=q.shift(),x=i%size,y=Math.floor(i/size),p=grid[i]; const dirs=[['N',0,-1,'S'],['E',1,0,'W'],['S',0,1,'N'],['W',-1,0,'E']]; for(const [d,dx,dy,opp] of dirs){const nx=x+dx,ny=y+dy;if(nx<0||nx>=size||ny<0||ny>=size)continue;const ni=idx(nx,ny); if(connects(p,d)&&connects(grid[ni],opp)&&!seen.has(ni)){seen.add(ni); q.push(ni)}}} return seen.has(size*size-1)}
function render(){moves.textContent=movesCount; status.textContent=solved()?'ONLINE':'OFFLINE'; board.innerHTML=''; grid.forEach((p,i)=>{const d=document.createElement('button'); d.className='tile'; const map={N:'↑',E:'→',S:'↓',W:'←'}; d.textContent=p.map(x=>map[x]).join(''); d.onclick=()=>{grid[i]=rot(grid[i]); movesCount++; render(); if(solved())log(`Core connected in ${movesCount} moves.`)}; board.appendChild(d)})}
newGame.onclick=newGrid; newGrid()
