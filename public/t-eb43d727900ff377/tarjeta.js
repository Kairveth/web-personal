'use strict';
async function openCard(){const token=location.hash.slice(1);if(!/^[A-Za-z0-9_-]{43}$/.test(token))throw Error('link');const decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));const payload=decode(document.querySelector('meta[name=tarjeta]').content);const key=await crypto.subtle.importKey('raw',decode(token),'AES-GCM',false,['decrypt']);const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:payload.slice(0,12)},key,payload.slice(12));const data=JSON.parse(new TextDecoder().decode(plain));document.title=data.title;document.querySelector('.top span').textContent=data.to;
const questions=data.q;
const answers=[null,null,null];let step=0;
const stage=document.getElementById('stage'),foot=document.getElementById('foot'),counter=document.getElementById('counter'),bar=document.getElementById('progress');
function el(tag,txt,cls,parent=stage){const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;parent.append(n);return n;}
function btn(txt,fn,cls,parent=foot){const b=el('button',txt,cls,parent);b.type='button';b.onclick=fn;return b;}
function render(focus=true){stage.replaceChildren();foot.replaceChildren();counter.textContent=step===0?'Una caja cerrada':step===4?'Caja abierta':step+' de 3';bar.setAttribute('aria-valuenow',step);bar.firstElementChild.style.width=(step*25)+'%';
let heading;
if(step===0){el('p','Una pequeña sorpresa','eyebrow');heading=el('h1',data.title);el('p',data.intro);btn('Abrir la caja',()=>{step++;render()},'next');}
else if(step===4){el('p','Un plan a tu manera','eyebrow');heading=el('h1',data.end);const list=el('dl');questions.forEach((q,i)=>{const row=el('div','','',list);el('dt',q[0],'',row);el('dd',answers[i],'',row)});el('p',data.note);el('p',data.from,'signature');btn('Cambiar mis elecciones',()=>{step=1;render()});}
else{const q=questions[step-1];el('p',q[0],'eyebrow');heading=el('h1',q[1]);const choices=el('div','','choices');choices.setAttribute('role','group');choices.setAttribute('aria-label',q[0]);let next;q[2].forEach(value=>{const b=btn(value,()=>{answers[step-1]=value;for(const choice of choices.children)choice.setAttribute('aria-pressed',String(choice===b));next.disabled=false;},'choice',choices);b.setAttribute('aria-pressed',String(answers[step-1]===value));});btn('Atrás',()=>{step--;render()});next=btn(step===3?'Ver lo que hay dentro':'Continuar',()=>{step++;render()},'next');next.disabled=answers[step-1]===null;}
heading.tabIndex=-1;if(focus)heading.focus({preventScroll:true});}
render(false);

}
openCard().catch(()=>{document.getElementById('stage').textContent='Para abrir esta tarjeta, utiliza el enlace completo que te han compartido.';});