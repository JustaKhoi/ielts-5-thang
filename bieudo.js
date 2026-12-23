// Vẽ hình cho đề Writing Task 1. BD(o) trả về một <figure>. Các loại: line, bar, pie, table, flow, svg.
const BD=(()=>{
const el=(t,p={},...k)=>{const e=document.createElement(t);for(const a in p)a==='class'?e.className=p[a]:e.setAttribute(a,p[a]);e.append(...k.flat());return e};
const col=k=>`var(--s${k+1})`,esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const T=(x,y,s,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${esc(s)}</text>`;
const tab=(head,rows)=>el('div',{class:'scroll'},el('table',{},el('thead',{},el('tr',{},head.map(x=>el('th',{},String(x))))),el('tbody',{},rows.map(r=>el('tr',{},r.map(x=>el('td',{},String(x))))))));
const seen=new ResizeObserver(es=>es.forEach(e=>e.target._d?.()));
const step=m=>[1,2,5,10,20,25].find(s=>m/s<=5)||50;
const plot=(o,draw)=>{const box=el('div',{class:'plot'}),tip=el('div',{class:'tip',hidden:''});let W=0;box._d=()=>{const w=box.clientWidth;if(!w||w===W)return;W=w;const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width',w);s.setAttribute('height',o.k==='pie'&&w<440?470:260);s.setAttribute('role','img');s.setAttribute('aria-label',o.title);draw(s,w,tip);box.replaceChildren(s,tip)};seen.observe(box);return box};
const show=(tip,w,x,t,rows)=>{tip.hidden=false;tip.replaceChildren(el('b',{},String(t)),...rows.map(([k,n,v])=>el('div',{},el('i',{style:'background:'+col(k)}),`${n}: ${v}`)));tip.style.left=Math.max(0,Math.min(w-tip.offsetWidth,x-tip.offsetWidth/2))+'px'};
const axis=(o,w,l,r,t,b,H)=>{const m=Math.max(...o.s.flatMap(s=>s[1])),st=step(m),top=Math.ceil(m/st)*st,Y=v=>H-b-v*(H-t-b)/top;let g='';for(let v=0;v<=top;v+=st)g+=`<line x1="${l}" x2="${w-r}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/>`+T(l-8,Y(v)+4,v,'end');return [g,Y]};
const line=o=>plot(o,(s,w,tip)=>{const H=260,l=34,t=14,b=30,lab=w>420,r=lab?Math.max(...o.s.map(q=>q[0].length))*7+18:14,n=o.x.length-1,X=i=>l+i*(w-l-r)/n;let [g,Y]=axis(o,w,l,r,t,b,H);
 o.x.forEach((x,i)=>g+=T(X(i),H-8,x));g+=`<line class="cross" y1="${t}" y2="${H-b}" visibility="hidden"/>`;
 // nhãn cuối đường: đẩy ra nếu dính nhau
 const ys=o.s.map(([,a],k)=>({k,y:Y(a[n])})).sort((a,b)=>a.y-b.y);ys.forEach((q,i)=>{if(i&&q.y-ys[i-1].y<17)q.y=ys[i-1].y+17});
 o.s.forEach(([m,a],k)=>{g+=`<path d="${a.map((v,i)=>(i?'L':'M')+X(i)+' '+Y(v)).join('')}" fill="none" stroke="${col(k)}" stroke-width="2.5" stroke-linejoin="round"/>`+a.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="4.5" fill="${col(k)}" stroke="var(--card)" stroke-width="2"/>`).join('');if(lab)g+=T(X(n)+10,ys.find(q=>q.k===k).y+4,m,'start','lab')});
 s.innerHTML=g;const c=s.querySelector('.cross');s.onpointermove=e=>{const i=Math.max(0,Math.min(n,Math.round((e.clientX-s.getBoundingClientRect().left-l)/((w-l-r)/n))));c.setAttribute('x1',X(i));c.setAttribute('x2',X(i));c.setAttribute('visibility','visible');show(tip,w,X(i),o.x[i],o.s.map(([m,a],k)=>[k,m,a[i]+o.unit]))};s.onpointerleave=()=>{tip.hidden=true;c.setAttribute('visibility','hidden')}});
const bar=o=>plot(o,(s,w,tip)=>{const H=260,l=34,t=22,b=30,m=o.s.length,gw=(w-l)/o.x.length,bw=Math.min(24,(gw-12-(m-1)*2)/m);let [g,Y]=axis(o,w,l,0,t,b,H);
 o.x.forEach((x,i)=>{g+=T(l+i*gw+gw/2,H-8,x,'middle',w<440?'sm':'');o.s.forEach(([,a],k)=>{const x0=l+i*gw+(gw-bw*m-(m-1)*2)/2+k*(bw+2),y=Y(a[i]),q=Math.min(4,bw/2);g+=`<path d="M${x0} ${H-b}V${y+q}q0-${q} ${q}-${q}h${bw-2*q}q${q} 0 ${q} ${q}V${H-b}Z" fill="${col(k)}"/>`+(bw>15?T(x0+bw/2,y-5,a[i],'middle','sm'):'')})});
 s.innerHTML=g;s.onpointermove=e=>{const i=Math.floor((e.clientX-s.getBoundingClientRect().left-l)/gw);if(i<0||i>=o.x.length)return tip.hidden=true;show(tip,w,l+i*gw+gw/2,o.x[i],o.s.map(([n,a],k)=>[k,n,a[i]+o.unit]))};s.onpointerleave=()=>tip.hidden=true});
const pie=o=>plot(o,(s,w,tip)=>{const nar=w<440;s.innerHTML=o.p.map(([name,parts],j)=>{const cx=nar?w/2:w*(j+.5)/o.p.length,cy=(nar?j*235:0)+138,R=Math.min(66,(nar?w:w/o.p.length)*.24);let a=-Math.PI/2,g=T(cx,cy-R-40,name,'middle','lab');parts.forEach(([n,v],k)=>{const b=a+v/50*Math.PI,m=(a+b)/2,P=(r,x)=>`${cx+r*Math.cos(x)} ${cy+r*Math.sin(x)}`,lx=cx+(R+12)*Math.cos(m),ly=cy+(R+16)*Math.sin(m),an=Math.abs(Math.cos(m))<.3?'middle':Math.cos(m)>0?'start':'end';g+=`<path d="M${cx} ${cy}L${P(R,a)}A${R} ${R} 0 ${v>50?1:0} 1 ${P(R,b)}Z" fill="${col(k)}" stroke="var(--card)" stroke-width="2"/>`+T(lx,ly,n,an,'sm')+T(lx,ly+15,v+'%',an,'sm lab');a=b});return g}).join('')});
const one=o=>{const f=el('figure',{class:'bd'},el('figcaption',{},o.title)),leg=o.s&&(o.k==='bar'||o.k==='line')?el('div',{class:'leg'},o.s.map(([n],k)=>el('span',{},el('i',{style:'background:'+col(k)}),n))):null,det=(h,r)=>el('details',{class:'tbl'},el('summary',{},'Xem bảng số liệu'),tab(h,r));
 if(leg)f.append(leg);
 if(o.k==='line')f.append(line(o));if(o.k==='bar')f.append(bar(o));if(o.s)f.append(det(['',...o.x],o.s.map(([n,a])=>[n,...a])));
 if(o.k==='pie')f.append(pie(o),det(['',...o.p.map(p=>p[0])],o.p[0][1].map(([n],i)=>[n,...o.p.map(p=>p[1][i][1])])));
 if(o.k==='table')f.append(tab(o.head,o.rows));
 if(o.k==='flow')f.append(el('ol',{class:'flow'},o.steps.map(x=>el('li',{},x))),...(o.back?[el('p',{class:'mut'},o.back)]:[]));
 if(o.k==='svg'){const d=el('div',{class:'plot'});d.innerHTML=o.svg;f.append(d)}
 return f};
return o=>Array.isArray(o)?el('div',{},o.map(one)):one(o)})();
