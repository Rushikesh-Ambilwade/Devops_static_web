(function(){
  var MAX=10935, depthEl=document.getElementById('g-depth'), pEl=document.getElementById('g-press'), lEl=document.getElementById('g-light'),
      dot=document.getElementById('dot'), rail=document.getElementById('rail'), ticks=document.getElementById('ticks');
  // Waypoints: scroll position of each section's top, mapped to its bottom depth.
  var marks=[].slice.call(document.querySelectorAll('[data-depth]'));
  // Rail ticks use a square-root scale so shallow zones stay readable.
  function pos(d){return Math.sqrt(d/MAX)}
  [0,200,1000,4000,6000,10935].forEach(function(d){
    var s=document.createElement('span'); s.style.top=(pos(d)*100)+'%';
    s.textContent=d.toLocaleString('en-US')+' m'; ticks.appendChild(s);
  });
  function depthAt(y){
    var prevD=0, prevY=0;
    for(var i=0;i<marks.length;i++){
      var m=marks[i], top=m.offsetTop, bottom=top+m.offsetHeight, d=+m.dataset.depth;
      if(i===0){ prevY=0; prevD=0; }
      if(y<bottom){
        var startY=(i===0)?0:top, startD=(i===0)?0:prevD;
        var f=Math.min(1,Math.max(0,(y-startY)/(bottom-startY)));
        return startD+(d-startD)*f;
      }
      prevD=d;
    }
    return MAX;
  }
  function light(d){
    if(d<200) return d<10?'full sunlight':'sunlight, fading';
    if(d<1000) return 'dim blue twilight';
    return 'no sunlight';
  }
  function update(){
    var y=window.scrollY+window.innerHeight*0.4;
    var d=Math.round(depthAt(y));
    depthEl.textContent=d.toLocaleString('en-US')+' m';
    var atm=1+d/10;
    pEl.textContent=Math.round(atm).toLocaleString('en-US')+' atm';
    lEl.textContent=light(d);
    var h=rail.clientHeight;
    if(h) dot.style.top=(pos(d)*h-6)+'px';
  }
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  document.getElementById('up').addEventListener('click',function(){window.scrollTo({top:0})});
  update();
})();
