/* Yusuf's walking, and the screen reacting to him */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.yusufArt)return;
const css=document.createElement('style');css.textContent=`#yStage{height:104px;display:flex;justify-content:center;align-items:flex-end}
#yStage img{height:90px;transform-origin:50% 100%;animation:ybreathe 2.6s ease-in-out infinite;filter:drop-shadow(0 7px 4px #0005)}
@keyframes ybreathe{50%{scale:1.02 .975}}
.ysf img{filter:drop-shadow(0 8px 5px #0006)}.ysf{transform-origin:50% 100%}
.ysf.walk img{animation:ystep .46s ease-in-out infinite!important}
@keyframes ystep{0%,50%,100%{translate:0 0;scale:1.04 .96}25%{translate:0 -9px;rotate:-4deg;scale:.98 1.02}75%{translate:0 -9px;rotate:4deg;scale:.98 1.02}}
.ydust{position:fixed;z-index:255;width:10px;height:6px;border-radius:50%;background:#8fb8ff;pointer-events:none}`;document.head.appendChild(css);
const menu=document.querySelector('.prodTabs'),stage=document.createElement('div');stage.id='yStage';stage.innerHTML='<img alt="Yusuf">';stage.firstChild.src=yusufArt.m;if(menu)menu.after(stage);
const moved=new Map();let items=[],old=null,last=null,air=false,wasWalk=false,step=0,n=0;
function push(x,y,force,reach){for(const e of items){if(e===document.activeElement||e.closest('.ysf'))continue;const r=e.getBoundingClientRect();if(!r.width)continue;
const dx=r.left+r.width/2-x,dy=r.top+r.height/2-y,k=1-Math.hypot(Math.max(0,Math.abs(dx)-r.width/2),dy)/reach;if(k<=0)continue;
const s=moved.get(e)||{x:0,y:0,vx:0,vy:0};s.vx+=Math.sign(dx)*force*k*.5;s.vy+=(dy<0?-.4:1)*force*k;moved.set(e,s)}}
function dust(x,y,count){for(let i=0;i<count;i++){const d=document.createElement('i');d.className='ydust';d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);
d.animate([{opacity:.9},{translate:`${(i%2?1:-1)*(10+Math.random()*30)}px ${-Math.random()*16}px`,scale:2,opacity:0}],450).onfinish=()=>d.remove()}}
function tick(t){requestAnimationFrame(tick);const box=document.querySelector('.ysf');
if(n++%20===0)items=[...document.querySelectorAll('.prodTabBtn,header.hero,.prodSection.active input,.prodSection.active button')];
if(box!==old){const home=stage.getBoundingClientRect(),hx=home.left+home.width/2-50,hy=home.bottom-110;
if(box&&!old&&home.width){const to=[box.style.left,box.style.top];box.style.transition='none';box.style.left=hx+'px';box.style.top=hy+'px';box.offsetWidth;box.style.transition='';[box.style.left,box.style.top]=to;push(hx+50,hy+110,3,160)}
if(!box&&last&&home.width){const g=document.createElement('div');g.className='ysf walk';g.innerHTML='<img alt="">';g.firstChild.src=yusufArt.m;g.className='';g.style.cssText=`position:fixed;z-index:260;left:${last.left}px;top:${last.top}px;pointer-events:none`;g.firstChild.style.cssText='width:90px;height:90px;object-fit:contain;animation:ystep .46s infinite';document.body.appendChild(g);
g.animate([{translate:'0 0'},{translate:`${hx-last.left}px ${hy-last.top}px`}],{duration:900,easing:'ease-in-out'}).onfinish=()=>{g.remove();stage.style.visibility='';push(hx+50,hy+110,4,170)}}
stage.style.visibility=box||last?'hidden':'';old=box;last=null}
if(box){const r={left:box.offsetLeft,top:box.offsetTop,width:box.offsetWidth,bottom:box.offsetTop+box.offsetHeight},img=box.querySelector('img'),ir=img.getBoundingClientRect(),x=r.left+r.width/2,y=r.bottom,vx=last?r.left-last.left:0,vy=last?r.top-last.top:0,speed=Math.hypot(vx,vy),walk=box.classList.contains('walk');
box.style.transform=`rotate(${Math.max(-12,Math.min(6,vx*.5))}deg)`;
if(speed>.6&&t-step>230){step=t;push(x,y,2.2,130);dust(x,y-6,3)}
const lift=r.bottom-ir.bottom;if(lift>18)air=true;else if(air&&lift<6){air=false;push(x,y,7,260);dust(x,y-6,12)}
if(wasWalk&&!walk){push(x,y,3.5,170);dust(x,y-6,6)}wasWalk=walk;last=r}
for(const[e,s]of moved){s.vx=(s.vx-s.x*.12)*.84;s.vy=(s.vy-s.y*.12)*.84;s.x+=s.vx;s.y+=s.vy;
if(Math.abs(s.x)+Math.abs(s.y)+Math.abs(s.vx)+Math.abs(s.vy)<.3){e.style.translate=e.style.rotate='';moved.delete(e)}else{e.style.translate=`${s.x}px ${s.y}px`;e.style.rotate=`${s.x*.25}deg`}}}
requestAnimationFrame(tick)})();
