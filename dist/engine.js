export const STITCHES={loom:{name:'Loom / square',description:'Straight rows and columns. Suitable for loom weaving or off-loom square stitch.'},brick:{name:'Brick stitch',description:'Alternating rows shift by half a bead. Begin with a ladder-stitch foundation; shaping needs increases and decreases.'},peyote:{name:'Even-count peyote',description:'Alternating columns shift by half a bead. The first pickup combines stitch rows 1 and 2.'},fuse:{name:'Fuse beads',description:'A square pegboard layout, with one round bead per peg.'}};
export const hexToRgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
export const rgbToHex=rgb=>'#'+rgb.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
export const symbol=i=>String.fromCharCode(65+i);
export function dimensions(cols,rows,stitch,w,h){return {width:(cols+(stitch==='brick'&&rows>1?.5:0))*w,height:(rows+(stitch==='peyote'&&cols>1?.5:0))*h};}
// Peyote starts with the leftmost foundation bead half a bead lower. After
// the combined foundation pickup, the first return pass fills columns 2, 4, ...
// (1-based), skipping the final foundation bead and passing through the next.
export function position(col,row,stitch,w,h){return {x:(col+(stitch==='brick'?(row%2)*.5:0))*w,y:(row+(stitch==='peyote'?(1-col%2)*.5:0))*h};}
export function hitTest(x,y,p){const {cols,rows,stitch,beadW:w,beadH:h}=p;let c=Math.floor(x/w),r=Math.floor(y/h);if(stitch==='brick')c=Math.floor(x/w-(r%2)*.5);if(stitch==='peyote')r=Math.floor(y/h-(1-c%2)*.5);return c>=0&&c<cols&&r>=0&&r<rows?r*cols+c:-1;}
const distance=(a,b)=>{const dr=a[0]-b[0],dg=a[1]-b[1],db=a[2]-b[2];return 2*dr*dr+4*dg*dg+3*db*db;};
export function quantize(samples,limit){
  const valid=samples.filter(Boolean);if(!valid.length)return {palette:[],cells:samples.map(()=>-1)};
  const frequencies=new Map();for(const rgb of valid){const key=rgb.map(v=>Math.round(v/8)*8).join(',');const old=frequencies.get(key);if(old)old.n++;else frequencies.set(key,{rgb,n:1});}
  const points=[...frequencies.values()].sort((a,b)=>b.n-a.n);const centers=[points[0].rgb.slice()];
  while(centers.length<Math.min(limit,points.length)){let best=null,score=-1;for(const pt of points){const d=Math.min(...centers.map(c=>distance(pt.rgb,c)))*Math.sqrt(pt.n);if(d>score){score=d;best=pt.rgb;}}if(score===0)break;centers.push(best.slice());}
  for(let iter=0;iter<12;iter++){const sums=centers.map(()=>[0,0,0,0]);for(const pt of points){let idx=0,d=Infinity;centers.forEach((c,i)=>{const dd=distance(c,pt.rgb);if(dd<d){d=dd;idx=i;}});for(let j=0;j<3;j++)sums[idx][j]+=pt.rgb[j]*pt.n;sums[idx][3]+=pt.n;}sums.forEach((s,i)=>{if(s[3])centers[i]=s.slice(0,3).map(v=>v/s[3]);});}
  const cells=samples.map(s=>{if(!s)return -1;let idx=0,d=Infinity;centers.forEach((c,i)=>{const dd=distance(c,s);if(dd<d){d=dd;idx=i;}});return idx;});
  const counts=centers.map((_,i)=>cells.filter(c=>c===i).length);const order=centers.map((_,i)=>i).filter(i=>counts[i]>0).sort((a,b)=>counts[b]-counts[a]);
  return {palette:order.map((i,n)=>({hex:rgbToHex(centers[i]),symbol:symbol(n),name:`Color ${symbol(n)}`,code:''})),cells:cells.map(c=>c<0?-1:order.indexOf(c))};
}
export function counts(p){const out=p.palette.map(()=>0);p.cells.forEach(c=>{if(c>=0)out[c]++;});return out;}
export function wordRows(p){
 const {cols,rows,cells,stitch}=p;const result=[];
 const add=(label,indices,direction)=>{const values=indices.map(i=>cells[i]);const runs=[];for(const value of values){if(runs.length&&runs.at(-1).color===value)runs.at(-1).count++;else runs.push({color:value,count:1});}result.push({label,indices,direction,runs,total:values.filter(v=>v>=0).length});};
 if(stitch==='peyote'){
  add('Rows 1 + 2',Array.from({length:cols},(_,i)=>i),'Left to right');
  for(let r=1;r<rows;r++){const even=[],odd=[];for(let c=0;c<cols;c++)(c%2?odd:even).push(r*cols+c);add(`Row ${2*r+1}`,odd.reverse(),'Right to left');add(`Row ${2*r+2}`,even,'Left to right');}
 }else for(let r=0;r<rows;r++){const idx=Array.from({length:cols},(_,c)=>r*cols+c);if(r%2)idx.reverse();add(`Row ${r+1}`,idx,r%2?'Right to left':'Left to right');}
 return result;
}
export function analyze(p){
 const occupied=new Set(p.cells.map((v,i)=>v>=0?i:-1).filter(i=>i>=0));let components=0;const seen=new Set();
 for(const seed of occupied){if(seen.has(seed))continue;components++;const todo=[seed];seen.add(seed);while(todo.length){const i=todo.pop(),r=Math.floor(i/p.cols),c=i%p.cols;const neighbors=[[c-1,r],[c+1,r],[c,r-1],[c,r+1]];
 if(p.stitch==='brick'){const d=r%2?1:-1;neighbors.push([c+d,r-1],[c+d,r+1]);}
 if(p.stitch==='peyote'){const d=c%2?-1:1;neighbors.push([c-1,r+d],[c+1,r+d]);}
 for(const [x,y] of neighbors){const n=y*p.cols+x;if(x>=0&&x<p.cols&&y>=0&&y<p.rows&&occupied.has(n)&&!seen.has(n)){seen.add(n);todo.push(n);}}}}
 const gaps=p.cells.some(c=>c===-1);return {total:occupied.size,components,gaps};
}
export function validateProject(raw){
 if(!raw||raw.format!=='beadpaper'||raw.version!==1)throw Error('This is not a supported Beadpaper project.');
 const p=raw.pattern;if(!p||!STITCHES[p.stitch]||!Number.isInteger(p.cols)||!Number.isInteger(p.rows)||p.cols<2||p.cols>160||p.rows<2||p.rows>200)throw Error('Invalid pattern dimensions.');
 if(p.stitch==='peyote'&&p.cols%2)throw Error('Even-count peyote needs an even number of columns.');
 if(!Number.isFinite(p.beadW)||!Number.isFinite(p.beadH)||p.beadW<.2||p.beadW>10||p.beadH<.2||p.beadH>10)throw Error('Invalid bead dimensions.');
 if(!Array.isArray(p.palette)||p.palette.length>24||p.palette.some(c=>!c||!/^#[0-9a-f]{6}$/i.test(c.hex)||typeof c.name!=='string'||c.name.length>80||typeof c.symbol!=='string'||!/^[A-Z0-9]{1,3}$/.test(c.symbol)||typeof c.code!=='string'||c.code.length>80)||new Set(p.palette.map(c=>c.symbol)).size!==p.palette.length)throw Error('Invalid color key.');
 if(!Array.isArray(p.cells)||p.cells.length!==p.cols*p.rows||p.cells.some(c=>!Number.isInteger(c)||c< -1||c>=p.palette.length))throw Error('Invalid bead data.');
 const title=typeof raw.title==='string'?raw.title.slice(0,100):'Untitled pattern';
 return {title,pattern:structuredClone(p),completed:Array.isArray(raw.completed)?raw.completed.filter(i=>Number.isInteger(i)&&i>=0&&i<p.cells.length):[]};
}
export const escapeXML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export const csvCell=s=>'"'+(/^[=+\-@\t\r]/.test(String(s))?"'":'')+String(s).replaceAll('"','""')+'"';
