/* LOTUS */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var canvas=$('#wheel'),ctx=canvas.getContext('2d');
var items=$('#items').value.split('\n').map(function(x){return x.trim()}).filter(Boolean);
var colors=['#ffd700','#e8a860','#fff3c4','#d4943a','#ffe866','#c97f2e','#f5d76e','#b8703a'];
var angle=0,spinning=false;
function draw(){
  var cx=200,cy=200,r=195,n=items.length;
  ctx.clearRect(0,0,400,400);
  if(!n){ctx.fillStyle='#8b1a1a';ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();return}
  var slice=Math.PI*2/n;
  for(var i=0;i<n;i++){
    var a0=angle+i*slice-Math.PI/2,a1=a0+slice;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,a0,a1);ctx.closePath();
    ctx.fillStyle=colors[i%colors.length];ctx.fill();
    ctx.strokeStyle='#8b1a1a';ctx.lineWidth=2;ctx.stroke();
    ctx.save();ctx.translate(cx,cy);ctx.rotate(a0+slice/2);ctx.textAlign='right';
    ctx.fillStyle='#5c1010';ctx.font='bold 13px sans-serif';
    var label=items[i].length>6?items[i].slice(0,6)+'…':items[i];
    ctx.fillText(label,r-16,5);ctx.restore();
  }
  ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle='#ffd700';ctx.lineWidth=6;ctx.stroke();
}
function spin(){
  if(spinning||items.length<2){return}
  spinning=true;$('#spinBtn').classList.add('spinning');$('#result').textContent='抽取中…';$('#result').classList.remove('pick');
  var turns=5+Math.floor(Math.random()*3),extra=Math.random()*Math.PI*2;
  var target=angle+turns*Math.PI*2+extra;
  var start=angle,dur=3500,t0=performance.now();
  function frame(t){
    var p=Math.min(1,(t-t0)/dur),ease=1-Math.pow(1-p,4);
    angle=start+(target-start)*ease;draw();
    if(p<1)requestAnimationFrame(frame);
    else{
      spinning=false;$('#spinBtn').classList.remove('spinning');
      var slice=Math.PI*2/items.length;
      var idx=Math.floor((((-angle%(Math.PI*2))+Math.PI*2)%(Math.PI*2))/slice)%items.length;
      $('#result').textContent='✦ '+items[idx]+' ✦';$('#result').classList.add('pick');
    }
  }
  requestAnimationFrame(frame);
}
$('#spinBtn').addEventListener('click',spin);
$('#apply').addEventListener('click',function(){
  items=$('#items').value.split('\n').map(function(x){return x.trim()}).filter(Boolean);
  angle=0;draw();$('#result').textContent='点击中央「抽」字开始';$('#result').classList.remove('pick');
});
draw();
})();
