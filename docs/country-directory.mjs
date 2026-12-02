// Local-only progressive enhancement; all links remain available without JS.
export function normalizeSearch(s){return String(s??"").normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().trim()}
export function matchesAuthority(text,category,query,type){return (!type||category===type)&&normalizeSearch(query).split(/\s+/).filter(Boolean).every(term=>normalizeSearch(text).includes(term))}
if(typeof document!=="undefined"){
 const controls=document.getElementById("authority-controls"),input=document.getElementById("authority-query"),type=document.getElementById("authority-type"),status=document.getElementById("authority-result"),cards=[...document.querySelectorAll("#authority-list .authority")];
 if(controls&&input&&type&&status){controls.hidden=false;function render(){let n=0;for(const card of cards){const visible=matchesAuthority(card.textContent,card.dataset.category,input.value,type.value);card.hidden=!visible;if(visible)n++}status.textContent=n+" of "+cards.length+" direct resource links. "+(n?"":"Try the international directories above.")}input.addEventListener("input",render);type.addEventListener("change",render);document.getElementById("authority-reset").addEventListener("click",()=>{input.value="";type.value="";render();input.focus()});render()}
}
