/* Live temple wallpaper: the painted people of the photo walk, plus birds, petals, diyas and fountain sparkle.
   A canvas replaces the static picture: it draws the people-free photo and the cut-out people on top,
   following the wallpaper's zoom and scroll drift. Falls back to the plain picture if anything fails. */
(function(){
  var bg=document.getElementById('temple-bg');if(!bg||!window.requestAnimationFrame)return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var m=/url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(bg).backgroundImage||'');if(!m)return;
  var dir=m[1].replace(/[^\/]*$/,'');
  var ITEMS=[[0, 0, 58, 88, 712, 612, 0, -40], [60, 0, 47, 72, 813, 598, 0, -30], [109, 0, 38, 82, 850, 612, 0, 40], [149, 0, 59, 88, 597, 616, 0, -45], [210, 0, 94, 96, 668, 680, 0, -45], [306, 0, 72, 93, 834, 686, 0, 50], [380, 0, 94, 112, 662, 772, 0, -60], [476, 0, 87, 107, 849, 777, 0, -60], [565, 0, 62, 85, 958, 619, 0, -45], [629, 0, 48, 69, 1014, 661, 0, 36], [679, 0, 70, 68, 1038, 598, 0, 36], [751, 0, 24, 45, 1104, 591, 0, 24], [777, 0, 60, 87, 1216, 654, -34, -14], [839, 0, 61, 84, 325, 654, -34, -15], [902, 0, 40, 48, 264, 612, 22, 9], [944, 0, 27, 51, 327, 599, 0, 22], [973, 0, 27, 50, 379, 598, 0, 22], [0, 114, 46, 63, 480, 589, 0, 24], [48, 114, 53, 76, 531, 654, 0, 34], [103, 114, 56, 58, 1218, 598, -20, -8], [161, 114, 40, 48, 1168, 596, 0, -18], [203, 114, 28, 47, 1312, 599, 0, 20]];
  var plate=new Image(),atlas=new Image(),loaded=0;
  function ok(){if(++loaded===2)start()}
  plate.onload=atlas.onload=ok;plate.src=dir+'temple-plate.jpg';atlas.src=dir+'temple-people.png';
  var TAU=Math.PI*2,IW=1600,IH=900,AMB=1600/1456;
  function rnd(a,b){return a+Math.random()*(b-a)}
  function start(){
    var cv=document.createElement('canvas');cv.id='temple-live';cv.setAttribute('aria-hidden','true');
    var op=getComputedStyle(bg).opacity;
    cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:'+op;
    bg.parentNode.insertBefore(cv,bg.nextSibling);
    var g=cv.getContext('2d'),vw=0,vh=0,dpr=1;
    function size(){vw=innerWidth;vh=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr)}
    size();addEventListener('resize',size);
    /* walkers: every cut-out person group walks in place, drifting a little along its path */
    var W=ITEMS.map(function(it){
      var dl=Math.hypot(it[6],it[7])||1;
      return{ax:it[0],ay:it[1],w:it[2],h:it[3],ox:it[4],oy:it[5],ux:it[6]/dl,uy:it[7]/dl,
        ph:rnd(0,TAU),sp:rnd(3.4,4.4),amp:rnd(5,9),sp2:rnd(.35,.6),p2:rnd(0,TAU),on:0}
    });
    var petals=[],birds=[],drops=[],t0=performance.now(),nextBird=2,PC=['#ff9800','#ffb300','#f06292','#ff7043','#ffd54f'],i;
    function mkPetal(top){return{x:rnd(40,1456-40),y:top?rnd(-30,10):rnd(0,1456*.5),vy:rnd(14,30),ph:rnd(0,TAU),sp:rnd(.6,1.4),s:rnd(2.2,4.2),c:PC[(Math.random()*PC.length)|0],r:rnd(0,TAU)}}
    for(i=0;i<22;i++)petals.push(mkPetal(false));
    function mkBird(){var d=Math.random()<.5?1:-1;return{x:d>0?-30:1456+30,y:rnd(150,330),v:rnd(34,56)*d,s:rnd(5,9),ph:rnd(0,TAU),w:rnd(-4,4)}}
    for(i=0;i<46;i++)drops.push({f:i%2,a:rnd(0,1),sp:rnd(.7,1.4),dx:rnd(-9,9)});
    function glow(x,y,r,c,a){var gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c.replace('A',a));gr.addColorStop(1,c.replace('A',0));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}

    function person(p,tm){
      /* body bob, hip sway and alternate feet lifting: the walking cycle */
      var ph=p.ph+tm*p.sp,s=Math.sin(ph),bob=Math.abs(s)*Math.max(1.1,p.h*.018),
          drift=Math.sin(tm*p.sp2+p.p2)*p.amp,
          cx=p.ox+p.w/2+p.ux*drift,by=p.oy+p.h+p.uy*drift*.5,
          split=Math.round(p.h*.56),lift=Math.max(1,p.h*.032),sway=Math.sin(ph*.5)*Math.max(.6,p.w*.012);
      g.save();g.translate(cx,by);
      /* legs first (starting a little above the waist so no seam opens), left and right halves step in turn */
      var hw=Math.floor(p.w/2),ov=4,lh=p.h-split+ov,ly=Math.max(0,s),ry=Math.max(0,-s);
      g.drawImage(atlas,p.ax,p.ay+split-ov,hw,lh,-p.w/2+sway*.4,-lh-ly*lift,hw,lh);
      g.drawImage(atlas,p.ax+hw,p.ay+split-ov,p.w-hw,lh,-p.w/2+hw+sway*.4,-lh-ry*lift,p.w-hw,lh);
      /* upper body on top, bobbing and swaying */
      g.save();g.translate(sway,-bob);g.rotate(Math.sin(ph*.5)*.012);
      g.drawImage(atlas,p.ax,p.ay,p.w,split+3,-p.w/2,-p.h,p.w,split+3);g.restore();
      g.restore();
    }

    var last=0;
    function frame(ts){
      requestAnimationFrame(frame);
      if(ts-last<33||document.hidden)return;var dt=Math.min(.08,(ts-last)/1000);last=ts;
      if(getComputedStyle(bg).display==='none'){cv.style.visibility='hidden';return}
      cv.style.visibility='visible';bg.style.visibility='hidden';
      var sz=bg.style.backgroundSize.split(' '),Wd=parseFloat(sz[0])||Math.max(vw,vh*IW/IH),pp=bg.style.backgroundPosition.split(' '),oy=parseFloat(pp[1])||0;
      var S=Wd/IW,ox=(vw-Wd)/2,tm=(ts-t0)/1000;
      g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,vw,vh);
      g.translate(ox,oy);g.scale(S,S);
      g.drawImage(plate,0,0,IW,IH);
      var order=W.slice().sort(function(a,b){return(a.oy+a.h)-(b.oy+b.h)});
      order.forEach(function(p){person(p,tm)});
      /* ambient life, drawn in the 1456-wide design space */
      g.save();g.scale(AMB,AMB);
      g.globalCompositeOperation='lighter';glow(728,235,330,'rgba(255,214,120,A)',.10+.04*Math.sin(tm*.8));g.globalCompositeOperation='source-over';
      [[422,742],[1030,744]].forEach(function(fo){
        drops.forEach(function(d){if(d.f!==(fo[0]>700?1:0))return;d.a+=dt*d.sp*.9;if(d.a>1)d.a-=1;
          var u=d.a,x=fo[0]+d.dx*u*1.4,y=fo[1]-52*Math.sin(u*Math.PI)*(.7+.3*d.sp)+u*u*10;
          g.fillStyle='rgba(215,240,255,'+(.85*(1-u*.6))+')';g.beginPath();g.arc(x,y,1.5*(1.1-u*.4),0,TAU);g.fill()})});
      [[578,758],[876,758]].forEach(function(d,k){
        var fl=1+.18*Math.sin(tm*13+k*2)+.1*Math.sin(tm*23+k),sx=Math.sin(tm*9+k)*1.1;
        g.globalCompositeOperation='lighter';glow(d[0],d[1]-4,26,'rgba(255,170,60,A)',.36*fl);g.globalCompositeOperation='source-over';
        g.fillStyle='#ffb300';g.beginPath();g.ellipse(d[0]+sx*.4,d[1]-5,3,7*fl,0,0,TAU);g.fill();
        g.fillStyle='#fff3b0';g.beginPath();g.ellipse(d[0]+sx*.3,d[1]-4,1.4,3.6*fl,0,0,TAU);g.fill()});
      nextBird-=dt;if(nextBird<0&&birds.length<5){birds.push(mkBird());nextBird=rnd(4,9)}
      for(i=birds.length-1;i>=0;i--){var b=birds[i];b.x+=b.v*dt;b.y+=Math.sin(tm*.7+b.ph)*dt*8+b.w*dt;b.ph+=dt*9;
        if(b.x<-60||b.x>1456+60){birds.splice(i,1);continue}
        var wing=Math.sin(b.ph)*b.s*.7,dr=b.v>0?1:-1;g.strokeStyle='rgba(60,35,25,.85)';g.lineWidth=1.3;g.lineCap='round';
        g.beginPath();g.moveTo(b.x-b.s*dr,b.y-wing);g.quadraticCurveTo(b.x-b.s*.3*dr,b.y-wing*.2,b.x,b.y);g.quadraticCurveTo(b.x+b.s*.3*dr,b.y-wing*.2,b.x+b.s*dr,b.y-wing);g.stroke()}
      petals.forEach(function(p){p.y+=p.vy*dt;p.x+=Math.sin(tm*p.sp+p.ph)*16*dt;p.r+=dt*p.sp;if(p.y>819+10){Object.assign(p,mkPetal(true))}
        g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,.55+.45*Math.sin(tm*p.sp*2+p.ph));g.fillStyle=p.c;g.globalAlpha=.85;g.beginPath();g.ellipse(0,0,p.s,p.s*.6,0,0,TAU);g.fill();g.restore()});
      g.restore();
    }
    requestAnimationFrame(frame);
  }
})();
