// Keep one design canvas even when WebView2 normalizes an extreme zoom factor.
// This also makes moving/rescaling the window change every control together.
function fitCanvas() {
  const root=document.getElementById('root');
  if(!root)return;
  const scale=Math.min(innerWidth/1280,innerHeight/720);
  root.classList.add('max-design-canvas');
  Object.assign(root.style,{position:'fixed',left:'0',top:'0',width:'1280px',height:'720px',transformOrigin:'0 0',transform:`scale(${scale})`});
}
fitCanvas();
addEventListener('DOMContentLoaded',fitCanvas,{once:true});
addEventListener('resize',fitCanvas);
