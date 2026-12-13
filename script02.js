(function(){
  var c=500,P='#b5622a',M='#c98a5a',seed=11;
  function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
  function pt(r,deg){var a=deg*Math.PI/180;return [(c+r*Math.sin(a)).toFixed(1),(c-r*Math.cos(a)).toFixed(1)]}
  function star(n,ro,ri,col,sw,op){
    var d='',i,p;for(i=0;i<n*2;i++){p=pt(i%2?ri:ro,i*180/n);d+=(i?'L':'M')+p[0]+' '+p[1]}
    return '<path d="'+d+'Z" fill="none" stroke="'+col+'" stroke-width="'+sw+'" stroke-linejoin="round" stroke-opacity="'+op+'"/>';
  }
  // pointed "peacock feather" arch pointing up from radius r0 to tip radius r1, with an eye
  function feather(r0,r1,w,eyeR,eyeS,sw,col,op){
    var b=c-r0,t=c-r1,h=b-t;
    var d='M'+c+' '+b+'C'+(c+w)+' '+(b-h*.22)+' '+(c+w*.9)+' '+(t+h*.34)+' '+c+' '+t+'C'+(c-w*.9)+' '+(t+h*.34)+' '+(c-w)+' '+(b-h*.22)+' '+c+' '+b+'Z';
    var d2='M'+c+' '+(b-h*.1)+'C'+(c+w*.62)+' '+(b-h*.28)+' '+(c+w*.55)+' '+(t+h*.42)+' '+c+' '+(t+h*.14)+'C'+(c-w*.55)+' '+(t+h*.42)+' '+(c-w*.62)+' '+(b-h*.28)+' '+c+' '+(b-h*.1)+'Z';
    return '<path d="'+d+'" fill="'+col+'" fill-opacity=".06" stroke="'+col+'" stroke-width="'+sw+'" stroke-opacity="'+op+'"/>'
      +'<path d="'+d2+'" fill="none" stroke="'+col+'" stroke-width="'+(sw*.6)+'" stroke-opacity="'+(op*.8)+'"/>'
      +'<circle cx="'+c+'" cy="'+(c-eyeR)+'" r="'+eyeS+'" fill="none" stroke="'+col+'" stroke-width="'+sw+'" stroke-opacity="'+op+'"/>'
      +'<circle cx="'+c+'" cy="'+(c-eyeR)+'" r="'+(eyeS*.42)+'" fill="'+col+'" fill-opacity="'+op+'"/>'
      +'<path d="M'+(c-eyeS*1.6)+' '+(t-8)+'h'+(eyeS*1.6)+'v'+(eyeS*1.4)+'" fill="none" stroke="'+col+'" stroke-width="'+(sw*.8)+'" stroke-opacity="'+(op*.8)+'"/>';
  }
  function ring(n,off,inner){var s='',i;for(i=0;i<n;i++)s+='<g transform="rotate('+(i*360/n+off)+' '+c+' '+c+')">'+inner+'</g>';return s}
  function svg(cls,body){return '<svg class="'+cls+'" viewBox="0 0 1000 1000" aria-hidden="true">'+body+'</svg>'}

  function mandala(){
    var i,a,w,s1='',s2='',s3='',s4='',s5='',s6='';
    // L1: hollow centre (slightly wobbly) + small leaf rings + dots
    var d='';for(i=0;i<48;i++){w=76+((i*7)%5-2)*.9;a=pt(w,i*7.5);d+=(i?'L':'M')+a[0]+' '+a[1]}
    s1+='<path d="'+d+'Z" fill="none" stroke="'+P+'" stroke-width="3" stroke-opacity=".9" stroke-linejoin="round"/><circle cx="'+c+'" cy="'+c+'" r="88" fill="none" stroke="'+M+'" stroke-width="1.2" stroke-opacity=".5"/><circle cx="'+c+'" cy="'+c+'" r="96" fill="none" stroke="'+M+'" stroke-width="1" stroke-opacity=".35"/>';
    s1+=ring(24,0,'<ellipse cx="'+c+'" cy="'+(c-132)+'" rx="6" ry="14" fill="none" stroke="'+P+'" stroke-width="1.5" stroke-opacity=".8"/>');
    s1+=ring(24,7.5,'<ellipse cx="'+c+'" cy="'+(c-112)+'" rx="4" ry="9" fill="none" stroke="'+M+'" stroke-width="1.2" stroke-opacity=".7"/>');
    for(i=0;i<72;i++){a=pt(158,i*5);s1+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="1.7" fill="'+M+'" fill-opacity=".6"/>'}
    // L2: thin + thick zig-zag stars (double outline)
    s2+=star(32,196,160,P,2,.85)+star(32,203,166,M,1.1,.6)+star(32,252,214,P,3.2,.95)+star(32,262,224,P,1.4,.75);
    // L3: feather ring A (eyes just outside the thick star)
    s3+=ring(32,0,feather(228,300,26,262,6,2,P,.95));
    // L4: feather ring B
    s4+=ring(16,11.25,feather(285,385,52,330,8,2.2,P,.8));
    // L5: feather ring C
    s5+=ring(16,0,feather(345,470,64,405,10,2,M,.65));
    // L6: lace of overlapping circles + faint outer ring
    s6+=ring(32,0,'<circle cx="'+c+'" cy="'+(c-338)+'" r="58" fill="none" stroke="'+M+'" stroke-width="1.6" stroke-opacity=".5"/>');
    s6+=ring(16,5.6,'<circle cx="'+c+'" cy="'+(c-410)+'" r="82" fill="none" stroke="'+M+'" stroke-width="1.4" stroke-opacity=".38"/>');
    s6+='<circle cx="'+c+'" cy="'+c+'" r="492" fill="none" stroke="'+M+'" stroke-width="1" stroke-opacity=".3" stroke-dasharray="3 8"/>';
    return '<div class="fade">'+svg('l6',s6)+svg('l5',s5)+svg('l4',s4)+svg('l3',s3)+svg('l2',s2)+svg('l1',s1)+'</div>';
  }
  /* ---------- temple builder ---------- */
  var TC='#a76327',fi=0;
  function TR(x,y,w,h,o){return '<rect x="'+x.toFixed(1)+'" y="'+y+'" width="'+w.toFixed(1)+'" height="'+h+'" fill="'+TC+'" fill-opacity="'+o+'"/>'}
  function TA(x,w,top,bot,sw){var hw=w/2;return '<path d="M'+(x-hw)+' '+bot+'V'+(top+hw*1.2)+'Q'+(x-hw)+' '+(top+hw*.3)+' '+x+' '+top+'Q'+(x+hw)+' '+(top+hw*.3)+' '+(x+hw)+' '+(top+hw*1.2)+'V'+bot+'" fill="none" stroke="'+TC+'" stroke-width="'+(sw||1.3)+'" stroke-opacity=".55"/>'}
  function flame(x,y){
    fi++;
    return '<circle cx="'+x+'" cy="'+(y-6)+'" r="7" fill="#f6b84a" fill-opacity=".22"/><path d="M'+(x-6)+' '+y+'Q'+x+' '+(y+6)+' '+(x+6)+' '+y+'Z" fill="'+TC+'" fill-opacity=".55"/>'
      +'<path class="rg-flame" style="animation-delay:-'+((fi*0.37)%0.9).toFixed(2)+'s" d="M'+x+' '+y+'C'+(x+3.6)+' '+(y-4)+' '+(x+3.6)+' '+(y-8)+' '+x+' '+(y-13)+'C'+(x-3.6)+' '+(y-8)+' '+(x-3.6)+' '+(y-4)+' '+x+' '+y+'Z" fill="#f59b1c"/>';
  }
  function tflag(x,y){return '<rect x="'+(x-1)+'" y="'+y+'" width="2" height="22" fill="'+TC+'" fill-opacity=".6"/><path class="rg-flag" style="transform-origin:'+(x+1)+'px '+(y+7)+'px" d="M'+(x+1)+' '+y+'l22 6l-22 6z" fill="#e0731f" fill-opacity=".9"/>'}
  function kalash(x,y){return '<path d="M'+(x-6)+' '+(y+10)+'Q'+(x-9)+' '+(y+2)+' '+x+' '+y+'Q'+(x+9)+' '+(y+2)+' '+(x+6)+' '+(y+10)+'Z" fill="'+TC+'" fill-opacity=".6"/>'}
  function shikhara(cx,base,hw0,hgt,o,ledges){
    var top=base-hgt,s='<path d="M'+(cx-hw0)+' '+base+'C'+(cx-hw0)+' '+(base-hgt*.34)+' '+(cx-hw0*.7)+' '+(base-hgt*.68)+' '+(cx-hw0*.2)+' '+(top+hgt*.06)+'Q'+cx+' '+top+' '+(cx+hw0*.2)+' '+(top+hgt*.06)+'C'+(cx+hw0*.7)+' '+(base-hgt*.68)+' '+(cx+hw0)+' '+(base-hgt*.34)+' '+(cx+hw0)+' '+base+'Z" fill="'+TC+'" fill-opacity="'+o+'"/>',i,t,hw;
    for(i=1;i<=ledges;i++){t=i/(ledges+1);hw=hw0*(.14+.86*(1-Math.pow(t,1.5)));s+=TR(cx-hw-3,base-t*hgt,2*hw+6,3.5,(o+.1).toFixed(2))}
    for(i=-1;i<=1;i++)s+='<path d="M'+(cx+i*hw0*.62)+' '+base+'Q'+(cx+i*hw0*.46)+' '+(base-hgt*.55)+' '+(cx+i*hw0*.1)+' '+(top+hgt*.1)+'" fill="none" stroke="'+TC+'" stroke-opacity=".28" stroke-width="1"/>';
    return s+'<ellipse cx="'+cx+'" cy="'+(top+3)+'" rx="'+(hw0*.34)+'" ry="5" fill="'+TC+'" fill-opacity=".5"/>';
  }
  function miniTemple(x,k){
    var s=TR(x-17,214,34,40,.26)+shikhara(x,214,17,52,.3,3)+kalash(x,150+0)+TA(x,12,226,254,1.1);
    s=s.replace(kalash(x,150),'');
    s+=kalash(x,158)+'<rect x="'+(x-1)+'" y="146" width="2" height="12" fill="'+TC+'" fill-opacity=".6"/>';
    if(k%2===0)s+=tflag(x,124);
    return s;
  }
  /* ---------- peacock ---------- */
  var T1='#1f7a8c',T2='#2e8b6e',GD='#d9a02f',DK='#17506a';
  function peye(x,y,rot,rx,ry){
    return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+rot+')"><ellipse rx="'+(rx*1.4).toFixed(1)+'" ry="'+(ry*1.3).toFixed(1)+'" fill="'+T2+'" fill-opacity=".38"/><ellipse rx="'+rx+'" ry="'+ry+'" fill="'+T1+'" fill-opacity=".85"/><ellipse rx="'+(rx*.62).toFixed(1)+'" ry="'+(ry*.7).toFixed(1)+'" fill="'+GD+'"/><ellipse rx="'+(rx*.3).toFixed(1)+'" ry="'+(ry*.42).toFixed(1)+'" fill="'+DK+'"/></g>';
  }
  function peacock(x,y,dir,k){
    var px=-6,py=-58,lines='',vanes='',e=['','',''],j=0,a,L,r,ex,ey,s;
    for(a=-100;a<=70;a+=10,j++){
      L=82+((j*5)%3)*7;r=a*Math.PI/180;ex=px+L*Math.sin(r);ey=py-L*Math.cos(r);
      lines+='<path d="M'+(px+16*Math.sin(r)).toFixed(1)+' '+(py-16*Math.cos(r)).toFixed(1)+'L'+ex.toFixed(1)+' '+ey.toFixed(1)+'" stroke="'+T2+'" stroke-width="1.3" stroke-opacity=".7" fill="none"/>';
      vanes+='<ellipse transform="translate('+(px+(L-12)*Math.sin(r)).toFixed(1)+' '+(py-(L-12)*Math.cos(r)).toFixed(1)+') rotate('+a+')" rx="12" ry="19" fill="'+T2+'" fill-opacity=".2"/>';
      e[j%3]+=peye(px+(L-6)*Math.sin(r),py-(L-6)*Math.cos(r),a,6.5,9.5);
    }
    j=0;
    for(a=-95;a<=65;a+=10,j++){
      r=a*Math.PI/180;
      e[(j+1)%3]+=peye(px+54*Math.sin(r),py-54*Math.cos(r),a,4.2,6);
    }
    s='<g transform="translate('+x.toFixed(1)+' '+y+') scale('+(dir*1.1)+' 1.1)">'
      +'<g class="rg-fan" style="transform-origin:'+px+'px '+py+'px">'+vanes+lines
      +'<g class="rg-eyes" style="animation-delay:-'+(k*0.7).toFixed(1)+'s">'+e[0]+'</g><g class="rg-eyes" style="animation-delay:-'+(k*0.7+0.9).toFixed(1)+'s">'+e[1]+'</g><g class="rg-eyes" style="animation-delay:-'+(k*0.7+1.8).toFixed(1)+'s">'+e[2]+'</g></g>'
      // legs
      +'<path d="M0 -38L-2 -2M10 -38L12 -2M-2 -2l-6 2M-2 -2l6 1M12 -2l-6 2M12 -2l6 1" stroke="'+TC+'" stroke-opacity=".7" stroke-width="2" stroke-linecap="round" fill="none"/>'
      // body
      +'<ellipse cx="6" cy="-50" rx="25" ry="15" transform="rotate(-12 6 -50)" fill="'+T1+'" fill-opacity=".75"/><ellipse cx="14" cy="-48" rx="11" ry="9" fill="'+DK+'" fill-opacity=".45"/>'
      // neck + head + crest
      +'<g class="rg-head" style="transform-origin:22px -58px"><path d="M22 -58C35 -70 30 -92 36 -106" stroke="'+T1+'" stroke-opacity=".85" stroke-width="8.5" stroke-linecap="round" fill="none"/><circle cx="38" cy="-110" r="5.6" fill="'+T1+'"/><path d="M42.5 -111l9 3l-8 3z" fill="'+GD+'"/><circle cx="40" cy="-111.5" r="1.2" fill="#f8f4ec"/>'
      +'<g class="rg-crest" style="transform-origin:37px -114px"><path d="M37 -114L31 -128M37 -114L37 -132M37 -114L43 -128" stroke="'+DK+'" stroke-width="1.1" fill="none"/><circle cx="31" cy="-129" r="2.2" fill="'+T2+'"/><circle cx="37" cy="-133" r="2.2" fill="'+T2+'"/><circle cx="43" cy="-129" r="2.2" fill="'+T2+'"/></g></g></g>';
    return s;
  }
  /* ---------- Shri Ram Mandir, Ayodhya: front view in pink sandstone ---------- */
  function temple(W){
    var cx=W/2,s='',i,ST='#d8957a',LT='#ecb99d',DK='#8e4632',GOLD='#d9a02f';
    function R(x,y,w,h,f){s+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" fill="'+f+'"/>'}
    function P(d,f,st,sw){s+='<path d="'+d+'" fill="'+f+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1)+'"':'')+'/>'}
    function kalash(x,y,k){P('M'+(x-7*k)+' '+y+'Q'+(x-10*k)+' '+(y-9*k)+' '+x+' '+(y-11*k)+'Q'+(x+10*k)+' '+(y-9*k)+' '+(x+7*k)+' '+y+'Z',GOLD,DK,.7);R(x-1,y-18*k,2,8*k,GOLD)}
    function amalaka(x,y,rx){s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+(rx*.34)+'" fill="'+LT+'" stroke="'+DK+'"/>';var j;for(j=-3;j<=3;j++)P('M'+(x+j*rx*.25)+' '+(y-rx*.3)+'Q'+(x+j*rx*.31)+' '+y+' '+(x+j*rx*.25)+' '+(y+rx*.3),'none',DK,.6)}
    function flag(x,y){R(x-1.5,y,3,38,DK);s+='<path class="rg-flag" style="transform-origin:'+(x+1)+'px '+(y+12)+'px" d="M'+(x+1)+' '+y+'L'+(x+48)+' '+(y+13)+'L'+(x+1)+' '+(y+26)+'Z" fill="#ff7a12" stroke="#c44f00"/><circle cx="'+(x+14)+'" cy="'+(y+13)+'" r="4.5" fill="#ffd45a"/>'}
    /* curving Nagara spire */
    function spire(x,base,hw,h,bands){
      var top=base-h,d='M'+(x-hw)+' '+base+'C'+(x-hw*.98)+' '+(base-h*.42)+' '+(x-hw*.7)+' '+(base-h*.76)+' '+(x-hw*.24)+' '+top+'L'+(x+hw*.24)+' '+top+'C'+(x+hw*.7)+' '+(base-h*.76)+' '+(x+hw*.98)+' '+(base-h*.42)+' '+(x+hw)+' '+base+'Z',j,t,w;
      P(d,ST,DK,1.2);
      for(j=1;j<=bands;j++){t=j/(bands+1);w=hw*(1-.76*Math.pow(t,1.7));R(x-w-1,base-t*h,2*w+2,3,LT);R(x-w,base-t*h+3,2*w,1,DK)}
      P('M'+(x-hw*.34)+' '+base+'C'+(x-hw*.33)+' '+(base-h*.5)+' '+(x-hw*.2)+' '+(base-h*.8)+' '+(x-hw*.08)+' '+top+'L'+(x+hw*.08)+' '+top+'C'+(x+hw*.2)+' '+(base-h*.8)+' '+(x+hw*.33)+' '+(base-h*.5)+' '+(x+hw*.34)+' '+base+'Z','rgba(255,225,200,.35)',DK,.8);
    }
    /* stepped pyramid roof of a mandapa */
    function roof(x,base,hw,h){
      var n=6,th=h/n,j,k,w,y,q;
      for(j=0;j<n;j++){w=hw*(1-j/(n+.4));y=base-(j+1)*th;
        P('M'+(x-w)+' '+(y+th)+'L'+(x-w*.9)+' '+y+'L'+(x+w*.9)+' '+y+'L'+(x+w)+' '+(y+th)+'Z',j%2?LT:ST,DK,.8);
        q=Math.max(2,Math.round(w/14));
        for(k=0;k<=q;k++){var bx=x-w*.86+k*(w*1.72/q);P('M'+(bx-4)+' '+y+'Q'+bx+' '+(y-9)+' '+(bx+4)+' '+y+'Z',ST,DK,.6)}
      }
      amalaka(x,base-h-4,Math.max(9,hw*.16));kalash(x,base-h-8,.9);
    }
    function hall(x,top,w,h,bays){
      R(x-w/2,top,w,h,ST);R(x-w/2-6,top-4,w+12,8,LT);R(x-w/2-6,top+4,w+12,2,DK);
      var j,bw=w/bays,ax,at=top+13,ab=top+h;
      for(j=0;j<bays;j++){ax=x-w/2+bw*(j+.5);var a=bw*.34;
        P('M'+(ax-a)+' '+ab+'V'+(at+a*1.3)+'Q'+(ax-a)+' '+(at+a*.6)+' '+(ax-a*.5)+' '+(at+a*.55)+'Q'+(ax-a*.4)+' '+at+' '+ax+' '+at+'Q'+(ax+a*.4)+' '+at+' '+(ax+a*.5)+' '+(at+a*.55)+'Q'+(ax+a)+' '+(at+a*.6)+' '+(ax+a)+' '+(at+a*1.3)+'V'+ab+'Z','#6e3326',LT,1.4)}
      for(j=0;j<=bays;j++){ax=x-w/2+bw*j;R(ax-3,top+8,6,h-8,LT);R(ax-5,top+8,10,5,DK);R(ax-5,ab-6,10,6,DK)}
    }
    function shrine(x){hall(x,412,66,48,2);spire(x,408,27,88,6);amalaka(x,317,10);kalash(x,313,.8);flag(x,268)}
    shrine(cx-345);shrine(cx+345);
    /* sanctum and the tall main shikhara */
    hall(cx,268,210,190,5);
    [-1,1].forEach(function(d){spire(cx+d*82,272,34,108,7);amalaka(cx+d*82,160,12);kalash(cx+d*82,156,.8)});
    spire(cx,272,76,206,13);
    [-1,1].forEach(function(d){spire(cx+d*46,272,27,118,7);amalaka(cx+d*46,151,10)});
    amalaka(cx,60,27);kalash(cx,52,1.35);flag(cx,-10+2);
    /* mandapas, stepping down toward the front */
    hall(cx,322,300,136,9);roof(cx,318,142,116);
    [-1,1].forEach(function(d){hall(cx+d*232,372,158,86,4);roof(cx+d*232,368,86,100)});
    hall(cx,370,214,88,5);roof(cx,366,100,90);
    hall(cx,412,132,46,3);roof(cx,408,62,58);
    /* plinth with carved mouldings */
    R(cx-400,458,800,62,ST);R(cx-408,456,816,7,LT);R(cx-404,482,808,5,DK);R(cx-408,508,816,12,LT);
    for(i=-392;i<=392;i+=14){R(cx+i-3,466,6,13,LT);s+='<circle cx="'+(cx+i)+'" cy="'+497+'" r="4" fill="none" stroke="'+DK+'"/>'}
    /* grand stairway */
    for(i=0;i<11;i++){var w=92+i*7.5,y=458+i*5.65;R(cx-w,y,2*w,5.8,i%2?'#f3cdb5':'#e4ab90')}
    [-1,1].forEach(function(d){
      P('M'+(cx+d*88)+' 456L'+(cx+d*102)+' 456L'+(cx+d*186)+' 520L'+(cx+d*168)+' 520Z',LT,DK,1);
      for(i=0;i<2;i++){var lx=cx+d*(128+i*52),ly=472+i*36;R(lx-14,ly,28,520-ly,ST);
        P('M'+(lx-11)+' '+ly+'Q'+(lx-13)+' '+(ly-18)+' '+(lx-d*2)+' '+(ly-18)+'Q'+(lx-d*4)+' '+(ly-32)+' '+(lx-d*10)+' '+(ly-28)+'Q'+(lx-d*17)+' '+(ly-22)+' '+(lx-d*9)+' '+(ly-18)+'L'+(lx-d*10)+' '+ly+'Z',GOLD,DK,.9)}
    });
    for(i=-9;i<=9;i++){if(Math.abs(i)<3)continue;var fx=cx+i*37;s+='<ellipse cx="'+fx+'" cy="456" rx="6" ry="3" fill="'+DK+'"/><path class="rg-flame" d="M'+fx+' 455C'+(fx+5)+' 449 '+(fx+2)+' 444 '+fx+' 440C'+(fx-2)+' 444 '+(fx-5)+' 449 '+fx+' 455Z" fill="#ffa21f"/>'}
    return '<svg class="rg-temple" viewBox="0 -16 '+W.toFixed(1)+' 536" aria-hidden="true">'+s+'</svg>';
  }
  function tempHeight(){return Math.round(Math.max(200,Math.min(innerHeight*.72,620,innerWidth*536/720)))}

  var STAR='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0Q11 9 20 10Q11 11 10 20Q9 11 0 10Q9 9 10 0Z" fill="currentColor"/></svg>';

  function init(){
    var home=document.getElementById('ak-home');
    if(!home){if(!init.t){init.t=1;setTimeout(init,300)}return}
    if(document.getElementById('akh-royal'))return;
    var small=matchMedia('(max-width:700px)').matches,L=document.createElement('div'),h='',i;
    L.id='akh-royal';L.setAttribute('aria-hidden','true');
    var mm=mandala();h+='<div class="rg-core"></div><div class="rg-mand">'+mm+'</div><div class="rg-rays"></div><div class="rg-hearth"></div><div class="rg-tplbox"></div>';
    for(i=0;i<10;i++)h+='<span class="rg-star" style="--x:'+(4+rnd()*92).toFixed(1)+'%;--y:'+(6+rnd()*60).toFixed(1)+'%;--s:'+(8+rnd()*9).toFixed(0)+'px;--d:'+(3+rnd()*3.5).toFixed(1)+'s;--dl:-'+(rnd()*5).toFixed(1)+'s">'+STAR+'</span>';
    var sc=small?9:18;
    for(i=0;i<sc;i++)h+='<span class="rg-spark" style="--x:'+(rnd()*98).toFixed(1)+'%;--s:'+(4+rnd()*6).toFixed(0)+'px;--dx:'+((rnd()*10-5)).toFixed(1)+'vw;--d:'+(14+rnd()*14).toFixed(0)+'s;--dl:-'+(rnd()*26).toFixed(0)+'s"></span>';
    L.innerHTML=h;
    home.insertBefore(L,home.firstChild);
    function build(){
      var H=tempHeight(),W=Math.max(innerWidth,320)*536/H,old=L.querySelector('.rg-tplbox,.rg-temple'),t=document.createElement('div');
      t.innerHTML=temple(W);
      var sv=t.firstChild;sv.setAttribute('width','100%');sv.setAttribute('height',H);sv.setAttribute('preserveAspectRatio','xMidYMax meet');
      old.parentNode.replaceChild(sv,old);
    }
    build();var tm;
    addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(build,200)});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();