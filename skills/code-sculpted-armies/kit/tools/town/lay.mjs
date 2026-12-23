// A whole walled town laid out by hand, the same for every realm and every build: used by town.mjs (pictures) and speed.mjs (old against new).
// The code runs in the page after studio.scene(); C is the middle of the lawn. Returns how many buildings stand.
export const layTown = (team, age, o = {}) => `(()=>{const g=lab.game,t=g.teams[${team}],cx=Math.round(C.x),cz=Math.round(C.z),W=17,D=12;t.age=${age};
  let n=0;const put=(k,x,z,rot=0)=>{const s=Me[k].size,f=(v)=>Math.round(v-s/2)+s/2;try{const b=g.structure(t,k,f(cx+x),f(cz+z),rot,true);b.age=${age};n++;return b}catch(e){}};
  const rows=[[-8.6,['house','keep','house','abbey','house','smith','house','mill']],[-2.9,['house','barracks','house','hall','house','market','house']],[2.6,['stable','house','range','house','smith','house','workshop','house']],[7.6,['house','farm','farm','mill','house','lookout','camp','house','mine','house']]];
  for(const [z,L] of rows){const w=L.reduce((a,k)=>a+Me[k].size,0),gap=(2*W-2.4-w)/(L.length-1);let x=-W+1.2;for(const k of L){const s=Me[k].size;put(k,x+s/2,z);x+=s+gap}}
  ${o.wall === false ? '' : `for(const [x,z] of [[-W,-D],[W,-D],[-W,D],[W,D],[0,-D]])put('tower',x,z);const at=(x,z)=>[...g.objects.values()].some(b=>b.type==='building'&&Math.abs(b.x-(cx+x))<(b.size+1)/2-.01&&Math.abs(b.z-(cz+z))<(b.size+1)/2-.01);
  put('gate',.5,D+.5,0);put('gate',W+.5,.5,1);const line=${age}<2?'palisade':'wall';
  for(let i=-W;i<=W;i++){for(const z of [-D,D])if(!at(i+.5,z+.5))put(line,i+.5,z+.5)}for(let j=-D;j<=D;j++)for(const x of [-W,W])if(!at(x+.5,j+.5))put(line,x+.5,j+.5);`}
  const K=['swordsman','spearman','archer','villager','knight'];for(let i=0;i<${o.men ?? 40};i++){const r=(i*7.13)%30-15,z=[-5.6,-.2,5.1,10.2,13.6][i%5]+((i*.37)%1-.5)*.7,u=g.spawn(t,K[i%5],cx+r,cz+z);if(u)u.angle=u.front=(i*1.7)%6.28}
  g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);return n+' buildings'})()`
