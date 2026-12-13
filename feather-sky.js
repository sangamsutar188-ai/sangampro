/* Whispering feathers: while a peacock shivers its tail, a few loose feathers
   lift off and drift slowly through the sky of the home page. */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var TAU=Math.PI*2;
  function rnd(a,b){return a+Math.random()*(b-a)}
  function sprite(eye){
    var c=document.createElement('canvas');c.width=96;c.height=252;var g=c.getContext('2d');g.scale(1.2,1.2);g.lineCap='round';
    var s,y,t,len,cols=['#17764a','#1f8f58','#2aa264','#b58e2e','#8fa03a'];
    for(s=-1;s<=1;s+=2)for(y=196;y>56;y-=3){
      t=(199-y)/170;len=10+20*Math.sin(t*2.2+.45)+Math.random()*4;
      g.beginPath();g.moveTo(40,y);g.quadraticCurveTo(40+s*len*.55,y-len*.3,40+s*Math.min(len,36),y-len*(.85+Math.random()*.1));
      g.strokeStyle=cols[(Math.random()*cols.length)|0];g.lineWidth=1.6;g.globalAlpha=.95;g.stroke();
    }
    g.globalAlpha=1;g.beginPath();g.moveTo(40,208);g.lineTo(40,52);g.strokeStyle='#d9c67a';g.lineWidth=1.4;g.stroke();
    if(eye){
      function disc(cy,rx,ry,c0,c1){var q=g.createRadialGradient(36,cy-6,1,40,cy,Math.max(rx,ry));q.addColorStop(0,c0);q.addColorStop(1,c1);g.beginPath();g.ellipse(40,cy,rx,ry,0,0,TAU);g.fillStyle=q;g.fill()}
      disc(46,24,29,'#1c5a34','#052418');disc(46,21.5,26,'#f0d27a','#8a5e14');
      disc(47,17.5,21.5,'#9fe8d4','#1a8f78');disc(48,13.5,17,'#5fd8f0','#0a6c9a');
      g.beginPath();g.ellipse(40,49,7,10,0,0,TAU);g.fillStyle='#16269c';g.fill();
    }
    return c;
  }
  var SP=[sprite(true),sprite(true),sprite(false)];
  var home,cv,g,W=0,H=0,dpr=1,list=[],acc=0,last=null;
  function init(){
    home=document.getElementById('ak-home');if(!home){setTimeout(init,300);return}
    cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
    cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:39;pointer-events:none';
    home.appendChild(cv);g=cv.getContext('2d');
    addEventListener('resize',size);size();requestAnimationFrame(frame);
  }
  function size(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  function spawn(B){
    var s=Math.max(.42,Math.min(1,Math.min(W/1366,H/768)*.82));
    var x=W/2+(B.x||0)*s+rnd(-60,60)*s, y=H-rnd(120,260)*s;
    list.push({x:x,y:y,vx:rnd(-14,14),vy:-rnd(14,30),sz:rnd(26,56),a:rnd(-.8,.8),spin:rnd(-.5,.5),
      ph:rnd(0,TAU),sw:rnd(.5,1.1),amp:rnd(18,46),age:0,life:rnd(8,13),sp:SP[(Math.random()*3)|0]});
  }
  function frame(ts){
    var dt=last===null?0:Math.min(.05,(ts-last)/1000);last=ts;
    if(home.offsetWidth&&!document.hidden){
      var birds=window.__akPeacocks||[],q=0,src=null,i;
      for(i=0;i<birds.length;i++)if(birds[i].quiver>q){q=birds[i].quiver;src=birds[i]}
      if(src&&q>.25&&list.length<9){acc+=dt*q*.9;while(acc>=1){acc--;spawn(src)}}
      g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
      for(i=list.length-1;i>=0;i--){
        var f=list[i];f.age+=dt;
        if(f.age>f.life||f.y<-120){list.splice(i,1);continue}
        f.ph+=dt*f.sw;
        f.x+=(f.vx+Math.sin(f.ph)*f.amp)*dt;f.y+=f.vy*dt;f.vy*=1-.02*dt;
        f.a+=f.spin*dt*(.6+.4*Math.cos(f.ph));
        var u=f.age/f.life,al=Math.min(1,f.age/1.2)*Math.min(1,(1-u)/.3)*.75;
        var h=f.sz*(f.sp.height/f.sp.width),flip=.55+.45*Math.cos(f.ph*1.3);
        g.save();g.globalAlpha=al;g.translate(f.x,f.y);g.rotate(f.a+Math.sin(f.ph)*.35);g.scale(flip,1);
        g.drawImage(f.sp,-f.sz/2,-h*.5,f.sz,h);g.restore();
      }
    }
    requestAnimationFrame(frame);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
