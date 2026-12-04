/* Pictures for the stories: one drawing per page, drawn in code as SVG.
   Ethiopian characters and places: round huts (tukul), a palace with domes, dresses with tibeb trim.
   ALEF.PICTURES[storyId][page] is an <svg> string, 320 x 200. */
(function(){
"use strict";
var C={ink:"#1E1A2B", red:"#D43C28", gold:"#F4B41A", green:"#14785A", blue:"#1F4FA8", purple:"#7B3FA0", pink:"#E8368F",
  white:"#FBF8F1", cream:"#EFE6D2", sky:"#DCE9F2", dusk:"#F6D9B8", night:"#1F2550", grass:"#BFD9A3", grass2:"#A6C98A",
  earth:"#C9A878", wood:"#8A5A34", stone:"#B9B2A6", stone2:"#9C9488", thatch:"#C99A4B", thatch2:"#A97B33",
  skin1:"#7A4A2E", skin2:"#5E3820", skin3:"#94603D", hair:"#211814", gold2:"#E7B53C"};
var uid=0;

/* ---------- scenery ---------- */
function frame(bg, inner){
  return '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">'+
    '<rect width="320" height="200" fill="'+bg+'"/>'+inner+'</svg>';
}
function ground(y, c, c2){ return '<path d="M0 '+y+' Q80 '+(y-8)+' 160 '+y+' T320 '+(y-4)+' V200 H0Z" fill="'+(c||C.grass)+'"/>'+(c2?'<path d="M0 '+(y+18)+' Q120 '+(y+8)+' 220 '+(y+20)+' T320 '+(y+14)+' V200 H0Z" fill="'+c2+'"/>':''); }
function hills(y){ return '<path d="M0 '+y+' Q50 '+(y-30)+' 110 '+(y-6)+' Q170 '+(y-34)+' 230 '+(y-8)+' Q280 '+(y-26)+' 320 '+(y-10)+' V200 H0Z" fill="#CFE0BC"/>'; }
function sun(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="14" fill="'+C.gold+'" opacity=".9"/>'; }
function moon(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="13" fill="#F7EFC8"/><circle cx="'+(x+6)+'" cy="'+(y-4)+'" r="11" fill="'+C.night+'"/>'; }
function stars(pts){ return pts.map(function(p){ return '<path d="M'+p[0]+' '+(p[1]-3)+' L'+(p[0]+1)+' '+p[1]+' L'+(p[0]+3)+' '+(p[1]+1)+' L'+(p[0]+1)+' '+(p[1]+2)+' L'+p[0]+' '+(p[1]+5)+' L'+(p[0]-1)+' '+(p[1]+2)+' L'+(p[0]-3)+' '+(p[1]+1)+' L'+(p[0]-1)+' '+p[1]+'Z" fill="#F7EFC8"/>'; }).join(""); }
function cloud(x,y,s){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="#fff" opacity=".85"><ellipse cx="0" cy="0" rx="18" ry="8"/><ellipse cx="12" cy="-5" rx="11" ry="8"/><ellipse cx="-10" cy="-3" rx="9" ry="6"/></g>'; }
/* an acacia: flat crown, thin trunk */
function acacia(x,y,s,c){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-2 0 L-1 -28 L-10 -40 M-1 -28 L8 -42 M0 -20 L-1 -28" stroke="'+C.wood+'" stroke-width="3" fill="none" stroke-linecap="round"/>'+
  '<ellipse cx="0" cy="-44" rx="30" ry="8" fill="'+(c||C.green)+'"/><ellipse cx="-12" cy="-49" rx="14" ry="5" fill="'+(c||C.green)+'"/><ellipse cx="12" cy="-48" rx="13" ry="5" fill="'+(c||C.green)+'"/></g>'; }
/* a forest tree: round crown */
function tree(x,y,s,c){ s=s||1; c=c||"#3F7F4C"; return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-3" y="-24" width="6" height="24" fill="'+C.wood+'"/>'+
  '<circle cx="0" cy="-36" r="16" fill="'+c+'"/><circle cx="-10" cy="-28" r="10" fill="'+c+'"/><circle cx="10" cy="-29" r="10" fill="'+c+'"/><circle cx="-5" cy="-42" r="7" fill="#fff" opacity=".08"/></g>'; }
function forest(dark){ var c=dark?"#2E5E3A":"#3F7F4C", c2=dark?"#25503A":"#4E8F57";
  return tree(20,150,1.3,c2)+tree(70,140,1.1,c)+tree(255,145,1.2,c2)+tree(300,150,1.4,c)+tree(140,128,.8,c2)+tree(200,126,.85,c); }
/* tukul: a round hut with a cone of thatch */
function tukul(x,y,s,opt){ opt=opt||{}; s=s||1;
  var wall=opt.wall||"#D9B98A", roof=opt.roof||C.thatch;
  var h='<g transform="translate('+x+' '+y+') scale('+s+')">'+
    '<rect x="-30" y="-36" width="60" height="36" fill="'+wall+'"/><path d="M-30 -36 H30 V0 H-30Z" fill="#000" opacity=".04"/>'+
    '<path d="M-30 -22 H30" stroke="'+(opt.band||C.red)+'" stroke-width="3"/>'+
    '<path d="M-6 0 V-20 Q0 -26 6 -20 V0Z" fill="'+(opt.door||C.wood)+'"/>'+
    '<path d="M-40 -34 L0 -74 L40 -34 Q0 -28 -40 -34Z" fill="'+roof+'"/>'+
    '<path d="M-30 -40 Q0 -36 30 -40 M-20 -52 Q0 -49 20 -52 M-10 -63 Q0 -61 10 -63" stroke="'+C.thatch2+'" stroke-width="1.5" fill="none"/>'+
    '<path d="M0 -74 V-82" stroke="'+C.wood+'" stroke-width="2.5"/><circle cx="0" cy="-84" r="2.5" fill="'+C.gold+'"/>';
  if (opt.candy){
    h+='<circle cx="-20" cy="-10" r="5" fill="'+C.pink+'"/><circle cx="20" cy="-10" r="5" fill="'+C.gold+'"/><circle cx="-18" cy="-30" r="3.5" fill="'+C.blue+'"/><circle cx="18" cy="-30" r="3.5" fill="'+C.green+'"/>'+
       '<path d="M-36 -36 L-28 -44 L-20 -36 L-12 -44 L-4 -36 L4 -44 L12 -36 L20 -44 L28 -36 L36 -44" stroke="#fff" stroke-width="3" fill="none"/>'+
       '<circle cx="-10" cy="-56" r="4" fill="'+C.red+'"/><circle cx="10" cy="-50" r="4" fill="'+C.purple+'"/><circle cx="0" cy="-64" r="3" fill="'+C.pink+'"/>'+
       '<path d="M-26 -2 V-16 M-26 -16 a4 4 0 1 1 8 0" stroke="'+C.red+'" stroke-width="2.5" fill="none"/>';
  }
  return h+'</g>';
}
/* a stone tower with one window at the top and no door */
function tower(x,y,h){ h=h||140; var top=y-h;
  var s='<g><rect x="'+(x-22)+'" y="'+top+'" width="44" height="'+h+'" fill="'+C.stone+'"/>';
  for (var r=0;r<h/12;r++){ var yy=top+r*12; s+='<path d="M'+(x-22)+' '+yy+' H'+(x+22)+'" stroke="'+C.stone2+'" stroke-width="1"/>';
    for (var k=0;k<3;k++){ var xx=x-22+((r%2)*7)+k*15; s+='<path d="M'+xx+' '+yy+' V'+(yy+12)+'" stroke="'+C.stone2+'" stroke-width="1"/>'; } }
  s+='<path d="M'+(x-30)+' '+(top+2)+' L'+x+' '+(top-34)+' L'+(x+30)+' '+(top+2)+'Z" fill="'+C.red+'"/>'+
     '<path d="M'+(x-9)+' '+(top+30)+' V'+(top+16)+' Q'+x+' '+(top+6)+' '+(x+9)+' '+(top+16)+' V'+(top+30)+'Z" fill="#3A2C3E"/></g>';
  return s;
}
function towerWin(x,y,h){ return {x:x, y:y-h+30}; }
/* a palace with domes, after the old castles of Gondar */
function palace(x,y,s){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')">'+
  '<rect x="-50" y="-60" width="100" height="60" fill="#C8A57A"/><rect x="-70" y="-80" width="30" height="80" fill="#BD9B6F"/><rect x="40" y="-80" width="30" height="80" fill="#BD9B6F"/>'+
  '<path d="M-72 -80 Q-55 -108 -38 -80Z M38 -80 Q55 -108 72 -80Z" fill="#9C3B2E"/><path d="M-20 -60 Q0 -92 20 -60Z" fill="#9C3B2E"/>'+
  '<path d="M-55 -108 V-116 M55 -108 V-116 M0 -92 V-100" stroke="'+C.gold+'" stroke-width="2.5"/>'+
  '<path d="M-10 0 V-22 Q0 -34 10 -22 V0Z" fill="#5A3A26"/>'+
  '<path d="M-36 -40 v-10 q4 -6 8 0 v10Z M28 -40 v-10 q4 -6 8 0 v10Z M-61 -55 v-10 q4 -6 8 0 v10Z M53 -55 v-10 q4 -6 8 0 v10Z" fill="#5A3A26"/>'+
  '<path d="M-50 -60 H50" stroke="'+C.gold+'" stroke-width="2"/></g>'; }
/* a garden of a neighbour: a low fence and rows of greens */
function garden(x,y){ var h='<g>';
  for (var i=0;i<6;i++){ var xx=x+i*22; h+='<path d="M'+xx+' '+y+' q-6 -12 0 -20 q6 8 0 20 M'+xx+' '+y+' q-10 -6 -12 -14 M'+xx+' '+y+' q10 -6 12 -14" stroke="'+C.green+'" stroke-width="3" fill="none" stroke-linecap="round"/>'; }
  h+='<path d="M'+(x-14)+' '+(y-10)+' H'+(x+124)+' M'+(x-14)+' '+(y-20)+' H'+(x+124)+'" stroke="'+C.wood+'" stroke-width="2.5"/>';
  for (var j=0;j<8;j++) h+='<path d="M'+(x-14+j*20)+' '+(y+2)+' V'+(y-26)+'" stroke="'+C.wood+'" stroke-width="3"/>';
  return h+'</g>'; }

/* ---------- people ---------- */
/* person({x,y,s, kind:'woman'|'man'|'girl'|'boy'|'old'|'dwarf', skin, dress, trim, hair:'braids'|'long'|'short'|'netela'|'cloak'|'cap',
           hairColor, arms:[left,right] each 'down'|'up'|'out'|'fwd'|'hip'|'sweep', mood:'smile'|'sad'|'calm'|'cross'|'o', crown, flip, extra}) */
function person(o){
  var s=o.s||1, k=o.kind||"woman", skin=o.skin||C.skin1, dress=o.dress||C.white, trim=o.trim||C.red, h="";
  var short = k==="man"||k==="boy"||k==="dwarf";
  var top=-56, hem=short?-24:-2, wTop=9, wHem=short?12:16;
  if (k==="dwarf"){ top=-40; wTop=12; wHem=15; hem=-16; }
  if (k==="old"){ top=-52; }
  var ar=o.arms||["down","down"];
  // legs / trousers
  if (short){
    var lc=o.legs||(k==="dwarf"?"#6B4A2B":"#E7DDC9");
    h+='<path d="M-7 '+hem+' L-7 -3 M7 '+hem+' L7 -3" stroke="'+lc+'" stroke-width="'+(k==="dwarf"?8:7)+'" stroke-linecap="round"/>'+
       '<ellipse cx="-8" cy="-1" rx="6" ry="3" fill="'+C.ink+'"/><ellipse cx="8" cy="-1" rx="6" ry="3" fill="'+C.ink+'"/>';
  } else {
    h+='<ellipse cx="-6" cy="-1" rx="5" ry="2.5" fill="'+C.ink+'"/><ellipse cx="6" cy="-1" rx="5" ry="2.5" fill="'+C.ink+'"/>';
  }
  var hy0=(k==="dwarf"?-40:k==="old"?-52:-56)-10;
  if ((o.hair)==="long") h+='<path d="M-11 '+(hy0-2)+' Q-17 '+(hy0+30)+' -12 '+(hy0+46)+' L12 '+(hy0+46)+' Q17 '+(hy0+30)+' 11 '+(hy0-2)+'Z" fill="'+(o.hairColor||C.hair)+'"/>';
  // cape for a prince or queen
  if (o.cape) h+='<path d="M-'+(wTop+2)+' '+(top+2)+' L-'+(wHem+8)+' '+(hem+2)+' L'+(wHem+8)+' '+(hem+2)+' L'+(wTop+2)+' '+(top+2)+'Z" fill="'+o.cape+'"/>';
  // dress / tunic
  h+='<path d="M-'+wTop+' '+top+' L-'+wHem+' '+hem+' L'+wHem+' '+hem+' L'+wTop+' '+top+'Z" fill="'+dress+'"/>';
  if (o.trim!==false){
    h+='<path d="M-2 '+(top+2)+' H2 V'+hem+' H-2Z" fill="'+trim+'"/>'+
       '<path d="M-'+(wHem-1)+' '+(hem-6)+' L'+(wHem-1)+' '+(hem-6)+'" stroke="'+trim+'" stroke-width="4"/>'+
       '<path d="M-'+(wHem-2)+' '+(hem-6)+' l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2" stroke="'+C.gold+'" stroke-width="1" fill="none"/>';
  }
  if (k==="dwarf") h+='<path d="M-12 '+(top+14)+' H12" stroke="'+C.wood+'" stroke-width="3"/>';
  // gabi / netela shawl over the shoulders
  if (o.shawl) h+='<path d="M-'+(wTop+3)+' '+(top+4)+' Q0 '+(top+18)+' '+(wTop+3)+' '+(top+4)+' L'+(wTop+5)+' '+(top+20)+' Q0 '+(top+30)+' -'+(wTop+5)+' '+(top+20)+'Z" fill="'+o.shawl+'"/><path d="M-'+(wTop+5)+' '+(top+20)+' Q0 '+(top+30)+' '+(wTop+5)+' '+(top+20)+'" stroke="'+trim+'" stroke-width="2" fill="none"/>';
  // arms
  var sh=[[-wTop+1, top+4],[wTop-1, top+4]];
  var end={down:[[-13,top+28],[13,top+28]], up:[[-15,top-18],[15,top-18]], out:[[-26,top+12],[26,top+12]], fwd:[[-4,top+22],[20,top+16]],
           hip:[[-15,top+18],[15,top+18]], sweep:[[-2,top+30],[8,top+34]], hug:[[10,top+16],[22,top+14]], wipe:[[-4,top-6],[4,top-6]]};
  [0,1].forEach(function(i){ var e=(end[ar[i]]||end.down)[i], b=sh[i];
    h+='<path d="M'+b[0]+' '+b[1]+' L'+e[0]+' '+e[1]+'" stroke="'+(o.sleeve||dress)+'" stroke-width="6" stroke-linecap="round"/><circle cx="'+e[0]+'" cy="'+e[1]+'" r="3.4" fill="'+skin+'"/>'; });
  // neck, head
  var hy=top-10, r=k==="dwarf"?9.5:9;
  h+='<rect x="-2.5" y="'+(top-4)+'" width="5" height="6" fill="'+skin+'"/>';
  var hc=o.hairColor||C.hair, hair=o.hair||(k==="man"||k==="boy"?"short":"braids");
  if (hair==="cloak") h+='<path d="M-14 '+(hy+2)+' Q0 '+(hy-26)+' 14 '+(hy+2)+' L18 '+(hy+40)+' L-18 '+(hy+40)+'Z" fill="'+(o.cloak||"#3B2440")+'"/>';
  if (hair==="netela") h+='<path d="M-12 '+(hy+4)+' Q0 '+(hy-22)+' 12 '+(hy+4)+' L16 '+(hy+26)+' L-16 '+(hy+26)+'Z" fill="'+(o.cloak||C.white)+'"/><path d="M-16 '+(hy+24)+' L16 '+(hy+24)+'" stroke="'+trim+'" stroke-width="2"/>';
  h+='<circle cx="0" cy="'+hy+'" r="'+r+'" fill="'+skin+'"/>';
  if (hair==="braids") h+='<path d="M-9 '+(hy-2)+' Q0 '+(hy-16)+' 9 '+(hy-2)+' Q0 '+(hy-8)+' -9 '+(hy-2)+'Z" fill="'+hc+'"/><path d="M-6 '+(hy-11)+' V'+(hy-4)+' M-2 '+(hy-13)+' V'+(hy-6)+' M2 '+(hy-13)+' V'+(hy-6)+' M6 '+(hy-11)+' V'+(hy-4)+'" stroke="#4A3528" stroke-width="1"/><circle cx="0" cy="'+(hy-12)+'" r="3.5" fill="'+hc+'"/>';
  if (hair==="short") h+='<path d="M-9 '+(hy-2)+' Q-8 '+(hy-12)+' 0 '+(hy-11)+' Q8 '+(hy-12)+' 9 '+(hy-2)+' Q0 '+(hy-6)+' -9 '+(hy-2)+'Z" fill="'+hc+'"/>';
  if (hair==="long") h+='<path d="M-10 '+(hy-1)+' Q0 '+(hy-16)+' 10 '+(hy-1)+' Q2 '+(hy-8)+' -10 '+(hy-1)+'Z" fill="'+hc+'"/>';
  if (hair==="cap") h+='<path d="M-10 '+(hy-2)+' Q0 '+(hy-18)+' 10 '+(hy-2)+'Z" fill="'+(o.capColor||C.red)+'"/><path d="M-10 '+(hy-2)+' H10" stroke="#fff" stroke-width="2" opacity=".7"/>';
  if (k==="dwarf") h+='<path d="M-8 '+(hy+3)+' Q0 '+(hy+20)+' 8 '+(hy+3)+' Q0 '+(hy+8)+' -8 '+(hy+3)+'Z" fill="'+(o.beard||"#E9E2D6")+'"/>';
  if (k==="old") h+='<path d="M-2 '+(hy+1)+' q3 3 6 1" stroke="'+C.skin2+'" stroke-width="1.5" fill="none"/>';
  if (o.crown) h+='<path d="M-7 '+(hy-8)+' L-7 '+(hy-16)+' L-3 '+(hy-11)+' L0 '+(hy-18)+' L3 '+(hy-11)+' L7 '+(hy-16)+' L7 '+(hy-8)+'Z" fill="'+C.gold+'"/>';
  // face
  var m=o.mood||"smile", ey=hy-1;
  if (m==="closed") h+='<path d="M-5 '+ey+' h3 M2 '+ey+' h3" stroke="'+C.ink+'" stroke-width="1.4"/>';
  else h+='<circle cx="-3.3" cy="'+ey+'" r="1.3" fill="'+C.ink+'"/><circle cx="3.3" cy="'+ey+'" r="1.3" fill="'+C.ink+'"/>';
  if (m==="cross") h+='<path d="M-6 '+(ey-4)+' l4 1.5 M6 '+(ey-4)+' l-4 1.5" stroke="'+C.ink+'" stroke-width="1.3"/>';
  var my=hy+(k==="dwarf"?3:4);
  if (m==="smile") h+='<path d="M-3 '+my+' q3 3 6 0" stroke="'+C.ink+'" stroke-width="1.3" fill="none"/>';
  else if (m==="sad") h+='<path d="M-3 '+(my+1.5)+' q3 -3 6 0" stroke="'+C.ink+'" stroke-width="1.3" fill="none"/>';
  else if (m==="cross") h+='<path d="M-3 '+(my+1)+' h6" stroke="'+C.ink+'" stroke-width="1.3"/>';
  else if (m==="o") h+='<circle cx="0" cy="'+(my+.5)+'" r="1.6" fill="'+C.ink+'"/>';
  else if (m==="calm"||m==="closed") h+='<path d="M-2 '+my+' q2 1.5 4 0" stroke="'+C.ink+'" stroke-width="1.2" fill="none"/>';
  if (o.tears) h+='<path d="M-4 '+(ey+2)+' q-1 3 0 5 M4 '+(ey+2)+' q1 3 0 5" stroke="#6FB6E8" stroke-width="1.6" fill="none"/>';
  if (o.blush) h+='<circle cx="-5.5" cy="'+(ey+3)+'" r="1.8" fill="'+C.pink+'" opacity=".45"/><circle cx="5.5" cy="'+(ey+3)+'" r="1.8" fill="'+C.pink+'" opacity=".45"/>';
  if (o.extra) h+=o.extra;
  var sx=(o.flip?-s:s);
  return '<g transform="translate('+o.x+' '+o.y+') scale('+sx+' '+s+')">'+h+'</g>';
}
function lying(x,y,o){ o=o||{}; // a girl asleep on the ground
  return '<g transform="translate('+x+' '+y+')">'+
    '<path d="M-36 -4 Q-30 -18 -6 -17 Q20 -16 36 -9 L38 0 L-36 0Z" fill="'+(o.dress||C.white)+'"/><path d="M-36 -8 H38" stroke="'+(o.trim||C.red)+'" stroke-width="3"/>'+
    '<path d="M-20 -15 Q-12 -20 -4 -15" stroke="'+(o.skin||C.skin3)+'" stroke-width="5" stroke-linecap="round" fill="none"/>'+
    '<path d="M-36 -2 H38" stroke="'+(o.trim||C.red)+'" stroke-width="2"/><path d="M-34 -4 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2" stroke="'+C.gold+'" stroke-width="1" fill="none"/>'+
    '<circle cx="-44" cy="-8" r="9" fill="'+(o.skin||C.skin3)+'"/><path d="M-53 -9 Q-50 -19 -40 -16 Q-46 -12 -53 -9Z" fill="'+C.hair+'"/>'+
    '<path d="M-48 -8 h3 M-42 -8 h3" stroke="'+C.ink+'" stroke-width="1.3"/></g>'; }
function horse(x,y,s,flip){ s=s||1; var sx=flip?-s:s; return '<g transform="translate('+x+' '+y+') scale('+sx+' '+s+')">'+
  '<path d="M-22 0 V-22 M-14 0 V-22 M14 0 V-22 M22 0 V-22" stroke="#6B4A2B" stroke-width="5" stroke-linecap="round"/>'+
  '<ellipse cx="0" cy="-30" rx="28" ry="13" fill="#8C6239"/><path d="M20 -36 L34 -58 L44 -54 L30 -30Z" fill="#8C6239"/>'+
  '<ellipse cx="42" cy="-55" rx="9" ry="6" fill="#8C6239"/><circle cx="43" cy="-58" r="1.3" fill="'+C.ink+'"/>'+
  '<path d="M30 -60 Q24 -48 20 -38" stroke="#3A2618" stroke-width="5" fill="none"/><path d="M-27 -32 Q-40 -26 -36 -12" stroke="#3A2618" stroke-width="5" fill="none"/>'+
  '<path d="M-10 -42 H10 V-34 H-10Z" fill="'+C.red+'"/><path d="M-10 -38 H10" stroke="'+C.gold+'" stroke-width="1.5"/></g>'; }
function bird(x,y,s,c){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="0" cy="0" rx="7" ry="5" fill="'+(c||"#5C6A8A")+'"/><circle cx="6" cy="-4" r="3.5" fill="'+(c||"#5C6A8A")+'"/><path d="M9 -4 l4 1 l-4 1Z" fill="'+C.gold+'"/><path d="M-2 -2 q-4 -8 -10 -6 q4 6 10 8" fill="'+(c||"#5C6A8A")+'" opacity=".8"/><circle cx="7" cy="-5" r=".9" fill="#fff"/></g>'; }
function flyer(x,y){ return '<path d="M'+(x-6)+' '+y+' q3 -4 6 0 q3 -4 6 0" stroke="#5C6A8A" stroke-width="1.6" fill="none"/>'; }
function apple(x,y,s){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')"><circle cx="0" cy="0" r="6" fill="#C9302C"/><path d="M0 -6 q1 -3 3 -4" stroke="'+C.wood+'" stroke-width="1.4" fill="none"/><path d="M1 -7 q4 -3 6 0 q-4 2 -6 0Z" fill="'+C.green+'"/><circle cx="-2" cy="-2" r="1.5" fill="#fff" opacity=".5"/></g>'; }
function slipper(x,y,s){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-10 0 Q-11 -7 -4 -7 Q2 -7 6 -3 L10 -10 L11 0Z" fill="#CFEFFF" stroke="#7FC3E8" stroke-width="1.2"/><path d="M-6 -4 l2 -1 M0 -5 l2 0" stroke="#fff" stroke-width="1"/></g>'; }
function sparkle(x,y,s,c){ s=s||1; return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" fill="'+(c||C.gold)+'"/>'; }
function wand(x,y,a){ return '<g transform="translate('+x+' '+y+') rotate('+(a||-35)+')"><path d="M0 0 V-22" stroke="'+C.ink+'" stroke-width="2"/>'+sparkle(0,-26,.9)+'</g>'; }
function pumpkin(x,y,s){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="-9" cy="-12" rx="11" ry="12" fill="#E0861F"/><ellipse cx="9" cy="-12" rx="11" ry="12" fill="#E0861F"/><ellipse cx="0" cy="-12" rx="10" ry="13" fill="#F09A2B"/><path d="M0 -25 q2 -6 6 -7" stroke="'+C.green+'" stroke-width="2.5" fill="none"/></g>'; }
function carriage(x,y,s){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')">'+
  '<ellipse cx="0" cy="-30" rx="32" ry="26" fill="#F09A2B"/><path d="M-20 -50 Q0 -62 20 -50" stroke="#E0861F" stroke-width="4" fill="none"/><path d="M0 -56 V-4 M-16 -52 Q-22 -30 -16 -8 M16 -52 Q22 -30 16 -8" stroke="#E0861F" stroke-width="2"/>'+
  '<path d="M-10 -40 h20 v16 h-20Z" fill="#FFE7A8" stroke="'+C.gold+'" stroke-width="2"/>'+
  '<circle cx="-20" cy="-2" r="10" fill="none" stroke="'+C.gold+'" stroke-width="3"/><circle cx="20" cy="-2" r="10" fill="none" stroke="'+C.gold+'" stroke-width="3"/>'+
  '<path d="M-20 -12 V8 M-30 -2 H-10 M20 -12 V8 M10 -2 H30" stroke="'+C.gold+'" stroke-width="1.5"/>'+
  '<path d="M0 -62 V-70" stroke="'+C.gold+'" stroke-width="2.5"/><circle cx="0" cy="-72" r="3" fill="'+C.gold+'"/></g>'; }
function clock(x,y,r,hh,mm){ var a=function(v,n){ return (v/n)*Math.PI*2-Math.PI/2; }, h='<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+C.white+'" stroke="'+C.wood+'" stroke-width="3"/>';
  for (var i=0;i<12;i++){ var t=a(i,12); h+='<circle cx="'+(x+Math.cos(t)*(r-4)).toFixed(1)+'" cy="'+(y+Math.sin(t)*(r-4)).toFixed(1)+'" r="1.2" fill="'+C.ink+'"/>'; }
  var t1=a(hh%12+mm/60,12), t2=a(mm,60);
  h+='<path d="M'+x+' '+y+' L'+(x+Math.cos(t1)*r*.5).toFixed(1)+' '+(y+Math.sin(t1)*r*.5).toFixed(1)+'" stroke="'+C.ink+'" stroke-width="2.5" stroke-linecap="round"/>'+
     '<path d="M'+x+' '+y+' L'+(x+Math.cos(t2)*r*.75).toFixed(1)+' '+(y+Math.sin(t2)*r*.75).toFixed(1)+'" stroke="'+C.ink+'" stroke-width="1.6" stroke-linecap="round"/></g>';
  return h; }
function mirror(x,y,face){ return '<g><ellipse cx="'+x+'" cy="'+y+'" rx="26" ry="34" fill="'+C.gold2+'"/><ellipse cx="'+x+'" cy="'+y+'" rx="20" ry="28" fill="#CDE6F2"/>'+
  '<path d="M'+(x-10)+' '+(y-18)+' l8 -6 M'+(x+6)+' '+(y+14)+' l6 -5" stroke="#fff" stroke-width="2" opacity=".8"/>'+(face||'')+'</g>'; }
function cage(x,y){ var h='<g><path d="M'+(x-26)+' '+y+' V'+(y-50)+' Q'+x+' '+(y-70)+' '+(x+26)+' '+(y-50)+' V'+y+'Z" fill="none" stroke="'+C.wood+'" stroke-width="3"/>';
  for (var i=-16;i<=16;i+=8) h+='<path d="M'+(x+i)+' '+y+' V'+(y-58+Math.abs(i)*0.3)+'" stroke="'+C.wood+'" stroke-width="2.2"/>';
  return h+'<path d="M'+(x-28)+' '+y+' H'+(x+28)+'" stroke="'+C.wood+'" stroke-width="4"/><circle cx="'+(x+26)+'" cy="'+(y-28)+'" r="3" fill="'+C.gold+'"/></g>'; }
function chest(x,y){ return '<g transform="translate('+x+' '+y+')"><rect x="-18" y="-18" width="36" height="18" fill="'+C.wood+'"/><path d="M-18 -18 Q0 -32 18 -18Z" fill="#6E4325"/>'+
  '<path d="M-18 -10 H18" stroke="'+C.gold+'" stroke-width="2"/><circle cx="-8" cy="-24" r="4" fill="'+C.gold+'"/><circle cx="2" cy="-27" r="4" fill="'+C.gold+'"/><circle cx="11" cy="-23" r="4" fill="'+C.gold+'"/><circle cx="-2" cy="-21" r="4" fill="'+C.gold2+'"/>'+sparkle(16,-34,.6)+'</g>'; }
function bowl(x,y){ return '<path d="M'+(x-12)+' '+y+' Q'+x+' '+(y+12)+' '+(x+12)+' '+y+'Z" fill="'+C.wood+'"/><path d="M'+(x-12)+' '+y+' H'+(x+12)+'" stroke="#5A3A20" stroke-width="2"/>'; }
function axe(x,y){ return '<g transform="translate('+x+' '+y+') rotate(20)"><path d="M0 0 V-30" stroke="'+C.wood+'" stroke-width="3"/><path d="M0 -30 L9 -34 L9 -22 L0 -24Z" fill="#8E9AA6"/></g>'; }
function logs(x,y){ return '<g><rect x="'+(x-20)+'" y="'+(y-8)+'" width="40" height="8" rx="4" fill="'+C.wood+'"/><rect x="'+(x-16)+'" y="'+(y-16)+'" width="32" height="8" rx="4" fill="#9C6A40"/><circle cx="'+(x+20)+'" cy="'+(y-4)+'" r="4" fill="#D9B98A"/><circle cx="'+(x+16)+'" cy="'+(y-12)+'" r="4" fill="#D9B98A"/></g>'; }
function stones(pts){ return pts.map(function(p){ return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="3.5" ry="2.3" fill="#fff"/>'; }).join(""); }
function crumbs(pts){ return pts.map(function(p){ return '<rect x="'+(p[0]-2)+'" y="'+(p[1]-1.5)+'" width="4" height="3" rx="1" fill="#D9A45B"/>'; }).join(""); }
function broom(x,y,a){ return '<g transform="translate('+x+' '+y+') rotate('+(a||20)+')"><path d="M0 -34 V0" stroke="'+C.wood+'" stroke-width="2.5"/><path d="M-6 0 L0 -4 L6 0 L5 10 L-5 10Z" fill="'+C.thatch+'"/></g>'; }
function scroll(x,y){ return '<g transform="translate('+x+' '+y+')"><rect x="-22" y="-14" width="44" height="28" fill="'+C.white+'" stroke="'+C.gold2+'" stroke-width="2"/><circle cx="-22" cy="0" r="4" fill="'+C.gold2+'"/><circle cx="22" cy="0" r="4" fill="'+C.gold2+'"/>'+
  '<path d="M-14 -6 H14 M-14 0 H10 M-14 6 H6" stroke="#B8AC96" stroke-width="1.5"/><circle cx="12" cy="8" r="5" fill="'+C.red+'"/></g>'; }
function bell(x,y){ return '<g transform="translate('+x+' '+y+')"><path d="M-12 8 Q-12 -14 0 -16 Q12 -14 12 8Z" fill="'+C.gold2+'"/><path d="M-14 8 H14" stroke="'+C.gold+'" stroke-width="3"/><circle cx="0" cy="11" r="3" fill="'+C.wood+'"/>'+
  '<path d="M-20 -6 q-5 4 -3 9 M20 -6 q5 4 3 9 M-25 -10 q-6 6 -4 13 M25 -10 q6 6 4 13" stroke="'+C.ink+'" stroke-width="1.4" fill="none" opacity=".6"/></g>'; }
function steps(x,y){ var h='<g>'; for (var i=0;i<5;i++) h+='<rect x="'+(x+i*14)+'" y="'+(y-i*8)+'" width="'+(80-i*14)+'" height="8" fill="'+(i%2?"#E2D3B8":"#D6C4A3")+'"/>'; return h+'</g>'; }
function heart(x,y,s){ s=s||1; return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 4 C-8 -2 -8 -8 -4 -9 C-2 -10 0 -8 0 -6 C0 -8 2 -10 4 -9 C8 -8 8 -2 0 4Z" fill="'+C.pink+'"/>'; }
function flowers(pts){ return pts.map(function(p,i){ var c=[C.red,C.gold,C.pink,C.purple][i%4]; return '<path d="M'+p[0]+' '+p[1]+' v-8" stroke="'+C.green+'" stroke-width="1.5"/><circle cx="'+p[0]+'" cy="'+(p[1]-9)+'" r="3" fill="'+c+'"/>'; }).join(""); }
function hair(x1,y1,x2,y2,w){ return '<path d="M'+x1+' '+y1+' C'+(x1+10)+' '+((y1+y2)/2)+' '+(x2-10)+' '+((y1+y2)/2)+' '+x2+' '+y2+'" stroke="'+C.gold2+'" stroke-width="'+(w||9)+'" stroke-linecap="round" fill="none"/>'+
  '<path d="M'+x1+' '+y1+' C'+(x1+10)+' '+((y1+y2)/2)+' '+(x2-10)+' '+((y1+y2)/2)+' '+x2+' '+y2+'" stroke="#FFE28A" stroke-width="2" stroke-dasharray="6 8" fill="none"/>'; }
function room(wall, floor){ return '<rect width="320" height="150" fill="'+(wall||"#EADBC1")+'"/><rect y="150" width="320" height="50" fill="'+(floor||"#B98A5A")+'"/><path d="M0 150 H320" stroke="#8C6239" stroke-width="3"/>'+
  '<path d="M0 30 H320" stroke="'+C.red+'" stroke-width="4"/><path d="M0 36 H320" stroke="'+C.gold+'" stroke-width="2"/>'; }
function win(x,y,night){ return '<rect x="'+x+'" y="'+y+'" width="40" height="46" rx="4" fill="'+(night?C.night:C.sky)+'" stroke="'+C.wood+'" stroke-width="4"/><path d="M'+(x+20)+' '+y+' V'+(y+46)+' M'+x+' '+(y+23)+' H'+(x+40)+'" stroke="'+C.wood+'" stroke-width="2.5"/>'; }

/* ---------- the cast ---------- */
var RAP={kind:"woman", skin:C.skin3, dress:"#F3E4C4", trim:C.purple, hair:"long", hairColor:C.gold2};
var DAWIT={kind:"man", skin:C.skin1, dress:C.white, trim:C.blue, cape:"#B23A2E", crown:true, legs:"#E7DDC9"};
var ZEN={kind:"old", skin:C.skin2, dress:"#3B2440", trim:"#5E3B66", hair:"cloak", cloak:"#2A1830"};
var SNOW={kind:"woman", skin:C.skin3, dress:C.white, trim:C.red, hair:"braids"};
var QUEEN={kind:"woman", skin:C.skin1, dress:"#4B2A5E", trim:C.gold, crown:true, cape:"#2A1830", hair:"braids"};
var CIND={kind:"woman", skin:C.skin1, dress:"#C9B9A0", trim:"#8C7E68", hair:"netela", cloak:"#B9A98E"};
var CIND2={kind:"woman", skin:C.skin1, dress:C.white, trim:C.gold, hair:"braids", sleeve:C.white};
var STEP={kind:"woman", skin:C.skin2, dress:"#5A2E3E", trim:C.gold, hair:"netela", cloak:"#7A3E52"};
var SIS1={kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red, hair:"braids"};
var SIS2={kind:"woman", skin:C.skin1, dress:"#7DB7A0", trim:C.purple, hair:"braids"};
var FAIRY={kind:"woman", skin:C.skin3, dress:"#E9E2FA", trim:C.blue, hair:"netela", cloak:"#F6F1FF"};
var DWARF_C=[C.red,C.blue,C.green,C.gold,C.purple,C.pink,"#E0861F"];
function dwarf(x,y,i,o){ return person(Object.assign({x:x,y:y,s:1,kind:"dwarf",skin:[C.skin1,C.skin2,C.skin3][i%3],dress:["#6E8F5A","#8C6A9A","#5A7FA6","#A6705A","#7A8C4F","#9A5A5A","#5A8C8C"][i%7],trim:C.gold,hair:"cap",capColor:DWARF_C[i%7]},o||{})); }
function p(base, more){ return person(Object.assign({}, base, more)); }

/* ---------- the pages ---------- */
var PICTURES={
rapunzel:[
  // the husband in the neighbours' garden; the witch finds him
  frame(C.sky, sun(276,32)+cloud(70,34)+ground(150)+garden(40,156)+
    p({kind:"man", skin:C.skin1, dress:"#D7C7A8", trim:C.green}, {x:110,y:176,s:1.05,arms:["fwd","down"],mood:"o"})+
    p(ZEN,{x:230,y:178,s:1.1,arms:["out","down"],mood:"cross",flip:true})),
  // the witch takes the baby
  frame(C.dusk, ground(150,"#C7D3A0")+tukul(70,160,.9)+
    p(ZEN,{x:190,y:182,s:1.2,arms:["hug","hug"],mood:"calm",
      extra:'<ellipse cx="14" cy="-48" rx="10" ry="6" fill="'+C.white+'"/><circle cx="20" cy="-50" r="4.5" fill="'+C.skin3+'"/>'})+heart(222,92,.9)),
  // Rapunzel in the tall tower, which has no door
  frame(C.sky, cloud(250,40)+cloud(60,60,.8)+ground(170)+tower(160,175,140)+
    p(RAP,{x:160,y:76,s:.55,arms:["down","down"],mood:"calm"})+flowers([[120,182],[200,184],[214,180]])),
  // her very long golden hair, like gold
  frame(C.sky, sun(60,40)+ground(172)+tower(160,176,150)+hair(162,52,150,168,10)+
    p(RAP,{x:160,y:62,s:.5,arms:["out","out"],mood:"smile"})+sparkle(120,90,.8)+sparkle(196,120,.7)+sparkle(130,150,.6)),
  // "Rapunzel, let down your hair!" - the witch climbs
  frame(C.dusk, ground(172,"#C7D3A0")+tower(160,176,150)+hair(162,52,152,170,10)+
    p(RAP,{x:160,y:62,s:.5,arms:["out","out"],mood:"calm"})+
    p(ZEN,{x:146,y:150,s:.7,arms:["up","up"],mood:"cross"})),
  // prince Dawit arrives on a horse and sees the tower
  frame(C.sky, cloud(70,36)+ground(166)+tower(250,170,140)+acacia(60,164,1.1)+
    horse(120,180,1.1)+p(DAWIT,{x:116,y:140,s:.85,arms:["fwd","down"],mood:"o"})),
  // Dawit climbs the tower and sees Rapunzel
  frame(C.dusk, moon(270,40)+ground(172,"#C7D3A0")+tower(160,176,150)+hair(162,52,154,170,10)+
    p(RAP,{x:160,y:62,s:.5,arms:["out","out"],mood:"smile",blush:true})+
    p(DAWIT,{x:150,y:132,s:.7,arms:["up","up"],mood:"smile"})+heart(190,40,.8)),
  // they live happily, and go into the palace
  frame(C.sky, sun(280,30)+ground(170)+palace(160,170,1)+flowers([[40,186],[60,182],[260,184],[282,186]])+
    p(RAP,{x:120,y:190,s:1,arms:["down","hug"],mood:"smile"})+p(DAWIT,{x:200,y:190,s:1,arms:["hug","down"],mood:"smile",flip:true})+heart(160,110,1))
],
snowwhite:[
  // Snow White is very beautiful; Queen Nigist is jealous
  frame(C.sky, ground(160)+palace(240,160,.8)+flowers([[30,180],[52,184],[90,182]])+
    p(SNOW,{x:90,y:186,s:1.15,arms:["down","out"],mood:"smile"})+
    p(QUEEN,{x:210,y:190,s:1.05,arms:["hip","hip"],mood:"cross",flip:true})+
    '<path d="M232 86 q6 -10 0 -20 M240 88 q8 -12 2 -24" stroke="'+C.green+'" stroke-width="2.5" fill="none" opacity=".8"/>'),
  // the queen's mirror: "Snow White is very beautiful"
  frame("#EADBC1", room()+mirror(220,92,'<circle cx="220" cy="88" r="9" fill="'+C.skin3+'"/><path d="M211 86 Q220 72 229 86 Q220 80 211 86Z" fill="'+C.hair+'"/><path d="M217 93 q3 2 6 0" stroke="'+C.ink+'" stroke-width="1.2" fill="none"/><circle cx="217" cy="87" r="1" fill="'+C.ink+'"/><circle cx="223" cy="87" r="1" fill="'+C.ink+'"/>')+
    p(QUEEN,{x:110,y:188,s:1.15,arms:["fwd","hip"],mood:"cross"})),
  // she runs to the forest and finds a small house
  frame("#D3E6D0", forest(false)+ground(160,C.grass2)+tukul(220,170,.85)+
    p(SNOW,{x:110,y:186,s:1,arms:["out","fwd"],mood:"o"})),
  // seven dwarfs live in the house; she meets one of them
  frame("#D3E6D0", forest(false)+ground(160,C.grass2)+tukul(250,168,.8)+
    p(SNOW,{x:70,y:188,s:1.05,arms:["down","fwd"],mood:"smile"})+
    dwarf(118,188,0,{arms:["fwd","down"]})+dwarf(150,190,1,{s:.95})+dwarf(178,188,2)+dwarf(204,190,3,{s:.9})+dwarf(230,192,4,{s:.9})+dwarf(270,194,5,{s:.85})+dwarf(296,196,6,{s:.85})),
  // the dwarfs go to work; Snow White cleans the house
  frame("#D3E6D0", forest(false)+ground(160,C.grass2)+tukul(90,168,.85)+
    p(SNOW,{x:140,y:188,s:1,arms:["sweep","sweep"],mood:"smile"})+broom(146,184,25)+
    dwarf(196,188,0,{s:.85,arms:["down","up"],extra:axe(14,-30)})+dwarf(214,190,1,{s:.85})+dwarf(232,188,2,{s:.85,extra:axe(14,-28)})+dwarf(250,190,3,{s:.85})+dwarf(268,188,4,{s:.85})+dwarf(286,190,5,{s:.85})+dwarf(304,188,6,{s:.85})),
  // the queen turns into an old woman and gives her a red apple
  frame("#D3E6D0", forest(false)+ground(160,C.grass2)+tukul(270,168,.7)+
    p({kind:"old", skin:C.skin2, dress:"#5A4A3A", trim:"#7A6A5A", hair:"netela", cloak:"#6E6152"},{x:110,y:188,s:1.05,arms:["fwd","down"],mood:"calm"})+apple(136,140,1.2)+
    p(SNOW,{x:190,y:188,s:1,arms:["fwd","down"],mood:"o",flip:true})),
  // she eats the apple, falls to the ground and sleeps
  frame("#D3E6D0", forest(true)+ground(160,C.grass2)+lying(170,176,{skin:C.skin3})+apple(220,178,1)+
    '<path d="M220 172 q4 -2 6 1" stroke="#F7EFC8" stroke-width="2" fill="none"/>'+
    '<text x="200" y="140" font-size="14" fill="'+C.ink+'" opacity=".5" font-family="serif">z z z</text>'),
  // the seven dwarfs come home and are very sad
  frame("#C6D7C8", forest(true)+ground(160,C.grass2)+lying(160,182,{skin:C.skin3})+
    dwarf(80,182,0,{mood:"sad",tears:true})+dwarf(110,186,1,{mood:"sad",tears:true})+dwarf(214,186,2,{mood:"sad",tears:true,flip:true})+
    dwarf(240,182,3,{mood:"sad",flip:true})+dwarf(270,186,4,{mood:"sad",tears:true,flip:true})+dwarf(46,186,5,{mood:"sad"})+dwarf(298,188,6,{mood:"sad",flip:true})),
  // Snow White and Dawit are very happy; everyone lives in peace
  frame(C.sky, sun(40,30)+ground(160)+palace(160,152,.75)+
    p(SNOW,{x:140,y:188,s:1.05,arms:["down","hug"],mood:"smile"})+p(DAWIT,{x:190,y:190,s:1.05,arms:["hug","down"],mood:"smile",flip:true})+heart(165,104,1)+
    dwarf(40,192,0,{arms:["up","up"]})+dwarf(66,194,1,{arms:["up","down"]})+dwarf(90,192,2)+dwarf(236,192,3,{arms:["up","up"]})+dwarf(260,194,4)+dwarf(284,192,5,{arms:["down","up"]})+dwarf(306,194,6))
],
hansel:[
  // Hansel and Gretel live in a small house; their father is a woodcutter
  frame(C.sky, sun(286,30)+hills(150)+ground(160)+tukul(90,172,1)+acacia(240,160,.9)+logs(200,182)+
    p({kind:"man", skin:C.skin2, dress:"#B9A07A", trim:C.wood, shawl:C.white},{x:170,y:188,s:1.05,arms:["down","up"],mood:"smile",extra:axe(14,-80)})+
    p({kind:"boy", skin:C.skin1, dress:"#5A7FA6", trim:C.gold},{x:262,y:190,s:.7,arms:["down","down"]})+
    p({kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red},{x:286,y:190,s:.68,arms:["down","down"]})),
  // there is no food; they are very hungry
  frame("#EADBC1", room()+win(240,60)+bowl(160,176)+
    p({kind:"boy", skin:C.skin1, dress:"#5A7FA6", trim:C.gold},{x:120,y:190,s:.95,arms:["hip","down"],mood:"sad"})+
    p({kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red},{x:200,y:190,s:.92,arms:["down","hip"],mood:"sad",flip:true})),
  // their father takes them into the forest; Hansel drops white stones
  frame("#D3E6D0", forest(false)+ground(160,C.grass2)+stones([[60,184],[86,180],[112,186],[138,182]])+
    p({kind:"man", skin:C.skin2, dress:"#B9A07A", trim:C.wood, shawl:C.white},{x:250,y:186,s:1.05,arms:["down","fwd"],mood:"calm"})+
    p({kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red},{x:210,y:188,s:.7,arms:["down","fwd"]})+
    p({kind:"boy", skin:C.skin1, dress:"#5A7FA6", trim:C.gold},{x:166,y:188,s:.72,arms:["down","down"],mood:"calm",flip:true})),
  // the moon rises; they find their way home along the stones
  frame(C.night, moon(260,36)+stars([[40,30],[90,52],[150,24],[200,48],[300,70]])+ground(150,"#2E4A3A")+tukul(270,162,.7,{wall:"#9C8A6A",roof:"#7A6236"})+
    '<rect x="264" y="138" width="10" height="10" fill="'+C.gold+'" opacity=".9"/>'+
    stones([[40,186],[70,182],[100,184],[130,178],[160,176],[190,172],[220,168]])+
    p({kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red},{x:110,y:178,s:.75,arms:["fwd","down"]})+
    p({kind:"boy", skin:C.skin1, dress:"#5A7FA6", trim:C.gold},{x:140,y:176,s:.78,arms:["out","fwd"]})),
  // the next day he drops bread, but the birds eat it
  frame("#D3E6D0", forest(true)+ground(160,C.grass2)+crumbs([[80,184],[112,180],[150,186],[186,182]])+
    bird(84,178,1)+bird(150,178,1.1,"#7A5C3A")+bird(190,176,.9)+flyer(110,120)+flyer(140,110)+
    p({kind:"boy", skin:C.skin1, dress:"#5A7FA6", trim:C.gold},{x:250,y:188,s:.8,arms:["down","fwd"],mood:"calm"})+
    p({kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red},{x:282,y:190,s:.78,arms:["down","down"]})),
  // lost in the forest, they see a house of sweets
  frame("#C6D7C8", forest(true)+ground(160,C.grass2)+tukul(220,172,1,{candy:true,wall:"#E9C9A0",roof:"#D98AA8"})+
    p({kind:"boy", skin:C.skin1, dress:"#5A7FA6", trim:C.gold},{x:90,y:188,s:.8,arms:["fwd","down"],mood:"o"})+
    p({kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red},{x:120,y:190,s:.78,arms:["up","down"],mood:"o"})),
  // an old woman comes out: "come in"
  frame("#C6D7C8", forest(true)+ground(160,C.grass2)+tukul(210,172,1,{candy:true,wall:"#E9C9A0",roof:"#D98AA8"})+
    p({kind:"old", skin:C.skin2, dress:"#4A3A4A", trim:"#7A6A7A", hair:"netela", cloak:"#E9E2D6"},{x:208,y:188,s:.95,arms:["out","fwd"],mood:"smile",flip:true})+
    p({kind:"boy", skin:C.skin1, dress:"#5A7FA6", trim:C.gold},{x:80,y:188,s:.8,arms:["down","down"],mood:"o"})+
    p({kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red},{x:110,y:190,s:.78,arms:["fwd","down"],mood:"calm"})),
  // she was wicked: she locks Hansel in a cage
  frame("#E2D0C0", room("#D9C6B0","#9C7A56")+cage(110,180)+
    p({kind:"boy", skin:C.skin1, dress:"#5A7FA6", trim:C.gold},{x:110,y:176,s:.7,arms:["up","up"],mood:"sad"})+
    p({kind:"old", skin:C.skin2, dress:"#4A3A4A", trim:"#7A6A7A", hair:"netela", cloak:"#E9E2D6"},{x:200,y:190,s:1,arms:["hip","fwd"],mood:"cross",flip:true})+
    p({kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red},{x:270,y:190,s:.78,arms:["down","down"],mood:"sad",tears:true,flip:true})),
  // they find lots of gold and go back to their father
  frame(C.sky, sun(50,30)+hills(150)+ground(160)+tukul(250,170,.9)+chest(70,184)+
    p({kind:"man", skin:C.skin2, dress:"#B9A07A", trim:C.wood, shawl:C.white},{x:170,y:188,s:1.05,arms:["out","out"],mood:"smile"})+
    p({kind:"boy", skin:C.skin1, dress:"#5A7FA6", trim:C.gold},{x:130,y:190,s:.75,arms:["up","fwd"],mood:"smile"})+
    p({kind:"woman", skin:C.skin3, dress:"#E7A93A", trim:C.red},{x:208,y:190,s:.73,arms:["fwd","up"],mood:"smile",flip:true})+heart(170,90,.8))
],
cinderella:[
  // Cinderella cleans the house all day; her stepmother and two sisters
  frame("#EADBC1", room()+win(40,60)+
    p(CIND,{x:110,y:188,s:1,arms:["sweep","sweep"],mood:"calm"})+broom(118,184,25)+
    p(STEP,{x:210,y:190,s:1.05,arms:["hip","hip"],mood:"cross",flip:true})+p(SIS1,{x:250,y:192,s:.92,arms:["hip","down"],mood:"cross",flip:true})+p(SIS2,{x:286,y:192,s:.9,arms:["down","hip"],mood:"calm",flip:true})),
  // an invitation from the palace: a great ball
  frame(C.sky, sun(286,28)+ground(160)+palace(230,160,.85)+scroll(110,90)+sparkle(70,60,.8)+sparkle(150,58,.6)+
    p(SIS1,{x:80,y:190,s:.95,arms:["up","down"],mood:"o"})+p(SIS2,{x:140,y:190,s:.93,arms:["down","up"],mood:"smile"})),
  // "you are not going!" - the sisters dress up and go; she stays and cries
  frame("#E0D2BC", room()+win(240,60,true)+moon(260,80)+
    p(CIND,{x:90,y:188,s:1,arms:["wipe","wipe"],mood:"sad",tears:true})+
    p(SIS1,{x:200,y:190,s:.95,arms:["down","out"],mood:"smile",flip:true,dress:"#E7A93A",shawl:C.gold})+
    p(SIS2,{x:236,y:190,s:.93,arms:["out","down"],mood:"smile",flip:true,shawl:"#E8B4C8"})),
  // a good fairy: "don't cry, you will go"; a pumpkin becomes a carriage
  frame("#2B2F5E", stars([[30,24],[80,40],[140,20],[300,30],[270,60]])+ground(160,"#3E5A4A")+
    p(FAIRY,{x:80,y:188,s:1,arms:["down","up"],mood:"smile",extra:wand(15,-74,-20)})+
    pumpkin(150,180,.8)+'<path d="M166 168 Q190 140 214 150" stroke="'+C.gold+'" stroke-width="2" stroke-dasharray="3 4" fill="none"/>'+
    carriage(250,182,.95)+sparkle(200,120,.9)+sparkle(290,110,.7)+sparkle(176,100,.6,"#fff")),
  // a beautiful dress, glass shoes, and "be back before midnight"
  frame("#2B2F5E", stars([[30,24],[90,44],[280,24]])+ground(160,"#3E5A4A")+
    p(CIND2,{x:150,y:182,s:1.2,arms:["out","out"],mood:"smile",blush:true})+slipper(138,186,.8)+slipper(162,186,.8)+
    sparkle(100,80,.9)+sparkle(200,70,.8)+sparkle(110,130,.6,"#fff")+sparkle(196,130,.6,"#fff")+clock(268,70,26,11,50)),
  // at the ball they dance all night, hand in hand
  frame("#F1E2C6", '<rect width="320" height="150" fill="#F1E2C6"/><rect y="150" width="320" height="50" fill="#D9C3A0"/>'+
    '<path d="M40 0 V150 M280 0 V150" stroke="#C8A57A" stroke-width="16"/><path d="M0 22 H320" stroke="'+C.red+'" stroke-width="5"/><path d="M0 30 H320" stroke="'+C.gold+'" stroke-width="2.5"/>'+
    '<path d="M110 40 h100 l-10 14 h-80Z" fill="'+C.gold2+'" opacity=".7"/>'+
    p(CIND2,{x:136,y:190,s:1.1,arms:["down","hug"],mood:"smile",blush:true})+p(DAWIT,{x:184,y:190,s:1.1,arms:["hug","down"],mood:"smile",flip:true})+
    heart(160,74,1)+sparkle(70,70,.6)+sparkle(250,60,.6)),
  // the bell rings twelve times; she runs out and a glass shoe falls
  frame("#2B2F5E", stars([[20,20],[300,40]])+'<rect y="150" width="320" height="50" fill="#3E5A4A"/>'+steps(120,182)+clock(60,56,26,12,0)+bell(260,48)+
    p(CIND2,{x:96,y:190,s:1,arms:["out","fwd"],mood:"o",flip:true})+slipper(170,162,.9)+sparkle(180,150,.5,"#fff")),
  // the prince picks up the shoe and goes from house to house
  frame(C.sky, sun(40,30)+ground(160)+tukul(240,168,.8)+tukul(300,170,.6)+
    p(DAWIT,{x:150,y:188,s:1.1,arms:["down","fwd"],mood:"calm"})+slipper(176,144,1.1)+sparkle(188,132,.6)+
    p(SIS1,{x:216,y:190,s:.9,arms:["fwd","down"],mood:"o",flip:true})+p(STEP,{x:56,y:190,s:.95,arms:["hip","down"],mood:"calm"}))
]
};
window.ALEF=window.ALEF||{}; window.ALEF.PICTURES=PICTURES;
})();
