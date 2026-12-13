(function(){
  if(!window.THREE)return;
  var T=THREE,TAU=Math.PI*2,V=function(x,y,z){return new T.Vector3(x,y,z)};
  function lerp(a,b,t){return a+(b-a)*t}
  function clamp(v,a,b){return v<a?a:v>b?b:v}
  function ease(t){t=clamp(t,0,1);return t*t*(3-2*t)}
  function near(v,to,rate,dt){return v+clamp(to-v,-rate*dt,rate*dt)}
  function wrap(a){return Math.atan2(Math.sin(a),Math.cos(a))}
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
  function ell(g,x,y,rx,ry,rot,fill){g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,TAU);g.fillStyle=fill;g.fill()}
  var EYE,PLAIN;
  /* ---- feather sprites. Logical size 80x210, root at (40,200), tip up ---- */
  function feather(hasEye){
    var c=cv(256,672),g=c.getContext('2d');g.scale(3.2,3.2);g.lineCap='round';
    var i,t,y,len,s,a;
    function barb(y,s,len,c,w,al){
      g.beginPath();g.moveTo(40,y);g.quadraticCurveTo(40+s*len*.55,y-len*.3,40+s*Math.min(len,38),y-len*(.85+rnd()*.12));
      g.strokeStyle=c;g.globalAlpha=al;g.lineWidth=w;g.stroke();
    }
    /* separate strands, evenly combed, so each feather reads on its own */
    for(s=-1;s<=1;s+=2)for(y=196;y>52;y-=3.3){
      t=(199-y)/178;len=10+22*Math.sin(t*2.2+.45)+rnd()*5;
      barb(y,s,len,'#06301f',2.5,1);barb(y-.4,s,len,['#17764a','#1f8f58','#12664a','#b58e2e','#2aa264','#8fa03a'][(rnd()*6)|0],1.55,1);
      barb(y-1.1,s,len*.9,'#8fe0a8',.45,.75);
    }
    g.globalAlpha=1;
    g.beginPath();g.moveTo(40,206);g.lineTo(40,50);g.strokeStyle='#d9c67a';g.lineWidth=1.5;g.stroke();
    if(hasEye){
      for(i=0;i<84;i++){a=i/84*TAU;var r=30+rnd()*7;
        g.beginPath();g.moveTo(40+17*Math.cos(a),45+20*Math.sin(a));g.lineTo(40+r*Math.cos(a),42+r*1.15*Math.sin(a));
        g.strokeStyle=['#1d8552','#35a868','#0f5c40','#8a9a30'][i%4];g.lineWidth=1.3;g.stroke()}
      function disc(cy,rx,ry,c0,c1){var q=g.createRadialGradient(36,cy-6,1,40,cy,Math.max(rx,ry));q.addColorStop(0,c0);q.addColorStop(1,c1);ell(g,40,cy,rx,ry,0,q)}
      disc(44,25,30,'#1c5a34','#052418');
      disc(44,22.5,27,'#f0d27a','#8a5e14');        /* bronze gold */
      disc(45,18.5,22.5,'#9fe8d4','#1a8f78');      /* green-teal */
      disc(46,15,18.5,'#5fd8f0','#0a6c9a');        /* cyan-blue */
      g.beginPath();g.moveTo(40,45);g.bezierCurveTo(46,37,55,46,50,55);g.bezierCurveTo(47,60,43,61,40,61);g.bezierCurveTo(37,61,33,60,30,55);g.bezierCurveTo(25,46,34,37,40,45);
      var v=g.createRadialGradient(36,45,1,40,50,13);v.addColorStop(0,'#3f6bff');v.addColorStop(.6,'#16269c');v.addColorStop(1,'#050730');g.fillStyle=v;g.fill();
      ell(g,35,45,2.4,4,.6,'rgba(255,255,255,.55)');
    }
    return c;
  }

  /* ---------- textures ---------- */
  function tex(c,rx,ry){var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry)}return t}
  function scales(base,c1,c2){
    var c=cv(256,256),g=c.getContext('2d'),r,i;g.fillStyle=base;g.fillRect(0,0,256,256);
    for(r=0;r<=20;r++)for(i=0;i<=16;i++){var x=i*16+(r%2)*8,y=r*13;
      var gr=g.createRadialGradient(x,y-3,1,x,y,11);gr.addColorStop(0,rnd()<.5?c1:c2);gr.addColorStop(1,base);ell(g,x,y,9,11,0,gr);
      g.beginPath();g.arc(x,y,9,.35,2.8);g.strokeStyle='rgba(2,12,40,.45)';g.lineWidth=1.2;g.stroke()}
    return c;
  }
  function bars(){
    var c=cv(256,256),g=c.getContext('2d'),i;g.fillStyle='#cdb98f';g.fillRect(0,0,256,256);
    for(i=0;i<256;i+=22){g.beginPath();g.moveTo(i,0);g.bezierCurveTo(i+14,80,i-12,170,i+4,256);g.strokeStyle='#33261a';g.lineWidth=9;g.stroke()}
    for(i=0;i<900;i++){g.fillStyle=rnd()<.5?'rgba(50,30,10,.35)':'rgba(255,240,210,.3)';g.fillRect(rnd()*256,rnd()*256,2,6)}
    var s=g.createLinearGradient(0,150,0,256);s.addColorStop(0,'rgba(150,75,25,0)');s.addColorStop(1,'rgba(150,75,25,.9)');g.fillStyle=s;g.fillRect(0,0,256,256);
    return c;
  }
  /* green-bronze scalloped feathers of the upper back */
  function mantle(){
    var c=cv(256,256),g=c.getContext('2d'),r,i;g.fillStyle='#0b3a2a';g.fillRect(0,0,256,256);
    for(r=18;r>=0;r--)for(i=0;i<=15;i++){var x=i*18+(r%2)*9,y=r*15;
      ell(g,x,y,10,12,0,'#041f16');ell(g,x,y-1,8.6,10.6,0,['#2e9a5a','#1f7f4c','#c8a640','#3fae6c','#8fae48'][(rnd()*5)|0]);ell(g,x,y-3,4,5,0,rnd()<.5?'#c9b24a':'#9fe3b0')}
    return c;
  }
  /* folded wing: fine cream/black barring, rufous flight feathers below */
  function wingBarred(){
    var c=cv(256,256),g=c.getContext('2d'),i;g.fillStyle='#e6d9ba';g.fillRect(0,0,256,256);
    for(i=-4;i<150;i+=6){g.beginPath();g.moveTo(0,i);g.bezierCurveTo(80,i+5,170,i-4,256,i+3);g.strokeStyle='rgba(20,15,10,.9)';g.lineWidth=2.8;g.stroke()}
    var s=g.createLinearGradient(0,120,0,256);s.addColorStop(0,'rgba(150,72,26,0)');s.addColorStop(.55,'rgba(150,72,26,.95)');s.addColorStop(1,'rgba(95,40,16,1)');g.fillStyle=s;g.fillRect(0,120,256,136);
    for(i=0;i<256;i+=9){g.beginPath();g.moveTo(i,150);g.lineTo(i+6,256);g.strokeStyle='rgba(60,25,8,.45)';g.lineWidth=1.6;g.stroke()}
    return c;
  }
  function bodyTex(){
    var c=scales('#0f2a9a','#2a56e0','#1a3cc0'),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
    gr.addColorStop(0,'rgba(3,6,30,0)');gr.addColorStop(.45,'rgba(3,6,30,0)');gr.addColorStop(.8,'rgba(3,6,24,.88)');gr.addColorStop(1,'rgba(2,4,16,.96)');
    g.fillStyle=gr;g.fillRect(0,0,256,256);return c;
  }
  var M,CLOCK={value:0},FLYH=300,FULL=false;
  /* iridescence: colour shifts with viewing angle and a soft glint sweeps across */
  function shine(mat,amt){
    mat.onBeforeCompile=function(sh){
      sh.uniforms.uT=CLOCK;
      sh.vertexShader='varying vec3 vShineP;\n'+sh.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\n vec4 sp=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\n sp=instanceMatrix*sp;\n#endif\n vShineP=(modelMatrix*sp).xyz;');
      sh.fragmentShader='uniform float uT;\nvarying vec3 vShineP;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',
        'float fr=clamp(abs(dot(normal,normalize(vViewPosition))),0.0,1.0);\n'+
        'float h=fract(fr*1.3+vShineP.y*0.006+vShineP.x*0.003+uT*0.07);\n'+
        'vec3 ir=h<0.333?mix(vec3(0.55,0.35,1.0),vec3(0.08,1.0,0.55),h*3.0):h<0.666?mix(vec3(0.08,1.0,0.55),vec3(0.1,0.45,1.0),h*3.0-1.0):mix(vec3(0.1,0.45,1.0),vec3(0.55,0.35,1.0),h*3.0-2.0);\n'+
        'float band=pow(0.5+0.5*sin(vShineP.x*0.03+vShineP.y*0.045-uT*2.2),10.0);\n'+
        'float lum=dot(diffuseColor.rgb,vec3(0.3,0.6,0.1));\n'+
        'outgoingLight+=ir*(lum*0.55+0.02+band*(lum*1.6+0.08))*'+amt.toFixed(2)+';\n#include <opaque_fragment>');
    };
    mat.customProgramCacheKey=function(){return 'shine'+amt};
    return mat;
  }
  function materials(){
    function ph(o){return new T.MeshPhongMaterial(o)}
    M={
      body:ph({map:tex(bodyTex(),3,1),shininess:22,specular:0x1f5a50,emissive:0x04122c}),
      neck:ph({map:tex(scales('#0b2f9c','#1f5ae0','#1445c0'),2,3),shininess:28,specular:0x2a6a88,emissive:0x071a48}),
      head:ph({color:0x1a2cb0,shininess:30,specular:0x2a5a77,emissive:0x061440}),
      wing:ph({map:tex(wingBarred()),shininess:14,specular:0x332a1a,emissive:0x140e06}),
      prim:ph({color:0x8a3f18,shininess:16,specular:0x442a14,emissive:0x1a0a04}),
      mantle:ph({map:tex(mantle(),2,1),shininess:18,specular:0x554422,emissive:0x1c140a}),
      brown:ph({color:0x151522,shininess:10}),
      gold:ph({color:0xd8a93c,shininess:60,emissive:0x3a2a08}),
      white:ph({color:0xf4f0e4,emissive:0x333028}),
      black:ph({color:0x0a0604,shininess:120,specular:0xffffff}),
      beak:ph({color:0xc2ae8e,shininess:50}),
      leg:ph({color:0x8d8279,shininess:25}),
      
      tip:ph({color:0x138ea8,shininess:90,specular:0x99ddee,emissive:0x063a48}),
      eyeF:shine(new T.MeshPhongMaterial({map:tex(EYE),vertexColors:true,alphaTest:.25,alphaToCoverage:true,side:T.DoubleSide,shininess:55,specular:0x33402a}),.3),
      plainF:shine(new T.MeshPhongMaterial({map:tex(PLAIN),vertexColors:true,alphaTest:.25,alphaToCoverage:true,side:T.DoubleSide,shininess:55,specular:0x24381c}),.3)
    };
  }
  function glossy(){shine(M.body,.3);shine(M.neck,.35);shine(M.head,.25)}
  function mesh(geo,mat,parent,x,y,z,sx,sy,sz){var m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);if(sx)m.scale.set(sx,sy,sz);parent.add(m);return m}
  var SPH,CYL,FGEO;
  function geos(){
    SPH=new T.SphereGeometry(1,28,20);
    CYL=new T.CylinderGeometry(1,1,1,9);CYL.translate(0,.5,0);
    /* a feather: root at origin, grows along +y, gently curved so it catches light */
    FGEO=new T.PlaneGeometry(76,190,8,16);FGEO.translate(0,95,0);
    var p=FGEO.attributes.position,i,col=[];
    for(i=0;i<p.count;i++){var t=p.getY(i)/190,u=p.getX(i)/38;
      p.setZ(i,Math.sin(t*Math.PI)*15+t*t*t*12-u*u*13);
      var k=.34+.82*ease(t*1.25);col.push(k,k,k)}
    FGEO.setAttribute('color',new T.Float32BufferAttribute(col,3));
    FGEO.computeVertexNormals();
  }
  /* a tapered body part made from a sphere: narrows toward the tail */
  function taper(front,back,lift){
    var g=new T.SphereGeometry(1,36,26),p=g.attributes.position,i;
    for(i=0;i<p.count;i++){var x=p.getX(i),k=x<0?lerp(1,back,-x):lerp(1,front,x);p.setY(i,p.getY(i)*k+(x<0?x*x*lift:0));p.setZ(i,p.getZ(i)*k)}
    g.computeVertexNormals();return g;
  }
  var UP=V(0,1,0),tv=V(0,0,0);
  function stick(m,a,b,r){tv.subVectors(b,a);var L=tv.length()||1e-3;m.position.copy(a);m.scale.set(r,L,r);m.quaternion.setFromUnitVectors(UP,tv.divideScalar(L))}

  /* ---------- neck: a tube rebuilt every frame along a curve ---------- */
  var NS=22,NR=18;
  function neckGeo(){
    var n=(NS+1)*(NR+1),pos=new Float32Array(n*3),uv=new Float32Array(n*2),idx=[],i,j,g=new T.BufferGeometry();
    for(i=0;i<=NS;i++)for(j=0;j<=NR;j++){uv[(i*(NR+1)+j)*2]=j/NR;uv[(i*(NR+1)+j)*2+1]=i/NS}
    for(i=0;i<NS;i++)for(j=0;j<NR;j++){var a=i*(NR+1)+j,b=a+NR+1;idx.push(a,b,a+1,b,b+1,a+1)}
    g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(idx);return g;
  }
  var cur=new T.CubicBezierCurve3(V(),V(),V(),V()),sd=V(),n1=V(),n2=V(),pt=V(),tg=V();
  function bendNeck(g,a,b){
    cur.v0.copy(a);cur.v1.set(a.x+32,a.y+12,0);cur.v2.set(b.x-24,b.y-34,0);cur.v3.copy(b);
    var p=g.attributes.position.array,i,j,k=0;
    for(i=0;i<=NS;i++){var t=i/NS;cur.getPoint(t,pt);cur.getTangent(t,tg).normalize();
      sd.set(0,0,1);n1.crossVectors(sd,tg).normalize();n2.crossVectors(tg,n1).normalize();
      var r=t<.45?lerp(19,7,ease(t/.45)):lerp(7,5.8,(t-.45)/.55);
      for(j=0;j<=NR;j++){var q=j/NR*TAU,c=Math.cos(q)*r,s=Math.sin(q)*r*.92;
        p[k++]=pt.x+n1.x*c+n2.x*s;p[k++]=pt.y+n1.y*c+n2.y*s;p[k++]=pt.z+n1.z*c+n2.z*s}}
    g.attributes.position.needsUpdate=true;g.computeVertexNormals();
  }

  function makeHead(){
    var h=new T.Group(),i,s;
    mesh(SPH,M.head,h,1,0,0,10.5,8.4,7.2);
    [-1,1].forEach(function(s){
      mesh(SPH,M.white,h,4.2,2.6,s*5.5,7.2,3.6,2);
      mesh(SPH,M.white,h,3.5,-3.4,s*5.6,6.4,3,2.2);
      var e=mesh(SPH,M.black,h,4.6,.3,s*6.4,2.2,2.2,1.6);e.name='eye';
      mesh(SPH,M.white,h,5.4,1.1,s*7.8,.6,.6,.5);
    });
    var up=mesh(new T.ConeGeometry(1,1,14),M.beak,h,15.5,-.6,0,3.6,13,3.2);up.rotation.z=-Math.PI/2-.14;
    var lo=mesh(new T.ConeGeometry(1,1,10),M.beak,h,13.5,-3,0,2,9,2.2);lo.rotation.z=-Math.PI/2-.1;
    var cr=new T.Group();cr.position.set(-1,7,0);h.add(cr);
    for(i=0;i<15;i++){s=(i-7)/7;var b=V(Math.sin(s*1.05)*23-2,Math.cos(s*1.05)*25,s*5*(i%2?1:-1));
      var st=mesh(CYL,M.gold,cr);stick(st,V(s*2,0,0),b,.6);
      mesh(SPH,M.tip,cr,b.x,b.y+1.5,b.z,3,3,2.4)}
    h.userData.crest=cr;return h;
  }

  function makeBird(i){
    var root=new T.Group(),yawG=new T.Group(),body=new T.Group(),legs=new T.Group();root.add(yawG);yawG.add(legs,body);
    var torso=new T.Group();torso.position.y=72;body.add(torso);
    mesh(taper(.95,.45,.3),M.body,torso,-4,0,0,39,24,22).rotation.z=.12;
    mesh(SPH,M.body,torso,20,4,0,19,21,18);
    mesh(taper(.9,.4,.2),M.mantle,torso,-8,13,0,30,13,17).rotation.z=.16;
    mesh(SPH,M.brown,torso,-6,-11,0,24,13,16);
    var wings=[-1,1].map(function(s){
      var w=new T.Group();w.position.set(14,8,s*17);torso.add(w);
      mesh(taper(.8,.12,.5),M.wing,w,-26,-8,s*3,35,14,5.5).rotation.z=.14;
      mesh(taper(.8,.1,.4),M.prim,w,-34,-13,s*2.2,29,6.5,4.4).rotation.z=.1;
      mesh(taper(.9,.3,.3),M.mantle,w,-12,6,s*2.6,27,12.5,5.5).rotation.z=.16;
      return w;
    });
    var ng=neckGeo(),neck=new T.Mesh(ng,M.neck);neck.frustumCulled=false;body.add(neck);
    var head=makeHead();body.add(head);
    var leg=[-1,1].map(function(s){
      var L={s:s,thigh:mesh(SPH,M.brown,legs,0,0,0,8,14,7),up:mesh(CYL,M.leg,legs),lo:mesh(CYL,M.leg,legs),
        foot:mesh(CYL,M.leg,legs),knee:mesh(SPH,M.leg,legs,0,0,0,2.9,2.9,2.9),ankle:mesh(SPH,M.leg,legs,0,0,0,2.8,2.8,2.8),toes:[0,1,2,3].map(function(){return mesh(CYL,M.leg,legs)})};
      return L;
    });
    /* train and fan share the same feathers */
    var rows=[[200,27,1],[170,24,1],[141,21,1],[113,18,1],[87,15,1],[63,13,1],[52,17,0],[36,13,0]],list=[],r,j;
    for(r=0;r<rows.length;r++)for(j=0;j<rows[r][1];j++)list.push({r:r,u:j/(rows[r][1]-1)-.5,len:rows[r][0],eye:rows[r][2],j:j,a:rnd(),b:rnd(),c:rnd()});
    var ne=list.filter(function(f){return f.eye}).length;
    var ie=new T.InstancedMesh(FGEO,M.eyeF,ne),ip=new T.InstancedMesh(FGEO,M.plainF,list.length-ne);
    ie.frustumCulled=ip.frustumCulled=false;body.add(ie,ip);
    var a=0,b=0,col=new T.Color();
    list.forEach(function(f){f.m=f.eye?ie:ip;f.i=f.eye?a++:b++;col.setHSL(0,0,.82+f.c*.18);f.m.setColorAt(f.i,col)});
    var sh=cv(128,128),g=sh.getContext('2d'),gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(50,32,10,.42)');gr.addColorStop(1,'rgba(50,32,10,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
    var shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex(sh),transparent:true,depthWrite:false}));
    shadow.rotation.x=-Math.PI/2;shadow.position.y=.5;yawG.add(shadow);
    return{i:i,root:root,yawG:yawG,body:body,torso:torso,wings:wings,neckGeo:ng,head:head,legs:leg,legG:legs,list:list,ie:ie,ip:ip,shadow:shadow,
      x:null,sd:i?1:-1,alt:0,fly:0,x0:0,z:i?-30:20,yaw:i?Math.PI+.35:-.35,t:i*3.1,state:'sleep',left:1.5+i*3.5,sit:1,eye:1,raise:0,quiver:0,phase:i*.3,gait:0,stride:0,v:0,
      look:0,lookTo:0,peck:0,flap:0,tx:0,tz:0,n:0,spin:0};
  }

  /* ---------- posing ---------- */
  var mt=new T.Matrix4(),X=V(),Y=V(),Z=V(),q0=new T.Quaternion(),q1=new T.Quaternion(),p0=V(),p1=V(),sc=V();
  function basis(q,dir,nrm){Y.copy(dir).normalize();Z.copy(nrm).addScaledVector(Y,-nrm.dot(Y)).normalize();X.crossVectors(Y,Z);mt.makeBasis(X,Y,Z);q.setFromRotationMatrix(mt)}
  var d=V(),nm=V();
  function feathers(B,by){
    var r=ease(B.raise),wheel=ease(r/.85),spread=lerp(.25,3.9,wheel),k,f;
    for(k=0;k<B.list.length;k++){
      f=B.list[k];
      /* walking pose: lying back, tips sweeping just above the ground */
      /* place every eye on a staggered grid over the train, then run its feather there */
      var side=k%2?1:-1,h=k>>1,col=(h/6|0)%10,row=h%6,L0;
      var t=(col+(row%2)*.5+.2)/10,ry=by+2+(row-2.5)*2.2;
      var ex=-50-t*168+f.c*5,top=lerp(by+9,40,Math.pow(t,.8)),bot=Math.max(9,lerp(by-22,9,Math.pow(t,.7)));
      var ey=lerp(bot,top,(row+.5)/6)+(f.a-.5)*5;
      if(!f.eye){ex=-60-f.a*165;ey=lerp(bot,top,f.b)}
      var out=f.eye?10+(9-col)*3.2+row*.3:3+f.b*5;
      p0.set(-24,ry,side*out);
      var vx=ex+24,vy=ey-ry,dist=Math.hypot(vx,vy)||1;
      L0=dist/(f.eye?.86:.95);
      d.set(vx/dist,vy/dist+Math.sin(B.t*2.1+k*.7)*.006,side*.02+Math.sin(B.phase*TAU)*.03*B.gait);
      nm.set(.02,.12,side);basis(q0,d,nm);
      /* display pose: a cupped wheel behind the body */
      var a=f.u*spread+(f.r%2?spread/90:0),shiver=Math.sin(B.t*34+k*1.7)*.009*B.quiver+Math.sin(B.t*3+k*.35)*.008;a+=shiver;
      d.set(-.3+f.r*.075+Math.abs(f.u)*.14+shiver*2,Math.cos(a),Math.sin(a));
      nm.set(1,.12,0);basis(q1,d,nm);
      p1.set(-40+f.r*3.6,by+4-Math.abs(f.u)*16,f.u*24);
      p0.lerp(p1,r);q0.slerp(q1,r);
      var len=lerp(L0,f.len*(1-.08*f.u*f.u),r),w=lerp(.46,f.r<2?.6:.55,r);
      sc.set(w,len/(f.eye?172:186),lerp(.12,1,r));mt.compose(p0,q0,sc);f.m.setMatrixAt(f.i,mt);
    }
    B.ie.instanceMatrix.needsUpdate=B.ip.instanceMatrix.needsUpdate=true;
  }
  function footPos(p,S){
    if(p<.62)return{x:S/2-S*(p/.62),lift:0};
    var q=(p-.62)/.38;return{x:-S/2+S*ease(q),lift:Math.sin(q*Math.PI)*17};
  }
  var hip=V(),knee=V(),ank=V(),foot=V(),tip=V();
  function poseLegs(B,by){
    var sit=ease(B.sit);B.legG.visible=sit<.9&&B.fly<.5;
    var S=44*B.stride,dance=B.state==='dance';
    B.legs.forEach(function(L){
      var f=footPos((B.phase+(L.s>0?.5:0))%1,S);
      if(dance){var st=Math.max(0,L.s*Math.sin(B.t*5.2))*11*B.quiver;f={x:L.s*Math.sin(B.t*2.6)*4*B.quiver,lift:st}}
      hip.set(2,by-12,L.s*9);foot.set(6+f.x,2.2+f.lift,L.s*11);ank.set(foot.x-4-f.lift*.12,foot.y+9,foot.z);
      var dx=ank.x-hip.x,dy=ank.y-hip.y,dd=clamp(Math.hypot(dx,dy),6,69),a=33,c=37;
      var an=Math.atan2(dy,dx)-Math.acos(clamp((a*a+dd*dd-c*c)/(2*a*dd),-1,1));
      knee.set(hip.x+a*Math.cos(an),hip.y+a*Math.sin(an),L.s*10);
      L.thigh.position.set((hip.x+knee.x)/2,(hip.y+knee.y)/2+2,L.s*9);L.thigh.rotation.z=Math.atan2(knee.y-hip.y,knee.x-hip.x)+Math.PI/2;
      tip.addVectors(hip,knee).multiplyScalar(.5);stick(L.up,tip,knee,2.7);stick(L.lo,knee,ank,2.3);stick(L.foot,ank,foot,2.2);
      L.knee.position.copy(knee);L.ankle.position.copy(ank);
      var curl=f.lift/17;
      [[17,0],[13,8],[13,-8],[-8,0]].forEach(function(t,n){tip.set(foot.x+t[0]*(1-curl*.5),Math.max(1.2,foot.y-1-curl*8),foot.z+t[1]*(1-curl*.6));stick(L.toes[n],foot,tip,n<3?1.55:1.3)});
    });
  }
  var nb=V(),hp3=V();
  function pose(B){
    var sit=ease(B.sit),mv=B.gait;
    var by=72-sit*46+Math.sin(B.phase*TAU*2)*2*mv+Math.sin(B.t*1.8)*.6;
    B.torso.position.y=by;B.torso.rotation.x=Math.sin(B.phase*TAU)*.045*mv;
    B.torso.scale.setScalar(1+Math.sin(B.t*1.8)*.008);
    var up=ease(B.raise),fl=ease(B.fly);B.torso.rotation.z=up*.35+fl*.18;
    B.wings.forEach(function(w,n){var s=n?1:-1;w.rotation.x=-s*(B.flap*.9+up*.12)+s*fl*(Math.sin(B.t*11)*.8+.15);w.rotation.y=s*fl*1.3;w.scale.set(1+fl*.7,1+fl*.5,1+fl*.6);w.rotation.z=-up*.35+Math.sin(B.t*30)*.02*B.quiver-fl*.1});
    var hu=(B.phase*2)%1,thrust=(hu<.68?.5-hu/.68:-.5+ease((hu-.68)/.32))*15*mv;
    var hx=54+thrust,hy=by+90+Math.sin(B.t*1.3)*1.4*(1-mv);
    hx=lerp(hx,34,up);hy=lerp(hy,by+92,up);hx=lerp(hx,66,fl);hy=lerp(hy,by+78,fl);
    hx=lerp(hx,72,B.peck);hy=lerp(hy,22,B.peck);
    hx=lerp(hx,38,sit);hy=lerp(hy,by+40,sit);
    nb.set(24+up*-4,by+4+up*6,0);hp3.set(hx,hy,0);bendNeck(B.neckGeo,nb,hp3);
    B.head.position.copy(hp3);
    B.head.rotation.set(0,B.look*.8+Math.sin(B.t*2.3)*.2*B.quiver,-B.peck*1.0-sit*.3);
    B.head.userData.crest.rotation.x=Math.sin(B.t*5)*.04+Math.sin(B.t*17)*.05*B.quiver;
    B.head.children.forEach(function(c){if(c.name==='eye')c.scale.y=2.2*(1-B.eye*.9)});
    poseLegs(B,by);feathers(B,by);
    var long=lerp(150,90,up);B.shadow.scale.set(long+sit*30,lerp(56,130,up),1);B.shadow.position.x=lerp(-42,0,up);B.shadow.position.y=.5-B.alt;B.shadow.scale.multiplyScalar(Math.max(.25,1-B.alt/300));
  }

  /* ---------- behaviour ---------- */
  function step(B,dt,half){
    B.t+=dt;B.left-=dt;
    var st=B.state,speed=0;
    if(B.x===null)B.x=B.sd*half;
    function go(s,t){B.state=s;B.left=t}
    function turnTo(want,rate){var e=wrap(want-B.yaw);B.yaw+=clamp(e,-rate*dt,rate*dt);return e}
    if(st==='sleep'){if(B.left<=0)go('wake',2.6)}
    else if(st==='wake'){B.flap=B.left<1.2?Math.abs(Math.sin(B.t*13))*clamp(B.left,0,1):0;if(B.left<=0){B.flap=0;go('idle',1.6)}}
    else if(st==='idle'){
      if(B.left<=0){
        var side=B.sd,inner=Math.min(Math.max(170,half*.22),half-60);
        B.n++;
        if(B.goHome===true){B.goHome=false;if(rnd()<.25&&!(window.__akPeacocks||[]).some(function(o){return o!==B&&o.state==='fly'})){B.x0=B.x;go('fly',12)}else go('dance',13)}
        else{
          B.goHome=B.goHome===false;           /* first leg goes out, the next comes back */
          B.tx=side*(B.goHome?half:inner);B.tz=rnd()*90-45;go('walk',0);
        }
      }
    }
    else if(st==='walk'){
      var dx=B.tx-B.x,dz=B.tz-B.z,dist=Math.hypot(dx,dz),e=turnTo(Math.atan2(-dz,dx),1.7);
      speed=Math.min(48,10+dist*.9)*clamp(1.25-Math.abs(e),.25,1);
      if(Math.abs(dx)<10)go('idle',B.goHome?.6:1.2+rnd());
    }
    else if(st==='dance'){
      var el=13-B.left,cam=-Math.PI/2;
      /* face the viewer, then rock side to side and show the back once */
      var want=cam;
      if(el>3.2&&el<6)want=cam+Math.sin((el-3.2)*2.2)*.6;
      else if(el>=6&&el<8.6)want=cam+Math.PI;
      else if(el>=8.6&&el<10.8)want=cam+Math.sin((el-8.6)*2.6)*.5;
      turnTo(want,1.9);
      B.raise=clamp((el-.8)/2,0,1)*clamp((12.4-el)/1.5,0,1);
      B.quiver=ease((el-2.6)/.8)*(1-ease((el-10.6)/.8));
      if(B.left<=0){B.raise=B.quiver=0;B.goHome=undefined;go('idle',1.4)}
    }
    else if(st==='fly'){
      /* take off, sweep across the whole page to the far side, bank round and come back home */
      var p=clamp(1-B.left/12,0,1),far=-B.sd*half;
      B.x=B.x0+(far-B.x0)*(1-Math.cos(TAU*p))/2;
      var env=ease(Math.min(1,p*7))*ease(Math.min(1,(1-p)*7));
      B.alt=env*FLYH*(.25+.75*Math.abs(Math.sin(TAU*p)))+Math.sin(B.t*11)*3*env;
      B.z=near(B.z,0,40,dt);
      turnTo(((far-B.x0)>0)===(p<.5)?0:Math.PI,4.5);
      if(B.left<=0){B.alt=0;B.goHome=undefined;go('idle',1.4)}
    }
    B.v=near(B.v,speed,55,dt);
    B.stride=near(B.stride,B.v>1?clamp(.35+B.v/70,0,1):0,1.8,dt);
    B.gait=near(B.gait,B.v>1?Math.min(1,B.v/30):0,2.5,dt);
    if(B.v>.2){B.phase+=B.v*dt*.62/(44*Math.max(B.stride,.35));B.x+=Math.cos(B.yaw)*B.v*dt;B.z-=Math.sin(B.yaw)*B.v*dt}
    var inn=Math.min(Math.max(170,half*.22),half-60);if(st!=='fly')B.x=B.sd>0?clamp(B.x,inn,half+30):clamp(B.x,-half-30,-inn);B.z=clamp(B.z,-80,80);
    B.sit=near(B.sit,st==='sleep'?1:0,.55,dt);B.fly=near(B.fly,st==='fly'?1:0,2.2,dt);
    B.eye=near(B.eye,st==='sleep'?1:(B.t%4.2<.14?1:0),8,dt);
    if(rnd()<dt*.6)B.lookTo=rnd()*2-1;
    B.look=near(B.look,st==='idle'?B.lookTo:0,2,dt);
    B.peck=near(B.peck,st==='idle'&&B.goHome===false&&B.left>.3&&B.left<1.3?1:0,2.2,dt);
  }

  /* ---------- meadow: grass + wild flowers where the peacocks walk ---------- */
  var MEADOW=null,MHALF=-1;
  var SWAYFN='float sway(vec3 b,float h){return (sin(uT*1.6+b.x*.035+b.z*.05)*3.6+sin(uT*2.9+b.x*.09)*1.4)*h*h;}\n';
  function bladeGeo(){
    var g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute([-1,0,0, 1,0,0, -.62,.5,0, .62,.5,0, 0,1,0],3));
    g.setIndex([0,1,2, 1,3,2, 2,3,4]);return g;
  }
  function grassMaterial(){
    return new T.ShaderMaterial({uniforms:{uT:CLOCK},side:T.DoubleSide,
      vertexShader:'uniform float uT;varying vec3 vC;\n'+SWAYFN+
        'void main(){vec4 p=instanceMatrix*vec4(position,1.);vec3 b=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]);p.x+=sway(b,position.y);vC=instanceColor*(.42+.7*position.y);gl_Position=projectionMatrix*viewMatrix*modelMatrix*p;}',
      fragmentShader:'varying vec3 vC;\nvoid main(){gl_FragColor=vec4(vC,1.);\n#include <colorspace_fragment>\n}'});
  }
  function flowerMaterial(map){
    return new T.ShaderMaterial({uniforms:{uT:CLOCK,map:{value:map}},side:T.DoubleSide,
      vertexShader:'uniform float uT;varying vec2 vUv;\n'+SWAYFN+
        'void main(){vUv=uv;vec4 p=instanceMatrix*vec4(position,1.);vec3 b=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]);p.x+=sway(b,1.);gl_Position=projectionMatrix*viewMatrix*modelMatrix*p;}',
      fragmentShader:'uniform sampler2D map;varying vec2 vUv;\nvoid main(){vec4 t=texture2D(map,vUv);if(t.a<.5)discard;gl_FragColor=vec4(t.rgb,1.);\n#include <colorspace_fragment>\n}'});
  }
  function flowerTex(petal,center,n){
    var c=cv(96,96),g=c.getContext('2d'),i;
    for(i=0;i<n;i++){g.save();g.translate(48,48);g.rotate(i/n*TAU);
      g.beginPath();g.ellipse(0,-23,10.5,19,0,0,TAU);g.fillStyle=petal;g.fill();
      g.lineWidth=1.6;g.strokeStyle='rgba(60,20,40,.35)';g.stroke();g.restore()}
    g.beginPath();g.arc(48,48,10,0,TAU);g.fillStyle=center;g.fill();
    g.lineWidth=1.6;g.strokeStyle='rgba(70,40,0,.45)';g.stroke();
    var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
  }
  function groundTex(wd){
    var c=cv(512,256),g=c.getContext('2d'),i;g.fillStyle='#1c4d2a';g.fillRect(0,0,512,256);
    for(i=0;i<500;i++){g.globalAlpha=.16+Math.random()*.2;
      var bx=Math.random()*512,by=Math.random()*256,rx=10+Math.random()*34,ry=4+Math.random()*12;
      g.fillStyle=['#2b6b36','#143d22','#3a7d3c','#4b8a3a'][(Math.random()*4)|0];
      [-512,0,512].forEach(function(o){g.beginPath();g.ellipse(bx+o,by,rx,ry,0,0,TAU);g.fill()})}
    g.globalAlpha=1;g.globalCompositeOperation='destination-in';
    var r=g.createLinearGradient(0,0,0,256);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.3,'rgba(0,0,0,.9)');r.addColorStop(1,'rgba(0,0,0,1)');
    g.fillStyle=r;g.fillRect(0,0,512,256);
    var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.repeat.set(Math.max(1,wd/420),1);return t;
  }
  function buildMeadow(scene,vw){
    if(Math.abs(vw-MHALF)<6)return;MHALF=vw;
    if(MEADOW){scene.remove(MEADOW);MEADOW.traverse(function(o){if(o.geometry&&!o.userData.keep)o.geometry.dispose();if(o.material&&!o.userData.keep)o.material.dispose()})}
    var grp=new T.Group(),R=Math.random,D=new T.Object3D(),col=new T.Color(),i;
    /* ONE continuous strip, edge to edge across the whole page width, down to the bottom edge */
    var x0=-vw/2-60,x1=vw/2+60,z0=-95,z1=300,W=x1-x0,area=W*(z1-z0);
    var NB=Math.min(22000,Math.round(area/26)),NF=Math.min(260,Math.round(area/2400));
    var bg=bladeGeo(),gm=grassMaterial(),palette=['#2f7d32','#3f9a3a','#5aae45','#8bc34a','#256b34','#6fa83a','#9ccc4f','#b5a642'];
    var pg=new T.PlaneGeometry(W,z1-z0+40);pg.rotateX(-Math.PI/2);
    var gd=new T.Mesh(pg,new T.MeshBasicMaterial({map:groundTex(W),transparent:true,depthWrite:false}));
    gd.position.set(0,-.6,(z0+z1)/2+20);gd.renderOrder=-2;grp.add(gd);
    var gi=new T.InstancedMesh(bg,gm,NB);gi.frustumCulled=false;
    for(i=0;i<NB;i++){
      var u=R(),v=Math.sqrt(R()),x=x0+u*W,z=z0+v*(z1-z0);   /* a little denser toward the front */
      var tp=Math.min(1,v*5)*.65+.35;
      var h=(4+R()*9)*tp*(1+v*.15)*(R()<.06?1.6:1);
      D.position.set(x,0,z);D.rotation.set(0,R()*Math.PI,(R()-.5)*.55);D.scale.set(1.5+R()*1.6,h,1);D.updateMatrix();
      gi.setMatrixAt(i,D.matrix);gi.setColorAt(i,col.set(palette[(R()*palette.length)|0]));
    }
    gi.instanceMatrix.needsUpdate=true;gi.instanceColor.needsUpdate=true;grp.add(gi);
    var cl=[],k,all=[];for(k=0;k<26;k++)cl.push([x0+R()*W,z0+R()*(z1-z0)]);
    for(i=0;i<NF;i++){var px,pz;
      if(R()<.62){var c0=cl[(R()*cl.length)|0];px=c0[0]+(R()+R()+R()-1.5)*46;pz=c0[1]+(R()+R()+R()-1.5)*34}else{px=x0+R()*W;pz=z0+R()*(z1-z0)}
      px=Math.max(x0+10,Math.min(x1-10,px));pz=Math.max(z0+8,Math.min(z1-8,pz));
      all.push([px,pz,10+R()*13,6+R()*4,(R()*FLOWERS.length)|0,(R()-.5)*.5]);
    }
    var stem=new T.InstancedMesh(bg,gm,all.length);stem.frustumCulled=false;
    all.forEach(function(f,j){D.position.set(f[0],0,f[1]);D.rotation.set(0,0,0);D.scale.set(.9,f[2],1);D.updateMatrix();stem.setMatrixAt(j,D.matrix);stem.setColorAt(j,col.set('#3c8f3f'))});
    stem.instanceMatrix.needsUpdate=true;stem.instanceColor.needsUpdate=true;grp.add(stem);
    var pgeo=new T.PlaneGeometry(1,1);
    FLOWERS.forEach(function(F,t){
      var list=all.filter(function(f){return f[4]===t});if(!list.length)return;
      var mi=new T.InstancedMesh(pgeo,F.mat,list.length);mi.frustumCulled=false;mi.userData.keep=true;
      list.forEach(function(f,j){D.position.set(f[0],f[2],f[1]+1);D.rotation.set(-.12,0,f[5]);D.scale.set(f[3],f[3],1);D.updateMatrix();mi.setMatrixAt(j,D.matrix)});
      mi.instanceMatrix.needsUpdate=true;grp.add(mi);
    });
    MEADOW=grp;scene.add(grp);
  }
  var FLOWERS=null;
  function makeFlowers(){
    var defs=[['#f48fb1','#ffd54f',5],['#ffffff','#f9a825',6],['#ffd740','#e65100',8],['#9575cd','#ffeb3b',5],['#ff7043','#ffe082',6],['#64b5f6','#fff59d',5]];
    FLOWERS=defs.map(function(d){return{mat:flowerMaterial(flowerTex(d[0],d[1],d[2]))}});
  }
  function init(){
    var home=document.getElementById('ak-home');
    if(!home){setTimeout(init,300);return}
    if(home.querySelector('.akpk'))return;
    var R;
    try{R=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch(e){return}
    EYE=feather(true);PLAIN=feather(false);materials();glossy();geos();makeFlowers();
    var el=R.domElement;el.className='akpk';el.setAttribute('aria-hidden','true');home.appendChild(el);
    var scene=new T.Scene(),cam=new T.PerspectiveCamera(20,2,10,8000);
    scene.add(new T.HemisphereLight(0xfff6e6,0x4a3a28,1.9));
    var sun=new T.DirectionalLight(0xfff0d0,2.9);sun.position.set(-.5,1,.8);scene.add(sun);
    var rim=new T.DirectionalLight(0x9fd8ff,1.2);rim.position.set(.8,.4,-.6);scene.add(rim);
    var birds=[makeBird(0),makeBird(1)];birds.forEach(function(B){scene.add(B.root)});
    window.__akPeacocks=birds;
    var half=300,key='';
    function size(){
      var s=clamp(Math.min(innerWidth/1366,innerHeight/768)*.82,.42,1),w=document.documentElement.clientWidth,h=FULL?Math.max(Math.round(370*s),innerHeight):Math.round(370*s);
      var k=w+'x'+h;if(k===key)return;key=k;
      R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));R.setSize(w,h);
      var vh=h/s,vw=w/s,elev=.16,dist=vh/2/Math.tan(10*Math.PI/180),cy=vh/2-48;
      FLYH=Math.max(60,Math.min(innerHeight/s-240,430));cam.aspect=w/h;cam.position.set(0,cy+dist*Math.sin(elev),dist*Math.cos(elev));cam.lookAt(0,cy,0);cam.updateProjectionMatrix();
      half=Math.max(vw/2-215,vw*.2);
      buildMeadow(scene,vw);
    }
    var still=matchMedia('(prefers-reduced-motion:reduce)').matches,last=null;
    if(still)birds.forEach(function(B){B.sit=B.eye=0;B.state='idle'});
    function frame(ts){
      var dt=last===null?0:Math.min(.05,(ts-last)/1000);last=ts;
      if(home.offsetWidth&&!document.hidden){FULL=birds.some(function(B){return B.state==='fly'||B.fly>.02||B.alt>.5});
        size();
        birds.forEach(function(B){step(B,still?0:dt,half);pose(B);B.root.position.set(B.x,B.alt,B.z);B.yawG.rotation.y=B.yaw});
        CLOCK.value=ts/1000;R.render(scene,cam);
      }
      if(!still)requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    if(still)addEventListener('resize',function(){requestAnimationFrame(frame)});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();