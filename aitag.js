/* tag "imagem ilustrativa" sobre imagens geradas, sempre visível dentro da área da imagem */
(function(){
var sel=window.AI_TAG_SELECTORS||[];var imgs=[];sel.forEach(function(s){document.querySelectorAll(s).forEach(function(e){if(imgs.indexOf(e)<0)imgs.push(e)})});
var st=document.createElement('style');st.textContent='.ai-tag{position:fixed;left:0;top:0;z-index:30;pointer-events:none;background:rgba(0,0,0,.66);color:rgba(255,255,255,.88);font:500 10px/1 system-ui,sans-serif;padding:5px 9px;border-radius:99px;letter-spacing:.4px;white-space:nowrap;opacity:0;transition:opacity .15s}';document.head.appendChild(st);
var tags=imgs.map(function(){var t=document.createElement('span');t.className='ai-tag';t.textContent='imagem ilustrativa';t.setAttribute('aria-hidden','true');document.body.appendChild(t);return t});
function op(e){var o=1;while(e&&e.nodeType===1){var c=getComputedStyle(e);o*=parseFloat(c.opacity);if(c.visibility==='hidden'||c.display==='none')return 0;e=e.parentElement}return o}
function tick(){var vw=innerWidth,vh=innerHeight;imgs.forEach(function(im,i){var t=tags[i],r=im.getBoundingClientRect();var l=Math.max(r.left,0),rt=Math.min(r.right,vw),tp=Math.max(r.top,0),b=Math.min(r.bottom,vh);var w=rt-l,h=b-tp;
if(w<120||h<120||r.width<80||op(im)<.5){t.style.opacity=0;return}
var tw=t.offsetWidth||110,th=t.offsetHeight||20;var x=Math.max(l+10,8),y=Math.min(b-th-10,vh-th-8);
t.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)';t.style.opacity=1});requestAnimationFrame(tick)}
requestAnimationFrame(tick)})();
