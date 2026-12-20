(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const p_="golden-xmas-settings-v1",C0="golden-xmas-wishes-v1",Yh=[{id:"rose",name:"玫瑰",main:"#ff8eb5",light:"#ffd1e2",accent:"#ff567f",star:"#ffe7f1",colors:["#ff6f9f","#ff9dc4","#ffc2d8","#fff0f6"]},{id:"coral",name:"珊瑚",main:"#ff8a70",light:"#ffcbb2",accent:"#ff5f45",star:"#ffe1cf",colors:["#ff6a4d","#ff9277","#ffc5a8","#fff2e6"]},{id:"amber",name:"琥珀",main:"#ffb057",light:"#ffe0a8",accent:"#ff8a26",star:"#fff0c8",colors:["#ff972f","#ffb45f","#ffd49a","#fff4dc"]},{id:"gold",name:"鎏金",main:"#ffd27a",light:"#ffe9b8",accent:"#ff9a3c",star:"#ffe9a0",colors:["#ffd27a","#ffe9a0","#ff9a3c","#ffeecb"]},{id:"mint",name:"薄荷",main:"#6ce6bd",light:"#d0fff0",accent:"#3acf9e",star:"#e8fff8",colors:["#45d6ac","#7de8c6","#bdf8e3","#effff9"]},{id:"pine",name:"松绿",main:"#51cf82",light:"#c6f5d7",accent:"#20a95a",star:"#e3ffec",colors:["#26b967","#5edb8d","#a9f2c2","#ebfff2"]},{id:"cyan",name:"青岚",main:"#6fdcea",light:"#d4fbff",accent:"#37bfd6",star:"#e9feff",colors:["#49c9dc","#7fe1ee","#baf4fa","#ecfeff"]},{id:"azure",name:"星蓝",main:"#7faeff",light:"#d6e4ff",accent:"#4f83ff",star:"#eef4ff",colors:["#5f92ff","#8db8ff","#c5d9ff","#f1f6ff"]},{id:"violet",name:"紫晶",main:"#ab8cff",light:"#e5dbff",accent:"#835dff",star:"#f2ecff",colors:["#906cff","#b69aff","#dbcaff","#f5f0ff"]},{id:"lilac",name:"丁香",main:"#d9a5ff",light:"#f3e0ff",accent:"#c274ff",star:"#fbf2ff",colors:["#c98cff","#deaefa","#efd4ff","#fcf5ff"]},{id:"ivory",name:"月白",main:"#e8e7e1",light:"#ffffff",accent:"#c8c6bd",star:"#fffdf4",colors:["#d7d5cb","#ecebe4","#fffdf4","#ffffff"]},{id:"rainbow",name:"流彩",main:"#ffd27a",light:"#fff3cf",accent:"#ff9a3c",star:"#fff7de",colors:["#ff7b9c","#ffd36e","#7df1d0","#a9c7ff"]}],Yf={warm:{name:"暖白",colors:["#fff6df","#ffe9bc","#ffd79a","#ffffff","#ffcf8a"]},gold:{name:"金色",colors:["#ffc75f","#ffdf9a","#ff9e3d","#fff1c7","#ffb755"]},color:{name:"彩色",colors:["#ff6b76","#7ce2ac","#7fb8ff","#ffd166","#e2a0ff"]},ice:{name:"冰蓝",colors:["#9fe4ff","#5cc8ff","#c8f4ff","#ffffff","#2aa8ff"]},rose:{name:"玫瑰",colors:["#ffc1da","#ff8eb5","#ff5f96","#fff0f6","#ffb0d0"]},emerald:{name:"翡翠",colors:["#9df5cf","#55dfa7","#25c487","#effff8","#8df0cb"]},violet:{name:"紫晶",colors:["#d8bfff","#b18cff","#8f5fff","#f7f0ff","#cbb0ff"]},sunset:{name:"落日",colors:["#ffd0a8","#ff9f6b","#ff7b47","#fff2e3","#ffbe8e"]}},$c=[{id:"midnight",name:"深夜蓝",value:"#071421"},{id:"navy",name:"藏青",value:"#0d1b2a"},{id:"ink",name:"墨黑",value:"#080b10"},{id:"slate",name:"灰蓝",value:"#182633"},{id:"forest",name:"松林绿",value:"#0f231d"},{id:"plum",name:"葡萄紫",value:"#21182b"}],Ut={centerX:0,centerY:0,centerZ:-10,diskRadius:240,armCount:8,cameraOffsetX:42,cameraOffsetY:54,cameraOffsetZ:84,targetOffsetX:9.6,targetOffsetY:0},m_=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],P0=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],pd=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},g_=[Ut.cameraOffsetX,Ut.cameraOffsetY,Ut.cameraOffsetZ],__=[Ut.targetOffsetX,Ut.targetOffsetY,0],ro=pd(m_(__,g_)),R0=pd(P0(ro,[0,1,0])),v_=pd(P0(R0,ro)),y_=[-ro[0],-ro[1],-ro[2]],fn={right:R0,up:v_,out:y_,planeCos:Math.cos(-25*Math.PI/180),planeSin:Math.sin(-25*Math.PI/180)},_t={tree:{height:17.4,baseRadius:7.4,tiers:28,branchesPerTier:9,count:56e3,mobileCount:28e3,topY:8.2,starY:9.35},camera:{fov:42,position:[0,2.2,30.4],target:[0,-.5,0],minDistance:19.5,maxDistance:42,mobileDistance:36.5,mobileFov:50},buildDuration:7.8,scene:{autoRotate:.05,resumeDelay:2.6},snow:{baseCount:260,maxCount:1800},fireworks:{minDelay:2.1,maxDelay:5.2,maxAlive:5,palette:["#ffd27a","#ffc15e","#ffe8b0","#ff9d5c","#ff8b8b","#ff9fd4","#bca7ff","#8cd8ff","#8ff0c5","#fff4d2"]},meteors:{minDelay:3.2,maxDelay:8.5,angle:31,palette:["#fff5dc","#ffe6ad","#cfe0ff","#ead7ff","#ffd27a"]}},x_={themeId:"gold",customMain:"#ffd27a",lightsMode:"warm",backgroundMode:"scene",backgroundColor:"#071421",mainTitle:"Merry Christmas",subTitle:"为你点亮一棵圣诞树",fireworkText:"To：亲爱的你/冬日浪漫加载完毕/愿平安与欢喜/一直落在你的身上/圣诞快乐！",hideIntroText:!1,hideMainTitle:!1,hideSubTitle:!1,gestureEnabled:!1,snow:55,fireworkMode:"random",fireworkColor:"#ffcf6f",musicTrack:"christmas-star",volume:46,muted:!1};function M_(){return{...x_}}function S_(e){try{localStorage.setItem(p_,JSON.stringify(e))}catch{}}function b_(){try{const e=localStorage.getItem(C0),t=e?JSON.parse(e):[];return Array.isArray(t)?t.slice(0,30):[]}catch{return[]}}function w_(e){try{localStorage.setItem(C0,JSON.stringify(e.slice(0,30)))}catch{}}function Bl(e){const t=Yh.find(n=>n.id===e.themeId)||Yh[4];if(e.themeId==="custom"){const n=e.customMain||"#ffd27a";return{...t,id:"custom",name:"自定色",main:n,light:Mr(n,"#ffffff",.55),accent:Mr(n,"#ff7a18",.35),star:Mr(n,"#ffffff",.72),colors:[Mr(n,"#ff9a2e",.25),n,Mr(n,"#ffffff",.45),Mr(n,"#ffffff",.8)]}}return t}function Mr(e,t,n){const i=qh(e),s=qh(t),r=Math.round(i[0]+(s[0]-i[0])*n),a=Math.round(i[1]+(s[1]-i[1])*n),o=Math.round(i[2]+(s[2]-i[2])*n);return`#${[r,a,o].map(l=>Math.max(0,Math.min(255,l)).toString(16).padStart(2,"0")).join("")}`}function qh(e){const t=e.replace("#",""),n=t.length===3?t.split("").map(i=>i+i).join(""):t;return[parseInt(n.slice(0,2),16),parseInt(n.slice(2,4),16),parseInt(n.slice(4,6),16)]}function qf(e){return e<=2?"关闭":e<22?"零星":e<42?"轻柔":e<65?"适中":e<84?"绵密":"大雪"}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const md="169",E_=0,$f=1,T_=2,L0=1,A_=2,Ki=3,rs=0,Tn=1,Nn=2,es=0,nr=1,te=2,jf=3,Kf=4,C_=5,$s=100,P_=101,R_=102,L_=103,I_=104,D_=200,U_=201,N_=202,F_=203,$h=204,jh=205,k_=206,B_=207,O_=208,z_=209,G_=210,H_=211,V_=212,W_=213,X_=214,Kh=0,Zh=1,Jh=2,Jr=3,Qh=4,tu=5,eu=6,nu=7,I0=0,Y_=1,q_=2,As=0,D0=1,U0=2,N0=3,lc=4,$_=5,F0=6,k0=7,B0=300,Qr=301,ta=302,iu=303,su=304,cc=306,Ol=1e3,Zs=1001,ru=1002,Fn=1003,j_=1004,Vo=1005,vi=1006,jc=1007,Js=1008,as=1009,O0=1010,z0=1011,_o=1012,gd=1013,hr=1014,Di=1015,ns=1016,_d=1017,vd=1018,ea=1020,G0=35902,H0=1021,V0=1022,Mi=1023,W0=1024,X0=1025,Yr=1026,na=1027,yd=1028,xd=1029,Y0=1030,Md=1031,Sd=1033,Cl=33776,Pl=33777,Rl=33778,Ll=33779,au=35840,ou=35841,lu=35842,cu=35843,hu=36196,uu=37492,du=37496,fu=37808,pu=37809,mu=37810,gu=37811,_u=37812,vu=37813,yu=37814,xu=37815,Mu=37816,Su=37817,bu=37818,wu=37819,Eu=37820,Tu=37821,Il=36492,Au=36494,Cu=36495,q0=36283,Pu=36284,Ru=36285,Lu=36286,K_=3200,Z_=3201,J_=0,Q_=1,ws="",ue="srgb",Us="srgb-linear",bd="display-p3",hc="display-p3-linear",zl="linear",be="srgb",Gl="rec709",Hl="p3",Sr=7680,Zf=519,tv=512,ev=513,nv=514,$0=515,iv=516,sv=517,rv=518,av=519,Iu=35044,Jf="300 es",ts=2e3,Vl=2001;class Ma{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qf=1234567;const ao=Math.PI/180,vo=180/Math.PI;function is(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[e&255]+un[e>>8&255]+un[e>>16&255]+un[e>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function wn(e,t,n){return Math.max(t,Math.min(n,e))}function wd(e,t){return(e%t+t)%t}function ov(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function lv(e,t,n){return e!==t?(n-e)/(t-e):0}function oo(e,t,n){return(1-n)*e+n*t}function cv(e,t,n,i){return oo(e,t,1-Math.exp(-n*i))}function hv(e,t=1){return t-Math.abs(wd(e,t*2)-t)}function uv(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function dv(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function fv(e,t){return e+Math.floor(Math.random()*(t-e+1))}function pv(e,t){return e+Math.random()*(t-e)}function mv(e){return e*(.5-Math.random())}function gv(e){e!==void 0&&(Qf=e);let t=Qf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _v(e){return e*ao}function vv(e){return e*vo}function yv(e){return(e&e-1)===0&&e!==0}function xv(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Mv(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Sv(e,t,n,i,s){const r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*u,l*d,o*c);break;case"YZY":e.set(l*d,o*h,l*u,o*c);break;case"ZXZ":e.set(l*u,l*d,o*h,o*c);break;case"XZX":e.set(o*h,l*g,l*p,o*c);break;case"YXY":e.set(l*p,o*h,l*g,o*c);break;case"ZYZ":e.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ge(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const j0={DEG2RAD:ao,RAD2DEG:vo,generateUUID:is,clamp:wn,euclideanModulo:wd,mapLinear:ov,inverseLerp:lv,lerp:oo,damp:cv,pingpong:hv,smoothstep:uv,smootherstep:dv,randInt:fv,randFloat:pv,randFloatSpread:mv,seededRandom:gv,degToRad:_v,radToDeg:vv,isPowerOfTwo:yv,ceilPowerOfTwo:xv,floorPowerOfTwo:Mv,setQuaternionFromProperEuler:Sv,normalize:ge,denormalize:yi};class Nt{constructor(t=0,n=0){Nt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(wn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,n,i,s,r,a,o,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c)}set(t,n,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],y=s[1],x=s[4],M=s[7],A=s[2],b=s[5],E=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*m+o*x+l*b,r[6]=a*f+o*M+l*E,r[1]=c*_+h*y+u*A,r[4]=c*m+h*x+u*b,r[7]=c*f+h*M+u*E,r[2]=d*_+p*y+g*A,r[5]=d*m+p*x+g*b,r[8]=d*f+p*M+g*E,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=n*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*n-s*l)*_,t[5]=(s*r-o*n)*_,t[6]=p*_,t[7]=(i*l-c*n)*_,t[8]=(a*n-i*r)*_,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Kc.makeScale(t,n)),this}rotate(t){return this.premultiply(Kc.makeRotation(-t)),this}translate(t,n){return this.premultiply(Kc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kc=new qt;function K0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Wl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function bv(){const e=Wl("canvas");return e.style.display="block",e}const tp={};function Dl(e){e in tp||(tp[e]=!0,console.warn(e))}function wv(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Ev(e){const t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tv(e){const t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ep=new qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),np=new qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),za={[Us]:{transfer:zl,primaries:Gl,luminanceCoefficients:[.2126,.7152,.0722],toReference:e=>e,fromReference:e=>e},[ue]:{transfer:be,primaries:Gl,luminanceCoefficients:[.2126,.7152,.0722],toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[hc]:{transfer:zl,primaries:Hl,luminanceCoefficients:[.2289,.6917,.0793],toReference:e=>e.applyMatrix3(np),fromReference:e=>e.applyMatrix3(ep)},[bd]:{transfer:be,primaries:Hl,luminanceCoefficients:[.2289,.6917,.0793],toReference:e=>e.convertSRGBToLinear().applyMatrix3(np),fromReference:e=>e.applyMatrix3(ep).convertLinearToSRGB()}},Av=new Set([Us,hc]),ce={enabled:!0,_workingColorSpace:Us,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Av.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;const i=za[t].toReference,s=za[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return za[e].primaries},getTransfer:function(e){return e===ws?zl:za[e].transfer},getLuminanceCoefficients:function(e,t=this._workingColorSpace){return e.fromArray(za[t].luminanceCoefficients)}};function qr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Zc(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let br;class Cv{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Wl("canvas")),br.width=t.width,br.height=t.height;const i=br.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=br}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Wl("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qr(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qr(n[i]/255)*255):n[i]=qr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pv=0;class Z0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jc(s[a].image)):r.push(Jc(s[a]))}else r=Jc(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function Jc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Cv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rv=0;class vn extends Ma{constructor(t=vn.DEFAULT_IMAGE,n=vn.DEFAULT_MAPPING,i=Zs,s=Zs,r=vi,a=Js,o=Mi,l=as,c=vn.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=is(),this.name="",this.source=new Z0(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==B0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ol:t.x=t.x-Math.floor(t.x);break;case Zs:t.x=t.x<0?0:1;break;case ru:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ol:t.y=t.y-Math.floor(t.y);break;case Zs:t.y=t.y<0?0:1;break;case ru:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=B0;vn.DEFAULT_ANISOTROPY=1;class Ge{constructor(t=0,n=0,i=0,s=1){Ge.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(c+1)/2,M=(p+1)/2,A=(f+1)/2,b=(h+d)/4,E=(u+_)/4,R=(g+m)/4;return x>M&&x>A?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=b/i,r=E/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=R/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=R/r),this.set(i,s,r,n),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lv extends Ma{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Ge(0,0,t,n),this.scissorTest=!1,this.viewport=new Ge(0,0,t,n);const s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},t.texture.image);return this.texture.source=new Z0(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends Lv{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class J0 extends vn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Iv extends vn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ur{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(o===1){t[n+0]=d,t[n+1]=p,t[n+2]=g,t[n+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*_,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const A=Math.sqrt(x),b=Math.atan2(A,f*y);m=Math.sin(m*b)/A,o=Math.sin(o*b)/A}const M=o*y;if(l=l*m+d*M,c=c*m+p*M,h=h*m+g*M,u=u*m+_*M,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[n]=o*g+h*u+l*p-c*d,t[n+1]=l*g+h*d+c*u-o*p,t[n+2]=c*g+h*p+o*d-l*u,t[n+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,n=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(ip.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(ip.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qc.copy(this).projectOnVector(t),this.sub(Qc)}reflect(t){return this.sub(Qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(wn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qc=new B,ip=new ur;class gr{constructor(t=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(fi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(fi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=fi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wo.copy(i.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ga),Xo.subVectors(this.max,Ga),wr.subVectors(t.a,Ga),Er.subVectors(t.b,Ga),Tr.subVectors(t.c,Ga),fs.subVectors(Er,wr),ps.subVectors(Tr,Er),Bs.subVectors(wr,Tr);let n=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Bs.z,Bs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Bs.z,0,-Bs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Bs.y,Bs.x,0];return!th(n,wr,Er,Tr,Xo)||(n=[1,0,0,0,1,0,0,0,1],!th(n,wr,Er,Tr,Xo))?!1:(Yo.crossVectors(fs,ps),n=[Yo.x,Yo.y,Yo.z],th(n,wr,Er,Tr,Xo))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xi=[new B,new B,new B,new B,new B,new B,new B,new B],fi=new B,Wo=new gr,wr=new B,Er=new B,Tr=new B,fs=new B,ps=new B,Bs=new B,Ga=new B,Xo=new B,Yo=new B,Os=new B;function th(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Os.fromArray(e,r);const o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=t.dot(Os),c=n.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Dv=new gr,Ha=new B,eh=new B;class Sa{constructor(t=new B,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):Dv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);const n=Ha.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Ha,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(eh)),this.expandByPoint(Ha.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yi=new B,nh=new B,qo=new B,ms=new B,ih=new B,$o=new B,sh=new B;class Ed{constructor(t=new B,n=new B(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=Yi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,n),Yi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){nh.copy(t).add(n).multiplyScalar(.5),qo.copy(n).sub(t).normalize(),ms.copy(this.origin).sub(nh);const r=t.distanceTo(n)*.5,a=-this.direction.dot(qo),o=ms.dot(this.direction),l=-ms.dot(qo),c=ms.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nh).addScaledVector(qo,d),p}intersectSphere(t,n){Yi.subVectors(t.center,this.origin);const i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,n,i,s,r){ih.subVectors(n,t),$o.subVectors(i,t),sh.crossVectors(ih,$o);let a=this.direction.dot(sh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ms.subVectors(this.origin,t);const l=o*this.direction.dot($o.crossVectors(ms,$o));if(l<0)return null;const c=o*this.direction.dot(ih.cross(ms));if(c<0||l+c>a)return null;const h=-o*ms.dot(sh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,n,i,s,r,a,o,l,c,h,u,d,p,g,_,m){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(t,n,i,s,r,a,o,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),a=1/Ar.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=p+g*c,n[5]=d-_*c,n[9]=-o*l,n[2]=_-d*c,n[6]=g+p*c,n[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;n[0]=d+_*o,n[4]=g*o-p,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=p*o-g,n[6]=_+d*o,n[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;n[0]=d-_*o,n[4]=-a*u,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*h,n[9]=_-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;n[0]=l*h,n[4]=g*c-p,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;n[0]=l*h,n[4]=_-d*u,n[8]=g*u+p,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*u+g,n[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=a*h,n[9]=p*u-g,n[2]=g*u-p,n[6]=o*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uv,t,Nv)}lookAt(t,n,i){const s=this.elements;return zn.subVectors(t,n),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),gs.crossVectors(i,zn),gs.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),gs.crossVectors(i,zn)),gs.normalize(),jo.crossVectors(zn,gs),s[0]=gs.x,s[4]=jo.x,s[8]=zn.x,s[1]=gs.y,s[5]=jo.y,s[9]=zn.y,s[2]=gs.z,s[6]=jo.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],y=i[3],x=i[7],M=i[11],A=i[15],b=s[0],E=s[4],R=s[8],z=s[12],v=s[1],S=s[5],I=s[9],L=s[13],D=s[2],G=s[6],N=s[10],V=s[14],H=s[3],nt=s[7],st=s[11],rt=s[15];return r[0]=a*b+o*v+l*D+c*H,r[4]=a*E+o*S+l*G+c*nt,r[8]=a*R+o*I+l*N+c*st,r[12]=a*z+o*L+l*V+c*rt,r[1]=h*b+u*v+d*D+p*H,r[5]=h*E+u*S+d*G+p*nt,r[9]=h*R+u*I+d*N+p*st,r[13]=h*z+u*L+d*V+p*rt,r[2]=g*b+_*v+m*D+f*H,r[6]=g*E+_*S+m*G+f*nt,r[10]=g*R+_*I+m*N+f*st,r[14]=g*z+_*L+m*V+f*rt,r[3]=y*b+x*v+M*D+A*H,r[7]=y*E+x*S+M*G+A*nt,r[11]=y*R+x*I+M*N+A*st,r[15]=y*z+x*L+M*V+A*rt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+_*(+n*l*p-n*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+n*c*u-n*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-n*l*u+n*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],y=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,x=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,M=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,A=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,b=n*y+i*x+s*M+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=y*E,t[1]=(_*d*r-u*m*r-_*s*p+i*m*p+u*s*f-i*d*f)*E,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*f+i*l*f)*E,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*E,t[4]=x*E,t[5]=(h*m*r-g*d*r+g*s*p-n*m*p-h*s*f+n*d*f)*E,t[6]=(g*l*r-a*m*r-g*s*c+n*m*c+a*s*f-n*l*f)*E,t[7]=(a*d*r-h*l*r+h*s*c-n*d*c-a*s*p+n*l*p)*E,t[8]=M*E,t[9]=(g*u*r-h*_*r-g*i*p+n*_*p+h*i*f-n*u*f)*E,t[10]=(a*_*r-g*o*r+g*i*c-n*_*c-a*i*f+n*o*f)*E,t[11]=(h*o*r-a*u*r-h*i*c+n*u*c+a*i*p-n*o*p)*E,t[12]=A*E,t[13]=(h*_*s-g*u*s+g*i*d-n*_*d-h*i*m+n*u*m)*E,t[14]=(g*o*s-a*_*s-g*i*l+n*_*l+a*i*m-n*o*m)*E,t[15]=(a*u*s-h*o*s+h*i*l-n*u*l-a*i*d+n*o*d)*E,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,y=l*c,x=l*h,M=l*u,A=i.x,b=i.y,E=i.z;return s[0]=(1-(_+f))*A,s[1]=(p+M)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(d+f))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+x)*E,s[9]=(m-y)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;let r=Ar.set(s[0],s[1],s[2]).length();const a=Ar.set(s[4],s[5],s[6]).length(),o=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);const c=1/r,h=1/a,u=1/o;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,n.setFromRotationMatrix(pi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,n,i,s,r,a,o=ts){const l=this.elements,c=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s);let p,g;if(o===ts)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Vl)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=ts){const l=this.elements,c=1/(n-t),h=1/(i-s),u=1/(a-r),d=(n+t)*c,p=(i+s)*h;let g,_;if(o===ts)g=(a+r)*u,_=-2*u;else if(o===Vl)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const Ar=new B,pi=new ve,Uv=new B(0,0,0),Nv=new B(1,1,1),gs=new B,jo=new B,zn=new B,sp=new ve,rp=new ur;class wi{constructor(t=0,n=0,i=0,s=wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return sp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sp,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return rp.setFromEuler(this),this.setFromQuaternion(rp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wi.DEFAULT_ORDER="XYZ";class Td{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fv=0;const ap=new B,Cr=new ur,qi=new ve,Ko=new B,Va=new B,kv=new B,Bv=new ur,op=new B(1,0,0),lp=new B(0,1,0),cp=new B(0,0,1),hp={type:"added"},Ov={type:"removed"},Pr={type:"childadded",child:null},rh={type:"childremoved",child:null};class An extends Ma{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const t=new B,n=new wi,i=new ur,s=new B(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new qt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Cr.setFromAxisAngle(t,n),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,n){return Cr.setFromAxisAngle(t,n),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(op,t)}rotateY(t){return this.rotateOnAxis(lp,t)}rotateZ(t){return this.rotateOnAxis(cp,t)}translateOnAxis(t,n){return ap.copy(t).applyQuaternion(this.quaternion),this.position.add(ap.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(op,t)}translateY(t){return this.translateOnAxis(lp,t)}translateZ(t){return this.translateOnAxis(cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ko.copy(t):Ko.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Va,Ko,this.up):qi.lookAt(Ko,Va,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(qi),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hp),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Ov),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hp),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,t,kv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,Bv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}An.DEFAULT_UP=new B(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new B,$i=new B,ah=new B,ji=new B,Rr=new B,Lr=new B,up=new B,oh=new B,lh=new B,ch=new B,hh=new Ge,uh=new Ge,dh=new Ge;class li{constructor(t=new B,n=new B,i=new B){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),mi.subVectors(t,n),s.cross(mi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){mi.subVectors(s,n),$i.subVectors(i,n),ah.subVectors(t,n);const a=mi.dot(mi),o=mi.dot($i),l=mi.dot(ah),c=$i.dot($i),h=$i.dot(ah),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return hh.setScalar(0),uh.setScalar(0),dh.setScalar(0),hh.fromBufferAttribute(t,n),uh.fromBufferAttribute(t,i),dh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(uh,r.y),a.addScaledVector(dh,r.z),a}static isFrontFacing(t,n,i,s){return mi.subVectors(i,n),$i.subVectors(t,n),mi.cross($i).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),mi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return li.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return li.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let a,o;Rr.subVectors(s,i),Lr.subVectors(r,i),oh.subVectors(t,i);const l=Rr.dot(oh),c=Lr.dot(oh);if(l<=0&&c<=0)return n.copy(i);lh.subVectors(t,s);const h=Rr.dot(lh),u=Lr.dot(lh);if(h>=0&&u<=h)return n.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(Rr,a);ch.subVectors(t,r);const p=Rr.dot(ch),g=Lr.dot(ch);if(g>=0&&p<=g)return n.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Lr,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return up.subVectors(r,s),o=(u-h)/(u-h+(p-g)),n.copy(s).addScaledVector(up,o);const f=1/(m+_+d);return a=_*f,o=d*f,n.copy(i).addScaledVector(Rr,a).addScaledVector(Lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function fh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Z{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=ce.workingColorSpace){return this.r=t,this.g=n,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=ce.workingColorSpace){if(t=wd(t,1),n=wn(n,0,1),i=wn(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=fh(a,r,t+1/3),this.g=fh(a,r,t),this.b=fh(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,n=ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=ue){const i=Q0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}copyLinearToSRGB(t){return this.r=Zc(t.r),this.g=Zc(t.g),this.b=Zc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return ce.fromWorkingColorSpace(dn.copy(this),t),Math.round(wn(dn.r*255,0,255))*65536+Math.round(wn(dn.g*255,0,255))*256+Math.round(wn(dn.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ce.workingColorSpace){ce.fromWorkingColorSpace(dn.copy(this),n);const i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ce.workingColorSpace){return ce.fromWorkingColorSpace(dn.copy(this),n),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=ue){ce.fromWorkingColorSpace(dn.copy(this),t);const n=dn.r,i=dn.g,s=dn.b;return t!==ue?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(_s),this.setHSL(_s.h+t,_s.s+n,_s.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(_s),t.getHSL(Zo);const i=oo(_s.h,Zo.h,n),s=oo(_s.s,Zo.s,n),r=oo(_s.l,Zo.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Z;Z.NAMES=Q0;let zv=0;class ba extends Ma{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=is(),this.name="",this.type="Material",this.blending=nr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=jh,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(i.blending=this.blending),this.side!==rs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$h&&(i.blendSrc=this.blendSrc),this.blendDst!==jh&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(n){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class oi extends ba{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=I0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new B,Jo=new Nt;class Ot{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Iu,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Jo.fromBufferAttribute(this,n),Jo.applyMatrix3(t),this.setXY(n,Jo.x,Jo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ve.fromBufferAttribute(this,n),Ve.applyMatrix3(t),this.setXYZ(n,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ve.fromBufferAttribute(this,n),Ve.applyMatrix4(t),this.setXYZ(n,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ve.fromBufferAttribute(this,n),Ve.applyNormalMatrix(t),this.setXYZ(n,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ve.fromBufferAttribute(this,n),Ve.transformDirection(t),this.setXYZ(n,Ve.x,Ve.y,Ve.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=yi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=ge(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=yi(n,this.array)),n}setX(t,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=yi(n,this.array)),n}setY(t,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=yi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=yi(n,this.array)),n}setW(t,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=ge(n,this.array),i=ge(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=ge(n,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=ge(n,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Iu&&(t.usage=this.usage),t}}class tg extends Ot{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class eg extends Ot{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class xe extends Ot{constructor(t,n,i){super(new Float32Array(t),n,i)}}let Gv=0;const ni=new ve,ph=new An,Ir=new B,Gn=new gr,Wa=new gr,nn=new B;class le extends Ma{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(K0(t)?eg:tg)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,n,i){return ni.makeTranslation(t,n,i),this.applyMatrix4(ni),this}scale(t,n,i){return ni.makeScale(t,n,i),this.applyMatrix4(ni),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new xe(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sa);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){const o=n[r];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Gn.min,Wa.min),Gn.expandByPoint(nn),nn.addVectors(Gn.max,Wa.max),Gn.expandByPoint(nn)):(Gn.expandByPoint(Wa.min),Gn.expandByPoint(Wa.max))}Gn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(n)for(let r=0,a=n.length;r<a;r++){const o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(t,c),nn.add(Ir)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new B,l[R]=new B;const c=new B,h=new B,u=new B,d=new Nt,p=new Nt,g=new Nt,_=new B,m=new B;function f(R,z,v){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,z),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,z),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const S=1/(p.x*g.y-g.x*p.y);isFinite(S)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(S),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(S),o[R].add(_),o[z].add(_),o[v].add(_),l[R].add(m),l[z].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,z=y.length;R<z;++R){const v=y[R],S=v.start,I=v.count;for(let L=S,D=S+I;L<D;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const x=new B,M=new B,A=new B,b=new B;function E(R){A.fromBufferAttribute(s,R),b.copy(A);const z=o[R];x.copy(z),x.sub(A.multiplyScalar(A.dot(z))).normalize(),M.crossVectors(b,z);const S=M.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,S)}for(let R=0,z=y.length;R<z;++R){const v=y[R],S=v.start,I=v.count;for(let L=S,D=S+I;L<D;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ot(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)nn.fromBufferAttribute(t,n),nn.normalize(),t.setXYZ(n,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new le,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);n.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(n));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(n))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dp=new ve,zs=new Ed,Qo=new Sa,fp=new B,tl=new B,el=new B,nl=new B,mh=new B,il=new B,pp=new B,sl=new B;class Ce extends An{constructor(t=new le,n=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(mh.fromBufferAttribute(u,t),a?il.addScaledVector(mh,h):il.addScaledVector(mh.sub(n),h))}n.add(il)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(Qo.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Qo,fp)===null||zs.origin.distanceToSquared(fp)>(t.far-t.near)**2))&&(dp.copy(r).invert(),zs.copy(t.ray).applyMatrix4(dp),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,zs)))}_computeIntersections(t,n,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,A=x;M<A;M+=3){const b=o.getX(M),E=o.getX(M+1),R=o.getX(M+2);s=rl(this,f,t,i,c,h,u,b,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=o.getX(m),x=o.getX(m+1),M=o.getX(m+2);s=rl(this,a,t,i,c,h,u,y,x,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,A=x;M<A;M+=3){const b=M,E=M+1,R=M+2;s=rl(this,f,t,i,c,h,u,b,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=m,x=m+1,M=m+2;s=rl(this,a,t,i,c,h,u,y,x,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}}function Hv(e,t,n,i,s,r,a,o){let l;if(t.side===Tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===rs,o),l===null)return null;sl.copy(o),sl.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(sl);return c<n.near||c>n.far?null:{distance:c,point:sl.clone(),object:e}}function rl(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,tl),e.getVertexPosition(l,el),e.getVertexPosition(c,nl);const h=Hv(e,t,n,i,tl,el,nl,pp);if(h){const u=new B;li.getBarycoord(pp,tl,el,nl,u),s&&(h.uv=li.getInterpolatedAttribute(s,o,l,c,u,new Nt)),r&&(h.uv1=li.getInterpolatedAttribute(r,o,l,c,u,new Nt)),a&&(h.normal=li.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new B,materialIndex:0};li.getNormal(tl,el,nl,d.normal),h.face=d,h.barycoord=u}return h}class wa extends le{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,n,t,a,r,0),g("z","y","x",1,-1,i,n,-t,a,r,1),g("x","z","y",1,1,t,i,n,s,a,2),g("x","z","y",1,-1,t,i,-n,s,a,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function g(_,m,f,y,x,M,A,b,E,R,z){const v=M/E,S=A/R,I=M/2,L=A/2,D=b/2,G=E+1,N=R+1;let V=0,H=0;const nt=new B;for(let st=0;st<N;st++){const rt=st*S-L;for(let vt=0;vt<G;vt++){const It=vt*v-I;nt[_]=It*y,nt[m]=rt*x,nt[f]=D,c.push(nt.x,nt.y,nt.z),nt[_]=0,nt[m]=0,nt[f]=b>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(vt/E),u.push(1-st/R),V+=1}}for(let st=0;st<R;st++)for(let rt=0;rt<E;rt++){const vt=d+rt+G*st,It=d+rt+G*(st+1),Y=d+(rt+1)+G*(st+1),J=d+(rt+1)+G*st;l.push(vt,It,J),l.push(It,Y,J),H+=6}o.addGroup(p,H,z),p+=H,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ia(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function Sn(e){const t={};for(let n=0;n<e.length;n++){const i=ia(e[n]);for(const s in i)t[s]=i[s]}return t}function Vv(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ng(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const yo={clone:ia,merge:Sn};var Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ke extends ba{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=Xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ia(t.uniforms),this.uniformsGroups=Vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class ig extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=ts}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vs=new B,mp=new Nt,gp=new Nt;class Un extends ig{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,n){return this.getViewBounds(t,mp,gp),n.subVectors(gp,mp)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(ao*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Dr=-90,Ur=1;class Yv extends An{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(Dr,Ur,t,n);s.layers=this.layers,this.add(s);const r=new Un(Dr,Ur,t,n);r.layers=this.layers,this.add(r);const a=new Un(Dr,Ur,t,n);a.layers=this.layers,this.add(a);const o=new Un(Dr,Ur,t,n);o.layers=this.layers,this.add(o);const l=new Un(Dr,Ur,t,n);l.layers=this.layers,this.add(l);const c=new Un(Dr,Ur,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(const c of n)this.remove(c);if(t===ts)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,a),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class sg extends vn{constructor(t,n,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],n=n!==void 0?n:Qr,super(t,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qv extends Si{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sg(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:vi}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new wa(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:es});r.uniforms.tEquirect.value=n;const a=new Ce(s,r),o=n.minFilter;return n.minFilter===Js&&(n.minFilter=vi),new Yv(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}}const gh=new B,$v=new B,jv=new qt;class Ys{constructor(t=new B(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=gh.subVectors(i,n).cross($v.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(gh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||jv.getNormalMatrix(t),s=this.coplanarPoint(gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gs=new Sa,al=new B;class rg{constructor(t=new Ys,n=new Ys,i=new Ys,s=new Ys,r=new Ys,a=new Ys){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ts){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],y=s[13],x=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,m-p,M-f).normalize(),i[1].setComponents(l+r,d+c,m+p,M+f).normalize(),i[2].setComponents(l+a,d+h,m+g,M+y).normalize(),i[3].setComponents(l-a,d-h,m-g,M-y).normalize(),i[4].setComponents(l-o,d-u,m-_,M-x).normalize(),n===ts)i[5].setComponents(l+o,d+u,m+_,M+x).normalize();else if(n===Vl)i[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ag(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Kv(e){const t=new WeakMap;function n(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(e.bindBuffer(c,o),u.length===0)e.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class ir extends le{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=n/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const y=f*d-a;for(let x=0;x<c;x++){const M=x*u-r;g.push(M,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const x=y+c*f,M=y+c*(f+1),A=y+1+c*(f+1),b=y+1+c*f;p.push(x,M,b),p.push(M,A,b)}this.setIndex(p),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ry=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ay=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,uy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,My=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cy=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Py=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ly=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,By=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$y=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ky=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ax=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_M=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,MM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,EM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,CM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,PM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Zv,alphahash_pars_fragment:Jv,alphamap_fragment:Qv,alphamap_pars_fragment:ty,alphatest_fragment:ey,alphatest_pars_fragment:ny,aomap_fragment:iy,aomap_pars_fragment:sy,batching_pars_vertex:ry,batching_vertex:ay,begin_vertex:oy,beginnormal_vertex:ly,bsdfs:cy,iridescence_fragment:hy,bumpmap_pars_fragment:uy,clipping_planes_fragment:dy,clipping_planes_pars_fragment:fy,clipping_planes_pars_vertex:py,clipping_planes_vertex:my,color_fragment:gy,color_pars_fragment:_y,color_pars_vertex:vy,color_vertex:yy,common:xy,cube_uv_reflection_fragment:My,defaultnormal_vertex:Sy,displacementmap_pars_vertex:by,displacementmap_vertex:wy,emissivemap_fragment:Ey,emissivemap_pars_fragment:Ty,colorspace_fragment:Ay,colorspace_pars_fragment:Cy,envmap_fragment:Py,envmap_common_pars_fragment:Ry,envmap_pars_fragment:Ly,envmap_pars_vertex:Iy,envmap_physical_pars_fragment:Vy,envmap_vertex:Dy,fog_vertex:Uy,fog_pars_vertex:Ny,fog_fragment:Fy,fog_pars_fragment:ky,gradientmap_pars_fragment:By,lightmap_pars_fragment:Oy,lights_lambert_fragment:zy,lights_lambert_pars_fragment:Gy,lights_pars_begin:Hy,lights_toon_fragment:Wy,lights_toon_pars_fragment:Xy,lights_phong_fragment:Yy,lights_phong_pars_fragment:qy,lights_physical_fragment:$y,lights_physical_pars_fragment:jy,lights_fragment_begin:Ky,lights_fragment_maps:Zy,lights_fragment_end:Jy,logdepthbuf_fragment:Qy,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ax,metalnessmap_fragment:ox,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:dx,morphtarget_vertex:fx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:_x,normal_vertex:vx,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:bx,opaque_fragment:wx,packing:Ex,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Cx,dithering_pars_fragment:Px,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Dx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Nx,skinbase_vertex:Fx,skinning_pars_vertex:kx,skinning_vertex:Bx,skinnormal_vertex:Ox,specularmap_fragment:zx,specularmap_pars_fragment:Gx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Vx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:Yx,uv_pars_vertex:qx,uv_vertex:$x,worldpos_vertex:jx,background_vert:Kx,background_frag:Zx,backgroundCube_vert:Jx,backgroundCube_frag:Qx,cube_vert:tM,cube_frag:eM,depth_vert:nM,depth_frag:iM,distanceRGBA_vert:sM,distanceRGBA_frag:rM,equirect_vert:aM,equirect_frag:oM,linedashed_vert:lM,linedashed_frag:cM,meshbasic_vert:hM,meshbasic_frag:uM,meshlambert_vert:dM,meshlambert_frag:fM,meshmatcap_vert:pM,meshmatcap_frag:mM,meshnormal_vert:gM,meshnormal_frag:_M,meshphong_vert:vM,meshphong_frag:yM,meshphysical_vert:xM,meshphysical_frag:MM,meshtoon_vert:SM,meshtoon_frag:bM,points_vert:wM,points_frag:EM,shadow_vert:TM,shadow_frag:AM,sprite_vert:CM,sprite_frag:PM},ht={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Li={basic:{uniforms:Sn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Sn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Z(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Sn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Sn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Sn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Z(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Sn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Sn([ht.points,ht.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Sn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Sn([ht.common,ht.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Sn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Sn([ht.sprite,ht.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Sn([ht.common,ht.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Sn([ht.lights,ht.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Li.physical={uniforms:Sn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const ol={r:0,b:0,g:0},Hs=new wi,RM=new ve;function LM(e,t,n,i,s,r,a){const o=new Z(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?n:t).get(x)),x}function _(y){let x=!1;const M=g(y);M===null?f(o,l):M&&M.isColor&&(f(M,1),x=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(y,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===cc)?(h===void 0&&(h=new Ce(new wa(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:ia(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hs.copy(x.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(RM.makeRotationFromEuler(Hs)),h.material.toneMapped=ce.getTransfer(M.colorSpace)!==be,(u!==M||d!==M.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ce(new ir(2,2),new ke({name:"BackgroundMaterial",uniforms:ia(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ce.getTransfer(M.colorSpace)!==be,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(ol,ng(e)),i.buffers.color.setClear(ol.r,ol.g,ol.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:_,addToRenderList:m}}function IM(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(v,S,I,L,D){let G=!1;const N=u(L,I,S);r!==N&&(r=N,c(r.object)),G=p(v,L,I,D),G&&g(v,L,I,D),D!==null&&t.update(D,e.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(v,S,I,L),D!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return e.createVertexArray()}function c(v){return e.bindVertexArray(v)}function h(v){return e.deleteVertexArray(v)}function u(v,S,I){const L=I.wireframe===!0;let D=i[v.id];D===void 0&&(D={},i[v.id]=D);let G=D[S.id];G===void 0&&(G={},D[S.id]=G);let N=G[L];return N===void 0&&(N=d(l()),G[L]=N),N}function d(v){const S=[],I=[],L=[];for(let D=0;D<n;D++)S[D]=0,I[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:I,attributeDivisors:L,object:v,attributes:{},index:null}}function p(v,S,I,L){const D=r.attributes,G=S.attributes;let N=0;const V=I.getAttributes();for(const H in V)if(V[H].location>=0){const st=D[H];let rt=G[H];if(rt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),st===void 0||st.attribute!==rt||rt&&st.data!==rt.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function g(v,S,I,L){const D={},G=S.attributes;let N=0;const V=I.getAttributes();for(const H in V)if(V[H].location>=0){let st=G[H];st===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(st=v.instanceColor));const rt={};rt.attribute=st,st&&st.data&&(rt.data=st.data),D[H]=rt,N++}r.attributes=D,r.attributesNum=N,r.index=L}function _(){const v=r.newAttributes;for(let S=0,I=v.length;S<I;S++)v[S]=0}function m(v){f(v,0)}function f(v,S){const I=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;I[v]=1,L[v]===0&&(e.enableVertexAttribArray(v),L[v]=1),D[v]!==S&&(e.vertexAttribDivisor(v,S),D[v]=S)}function y(){const v=r.newAttributes,S=r.enabledAttributes;for(let I=0,L=S.length;I<L;I++)S[I]!==v[I]&&(e.disableVertexAttribArray(I),S[I]=0)}function x(v,S,I,L,D,G,N){N===!0?e.vertexAttribIPointer(v,S,I,D,G):e.vertexAttribPointer(v,S,I,L,D,G)}function M(v,S,I,L){_();const D=L.attributes,G=I.getAttributes(),N=S.defaultAttributeValues;for(const V in G){const H=G[V];if(H.location>=0){let nt=D[V];if(nt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),nt!==void 0){const st=nt.normalized,rt=nt.itemSize,vt=t.get(nt);if(vt===void 0)continue;const It=vt.buffer,Y=vt.type,J=vt.bytesPerElement,ut=Y===e.INT||Y===e.UNSIGNED_INT||nt.gpuType===gd;if(nt.isInterleavedBufferAttribute){const lt=nt.data,Dt=lt.stride,gt=nt.offset;if(lt.isInstancedInterleavedBuffer){for(let $t=0;$t<H.locationSize;$t++)f(H.location+$t,lt.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let $t=0;$t<H.locationSize;$t++)m(H.location+$t);e.bindBuffer(e.ARRAY_BUFFER,It);for(let $t=0;$t<H.locationSize;$t++)x(H.location+$t,rt/H.locationSize,Y,st,Dt*J,(gt+rt/H.locationSize*$t)*J,ut)}else{if(nt.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)f(H.location+lt,nt.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let lt=0;lt<H.locationSize;lt++)m(H.location+lt);e.bindBuffer(e.ARRAY_BUFFER,It);for(let lt=0;lt<H.locationSize;lt++)x(H.location+lt,rt/H.locationSize,Y,st,rt*J,rt/H.locationSize*lt*J,ut)}}else if(N!==void 0){const st=N[V];if(st!==void 0)switch(st.length){case 2:e.vertexAttrib2fv(H.location,st);break;case 3:e.vertexAttrib3fv(H.location,st);break;case 4:e.vertexAttrib4fv(H.location,st);break;default:e.vertexAttrib1fv(H.location,st)}}}}y()}function A(){R();for(const v in i){const S=i[v];for(const I in S){const L=S[I];for(const D in L)h(L[D].object),delete L[D];delete S[I]}delete i[v]}}function b(v){if(i[v.id]===void 0)return;const S=i[v.id];for(const I in S){const L=S[I];for(const D in L)h(L[D].object),delete L[D];delete S[I]}delete i[v.id]}function E(v){for(const S in i){const I=i[S];if(I[v.id]===void 0)continue;const L=I[v.id];for(const D in L)h(L[D].object),delete L[D];delete I[v.id]}}function R(){z(),a=!0,r!==s&&(r=s,c(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:z,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function DM(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function a(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];n.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<d.length;_++)n.update(g,i,d[_])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function UM(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Mi&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==as&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Di&&!R)}function l(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:A,maxSamples:b}}function NM(e){const t=this;let n=null,i=0,s=!1,r=!1;const a=new Ys,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:i,x=y*4;let M=f.clippingState||null;l.value=M,M=h(g,d,x,p);for(let A=0;A!==x;++A)M[A]=n[A];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,M=p;x!==_;++x,M+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function FM(e){let t=new WeakMap;function n(a,o){return o===iu?a.mapping=Qr:o===su&&(a.mapping=ta),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===iu||o===su)if(t.has(a)){const l=t.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new qv(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class og extends ig{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Wr=4,_p=[.125,.215,.35,.446,.526,.582],js=20,_h=new og,vp=new Z;let vh=null,yh=0,xh=0,Mh=!1;const qs=(1+Math.sqrt(5))/2,Nr=1/qs,yp=[new B(-qs,Nr,0),new B(qs,Nr,0),new B(-Nr,0,qs),new B(Nr,0,qs),new B(0,qs,-Nr),new B(0,qs,Nr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class xp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vh,yh,xh),this._renderer.xr.enabled=Mh,t.scissorTest=!1,ll(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Qr||t.mapping===ta?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:ns,format:Mi,colorSpace:Us,depthBuffer:!1},s=Mp(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kM(r)),this._blurMaterial=BM(r,t,n)}return s}_compileMaterial(t){const n=new Ce(this._lodPlanes[0],t);this._renderer.compile(n,_h)}_sceneToCubeUV(t,n,i,s){const o=new Un(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vp),h.toneMapping=As,h.autoClear=!1;const p=new oi({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new Ce(new wa,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(vp),_=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const x=this._cubeSize;ll(s,y*x,f>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===Qr||t.mapping===ta;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ll(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,_h)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yp[(s-r-1)%yp.length];this._blur(t,r-1,r,a,o)}n.autoClear=i}_blur(t,n,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ce(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*js-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):js;m>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);const f=[];let y=0;for(let E=0;E<js;++E){const R=E/_,z=Math.exp(-R*R/2);f.push(z),E===0?y+=z:E<m&&(y+=2*z)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const M=this._sizeLods[s],A=3*M*(s>x-Wr?s-x+Wr:0),b=4*(this._cubeSize-M);ll(n,A,b,3*M,2*M),l.setRenderTarget(n),l.render(u,_h)}}function kM(e){const t=[],n=[],i=[];let s=e;const r=e-Wr+1+_p.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);n.push(o);let l=1/o;a>e-Wr?l=_p[a-e+Wr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,y=new Float32Array(_*g*p),x=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let b=0;b<p;b++){const E=b%3*2/3-1,R=b>2?0:-1,z=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(z,_*g*b),x.set(d,m*g*b);const v=[b,b,b,b,b,b];M.set(v,f*g*b)}const A=new le;A.setAttribute("position",new Ot(y,_)),A.setAttribute("uv",new Ot(x,m)),A.setAttribute("faceIndex",new Ot(M,f)),t.push(A),s>Wr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Mp(e,t,n){const i=new Si(e,t,n);return i.texture.mapping=cc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ll(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function BM(e,t,n){const i=new Float32Array(js),s=new B(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Sp(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function bp(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Ad(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function OM(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===iu||l===su,h=l===Qr||l===ta;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new xp(e)),u=c?n.fromEquirectangular(o,u):n.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new xp(e)),u=c?n.fromEquirectangular(o):n.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function zM(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Dl("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function GM(e,t,n,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],e.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],e.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let x=0,M=y.length;x<M;x+=3){const A=y[x+0],b=y[x+1],E=y[x+2];d.push(A,b,b,E,E,A)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const A=x+0,b=x+1,E=x+2;d.push(A,b,b,E,E,A)}}else return;const m=new(K0(d)?eg:tg)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function HM(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){e.drawElements(i,p,r,d*a),n.update(p,i,1)}function c(d,p,g){g!==0&&(e.drawElementsInstanced(i,p,r,d*a,g),n.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];n.update(m,i,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y];for(let y=0;y<_.length;y++)n.update(f,i,_[y])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function VM(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function WM(e,t,n){const i=new WeakMap,s=new Ge;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let v=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var p=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let A=o.attributes.position.count*M,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*b*4*u),R=new J0(E,A,b,u);R.type=Di,R.needsUpdate=!0;const z=M*4;for(let S=0;S<u;S++){const I=f[S],L=y[S],D=x[S],G=A*b*4*S;for(let N=0;N<I.count;N++){const V=N*z;g===!0&&(s.fromBufferAttribute(I,N),E[G+V+0]=s.x,E[G+V+1]=s.y,E[G+V+2]=s.z,E[G+V+3]=0),_===!0&&(s.fromBufferAttribute(L,N),E[G+V+4]=s.x,E[G+V+5]=s.y,E[G+V+6]=s.z,E[G+V+7]=0),m===!0&&(s.fromBufferAttribute(D,N),E[G+V+8]=s.x,E[G+V+9]=s.y,E[G+V+10]=s.z,E[G+V+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Nt(A,b)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function XM(e,t,n,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}class lg extends vn{constructor(t,n,i,s,r,a,o,l,c,h=Yr){if(h!==Yr&&h!==na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Yr&&(i=hr),i===void 0&&h===na&&(i=ea),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=o!==void 0?o:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const cg=new vn,wp=new lg(1,1),hg=new J0,ug=new Iv,dg=new sg,Ep=[],Tp=[],Ap=new Float32Array(16),Cp=new Float32Array(9),Pp=new Float32Array(4);function Ea(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Je(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Qe(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function uc(e,t){let n=Tp[t];n===void 0&&(n=new Int32Array(t),Tp[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function YM(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function qM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2fv(this.addr,t),Qe(n,t)}}function $M(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Je(n,t))return;e.uniform3fv(this.addr,t),Qe(n,t)}}function jM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4fv(this.addr,t),Qe(n,t)}}function KM(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Qe(n,t)}else{if(Je(n,i))return;Pp.set(i),e.uniformMatrix2fv(this.addr,!1,Pp),Qe(n,i)}}function ZM(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Qe(n,t)}else{if(Je(n,i))return;Cp.set(i),e.uniformMatrix3fv(this.addr,!1,Cp),Qe(n,i)}}function JM(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Qe(n,t)}else{if(Je(n,i))return;Ap.set(i),e.uniformMatrix4fv(this.addr,!1,Ap),Qe(n,i)}}function QM(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function t3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2iv(this.addr,t),Qe(n,t)}}function e3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;e.uniform3iv(this.addr,t),Qe(n,t)}}function n3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4iv(this.addr,t),Qe(n,t)}}function i3(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function s3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2uiv(this.addr,t),Qe(n,t)}}function r3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;e.uniform3uiv(this.addr,t),Qe(n,t)}}function a3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4uiv(this.addr,t),Qe(n,t)}}function o3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(wp.compareFunction=$0,r=wp):r=cg,n.setTexture2D(t||r,s)}function l3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||ug,s)}function c3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||dg,s)}function h3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||hg,s)}function u3(e){switch(e){case 5126:return YM;case 35664:return qM;case 35665:return $M;case 35666:return jM;case 35674:return KM;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return QM;case 35667:case 35671:return t3;case 35668:case 35672:return e3;case 35669:case 35673:return n3;case 5125:return i3;case 36294:return s3;case 36295:return r3;case 36296:return a3;case 35678:case 36198:case 36298:case 36306:case 35682:return o3;case 35679:case 36299:case 36307:return l3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return h3}}function d3(e,t){e.uniform1fv(this.addr,t)}function f3(e,t){const n=Ea(t,this.size,2);e.uniform2fv(this.addr,n)}function p3(e,t){const n=Ea(t,this.size,3);e.uniform3fv(this.addr,n)}function m3(e,t){const n=Ea(t,this.size,4);e.uniform4fv(this.addr,n)}function g3(e,t){const n=Ea(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _3(e,t){const n=Ea(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function v3(e,t){const n=Ea(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function y3(e,t){e.uniform1iv(this.addr,t)}function x3(e,t){e.uniform2iv(this.addr,t)}function M3(e,t){e.uniform3iv(this.addr,t)}function S3(e,t){e.uniform4iv(this.addr,t)}function b3(e,t){e.uniform1uiv(this.addr,t)}function w3(e,t){e.uniform2uiv(this.addr,t)}function E3(e,t){e.uniform3uiv(this.addr,t)}function T3(e,t){e.uniform4uiv(this.addr,t)}function A3(e,t,n){const i=this.cache,s=t.length,r=uc(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)n.setTexture2D(t[a]||cg,r[a])}function C3(e,t,n){const i=this.cache,s=t.length,r=uc(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||ug,r[a])}function P3(e,t,n){const i=this.cache,s=t.length,r=uc(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)n.setTextureCube(t[a]||dg,r[a])}function R3(e,t,n){const i=this.cache,s=t.length,r=uc(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||hg,r[a])}function L3(e){switch(e){case 5126:return d3;case 35664:return f3;case 35665:return p3;case 35666:return m3;case 35674:return g3;case 35675:return _3;case 35676:return v3;case 5124:case 35670:return y3;case 35667:case 35671:return x3;case 35668:case 35672:return M3;case 35669:case 35673:return S3;case 5125:return b3;case 36294:return w3;case 36295:return E3;case 36296:return T3;case 35678:case 36198:case 36298:case 36306:case 35682:return A3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return R3}}class I3{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=u3(n.type)}}class D3{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=L3(n.type)}}class U3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,n[o.id],i)}}}const Sh=/(\w+)(\])?(\[|\.)?/g;function Rp(e,t){e.seq.push(t),e.map[t.id]=t}function N3(e,t,n){const i=e.name,s=i.length;for(Sh.lastIndex=0;;){const r=Sh.exec(i),a=Sh.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rp(n,c===void 0?new I3(o,e,t):new D3(o,e,t));break}else{let u=n.map[o];u===void 0&&(u=new U3(o),Rp(n,u)),n=u}}}class Ul{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(n,s),a=t.getUniformLocation(n,r.name);N3(r,a,this)}}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){const o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in n&&i.push(a)}return i}}function Lp(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const F3=37297;let k3=0;function B3(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function O3(e){const t=ce.getPrimaries(ce.workingColorSpace),n=ce.getPrimaries(e);let i;switch(t===n?i="":t===Hl&&n===Gl?i="LinearDisplayP3ToLinearSRGB":t===Gl&&n===Hl&&(i="LinearSRGBToLinearDisplayP3"),e){case Us:case hc:return[i,"LinearTransferOETF"];case ue:case bd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function Ip(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+B3(e.getShaderSource(t),a)}else return s}function z3(e,t){const n=O3(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function G3(e,t){let n;switch(t){case D0:n="Linear";break;case U0:n="Reinhard";break;case N0:n="Cineon";break;case lc:n="ACESFilmic";break;case F0:n="AgX";break;case k0:n="Neutral";break;case $_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const cl=new B;function H3(){ce.getLuminanceCoefficients(cl);const e=cl.x.toFixed(4),t=cl.y.toFixed(4),n=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function W3(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function X3(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),a=r.name;let o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function eo(e){return e!==""}function Dp(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Up(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Y3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(e){return e.replace(Y3,$3)}const q3=new Map;function $3(e,t){let n=Yt[t];if(n===void 0){const i=q3.get(t);if(i!==void 0)n=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Du(n)}const j3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(e){return e.replace(j3,K3)}function K3(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Z3(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===L0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===A_?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ki&&(t="SHADOWMAP_TYPE_VSM"),t}function J3(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Qr:case ta:t="ENVMAP_TYPE_CUBE";break;case cc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q3(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ta:t="ENVMAP_MODE_REFRACTION";break}return t}function tS(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case I0:t="ENVMAP_BLENDING_MULTIPLY";break;case Y_:t="ENVMAP_BLENDING_MIX";break;case q_:t="ENVMAP_BLENDING_ADD";break}return t}function eS(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function nS(e,t,n,i){const s=e.getContext(),r=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=Z3(n),c=J3(n),h=Q3(n),u=tS(n),d=eS(n),p=V3(n),g=W3(r),_=s.createProgram();let m,f,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(eo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(eo).join(`
`),f.length>0&&(f+=`
`)):(m=[Fp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),f=[Fp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==As?"#define TONE_MAPPING":"",n.toneMapping!==As?Yt.tonemapping_pars_fragment:"",n.toneMapping!==As?G3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,z3("linearToOutputTexel",n.outputColorSpace),H3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(eo).join(`
`)),a=Du(a),a=Dp(a,n),a=Up(a,n),o=Du(o),o=Dp(o,n),o=Up(o,n),a=Np(a),o=Np(o),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",n.glslVersion===Jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=y+m+a,M=y+f+o,A=Lp(s,s.VERTEX_SHADER,x),b=Lp(s,s.FRAGMENT_SHADER,M);s.attachShader(_,A),s.attachShader(_,b),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(S){if(e.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),L=s.getShaderInfoLog(A).trim(),D=s.getShaderInfoLog(b).trim();let G=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,A,b);else{const V=Ip(s,A,"vertex"),H=Ip(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+V+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||D==="")&&(N=!1);N&&(S.diagnostics={runnable:G,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:D,prefix:f}})}s.deleteShader(A),s.deleteShader(b),R=new Ul(s,_),z=X3(s,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let z;this.getAttributes=function(){return z===void 0&&E(this),z};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,F3)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=k3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=b,this}let iS=0;class sS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new rS(t),n.set(t,i)),i}}class rS{constructor(t){this.id=iS++,this.code=t,this.usedTimes=0}}function aS(e,t,n,i,s,r,a){const o=new Td,l=new sS,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,p=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,S,I,L,D){const G=L.fog,N=D.geometry,V=v.isMeshStandardMaterial?L.environment:null,H=(v.isMeshStandardMaterial?n:t).get(v.envMap||V),nt=H&&H.mapping===cc?H.image.height:null,st=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,vt=rt!==void 0?rt.length:0;let It=0;N.morphAttributes.position!==void 0&&(It=1),N.morphAttributes.normal!==void 0&&(It=2),N.morphAttributes.color!==void 0&&(It=3);let Y,J,ut,lt;if(st){const Pn=Li[st];Y=Pn.vertexShader,J=Pn.fragmentShader}else Y=v.vertexShader,J=v.fragmentShader,l.update(v),ut=l.getVertexShaderID(v),lt=l.getFragmentShaderID(v);const Dt=e.getRenderTarget(),gt=D.isInstancedMesh===!0,$t=D.isBatchedMesh===!0,Jt=!!v.map,Xt=!!v.matcap,U=!!H,an=!!v.aoMap,jt=!!v.lightMap,Kt=!!v.bumpMap,kt=!!v.normalMap,de=!!v.displacementMap,Bt=!!v.emissiveMap,P=!!v.metalnessMap,w=!!v.roughnessMap,W=v.anisotropy>0,j=v.clearcoat>0,it=v.dispersion>0,K=v.iridescence>0,wt=v.sheen>0,ct=v.transmission>0,yt=W&&!!v.anisotropyMap,se=j&&!!v.clearcoatMap,at=j&&!!v.clearcoatNormalMap,Mt=j&&!!v.clearcoatRoughnessMap,Ht=K&&!!v.iridescenceMap,Vt=K&&!!v.iridescenceThicknessMap,St=wt&&!!v.sheenColorMap,Qt=wt&&!!v.sheenRoughnessMap,Wt=!!v.specularMap,Se=!!v.specularColorMap,F=!!v.specularIntensityMap,pt=ct&&!!v.transmissionMap,$=ct&&!!v.thicknessMap,et=!!v.gradientMap,dt=!!v.alphaMap,mt=v.alphaTest>0,ne=!!v.alphaHash,He=!!v.extensions;let Cn=As;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Cn=e.toneMapping);const oe={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:J,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:$t,batchingColor:$t&&D._colorsTexture!==null,instancing:gt,instancingColor:gt&&D.instanceColor!==null,instancingMorph:gt&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Dt===null?e.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Us,alphaToCoverage:!!v.alphaToCoverage,map:Jt,matcap:Xt,envMap:U,envMapMode:U&&H.mapping,envMapCubeUVHeight:nt,aoMap:an,lightMap:jt,bumpMap:Kt,normalMap:kt,displacementMap:p&&de,emissiveMap:Bt,normalMapObjectSpace:kt&&v.normalMapType===Q_,normalMapTangentSpace:kt&&v.normalMapType===J_,metalnessMap:P,roughnessMap:w,anisotropy:W,anisotropyMap:yt,clearcoat:j,clearcoatMap:se,clearcoatNormalMap:at,clearcoatRoughnessMap:Mt,dispersion:it,iridescence:K,iridescenceMap:Ht,iridescenceThicknessMap:Vt,sheen:wt,sheenColorMap:St,sheenRoughnessMap:Qt,specularMap:Wt,specularColorMap:Se,specularIntensityMap:F,transmission:ct,transmissionMap:pt,thicknessMap:$,gradientMap:et,opaque:v.transparent===!1&&v.blending===nr&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:mt,alphaHash:ne,combine:v.combine,mapUv:Jt&&m(v.map.channel),aoMapUv:an&&m(v.aoMap.channel),lightMapUv:jt&&m(v.lightMap.channel),bumpMapUv:Kt&&m(v.bumpMap.channel),normalMapUv:kt&&m(v.normalMap.channel),displacementMapUv:de&&m(v.displacementMap.channel),emissiveMapUv:Bt&&m(v.emissiveMap.channel),metalnessMapUv:P&&m(v.metalnessMap.channel),roughnessMapUv:w&&m(v.roughnessMap.channel),anisotropyMapUv:yt&&m(v.anisotropyMap.channel),clearcoatMapUv:se&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:at&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&m(v.sheenRoughnessMap.channel),specularMapUv:Wt&&m(v.specularMap.channel),specularColorMapUv:Se&&m(v.specularColorMap.channel),specularIntensityMapUv:F&&m(v.specularIntensityMap.channel),transmissionMapUv:pt&&m(v.transmissionMap.channel),thicknessMapUv:$&&m(v.thicknessMap.channel),alphaMapUv:dt&&m(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(kt||W),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Jt||dt),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:It,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Cn,decodeVideoTexture:Jt&&v.map.isVideoTexture===!0&&ce.getTransfer(v.map.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nn,flipSided:v.side===Tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||$t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function y(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(x(S,v),M(S,v),S.push(e.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function x(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function M(v,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),v.push(o.mask)}function A(v){const S=_[v.type];let I;if(S){const L=Li[S];I=yo.clone(L.uniforms)}else I=v.uniforms;return I}function b(v,S){let I;for(let L=0,D=h.length;L<D;L++){const G=h[L];if(G.cacheKey===S){I=G,++I.usedTimes;break}}return I===void 0&&(I=new nS(e,S,v,r),h.push(I)),I}function E(v){if(--v.usedTimes===0){const S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function R(v){l.remove(v)}function z(){l.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:A,acquireProgram:b,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:z}}function oS(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function lS(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function kp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Bp(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u,d,p,g,_,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):n.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):n.unshift(f)}function c(u,d){n.length>1&&n.sort(u||lS),i.length>1&&i.sort(d||kp),s.length>1&&s.sort(d||kp)}function h(){for(let u=t,d=e.length;u<d;u++){const p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function cS(){let e=new WeakMap;function t(i,s){const r=e.get(i);let a;return r===void 0?(a=new Bp,e.set(i,[a])):s>=r.length?(a=new Bp,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function hS(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new B,color:new Z};break;case"SpotLight":n={position:new B,direction:new B,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new Z,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new Z,groundColor:new Z};break;case"RectAreaLight":n={color:new Z,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function uS(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let dS=0;function fS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function pS(e){const t=new hS,n=uS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const s=new B,r=new ve,a=new ve;function o(c){let h=0,u=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,y=0,x=0,M=0,A=0,b=0,E=0;c.sort(fS);for(let z=0,v=c.length;z<v;z++){const S=c[z],I=S.color,L=S.intensity,D=S.distance,G=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=I.r*L,u+=I.g*L,d+=I.b*L;else if(S.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(S.sh.coefficients[N],L);E++}else if(S.isDirectionalLight){const N=t.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const V=S.shadow,H=n.get(S);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=S.shadow.matrix,y++}i.directional[p]=N,p++}else if(S.isSpotLight){const N=t.get(S);N.position.setFromMatrixPosition(S.matrixWorld),N.color.copy(I).multiplyScalar(L),N.distance=D,N.coneCos=Math.cos(S.angle),N.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),N.decay=S.decay,i.spot[_]=N;const V=S.shadow;if(S.map&&(i.spotLightMap[A]=S.map,A++,V.updateMatrices(S),S.castShadow&&b++),i.spotLightMatrix[_]=V.matrix,S.castShadow){const H=n.get(S);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=G,M++}_++}else if(S.isRectAreaLight){const N=t.get(S);N.color.copy(I).multiplyScalar(L),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=N,m++}else if(S.isPointLight){const N=t.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),N.distance=S.distance,N.decay=S.decay,S.castShadow){const V=S.shadow,H=n.get(S);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=S.shadow.matrix,x++}i.point[g]=N,g++}else if(S.isHemisphereLight){const N=t.get(S);N.skyColor.copy(S.color).multiplyScalar(L),N.groundColor.copy(S.groundColor).multiplyScalar(L),i.hemi[f]=N,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==M||R.numSpotMaps!==A||R.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+A-b,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=M,R.numSpotMaps=A,R.numLightProbes=E,i.version=dS++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const x=c[f];if(x.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(x.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Op(e){const t=new pS(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function a(h){i.push(h)}function o(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function mS(e){let t=new WeakMap;function n(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Op(e),t.set(s,[o])):r>=a.length?(o=new Op(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}class gS extends ba{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _S extends ba{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xS(e,t,n){let i=new rg;const s=new Nt,r=new Nt,a=new Ge,o=new gS({depthPacking:Z_}),l=new _S,c={},h=n.maxTextureSize,u={[rs]:Tn,[Tn]:rs,[Nn]:Nn},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:vS,fragmentShader:yS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new le;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L0;let f=this.type;this.render=function(b,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const z=e.getRenderTarget(),v=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),I=e.state;I.setBlending(es),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=f!==Ki&&this.type===Ki,D=f===Ki&&this.type!==Ki;for(let G=0,N=b.length;G<N;G++){const V=b[G],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const nt=H.getFrameExtents();if(s.multiply(nt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,H.mapSize.y=r.y)),H.map===null||L===!0||D===!0){const rt=this.type!==Ki?{minFilter:Fn,magFilter:Fn}:{};H.map!==null&&H.map.dispose(),H.map=new Si(s.x,s.y,rt),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const st=H.getViewportCount();for(let rt=0;rt<st;rt++){const vt=H.getViewport(rt);a.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),I.viewport(a),H.updateMatrices(V,rt),i=H.getFrustum(),M(E,R,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===Ki&&y(H,R),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(z,v,S)};function y(b,E){const R=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Si(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(E,null,R,d,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(E,null,R,p,_,null)}function x(b,E,R,z){let v=null;const S=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(S!==void 0)v=S;else if(v=R.isPointLight===!0?l:o,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=v.uuid,L=E.uuid;let D=c[I];D===void 0&&(D={},c[I]=D);let G=D[L];G===void 0&&(G=v.clone(),D[L]=G,E.addEventListener("dispose",A)),v=G}if(v.visible=E.visible,v.wireframe=E.wireframe,z===Ki?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=e.properties.get(v);I.light=R}return v}function M(b,E,R,z,v){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===Ki)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const L=t.update(b),D=b.material;if(Array.isArray(D)){const G=L.groups;for(let N=0,V=G.length;N<V;N++){const H=G[N],nt=D[H.materialIndex];if(nt&&nt.visible){const st=x(b,nt,z,v);b.onBeforeShadow(e,b,E,R,L,st,H),e.renderBufferDirect(R,null,L,st,b,H),b.onAfterShadow(e,b,E,R,L,st,H)}}}else if(D.visible){const G=x(b,D,z,v);b.onBeforeShadow(e,b,E,R,L,G,null),e.renderBufferDirect(R,null,L,G,b,null),b.onAfterShadow(e,b,E,R,L,G,null)}}const I=b.children;for(let L=0,D=I.length;L<D;L++)M(I[L],E,R,z,v)}function A(b){b.target.removeEventListener("dispose",A);for(const R in c){const z=c[R],v=b.target.uuid;v in z&&(z[v].dispose(),delete z[v])}}}const MS={[Kh]:Zh,[Jh]:eu,[Qh]:nu,[Jr]:tu,[Zh]:Kh,[eu]:Jh,[nu]:Qh,[tu]:Jr};function SS(e){function t(){let F=!1;const pt=new Ge;let $=null;const et=new Ge(0,0,0,0);return{setMask:function(dt){$!==dt&&!F&&(e.colorMask(dt,dt,dt,dt),$=dt)},setLocked:function(dt){F=dt},setClear:function(dt,mt,ne,He,Cn){Cn===!0&&(dt*=He,mt*=He,ne*=He),pt.set(dt,mt,ne,He),et.equals(pt)===!1&&(e.clearColor(dt,mt,ne,He),et.copy(pt))},reset:function(){F=!1,$=null,et.set(-1,0,0,0)}}}function n(){let F=!1,pt=!1,$=null,et=null,dt=null;return{setReversed:function(mt){pt=mt},setTest:function(mt){mt?ut(e.DEPTH_TEST):lt(e.DEPTH_TEST)},setMask:function(mt){$!==mt&&!F&&(e.depthMask(mt),$=mt)},setFunc:function(mt){if(pt&&(mt=MS[mt]),et!==mt){switch(mt){case Kh:e.depthFunc(e.NEVER);break;case Zh:e.depthFunc(e.ALWAYS);break;case Jh:e.depthFunc(e.LESS);break;case Jr:e.depthFunc(e.LEQUAL);break;case Qh:e.depthFunc(e.EQUAL);break;case tu:e.depthFunc(e.GEQUAL);break;case eu:e.depthFunc(e.GREATER);break;case nu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}et=mt}},setLocked:function(mt){F=mt},setClear:function(mt){dt!==mt&&(e.clearDepth(mt),dt=mt)},reset:function(){F=!1,$=null,et=null,dt=null}}}function i(){let F=!1,pt=null,$=null,et=null,dt=null,mt=null,ne=null,He=null,Cn=null;return{setTest:function(oe){F||(oe?ut(e.STENCIL_TEST):lt(e.STENCIL_TEST))},setMask:function(oe){pt!==oe&&!F&&(e.stencilMask(oe),pt=oe)},setFunc:function(oe,Pn,Wi){($!==oe||et!==Pn||dt!==Wi)&&(e.stencilFunc(oe,Pn,Wi),$=oe,et=Pn,dt=Wi)},setOp:function(oe,Pn,Wi){(mt!==oe||ne!==Pn||He!==Wi)&&(e.stencilOp(oe,Pn,Wi),mt=oe,ne=Pn,He=Wi)},setLocked:function(oe){F=oe},setClear:function(oe){Cn!==oe&&(e.clearStencil(oe),Cn=oe)},reset:function(){F=!1,pt=null,$=null,et=null,dt=null,mt=null,ne=null,He=null,Cn=null}}}const s=new t,r=new n,a=new i,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],p=null,g=!1,_=null,m=null,f=null,y=null,x=null,M=null,A=null,b=new Z(0,0,0),E=0,R=!1,z=null,v=null,S=null,I=null,L=null;const D=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,N=0;const V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=N>=1):V.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=N>=2);let H=null,nt={};const st=e.getParameter(e.SCISSOR_BOX),rt=e.getParameter(e.VIEWPORT),vt=new Ge().fromArray(st),It=new Ge().fromArray(rt);function Y(F,pt,$,et){const dt=new Uint8Array(4),mt=e.createTexture();e.bindTexture(F,mt),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ne=0;ne<$;ne++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(pt,0,e.RGBA,1,1,et,0,e.RGBA,e.UNSIGNED_BYTE,dt):e.texImage2D(pt+ne,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,dt);return mt}const J={};J[e.TEXTURE_2D]=Y(e.TEXTURE_2D,e.TEXTURE_2D,1),J[e.TEXTURE_CUBE_MAP]=Y(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[e.TEXTURE_2D_ARRAY]=Y(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),J[e.TEXTURE_3D]=Y(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ut(e.DEPTH_TEST),r.setFunc(Jr),jt(!1),Kt($f),ut(e.CULL_FACE),U(es);function ut(F){c[F]!==!0&&(e.enable(F),c[F]=!0)}function lt(F){c[F]!==!1&&(e.disable(F),c[F]=!1)}function Dt(F,pt){return h[F]!==pt?(e.bindFramebuffer(F,pt),h[F]=pt,F===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=pt),F===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=pt),!0):!1}function gt(F,pt){let $=d,et=!1;if(F){$=u.get(pt),$===void 0&&($=[],u.set(pt,$));const dt=F.textures;if($.length!==dt.length||$[0]!==e.COLOR_ATTACHMENT0){for(let mt=0,ne=dt.length;mt<ne;mt++)$[mt]=e.COLOR_ATTACHMENT0+mt;$.length=dt.length,et=!0}}else $[0]!==e.BACK&&($[0]=e.BACK,et=!0);et&&e.drawBuffers($)}function $t(F){return p!==F?(e.useProgram(F),p=F,!0):!1}const Jt={[$s]:e.FUNC_ADD,[P_]:e.FUNC_SUBTRACT,[R_]:e.FUNC_REVERSE_SUBTRACT};Jt[L_]=e.MIN,Jt[I_]=e.MAX;const Xt={[D_]:e.ZERO,[U_]:e.ONE,[N_]:e.SRC_COLOR,[$h]:e.SRC_ALPHA,[G_]:e.SRC_ALPHA_SATURATE,[O_]:e.DST_COLOR,[k_]:e.DST_ALPHA,[F_]:e.ONE_MINUS_SRC_COLOR,[jh]:e.ONE_MINUS_SRC_ALPHA,[z_]:e.ONE_MINUS_DST_COLOR,[B_]:e.ONE_MINUS_DST_ALPHA,[H_]:e.CONSTANT_COLOR,[V_]:e.ONE_MINUS_CONSTANT_COLOR,[W_]:e.CONSTANT_ALPHA,[X_]:e.ONE_MINUS_CONSTANT_ALPHA};function U(F,pt,$,et,dt,mt,ne,He,Cn,oe){if(F===es){g===!0&&(lt(e.BLEND),g=!1);return}if(g===!1&&(ut(e.BLEND),g=!0),F!==C_){if(F!==_||oe!==R){if((m!==$s||x!==$s)&&(e.blendEquation(e.FUNC_ADD),m=$s,x=$s),oe)switch(F){case nr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case te:e.blendFunc(e.ONE,e.ONE);break;case jf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Kf:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case nr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case te:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case jf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Kf:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}f=null,y=null,M=null,A=null,b.set(0,0,0),E=0,_=F,R=oe}return}dt=dt||pt,mt=mt||$,ne=ne||et,(pt!==m||dt!==x)&&(e.blendEquationSeparate(Jt[pt],Jt[dt]),m=pt,x=dt),($!==f||et!==y||mt!==M||ne!==A)&&(e.blendFuncSeparate(Xt[$],Xt[et],Xt[mt],Xt[ne]),f=$,y=et,M=mt,A=ne),(He.equals(b)===!1||Cn!==E)&&(e.blendColor(He.r,He.g,He.b,Cn),b.copy(He),E=Cn),_=F,R=!1}function an(F,pt){F.side===Nn?lt(e.CULL_FACE):ut(e.CULL_FACE);let $=F.side===Tn;pt&&($=!$),jt($),F.blending===nr&&F.transparent===!1?U(es):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),de(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(e.SAMPLE_ALPHA_TO_COVERAGE):lt(e.SAMPLE_ALPHA_TO_COVERAGE)}function jt(F){z!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),z=F)}function Kt(F){F!==E_?(ut(e.CULL_FACE),F!==v&&(F===$f?e.cullFace(e.BACK):F===T_?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):lt(e.CULL_FACE),v=F}function kt(F){F!==S&&(G&&e.lineWidth(F),S=F)}function de(F,pt,$){F?(ut(e.POLYGON_OFFSET_FILL),(I!==pt||L!==$)&&(e.polygonOffset(pt,$),I=pt,L=$)):lt(e.POLYGON_OFFSET_FILL)}function Bt(F){F?ut(e.SCISSOR_TEST):lt(e.SCISSOR_TEST)}function P(F){F===void 0&&(F=e.TEXTURE0+D-1),H!==F&&(e.activeTexture(F),H=F)}function w(F,pt,$){$===void 0&&(H===null?$=e.TEXTURE0+D-1:$=H);let et=nt[$];et===void 0&&(et={type:void 0,texture:void 0},nt[$]=et),(et.type!==F||et.texture!==pt)&&(H!==$&&(e.activeTexture($),H=$),e.bindTexture(F,pt||J[F]),et.type=F,et.texture=pt)}function W(){const F=nt[H];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{e.compressedTexImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{e.compressedTexImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{e.texSubImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{e.texSubImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{e.texStorage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{e.texStorage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{e.texImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(){try{e.texImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(F){vt.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),vt.copy(F))}function St(F){It.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),It.copy(F))}function Qt(F,pt){let $=l.get(pt);$===void 0&&($=new WeakMap,l.set(pt,$));let et=$.get(F);et===void 0&&(et=e.getUniformBlockIndex(pt,F.name),$.set(F,et))}function Wt(F,pt){const et=l.get(pt).get(F);o.get(pt)!==et&&(e.uniformBlockBinding(pt,et,F.__bindingPointIndex),o.set(pt,et))}function Se(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},H=null,nt={},h={},u=new WeakMap,d=[],p=null,g=!1,_=null,m=null,f=null,y=null,x=null,M=null,A=null,b=new Z(0,0,0),E=0,R=!1,z=null,v=null,S=null,I=null,L=null,vt.set(0,0,e.canvas.width,e.canvas.height),It.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ut,disable:lt,bindFramebuffer:Dt,drawBuffers:gt,useProgram:$t,setBlending:U,setMaterial:an,setFlipSided:jt,setCullFace:Kt,setLineWidth:kt,setPolygonOffset:de,setScissorTest:Bt,activeTexture:P,bindTexture:w,unbindTexture:W,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:Mt,texImage3D:Ht,updateUBOMapping:Qt,uniformBlockBinding:Wt,texStorage2D:se,texStorage3D:at,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:ct,compressedTexSubImage3D:yt,scissor:Vt,viewport:St,reset:Se}}function zp(e,t,n,i){const s=bS(i);switch(n){case H0:return e*t;case W0:return e*t;case X0:return e*t*2;case yd:return e*t/s.components*s.byteLength;case xd:return e*t/s.components*s.byteLength;case Y0:return e*t*2/s.components*s.byteLength;case Md:return e*t*2/s.components*s.byteLength;case V0:return e*t*3/s.components*s.byteLength;case Mi:return e*t*4/s.components*s.byteLength;case Sd:return e*t*4/s.components*s.byteLength;case Cl:case Pl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Ll:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ou:case cu:return Math.max(e,16)*Math.max(t,8)/4;case au:case lu:return Math.max(e,8)*Math.max(t,8)/2;case hu:case uu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case du:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _u:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Mu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Su:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case bu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Eu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Il:case Au:case Cu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case q0:case Pu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ru:case Lu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function bS(e){switch(e){case as:case O0:return{byteLength:1,components:1};case _o:case z0:case ns:return{byteLength:2,components:1};case _d:case vd:return{byteLength:2,components:4};case hr:case gd:case Di:return{byteLength:4,components:1};case G0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function wS(e,t,n,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return p?new OffscreenCanvas(P,w):Wl("canvas")}function _(P,w,W){let j=1;const it=Bt(P);if((it.width>W||it.height>W)&&(j=W/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(j*it.width),wt=Math.floor(j*it.height);u===void 0&&(u=g(K,wt));const ct=w?g(K,wt):u;return ct.width=K,ct.height=wt,ct.getContext("2d").drawImage(P,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+wt+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function m(P){return P.generateMipmaps&&P.minFilter!==Fn&&P.minFilter!==vi}function f(P){e.generateMipmap(P)}function y(P,w,W,j,it=!1){if(P!==null){if(e[P]!==void 0)return e[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=w;if(w===e.RED&&(W===e.FLOAT&&(K=e.R32F),W===e.HALF_FLOAT&&(K=e.R16F),W===e.UNSIGNED_BYTE&&(K=e.R8)),w===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(K=e.R8UI),W===e.UNSIGNED_SHORT&&(K=e.R16UI),W===e.UNSIGNED_INT&&(K=e.R32UI),W===e.BYTE&&(K=e.R8I),W===e.SHORT&&(K=e.R16I),W===e.INT&&(K=e.R32I)),w===e.RG&&(W===e.FLOAT&&(K=e.RG32F),W===e.HALF_FLOAT&&(K=e.RG16F),W===e.UNSIGNED_BYTE&&(K=e.RG8)),w===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(K=e.RG8UI),W===e.UNSIGNED_SHORT&&(K=e.RG16UI),W===e.UNSIGNED_INT&&(K=e.RG32UI),W===e.BYTE&&(K=e.RG8I),W===e.SHORT&&(K=e.RG16I),W===e.INT&&(K=e.RG32I)),w===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(K=e.RGB8UI),W===e.UNSIGNED_SHORT&&(K=e.RGB16UI),W===e.UNSIGNED_INT&&(K=e.RGB32UI),W===e.BYTE&&(K=e.RGB8I),W===e.SHORT&&(K=e.RGB16I),W===e.INT&&(K=e.RGB32I)),w===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),W===e.UNSIGNED_INT&&(K=e.RGBA32UI),W===e.BYTE&&(K=e.RGBA8I),W===e.SHORT&&(K=e.RGBA16I),W===e.INT&&(K=e.RGBA32I)),w===e.RGB&&W===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),w===e.RGBA){const wt=it?zl:ce.getTransfer(j);W===e.FLOAT&&(K=e.RGBA32F),W===e.HALF_FLOAT&&(K=e.RGBA16F),W===e.UNSIGNED_BYTE&&(K=wt===be?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(P,w){let W;return P?w===null||w===hr||w===ea?W=e.DEPTH24_STENCIL8:w===Di?W=e.DEPTH32F_STENCIL8:w===_o&&(W=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hr||w===ea?W=e.DEPTH_COMPONENT24:w===Di?W=e.DEPTH_COMPONENT32F:w===_o&&(W=e.DEPTH_COMPONENT16),W}function M(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Fn&&P.minFilter!==vi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){const w=P.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&h.delete(w)}function b(P){const w=P.target;w.removeEventListener("dispose",b),z(w)}function E(P){const w=i.get(P);if(w.__webglInit===void 0)return;const W=P.source,j=d.get(W);if(j){const it=j[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&R(P),Object.keys(j).length===0&&d.delete(W)}i.remove(P)}function R(P){const w=i.get(P);e.deleteTexture(w.__webglTexture);const W=P.source,j=d.get(W);delete j[w.__cacheKey],a.memory.textures--}function z(P){const w=i.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let it=0;it<w.__webglFramebuffer[j].length;it++)e.deleteFramebuffer(w.__webglFramebuffer[j][it]);else e.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)e.deleteFramebuffer(w.__webglFramebuffer[j]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const W=P.textures;for(let j=0,it=W.length;j<it;j++){const K=i.get(W[j]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(W[j])}i.remove(P)}let v=0;function S(){v=0}function I(){const P=v;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),v+=1,P}function L(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function D(P,w){const W=i.get(P);if(P.isVideoTexture&&kt(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{It(W,P,w);return}}n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+w)}function G(P,w){const W=i.get(P);if(P.version>0&&W.__version!==P.version){It(W,P,w);return}n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+w)}function N(P,w){const W=i.get(P);if(P.version>0&&W.__version!==P.version){It(W,P,w);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+w)}function V(P,w){const W=i.get(P);if(P.version>0&&W.__version!==P.version){Y(W,P,w);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+w)}const H={[Ol]:e.REPEAT,[Zs]:e.CLAMP_TO_EDGE,[ru]:e.MIRRORED_REPEAT},nt={[Fn]:e.NEAREST,[j_]:e.NEAREST_MIPMAP_NEAREST,[Vo]:e.NEAREST_MIPMAP_LINEAR,[vi]:e.LINEAR,[jc]:e.LINEAR_MIPMAP_NEAREST,[Js]:e.LINEAR_MIPMAP_LINEAR},st={[tv]:e.NEVER,[av]:e.ALWAYS,[ev]:e.LESS,[$0]:e.LEQUAL,[nv]:e.EQUAL,[rv]:e.GEQUAL,[iv]:e.GREATER,[sv]:e.NOTEQUAL};function rt(P,w){if(w.type===Di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===vi||w.magFilter===jc||w.magFilter===Vo||w.magFilter===Js||w.minFilter===vi||w.minFilter===jc||w.minFilter===Vo||w.minFilter===Js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,H[w.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,H[w.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,H[w.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,nt[w.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,st[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fn||w.minFilter!==Vo&&w.minFilter!==Js||w.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function vt(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));const j=w.source;let it=d.get(j);it===void 0&&(it={},d.set(j,it));const K=L(w);if(K!==P.__cacheKey){it[K]===void 0&&(it[K]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[K].usedTimes++;const wt=it[P.__cacheKey];wt!==void 0&&(it[P.__cacheKey].usedTimes--,wt.usedTimes===0&&R(w)),P.__cacheKey=K,P.__webglTexture=it[K].texture}return W}function It(P,w,W){let j=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=e.TEXTURE_3D);const it=vt(P,w),K=w.source;n.bindTexture(j,P.__webglTexture,e.TEXTURE0+W);const wt=i.get(K);if(K.version!==wt.__version||it===!0){n.activeTexture(e.TEXTURE0+W);const ct=ce.getPrimaries(ce.workingColorSpace),yt=w.colorSpace===ws?null:ce.getPrimaries(w.colorSpace),se=w.colorSpace===ws||ct===yt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let at=_(w.image,!1,s.maxTextureSize);at=de(w,at);const Mt=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type);let Vt=y(w.internalFormat,Mt,Ht,w.colorSpace,w.isVideoTexture);rt(j,w);let St;const Qt=w.mipmaps,Wt=w.isVideoTexture!==!0,Se=wt.__version===void 0||it===!0,F=K.dataReady,pt=M(w,at);if(w.isDepthTexture)Vt=x(w.format===na,w.type),Se&&(Wt?n.texStorage2D(e.TEXTURE_2D,1,Vt,at.width,at.height):n.texImage2D(e.TEXTURE_2D,0,Vt,at.width,at.height,0,Mt,Ht,null));else if(w.isDataTexture)if(Qt.length>0){Wt&&Se&&n.texStorage2D(e.TEXTURE_2D,pt,Vt,Qt[0].width,Qt[0].height);for(let $=0,et=Qt.length;$<et;$++)St=Qt[$],Wt?F&&n.texSubImage2D(e.TEXTURE_2D,$,0,0,St.width,St.height,Mt,Ht,St.data):n.texImage2D(e.TEXTURE_2D,$,Vt,St.width,St.height,0,Mt,Ht,St.data);w.generateMipmaps=!1}else Wt?(Se&&n.texStorage2D(e.TEXTURE_2D,pt,Vt,at.width,at.height),F&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,at.width,at.height,Mt,Ht,at.data)):n.texImage2D(e.TEXTURE_2D,0,Vt,at.width,at.height,0,Mt,Ht,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Wt&&Se&&n.texStorage3D(e.TEXTURE_2D_ARRAY,pt,Vt,Qt[0].width,Qt[0].height,at.depth);for(let $=0,et=Qt.length;$<et;$++)if(St=Qt[$],w.format!==Mi)if(Mt!==null)if(Wt){if(F)if(w.layerUpdates.size>0){const dt=zp(St.width,St.height,w.format,w.type);for(const mt of w.layerUpdates){const ne=St.data.subarray(mt*dt/St.data.BYTES_PER_ELEMENT,(mt+1)*dt/St.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,mt,St.width,St.height,1,Mt,ne,0,0)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,at.depth,Mt,St.data,0,0)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,$,Vt,St.width,St.height,at.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?F&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,at.depth,Mt,Ht,St.data):n.texImage3D(e.TEXTURE_2D_ARRAY,$,Vt,St.width,St.height,at.depth,0,Mt,Ht,St.data)}else{Wt&&Se&&n.texStorage2D(e.TEXTURE_2D,pt,Vt,Qt[0].width,Qt[0].height);for(let $=0,et=Qt.length;$<et;$++)St=Qt[$],w.format!==Mi?Mt!==null?Wt?F&&n.compressedTexSubImage2D(e.TEXTURE_2D,$,0,0,St.width,St.height,Mt,St.data):n.compressedTexImage2D(e.TEXTURE_2D,$,Vt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?F&&n.texSubImage2D(e.TEXTURE_2D,$,0,0,St.width,St.height,Mt,Ht,St.data):n.texImage2D(e.TEXTURE_2D,$,Vt,St.width,St.height,0,Mt,Ht,St.data)}else if(w.isDataArrayTexture)if(Wt){if(Se&&n.texStorage3D(e.TEXTURE_2D_ARRAY,pt,Vt,at.width,at.height,at.depth),F)if(w.layerUpdates.size>0){const $=zp(at.width,at.height,w.format,w.type);for(const et of w.layerUpdates){const dt=at.data.subarray(et*$/at.data.BYTES_PER_ELEMENT,(et+1)*$/at.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,Mt,Ht,dt)}w.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,Ht,at.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Vt,at.width,at.height,at.depth,0,Mt,Ht,at.data);else if(w.isData3DTexture)Wt?(Se&&n.texStorage3D(e.TEXTURE_3D,pt,Vt,at.width,at.height,at.depth),F&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,Ht,at.data)):n.texImage3D(e.TEXTURE_3D,0,Vt,at.width,at.height,at.depth,0,Mt,Ht,at.data);else if(w.isFramebufferTexture){if(Se)if(Wt)n.texStorage2D(e.TEXTURE_2D,pt,Vt,at.width,at.height);else{let $=at.width,et=at.height;for(let dt=0;dt<pt;dt++)n.texImage2D(e.TEXTURE_2D,dt,Vt,$,et,0,Mt,Ht,null),$>>=1,et>>=1}}else if(Qt.length>0){if(Wt&&Se){const $=Bt(Qt[0]);n.texStorage2D(e.TEXTURE_2D,pt,Vt,$.width,$.height)}for(let $=0,et=Qt.length;$<et;$++)St=Qt[$],Wt?F&&n.texSubImage2D(e.TEXTURE_2D,$,0,0,Mt,Ht,St):n.texImage2D(e.TEXTURE_2D,$,Vt,Mt,Ht,St);w.generateMipmaps=!1}else if(Wt){if(Se){const $=Bt(at);n.texStorage2D(e.TEXTURE_2D,pt,Vt,$.width,$.height)}F&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Mt,Ht,at)}else n.texImage2D(e.TEXTURE_2D,0,Vt,Mt,Ht,at);m(w)&&f(j),wt.__version=K.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Y(P,w,W){if(w.image.length!==6)return;const j=vt(P,w),it=w.source;n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+W);const K=i.get(it);if(it.version!==K.__version||j===!0){n.activeTexture(e.TEXTURE0+W);const wt=ce.getPrimaries(ce.workingColorSpace),ct=w.colorSpace===ws?null:ce.getPrimaries(w.colorSpace),yt=w.colorSpace===ws||wt===ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const se=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,Mt=[];for(let et=0;et<6;et++)!se&&!at?Mt[et]=_(w.image[et],!0,s.maxCubemapSize):Mt[et]=at?w.image[et].image:w.image[et],Mt[et]=de(w,Mt[et]);const Ht=Mt[0],Vt=r.convert(w.format,w.colorSpace),St=r.convert(w.type),Qt=y(w.internalFormat,Vt,St,w.colorSpace),Wt=w.isVideoTexture!==!0,Se=K.__version===void 0||j===!0,F=it.dataReady;let pt=M(w,Ht);rt(e.TEXTURE_CUBE_MAP,w);let $;if(se){Wt&&Se&&n.texStorage2D(e.TEXTURE_CUBE_MAP,pt,Qt,Ht.width,Ht.height);for(let et=0;et<6;et++){$=Mt[et].mipmaps;for(let dt=0;dt<$.length;dt++){const mt=$[dt];w.format!==Mi?Vt!==null?Wt?F&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,mt.width,mt.height,Vt,mt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,Qt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,mt.width,mt.height,Vt,St,mt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,Qt,mt.width,mt.height,0,Vt,St,mt.data)}}}else{if($=w.mipmaps,Wt&&Se){$.length>0&&pt++;const et=Bt(Mt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,pt,Qt,et.width,et.height)}for(let et=0;et<6;et++)if(at){Wt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt[et].width,Mt[et].height,Vt,St,Mt[et].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,Mt[et].width,Mt[et].height,0,Vt,St,Mt[et].data);for(let dt=0;dt<$.length;dt++){const ne=$[dt].image[et].image;Wt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,ne.width,ne.height,Vt,St,ne.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,Qt,ne.width,ne.height,0,Vt,St,ne.data)}}else{Wt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Vt,St,Mt[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,Vt,St,Mt[et]);for(let dt=0;dt<$.length;dt++){const mt=$[dt];Wt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Vt,St,mt.image[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,Qt,Vt,St,mt.image[et])}}}m(w)&&f(e.TEXTURE_CUBE_MAP),K.__version=it.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function J(P,w,W,j,it,K){const wt=r.convert(W.format,W.colorSpace),ct=r.convert(W.type),yt=y(W.internalFormat,wt,ct,W.colorSpace);if(!i.get(w).__hasExternalTextures){const at=Math.max(1,w.width>>K),Mt=Math.max(1,w.height>>K);it===e.TEXTURE_3D||it===e.TEXTURE_2D_ARRAY?n.texImage3D(it,K,yt,at,Mt,w.depth,0,wt,ct,null):n.texImage2D(it,K,yt,at,Mt,0,wt,ct,null)}n.bindFramebuffer(e.FRAMEBUFFER,P),Kt(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,it,i.get(W).__webglTexture,0,jt(w)):(it===e.TEXTURE_2D||it>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,it,i.get(W).__webglTexture,K),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ut(P,w,W){if(e.bindRenderbuffer(e.RENDERBUFFER,P),w.depthBuffer){const j=w.depthTexture,it=j&&j.isDepthTexture?j.type:null,K=x(w.stencilBuffer,it),wt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=jt(w);Kt(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct,K,w.width,w.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct,K,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,K,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,wt,e.RENDERBUFFER,P)}else{const j=w.textures;for(let it=0;it<j.length;it++){const K=j[it],wt=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),yt=y(K.internalFormat,wt,ct,K.colorSpace),se=jt(w);W&&Kt(w)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,se,yt,w.width,w.height):Kt(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se,yt,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,yt,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function lt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);const j=i.get(w.depthTexture).__webglTexture,it=jt(w);if(w.depthTexture.format===Yr)Kt(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,it):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(w.depthTexture.format===na)Kt(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,it):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Dt(P){const w=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=j}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");lt(w.__webglFramebuffer,P)}else if(W){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=e.createRenderbuffer(),ut(w.__webglDepthbuffer[j],P,!1);else{const it=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,K)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),ut(w.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,it),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,it)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function gt(P,w,W){const j=i.get(P);w!==void 0&&J(j.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&Dt(P)}function $t(P){const w=P.texture,W=i.get(P),j=i.get(w);P.addEventListener("dispose",b);const it=P.textures,K=P.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=w.version,a.memory.textures++),K){W.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[ct]=[];for(let yt=0;yt<w.mipmaps.length;yt++)W.__webglFramebuffer[ct][yt]=e.createFramebuffer()}else W.__webglFramebuffer[ct]=e.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ct=0;ct<w.mipmaps.length;ct++)W.__webglFramebuffer[ct]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(wt)for(let ct=0,yt=it.length;ct<yt;ct++){const se=i.get(it[ct]);se.__webglTexture===void 0&&(se.__webglTexture=e.createTexture(),a.memory.textures++)}if(P.samples>0&&Kt(P)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ct=0;ct<it.length;ct++){const yt=it[ct];W.__webglColorRenderbuffer[ct]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[ct]);const se=r.convert(yt.format,yt.colorSpace),at=r.convert(yt.type),Mt=y(yt.internalFormat,se,at,yt.colorSpace,P.isXRRenderTarget===!0),Ht=jt(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ht,Mt,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,W.__webglColorRenderbuffer[ct])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),ut(W.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),rt(e.TEXTURE_CUBE_MAP,w);for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0)for(let yt=0;yt<w.mipmaps.length;yt++)J(W.__webglFramebuffer[ct][yt],P,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,yt);else J(W.__webglFramebuffer[ct],P,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(w)&&f(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(wt){for(let ct=0,yt=it.length;ct<yt;ct++){const se=it[ct],at=i.get(se);n.bindTexture(e.TEXTURE_2D,at.__webglTexture),rt(e.TEXTURE_2D,se),J(W.__webglFramebuffer,P,se,e.COLOR_ATTACHMENT0+ct,e.TEXTURE_2D,0),m(se)&&f(e.TEXTURE_2D)}n.unbindTexture()}else{let ct=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ct,j.__webglTexture),rt(ct,w),w.mipmaps&&w.mipmaps.length>0)for(let yt=0;yt<w.mipmaps.length;yt++)J(W.__webglFramebuffer[yt],P,w,e.COLOR_ATTACHMENT0,ct,yt);else J(W.__webglFramebuffer,P,w,e.COLOR_ATTACHMENT0,ct,0);m(w)&&f(ct),n.unbindTexture()}P.depthBuffer&&Dt(P)}function Jt(P){const w=P.textures;for(let W=0,j=w.length;W<j;W++){const it=w[W];if(m(it)){const K=P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,wt=i.get(it).__webglTexture;n.bindTexture(K,wt),f(K),n.unbindTexture()}}}const Xt=[],U=[];function an(P){if(P.samples>0){if(Kt(P)===!1){const w=P.textures,W=P.width,j=P.height;let it=e.COLOR_BUFFER_BIT;const K=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wt=i.get(P),ct=w.length>1;if(ct)for(let yt=0;yt<w.length;yt++)n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+yt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+yt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let yt=0;yt<w.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=e.STENCIL_BUFFER_BIT)),ct){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,wt.__webglColorRenderbuffer[yt]);const se=i.get(w[yt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,se,0)}e.blitFramebuffer(0,0,W,j,0,0,W,j,it,e.NEAREST),l===!0&&(Xt.length=0,U.length=0,Xt.push(e.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Xt.push(K),U.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,U)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Xt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ct)for(let yt=0;yt<w.length;yt++){n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+yt,e.RENDERBUFFER,wt.__webglColorRenderbuffer[yt]);const se=i.get(w[yt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+yt,e.TEXTURE_2D,se,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function jt(P){return Math.min(s.maxSamples,P.samples)}function Kt(P){const w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function kt(P){const w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function de(P,w){const W=P.colorSpace,j=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Us&&W!==ws&&(ce.getTransfer(W)===be?(j!==Mi||it!==as)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=S,this.setTexture2D=D,this.setTexture2DArray=G,this.setTexture3D=N,this.setTextureCube=V,this.rebindTextures=gt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Kt}function ES(e,t){function n(i,s=ws){let r;const a=ce.getTransfer(s);if(i===as)return e.UNSIGNED_BYTE;if(i===_d)return e.UNSIGNED_SHORT_4_4_4_4;if(i===vd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===G0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===O0)return e.BYTE;if(i===z0)return e.SHORT;if(i===_o)return e.UNSIGNED_SHORT;if(i===gd)return e.INT;if(i===hr)return e.UNSIGNED_INT;if(i===Di)return e.FLOAT;if(i===ns)return e.HALF_FLOAT;if(i===H0)return e.ALPHA;if(i===V0)return e.RGB;if(i===Mi)return e.RGBA;if(i===W0)return e.LUMINANCE;if(i===X0)return e.LUMINANCE_ALPHA;if(i===Yr)return e.DEPTH_COMPONENT;if(i===na)return e.DEPTH_STENCIL;if(i===yd)return e.RED;if(i===xd)return e.RED_INTEGER;if(i===Y0)return e.RG;if(i===Md)return e.RG_INTEGER;if(i===Sd)return e.RGBA_INTEGER;if(i===Cl||i===Pl||i===Rl||i===Ll)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===ou||i===lu||i===cu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ou)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hu||i===uu||i===du)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hu||i===uu)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===du)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fu||i===pu||i===mu||i===gu||i===_u||i===vu||i===yu||i===xu||i===Mu||i===Su||i===bu||i===wu||i===Eu||i===Tu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_u)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Su)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tu)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Il||i===Au||i===Cu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Il)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===q0||i===Pu||i===Ru||i===Lu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}class TS extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class mn extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const AS={type:"move"};class bh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=n.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(AS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const CS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class RS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const s=new vn,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new ke({vertexShader:CS,fragmentShader:PS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ce(new ir(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LS extends Ma{constructor(t,n){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=new RS,m=n.getContextAttributes();let f=null,y=null;const x=[],M=[],A=new Nt;let b=null;const E=new Un;E.layers.enable(1),E.viewport=new Ge;const R=new Un;R.layers.enable(2),R.viewport=new Ge;const z=[E,R],v=new TS;v.layers.enable(1),v.layers.enable(2);let S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=x[Y];return J===void 0&&(J=new bh,x[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=x[Y];return J===void 0&&(J=new bh,x[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=x[Y];return J===void 0&&(J=new bh,x[Y]=J),J.getHandSpace()};function L(Y){const J=M.indexOf(Y.inputSource);if(J===-1)return;const ut=x[J];ut!==void 0&&(ut.update(Y.inputSource,Y.frame,c||a),ut.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<x.length;Y++){const J=M[Y];J!==null&&(M[Y]=null,x[Y].disconnect(J))}S=null,I=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,y=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await n.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,J),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Si(p.framebufferWidth,p.framebufferHeight,{format:Mi,type:as,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,ut=null,lt=null;m.depth&&(lt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=m.stencil?na:Yr,ut=m.stencil?ea:hr);const Dt={colorFormat:n.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Si(d.textureWidth,d.textureHeight,{format:Mi,type:as,depthTexture:new lg(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(Y){for(let J=0;J<Y.removed.length;J++){const ut=Y.removed[J],lt=M.indexOf(ut);lt>=0&&(M[lt]=null,x[lt].disconnect(ut))}for(let J=0;J<Y.added.length;J++){const ut=Y.added[J];let lt=M.indexOf(ut);if(lt===-1){for(let gt=0;gt<x.length;gt++)if(gt>=M.length){M.push(ut),lt=gt;break}else if(M[gt]===null){M[gt]=ut,lt=gt;break}if(lt===-1)break}const Dt=x[lt];Dt&&Dt.connect(ut)}}const N=new B,V=new B;function H(Y,J,ut){N.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(ut.matrixWorld);const lt=N.distanceTo(V),Dt=J.projectionMatrix.elements,gt=ut.projectionMatrix.elements,$t=Dt[14]/(Dt[10]-1),Jt=Dt[14]/(Dt[10]+1),Xt=(Dt[9]+1)/Dt[5],U=(Dt[9]-1)/Dt[5],an=(Dt[8]-1)/Dt[0],jt=(gt[8]+1)/gt[0],Kt=$t*an,kt=$t*jt,de=lt/(-an+jt),Bt=de*-an;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Bt),Y.translateZ(de),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Dt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const P=$t+de,w=Jt+de,W=Kt-Bt,j=kt+(lt-Bt),it=Xt*Jt/w*P,K=U*Jt/w*P;Y.projectionMatrix.makePerspective(W,j,it,K,P,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function nt(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,ut=Y.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),v.near=R.near=E.near=J,v.far=R.far=E.far=ut,(S!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,I=v.far);const lt=Y.parent,Dt=v.cameras;nt(v,lt);for(let gt=0;gt<Dt.length;gt++)nt(Dt[gt],lt);Dt.length===2?H(v,E,R):v.projectionMatrix.copy(E.projectionMatrix),st(Y,v,lt)};function st(Y,J,ut){ut===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ut.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=vo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let rt=null;function vt(Y,J){if(h=J.getViewerPose(c||a),g=J,h!==null){const ut=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let lt=!1;ut.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let gt=0;gt<ut.length;gt++){const $t=ut[gt];let Jt=null;if(p!==null)Jt=p.getViewport($t);else{const U=u.getViewSubImage(d,$t);Jt=U.viewport,gt===0&&(t.setRenderTargetTextures(y,U.colorTexture,d.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(y))}let Xt=z[gt];Xt===void 0&&(Xt=new Un,Xt.layers.enable(gt),Xt.viewport=new Ge,z[gt]=Xt),Xt.matrix.fromArray($t.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray($t.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),gt===0&&(v.matrix.copy(Xt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(Xt)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const gt=u.getDepthInformation(ut[0]);gt&&gt.isValid&&gt.texture&&_.init(t,gt,s.renderState)}}for(let ut=0;ut<x.length;ut++){const lt=M[ut],Dt=x[ut];lt!==null&&Dt!==void 0&&Dt.update(lt,J,c||a)}rt&&rt(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const It=new ag;It.setAnimationLoop(vt),this.setAnimationLoop=function(Y){rt=Y},this.dispose=function(){}}}const Vs=new wi,IS=new ve;function DS(e,t){function n(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,ng(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,x,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),x=y.envMap,M=y.envMapRotation;x&&(m.envMap.value=x,Vs.copy(M),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(IS.makeRotationFromEuler(Vs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=x*.5,f.map&&(m.map.value=f.map,n(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Tn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function US(e,t,n,i){let s={},r={},a=[];const o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const M=x.program;i.uniformBlockBinding(y,M)}function c(y,x){let M=s[y.id];M===void 0&&(g(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));const A=x.program;i.updateUBOMapping(y,A);const b=t.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function h(y){const x=u();y.__bindingPointIndex=x;const M=e.createBuffer(),A=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,A,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,M),M}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],M=y.uniforms,A=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let b=0,E=M.length;b<E;b++){const R=Array.isArray(M[b])?M[b]:[M[b]];for(let z=0,v=R.length;z<v;z++){const S=R[z];if(p(S,b,z,A)===!0){const I=S.__offset,L=Array.isArray(S.value)?S.value:[S.value];let D=0;for(let G=0;G<L.length;G++){const N=L[G],V=_(N);typeof N=="number"||typeof N=="boolean"?(S.__data[0]=N,e.bufferSubData(e.UNIFORM_BUFFER,I+D,S.__data)):N.isMatrix3?(S.__data[0]=N.elements[0],S.__data[1]=N.elements[1],S.__data[2]=N.elements[2],S.__data[3]=0,S.__data[4]=N.elements[3],S.__data[5]=N.elements[4],S.__data[6]=N.elements[5],S.__data[7]=0,S.__data[8]=N.elements[6],S.__data[9]=N.elements[7],S.__data[10]=N.elements[8],S.__data[11]=0):(N.toArray(S.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,I,S.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(y,x,M,A){const b=y.value,E=x+"_"+M;if(A[E]===void 0)return typeof b=="number"||typeof b=="boolean"?A[E]=b:A[E]=b.clone(),!0;{const R=A[E];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return A[E]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(y){const x=y.uniforms;let M=0;const A=16;for(let E=0,R=x.length;E<R;E++){const z=Array.isArray(x[E])?x[E]:[x[E]];for(let v=0,S=z.length;v<S;v++){const I=z[v],L=Array.isArray(I.value)?I.value:[I.value];for(let D=0,G=L.length;D<G;D++){const N=L[D],V=_(N),H=M%A,nt=H%V.boundary,st=H+nt;M+=nt,st!==0&&A-st<V.storage&&(M+=A-st),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=V.storage}}}const b=M%A;return b>0&&(M+=A-b),y.__size=M,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(const y in s)e.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class fg{constructor(t={}){const{canvas:n=bv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const f=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this.toneMapping=As,this.toneMappingExposure=1;const x=this;let M=!1,A=0,b=0,E=null,R=-1,z=null;const v=new Ge,S=new Ge;let I=null;const L=new Z(0);let D=0,G=n.width,N=n.height,V=1,H=null,nt=null;const st=new Ge(0,0,G,N),rt=new Ge(0,0,G,N);let vt=!1;const It=new rg;let Y=!1,J=!1;const ut=new ve,lt=new ve,Dt=new B,gt=new Ge,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Xt(){return E===null?V:1}let U=i;function an(C,k){return n.getContext(C,k)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${md}`),n.addEventListener("webglcontextlost",et,!1),n.addEventListener("webglcontextrestored",dt,!1),n.addEventListener("webglcontextcreationerror",mt,!1),U===null){const k="webgl2";if(U=an(k,C),U===null)throw an(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let jt,Kt,kt,de,Bt,P,w,W,j,it,K,wt,ct,yt,se,at,Mt,Ht,Vt,St,Qt,Wt,Se,F;function pt(){jt=new zM(U),jt.init(),Wt=new ES(U,jt),Kt=new UM(U,jt,t,Wt),kt=new SS(U),Kt.reverseDepthBuffer&&kt.buffers.depth.setReversed(!0),de=new VM(U),Bt=new oS,P=new wS(U,jt,kt,Bt,Kt,Wt,de),w=new FM(x),W=new OM(x),j=new Kv(U),Se=new IM(U,j),it=new GM(U,j,de,Se),K=new XM(U,it,j,de),Vt=new WM(U,Kt,P),at=new NM(Bt),wt=new aS(x,w,W,jt,Kt,Se,at),ct=new DS(x,Bt),yt=new cS,se=new mS(jt),Ht=new LM(x,w,W,kt,K,d,l),Mt=new xS(x,K,Kt),F=new US(U,de,Kt,kt),St=new DM(U,jt,de),Qt=new HM(U,jt,de),de.programs=wt.programs,x.capabilities=Kt,x.extensions=jt,x.properties=Bt,x.renderLists=yt,x.shadowMap=Mt,x.state=kt,x.info=de}pt();const $=new LS(x,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(G,N,!1))},this.getSize=function(C){return C.set(G,N)},this.setSize=function(C,k,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,N=k,n.width=Math.floor(C*V),n.height=Math.floor(k*V),X===!0&&(n.style.width=C+"px",n.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(G*V,N*V).floor()},this.setDrawingBufferSize=function(C,k,X){G=C,N=k,V=X,n.width=Math.floor(C*X),n.height=Math.floor(k*X),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(v)},this.getViewport=function(C){return C.copy(st)},this.setViewport=function(C,k,X,q){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,k,X,q),kt.viewport(v.copy(st).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(rt)},this.setScissor=function(C,k,X,q){C.isVector4?rt.set(C.x,C.y,C.z,C.w):rt.set(C,k,X,q),kt.scissor(S.copy(rt).multiplyScalar(V).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(C){kt.setScissorTest(vt=C)},this.setOpaqueSort=function(C){H=C},this.setTransparentSort=function(C){nt=C},this.getClearColor=function(C){return C.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(C=!0,k=!0,X=!0){let q=0;if(C){let O=!1;if(E!==null){const ot=E.texture.format;O=ot===Sd||ot===Md||ot===xd}if(O){const ot=E.texture.type,ft=ot===as||ot===hr||ot===_o||ot===ea||ot===_d||ot===vd,bt=Ht.getClearColor(),Et=Ht.getClearAlpha(),zt=bt.r,Gt=bt.g,Pt=bt.b;ft?(p[0]=zt,p[1]=Gt,p[2]=Pt,p[3]=Et,U.clearBufferuiv(U.COLOR,0,p)):(g[0]=zt,g[1]=Gt,g[2]=Pt,g[3]=Et,U.clearBufferiv(U.COLOR,0,g))}else q|=U.COLOR_BUFFER_BIT}k&&(q|=U.DEPTH_BUFFER_BIT,U.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",et,!1),n.removeEventListener("webglcontextrestored",dt,!1),n.removeEventListener("webglcontextcreationerror",mt,!1),yt.dispose(),se.dispose(),Bt.dispose(),w.dispose(),W.dispose(),K.dispose(),Se.dispose(),F.dispose(),wt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Bf),$.removeEventListener("sessionend",Of),ks.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const C=de.autoReset,k=Mt.enabled,X=Mt.autoUpdate,q=Mt.needsUpdate,O=Mt.type;pt(),de.autoReset=C,Mt.enabled=k,Mt.autoUpdate=X,Mt.needsUpdate=q,Mt.type=O}function mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ne(C){const k=C.target;k.removeEventListener("dispose",ne),He(k)}function He(C){Cn(C),Bt.remove(C)}function Cn(C){const k=Bt.get(C).programs;k!==void 0&&(k.forEach(function(X){wt.releaseProgram(X)}),C.isShaderMaterial&&wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,X,q,O,ot){k===null&&(k=$t);const ft=O.isMesh&&O.matrixWorld.determinant()<0,bt=h_(C,k,X,q,O);kt.setMaterial(q,ft);let Et=X.index,zt=1;if(q.wireframe===!0){if(Et=it.getWireframeAttribute(X),Et===void 0)return;zt=2}const Gt=X.drawRange,Pt=X.attributes.position;let me=Gt.start*zt,we=(Gt.start+Gt.count)*zt;ot!==null&&(me=Math.max(me,ot.start*zt),we=Math.min(we,(ot.start+ot.count)*zt)),Et!==null?(me=Math.max(me,0),we=Math.min(we,Et.count)):Pt!=null&&(me=Math.max(me,0),we=Math.min(we,Pt.count));const Ue=we-me;if(Ue<0||Ue===1/0)return;Se.setup(O,q,bt,X,Et);let Bn,fe=St;if(Et!==null&&(Bn=j.get(Et),fe=Qt,fe.setIndex(Bn)),O.isMesh)q.wireframe===!0?(kt.setLineWidth(q.wireframeLinewidth*Xt()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(O.isLine){let Rt=q.linewidth;Rt===void 0&&(Rt=1),kt.setLineWidth(Rt*Xt()),O.isLineSegments?fe.setMode(U.LINES):O.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else O.isPoints?fe.setMode(U.POINTS):O.isSprite&&fe.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)fe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))fe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Rt=O._multiDrawStarts,on=O._multiDrawCounts,pe=O._multiDrawCount,di=Et?j.get(Et).bytesPerElement:1,xr=Bt.get(q).currentProgram.getUniforms();for(let On=0;On<pe;On++)xr.setValue(U,"_gl_DrawID",On),fe.render(Rt[On]/di,on[On])}else if(O.isInstancedMesh)fe.renderInstances(me,Ue,O.count);else if(X.isInstancedBufferGeometry){const Rt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,on=Math.min(X.instanceCount,Rt);fe.renderInstances(me,Ue,on)}else fe.render(me,Ue)};function oe(C,k,X){C.transparent===!0&&C.side===Nn&&C.forceSinglePass===!1?(C.side=Tn,C.needsUpdate=!0,Ho(C,k,X),C.side=rs,C.needsUpdate=!0,Ho(C,k,X),C.side=Nn):Ho(C,k,X)}this.compile=function(C,k,X=null){X===null&&(X=C),m=se.get(X),m.init(k),y.push(m),X.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),C!==X&&C.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const q=new Set;return C.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ot=O.material;if(ot)if(Array.isArray(ot))for(let ft=0;ft<ot.length;ft++){const bt=ot[ft];oe(bt,X,O),q.add(bt)}else oe(ot,X,O),q.add(ot)}),y.pop(),m=null,q},this.compileAsync=function(C,k,X=null){const q=this.compile(C,k,X);return new Promise(O=>{function ot(){if(q.forEach(function(ft){Bt.get(ft).currentProgram.isReady()&&q.delete(ft)}),q.size===0){O(C);return}setTimeout(ot,10)}jt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Pn=null;function Wi(C){Pn&&Pn(C)}function Bf(){ks.stop()}function Of(){ks.start()}const ks=new ag;ks.setAnimationLoop(Wi),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(C){Pn=C,$.setAnimationLoop(C),C===null?ks.stop():ks.start()},$.addEventListener("sessionstart",Bf),$.addEventListener("sessionend",Of),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,k,E),m=se.get(C,y.length),m.init(k),y.push(m),lt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),It.setFromProjectionMatrix(lt),J=this.localClippingEnabled,Y=at.init(this.clippingPlanes,J),_=yt.get(C,f.length),_.init(),f.push(_),$.enabled===!0&&$.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&Wc(ot,k,-1/0,x.sortObjects)}Wc(C,k,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(H,nt),Jt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Jt&&Ht.addToRenderList(_,C),this.info.render.frame++,Y===!0&&at.beginShadows();const X=m.state.shadowsArray;Mt.render(X,C,k),Y===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=_.opaque,O=_.transmissive;if(m.setupLights(),k.isArrayCamera){const ot=k.cameras;if(O.length>0)for(let ft=0,bt=ot.length;ft<bt;ft++){const Et=ot[ft];Gf(q,O,C,Et)}Jt&&Ht.render(C);for(let ft=0,bt=ot.length;ft<bt;ft++){const Et=ot[ft];zf(_,C,Et,Et.viewport)}}else O.length>0&&Gf(q,O,C,k),Jt&&Ht.render(C),zf(_,C,k);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(x,C,k),Se.resetDefaultState(),R=-1,z=null,y.pop(),y.length>0?(m=y[y.length-1],Y===!0&&at.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?_=f[f.length-1]:_=null};function Wc(C,k,X,q){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||It.intersectsSprite(C)){q&&gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);const ft=K.update(C),bt=C.material;bt.visible&&_.push(C,ft,bt,X,gt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||It.intersectsObject(C))){const ft=K.update(C),bt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),gt.copy(C.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),gt.copy(ft.boundingSphere.center)),gt.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(bt)){const Et=ft.groups;for(let zt=0,Gt=Et.length;zt<Gt;zt++){const Pt=Et[zt],me=bt[Pt.materialIndex];me&&me.visible&&_.push(C,ft,me,X,gt.z,Pt)}}else bt.visible&&_.push(C,ft,bt,X,gt.z,null)}}const ot=C.children;for(let ft=0,bt=ot.length;ft<bt;ft++)Wc(ot[ft],k,X,q)}function zf(C,k,X,q){const O=C.opaque,ot=C.transmissive,ft=C.transparent;m.setupLightsView(X),Y===!0&&at.setGlobalState(x.clippingPlanes,X),q&&kt.viewport(v.copy(q)),O.length>0&&Go(O,k,X),ot.length>0&&Go(ot,k,X),ft.length>0&&Go(ft,k,X),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Gf(C,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Si(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?ns:as,minFilter:Js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ot=m.state.transmissionRenderTarget[q.id],ft=q.viewport||v;ot.setSize(ft.z,ft.w);const bt=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(L),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&Ht.render(X);const Et=x.toneMapping;x.toneMapping=As;const zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),Y===!0&&at.setGlobalState(x.clippingPlanes,q),Go(C,X,q),P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Pt=0,me=k.length;Pt<me;Pt++){const we=k[Pt],Ue=we.object,Bn=we.geometry,fe=we.material,Rt=we.group;if(fe.side===Nn&&Ue.layers.test(q.layers)){const on=fe.side;fe.side=Tn,fe.needsUpdate=!0,Hf(Ue,X,q,Bn,fe,Rt),fe.side=on,fe.needsUpdate=!0,Gt=!0}}Gt===!0&&(P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot))}x.setRenderTarget(bt),x.setClearColor(L,D),zt!==void 0&&(q.viewport=zt),x.toneMapping=Et}function Go(C,k,X){const q=k.isScene===!0?k.overrideMaterial:null;for(let O=0,ot=C.length;O<ot;O++){const ft=C[O],bt=ft.object,Et=ft.geometry,zt=q===null?ft.material:q,Gt=ft.group;bt.layers.test(X.layers)&&Hf(bt,k,X,Et,zt,Gt)}}function Hf(C,k,X,q,O,ot){C.onBeforeRender(x,k,X,q,O,ot),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),O.onBeforeRender(x,k,X,q,C,ot),O.transparent===!0&&O.side===Nn&&O.forceSinglePass===!1?(O.side=Tn,O.needsUpdate=!0,x.renderBufferDirect(X,k,q,O,C,ot),O.side=rs,O.needsUpdate=!0,x.renderBufferDirect(X,k,q,O,C,ot),O.side=Nn):x.renderBufferDirect(X,k,q,O,C,ot),C.onAfterRender(x,k,X,q,O,ot)}function Ho(C,k,X){k.isScene!==!0&&(k=$t);const q=Bt.get(C),O=m.state.lights,ot=m.state.shadowsArray,ft=O.state.version,bt=wt.getParameters(C,O.state,ot,k,X),Et=wt.getProgramCacheKey(bt);let zt=q.programs;q.environment=C.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(C.isMeshStandardMaterial?W:w).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",ne),zt=new Map,q.programs=zt);let Gt=zt.get(Et);if(Gt!==void 0){if(q.currentProgram===Gt&&q.lightsStateVersion===ft)return Wf(C,bt),Gt}else bt.uniforms=wt.getUniforms(C),C.onBeforeCompile(bt,x),Gt=wt.acquireProgram(bt,Et),zt.set(Et,Gt),q.uniforms=bt.uniforms;const Pt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pt.clippingPlanes=at.uniform),Wf(C,bt),q.needsLights=d_(C),q.lightsStateVersion=ft,q.needsLights&&(Pt.ambientLightColor.value=O.state.ambient,Pt.lightProbe.value=O.state.probe,Pt.directionalLights.value=O.state.directional,Pt.directionalLightShadows.value=O.state.directionalShadow,Pt.spotLights.value=O.state.spot,Pt.spotLightShadows.value=O.state.spotShadow,Pt.rectAreaLights.value=O.state.rectArea,Pt.ltc_1.value=O.state.rectAreaLTC1,Pt.ltc_2.value=O.state.rectAreaLTC2,Pt.pointLights.value=O.state.point,Pt.pointLightShadows.value=O.state.pointShadow,Pt.hemisphereLights.value=O.state.hemi,Pt.directionalShadowMap.value=O.state.directionalShadowMap,Pt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pt.spotShadowMap.value=O.state.spotShadowMap,Pt.spotLightMatrix.value=O.state.spotLightMatrix,Pt.spotLightMap.value=O.state.spotLightMap,Pt.pointShadowMap.value=O.state.pointShadowMap,Pt.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Gt,q.uniformsList=null,Gt}function Vf(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=Ul.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Wf(C,k){const X=Bt.get(C);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function h_(C,k,X,q,O){k.isScene!==!0&&(k=$t),P.resetTextureUnits();const ot=k.fog,ft=q.isMeshStandardMaterial?k.environment:null,bt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Us,Et=(q.isMeshStandardMaterial?W:w).get(q.envMap||ft),zt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!X.morphAttributes.position,me=!!X.morphAttributes.normal,we=!!X.morphAttributes.color;let Ue=As;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ue=x.toneMapping);const Bn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=Bn!==void 0?Bn.length:0,Rt=Bt.get(q),on=m.state.lights;if(Y===!0&&(J===!0||C!==z)){const ei=C===z&&q.id===R;at.setState(q,C,ei)}let pe=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==on.state.version||Rt.outputColorSpace!==bt||O.isBatchedMesh&&Rt.batching===!1||!O.isBatchedMesh&&Rt.batching===!0||O.isBatchedMesh&&Rt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Rt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Rt.instancing===!1||!O.isInstancedMesh&&Rt.instancing===!0||O.isSkinnedMesh&&Rt.skinning===!1||!O.isSkinnedMesh&&Rt.skinning===!0||O.isInstancedMesh&&Rt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Rt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Rt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Rt.instancingMorph===!1&&O.morphTexture!==null||Rt.envMap!==Et||q.fog===!0&&Rt.fog!==ot||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==at.numPlanes||Rt.numIntersection!==at.numIntersection)||Rt.vertexAlphas!==zt||Rt.vertexTangents!==Gt||Rt.morphTargets!==Pt||Rt.morphNormals!==me||Rt.morphColors!==we||Rt.toneMapping!==Ue||Rt.morphTargetsCount!==fe)&&(pe=!0):(pe=!0,Rt.__version=q.version);let di=Rt.currentProgram;pe===!0&&(di=Ho(q,k,O));let xr=!1,On=!1,Xc=!1;const Oe=di.getUniforms(),ds=Rt.uniforms;if(kt.useProgram(di.program)&&(xr=!0,On=!0,Xc=!0),q.id!==R&&(R=q.id,On=!0),xr||z!==C){Kt.reverseDepthBuffer?(ut.copy(C.projectionMatrix),Ev(ut),Tv(ut),Oe.setValue(U,"projectionMatrix",ut)):Oe.setValue(U,"projectionMatrix",C.projectionMatrix),Oe.setValue(U,"viewMatrix",C.matrixWorldInverse);const ei=Oe.map.cameraPosition;ei!==void 0&&ei.setValue(U,Dt.setFromMatrixPosition(C.matrixWorld)),Kt.logarithmicDepthBuffer&&Oe.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Oe.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),z!==C&&(z=C,On=!0,Xc=!0)}if(O.isSkinnedMesh){Oe.setOptional(U,O,"bindMatrix"),Oe.setOptional(U,O,"bindMatrixInverse");const ei=O.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),Oe.setValue(U,"boneTexture",ei.boneTexture,P))}O.isBatchedMesh&&(Oe.setOptional(U,O,"batchingTexture"),Oe.setValue(U,"batchingTexture",O._matricesTexture,P),Oe.setOptional(U,O,"batchingIdTexture"),Oe.setValue(U,"batchingIdTexture",O._indirectTexture,P),Oe.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(U,"batchingColorTexture",O._colorsTexture,P));const Yc=X.morphAttributes;if((Yc.position!==void 0||Yc.normal!==void 0||Yc.color!==void 0)&&Vt.update(O,X,di),(On||Rt.receiveShadow!==O.receiveShadow)&&(Rt.receiveShadow=O.receiveShadow,Oe.setValue(U,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ds.envMap.value=Et,ds.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(ds.envMapIntensity.value=k.environmentIntensity),On&&(Oe.setValue(U,"toneMappingExposure",x.toneMappingExposure),Rt.needsLights&&u_(ds,Xc),ot&&q.fog===!0&&ct.refreshFogUniforms(ds,ot),ct.refreshMaterialUniforms(ds,q,V,N,m.state.transmissionRenderTarget[C.id]),Ul.upload(U,Vf(Rt),ds,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ul.upload(U,Vf(Rt),ds,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Oe.setValue(U,"center",O.center),Oe.setValue(U,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(U,"normalMatrix",O.normalMatrix),Oe.setValue(U,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const ei=q.uniformsGroups;for(let qc=0,f_=ei.length;qc<f_;qc++){const Xf=ei[qc];F.update(Xf,di),F.bind(Xf,di)}}return di}function u_(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function d_(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,k,X){Bt.get(C.texture).__webglTexture=k,Bt.get(C.depthTexture).__webglTexture=X;const q=Bt.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){const X=Bt.get(C);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,X=0){E=C,A=k,b=X;let q=!0,O=null,ot=!1,ft=!1;if(C){const Et=Bt.get(C);if(Et.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Et.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Et.__hasExternalTextures)P.rebindTextures(C,Bt.get(C.texture).__webglTexture,Bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Pt=C.depthTexture;if(Et.__boundDepthTexture!==Pt){if(Pt!==null&&Bt.has(Pt)&&(C.width!==Pt.image.width||C.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ft=!0);const Gt=Bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[k])?O=Gt[k][X]:O=Gt[k],ot=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?O=Bt.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[X]:O=Gt,v.copy(C.viewport),S.copy(C.scissor),I=C.scissorTest}else v.copy(st).multiplyScalar(V).floor(),S.copy(rt).multiplyScalar(V).floor(),I=vt;if(kt.bindFramebuffer(U.FRAMEBUFFER,O)&&q&&kt.drawBuffers(C,O),kt.viewport(v),kt.scissor(S),kt.setScissorTest(I),ot){const Et=Bt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Et.__webglTexture,X)}else if(ft){const Et=Bt.get(C.texture),zt=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.__webglTexture,X||0,zt)}R=-1},this.readRenderTargetPixels=function(C,k,X,q,O,ot,ft){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){kt.bindFramebuffer(U.FRAMEBUFFER,bt);try{const Et=C.texture,zt=Et.format,Gt=Et.type;if(!Kt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-q&&X>=0&&X<=C.height-O&&U.readPixels(k,X,q,O,Wt.convert(zt),Wt.convert(Gt),ot)}finally{const Et=E!==null?Bt.get(E).__webglFramebuffer:null;kt.bindFramebuffer(U.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(C,k,X,q,O,ot,ft){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){const Et=C.texture,zt=Et.format,Gt=Et.type;if(!Kt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-q&&X>=0&&X<=C.height-O){kt.bindFramebuffer(U.FRAMEBUFFER,bt);const Pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.bufferData(U.PIXEL_PACK_BUFFER,ot.byteLength,U.STREAM_READ),U.readPixels(k,X,q,O,Wt.convert(zt),Wt.convert(Gt),0);const me=E!==null?Bt.get(E).__webglFramebuffer:null;kt.bindFramebuffer(U.FRAMEBUFFER,me);const we=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wv(U,we,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ot),U.deleteBuffer(Pt),U.deleteSync(we),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,X=0){C.isTexture!==!0&&(Dl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);const q=Math.pow(2,-X),O=Math.floor(C.image.width*q),ot=Math.floor(C.image.height*q),ft=k!==null?k.x:0,bt=k!==null?k.y:0;P.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,ft,bt,O,ot),kt.unbindTexture()},this.copyTextureToTexture=function(C,k,X=null,q=null,O=0){C.isTexture!==!0&&(Dl("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],k=arguments[2],O=arguments[3]||0,X=null);let ot,ft,bt,Et,zt,Gt;X!==null?(ot=X.max.x-X.min.x,ft=X.max.y-X.min.y,bt=X.min.x,Et=X.min.y):(ot=C.image.width,ft=C.image.height,bt=0,Et=0),q!==null?(zt=q.x,Gt=q.y):(zt=0,Gt=0);const Pt=Wt.convert(k.format),me=Wt.convert(k.type);P.setTexture2D(k,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const we=U.getParameter(U.UNPACK_ROW_LENGTH),Ue=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Bn=U.getParameter(U.UNPACK_SKIP_PIXELS),fe=U.getParameter(U.UNPACK_SKIP_ROWS),Rt=U.getParameter(U.UNPACK_SKIP_IMAGES),on=C.isCompressedTexture?C.mipmaps[O]:C.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,on.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,on.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Et),C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,O,zt,Gt,ot,ft,Pt,me,on.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,O,zt,Gt,on.width,on.height,Pt,on.data):U.texSubImage2D(U.TEXTURE_2D,O,zt,Gt,ot,ft,Pt,me,on),U.pixelStorei(U.UNPACK_ROW_LENGTH,we),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bn),U.pixelStorei(U.UNPACK_SKIP_ROWS,fe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Rt),O===0&&k.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),kt.unbindTexture()},this.copyTextureToTexture3D=function(C,k,X=null,q=null,O=0){C.isTexture!==!0&&(Dl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,C=arguments[2],k=arguments[3],O=arguments[4]||0);let ot,ft,bt,Et,zt,Gt,Pt,me,we;const Ue=C.isCompressedTexture?C.mipmaps[O]:C.image;X!==null?(ot=X.max.x-X.min.x,ft=X.max.y-X.min.y,bt=X.max.z-X.min.z,Et=X.min.x,zt=X.min.y,Gt=X.min.z):(ot=Ue.width,ft=Ue.height,bt=Ue.depth,Et=0,zt=0,Gt=0),q!==null?(Pt=q.x,me=q.y,we=q.z):(Pt=0,me=0,we=0);const Bn=Wt.convert(k.format),fe=Wt.convert(k.type);let Rt;if(k.isData3DTexture)P.setTexture3D(k,0),Rt=U.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)P.setTexture2DArray(k,0),Rt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const on=U.getParameter(U.UNPACK_ROW_LENGTH),pe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),di=U.getParameter(U.UNPACK_SKIP_PIXELS),xr=U.getParameter(U.UNPACK_SKIP_ROWS),On=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ue.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Et),U.pixelStorei(U.UNPACK_SKIP_ROWS,zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Gt),C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Rt,O,Pt,me,we,ot,ft,bt,Bn,fe,Ue.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Rt,O,Pt,me,we,ot,ft,bt,Bn,Ue.data):U.texSubImage3D(Rt,O,Pt,me,we,ot,ft,bt,Bn,fe,Ue),U.pixelStorei(U.UNPACK_ROW_LENGTH,on),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,di),U.pixelStorei(U.UNPACK_SKIP_ROWS,xr),U.pixelStorei(U.UNPACK_SKIP_IMAGES,On),O===0&&k.generateMipmaps&&U.generateMipmap(Rt),kt.unbindTexture()},this.initRenderTarget=function(C){Bt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),kt.unbindTexture()},this.resetState=function(){A=0,b=0,E=null,kt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=t===bd?"display-p3":"srgb",n.unpackColorSpace=ce.workingColorSpace===hc?"display-p3":"srgb"}}class Cd{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Z(t),this.density=n}clone(){return new Cd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Uu extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class NS{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Mn=new B;class Xl{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyMatrix4(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyNormalMatrix(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.transformDirection(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=yi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=yi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=yi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=yi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=yi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=ge(n,this.array),i=ge(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=ge(n,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=ge(n,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Ot(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cn extends ba{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Fr;const Xa=new B,kr=new B,Br=new B,Or=new Nt,Ya=new Nt,pg=new ve,hl=new B,qa=new B,ul=new B,Gp=new Nt,wh=new Nt,Hp=new Nt;class Yn extends An{constructor(t=new cn){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new le;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new NS(n,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Xl(i,3,0,!1)),Fr.setAttribute("uv",new Xl(i,2,3,!1))}this.geometry=Fr,this.material=t,this.center=new Nt(.5,.5)}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),pg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Br.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;dl(hl.set(-.5,-.5,0),Br,a,kr,s,r),dl(qa.set(.5,-.5,0),Br,a,kr,s,r),dl(ul.set(.5,.5,0),Br,a,kr,s,r),Gp.set(0,0),wh.set(1,0),Hp.set(1,1);let o=t.ray.intersectTriangle(hl,qa,ul,!1,Xa);if(o===null&&(dl(qa.set(-.5,.5,0),Br,a,kr,s,r),wh.set(0,1),o=t.ray.intersectTriangle(hl,ul,qa,!1,Xa),o===null))return;const l=t.ray.origin.distanceTo(Xa);l<t.near||l>t.far||n.push({distance:l,point:Xa.clone(),uv:li.getInterpolation(Xa,hl,qa,ul,Gp,wh,Hp,new Nt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function dl(e,t,n,i,s,r){Or.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(Ya.x=r*Or.x-s*Or.y,Ya.y=s*Or.x+r*Or.y):Ya.copy(Or),e.copy(t),e.x+=Ya.x,e.y+=Ya.y,e.applyMatrix4(pg)}class FS extends vn{constructor(t=null,n=1,i=1,s,r,a,o,l,c=Fn,h=Fn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vp extends Ot{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zr=new ve,Wp=new ve,fl=[],Xp=new gr,kS=new ve,$a=new Ce,ja=new Sa;class Eh extends Ce{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Vp(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kS)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new gr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,zr),Xp.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Xp)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sa),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,zr),ja.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(ja)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,n){const i=this.matrixWorld,s=this.count;if($a.geometry=this.geometry,$a.material=this.material,$a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),t.ray.intersectsSphere(ja)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),Wp.multiplyMatrices(i,zr),$a.matrixWorld=Wp,$a.raycast(t,fl);for(let a=0,o=fl.length;a<o;a++){const l=fl[a];l.instanceId=r,l.object=this,n.push(l)}fl.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Vp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){const i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new FS(new Float32Array(s*this.count),s,this.count,yd,Di));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class bn extends ba{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yp=new ve,Nu=new Ed,pl=new Sa,ml=new B;class qe extends An{constructor(t=new le,n=new bn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;Yp.copy(s).invert(),Nu.copy(t.ray).applyMatrix4(Yp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);ml.fromBufferAttribute(u,m),qp(ml,m,l,s,t,n,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)ml.fromBufferAttribute(u,g),qp(ml,g,l,s,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qp(e,t,n,i,s,r,a){const o=Nu.distanceSqToPoint(e);if(o<n){const l=new B;Nu.closestPointToPoint(e,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class en extends vn{constructor(t,n,i,s,r,a,o,l,c){super(t,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pd extends le{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],a=[],o=[],l=[],c=new B,h=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){const p=i+u/n*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pd(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rd extends le{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=i/2;let f=0;y(),a===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(p,2));function y(){const M=new B,A=new B;let b=0;const E=(n-t)/i;for(let R=0;R<=r;R++){const z=[],v=R/r,S=v*(n-t)+t;for(let I=0;I<=s;I++){const L=I/s,D=L*l+o,G=Math.sin(D),N=Math.cos(D);A.x=S*G,A.y=-v*i+m,A.z=S*N,u.push(A.x,A.y,A.z),M.set(G,E,N).normalize(),d.push(M.x,M.y,M.z),p.push(L,1-v),z.push(g++)}_.push(z)}for(let R=0;R<s;R++)for(let z=0;z<r;z++){const v=_[z][R],S=_[z+1][R],I=_[z+1][R+1],L=_[z][R+1];t>0&&(h.push(v,S,L),b+=3),n>0&&(h.push(S,I,L),b+=3)}c.addGroup(f,b,0),f+=b}function x(M){const A=g,b=new Nt,E=new B;let R=0;const z=M===!0?t:n,v=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;const S=g;for(let I=0;I<=s;I++){const D=I/s*l+o,G=Math.cos(D),N=Math.sin(D);E.x=z*N,E.y=m*v,E.z=z*G,u.push(E.x,E.y,E.z),d.push(0,v,0),b.x=G*.5+.5,b.y=N*.5*v+.5,p.push(b.x,b.y),g++}for(let I=0;I<s;I++){const L=A+I,D=S+I;M===!0?h.push(D,D+1,L):h.push(D+1,D,L),R+=3}c.addGroup(f,R,M===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rd(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yl extends Rd{constructor(t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Yl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sr extends le{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new B,d=new B,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){const y=[],x=f/i;let M=0;f===0&&a===0?M=.5/n:f===i&&l===Math.PI&&(M=-.5/n);for(let A=0;A<=n;A++){const b=A/n;u.x=-t*Math.cos(s+b*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(b+M,1-x),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<n;y++){const x=h[f][y+1],M=h[f][y],A=h[f+1][y],b=h[f+1][y+1];(f!==0||a>0)&&p.push(x,M,b),(f!==i-1||l<Math.PI)&&p.push(M,A,b)}this.setIndex(p),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class BS extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$p(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=$p();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}}function $p(){return performance.now()}const jp=new ve;class gg{constructor(t,n,i=0,s=1/0){this.ray=new Ed(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Td,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return jp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jp),this}intersectObject(t,n=!0,i=[]){return Fu(t,this,i,n),i.sort(Kp),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Fu(t[s],this,i,n);return i.sort(Kp),i}}function Kp(e,t){return e.distance-t.distance}function Fu(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){const r=e.children;for(let a=0,o=r.length;a<o;a++)Fu(r[a],t,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:md}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=md);const _g={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ta{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const OS=new og(-1,1,1,-1,0,1);class zS extends le{constructor(){super(),this.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xe([0,2,0,0,2,0],2))}}const GS=new zS;class Ld{constructor(t){this._mesh=new Ce(GS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,OS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class HS extends Ta{constructor(t,n){super(),this.textureID=n!==void 0?n:"tDiffuse",t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=yo.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ld(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Zp extends Ta{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class VS extends Ta{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class vg{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new Nt);this._width=i.width,this._height=i.height,n=new Si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ns}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new HS(_g),this.copyPass.material.blending=es,this.clock=new mg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Zp!==void 0&&(a instanceof Zp?i=!0:a instanceof VS&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new Nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yg extends Ta{constructor(t,n,i=null,s=null,r=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Z}render(t,n,i){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const WS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Z(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class dr extends Ta{constructor(t,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Nt(t.x,t.y):new Nt(256,256),this.clearColor=new Z(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Si(r,a,{type:ns}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Si(r,a,{type:ns});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new Si(r,a,{type:ns});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=WS;this.highPassUniforms=yo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Nt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=_g;this.copyUniforms=yo.clone(h.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:te,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Z,this.oldClearAlpha=1,this.basic=new oi,this.fsQuad=new Ld(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Nt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,n,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=dr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=dr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ke({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Nt(.5,.5)},direction:{value:new Nt(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}dr.BlurDirectionX=new Nt(1,0);dr.BlurDirectionY=new Nt(0,1);const XS={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class xg extends Ta{constructor(){super();const t=XS;this.uniforms=yo.clone(t.uniforms),this.material=new BS({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ld(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===D0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===U0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===N0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===F0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===k0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function ln(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function ye(e,t=0,n=1){let i=0,s=0;for(;i===0;)i=e();for(;s===0;)s=e();return t+n*Math.sqrt(-2*Math.log(i))*Math.cos(Math.PI*2*s)}function xo(e){const t=Math.max(0,Math.min(1,e));return _t.tree.baseRadius*Math.pow(t,.82)*(.97+.06*Math.sin(t*11.4))}function Mo(e){return _t.tree.topY-Math.max(0,Math.min(1,e))*_t.tree.height}function YS(e){return e<.52?0:e<.76?1:e<.88?2:3}function qS(e=_t.tree.count){const t=ln(20251224),{tiers:n,branchesPerTier:i}=_t.tree,s=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e*3),o=new Float32Array(e),l=new Float32Array(e),c=new Float32Array(e),h=new Float32Array(e),u=new Float32Array(e),d=new Float32Array(e);let p=0;const g=I=>Math.max(0,Math.min(1,I)),_=I=>{const L=g(I);return L*L*(3-2*L)},m=(I,L,D)=>{const N=.045+g((_t.tree.topY-L)/_t.tree.height)*.93,V=.35+N*3.65*Math.PI*2,H=Math.atan2(D,I),nt=.5+.5*Math.cos(H-V);return Math.min(.845,Math.max(.012,N*.8+(1-nt)*.065+(t()-.5)*.016))},f=(I,L,D,G,N,V,H,nt)=>{p>=e||(s[p*3]=I,s[p*3+1]=L,s[p*3+2]=D,o[p]=G,u[p]=N,h[p]=m(I,L,D),d[p]=H,c[p]=nt,l[p]=YS(t()),p++)},y=Math.floor(e*.9),x=Math.max(1,Math.floor(y/(n*i)));for(let I=0;I<n;I++){const L=.012+I/(n-1)*.975,D=Mo(L),G=xo(L),N=Math.max(8,Math.round(i*(.86+.14*Math.min(1,L*1.8))));for(let vt=0;vt<N;vt++){const It=vt/N*Math.PI*2+I*.43+(t()-.5)*.14,Y=G*(.84+t()*.2),J=Math.max(.02,G*(.03+t()*.04)),ut=(.12+L*.52)*(.78+t()*.4),lt=.18+t()*.38;for(let Dt=0;Dt<x;Dt++){const gt=Math.pow(t(),.76),$t=It+lt*gt+ye(t,0,.032),Jt=J+(Y-J)*gt,Xt=t()<.4,U=Xt?(.055+gt*.15)*(.8+.38*Math.min(1,L*1.4)):(.014+gt*.06)*(.9+.24*Math.min(1,L*1.4)),an=Math.cos($t)*Jt+ye(t,0,U),jt=Math.sin($t)*Jt+ye(t,0,U);let Kt=D+Math.sin(Math.PI*gt)*(.18+L*.08)-ut*Math.pow(gt,1.65);Kt+=ye(t,0,Xt?.05+gt*.035:.016+gt*.02),Xt&&t()<.35&&(Kt-=Math.pow(t(),2)*(.08+gt*.18));const kt=gt>.84,de=t()<.006,Bt=.74+.26*_(L/.62),P=.7+.3*_(L/.16),w=(.9+.1*_(L/.62))*(.94+.06*_(L/.16)),W=(de?2.2+t()*1.7:(Xt?.64+t()*.8:1+t()*.9)*(kt?1.1:1))*w,j=(de?1.08:(Xt?.34+t()*.34:.7+t()*.3)*(.82+.18*L)*(.9+gt*.18))*Bt*P,it=L*.82+t()*.045;f(an,Kt,jt,W,j,it,.6+t()*1.8,t())}}const V=Math.max(12,Math.round(G*11)),H=I%2===0,nt=.74+.26*_(L/.62),st=.7+.3*_(L/.16),rt=(.9+.1*_(L/.62))*(.94+.06*_(L/.16));for(let vt=0;vt<V;vt++){const It=vt/V*Math.PI*2+I*.37+ye(t,0,.07),Y=G*(.94+t()*.07),J=D-(.06+t()*.22)*(.5+L);f(Math.cos(It)*Y+ye(t,0,.035),J,Math.sin(It)*Y+ye(t,0,.035),(.78+t()*.85)*rt,(H?.58+t()*.3:.36+t()*.24)*(.82+L*.22)*nt*st,L*.82+t()*.04,.8+t()*1.4,t())}}for(;p<e;){const I=Math.pow(t(),1.1)*.94+.02,L=Mo(I),D=xo(I)*.46*Math.sqrt(t()),G=t()*Math.PI*2,N=.74+.26*_(I/.62),V=.7+.3*_(I/.16);f(Math.cos(G)*D,L+ye(t,0,.18),Math.sin(G)*D,(.8+t()*1)*(.9+.1*_(I/.62))*(.94+.06*_(I/.16)),(.35+t()*.35)*N*V,I*.82+t()*.06,.4+t()*1.4,t())}const M=ln(20261225),{right:A,up:b,out:E,planeCos:R,planeSin:z}=fn,v=(I,L,D)=>{const G=L*R-D*z,N=L*z+D*R;return[A[0]*I+E[0]*G+b[0]*N+Ut.centerX,A[1]*I+E[1]*G+b[1]*N+Ut.centerY,A[2]*I+E[2]*G+b[2]*N+Ut.centerZ]},S=(I,L,D)=>[A[0]*I+E[0]*L+b[0]*D+Ut.centerX,A[1]*I+E[1]*L+b[1]*D+Ut.centerY,A[2]*I+E[2]*L+b[2]*D+Ut.centerZ];for(let I=0;I<e;I++){const L=M();let D,G,N;if(L<.14){const V=Math.pow(M(),1.55)*4.8,H=M()*Math.PI*2,nt=M()*2-1,st=Math.sqrt(Math.max(0,1-nt*nt)),rt=Math.sin(H)*st*V,vt=Math.cos(H)*st*V*.82,It=nt*V;[D,G,N]=S(rt,vt,It)}else if(L<.84){const V=5.5+Math.pow(M(),.8)*(Ut.diskRadius-5.5),nt=Math.floor(M()*Ut.armCount)*(Math.PI*2/Ut.armCount)+Math.log(1+V/4)*1.55,st=Math.min(1,Math.max(0,(V-5.5)/(Ut.diskRadius-5.5))),vt=M()<.82?2+Math.pow(st,.65)*16:1+Math.pow(st,.8)*6,It=Math.cos(nt),Y=Math.sin(nt),J=ye(M,0,.24+st*1.4+V*.004),ut=ye(M,0,vt),lt=It*V+It*J-Y*ut,Dt=Y*V+Y*J+It*ut,gt=ye(M,0,.22+.5*(1-V/Ut.diskRadius));[D,G,N]=v(lt,Dt,gt)}else if(L<.94){const V=8+Math.pow(M(),.55)*(Ut.diskRadius+3-8),H=M()*Math.PI*2,nt=Math.cos(H)*V+ye(M,0,.4+V*.025),st=Math.sin(H)*V+ye(M,0,.36+V*.022),rt=ye(M,0,.3);[D,G,N]=v(nt,st,rt)}else{const V=Math.pow(M(),.8)*(Ut.diskRadius+8),H=M()*Math.PI*2,nt=Math.cos(H)*V+ye(M,0,.9),st=Math.sin(H)*V+ye(M,0,.9),rt=ye(M,0,2.2+3.2*M());[D,G,N]=v(nt,st,rt)}r[I*3]=D,r[I*3+1]=G,r[I*3+2]=N}for(let I=0;I<e;I++){const L=t();let D,G,N;if(L<.68){const V=2.2+Math.pow(t(),.56)*16.5,H=t()*Math.PI*2,nt=Math.acos(t()*2-1);D=Math.sin(nt)*Math.cos(H)*V*1.15,G=Math.cos(nt)*V*.7+1.1,N=Math.sin(nt)*Math.sin(H)*V*.72}else if(L<.86){const V=3.5+Math.pow(t(),.48)*15,H=t()*Math.PI*2;D=Math.cos(H)*V,G=-5.6+t()*4.2,N=Math.sin(H)*V*.58-2}else D=(t()*2-1)*25,G=(t()*2-1)*13+.8,N=-14+t()*26;a[I*3]=D,a[I*3+1]=G,a[I*3+2]=N}return{count:e,position:s,scatter:r,cloud:a,size:o,tint:l,seed:c,delay:h,bright:u,twinkle:d}}function $S(e=1900,t=260){const n=ln(77123),i=A=>{const b=Math.max(0,Math.min(1,A));return b*b*(3-2*b)},s=new Float32Array(e*3),r=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),l=new Float32Array(e),c=new Float32Array(e),h=new Float32Array(e),u=[{turns:3.65,phase:.35,share:.72,width:1.055,emphasis:1,brightness:1},{turns:2.05,phase:2.35,share:.21,width:.985,emphasis:.62,brightness:.72},{turns:1.12,phase:4.7,share:.07,width:1.12,emphasis:.42,brightness:.52}];let d=0;for(const A of u){const b=Math.round(e*A.share);for(let E=0;E<b;E++,d++){const R=.045+E/b*.93,z=A.phase+R*A.turns*Math.PI*2,v=xo(R)*A.width+.155+Math.sin(R*33+A.phase)*.022+(n()-.5)*.045,S=Mo(R)+Math.sin(R*27+A.phase)*.02+(n()-.5)*.035;s[d*3]=Math.cos(z)*v,s[d*3+1]=S,s[d*3+2]=Math.sin(z)*v;const I=i((R-.45)/.5),L=.65+.35*i(R/.14),D=.92+.08*i(R/.14);r[d]=(.8+n()*.85)*(.62+A.emphasis*.38)*(1+.18*I)*D,c[d]=(.76+n()*.24)*A.brightness*(1+.12*I)*L,a[d]=A.emphasis===1?n()<.34?1:0:n()<.5?1:2,o[d]=n(),l[d]=R*.82+n()*.02,h[d]=1.2+n()*2.4}}const p=new Float32Array(t*3),g=new Float32Array(t),_=new Float32Array(t),m=new Float32Array(t),f=new Float32Array(t),y=new Float32Array(t),x=new Float32Array(t),M=Math.round(t*.82);for(let A=0;A<t;A++){const b=A<M,E=b?u[0]:u[1],R=b?A:A-M,z=b?M:t-M,v=Math.min(.955,.055+(R+n()*.35)/Math.max(1,z-.35)*.895),S=E.phase+v*E.turns*Math.PI*2,I=xo(v)*E.width+.17+(n()-.5)*.05;p[A*3]=Math.cos(S)*I,p[A*3+1]=Mo(v)+(n()-.5)*.035,p[A*3+2]=Math.sin(S)*I;const L=i((v-.45)/.5),D=.65+.35*i(v/.14);g[A]=(1.35+n()*1.65)*(b?1:.88)*(1+.22*L)*(.94+.06*i(v/.14)),y[A]=(1.02+n()*.34)*(b?1:.82)*(1+.12*L)*D,_[A]=A%5,m[A]=n(),f[A]=v*.82+n()*.02,x[A]=.7+n()*1.8}return{lineCount:e,positions:s,sizes:r,tints:a,seeds:o,delays:l,brights:c,twinkles:h,bulbCount:t,bulbPos:p,bulbSizes:g,bulbTints:_,bulbSeeds:m,bulbDelays:f,bulbBrights:y,bulbTwinkles:x}}function jS(e=170){const t=ln(99821),n=new Float32Array(e*3),i=new Float32Array(e),s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),l=new Float32Array(e);for(let c=0;c<e;c++){const h=.055+Math.pow(t(),.88)*.91,u=t()*Math.PI*2,d=xo(h)*(.9+t()*.1);n[c*3]=Math.cos(u)*d,n[c*3+1]=Mo(h)-t()*.35,n[c*3+2]=Math.sin(u)*d,i[c]=1.15+t()*2.25,o[c]=.8+t()*.46,s[c]=c%5,r[c]=t(),a[c]=h*.82+t()*.02,l[c]=.5+t()*1.1}return{count:e,position:n,size:i,tint:s,seed:r,delay:a,bright:o,twinkle:l}}const KS=`
  uniform float uTime;
  uniform float uBuild;
  uniform float uMorph;
  uniform float uKick;
  uniform float uPixelRatio;
  uniform float uSizeScale;
  uniform float uMorphFade;
  uniform float uAssemble;
  uniform float uCloudAlpha;
  uniform float uCloudExpand;
  uniform float uGalaxyShift;
  uniform float uRevealGlow;
  uniform float uGalaxyCenterDepth;
  uniform float uGalaxyDepthRange;
  uniform float uGalaxySpin;
  uniform vec3 uGalaxySpinAxis;
  uniform vec3 uGalaxyCenter;

  attribute vec3 aScatter;
  attribute vec3 aCloud;
  attribute float aSize;
  attribute float aTint;
  attribute float aSeed;
  attribute float aDelay;
  attribute float aBright;
  attribute float aTwinkle;

  varying float vBright;
  varying float vTint;
  varying float vAlpha;
  varying float vGalaxy;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float build = smoothstep(aDelay, aDelay + 0.14, uBuild);
    float m = smoothstep(0.0, 1.0, clamp((uMorph - aSeed * 0.16) / 0.84, 0.0, 1.0));
    vGalaxy = m;

    // 树点：位置直接落位，由螺旋灯带扫过的顺序点亮
    vec3 treePos = position;
    treePos.xz *= 0.92 + build * 0.08;

    // 初生星尘：从一团更大的云里慢慢收束到树
    vec3 cloudPos = aCloud;
    cloudPos.xz = rot2(uTime * 0.055 + aSeed * 0.45) * cloudPos.xz;
    cloudPos *= uCloudExpand;
    float assemble = smoothstep(0.0, 1.0, clamp((uAssemble - aSeed * 0.18) / 0.82, 0.0, 1.0));
    vec3 pos = mix(cloudPos, treePos, assemble);
    pos.x += sin(uTime * 0.6 + aSeed * 21.0) * 0.085 * (1.0 - assemble);
    pos.y += sin(uTime * 0.5 + aSeed * 27.0) * 0.07 * (1.0 - assemble);

    vec3 scat = aScatter;
    // 散开途中产生一点旋涡张力
    float swirl = m * (1.0 - m);
    float angle = swirl * (0.5 + aSeed * 0.9);
    scat.xz = rot2(angle) * scat.xz;
    // 树偏向左侧构图时，散开后的星河仍保持画面居中
    scat.x += uGalaxyShift;
    // 围绕星系盘面法线整体旋转
    vec3 spinRel = scat - uGalaxyCenter;
    float spinCos = cos(uGalaxySpin);
    float spinSin = sin(uGalaxySpin);
    spinRel =
      spinRel * spinCos +
      cross(uGalaxySpinAxis, spinRel) * spinSin +
      uGalaxySpinAxis * dot(uGalaxySpinAxis, spinRel) * (1.0 - spinCos);
    scat = uGalaxyCenter + spinRel;

    pos = mix(pos, scat, m);

    vec3 dir = normalize(vec3(pos.x, pos.y - 0.8, pos.z) + vec3(0.0001));
    pos += dir * uKick * (0.45 + aSeed * 1.9);

    float drift = 0.7 + m * 2.2;
    pos.x += sin(uTime * 0.42 + aSeed * 33.0) * 0.024 * drift;
    pos.y += sin(uTime * 0.36 + aSeed * 51.0) * 0.026 * drift;
    pos.z += cos(uTime * 0.31 + aSeed * 29.0) * 0.024 * drift;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float galaxyNear = clamp(
      1.0 + (uGalaxyCenterDepth - (-mv.z)) / uGalaxyDepthRange,
      0.6,
      1.3
    );
    float galaxySize = mix(1.0, 0.7, m) * mix(1.0, 0.86 + galaxyNear * 0.14, m);
    gl_PointSize = clamp(
      aSize * uSizeScale * uPixelRatio * (47.0 / max(1.0, -mv.z)) *
      (1.0 + (1.0 - assemble) * 0.25) * galaxySize,
      0.8,
      34.0
    );

    float twinkle = 0.76 + 0.24 * sin(uTime * aTwinkle + aSeed * 47.0);
    float cloudAlpha = uCloudAlpha * (1.0 - smoothstep(0.3, 1.0, assemble)) * 0.86;
    float revealEdge = smoothstep(0.0, 0.32, build) * (1.0 - smoothstep(0.68, 1.0, build));
    float galaxyDim = mix(1.0, 0.44, m);
    vBright = aBright * twinkle * galaxyDim * mix(0.78, 1.0, assemble);
    vBright *= mix(1.0, galaxyNear, m);
    vBright *= 1.0 + uRevealGlow * revealEdge;
    vTint = aTint;
    vAlpha = max(build, cloudAlpha) * (1.0 - uMorphFade * smoothstep(0.0, 0.42, uMorph));
  }
`,ZS=`
  uniform vec3 uColor0;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec3 uColor4;
  uniform float uFlare;
  uniform float uOpacity;

  varying float vBright;
  varying float vTint;
  varying float vAlpha;
  varying float vGalaxy;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;

    float core = exp(-r * r * 46.0);
    float halo = exp(-r * r * 10.0) * 0.38;
    float crossA = (max(1.0 - abs(p.x) * 19.0, 0.0) + max(1.0 - abs(p.y) * 19.0, 0.0));
    float cross = crossA * exp(-r * r * 30.0) * 0.22 * uFlare;

    float a = (core + halo + cross) * vAlpha * uOpacity;
    vec3 c = vTint < 0.5 ? uColor0
           : vTint < 1.5 ? uColor1
           : vTint < 2.5 ? uColor2
           : vTint < 3.5 ? uColor3
           : uColor4;
    c = mix(c, vec3(1.0), core * 0.12);
    gl_FragColor = vec4(c * (0.8 + core * 0.72), a * vBright);
  }
`,JS=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,QS=`
  uniform vec3 uColor;
  uniform vec3 uCore;
  uniform float uTime;
  uniform float uPulse;
  uniform float uVisibility;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float breathe = 0.94 + 0.06 * sin(uTime * 1.6);

    // 亮核 + 柔和光晕，保持树顶发光点的清澈感
    float core = exp(-r * r * 520.0) * 1.55;
    float bloom = exp(-r * r * 24.0) * 0.24;
    float halo = exp(-r * r * 5.0) * 0.07;

    // 横向 / 纵向长光芒
    float hBeam = exp(-abs(p.y) * 120.0) * exp(-abs(p.x) * 1.15) * 1.45;
    float vBeam = exp(-abs(p.x) * 120.0) * exp(-abs(p.y) * 1.08) * 1.55;

    // 斜向短光芒
    vec2 q = vec2(p.x + p.y, p.x - p.y) * 0.7071;
    float diag =
      (exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 2.4) +
       exp(-abs(q.y) * 150.0) * exp(-abs(q.x) * 2.4)) * 0.38;

    float rays = hBeam + vBeam + diag;
    float alpha = (core + bloom * 0.72 + halo + rays * 0.55) *
      (1.0 - smoothstep(0.8, 1.0, r));

    vec3 col = mix(uColor, uCore, clamp(core * 0.7 + bloom * 0.18, 0.0, 1.0));
    col += uColor * rays * 0.08;
    gl_FragColor = vec4(
      col * (0.95 + breathe * 0.1) * (1.0 + uPulse * 1.15),
      alpha * (0.96 + uPulse * 0.4) * uVisibility
    );
  }
`,tb=`
  attribute float aSize;
  attribute float aSeed;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * (170.0 / max(1.0, -mv.z)), 0.65, 3.4);
    float tw = 0.55 + 0.45 * sin(uTime * (0.45 + aSeed * 1.8) + aSeed * 42.0);
    vAlpha = tw * smoothstep(0.0, 1.0, 1.0 - length(mv.xyz) / 190.0);
    vColor = aColor;
  }
`,eb=`
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;
    float a = exp(-r * r * 24.0) * vAlpha;
    gl_FragColor = vec4(vColor, a * 0.85);
  }
`,nb=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;

  attribute float aSize;
  attribute float aSeed;
  attribute float aBright;
  attribute vec3 aColor;

  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * (62.0 / max(1.0, -mv.z)), 0.6, 5.0);

    float twinkle = 0.68 + 0.32 * sin(uTime * (0.7 + aSeed * 2.1) + aSeed * 37.0);
    vAlpha = uReveal * aBright * twinkle;
    vColor = aColor;
  }
`,ib=`
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;

    float core = exp(-r * r * 40.0);
    float halo = exp(-r * r * 9.0) * 0.42;
    float alpha = (core + halo) * vAlpha;
    vec3 color = vColor * (0.8 + core * 0.55);
    gl_FragColor = vec4(color, alpha);
  }
`,sb=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,rb=`
  uniform float uTime;
  uniform vec3 uAurora;
  uniform vec3 uHorizon;
  uniform vec3 uZenith;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, 0.0, 1.0);
    float az = atan(d.z, d.x);
    vec2 skyRing = vec2(cos(az), sin(az));

    vec3 col = mix(uHorizon, uZenith, pow(h, 0.72));
    col += uHorizon * exp(-h * 14.0) * (0.3 + 0.2 * sin(az * 2.0 + 1.3));

    // 主极光帘：所有方位角项保持 360° 周期，旋转时没有接缝
    float center = 0.245 + 0.045 * sin(az * 2.0 + uTime * 0.035) + 0.018 * sin(az * 5.0 - uTime * 0.05);
    float band = exp(-pow((d.y - center) / 0.038, 2.0));
    float curtain = fbm(skyRing * 3.2 + vec2(0.0, d.y * 6.0 - uTime * 0.018));
    float rays = 0.62 + 0.38 * sin(az * 54.0 + curtain * 8.0 + uTime * 0.06);
    float a = band * (0.45 + 0.75 * curtain) * (0.55 + 0.45 * rays);
    a *= smoothstep(-0.02, 0.18, d.y);

    float upper = exp(-pow((d.y - 0.33) / 0.025, 2.0)) * fbm(skyRing * 4.4 + vec2(0.0, d.y * 14.0 + uTime * 0.015));
    float core = exp(-pow((d.y - center) / 0.016, 2.0)) * (0.5 + 0.5 * rays);
    col += uAurora * (a * 0.85 + upper * 0.1 + core * 0.22);

    gl_FragColor = vec4(col, 1.0);
  }
`,ab=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ob=`
  uniform vec3 uColor;
  uniform float uProgress;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float ring = exp(-pow((r - 0.42 - 0.25 * uProgress) * 18.0, 2.0));
    float fade = (1.0 - uProgress) * smoothstep(0.9, 0.3, r);
    gl_FragColor = vec4(uColor, ring * fade * 0.55);
  }
`,ii=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i)),Ln=(e,t,n)=>Math.max(t,Math.min(n,e)),gl=Math.PI*2,_l=e=>Math.atan2(Math.sin(e),Math.cos(e)),ys=(e,t,n)=>{const i=Ln((n-e)/(t-e),0,1);return i*i*(3-2*i)},Jp=-Math.PI*2/3;function gi(e=256,t=[[0,"rgba(255,255,255,1)"],[.25,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]){const n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),s=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);for(const[a,o]of t)s.addColorStop(a,o);i.fillStyle=s,i.fillRect(0,0,e,e);const r=new en(n);return r.colorSpace=ue,r}function lb(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,244,210,.95)"),n.addColorStop(.5,"rgba(255,205,110,.25)"),n.addColorStop(1,"rgba(255,180,60,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),t.globalCompositeOperation="lighter",t.strokeStyle="rgba(255,255,255,.65)",t.lineWidth=1.2,t.beginPath(),t.moveTo(32,5),t.lineTo(32,59),t.moveTo(5,32),t.lineTo(59,32),t.stroke();const i=new en(e);return i.colorSpace=ue,i}function cb(e){const t=document.createElement("canvas");t.width=512,t.height=256;const n=t.getContext("2d"),i=e.split("").reduce((c,h)=>c+h.charCodeAt(0),0)*97,s=ln(i),r=(c,h=18)=>{let u=0;for(;u<256;){const d=4+s()*18;n.fillStyle=c[Math.floor(s()*c.length)],n.fillRect(0,u,512,d+1),u+=d}},a=(c,h,u,d,p=1)=>{for(let g=0;g<h;g++){const _=s()*512,m=24+s()*208,f=u+s()*(d-u),y=f*(.35+s()*.65);n.globalAlpha=p*(.5+s()*.5),n.fillStyle=c,n.beginPath(),n.ellipse(_,m,f,y,s()*Math.PI,0,Math.PI*2),n.fill()}n.globalAlpha=1},o=()=>{n.fillStyle="rgba(240,244,248,.85)",n.fillRect(0,0,512,12),n.fillRect(0,244,512,12),n.globalAlpha=.5,n.fillRect(0,12,512,8),n.fillRect(0,236,512,8),n.globalAlpha=1};e==="mercury"?(n.fillStyle="#8b8780",n.fillRect(0,0,512,256),a("#6f6b64",80,2,18,.55),a("#b3aea4",45,1,11,.35)):e==="venus"?(n.fillStyle="#d9b86c",n.fillRect(0,0,512,256),a("#f2dda3",36,24,100,.35),a("#b48b45",18,12,50,.28)):e==="earth"?(n.fillStyle="#174b91",n.fillRect(0,0,512,256),a("#3f7c46",22,12,68,.95),a("#7f8f4d",18,8,44,.6),a("#8b6845",12,6,30,.55),a("#ffffff",20,6,34,.22),o()):e==="mars"?(n.fillStyle="#b55636",n.fillRect(0,0,512,256),a("#7d3b26",40,6,42,.5),a("#d27b4f",28,4,26,.4),o()):e==="jupiter"?(r(["#d9b58c","#f0ddc0","#b77b56","#c9a078","#e6cba6"],24),n.fillStyle="#bf5a3d",n.globalAlpha=.85,n.beginPath(),n.ellipse(340,164,46,24,-.15,0,Math.PI*2),n.fill(),n.globalAlpha=1,a("#fff0d4",18,8,40,.18)):e==="saturn"?(r(["#ddc68f","#f0dfb2","#c9ad74","#e4cf9b"],22),a("#fff0c9",16,10,45,.16)):e==="uranus"?(n.fillStyle="#9fd2db",n.fillRect(0,0,512,256),a("#c8eef1",26,20,80,.25),a("#7fb9c8",16,8,36,.2)):(n.fillStyle="#3f62c6",n.fillRect(0,0,512,256),a("#6c8de7",24,14,54,.28),a("#a8bdf5",14,5,24,.35));const l=new en(t);return l.colorSpace=ue,l.wrapS=Ol,l.anisotropy=4,l}function hb(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.2,"rgba(255,255,255,.92)"),n.addColorStop(.52,"rgba(255,255,255,.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),t.globalCompositeOperation="lighter",t.strokeStyle="rgba(255,255,255,.55)",t.lineWidth=1,t.beginPath(),t.moveTo(32,8),t.lineTo(32,56),t.moveTo(8,32),t.lineTo(56,32),t.stroke();const i=new en(e);return i.colorSpace=ue,i}function ub(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,26);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.16,"rgba(255,255,255,.72)"),n.addColorStop(.5,"rgba(255,255,255,.14)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),t.globalCompositeOperation="lighter";for(const s of[0,Math.PI/2,Math.PI/4,-Math.PI/4]){t.save(),t.translate(32,32),t.rotate(s);const r=t.createLinearGradient(-30,0,30,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.32,"rgba(255,255,255,.28)"),r.addColorStop(.5,"rgba(255,255,255,.92)"),r.addColorStop(.68,"rgba(255,255,255,.28)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(-30,-.55,60,1.1),t.restore()}const i=new en(e);return i.colorSpace=ue,i}function db(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.translate(64,68);const n=t.createRadialGradient(0,4,4,0,4,58);n.addColorStop(0,"rgba(255,226,155,.42)"),n.addColorStop(.48,"rgba(255,194,105,.12)"),n.addColorStop(1,"rgba(255,170,70,0)"),t.fillStyle=n,t.fillRect(-64,-64,128,128);const i=t.createLinearGradient(-26,-18,26,38);i.addColorStop(0,"#fffdf0"),i.addColorStop(.2,"#ffe8ac"),i.addColorStop(.56,"#ffc15a"),i.addColorStop(.82,"#dd982e"),i.addColorStop(1,"#9f641a"),t.shadowColor="rgba(255,205,115,.95)",t.shadowBlur=16,t.fillStyle=i,t.strokeStyle="rgba(255,248,220,.95)",t.lineWidth=1.2,t.beginPath(),t.moveTo(-7,-22),t.bezierCurveTo(-4,-10,-23,0,-27,20),t.bezierCurveTo(-30,32,-37,38,-43,41),t.quadraticCurveTo(0,51,43,41),t.bezierCurveTo(37,38,30,32,27,20),t.bezierCurveTo(23,0,4,-10,7,-22),t.closePath(),t.fill(),t.shadowBlur=0,t.strokeStyle="rgba(128,76,16,.88)",t.lineWidth=2.6,t.stroke(),t.strokeStyle="rgba(255,248,220,.75)",t.lineWidth=.9,t.stroke(),t.shadowBlur=6,t.beginPath(),t.arc(0,-27,7.5,Math.PI*.12,Math.PI*.88,!0),t.strokeStyle="#ffe9b1",t.lineWidth=2.4,t.stroke(),t.shadowBlur=0,t.strokeStyle="rgba(255,255,240,.62)",t.lineWidth=2,t.beginPath(),t.moveTo(-17,-2),t.bezierCurveTo(-25,12,-26,25,-31,35),t.stroke(),t.fillStyle="#c8892c",t.beginPath(),t.arc(0,46,5.6,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,244,203,.85)",t.beginPath(),t.arc(-2,44,2,0,Math.PI*2),t.fill();const s=new en(e);return s.colorSpace=ue,s}function fb(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.translate(64,68);const n=t.createRadialGradient(0,4,2,0,4,55);n.addColorStop(0,"rgba(220,244,255,.38)"),n.addColorStop(.5,"rgba(154,212,255,.12)"),n.addColorStop(1,"rgba(120,170,255,0)"),t.fillStyle=n,t.fillRect(-64,-64,128,128);const i=t.createRadialGradient(-12,-15,3,4,6,37);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.16,"rgba(229,248,255,.98)"),i.addColorStop(.42,"rgba(151,217,255,.78)"),i.addColorStop(.72,"rgba(91,158,229,.55)"),i.addColorStop(.92,"rgba(67,124,196,.3)"),i.addColorStop(1,"rgba(50,100,170,.08)"),t.shadowColor="rgba(185,228,255,.9)",t.shadowBlur=18,t.fillStyle=i,t.beginPath(),t.arc(0,3,34,0,Math.PI*2),t.fill(),t.shadowBlur=0,t.strokeStyle="rgba(176,219,255,.72)",t.lineWidth=2.2,t.stroke(),t.strokeStyle="rgba(255,255,255,.5)",t.lineWidth=.9,t.stroke(),t.fillStyle="rgba(255,255,255,.8)",t.beginPath(),t.ellipse(-13,-12,8,5.5,-.55,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,.36)",t.beginPath(),t.ellipse(9,17,6,3.4,.6,0,Math.PI*2),t.fill();const s=t.createLinearGradient(-10,-33,10,-25);s.addColorStop(0,"#fff2c6"),s.addColorStop(1,"#c68b33"),t.fillStyle=s,t.beginPath(),t.moveTo(-10,-31),t.lineTo(10,-31),t.lineTo(8,-24),t.lineTo(-8,-24),t.closePath(),t.fill(),t.strokeStyle="rgba(255,240,190,.95)",t.lineWidth=1.6,t.beginPath(),t.arc(0,-35,5,Math.PI*.12,Math.PI*.88,!0),t.stroke();const r=new en(e);return r.colorSpace=ue,r}function Qp(e=!1){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d");n.translate(64,66);const i=e?.56:1,s=n.createRadialGradient(0,4,3,0,4,56);s.addColorStop(0,`rgba(255,142,126,${.4*i})`),s.addColorStop(.48,`rgba(205,56,66,${.15*i})`),s.addColorStop(1,"rgba(160,28,42,0)"),n.fillStyle=s,n.fillRect(-64,-64,128,128);const r=n.createRadialGradient(-12,-15,3,2,4,37);r.addColorStop(0,"#fff8f2"),r.addColorStop(.14,"#ffd8cd"),r.addColorStop(.38,"#ec6a68"),r.addColorStop(.66,"#c62f3d"),r.addColorStop(.88,"#8f1728"),r.addColorStop(1,"#5d0c18"),n.shadowColor=`rgba(232,92,90,${e?.34:.55})`,n.shadowBlur=e?10:15,n.fillStyle=r,n.beginPath(),n.arc(0,3,34,0,Math.PI*2),n.fill(),n.shadowBlur=0,n.strokeStyle="rgba(103,22,32,.95)",n.lineWidth=2.6,n.stroke(),n.strokeStyle="rgba(255,208,178,.55)",n.lineWidth=.9,n.stroke(),n.fillStyle="rgba(255,255,255,.78)",n.beginPath(),n.ellipse(-13,-13,8,5.2,-.55,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,.26)",n.beginPath(),n.ellipse(10,17,5.5,3,.65,0,Math.PI*2),n.fill();const a=n.createLinearGradient(-11,-35,11,-25);a.addColorStop(0,"#fff4cc"),a.addColorStop(.55,"#f0c46b"),a.addColorStop(1,"#b97b28"),n.fillStyle=a,n.beginPath(),n.moveTo(-11,-31),n.lineTo(11,-31),n.lineTo(8,-23),n.lineTo(-8,-23),n.closePath(),n.fill(),n.strokeStyle="rgba(255,242,198,.95)",n.lineWidth=1.5,n.beginPath(),n.arc(0,-36,5.4,Math.PI*.12,Math.PI*.88,!0),n.stroke();const o=new en(t);return o.colorSpace=ue,o}function pb(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.translate(64,68);const n=t.createRadialGradient(0,2,4,0,2,58);n.addColorStop(0,"rgba(255,216,144,.32)"),n.addColorStop(.5,"rgba(222,160,74,.1)"),n.addColorStop(1,"rgba(190,120,40,0)"),t.fillStyle=n,t.fillRect(-64,-64,128,128),t.shadowColor="rgba(255,211,134,.5)",t.shadowBlur=12;const i=t.createLinearGradient(-26,-10,28,34);i.addColorStop(0,"#fff6de"),i.addColorStop(.55,"#f3dfb4"),i.addColorStop(1,"#d7b374"),t.fillStyle=i,t.strokeStyle="rgba(117,73,22,.9)",t.lineWidth=2,t.beginPath(),t.roundRect(-26,-8,52,40,3),t.fill(),t.stroke();const s=t.createLinearGradient(-31,-22,31,-4);s.addColorStop(0,"#fffbea"),s.addColorStop(.52,"#ffe9b8"),s.addColorStop(1,"#d7ae68"),t.fillStyle=s,t.beginPath(),t.roundRect(-31,-20,62,13,3),t.fill(),t.stroke(),t.fillStyle="#c43544",t.fillRect(-5,-20,10,52),t.fillStyle="rgba(255,150,145,.6)",t.fillRect(-4,-20,2,52),t.fillStyle="#d8a44d",t.fillRect(-26,-13,52,4),t.shadowBlur=6,t.fillStyle="#c43544",t.beginPath(),t.ellipse(-13,-27,12,7,-.35,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(13,-27,12,7,.35,0,Math.PI*2),t.fill(),t.fillStyle="#f0c56a",t.beginPath(),t.arc(0,-26,4.4,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(120,36,43,.8)",t.lineWidth=1.1,t.beginPath(),t.ellipse(-13,-27,12,7,-.35,0,Math.PI*2),t.stroke(),t.beginPath(),t.ellipse(13,-27,12,7,.35,0,Math.PI*2),t.stroke(),t.fillStyle="#b92e3d",t.beginPath(),t.moveTo(-5,-20),t.lineTo(-13,-8),t.lineTo(-6,-10),t.lineTo(-2,-19),t.closePath(),t.fill(),t.beginPath(),t.moveTo(5,-20),t.lineTo(13,-8),t.lineTo(6,-10),t.lineTo(2,-19),t.closePath(),t.fill();const r=new en(e);return r.colorSpace=ue,r}function mb(){const s=new Float32Array([-.5,0,.5,.5,0,.5,0,1,.5,.5,0,-.5,-.5,0,-.5,0,1,-.5,-.5,0,.5,-.5,0,-.5,0,1,-.5,-.5,0,.5,0,1,-.5,0,1,.5,.5,0,-.5,.5,0,.5,0,1,.5,.5,0,-.5,0,1,.5,0,1,-.5]),r=new le;return r.setAttribute("position",new Ot(s,3)),r}function gb(){const t=document.createElement("canvas");t.width=t.height=1024;const n=t.getContext("2d"),i=ln(88121),s=n.createRadialGradient(1024*.5,1024*.56,20,1024*.5,1024*.5,1024*.72);s.addColorStop(0,"#10263a"),s.addColorStop(.42,"#0b1c2d"),s.addColorStop(1,"#050e1a"),n.fillStyle=s,n.fillRect(0,0,1024,1024),n.globalCompositeOperation="lighter";for(let a=0;a<22;a++){const o=i()*1024,l=4+i()*18,c=n.createLinearGradient(0,o,1024,o+120);c.addColorStop(0,"rgba(70,118,151,0)"),c.addColorStop(.4,`rgba(76,132,166,${.018+i()*.025})`),c.addColorStop(1,"rgba(70,118,151,0)"),n.fillStyle=c,n.beginPath(),n.moveTo(-20,o),n.bezierCurveTo(1024*.3,o-24,1024*.7,o+26,1044,o-8),n.lineTo(1044,o-8+l),n.bezierCurveTo(1024*.7,o+26+l,1024*.3,o-24+l,-20,o+l),n.closePath(),n.fill()}for(let a=0;a<5200;a++){const o=i()*1024,l=i()*1024,c=.5+Math.pow(i(),2.2)*2.4,h=.03+i()*.12;n.fillStyle=i()<.76?`rgba(199,225,243,${h})`:`rgba(255,225,164,${h*.8})`,n.beginPath(),n.arc(o,l,c,0,Math.PI*2),n.fill()}for(let a=0;a<30;a++){const o=i()*1024,l=i()*1024,c=24+i()*120,h=n.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(170,202,224,0.045)"),h.addColorStop(1,"rgba(170,202,224,0)"),n.fillStyle=h,n.beginPath(),n.arc(o,l,c,0,Math.PI*2),n.fill()}n.globalCompositeOperation="source-over";const r=new en(t);return r.colorSpace=ue,r}class _b{constructor(t,n={}){this.canvas=t,this.settings=n.settings,this.onPhase=n.onPhase||(()=>{}),this.onTreeReady=n.onTreeReady||(()=>{}),this.onFps=n.onFps||(()=>{}),this.onMemoryRequest=n.onMemoryRequest||(()=>{}),this.starElement=n.starElement||null,this.memoryHitTargets=[],this.memoryHitMaterial=new oi({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,colorWrite:!1}),this.mobile=window.matchMedia("(max-width: 760px)").matches,this.width=window.innerWidth,this.height=window.innerHeight,this.pixelRatio=Math.min(window.devicePixelRatio||1,this.mobile?1.65:1.9),this.count=this.mobile?_t.tree.mobileCount:_t.tree.count,this.phase="intro",this.paused=!1,this.buildProgress=0,this.buildStart=0,this.morph=0,this.morphTarget=0,this.kick=0,this.kickAt=-10,this.elapsed=0,this.starPulse=0,this.starVisible=0,this.yaw=0,this.yawTarget=0,this.pitch=0,this.pitchTarget=0,this.roll=0,this.rollTarget=0,this.galaxyView=0,this.galaxySpin=0,this.galaxySpinTarget=0,this.galaxyZoom=.9,this.galaxyZoomTarget=.9,this.galaxySpinAxis=new B(fn.out[0]*-fn.planeSin+fn.up[0]*fn.planeCos,fn.out[1]*-fn.planeSin+fn.up[1]*fn.planeCos,fn.out[2]*-fn.planeSin+fn.up[2]*fn.planeCos).normalize(),this.lastInteraction=-10,this.distance=this.mobile?_t.camera.mobileDistance+1:_t.camera.position[2]+1,this.distanceTarget=this.mobile?_t.camera.mobileDistance:_t.camera.position[2],this.cameraTargetY=this.mobile?-.15:_t.camera.target[1],this.cameraPan=0,this.layoutPanTarget=0,this.layoutTransition=null,this.splitLayout=!1,this.clock=new mg,this.raycaster=new gg,this.pointer=new Nt,this.pointers=new Map,this.downInfo=null,this.pinching=!1,this.pinchStartDistance=0,this.colorMaterials=[],this._tmpVec=new B,this._cameraBasePos=new B,this._cameraBaseTarget=new B,this._cameraGalaxyPos=new B,this._cameraGalaxyTarget=new B,this._cameraLookAt=new B,this._starScreenX=null,this._starScreenY=null,this._starScreenVisible=null,this._backgroundKey="",this._fps={frames:0,t:0,value:60,lowStreak:0,janks:0,pendingReduce:!1,lastReduceAt:-10},this.initRenderer(),this.initScene(),this.createBackground(),this.createSky(),this.createGalaxyBackdrop(),this.createGroundGlow(),this.createGroundSnow(),this.createTree(),this.createStar(),this.createWishBurst(),this.bindEvents(),this.resize(),this.clock.start(),this.animate=this.animate.bind(this),requestAnimationFrame(this.animate)}initRenderer(){this.renderer=new fg({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setClearColor(328967,1),this.renderer.outputColorSpace=ue,this.renderer.toneMapping=lc,this.renderer.toneMappingExposure=.95,this.composer=new vg(this.renderer),this.composer.setPixelRatio(this.pixelRatio),this.renderPass=new yg(this.scene||new Uu,new Un),this.bloom=new dr(new Nt(this.width,this.height),.72,.52,.58),this.outputPass=new xg}initScene(){this.scene=new Uu,this.scene.background=new Z(328967),this.scene.fog=new Cd(397599,.0032),this.camera=new Un(this.mobile?_t.camera.mobileFov:_t.camera.fov,this.width/this.height,.1,400),this.camera.position.set(0,2.2,this.distance),this.camera.lookAt(new B(0,this.cameraTargetY,0)),this.treeGroup=new mn,this.scene.add(this.treeGroup),this.renderPass.scene=this.scene,this.renderPass.camera=this.camera,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(this.outputPass)}createBackground(){this.backgroundGroup=new mn,this.backgroundGroup.name="nordic-background",this.backgroundGroup.visible=!1,this.scene.add(this.backgroundGroup),this.createAuroraDome(),this.createBackgroundGround(),this.createMountainRing({radius:230,baseY:-17,minHeight:24,maxHeight:68,baseColor:"#040d16",midColor:"#071421",peakColor:"#788fa0",seed:8.63,segments:240,center:-Math.PI/2,halfArc:Math.PI/3,edgeFade:.18}),this.createMountainRing({radius:170,baseY:-14,minHeight:12,maxHeight:36,baseColor:"#030b12",midColor:"#06111c",peakColor:"#536d7f",seed:19.7,segments:200,center:-Math.PI/2,halfArc:Math.PI/3,edgeFade:.16}),this.createMountainRing({radius:125,baseY:-11.5,minHeight:3,maxHeight:9,baseColor:"#03080e",midColor:"#050d15",peakColor:"#304751",seed:31.2,segments:160,center:-Math.PI/2,halfArc:Math.PI/3,edgeFade:.14}),this.createVillage(),this.createBackgroundPines()}createAuroraDome(){const t=new sr(280,48,28);this.auroraMaterial=new ke({uniforms:{uTime:{value:0},uAurora:{value:new Z("#24c987")},uHorizon:{value:new Z("#05111d")},uZenith:{value:new Z("#010309")}},vertexShader:sb,fragmentShader:rb,side:Tn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!0});const n=new Ce(t,this.auroraMaterial);n.renderOrder=-100,n.frustumCulled=!1,this.backgroundGroup.add(n)}createBackgroundGround(){const t=gb(),n=new oi({map:t,color:16777215,fog:!0}),i=new Ce(new Pd(480,180),n);i.rotation.x=-Math.PI/2,i.position.y=-9.9,i.frustumCulled=!1,this.backgroundGroup.add(i)}createMountainRing(t){const{radius:n,baseY:i,minHeight:s,maxHeight:r,baseColor:a,midColor:o,peakColor:l,seed:c,segments:h=160,center:u=-Math.PI/2,halfArc:d=Math.PI/2,edgeFade:p=.3}=t,g=[],_=[],m=[],f=new Z(a),y=new Z(o),x=new Z(l),M=ln(Math.floor(c*1e3)+17),A=new Float32Array(h);for(let v=0;v<h;v++)A[v]=M();const b=v=>A[(v+h)%h];for(let v=0;v<=h;v++){const S=v/h*Math.PI*2,I=b(v),L=(b(v-1)+I*2+b(v+1))/4,D=1+.022*Math.sin(S*3+c)+.014*Math.sin(S*9-c*2)+(I-.5)*.035,G=n*D,N=.07*Math.sin(S*47+c*3.7),V=.24+.58*L+.18*Math.sin(S*2.6+c*.7)+.1*Math.sin(S*6.1+c*1.3)+N,H=s+(r-s)*Ln(V,.12,1),nt=Math.atan2(Math.sin(S-u),Math.cos(S-u)),st=1-ys(d-p,d,Math.abs(nt)),rt=H*st,vt=i+rt*.72,It=i+rt,Y=G+rt*.055,J=Math.cos(S),ut=Math.sin(S);g.push(J*G,i,ut*G),g.push(J*(G+rt*.018),vt,ut*(G+rt*.018)),g.push(J*Y,It,ut*Y),_.push(f.r,f.g,f.b),_.push(y.r,y.g,y.b),_.push(x.r,x.g,x.b)}for(let v=0;v<h;v++){const S=v*3,I=(v+1)*3;for(let L=0;L<2;L++){const D=S+L,G=D+1,N=I+L,V=N+1;m.push(D,G,N,G,V,N)}}const E=new le;E.setAttribute("position",new xe(g,3)),E.setAttribute("color",new xe(_,3)),E.setIndex(m);const R=new oi({vertexColors:!0,side:Nn,fog:!0}),z=new Ce(E,R);z.frustumCulled=!1,this.backgroundGroup.add(z)}createVillage(){const t=ln(71435),n=this.mobile?38:60,i=-Math.PI/2,s=.8,r=new wa(1,1,1),a=mb(),o=new oi({color:16777215,fog:!0}),l=new oi({color:16777215,fog:!0,side:Nn}),c=new Eh(r,o,n),h=new Eh(a,l,n);c.frustumCulled=!1,h.frustumCulled=!1;const u=[new Z("#2b1d20"),new Z("#192630"),new Z("#27221e"),new Z("#332426"),new Z("#1b2833")],d=[new Z("#8ca5b6"),new Z("#a7bdc9"),new Z("#758e9e")],p=[new Z("#121e28"),new Z("#241c1b")],g=[],_=[],m=[],f=[],y=new ve,x=new ur,M=new wi,A=new B,b=new B;for(let vt=0;vt<n;vt++){const It=(vt+t()*.8)/n*2-1,Y=i+It*s,J=64+t()*44,ut=1.8+t()*1.9,lt=2+t()*2.2,Dt=1.2+t()*1.7,gt=-9.84+(t()-.5)*.08,$t=Math.cos(Y)*J,Jt=Math.sin(Y)*J,Xt=Y+Math.PI/2+(t()-.5)*.7;x.setFromEuler(M.set(0,Xt,0)),A.set($t,gt+Dt/2,Jt),b.set(ut,Dt,lt),y.compose(A,x,b),c.setMatrixAt(vt,y),c.setColorAt(vt,u[Math.floor(t()*u.length)]);const U=.55+t()*.6;A.set($t,gt+Dt,Jt),b.set(ut*1.14,U,lt*1.14),y.compose(A,x,b),h.setMatrixAt(vt,y);const an=t()<.76?d[Math.floor(t()*d.length)]:p[Math.floor(t()*p.length)];h.setColorAt(vt,an);const jt=-Math.cos(Y),Kt=-Math.sin(Y),kt=-Math.sin(Y),de=Math.cos(Y),Bt=J-lt*.56,P=3+Math.floor(t()*2);for(let w=0;w<P;w++){const W=(t()-.5)*ut*.58,j=Math.cos(Y)*Bt+jt*.06+kt*W,it=Math.sin(Y)*Bt+Kt*.06+de*W,K=gt+Dt*(.34+t()*.32);g.push(j,K,it);const wt=t(),ct=wt<.58?new Z("#ffd27a"):wt<.84?new Z("#ffb15f"):new Z("#fff1c7");_.push(ct.r,ct.g,ct.b)}if(vt%4===0){const w=Math.cos(Y)*(J-3.4),W=Math.sin(Y)*(J-3.4);m.push(w,gt+1.9,W);const j=new Z("#ffd49a");f.push(j.r,j.g,j.b)}}c.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),h.instanceColor&&(h.instanceColor.needsUpdate=!0),this.backgroundGroup.add(c),this.backgroundGroup.add(h);const E=new le;E.setAttribute("position",new xe(g,3)),E.setAttribute("color",new xe(_,3));const R=gi(64,[[0,"rgba(255,255,255,1)"],[.18,"rgba(255,244,201,1)"],[.52,"rgba(255,190,95,.36)"],[1,"rgba(255,150,50,0)"]]),z=new bn({map:R,color:16777215,size:1,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.94,blending:te,depthWrite:!1,fog:!1}),v=new qe(E,z);v.frustumCulled=!1,v.renderOrder=1,this.backgroundGroup.add(v);const S=E.clone(),I=new bn({map:R,color:16777215,size:2.8,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.14,blending:te,depthWrite:!1,fog:!1}),L=new qe(S,I);L.frustumCulled=!1,L.renderOrder=1,this.backgroundGroup.add(L);const D=new le;D.setAttribute("position",new xe(m,3)),D.setAttribute("color",new xe(f,3));const G=new bn({map:R,color:16777215,size:1.7,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.86,blending:te,depthWrite:!1,fog:!1}),N=new qe(D,G);N.frustumCulled=!1,N.renderOrder=1,this.backgroundGroup.add(N);const V=[],H=ln(55107);for(let vt=0;vt<46;vt++){const It=i+(H()*2-1)*s,Y=66+H()*42;V.push(Math.cos(It)*Y,-8.65+H()*1.6,Math.sin(It)*Y)}const nt=new le;nt.setAttribute("position",new xe(V,3));const st=new bn({map:R,color:16763274,size:4.2,sizeAttenuation:!0,transparent:!0,opacity:.055,blending:te,depthWrite:!1,fog:!1}),rt=new qe(nt,st);rt.frustumCulled=!1,rt.renderOrder=1,this.backgroundGroup.add(rt),this.villageLights=v}createBackgroundPines(){const t=ln(99817),n=this.mobile?80:160,i=this.mobile?4:8,s=n+i,r=Math.PI/6,a=Math.PI/3-.08,o=new Yl(1,1,7,1),l=new oi({color:16777215,fog:!0}),c=new Eh(o,l,s);c.frustumCulled=!1;const h=new ve,u=new ur,d=new wi,p=new B,g=new B,_=[new Z("#071820"),new Z("#082126"),new Z("#0a2a2a"),new Z("#06141c"),new Z("#0d3030")];for(let m=0;m<s;m++){let f,y,x,M;m<n?(f=r+(t()*2-1)*a,y=95+Math.pow(t(),.75)*125,x=7+t()*13+(y>170?4:0),M=1.2+t()*2):(f=-Math.PI/2+(t()*2-1)*.7,y=120+t()*65,x=7+t()*8,M=1.1+t()*1.7),u.setFromEuler(d.set(0,t()*Math.PI,0)),p.set(Math.cos(f)*y,-9.84+x/2,Math.sin(f)*y),g.set(M,x,M),h.compose(p,u,g),c.setMatrixAt(m,h),c.setColorAt(m,_[Math.floor(t()*_.length)])}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),this.backgroundGroup.add(c)}createSky(){const t=this.mobile?1100:2100,n=ln(55117),i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t),o=new Z("#fff0cc"),l=new Z("#b7c8ef"),c=new Z("#ffffff"),h=new Z;for(let p=0;p<t;p++){const g=45+n()*95,_=n()*Math.PI*2,m=Math.acos(n()*2-1),f=Math.sin(m)*Math.cos(_)*g,y=Math.cos(m)*g*.62,x=Math.sin(m)*Math.sin(_)*g-12;i[p*3]=f,i[p*3+1]=y,i[p*3+2]=x;const M=n();h.copy(M<.62?o:M<.86?l:c),s[p*3]=h.r,s[p*3+1]=h.g,s[p*3+2]=h.b,r[p]=.4+Math.pow(n(),1.7)*1.35,a[p]=n()}const u=new le;u.setAttribute("position",new Ot(i,3)),u.setAttribute("aColor",new Ot(s,3)),u.setAttribute("aSize",new Ot(r,1)),u.setAttribute("aSeed",new Ot(a,1));const d=new ke({uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio}},vertexShader:tb,fragmentShader:eb,transparent:!0,depthWrite:!1,depthTest:!1,blending:te});this.sky=new qe(u,d),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.scene.add(this.sky),this.halo=new Yn(new cn({map:gi(256,[[0,"rgba(255,255,255,.8)"],[.18,"rgba(255,255,255,.35)"],[.5,"rgba(255,255,255,.08)"],[1,"rgba(255,255,255,0)"]]),color:new Z(this.currentTheme().main),transparent:!0,opacity:.07,blending:te,depthWrite:!1,depthTest:!1})),this.halo.scale.set(46,46,1),this.halo.position.set(0,1.2,-25),this.scene.add(this.halo)}createGalaxyBackdrop(){const t=ln(73421),n=this.mobile,i=[{count:n?4e3:8e3,size:1.05,opacity:.95,map:gi(64,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]])},{count:n?1500:3e3,size:2.5,opacity:.9,map:gi(64,[[0,"rgba(255,255,255,1)"],[.18,"rgba(255,255,255,.78)"],[.52,"rgba(255,255,255,.16)"],[1,"rgba(255,255,255,0)"]])},{count:n?400:800,size:4.4,opacity:.98,map:ub()}],s=[new Z("#fff6e2"),new Z("#fff0cc"),new Z("#ffffff"),new Z("#c9d9ff"),new Z("#ffd8c2"),new Z("#e8ebff")],r=new Z;this.galaxyBackdrop=new mn,this.galaxyBackdropMaterials=[];for(const a of i){const o=new Float32Array(a.count*3),l=new Float32Array(a.count*3);for(let d=0;d<a.count;d++){const p=140+t()*150,g=t()*Math.PI*2,_=Math.acos(t()*2-1);o[d*3]=Math.sin(_)*Math.cos(g)*p,o[d*3+1]=Math.cos(_)*p*.72,o[d*3+2]=Math.sin(_)*Math.sin(g)*p-20;const m=s[Math.floor(t()*s.length)],f=.62+t()*.44;r.copy(m).multiplyScalar(f),l[d*3]=r.r,l[d*3+1]=r.g,l[d*3+2]=r.b}const c=new le;c.setAttribute("position",new Ot(o,3)),c.setAttribute("color",new Ot(l,3));const h=new bn({map:a.map,color:new Z("#ffffff"),size:a.size,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,blending:te,depthWrite:!1,depthTest:!1});h.userData.baseOpacity=a.opacity;const u=new qe(c,h);u.frustumCulled=!1,u.renderOrder=-5,this.galaxyBackdrop.add(u),this.galaxyBackdropMaterials.push(h)}this.galaxyBackdrop.visible=!1,this.scene.add(this.galaxyBackdrop)}createGroundGlow(){const t=gi(256,[[0,"rgba(255,255,255,.72)"],[.3,"rgba(255,255,255,.23)"],[.7,"rgba(255,255,255,.03)"],[1,"rgba(255,255,255,0)"]]);this.ground=new Ce(new ir(30,30),new oi({map:t,color:new Z(this.currentTheme().main),transparent:!0,opacity:.1,blending:te,depthWrite:!1,depthTest:!0})),this.ground.rotation.x=-Math.PI/2,this.ground.position.set(0,_t.tree.topY-_t.tree.height-.02,1.5),this.treeGroup.add(this.ground)}createGroundSnow(){const t=this.mobile?14e3:3e4,n=ln(49217),i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t),l=_t.tree.topY-_t.tree.height,c=new Z("#fff5d8"),h=new Z("#ffd78e"),u=new Z("#d7e8ff");for(let p=0;p<t;p++){const g=n()<.44,_=g?.4+Math.pow(n(),.68)*16:16+Math.pow(n(),.65)*44,m=n()*Math.PI*2,f=Math.pow(n(),2.2)*(g?.42:.18);i[p*3]=Math.cos(m)*_+(n()-.5)*.7,i[p*3+1]=l+f-.04,i[p*3+2]=Math.sin(m)*_*.86+(n()-.5)*.7;const y=n(),x=y<.64?c:y<.84?h:u;s[p*3]=x.r,s[p*3+1]=x.g,s[p*3+2]=x.b;const M=n()<.02;r[p]=M?2.4+n()*2:.45+Math.pow(n(),1.5)*1.35,o[p]=M?.16+n()*.14:.24+n()*.38,a[p]=n()}const d=new le;d.setAttribute("position",new Ot(i,3)),d.setAttribute("aColor",new Ot(s,3)),d.setAttribute("aSize",new Ot(r,1)),d.setAttribute("aSeed",new Ot(a,1)),d.setAttribute("aBright",new Ot(o,1)),this.groundSnowMaterial=new ke({uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uReveal:{value:0}},vertexShader:nb,fragmentShader:ib,transparent:!0,depthWrite:!1,depthTest:!0,blending:te}),this.groundSnow=new qe(d,this.groundSnowMaterial),this.groundSnow.frustumCulled=!1,this.groundSnow.visible=!1,this.groundSnow.renderOrder=1,this.treeGroup.add(this.groundSnow)}currentTheme(){return this.theme||{main:"#ffd27a",light:"#ffe9b8",accent:"#ff9a3c",star:"#ffe9a0",colors:["#ffd27a","#ffe9a0","#ff9a3c","#ffeecb"]}}createGlowMaterial(t,n={}){const i=[...t];for(;i.length<5;)i.push(i[i.length-1]||"#ffffff");const s=new ke({uniforms:{uTime:{value:0},uBuild:{value:0},uMorph:{value:0},uKick:{value:0},uPixelRatio:{value:this.pixelRatio},uSizeScale:{value:n.sizeScale??1},uMorphFade:{value:n.morphFade??0},uFlare:{value:n.flare??1},uOpacity:{value:n.opacity??1},uRevealGlow:{value:n.revealGlow??0},uAssemble:{value:n.useCloud?0:1},uCloudAlpha:{value:0},uCloudExpand:{value:n.useCloud?.35:1},uGalaxyShift:{value:0},uGalaxyCenterDepth:{value:Math.hypot(Ut.cameraOffsetX,Ut.cameraOffsetY,Ut.cameraOffsetZ)},uGalaxyDepthRange:{value:110},uGalaxySpin:{value:0},uGalaxySpinAxis:{value:this.galaxySpinAxis.clone()},uGalaxyCenter:{value:new B(0,Ut.centerY,Ut.centerZ)},uColor0:{value:new Z(i[0])},uColor1:{value:new Z(i[1])},uColor2:{value:new Z(i[2])},uColor3:{value:new Z(i[3])},uColor4:{value:new Z(i[4])}},vertexShader:KS,fragmentShader:ZS,transparent:!0,depthWrite:!1,depthTest:!0,blending:te});return s.userData.targets=i.map(r=>new Z(r)),s.userData.useCloud=!!n.useCloud,this.colorMaterials.push(s),s}setMaterialColors(t,n){const i=[...n];for(;i.length<5;)i.push(i[i.length-2]||i[i.length-1]||"#ffffff");t.userData.targets=i.slice(0,5).map(s=>new Z(s))}createPoints(t,n){const i=new le,s=t.position||t.positions;i.setAttribute("position",new Ot(s,3));const r=s.length/3;i.setAttribute("aScatter",new Ot(t.scatter||new Float32Array(r*3),3)),i.setAttribute("aCloud",new Ot(t.cloud||new Float32Array(r*3),3)),i.setAttribute("aSize",new Ot(t.size||t.sizes,1)),i.setAttribute("aTint",new Ot(t.tint||t.tints,1)),i.setAttribute("aSeed",new Ot(t.seed||t.seeds,1)),i.setAttribute("aDelay",new Ot(t.delay||t.delays,1)),i.setAttribute("aBright",new Ot(t.bright||t.brights,1)),i.setAttribute("aTwinkle",new Ot(t.twinkle||t.twinkles,1));const a=new qe(i,n);return a.frustumCulled=!1,a}createTree(){const t=qS(this.count);this.foliageMaterial=this.createGlowMaterial(this.currentTheme().colors,{sizeScale:1.2,flare:.65,opacity:.97,revealGlow:.35,useCloud:!0}),this.foliage=this.createPoints(t,this.foliageMaterial),this.foliage.renderOrder=2,this.treeGroup.add(this.foliage);const n=new oi({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1,side:Nn});this.hitCone=new Ce(new Yl(_t.tree.baseRadius*1.02,_t.tree.height,18,1,!0),n),this.hitCone.position.y=_t.tree.topY-_t.tree.height/2,this.treeGroup.add(this.hitCone);const i=$S(this.mobile?2800:4600,this.mobile?270:400);this.garlandMaterial=this.createGlowMaterial(this.lightPalette(),{sizeScale:.95,flare:.95,opacity:.74,revealGlow:1.8}),this.garlandCoreMaterial=this.createGlowMaterial(this.lightPalette(),{sizeScale:.5,flare:0,opacity:.88,revealGlow:2.2}),this.garlandBulbMaterial=this.createGlowMaterial(this.lightPalette(),{sizeScale:1.2,flare:2,opacity:.98,revealGlow:2.6}),this.garlandHaloMaterial=this.createGlowMaterial(this.lightPalette(),{sizeScale:2.1,flare:0,opacity:.045,revealGlow:1.2}),this.garlandSparkles=this.createPoints({position:i.positions,scatter:new Float32Array(i.lineCount*3),size:i.sizes,tint:i.tints,seed:i.seeds,delay:i.delays,bright:i.brights,twinkle:i.twinkles},this.garlandMaterial),this.garlandSparkles.renderOrder=3,this.treeGroup.add(this.garlandSparkles),this.garlandHalo=new qe(this.garlandSparkles.geometry,this.garlandHaloMaterial),this.garlandHalo.frustumCulled=!1,this.garlandHalo.renderOrder=2,this.treeGroup.add(this.garlandHalo),this.garlandCore=new qe(this.garlandSparkles.geometry,this.garlandCoreMaterial),this.garlandCore.frustumCulled=!1,this.garlandCore.renderOrder=4,this.treeGroup.add(this.garlandCore),this.garlandBulbs=this.createPoints({position:i.bulbPos,scatter:new Float32Array(i.bulbCount*3),size:i.bulbSizes,tint:i.bulbTints,seed:i.bulbSeeds,delay:i.bulbDelays,bright:i.bulbBrights,twinkle:i.bulbTwinkles},this.garlandBulbMaterial),this.garlandBulbs.renderOrder=3,this.treeGroup.add(this.garlandBulbs),this.createGarlandCharms(i);const s=jS(this.mobile?110:190);this.ornamentMaterial=this.createGlowMaterial(this.ornamentPalette(),{sizeScale:.9,flare:2.4,opacity:.82,morphFade:1}),this.ornaments=this.createPoints(s,this.ornamentMaterial),this.ornaments.renderOrder=4,this.treeGroup.add(this.ornaments),this.ornamentGlowMaterial=this.createGlowMaterial(this.ornamentPalette(),{sizeScale:2,flare:0,opacity:.1,morphFade:1}),this.ornamentGlow=this.createPoints(s,this.ornamentGlowMaterial),this.ornamentGlow.renderOrder=1,this.treeGroup.add(this.ornamentGlow),this.createGalaxyNebula(),this.createGalaxyDust(),this.createPlanets()}createGarlandCharms(t){this.charmsGroup=new mn,this.charms=[],this.treeGroup.add(this.charmsGroup);const n=db(),i=fb();this.redBallTexture=Qp(),this.softRedBallTexture=Qp(!0);const s=this.currentTheme().id==="gold"?this.softRedBallTexture:this.redBallTexture,r=pb();this.charmBellMaterial=new cn({map:n,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),this.charmCrystalMaterial=new cn({map:i,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),this.charmRedBallMaterial=new cn({map:s,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),this.charmGiftMaterial=new cn({map:r,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),this.charmBellMaterial.userData.baseOpacity=.98,this.charmCrystalMaterial.userData.baseOpacity=.9,this.charmRedBallMaterial.userData.baseOpacity=.96,this.charmGiftMaterial.userData.baseOpacity=.93;const a={goldBell:this.charmBellMaterial,crystal:this.charmCrystalMaterial,redBall:this.charmRedBallMaterial,gift:this.charmGiftMaterial},o={goldBell:[.64,.24],crystal:[.4,.16],redBall:[.56,.22],gift:[.62,.24]},l={goldBell:.016,crystal:.012,redBall:.014,gift:.01},c=ln(63901),h=this.mobile,u=h?40:60,d=h?5:8,p=["crystal","redBall","goldBell","crystal","gift","crystal","redBall","crystal","goldBell","gift"],g=(A,b)=>{const E=t.positions[A*3],R=t.positions[A*3+1],z=t.positions[A*3+2],v=Math.hypot(E,z)||1,S=.02+c()*.03,I=new Yn(a[b]);I.position.set(E+E/v*S,R-.06+(c()-.5)*.12,z+z/v*S);const[L,D]=o[b],G=L+c()*D;I.scale.setScalar(0),I.visible=!1,I.renderOrder=5,this.charmsGroup.add(I),this.charms.push({sprite:I,baseScale:G,delay:t.delays[A]??0,baseY:I.position.y,phase:c()*Math.PI*2,bob:l[b]})};for(let A=0;A<u;A++){const b=(A+.5)/u,E=Math.min(t.lineCount-1,Math.floor(b*t.lineCount));g(E,p[A%p.length])}const _=[];for(let A=0;A<t.lineCount;A++)_.push(t.positions[A*3+1]);const m=Math.min(..._),f=Math.max(..._),y=m+(f-m)*.38,x=[];for(let A=0;A<t.lineCount;A++)t.positions[A*3+1]<=y&&x.push(A);const M=["redBall","gift","goldBell","crystal","gift","redBall","crystal","goldBell"];for(let A=0;A<d;A++){const b=x[Math.floor(c()*x.length)];g(b,M[A%M.length])}this.charmMaterials=[this.charmBellMaterial,this.charmCrystalMaterial,this.charmRedBallMaterial,this.charmGiftMaterial],this.charmsGroup.visible=!1}createGalaxyNebula(){this.galaxyGroup=new mn,this.galaxyGroup.visible=!1,this.treeGroup.add(this.galaxyGroup);const t=this.currentTheme();this.galaxyCoreMaterial=new cn({map:gi(256,[[0,"rgba(255,255,255,.92)"],[.16,"rgba(255,255,255,.35)"],[.52,"rgba(255,255,255,.05)"],[1,"rgba(255,255,255,0)"]]),color:new Z(t.star),transparent:!0,opacity:0,blending:te,depthWrite:!1,depthTest:!1}),this.galaxyCore=new Yn(this.galaxyCoreMaterial),this.galaxyCore.scale.set(5,5,1),this.galaxyCore.renderOrder=-1,this.galaxyGroup.add(this.galaxyCore);const n=new Ce(new sr(9.5,20,14),this.memoryHitMaterial);n.userData={kind:"memory",type:"core",label:"星系中心",color:t.main},this.galaxyGroup.add(n),this.memoryHitTargets.push(n),this.galaxyBackdropMaskMaterial=new cn({map:gi(256,[[0,"rgba(0,0,0,.72)"],[.52,"rgba(0,0,0,.65)"],[.82,"rgba(0,0,0,.22)"],[1,"rgba(0,0,0,0)"]]),color:new Z("#000000"),transparent:!0,opacity:0,blending:nr,depthWrite:!1,depthTest:!1}),this.galaxyBackdropMask=new Yn(this.galaxyBackdropMaskMaterial),this.galaxyBackdropMask.scale.set(360,360,1),this.galaxyBackdropMask.renderOrder=-4,this.galaxyGroup.add(this.galaxyBackdropMask),this.galaxyHazeMaterial=new cn({map:gi(256,[[0,"rgba(255,255,255,.3)"],[.28,"rgba(255,255,255,.08)"],[.66,"rgba(255,255,255,.018)"],[1,"rgba(255,255,255,0)"]]),color:new Z(t.main),transparent:!0,opacity:0,blending:te,depthWrite:!1,depthTest:!1}),this.galaxyHazeSprites=[];const i=ln(88213),{right:s,up:r,out:a,planeCos:o,planeSin:l}=fn,c=(p,g,_)=>{const m=g*o-_*l,f=g*l+_*o;return[s[0]*p+a[0]*m+r[0]*f,s[1]*p+a[1]*m+r[1]*f,s[2]*p+a[2]*m+r[2]*f]},h=(p,g,_)=>[s[0]*p+a[0]*g+r[0]*_,s[1]*p+a[1]*g+r[1]*_,s[2]*p+a[2]*g+r[2]*_],u=200,d=Math.ceil(u/Ut.armCount);for(let p=0;p<14+u;p++){let g,_;if(p<14){const y=Math.pow(i(),1.2)*5.4,x=i()*Math.PI*2,M=i()*2-1,A=Math.sqrt(Math.max(0,1-M*M));g=h(Math.sin(x)*A*y,Math.cos(x)*A*y*.8,M*y),_=3.4+i()*3}else{const y=p-14,x=y%Ut.armCount,M=Math.floor(y/Ut.armCount),b=6+Math.min(.999,(M+.2+i()*.6)/d)*(Ut.diskRadius+3-6),R=x*(Math.PI*2/Ut.armCount)+Math.log(1+b/4)*1.55,z=Math.cos(R),v=Math.sin(R),S=Math.min(1,Math.max(0,(b-6)/(Ut.diskRadius-6))),I=ye(i,0,1.6+S*10.5);g=c(z*b-v*I,v*b+z*I,(i()-.5)*2.4),_=2.6+i()*3.8}const m=this.galaxyHazeMaterial,f=new Yn(m);f.position.set(g[0],g[1],g[2]),f.scale.set(_,_,1),f.renderOrder=-2,this.galaxyGroup.add(f),this.galaxyHazeSprites.push(f)}}createGalaxyDust(){const t=this.mobile?225e3:45e4,n=Math.round(t*.05),i=Math.round(t*.08),s=Math.round(t*.05),r=Math.round((t-n-i-s)*.75),a=n+i+s+r,o=ln(92831),l=new Float32Array(a*3),c=new Float32Array(a*3),{right:h,up:u,out:d,planeCos:p,planeSin:g}=fn,_=(b,E,R)=>{const z=E*p-R*g,v=E*g+R*p;return[h[0]*b+d[0]*z+u[0]*v,h[1]*b+d[1]*z+u[1]*v,h[2]*b+d[2]*z+u[2]*v]},m=(b,E,R)=>[h[0]*b+d[0]*E+u[0]*R,h[1]*b+d[1]*E+u[1]*R,h[2]*b+d[2]*E+u[2]*R],f=[[1,1,1],[.9,.9,.9],[1,.97,.95],[.9,.93,.98]];let y=0;const x=b=>{l[y*3]=b[0],l[y*3+1]=b[1],l[y*3+2]=b[2];const E=b[0]*d[0]+b[1]*d[1]+b[2]*d[2],R=Math.max(.6,Math.min(1.28,1+E/230)),z=f[Math.floor(o()*f.length)];c[y*3]=z[0]*R,c[y*3+1]=z[1]*R,c[y*3+2]=z[2]*R,y+=1};for(let b=0;b<n;b++){const E=Math.pow(o(),1.55)*5.4,R=o()*Math.PI*2,z=o()*2-1,v=Math.sqrt(Math.max(0,1-z*z));x(m(Math.sin(R)*v*E,Math.cos(R)*v*E*.82,z*E))}const M=Math.ceil(r/Ut.armCount);for(let b=0;b<r;b++){const E=b%Ut.armCount,R=Math.floor(b/Ut.armCount),z=Math.min(.999,(R+.1+o()*.8)/M),v=5.5+Math.pow(z,.8)*(Ut.diskRadius+4-5.5),I=E*(Math.PI*2/Ut.armCount)+Math.log(1+v/4)*1.55,L=Math.min(1,Math.max(0,(v-5.5)/(Ut.diskRadius-5.5))),G=o()<.82?2+Math.pow(L,.65)*16:1+Math.pow(L,.8)*6,N=Math.cos(I),V=Math.sin(I),H=ye(o,0,.24+L*1.4+v*.004),nt=ye(o,0,G),st=N*v+N*H-V*nt,rt=V*v+V*H+N*nt,vt=ye(o,0,.22+.5*(1-v/Ut.diskRadius));x(_(st,rt,vt))}for(let b=0;b<i;b++){const E=8+Math.pow(o(),.5)*(Ut.diskRadius+4-8),R=o()*Math.PI*2,z=Math.cos(R)*E+ye(o,0,.4+E*.024),v=Math.sin(R)*E+ye(o,0,.38+E*.022),S=ye(o,0,.28);x(_(z,v,S))}for(let b=0;b<s;b++){const E=Math.pow(o(),.75)*(Ut.diskRadius+14),R=o()*Math.PI*2,z=Math.cos(R)*E+ye(o,0,1),v=Math.sin(R)*E+ye(o,0,1),S=ye(o,0,2.5+3.5*o());x(_(z,v,S))}const A=new le;A.setAttribute("position",new Ot(l,3)),A.setAttribute("color",new Ot(c,3)),this.galaxyDustMaterial=new bn({map:hb(),color:new Z(this.currentTheme().main),size:.21,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,blending:te,depthWrite:!1,depthTest:!0}),this.galaxyDust=new qe(A,this.galaxyDustMaterial),this.galaxyDust.frustumCulled=!1,this.galaxyDust.renderOrder=1,this.galaxyGroup.add(this.galaxyDust)}createPlanets(){const{right:t,up:n,out:i,planeCos:s,planeSin:r}=fn,a=(_,m,f)=>{const y=Math.cos(m)*_,x=Math.sin(m)*_,M=x*s-f*r,A=x*r+f*s;return new B(t[0]*y+i[0]*M+n[0]*A,t[1]*y+i[1]*M+n[1]*A,t[2]*y+i[2]*M+n[2]*A)},o=[{kind:"mercury",radius:40,angle:.05,size:1.05,height:4,spin:.12},{kind:"venus",radius:38,angle:.83,size:1.3,height:-3,spin:.09},{kind:"earth",radius:41,angle:1.62,size:1.45,height:5,spin:.14},{kind:"mars",radius:39,angle:2.4,size:1.15,height:-4,spin:.11},{kind:"jupiter",radius:42,angle:3.18,size:2,height:6,spin:.2},{kind:"saturn",radius:37,angle:3.95,size:1.7,height:-5,spin:.16},{kind:"uranus",radius:40,angle:4.72,size:1.4,height:4,spin:.12},{kind:"neptune",radius:38,angle:5.5,size:1.3,height:-4,spin:.1}],l={mercury:"#a39d93",venus:"#e7ce8c",earth:"#4d8fe8",mars:"#c86a47",jupiter:"#d7b087",saturn:"#e0c98f",uranus:"#a5dce4",neptune:"#5474da"},c=ln(44107),h=gi(64,[[0,"rgba(255,255,255,1)"],[.32,"rgba(255,255,255,.72)"],[1,"rgba(255,255,255,0)"]]),u=gi(128,[[0,"rgba(255,255,255,.75)"],[.24,"rgba(255,255,255,.28)"],[.6,"rgba(255,255,255,.04)"],[1,"rgba(255,255,255,0)"]]),d=new B(-.48,.58,.66).normalize(),p=_=>_<=.04045?_/12.92:Math.pow((_+.055)/1.055,2.4),g=Math.PI*(3-Math.sqrt(5));this.planetsGroup=new mn,this.planetsGroup.visible=!1,this.galaxyGroup.add(this.planetsGroup),this.planets=[],this.planetPointMaterials=[],this.planetGlowMaterials=[],this.planetRingMaterials=[];for(const _ of o){const m=new mn;m.position.copy(a(_.radius,_.angle,_.height)),_.kind==="saturn"&&m.rotation.set(.15,0,.38);const f=new Ce(new sr(Math.max(2.3,_.size*1.7),18,12),this.memoryHitMaterial);f.userData={kind:"memory",type:"planet",id:_.kind,label:_.kind,color:l[_.kind]},m.add(f),this.memoryHitTargets.push(f);const x=cb(_.kind).image,A=x.getContext("2d").getImageData(0,0,x.width,x.height).data,b=Math.round(1800+_.size*_.size*260),E=new Float32Array(b*3),R=new Float32Array(b*3);for(let D=0;D<b;D++){const G=1-2*(D+.5)/b,N=Math.sqrt(Math.max(0,1-G*G)),V=g*D+c()*.22,H=Math.cos(V)*N,nt=Math.sin(V)*N,st=.96+c()*.06;E[D*3]=H*_.size*st,E[D*3+1]=G*_.size*st,E[D*3+2]=nt*_.size*st;const rt=(Math.atan2(nt,H)/(Math.PI*2)+1.2)%1,vt=(1-G)*.5,It=Math.min(x.width-1,Math.floor(rt*x.width)),J=(Math.min(x.height-1,Math.floor(vt*x.height))*x.width+It)*4,lt=(.38+.78*Math.max(0,H*d.x+G*d.y+nt*d.z))*(.9+c()*.1);R[D*3]=p(A[J]/255)*lt,R[D*3+1]=p(A[J+1]/255)*lt,R[D*3+2]=p(A[J+2]/255)*lt}const z=new le;z.setAttribute("position",new Ot(E,3)),z.setAttribute("color",new Ot(R,3));const v=new bn({map:h,color:new Z("#ffffff"),size:Math.max(.14,_.size*.07),sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,blending:te,depthWrite:!1,depthTest:!0}),S=new qe(z,v);S.frustumCulled=!1,S.renderOrder=0,m.add(S),this.planetPointMaterials.push(v),this.planets.push({points:S,spin:_.spin});const I=new cn({map:u,color:new Z(l[_.kind]),transparent:!0,opacity:0,blending:te,depthWrite:!1,depthTest:!1}),L=new Yn(I);if(L.scale.set(_.size*2,_.size*2,1),L.renderOrder=-1,m.add(L),this.planetGlowMaterials.push(I),_.kind==="saturn"){const D=Math.round(1400+_.size*_.size*190),G=new Float32Array(D*3),N=new Float32Array(D*3),V=new Z("#e5d1a0");for(let rt=0;rt<D;rt++){const vt=_.size*(1.35+c()*1),It=c()*Math.PI*2;G[rt*3]=Math.cos(It)*vt,G[rt*3+1]=(c()-.5)*_.size*.06,G[rt*3+2]=Math.sin(It)*vt;const Y=.5+c()*.5;N[rt*3]=V.r*Y,N[rt*3+1]=V.g*Y,N[rt*3+2]=V.b*Y}const H=new le;H.setAttribute("position",new Ot(G,3)),H.setAttribute("color",new Ot(N,3));const nt=new bn({map:h,color:new Z("#ffffff"),size:Math.max(.1,_.size*.05),sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,blending:te,depthWrite:!1,depthTest:!0}),st=new qe(H,nt);st.frustumCulled=!1,m.add(st),this.planetRingMaterials.push(nt)}this.planetsGroup.add(m)}}lightPalette(){return(Yf[this.settings.lightsMode]||Yf.warm).colors}ornamentPalette(){const t=this.settings.lightsMode;return t==="color"?["#ff6b76","#7ce2ac","#7fb8ff","#ffd166","#f0b4ff"]:t==="gold"?["#ffc75f","#ffdf9a","#ff9e3d","#fff1c7","#ffb755"]:["#fff3d6","#ffe3ad","#ffc97a","#ffffff","#ffb267"]}createStar(){const t=this.currentTheme(),n=new ke({uniforms:{uColor:{value:new Z(t.main)},uCore:{value:new Z(t.star)},uTime:{value:0},uPulse:{value:0},uVisibility:{value:0}},vertexShader:JS,fragmentShader:QS,transparent:!0,depthWrite:!1,depthTest:!1,blending:te,side:Nn});this.starMaterial=n,this.star=new Ce(new ir(7,7),n),this.star.position.set(0,_t.tree.starY,0),this.star.renderOrder=8,this.star.visible=!1,this.treeGroup.add(this.star),this.starHalo=new Yn(new cn({map:gi(256,[[0,"rgba(255,255,255,.56)"],[.14,"rgba(255,255,255,.14)"],[.46,"rgba(255,255,255,.025)"],[1,"rgba(255,255,255,0)"]]),color:new Z(t.main),transparent:!0,opacity:0,blending:te,depthWrite:!1,depthTest:!1})),this.starHalo.position.set(0,_t.tree.starY,-.1),this.starHalo.scale.set(4.8,4.8,1),this.starHalo.renderOrder=7,this.treeGroup.add(this.starHalo)}createWishBurst(){this.wishCount=260;const n=new Float32Array(260*3),i=new Float32Array(260*3),s=new Z("#fff4d0");for(let o=0;o<260;o++)n[o*3]=0,n[o*3+1]=_t.tree.starY,n[o*3+2]=0,i[o*3]=s.r,i[o*3+1]=s.g,i[o*3+2]=s.b;const r=new le;r.setAttribute("position",new Ot(n,3)),r.setAttribute("color",new Ot(i,3)),this.wishVel=new Float32Array(260*3);const a=new bn({color:16774352,size:.26,map:lb(),transparent:!0,opacity:0,blending:te,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0});this.wishPoints=new qe(r,a),this.wishPoints.position.y=0,this.wishPoints.visible=!1,this.wishPoints.frustumCulled=!1,this.wishPoints.renderOrder=10,this.treeGroup.add(this.wishPoints),this.wishActive=!1,this.wishStart=0,this.ringMaterial=new ke({uniforms:{uColor:{value:new Z(this.currentTheme().light)},uProgress:{value:0}},vertexShader:ab,fragmentShader:ob,transparent:!0,depthWrite:!1,depthTest:!1,blending:te,side:Nn}),this.ring=new Ce(new ir(4.5,4.5),this.ringMaterial),this.ring.position.set(0,_t.tree.starY,.05),this.ring.visible=!1,this.ring.renderOrder=9,this.treeGroup.add(this.ring),this.ringActive=!1,this.ringStart=0}setTheme(t){if(this.theme=t,this.charmRedBallMaterial&&this.softRedBallTexture&&this.redBallTexture){const n=t.id==="gold"?this.softRedBallTexture:this.redBallTexture;this.charmRedBallMaterial.map!==n&&(this.charmRedBallMaterial.map=n,this.charmRedBallMaterial.needsUpdate=!0)}this.setMaterialColors(this.foliageMaterial,t.colors),this.setMaterialColors(this.garlandMaterial,this.lightPalette()),this.setMaterialColors(this.garlandCoreMaterial,this.lightPalette()),this.setMaterialColors(this.garlandBulbMaterial,this.lightPalette()),this.setMaterialColors(this.garlandHaloMaterial,this.lightPalette()),this.setMaterialColors(this.ornamentMaterial,this.ornamentPalette()),this.setMaterialColors(this.ornamentGlowMaterial,this.ornamentPalette()),this.starMaterial.uniforms.uColor.value.set(t.main),this.starMaterial.uniforms.uCore.value.set(t.star),this.starHalo.material.color.set(t.main),this.halo.material.color.set(t.main),this.ground.material.color.set(t.main),this.ringMaterial.uniforms.uColor.value.set(t.light),this.wishPoints.material.color.set(t.light),this.galaxyCoreMaterial&&this.galaxyCoreMaterial.color.set(t.star),this.galaxyHazeMaterial&&this.galaxyHazeMaterial.color.set(t.main),this.galaxyDustMaterial&&this.galaxyDustMaterial.color.set(t.main)}refreshBackground(){if(!this.scene)return;const t=this.phase==="build"||this.phase==="tree",n=t&&this.settings.backgroundMode==="solid",i=n?this.settings.backgroundColor||"#071421":328967,s=`${t?1:0}|${n?1:0}|${i}`;s!==this._backgroundKey&&(this._backgroundKey=s,this.backgroundGroup&&(this.backgroundGroup.visible=t&&!n),this.sky&&(this.sky.visible=!(t&&n)),this.scene.background.set(i))}setLightsMode(){this.garlandMaterial&&(this.setMaterialColors(this.garlandMaterial,this.lightPalette()),this.setMaterialColors(this.garlandCoreMaterial,this.lightPalette()),this.setMaterialColors(this.garlandBulbMaterial,this.lightPalette()),this.setMaterialColors(this.garlandHaloMaterial,this.lightPalette()),this.setMaterialColors(this.ornamentMaterial,this.ornamentPalette()),this.setMaterialColors(this.ornamentGlowMaterial,this.ornamentPalette()))}enter(){this.phase==="intro"&&(this.phase="build",this.buildStart=performance.now(),this.buildProgress=0,this.starPulse=1,this.onPhase("build"))}normalizeTransitionAngles(){const t=_l(this.yawTarget-this.yaw);this.yaw=_l(this.yaw),this.yawTarget=this.yaw+t;const n=_l(this.galaxySpinTarget-this.galaxySpin);this.galaxySpin=_l(this.galaxySpin),this.galaxySpinTarget=this.galaxySpin+n}scatter(){this.phase!=="tree"||this.layoutTransition||(this.morph<.001&&this.normalizeTransitionAngles(),this.phase="scatter",this.lastInteraction=Math.min(this.lastInteraction,this.elapsed-_t.scene.resumeDelay+.2),this.morphTarget=1,this.kickAt=this.elapsed,this.kick=1,this.rollTarget=0,this.canvas.style.cursor="",this.onPhase("scatter"))}gather(){this.phase==="scatter"&&(this.phase="tree",this.morphTarget=0,this.rollTarget=0,this.canvas.style.cursor="",this.onPhase("tree"))}toggle(){this.phase==="tree"?this.scatter():this.phase==="scatter"&&this.gather()}triggerWishBurst(){this.starPulse=1,this.wishActive=!0,this.wishStart=this.elapsed,this.ringActive=!0,this.ringStart=this.elapsed,this.wishPoints.visible=!0,this.ring.visible=!0;const t=this.wishPoints.geometry.attributes.position,n=this.wishPoints.geometry.attributes.color,i=Math.random;for(let s=0;s<this.wishCount;s++){t.array[s*3]=0,t.array[s*3+1]=_t.tree.starY,t.array[s*3+2]=0;const r=i()*Math.PI*2,a=(i()-.5)*Math.PI*.85,o=2.4+i()*6.4;this.wishVel[s*3]=Math.cos(r)*Math.cos(a)*o,this.wishVel[s*3+1]=Math.sin(a)*o+1.7,this.wishVel[s*3+2]=Math.sin(r)*Math.cos(a)*o;const l=new Z(i()<.7?this.currentTheme().light:"#ffffff");n.array[s*3]=l.r,n.array[s*3+1]=l.g,n.array[s*3+2]=l.b}t.needsUpdate=!0,n.needsUpdate=!0}updateWish(t){if(this.starPulse>0&&(this.starPulse=Math.max(0,this.starPulse-t*1.2)),this.wishActive){const n=this.elapsed-this.wishStart;if(n>2.7)this.wishActive=!1,this.wishPoints.visible=!1;else{const i=this.wishPoints.geometry.attributes.position,s=-3.6;for(let r=0;r<this.wishCount;r++)i.array[r*3]=this.wishVel[r*3]*n,i.array[r*3+1]=_t.tree.starY+this.wishVel[r*3+1]*n+.5*s*n*n,i.array[r*3+2]=this.wishVel[r*3+2]*n;i.needsUpdate=!0,this.wishPoints.material.opacity=Math.max(0,1-n/2.5)}}if(this.ringActive){const n=this.elapsed-this.ringStart;if(n>1.6)this.ringActive=!1,this.ring.visible=!1;else{this.ringMaterial.uniforms.uProgress.value=n/1.6;const i=.5+n*1.35;this.ring.scale.set(i,i,i)}}}bindEvents(){const t=this.canvas;t.addEventListener("pointerdown",i=>{if(!(i.button!==void 0&&i.button!==0)){if(t.setPointerCapture?.(i.pointerId),this.pointers.set(i.pointerId,{x:i.clientX,y:i.clientY}),this.lastInteraction=this.elapsed,this.pointers.size===1)this.downInfo={x:i.clientX,y:i.clientY,time:performance.now(),moved:0,pointerId:i.pointerId},this.dragging=!0;else if(this.pointers.size===2){this.dragging=!1,this.pinching=!0;const s=[...this.pointers.values()];this.pinchStartDistance=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y),this.downInfo&&(this.downInfo.moved=99)}}}),t.addEventListener("pointermove",i=>{const s=this.pointers.get(i.pointerId);if(!s)return;const r=i.clientX-s.x,a=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,this.downInfo&&(this.downInfo.moved+=Math.abs(r)+Math.abs(a)),this.lastInteraction=this.elapsed,this.pinching&&this.pointers.size===2){const o=[...this.pointers.values()],l=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y);if(this.phase==="scatter"){if(this.pinchStartDistance>0){const c=l-this.pinchStartDistance;this.galaxyZoomTarget=Ln(this.galaxyZoomTarget-c*.0018,.4,1)}}else this.pinchStartDistance>0&&(this.distanceTarget=Ln(this.distanceTarget-(l-this.pinchStartDistance)*.045,_t.camera.minDistance,_t.camera.maxDistance));this.pinchStartDistance=l;return}this.dragging&&this.phase==="scatter"?this.galaxySpinTarget-=r*.0062:this.dragging&&this.phase!=="intro"&&(this.yawTarget+=r*.0062,this.pitchTarget=Ln(this.pitchTarget+a*.0025,-.5,.5))});const n=i=>{if(this.pointers.has(i.pointerId))if(this.lastInteraction=this.elapsed,this.pointers.delete(i.pointerId),this.pointers.size===0){this.dragging=!1,this.pinching=!1;const s=this.downInfo;if(s&&s.pointerId===i.pointerId&&s.moved<7&&performance.now()-s.time<440&&this.phase==="tree"&&this.isTreeHit(i.clientX,i.clientY))this.scatter();else if(s&&s.moved<7&&performance.now()-s.time<440&&this.phase==="scatter"){const r=this.pickMemoryTarget(i.clientX,i.clientY);r?this.onMemoryRequest(r):this.gather()}this.downInfo=null}else this.pointers.size===1&&(this.pinching=!1,this.dragging=!0)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{if(i.preventDefault(),this.lastInteraction=this.elapsed,this.phase==="scatter"){this.galaxyZoomTarget=Ln(this.galaxyZoomTarget+i.deltaY*7e-4,.4,1);return}this.distanceTarget=Ln(this.distanceTarget+i.deltaY*.02,_t.camera.minDistance,_t.camera.maxDistance)},{passive:!1}),t.addEventListener("pointermove",i=>{if(this.pointers.size>0)return;if(this.phase!=="scatter"){t.style.cursor==="pointer"&&(t.style.cursor="");return}const s=this.pickMemoryTarget(i.clientX,i.clientY);t.style.cursor=s?"pointer":""}),t.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("resize",()=>this.resize())}isTreeHit(t,n){const i=this.canvas.getBoundingClientRect(),s=(t-i.left)/i.width*2-1,r=-((n-i.top)/i.height)*2+1;return this.raycaster.setFromCamera(new Nt(s,r),this.camera),this.raycaster.intersectObject(this.hitCone,!1).length>0}pickMemoryTarget(t,n){if(!this.memoryHitTargets.length)return null;const i=this.canvas.getBoundingClientRect(),s=(t-i.left)/i.width*2-1,r=-((n-i.top)/i.height)*2+1;this.raycaster.setFromCamera(new Nt(s,r),this.camera);const a=this.raycaster.intersectObjects(this.memoryHitTargets,!1);return a.length?{...a[0].object.userData,clientX:t,clientY:n}:null}getMemoryTargetByIndex(t){const n=this.memoryHitTargets[t];if(!n)return null;const i=new B;n.getWorldPosition(i),i.project(this.camera);const s=this.canvas.getBoundingClientRect(),r=s.left+(i.x*.5+.5)*s.width,a=s.top+(-i.y*.5+.5)*s.height;return{...n.userData,clientX:r,clientY:a}}rotateByGesture(t){this.phase!=="tree"||!Number.isFinite(t)||(this.yawTarget+=Ln(t*4.2,-.6,.6),this.lastInteraction=this.elapsed)}resize(){const t=this.mobile;this.width=window.innerWidth,this.height=window.innerHeight,this.mobile=window.matchMedia("(max-width: 760px)").matches,this.mobile!==t&&(this.distanceTarget=this.mobile?_t.camera.mobileDistance:_t.camera.position[2],this.cameraTargetY=this.mobile?-.15:_t.camera.target[1]),this.renderer.setSize(this.width,this.height),this.composer.setSize(this.width,this.height),this.camera.aspect=this.width/this.height,this.camera.fov=this.mobile?_t.camera.mobileFov:_t.camera.fov,this.camera.updateProjectionMatrix(),this.distanceTarget=Ln(this.distanceTarget,_t.camera.minDistance,_t.camera.maxDistance),this.ground.material.opacity=.1,this.bloom.resolution.set(this.width,this.height),this.updateLayoutShift()}updateLayoutShift(){const t=this.width/this.height,n=this.width>=1e3&&t>=1.25;if(this.splitLayout=n,n){const i=j0.degToRad(this.mobile?_t.camera.mobileFov:_t.camera.fov),s=Math.tan(i/2)*this.distanceTarget*t;this.layoutPanTarget=(.5-.365)*2*s}else this.layoutPanTarget=0;(this.phase==="tree"||this.phase==="scatter")&&this.cameraPan!==void 0&&(Math.abs(this.cameraPan-this.layoutPanTarget)>.001?this.startCameraPan(.75):this.layoutTransition||(this.cameraPan=this.layoutPanTarget))}startCameraPan(t=1.6){if(Math.abs(this.layoutPanTarget-this.cameraPan)<.001){this.cameraPan=this.layoutPanTarget,this.layoutTransition=null;return}this.layoutTransition={from:this.cameraPan,to:this.layoutPanTarget,start:this.elapsed,duration:Math.max(.1,t)},this.lastInteraction=Math.max(this.lastInteraction,this.elapsed+t-_t.scene.resumeDelay)}updateStarScreen(){if(!this.starElement)return;const t=this.phase==="tree"&&this.buildProgress>.9&&this.morph<.35&&!this.layoutTransition;if(t){this.star.getWorldPosition(this._tmpVec),this._tmpVec.project(this.camera);const n=(this._tmpVec.x*.5+.5)*this.width,i=(-this._tmpVec.y*.5+.5)*this.height;(this._starScreenX===null||Math.abs(n-this._starScreenX)>.05)&&(this.starElement.style.left=`${n.toFixed(1)}px`,this._starScreenX=n),(this._starScreenY===null||Math.abs(i-this._starScreenY)>.05)&&(this.starElement.style.top=`${i.toFixed(1)}px`,this._starScreenY=i)}t!==this._starScreenVisible&&(this.starElement.style.opacity=t?"1":"0",this.starElement.style.pointerEvents=t?"auto":"none",this._starScreenVisible=t)}updateColors(t){const n=1-Math.exp(-3.2*t);for(const i of this.colorMaterials){const s=i.userData.targets;s&&(i.uniforms.uColor0.value.lerp(s[0],n),i.uniforms.uColor1.value.lerp(s[1],n),i.uniforms.uColor2.value.lerp(s[2],n),i.uniforms.uColor3.value.lerp(s[3],n),i.uniforms.uColor4.value.lerp(s[4],n))}}updateCamera(t){if(this.distance=ii(this.distance,this.distanceTarget,5.2,t),this.galaxyZoom=ii(this.galaxyZoom,this.galaxyZoomTarget,5.2,t),this.layoutTransition){const m=this.layoutTransition,f=Ln((this.elapsed-m.start)/m.duration,0,1),y=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;this.cameraPan=m.from+(m.to-m.from)*y,f>=1&&(this.cameraPan=m.to,this.layoutTransition=null)}const n=this.mobile?1.9:2.2,i=this.cameraTargetY,s=this._cameraBasePos.set(this.cameraPan,n,this.distance),r=this._cameraBaseTarget.set(this.cameraPan,i,0),a=this.cameraPan+Ut.centerX,o=Ut.centerY,l=Ut.centerZ,c=this._cameraGalaxyPos.set(a+Ut.cameraOffsetX,o+Ut.cameraOffsetY,l+Ut.cameraOffsetZ),h=this._cameraGalaxyTarget.set(a+Ut.targetOffsetX,o+Ut.targetOffsetY,l),u=Ln(this.galaxyView,0,1),d=u*u*(3-2*u);this.camera.position.lerpVectors(s,c,d);const p=this._cameraLookAt.lerpVectors(r,h,d);this.camera.lookAt(p);const _=(this.mobile?_t.camera.mobileFov:_t.camera.fov)*(1-u*(1-this.galaxyZoom));Math.abs(this.camera.fov-_)>.001&&(this.camera.fov=_,this.camera.updateProjectionMatrix())}update(t){this.elapsed+=t;const n=this.elapsed;this.phase==="build"&&(this.buildProgress=Math.min(1,(performance.now()-this.buildStart)/(_t.buildDuration*1e3)),this.buildProgress>=1&&(this.buildProgress=1,this.phase="tree",this.startCameraPan(1.6),this.onPhase("tree"),this.onTreeReady()));const i=this.phase==="scatter"?1:0,s=this.phase==="scatter"?1.7:1.4;this.morph=ii(this.morph,i,s,t),this.phase==="tree"&&this.morph<.01&&(this.morph=0),this.phase==="scatter"&&this.morph>.995&&(this.morph=1);const r=Math.max(0,n-this.kickAt);if(this.kick=this.kickAt<0?0:.9*Math.exp(-4.4*r)*(this.phase==="scatter"?1:0),this.phase==="tree"&&!this.dragging&&!this.pinching&&n-this.lastInteraction>_t.scene.resumeDelay&&(this.yawTarget+=_t.scene.autoRotate*t),this.phase==="tree"&&this.morph<.001&&Math.abs(this.yawTarget)>Math.PI){const y=Math.round(this.yawTarget/gl)*gl;this.yawTarget-=y,this.yaw-=y}this.yaw=ii(this.yaw,this.yawTarget,5.5,t),this.pitch=ii(this.pitch,this.pitchTarget,6,t),this.roll=ii(this.roll,this.phase==="scatter"?this.rollTarget:0,4.8,t),this.galaxyView=ii(this.galaxyView,this.phase==="scatter"?1:0,2.4,t),this.phase==="scatter"&&(this.pitchTarget=ii(this.pitchTarget,0,1.5,t)),this.treeGroup.rotation.y=this.yaw*(1-this.morph*.98),this.treeGroup.rotation.x=this.pitch*(1-this.morph*.98),this.treeGroup.rotation.z=this.roll*this.morph,this.star.rotation.x=-this.treeGroup.rotation.x,this.star.rotation.y=-this.treeGroup.rotation.y,this.backgroundGroup&&(this.backgroundGroup.rotation.y=this.yaw+Jp,this.backgroundGroup.rotation.x=this.pitch*.1),this.sky&&(this.sky.rotation.y=this.yaw+Jp,this.sky.rotation.x=this.pitch*.1),this.refreshBackground(),this.updateCamera(t);const a=this.phase==="intro"?0:Ln(this.buildProgress/.16,0,1);this.starVisible=ii(this.starVisible,a,5,t);const o=.55+.45*this.starVisible;this.star.scale.setScalar(o*(1-this.morph*.6)),this.star.visible=this.starVisible>.015&&this.morph<.55,this.starMaterial.uniforms.uVisibility.value=this.starVisible*(1-this.morph*.95),this.starMaterial.uniforms.uTime.value=n,this.starMaterial.uniforms.uPulse.value=this.starPulse*.35,this.starHalo.visible=this.star.visible,this.starHalo.material.opacity=this.starVisible*(.022+Math.sin(n*1.7)*.004)*(1-this.morph*.95),this.starHalo.scale.setScalar(4.6+Math.sin(n*1.4)*.18);const l=Ln((this.morph-.08)/.72,0,1),c=l*l*(3-2*l);if(this.phase==="scatter"&&!this.dragging&&!this.pinching&&n-this.lastInteraction>_t.scene.resumeDelay&&(this.galaxySpinTarget-=.04*t),Math.abs(this.galaxySpinTarget)>Math.PI){const y=Math.round(this.galaxySpinTarget/gl)*gl;this.galaxySpinTarget-=y,this.galaxySpin-=y}if(this.galaxySpin=ii(this.galaxySpin,this.galaxySpinTarget,5.5,t),this.galaxyGroup){if(this.galaxyGroup.visible=c>.01,this.galaxyGroup.position.set(this.cameraPan+Ut.centerX,Ut.centerY,Ut.centerZ),this.galaxyGroup.quaternion.setFromAxisAngle(this.galaxySpinAxis,this.galaxySpin),this.galaxyBackdropMaskMaterial.opacity=c*.6,this.galaxyCoreMaterial.opacity=c*(.5+this.kick*.42),this.galaxyHazeMaterial.opacity=c*(.08+this.kick*.035),this.galaxyDustMaterial.opacity=c*.9,this.galaxyCore.scale.setScalar(5+c*.35+this.kick*.65),this.galaxyBackdrop){this.galaxyBackdrop.visible=c>.01;for(const y of this.galaxyBackdropMaterials)y.opacity=c*y.userData.baseOpacity}if(this.planetsGroup){this.planetsGroup.visible=c>.01;for(const y of this.planetPointMaterials)y.opacity=c;for(const y of this.planetGlowMaterials)y.opacity=c*.4;for(const y of this.planetRingMaterials)y.opacity=c*.78}}if(this.planets)for(const y of this.planets)y.points.rotation.y+=t*y.spin;const h=this.phase==="intro"?0:Ln((this.buildProgress-.36)/.64,0,1),u=this.phase==="intro"?0:ys(.16,.82,this.buildProgress),d=this.phase==="build"?ys(0,.075,this.buildProgress):0,p=this.phase==="intro"?.35:.35+ys(0,.26,this.buildProgress)*.65;this.assemble=u;const g=n;for(const y of this.colorMaterials)y.uniforms.uTime.value=g,y.uniforms.uBuild.value=h,y.uniforms.uMorph.value=this.morph,y.uniforms.uKick.value=this.kick,y.uniforms.uPixelRatio.value=this.pixelRatio,y.uniforms.uGalaxyShift.value=this.cameraPan,y.uniforms.uGalaxySpin.value=this.galaxySpin,y.uniforms.uGalaxyCenter.value.set(this.cameraPan+Ut.centerX,Ut.centerY,Ut.centerZ),y.userData.useCloud&&(y.uniforms.uAssemble.value=u,y.uniforms.uCloudAlpha.value=d,y.uniforms.uCloudExpand.value=p);this.sky.material.uniforms.uTime.value=n,this.auroraMaterial&&(this.auroraMaterial.uniforms.uTime.value=n),this.ornaments.visible=this.morph<.5,this.ornamentGlow.visible=this.ornaments.visible,this.garlandBulbs.visible=this.phase!=="intro"&&this.morph<.72,this.garlandSparkles.visible=this.phase!=="intro"&&this.morph<.72,this.garlandCore.visible=this.phase!=="intro"&&this.morph<.72,this.garlandHalo.visible=this.phase!=="intro"&&this.morph<.72;const _=this.phase==="intro"?0:this.buildProgress,m=ys(.58,.96,_)*(1-ys(.02,.35,this.morph));this.groundSnowMaterial.uniforms.uTime.value=n,this.groundSnowMaterial.uniforms.uPixelRatio.value=this.pixelRatio,this.groundSnowMaterial.uniforms.uReveal.value=m,this.groundSnow.visible=m>.005;const f=1-ys(.02,.3,this.morph);for(const y of this.charmMaterials)y.opacity=(y.userData.baseOpacity??.95)*f;if(this.charmsGroup.visible=this.phase!=="intro"&&f>.01,this.charmsGroup.visible)for(const y of this.charms){const x=ys(y.delay,y.delay+.14,h);y.sprite.visible=x>.002,y.sprite.scale.setScalar(y.baseScale*x),y.sprite.visible&&(y.sprite.position.y=y.baseY+Math.sin(n*1.15+y.phase)*y.bob)}this.halo.material.opacity=(.045+.045*h+(1-u)*.055)*(1-this.morph*.75),this.ground.material.opacity=(.075+.045*h)*(1-this.morph*.92),this.updateColors(t),this.updateWish(t),this.updateStarScreen(),this.morph>.28?(this.treeGroup.position.x=Math.sin(n*.23)*.35*this.morph,this.treeGroup.position.y=Math.sin(n*.19)*.22*this.morph):(this.treeGroup.position.x=ii(this.treeGroup.position.x,0,5,t),this.treeGroup.position.y=ii(this.treeGroup.position.y,0,5,t)),this.updateFps(t)}applyRenderScale(t){const n=Math.max(.8,Math.min(1.9,Number(t)||1));if(!(Math.abs(n-this.pixelRatio)<.005)){this.pixelRatio=n,this.renderer.setPixelRatio(n),this.composer.setPixelRatio(n),this.composer.setSize(this.width,this.height);for(const i of this.colorMaterials)i.uniforms?.uPixelRatio&&(i.uniforms.uPixelRatio.value=n);this.sky?.material?.uniforms?.uPixelRatio&&(this.sky.material.uniforms.uPixelRatio.value=n),this.groundSnowMaterial?.uniforms?.uPixelRatio&&(this.groundSnowMaterial.uniforms.uPixelRatio.value=n)}}updateFps(t){const n=this._fps;if(n.frames++,n.t+=t,t>.028&&(n.janks+=1),n.t>=1){n.value=n.frames/n.t,n.frames=0,n.t=0,this.onFps(n.value),n.lowStreak=n.value<55?n.lowStreak+1:0,n.janks>=3&&(n.pendingReduce=!0),n.janks=0;const i=!this.layoutTransition&&(this.morph<=.02||this.morph>=.98);if(this.elapsed>5&&i&&(n.lowStreak>=2||n.pendingReduce)&&this.elapsed-n.lastReduceAt>=1.5){let s=this.pixelRatio;s>1.06?s=1:s>.81&&(s=Math.max(.8,s*.8)),s<this.pixelRatio-.005&&(this.applyRenderScale(s),n.lastReduceAt=this.elapsed),n.lowStreak=0,n.pendingReduce=!1}}}animate(){const t=Math.min(this.clock.getDelta(),.1);this.paused||(this.update(t),this.composer.render()),requestAnimationFrame(this.animate)}setPaused(t){this.paused&&!t&&this.phase==="scatter"&&(this.lastInteraction=Math.min(this.lastInteraction,this.elapsed-_t.scene.resumeDelay+.2)),this.paused=t}getState(){return{phase:this.phase,buildProgress:this.buildProgress,assemble:this.assemble??0,morph:this.morph,yaw:this.yaw,roll:this.roll,splitLayout:this.splitLayout,cameraPan:this.cameraPan,panning:!!this.layoutTransition,distance:this.distance,count:this.count,fps:this._fps.value}}}const Ka=Math.PI*2;function vb(e,t=64,n=1){const i=document.createElement("canvas");i.width=i.height=t;const s=i.getContext("2d"),r=s.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,Zi(e,1)),r.addColorStop(.42*n,Zi(e,.22)),r.addColorStop(1,Zi(e,0)),s.fillStyle=r,s.fillRect(0,0,t,t),i}function Zi(e,t){if(e.startsWith("rgba"))return e.replace(/[\d.]+\)$/u,`${t})`);const n=e.replace("#",""),i=n.length===3?n.split("").map(o=>o+o).join(""):n,s=parseInt(i.slice(0,2),16),r=parseInt(i.slice(2,4),16),a=parseInt(i.slice(4,6),16);return`rgba(${s},${r},${a},${t})`}class yb{constructor(t,n={}){this.canvas=t,this.ctx=t.getContext("2d"),this.settings=n.settings,this.theme=n.theme||{main:"#ffd27a",light:"#ffe9b8",accent:"#ff9a3c",star:"#ffe9a0"},this.width=0,this.height=0,this.dpr=1,this.started=!1,this.last=performance.now(),this.time=0,this.snow=[],this.rockets=[],this.bursts=[],this.meteors=[],this.textGroups=[],this.sprites=new Map,this.fireworkTimers=[2.1,3.6],this.meteorTimer=2.4,this.snowDensity=(this.settings?.snow??55)/100,this.fireworkMode=this.settings?.fireworkMode||"random",this.fireworkColor=this.settings?.fireworkColor||"#ffcf6f",this.galaxyMode=!1,this.introMode=!0,this.raf=0,this.resize(),window.addEventListener("resize",()=>this.resize())}resize(){this.width=window.innerWidth,this.height=window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.canvas.width=Math.round(this.width*this.dpr),this.canvas.height=Math.round(this.height*this.dpr),this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),this.rebuildSnow()}sprite(t,n=64){const i=`${t}-${n}`;return this.sprites.has(i)||this.sprites.set(i,vb(t,n)),this.sprites.get(i)}start(){if(this.started)return;this.started=!0,this.last=performance.now(),this.fireworkTimers=[1.8,3.1],this.meteorTimer=2.2;const t=n=>{const i=Math.min(.05,(n-this.last)/1e3);this.last=n,this.time+=i,this.update(i),this.draw(),this.raf=requestAnimationFrame(t)};this.raf=requestAnimationFrame(t)}setTheme(t){this.theme=t}setSnow(t){this.snowDensity=Math.max(0,Math.min(1,t/100)),this.rebuildSnow()}setGalaxyMode(t){this.galaxyMode!==t&&(this.galaxyMode=t,t?(this.rockets.length=0,this.bursts.length=0,this.textGroups.length=0,this.textFlash=0):this.fireworkTimers=[1.8,3.1])}setIntroMode(t){this.introMode!==t&&(this.introMode=t,t?(this.rockets.length=0,this.bursts.length=0,this.textGroups.length=0,this.textFlash=0):this.fireworkTimers=[1.8,3.1])}setFireworkMode(t,n){this.fireworkMode=t,n&&(this.fireworkColor=n)}clearText(){this.textGroups=[],this.textAge=0,this.textFlash=0}desiredSnowCount(){const t=this.width*this.height,n=_t.snow.baseCount+t*.0012,i=Math.min(_t.snow.maxCount,n);return Math.round(Math.pow(this.snowDensity,1.12)*i)}rebuildSnow(){const t=this.desiredSnowCount();if(t<=0){this.snow.length=0;return}for(;this.snow.length>t;)this.snow.pop();for(;this.snow.length<t;)this.snow.push(this.makeSnow(!0))}makeSnow(t=!1){const n=Math.random()<.42,i=Math.random()<.14;return{x:Math.random()*this.width,y:t?Math.random()*this.height:-20-Math.random()*90,r:i?2.8+Math.random()*2.5:n?1.35+Math.random()*1.75:.55+Math.random()*1,speed:12+Math.random()*(n?48:34),drift:(Math.random()-.5)*22,phase:Math.random()*Ka,alpha:i?.15+Math.random()*.17:(n?.44:.24)+Math.random()*.33,near:n,bokeh:i,sparkle:!i&&Math.random()<.12}}pickFireworkColor(){if(this.fireworkMode==="custom")return this.fireworkColor;if(this.fireworkMode==="theme"){const n=[this.theme.main,this.theme.light,this.theme.accent,this.theme.star,"#ffffff"];return n[Math.floor(Math.random()*n.length)]}const t=_t.fireworks.palette;return t[Math.floor(Math.random()*t.length)]}spawnFirework(t){const i=t===0?this.width*(.07+Math.random()*.24):this.width*(.69+Math.random()*.24),s=this.height*(.12+Math.random()*.32),r=Math.min(this.width,this.height)*(.082+Math.random()*.075),a=this.pickFireworkColor(),o=Math.random()<.45?this.pickFireworkColor():a,l=["chrysanthemum","peony","willow","chrysanthemum","peony"],c=l[Math.floor(Math.random()*l.length)];this.rockets.push({x0:i+(Math.random()-.5)*this.width*.05,y0:s+this.height*(.12+Math.random()*.12),x:i,y:s,t:0,duration:.5+Math.random()*.28,color:a,color2:o,size:r,style:c,side:t})}explode(t){const n=t.style==="willow"?180:Math.round(155+Math.random()*85),i=[],s=t.style==="willow"?130:76,r=t.style==="willow"?.48:.88,a=1.85+Math.random()*1.15;for(let o=0;o<n;o++){const l=o/n*Ka+(Math.random()-.5)*.12,c=Math.random()<.34,h=t.size*(c?.16+Math.random()*.5:.72+Math.random()*.82),u=a*(.72+Math.random()*.45),d=o%3===0&&t.color2!==t.color;i.push({x:t.x,y:t.y,vx:Math.cos(l)*h*(.82+Math.random()*.32),vy:Math.sin(l)*h*(.82+Math.random()*.32)-(t.style==="willow"?h*.12:0),life:u,maxLife:u,size:1.35+Math.random()*2.1,color:d?t.color2:t.color,twinkle:Math.random()*7})}this.bursts.push({x:t.x,y:t.y,age:0,maxAge:3.15,color:t.color,size:t.size,gravity:s,drag:r,particles:i})}spawnMeteor(){const t=_t.meteors.angle*Math.PI/180,n=Math.min(this.width,this.height)*(.1+Math.random()*.13),i=_t.meteors.palette[Math.floor(Math.random()*_t.meteors.palette.length)];this.meteors.push({x:this.width*(.5+Math.random()*.58),y:this.height*(-.06+Math.random()*.38),dx:-Math.cos(t),dy:Math.sin(t),life:0,maxLife:.9+Math.random()*.8,len:n,width:.8+Math.random()*1.9,color:i,speed:Math.min(this.width,this.height)*(.42+Math.random()*.22)})}sampleText(t){const n=document.createElement("canvas");n.width=900,n.height=210;const i=n.getContext("2d"),s='"KaiTi", "STKaiti", "Kaiti SC", "楷体", serif';let r=116;i.font=`600 ${r}px ${s}`;let a=i.measureText(t).width;a>n.width-44&&(r=Math.floor(r*(n.width-44)/a),i.font=`600 ${r}px ${s}`,a=i.measureText(t).width),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",i.fillText(t,n.width/2,n.height/2);const o=i.getImageData(0,0,n.width,n.height).data;let l=[],c=n.width,h=n.height,u=-1,d=-1;const p=2;for(let _=0;_<n.height;_+=p)for(let m=0;m<n.width;m+=p)o[(_*n.width+m)*4+3]>140&&Math.random()<.95&&(l.push([m,_]),m<c&&(c=m),m>u&&(u=m),_<h&&(h=_),_>d&&(d=_));if(l.length>1800){const _=Math.ceil(l.length/1800);l=l.filter((m,f)=>f%_===0)}const g=l.length?{minX:c,minY:h,maxX:u,maxY:d,width:Math.max(1,u-c+1),height:Math.max(1,d-h+1),centerX:(c+u)/2,centerY:(h+d)/2}:{minX:0,minY:0,maxX:0,maxY:0,width:1,height:1,centerX:0,centerY:0};return{points:l,width:Math.max(1,a),offWidth:n.width,offHeight:n.height,fontSize:r,fontFamily:s,bbox:g}}showTextFirework(t){if(!t)return;const n=t.split(/[\/｜|\n]/).map(u=>u.trim()).filter(Boolean).slice(0,5);if(!n.length)return;const i=[],s=this.width<700,r=this.width>=1e3&&this.width/this.height>=1.25,a=r?Math.min(this.width*.3,430):s?this.width*.86:Math.min(this.width*.64,540),o=r?70:s?42:54,l=o*1.35,c=r?this.width*.7:this.width*.5,h=r?this.height*.36:s?this.height*.15:this.height*.19;n.forEach((u,d)=>{const p=this.sampleText(u);if(!p.points.length)return;const{bbox:g}=p,_=Math.min(a/(g.width+16),o/g.height),m=h+d*l,f=p.points.map(([y,x])=>{const M=c+(y-g.centerX)*_,A=m+(x-g.centerY)*_,b=Math.random()*Ka,E=Math.random()*26;return{sx:c+Math.cos(b)*E,sy:m+Math.sin(b)*E,tx:M,ty:A,size:.5+Math.random()*.65,phase:Math.random()*Ka,delay:Math.random()*.34,speed:1.15+Math.random()*.85,color:Math.random()<.84?this.theme.light:Math.random()<.62?this.theme.main:"#ffffff"}});i.push({particles:f,age:0,cx:c,cy:m,phrase:u,scale:_,fontSize:p.fontSize,fontFamily:p.fontFamily,offWidth:p.offWidth,offHeight:p.offHeight,bbox:g})}),this.textGroups=i,this.textAge=0,this.textFlash=1}update(t){if(!this.started)return;const n=this.time;if(!this.galaxyMode){this.snowDensity>0&&this.snow.length!==this.desiredSnowCount()&&this.rebuildSnow();for(const i of this.snow)i.y+=i.speed*t,i.x+=(i.drift+Math.sin(n*1.25+i.phase)*8)*t,i.x<-12&&(i.x=this.width+12),i.x>this.width+12&&(i.x=-12),i.y>this.height+16&&(i.y=-16-Math.random()*60,i.x=Math.random()*this.width)}this.meteorTimer-=t,this.meteorTimer<=0&&(this.meteorTimer=_t.meteors.minDelay+Math.random()*(_t.meteors.maxDelay-_t.meteors.minDelay),this.meteors.length<2&&this.spawnMeteor());for(let i=this.meteors.length-1;i>=0;i--){const s=this.meteors[i];s.life+=t,s.x+=s.dx*s.speed*t,s.y+=s.dy*s.speed*t,(s.life>s.maxLife||s.x<-s.len||s.y>this.height+80)&&this.meteors.splice(i,1)}if(!(this.galaxyMode||this.introMode)){for(let i=0;i<2;i++)this.fireworkTimers[i]-=t,this.fireworkTimers[i]<=0&&(this.fireworkTimers[i]=_t.fireworks.minDelay+Math.random()*(_t.fireworks.maxDelay-_t.fireworks.minDelay),this.bursts.length<_t.fireworks.maxAlive&&this.spawnFirework(i));for(let i=this.rockets.length-1;i>=0;i--){const s=this.rockets[i];s.t+=t,s.t>=s.duration&&(this.explode(s),this.rockets.splice(i,1))}for(let i=this.bursts.length-1;i>=0;i--){const s=this.bursts[i];if(s.age+=t,s.age>s.maxAge){this.bursts.splice(i,1);continue}for(const r of s.particles){if(r.life-=t,r.life<=0)continue;const a=1-s.drag*t;r.vx*=a,r.vy=r.vy*a+s.gravity*t,r.x+=r.vx*t,r.y+=r.vy*t}}this.textGroups.length&&(this.textAge+=t,this.textFlash=Math.max(0,this.textFlash-t*2.6))}}drawSnow(){const t=this.ctx,n=this.sprite("rgba(255,245,219,0.9)"),i=this.sprite("rgba(203,224,255,0.85)");t.globalCompositeOperation="lighter";for(const s of this.snow){const r=s.alpha*(.66+.34*Math.sin(this.time*1.1+s.phase)),a=s.bokeh?s.r*3.4:s.near?s.r*2.9:s.r*2.2;t.globalAlpha=Math.max(0,r),t.drawImage(s.near||s.bokeh?n:i,s.x-a,s.y-a,a*2,a*2),s.near&&!s.bokeh&&(t.globalAlpha=Math.max(0,r*.8),t.fillStyle="#fff8ec",t.beginPath(),t.arc(s.x,s.y,Math.max(.65,s.r*.38),0,Ka),t.fill()),s.sparkle&&(t.globalAlpha=r*.6,t.fillStyle="#fff8e8",t.fillRect(s.x-.5,s.y-3.5,1,7),t.fillRect(s.x-3.5,s.y-.5,7,1))}t.globalAlpha=1,t.globalCompositeOperation="source-over"}drawMeteors(){const t=this.ctx;t.globalCompositeOperation="lighter";for(const n of this.meteors){const i=Math.min(1,n.life/.16)*Math.min(1,(n.maxLife-n.life)/(n.maxLife*.42));if(i<=0)continue;const s=n.x-n.dx*n.len,r=n.y-n.dy*n.len,a=t.createLinearGradient(n.x,n.y,s,r);a.addColorStop(0,Zi(n.color,.9*i)),a.addColorStop(.18,Zi(n.color,.45*i)),a.addColorStop(1,Zi(n.color,0)),t.strokeStyle=a,t.lineWidth=n.width,t.lineCap="round",t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(s,r),t.stroke();const o=this.sprite(n.color,48),l=4+n.width*3;t.globalAlpha=i,t.drawImage(o,n.x-l,n.y-l,l*2,l*2),t.globalAlpha=1}t.globalCompositeOperation="source-over"}drawFireworks(){const t=this.ctx;t.globalCompositeOperation="lighter";for(const n of this.rockets){const i=Math.min(1,n.t/n.duration),s=1-Math.pow(1-i,2.2),r=n.x0+(n.x-n.x0)*s,a=n.y0+(n.y-n.y0)*s,o=a+17+24*i,l=t.createLinearGradient(r,a,r,o);l.addColorStop(0,Zi(n.color,.95)),l.addColorStop(1,Zi(n.color,0)),t.strokeStyle=l,t.lineWidth=1.2,t.beginPath(),t.moveTo(r,a),t.lineTo(r,o),t.stroke();const c=this.sprite(n.color,48);t.globalAlpha=.95,t.drawImage(c,r-5,a-5,10,10),t.globalAlpha=1}for(const n of this.bursts){if(n.age<.6){const i=1-n.age/.6,s=n.size*(1+n.age*3);t.globalAlpha=i*.64,t.drawImage(this.sprite(n.color,96),n.x-s,n.y-s,s*2,s*2),t.globalAlpha=1}for(const i of n.particles){if(i.life<=0)continue;const s=Math.max(0,i.life/i.maxLife),r=.75+.25*Math.sin(this.time*6+i.twinkle),a=Math.pow(s,.62)*r,o=i.x-i.vx*.052,l=i.y-i.vy*.052;t.strokeStyle=Zi(i.color,a*.88),t.lineWidth=Math.max(.75,i.size*(.38+s*.5)),t.lineCap="round",t.beginPath(),t.moveTo(i.x,i.y),t.lineTo(o,l),t.stroke();const c=1.25+i.size*1.45;t.globalAlpha=a*.92,t.drawImage(this.sprite(i.color,32),i.x-c,i.y-c,c*2,c*2),t.globalAlpha=1}}t.globalCompositeOperation="source-over"}drawTextFirework(){if(!this.textGroups.length)return;const t=this.ctx;t.globalCompositeOperation="lighter";const n=this.textAge,i=1.4;for(const s of this.textGroups){if(s.phrase&&(t.save(),t.globalAlpha=.12,t.fillStyle=this.theme.light,t.translate(s.cx,s.cy),t.scale(s.scale,s.scale),t.font=`600 ${s.fontSize}px ${s.fontFamily}`,t.textAlign="center",t.textBaseline="middle",t.fillText(s.phrase,s.offWidth/2-s.bbox.centerX,s.offHeight/2-s.bbox.centerY),t.restore()),this.textFlash>0){const r=26+(1-this.textFlash)*80;t.globalAlpha=this.textFlash*.25,t.drawImage(this.sprite(this.theme.main,96),s.cx-r,s.cy-r,r*2,r*2),t.globalAlpha=1}for(const r of s.particles){const a=Math.max(0,Math.min(1,(n-r.delay)/i)),o=1-Math.pow(1-a,2.8),l=Math.sin(o*Math.PI)*(r.tx>s.cx?30:-30),c=r.sx+(r.tx-r.sx)*o+l*(1-o),h=r.sy+(r.ty-r.sy)*o-Math.sin(o*Math.PI)*18,u=.88+.12*Math.sin(this.time*3.4+r.phase),d=Math.min(1,a*2.4)*u;if(d<=.01)continue;const p=1.35+r.size*1.05;if(t.globalAlpha=d*.98,t.fillStyle=r.color,t.fillRect(c-p/2,h-p/2,p,p),r.size>.9){const g=r.size*2.5;t.globalAlpha=d*.14,t.drawImage(this.sprite(r.color,24),c-g,h-g,g*2,g*2)}}}t.globalAlpha=1,t.globalCompositeOperation="source-over"}draw(){this.ctx.clearRect(0,0,this.width,this.height),this.started&&(this.galaxyMode||this.drawSnow(),this.drawMeteors(),!this.galaxyMode&&!this.introMode&&(this.drawFireworks(),this.drawTextFirework()))}}const Dn=(e,t,n)=>Math.max(t,Math.min(n,e)),Th=(e,t,n,i)=>j0.damp(e,t,n,i);function Xn(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function xb(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,31);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.16,"rgba(255,255,255,.95)"),n.addColorStop(.5,"rgba(255,255,255,.18)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);const i=new en(e);return i.colorSpace=ue,i}function Mb(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,62);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.16,"rgba(255,255,255,1)"),n.addColorStop(.36,"rgba(255,255,255,.72)"),n.addColorStop(.62,"rgba(255,255,255,.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new en(e);return i.colorSpace=ue,i}function Sb(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.translate(64,64);const n=t.createRadialGradient(0,0,0,0,0,28);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.22,"rgba(255,255,255,.75)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-64,-64,128,128),t.globalCompositeOperation="lighter";const i=(r,a,o,l)=>{t.save(),t.rotate(r);const c=t.createLinearGradient(0,0,a,0);c.addColorStop(0,`rgba(255,255,255,${o})`),c.addColorStop(.25,`rgba(255,255,255,${o*.45})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.moveTo(0,-l),t.lineTo(a,0),t.lineTo(0,l),t.closePath(),t.fill(),t.restore()};i(0,58,.95,1.1),i(Math.PI,58,.95,1.1),i(Math.PI*.5,58,.95,1.1),i(Math.PI*1.5,58,.95,1.1),i(Math.PI*.25,33,.32,.55),i(Math.PI*.75,33,.32,.55),i(Math.PI*1.25,33,.32,.55),i(Math.PI*1.75,33,.32,.55);const s=new en(e);return s.colorSpace=ue,s}function Id(e,t,n,i,s,r){const a=t.width||t.videoWidth||1,o=t.height||t.videoHeight||1,l=Math.max(s/a,r/o),c=s/l,h=r/l,u=(a-c)*.5,d=(o-h)*.5;e.drawImage(t,u,d,c,h,n,i,s,r)}function bb(e){const t=document.createElement("canvas");t.width=t.height=512;const n=t.getContext("2d"),i=Xn(9107+e*733),s=[{top:"#0a152b",bottom:"#6f6070",sun:"#ffe4af",hill:"#111827",hill2:"#1e2934"},{top:"#061a2a",bottom:"#1d4453",sun:"#c9f8ee",hill:"#08151b",hill2:"#112a2d"},{top:"#2a1011",bottom:"#7d4d3a",sun:"#ffd2a0",hill:"#170e10",hill2:"#2b1a17"},{top:"#121427",bottom:"#4a4664",sun:"#f5e7d2",hill:"#0b0d16",hill2:"#202137"},{top:"#0d1b16",bottom:"#3e5c4b",sun:"#d8f0c5",hill:"#07100c",hill2:"#15251c"},{top:"#1b1022",bottom:"#5c3c62",sun:"#ffd9c2",hill:"#100914",hill2:"#25172e"}],r=s[e%s.length],a=n.createLinearGradient(0,0,0,512);a.addColorStop(0,r.top),a.addColorStop(.6,r.bottom),a.addColorStop(1,r.hill),n.fillStyle=a,n.fillRect(0,0,512,512);const o=120+i()*280,l=105+i()*80,c=n.createRadialGradient(o,l,2,o,l,112+i()*40);c.addColorStop(0,"rgba(255,255,240,.98)"),c.addColorStop(.04,r.sun),c.addColorStop(.24,"rgba(255,226,180,.2)"),c.addColorStop(1,"rgba(255,200,130,0)"),n.fillStyle=c,n.fillRect(0,0,512,512),n.fillStyle="rgba(255,250,235,.8)",n.beginPath(),n.arc(o,l,12+i()*8,0,Math.PI*2),n.fill();for(let f=0;f<58;f++){const y=i()*512,x=i()*310,M=.3+i()*1.5;n.fillStyle=`rgba(255,248,226,${.12+i()*.52})`,n.beginPath(),n.arc(y,x,M,0,Math.PI*2),n.fill()}if(e%3===0){n.strokeStyle="rgba(255,234,190,.16)",n.lineWidth=2,n.beginPath();for(let f=0;f<=512;f+=5){const y=150+Math.sin(f*.014+e)*17+Math.sin(f*.032)*6;f===0?n.moveTo(f,y):n.lineTo(f,y)}n.stroke()}const h=(f,y,x,M)=>{n.fillStyle=x,n.beginPath(),n.moveTo(0,512);for(let A=0;A<=512;A+=6){const b=f+Math.sin(A*.011+M)*y+Math.sin(A*.027+M*1.9)*y*.34;n.lineTo(A,b)}n.lineTo(512,512),n.closePath(),n.fill()};h(312+i()*38,34+i()*24,r.hill2,1.4+e),h(382+i()*42,30+i()*18,r.hill,3.1+e*1.2);const u=e%2===0;if(u){const f=n.createLinearGradient(0,390,0,512);f.addColorStop(0,"rgba(203,220,232,.28)"),f.addColorStop(1,"rgba(232,243,250,.08)"),n.fillStyle=f,n.beginPath(),n.ellipse(256,480,340,100,0,0,Math.PI*2),n.fill()}const d=(f,y,x,M,A)=>{n.fillStyle=M,n.globalAlpha=A;for(let b=0;b<3;b++){const E=b/3,R=x*(.28-E*.055),z=y-x*E*.42;n.beginPath(),n.moveTo(f,z-x*.45),n.lineTo(f-R,z+x*.08),n.lineTo(f+R,z+x*.08),n.closePath(),n.fill()}n.globalAlpha=1};if(u){const f=3+Math.floor(i()*5);for(let y=0;y<f;y++){const x=20+i()*472,M=410+i()*60;d(x,M,80+i()*120,"rgba(5,12,14,.9)",.85+i()*.15)}}if(e%4===0){const f=306+i()*80,y=395+i()*25;n.fillStyle="#17100d",n.fillRect(f-32,y-38,64,43),n.beginPath(),n.moveTo(f-42,y-38),n.lineTo(f,y-66),n.lineTo(f+42,y-38),n.closePath(),n.fill(),n.fillStyle="rgba(255,203,114,.8)",n.shadowColor="rgba(255,187,89,.8)",n.shadowBlur=14,n.fillRect(f-19,y-26,11,13),n.fillRect(f+8,y-26,11,13),n.shadowBlur=0}const p=20+Math.floor(i()*22);for(let f=0;f<p;f++){const y=i()*512,x=280+i()*210,M=1+i()*4;n.fillStyle=`rgba(255,210,135,${.08+i()*.28})`,n.beginPath(),n.arc(y,x,M,0,Math.PI*2),n.fill()}const g=n.createRadialGradient(256,248,100,256,256,360);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(.72,"rgba(0,0,0,.08)"),g.addColorStop(1,"rgba(0,0,0,.55)"),n.fillStyle=g,n.fillRect(0,0,512,512);const _=document.createElement("canvas");_.width=_.height=512;const m=_.getContext("2d");return m.filter="brightness(1.4) contrast(1.08) saturate(1.2)",m.drawImage(t,0,0),_}function wb(e,t){const i=document.createElement("canvas");i.width=i.height=64;const s=i.getContext("2d");s.filter="brightness(1.65) contrast(1.15) saturate(1.25)",Id(s,e,0,0,64,64),s.filter="none";const r=s.getImageData(0,0,64,64).data,a=[],o=[],l=Xn(7211);for(let h=0;h<64;h++)for(let u=0;u<64;u++){const d=(u+.5)/64,p=(h+.5)/64,g=(d-.5)*2*t,_=(.5-p)*2*t;if(g*g+_*_>t*t)continue;const m=(h*64+u)*4;if(r[m+3]<10)continue;const y=r[m]/255,x=r[m+1]/255,M=r[m+2]/255,A=y*.299+x*.587+M*.114;if(A<.028&&l()<.45)continue;const b=1.35+A*.32+l()*.18;a.push(g+(l()-.5)*t*.035,_+(l()-.5)*t*.035,(l()-.5)*t*.1),o.push(y*b,x*b,M*b)}const c=new le;return c.setAttribute("position",new xe(a,3)),c.setAttribute("color",new xe(o,3)),c}let vl=null;function Eb(e=512){if(vl&&vl.width===e)return vl;const t=document.createElement("canvas");t.width=t.height=e;const n=t.getContext("2d"),i=Xn(3317),s=e/512,r=Math.round(6800*s*s);for(let a=0;a<r;a++){const o=i()*e,l=i()*e,c=(1.1+Math.pow(i(),1.4)*2.6)*s;n.fillStyle=`rgba(255,255,255,${.5+i()*.5})`,n.beginPath(),n.arc(o,l,Math.max(.3,c),0,Math.PI*2),n.fill()}return vl=t,t}function Tb(e){const n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d"),s=512/2,r=222,a=Xn(1883),o=new Z(e?.main||"#ffd27a"),l=new Z(e?.light||"#ffe9b8");for(let h=0;h<210;h++){const u=h/210*Math.PI*2+(a()-.5)*.08,d=r+(a()-.5)*13,p=s+Math.cos(u)*d,g=s+Math.sin(u)*d,_=a()<.7?l:o,m=.3+a()*.65,f=.9+a()*2.2;i.shadowColor=`rgba(255,226,164,${m*.55})`,i.shadowBlur=3.5,i.fillStyle=`rgba(${Math.round(_.r*255)},${Math.round(_.g*255)},${Math.round(_.b*255)},${m})`,i.beginPath(),i.arc(p,g,f,0,Math.PI*2),i.fill()}i.shadowBlur=0;for(let h=0;h<44;h++){const u=a()*Math.PI*2,d=r+18+a()*42,p=s+Math.cos(u)*d,g=s+Math.sin(u)*d;i.fillStyle=`rgba(255,242,210,${.1+a()*.42})`,i.beginPath(),i.arc(p,g,.5+a()*1.6,0,Math.PI*2),i.fill()}const c=new en(n);return c.colorSpace=ue,c.anisotropy=4,c}function Ab(e){const i=document.createElement("canvas");i.width=i.height=256;const s=i.getContext("2d"),r=256/2,a=202*.5;s.save(),s.beginPath(),s.arc(r,r,a,0,Math.PI*2),s.clip(),s.filter="brightness(1.8) contrast(1.12) saturate(1.18)",Id(s,e,r-a,r-a,a*2,a*2),s.filter="none";const o=s.createRadialGradient(r-58*.5,r-76*.5,24*.5,r,r,a*1.05);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.62,"rgba(0,0,0,0.03)"),o.addColorStop(1,"rgba(0,0,0,0.38)"),s.fillStyle=o,s.fillRect(0,0,256,256),s.globalCompositeOperation="destination-out";const l=Xn(6417),c=Math.round(760*.5*.5);for(let d=0;d<c;d++){const p=l()*Math.PI*2,g=Math.sqrt(l())*a,_=r+Math.cos(p)*g,m=r+Math.sin(p)*g;s.fillStyle=`rgba(0,0,0,${.18+l()*.42})`,s.beginPath(),s.arc(_,m,(.6+l()*1.6)*.5,0,Math.PI*2),s.fill()}const h=s.createRadialGradient(r,r,a*.72,r,r,a);h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.78,"rgba(0,0,0,0.82)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.restore(),s.globalCompositeOperation="destination-in",s.fillStyle=h,s.fillRect(0,0,256,256),s.globalCompositeOperation="destination-in",s.drawImage(Eb(256),0,0),s.globalCompositeOperation="source-over";const u=new en(i);return u.colorSpace=ue,u.anisotropy=4,u}function Cb(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.translate(128,128);const n=t.createRadialGradient(0,0,0,0,0,92);n.addColorStop(0,"rgba(255,255,255,.92)"),n.addColorStop(.12,"rgba(255,255,255,.48)"),n.addColorStop(.42,"rgba(255,255,255,.1)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-128,-128,256,256);const i=(r,a,o,l)=>{t.save(),t.rotate(r);const c=t.createLinearGradient(0,0,a,0);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.35,`rgba(255,255,255,${l*.62})`),c.addColorStop(.76,`rgba(255,255,255,${l*.16})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.moveTo(0,-o),t.lineTo(a,0),t.lineTo(0,o),t.closePath(),t.fill(),t.restore()};i(0,118,6.2,.96),i(Math.PI,118,6.2,.96),i(Math.PI*.5,118,6.2,.96),i(Math.PI*1.5,118,6.2,.96),i(Math.PI*.25,58,3.2,.5),i(Math.PI*.75,58,3.2,.5),i(Math.PI*1.25,58,3.2,.5),i(Math.PI*1.75,58,3.2,.5);const s=new en(e);return s.colorSpace=ue,s}function Pb(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.translate(128,128);const n=t.createRadialGradient(0,0,0,0,0,94);n.addColorStop(0,"rgba(255,255,255,.85)"),n.addColorStop(.3,"rgba(255,255,255,.18)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-128,-128,256,256);const i=(a,o,l,c)=>{t.save(),t.rotate(a);const h=t.createLinearGradient(0,-o,0,o);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.28,`rgba(255,255,255,${c*.55})`),h.addColorStop(.5,`rgba(255,255,255,${c})`),h.addColorStop(.72,`rgba(255,255,255,${c*.55})`),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.beginPath(),t.moveTo(0,-o),t.lineTo(l,0),t.lineTo(0,o),t.lineTo(-l,0),t.closePath(),t.fill(),t.restore()};i(0,108,15,.96),i(Math.PI*.25,58,7,.42);const s=t.createRadialGradient(0,0,0,0,0,26);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.4,"rgba(255,255,255,.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(-32,-32,64,64);const r=new en(e);return r.colorSpace=ue,r}function Rb(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.translate(128,128);const n=t.createRadialGradient(0,0,0,0,0,90);n.addColorStop(0,"rgba(255,255,255,.78)"),n.addColorStop(.38,"rgba(255,255,255,.14)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-128,-128,256,256),t.globalCompositeOperation="lighter";for(let s=0;s<6;s++){t.save(),t.rotate(s/6*Math.PI*2);const r=t.createLinearGradient(0,0,0,-105);r.addColorStop(0,"rgba(255,255,255,.95)"),r.addColorStop(.42,"rgba(255,255,255,.38)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.beginPath(),t.moveTo(0,0),t.lineTo(4.2,-18),t.lineTo(0,-105),t.lineTo(-4.2,-18),t.closePath(),t.fill(),t.restore()}const i=new en(e);return i.colorSpace=ue,i}function Lb(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.translate(128,128);const n=t.createRadialGradient(0,0,0,0,0,92);n.addColorStop(0,"rgba(255,255,255,.82)"),n.addColorStop(.35,"rgba(255,255,255,.16)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-128,-128,256,256),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++){t.save(),t.rotate(s/8*Math.PI*2);const r=s%2===0?108:57,a=s%2===0?3.4:1.7,o=t.createLinearGradient(0,0,0,-r);o.addColorStop(0,"rgba(255,255,255,.95)"),o.addColorStop(.45,"rgba(255,255,255,.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.moveTo(0,0),t.lineTo(a,-14),t.lineTo(0,-r),t.lineTo(-a,-14),t.closePath(),t.fill(),t.restore()}const i=new en(e);return i.colorSpace=ue,i}function Ib(e){const n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d");return Id(i,e,0,0,512,512),n.toDataURL("image/jpeg",.84)}async function Db(e){if(!e||!Array.isArray(e.photos)||!e.photos.length)return null;const t=[];for(const n of e.photos.slice(0,50)){if(!n||typeof n.displayImage!="string"||!n.displayImage.startsWith("data:image/"))continue;const i=new Image;if(!await new Promise(a=>{i.onload=()=>a(!0),i.onerror=()=>a(!1),i.src=n.displayImage})||!i.naturalWidth)continue;const r=n.meta&&typeof n.meta=="object"?n.meta:{};t.push({source:i,displayImage:n.displayImage,label:typeof n.label=="string"?n.label.slice(0,20):"回忆",isUser:!!n.isUser,meta:{description:String(r.description||"").slice(0,15),place:String(r.place||"").slice(0,30),time:String(r.time||"").slice(0,40)},orbRadius:Dn(Number(n.orbRadius)||18,6,80),baseX:Number.isFinite(n.baseX)?n.baseX:null,baseY:Number.isFinite(n.baseY)?n.baseY:null,baseZ:Number.isFinite(n.baseZ)?n.baseZ:null,phase:Number.isFinite(n.phase)?n.phase:null,floatSpeed:Number.isFinite(n.floatSpeed)?n.floatSpeed:null})}return t.length?{orbSize:Dn(Number(e.orbSize)||1,.6,1.5),photos:t}:null}function Mg(e,t,n){let i="";for(let s=0;s<n;s++){const r=e.getUint8(t+s);if(r===0)break;i+=String.fromCharCode(r)}return i}function Ah(e,t,n,i){const s=t+n;if(!Number.isFinite(s)||s<0||s+2>e.byteLength)return null;const r=e.getUint16(s,i);if(r>512)return null;const a=new Map;for(let o=0;o<r;o++){const l=s+2+o*12;if(l+12>e.byteLength)break;a.set(e.getUint16(l,i),l)}return a}function Dd(e,t,n,i){if(n===void 0||n+12>e.byteLength)return null;const s=e.getUint16(n+2,i),r=e.getUint32(n+4,i),o={1:1,2:1,3:2,4:4,5:8,7:1,9:4,10:8}[s];if(!o)return null;const l=o*r;if(!Number.isFinite(l)||l<=0||l>4e6)return null;const c=l<=4?n+8:t+e.getUint32(n+8,i);return c<0||c+l>e.byteLength?null:{type:s,count:r,offset:c}}function Ws(e,t,n,i,s){const r=n?.get(i),a=Dd(e,t,r,s);return!a||a.type!==2?"":Mg(e,a.offset,a.count).trim()}function tm(e,t,n,i,s){const r=n?.get(i),a=Dd(e,t,r,s);return a?a.type===4&&a.count>=1?e.getUint32(a.offset,s):a.type===3&&a.count>=1?e.getUint16(a.offset,s):a.type===9&&a.count>=1?e.getInt32(a.offset,s):null:null}function em(e,t,n,i,s){const r=n?.get(i),a=Dd(e,t,r,s);if(!a||a.type!==5)return[];const o=[];for(let l=0;l<a.count;l++){const c=e.getUint32(a.offset+l*8,s),h=e.getUint32(a.offset+l*8+4,s);o.push(h?c/h:0)}return o}function Ub(e){const t=/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2})/.exec(String(e||"").trim());return t?`${t[1]}-${t[2]}-${t[3]}T${t[4]}:${t[5]}`:""}function nm(e,t){if(!Array.isArray(e)||e.length<3)return null;const n=e[0]+e[1]/60+e[2]/3600;return Number.isFinite(n)?t==="S"||t==="W"?-n:n:null}async function Nb(e){const t={time:"",place:""};if(!(/jpe?g/i.test(e?.type||"")||/\.jpe?g$/i.test(e?.name||"")))return t;let i;try{i=await e.arrayBuffer()}catch{return t}if(!i||i.byteLength<20)return t;const s=new DataView(i);if(s.getUint16(0,!1)!==65496)return t;let r=2,a=-1;for(;r+4<=s.byteLength;){if(s.getUint8(r)!==255){r++;continue}let m=s.getUint8(r+1);for(r+=2;m===255&&r<s.byteLength;)m=s.getUint8(r),r++;if(m===216||m===217||m===1||m>=208&&m<=215)continue;if(r+2>s.byteLength)break;const f=s.getUint16(r,!1);if(f<2||r+f>s.byteLength)break;if(m===225){const y=r+2;if(f>=8&&Mg(s,y,6)==="Exif"){a=y+6;break}}if(m===218)break;r+=f}if(a<0||a+8>s.byteLength)return t;const o=s.getUint16(a,!1);if(o!==18761&&o!==19789)return t;const l=o===18761;if(s.getUint16(a+2,l)!==42)return t;const c=s.getUint32(a+4,l),h=Ah(s,a,c,l);if(!h)return t;const u=tm(s,a,h,34665,l),d=u?Ah(s,a,u,l):null,p=[];d&&(p.push(Ws(s,a,d,36867,l)),p.push(Ws(s,a,d,36868,l))),p.push(Ws(s,a,h,36867,l)),p.push(Ws(s,a,h,36868,l)),p.push(Ws(s,a,h,306,l));for(const m of p){const f=Ub(m);if(f){t.time=f;break}}const g=tm(s,a,h,34853,l),_=g?Ah(s,a,g,l):null;if(_){const m=Ws(s,a,_,1,l).toUpperCase(),f=Ws(s,a,_,3,l).toUpperCase(),y=nm(em(s,a,_,2,l),m),x=nm(em(s,a,_,4,l),f);y!==null&&x!==null&&(t.place=`GPS ${Math.abs(y).toFixed(5)}°${y>=0?"N":"S"}, ${Math.abs(x).toFixed(5)}°${x>=0?"E":"W"}`)}return t}class Fb{constructor(t,n={}){this.canvas=t,this.theme=n.theme||{main:"#ffd27a",light:"#ffe9b8",star:"#ffe9a0"},this.onClose=n.onClose||(()=>{}),this.readOnly=!!n.readOnly,this.pendingSnapshot=n.snapshot||null,this.mobile=window.matchMedia("(max-width: 760px)").matches,this.overlay=document.getElementById("memory"),this.addBtn=document.getElementById("memoryAdd"),this.fileInput=document.getElementById("memoryFile"),this.closeBtn=document.getElementById("memoryClose"),this.burstEl=document.getElementById("memoryBurst"),this.importEl=document.getElementById("memoryImport"),this.importCloseBtn=document.getElementById("memoryImportClose"),this.importPickBtn=document.getElementById("memoryImportPick"),this.importPreview=document.getElementById("memoryImportPreview"),this.importTimeInput=document.getElementById("memoryImportTime"),this.importPlaceInput=document.getElementById("memoryImportPlace"),this.importDescInput=document.getElementById("memoryImportDesc"),this.importCountEl=document.getElementById("memoryImportCount"),this.importAddBtn=document.getElementById("memoryImportAdd"),this.importExifEl=document.getElementById("memoryImportExif"),this.galleryGrid=document.getElementById("memoryGalleryGrid"),this.galleryCountEl=document.getElementById("memoryGalleryCount"),this.selectedLabel=document.getElementById("memorySelectedLabel"),this.tabGallery=document.getElementById("memoryTabGallery"),this.tabEdit=document.getElementById("memoryTabEdit"),this.tabGalleryCount=document.getElementById("memoryTabGalleryCount"),this.galleryPage=document.getElementById("memoryGalleryPage"),this.editPage=document.getElementById("memoryEditPage"),this.settingsScroll=document.getElementById("memorySettingsScroll"),this.editBackBtn=document.getElementById("memoryEditBack"),this.orbSizeInput=document.getElementById("memoryOrbSize"),this.orbSizeValue=document.getElementById("memoryOrbSizeValue"),this.deleteConfirmEl=document.getElementById("memoryDeleteConfirm"),this.deleteNameEl=document.getElementById("memoryDeleteName"),this.deleteCancelBtn=document.getElementById("memoryDeleteCancel"),this.deleteConfirmBtn=document.getElementById("memoryDeleteConfirmBtn"),this.photoViewer=document.getElementById("memoryPhotoViewer"),this.photoCloseBtn=document.getElementById("memoryPhotoClose"),this.photoImage=document.getElementById("memoryPhotoImage"),this.photoDesc=document.getElementById("memoryPhotoDesc"),this.photoTime=document.getElementById("memoryPhotoTime"),this.photoPlace=document.getElementById("memoryPhotoPlace"),this.importOpen=!1,this.photoOpen=!1,this.importPage="gallery",this.pendingFile=null,this.pendingImageUrl="",this.exifRequestId=0,this.activePhoto=null,this.selectedOrb=null,this.galleryItems=[],this.gesturePhotoIndex=0,this.orbSizeScale=1,this.pendingDeleteIndex=-1,this.deleteConfirmOpen=!1,this.raycaster=new gg,this.pointerNdc=new Nt,this.hitMeshes=[],this.initialized=!1,this.opened=!1,this.closing=!1,this.reveal=0,this.openTime=0,this.raf=0,this.lastTime=0,this.pointers=new Map,this.dragging=!1,this.pinchDistance=0,this.down=null,this.pan={x:0,y:0},this.panTarget={x:0,y:0},this.zoom=1,this.zoomTarget=1,this.photos=[],this.orbs=[],this.slots=[],this.slotIndex=0,this.orbitAxisZ=-650,this.defaultPhotoCount=50,this.maxPhotos=50,this.bindUI(),this.bindControls()}bindUI(){this.addBtn?.addEventListener("click",t=>{t.stopPropagation(),this.openImport()}),this.closeBtn?.addEventListener("click",t=>{t.stopPropagation(),this.close()}),this.importCloseBtn?.addEventListener("click",t=>{t.stopPropagation(),this.closeImport()}),this.importPickBtn?.addEventListener("click",t=>{t.stopPropagation(),this.fileInput?.click()}),this.fileInput?.addEventListener("change",()=>{const t=(this.fileInput.files||[])[0];!t||!t.type.startsWith("image/")||this.setPendingFile(t)}),this.importDescInput?.addEventListener("input",()=>{const t=this.importDescInput.value.slice(0,15);this.importDescInput.value!==t&&(this.importDescInput.value=t),this.importCountEl&&(this.importCountEl.textContent=`${t.length} / 15`)}),this.importAddBtn?.addEventListener("click",t=>{t.stopPropagation(),this.commitImport()}),this.photoCloseBtn?.addEventListener("click",t=>{t.stopPropagation(),this.closePhoto()}),this.tabGallery?.addEventListener("click",t=>{t.stopPropagation(),this.setImportPage("gallery")}),this.tabEdit?.addEventListener("click",t=>{t.stopPropagation(),this.setImportPage("edit")}),this.editBackBtn?.addEventListener("click",t=>{t.stopPropagation(),this.setImportPage("gallery")}),this.orbSizeInput?.addEventListener("input",()=>{if(this.readOnly)return;const t=Math.max(60,Math.min(150,Number(this.orbSizeInput.value)||100));this.orbSizeScale=t/100,this.orbSizeValue&&(this.orbSizeValue.textContent=`${t}%`)}),this.deleteCancelBtn?.addEventListener("click",t=>{t.stopPropagation(),this.closeDeleteConfirm()}),this.deleteConfirmBtn?.addEventListener("click",t=>{t.stopPropagation(),this.confirmDeleteOrb()}),this.photoViewer?.addEventListener("click",t=>{t.target===this.photoViewer&&this.closePhoto()}),this.importEl?.addEventListener("click",t=>{t.target===this.importEl&&this.closeImport()}),window.addEventListener("keydown",t=>{this.opened&&t.key==="Escape"&&(t.preventDefault(),this.photoOpen?this.closePhoto():this.deleteConfirmOpen?this.closeDeleteConfirm():this.importOpen?this.closeImport():this.close())}),window.addEventListener("resize",()=>{this.initialized&&this.resize()})}defaultMemoryMeta(t){const n=["把这一刻藏进星光","那年冬天的第一场雪","愿所有美好如期而至","温柔的人间烟火","和喜欢的人一起","听雪落下的声音","把愿望挂在树上","回家的路有灯","圣诞快乐，平平安安","一树星光，一屋暖意","留住今晚的月色","岁岁常欢愉"],i=["哈尔滨 · 中央大街","家里的圣诞树旁","北海道 · 小樽","北京 · 胡同小院","上海 · 梧桐区","芬兰 · 罗瓦涅米","窗边的暖灯下","外婆家的客厅","雪后的松林","远方的小镇","冬夜的街角","温暖的壁炉旁"],s=["2025-12-24T20:18","2025-12-24T18:40","2025-12-25T09:12","2025-12-23T21:05","2024-12-24T19:36","2025-12-20T16:28","2025-12-24T23:10","2025-12-18T20:45","2025-12-25T11:02","2024-12-25T22:16","2025-12-21T18:58","2025-12-24T17:20"],r=t%n.length;return{description:n[r],place:i[r],time:s[r]}}formatMetaTime(t){if(!t)return"";const[n,i]=String(t).split("T");return`${n.replace(/-/g,".")}${i?` ${i}`:""}`}openImport(){if(this.readOnly||!this.opened)return;this.photoOpen&&this.closePhoto(),this.importOpen=!0,document.body.classList.add("memory-import-open"),this.importEl?.classList.add("open"),this.importEl?.setAttribute("aria-hidden","false"),this.renderGallery();let t=0;if(this.selectedOrb&&this.orbs.includes(this.selectedOrb))t=this.selectedOrb.index;else{const n=this.orbs.findIndex(i=>!i.isUser);t=n>=0?n:0}this.selectOrb(t),this.setImportPage("gallery")}setImportPage(t){if(this.closeDeleteConfirm(),t==="edit"&&!this.selectedOrb){const n=this.orbs.findIndex(i=>!i.isUser);this.selectOrb(n>=0?n:0)}if(this.importPage=t,this.importEl&&(this.importEl.dataset.page=t),this.tabGallery){const n=t==="gallery";this.tabGallery.classList.toggle("active",n),this.tabGallery.setAttribute("aria-selected",String(n))}if(this.tabEdit){const n=t==="edit";this.tabEdit.classList.toggle("active",n),this.tabEdit.setAttribute("aria-selected",String(n))}this.galleryPage&&(this.galleryPage.classList.toggle("active",t==="gallery"),this.galleryPage.setAttribute("aria-hidden",String(t!=="gallery"))),this.editPage&&(this.editPage.classList.toggle("active",t==="edit"),this.editPage.setAttribute("aria-hidden",String(t!=="edit"))),this.settingsScroll&&(this.settingsScroll.scrollTop=0)}renderGallery(){this.galleryGrid&&(this.galleryGrid.innerHTML="",this.galleryItems=[],this.orbs.forEach((t,n)=>{const i=document.createElement("div");i.className="memory-gallery-item",i.setAttribute("role","button"),i.tabIndex=0,t.isUser&&i.classList.add("user-photo"),i.title=t.meta?.description||`第 ${n+1} 枚回忆`;const s=document.createElement("img");s.src=t.displayImage,s.alt=t.meta?.description||`第 ${n+1} 枚回忆`;const r=document.createElement("span");if(r.className="memory-gallery-status",i.append(s,r),this.orbs.length>1){const o=document.createElement("button");o.type="button",o.className="memory-gallery-delete",o.textContent="×",o.title="删除这颗回忆",o.setAttribute("aria-label",`删除第 ${n+1} 枚回忆`),o.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation(),this.askDeleteOrb(n)}),i.append(o)}const a=()=>{this.selectOrb(n),this.setImportPage("edit")};i.addEventListener("click",o=>{o.stopPropagation(),a()}),i.addEventListener("keydown",o=>{o.target===i&&(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),a())}),this.galleryGrid.append(i),this.galleryItems.push(i)}),this.galleryCountEl&&(this.galleryCountEl.textContent=`${this.orbs.length} 枚`),this.tabGalleryCount&&(this.tabGalleryCount.textContent=String(this.orbs.length)))}askDeleteOrb(t){if(this.orbs.length<=1)return;const n=this.orbs[t];n&&(this.pendingDeleteIndex=t,this.deleteConfirmOpen=!0,this.deleteNameEl&&(this.deleteNameEl.textContent=`第 ${t+1} 枚 · ${n.meta?.description||"未命名回忆"} · 删除后不可恢复`),this.deleteConfirmEl?.classList.add("open"),this.deleteConfirmEl?.setAttribute("aria-hidden","false"))}closeDeleteConfirm(){this.pendingDeleteIndex=-1,this.deleteConfirmOpen=!1,this.deleteConfirmEl?.classList.remove("open"),this.deleteConfirmEl?.setAttribute("aria-hidden","true")}confirmDeleteOrb(){const t=this.pendingDeleteIndex;this.closeDeleteConfirm(),this.deleteOrb(t)}deleteOrb(t){if(this.readOnly||this.orbs.length<=1)return;const n=this.orbs[t];if(!n)return;const i=this.selectedOrb===n;this.orbsGroup.remove(n.group),this.hitMeshes=this.hitMeshes.filter(s=>s.userData.orb!==n),this.orbs.splice(t,1),this.photos.splice(t,1),this.orbs.forEach((s,r)=>{s.index=r}),n.isUser&&(n.coreMaterial?.map?.dispose(),n.coreMaterial?.dispose(),n.material?.dispose(),n.photo?.geometry?.dispose()),i&&(this.selectedOrb=this.orbs[Math.min(t,this.orbs.length-1)]||null),this.selectedOrb&&(this.selectedOrb.index=this.orbs.indexOf(this.selectedOrb)),this.renderGallery(),this.selectedOrb&&this.selectOrb(this.selectedOrb.index),this.setImportPage("gallery")}selectOrb(t){const n=this.orbs[t];if(!n)return;this.closeDeleteConfirm(),this.exifRequestId++,this.setExifStatus(""),this.selectedOrb=n,this.releasePendingUrl(),this.pendingFile=null,this.fileInput&&(this.fileInput.value=""),this.galleryItems.forEach((s,r)=>s.classList.toggle("selected",r===t)),this.selectedLabel&&(this.selectedLabel.textContent=`第 ${t+1} 枚 / ${this.orbs.length}`);const i=n.meta||{};this.importTimeInput&&(this.importTimeInput.value=i.time||""),this.importPlaceInput&&(this.importPlaceInput.value=i.place||""),this.importDescInput&&(this.importDescInput.value=i.description||""),this.importCountEl&&(this.importCountEl.textContent=`${(i.description||"").length} / 15`),this.importPreview&&(this.importPreview.src=n.displayImage),this.importPickBtn?.classList.add("has-image"),this.importAddBtn&&(this.importAddBtn.disabled=!1,this.importAddBtn.textContent="保存这颗回忆")}setExifStatus(t,n=""){const i=this.importExifEl;if(i){if(!t){i.hidden=!0,i.textContent="",i.classList.remove("detected","manual");return}i.hidden=!1,i.textContent=t,i.classList.toggle("detected",n==="detected"),i.classList.toggle("manual",n==="manual")}}releasePendingUrl(){this.pendingImageUrl&&(URL.revokeObjectURL(this.pendingImageUrl),this.pendingImageUrl="")}setPendingFile(t){if(this.readOnly)return;this.releasePendingUrl(),this.exifRequestId++;const n=this.exifRequestId;this.pendingFile=t,this.pendingImageUrl=URL.createObjectURL(t),this.fileInput&&(this.fileInput.value=""),this.importPreview&&(this.importPreview.src=this.pendingImageUrl),this.importPickBtn?.classList.add("has-image"),this.importTimeInput&&(this.importTimeInput.value=""),this.importPlaceInput&&(this.importPlaceInput.value=""),this.setExifStatus("正在识别照片中的拍摄信息…"),this.importAddBtn&&(this.importAddBtn.disabled=!1,this.importAddBtn.textContent="替换并保存"),Nb(t).then(i=>{if(n!==this.exifRequestId||this.pendingFile!==t)return;const s=[];i.time&&this.importTimeInput&&(this.importTimeInput.value=i.time,s.push("拍摄时间")),i.place&&this.importPlaceInput&&(this.importPlaceInput.value=i.place.slice(0,30),s.push("拍摄地点")),s.length===2?this.setExifStatus("已自动读取拍摄时间与拍摄地点","detected"):s.length===1?this.setExifStatus(s[0]==="拍摄时间"?"已自动读取拍摄时间，请手动填写拍摄地点":"已自动读取拍摄地点，请手动填写拍摄时间","detected"):this.setExifStatus("未检测到拍摄信息，请手动填写拍摄时间和地点","manual")}).catch(()=>{n===this.exifRequestId&&this.setExifStatus("未能读取拍摄信息，请手动填写拍摄时间和地点","manual")}),window.requestAnimationFrame(()=>{this.importPreview?.scrollIntoView({block:"nearest",behavior:"smooth"})})}closeImport(){this.exifRequestId++,this.closeDeleteConfirm(),this.setExifStatus(""),this.importOpen=!1,document.body.classList.remove("memory-import-open"),this.importEl?.classList.remove("open"),this.importEl?.setAttribute("aria-hidden","true"),this.galleryGrid&&(this.galleryGrid.replaceChildren(),this.galleryItems=[]),this.releasePendingUrl(),this.pendingFile=null,this.fileInput&&(this.fileInput.value=""),this.importPreview&&this.importPreview.removeAttribute("src"),this.importPickBtn?.classList.remove("has-image"),this.importAddBtn&&(this.importAddBtn.disabled=!0,this.importAddBtn.textContent="保存这颗回忆")}normalizeMeta(t={}){return{description:String(t.description||"").trim().slice(0,15),place:String(t.place||"").trim().slice(0,30),time:String(t.time||"")}}applyOrbMeta(t,n){this.readOnly||(t.meta=this.normalizeMeta(n),this.photos[t.index]={label:t.label,...t.meta,displayImage:t.displayImage},this.updateGalleryItem(t))}applyOrbAssets(t,n,i){this.readOnly||(t.core.material=n.coreMaterial,t.photo.geometry=n.photoGeometry,t.photo.material=n.photoMaterial,t.material=n.photoMaterial,t.coreMaterial=n.coreMaterial,t.displayImage=n.displayImage,t.label="我的照片",t.isUser=!0,t.meta=this.normalizeMeta(i),this.photos[t.index]={label:t.label,...t.meta,displayImage:t.displayImage},this.updateGalleryItem(t),this.reveal>0&&(n.photoMaterial.opacity=.58*this.reveal,n.coreMaterial.opacity=.96*Math.min(1,this.reveal*1.3)))}updateGalleryItem(t){const n=this.galleryItems[t.index];if(!n)return;n.classList.toggle("user-photo",!!t.isUser),n.title=t.meta?.description||`第 ${t.index+1} 枚回忆`;const i=n.querySelector("img");i&&(i.src=t.displayImage,i.alt=t.meta?.description||`第 ${t.index+1} 枚回忆`)}commitImport(){if(this.readOnly)return;const t=this.selectedOrb;if(!t)return;const n={description:(this.importDescInput?.value||"").trim().slice(0,15),place:(this.importPlaceInput?.value||"").trim().slice(0,30),time:this.importTimeInput?.value||""};if(!this.pendingFile||!this.pendingImageUrl){this.applyOrbMeta(t,n),this.closeImport();return}const i=this.pendingImageUrl,s=new Image;this.importAddBtn&&(this.importAddBtn.disabled=!0,this.importAddBtn.textContent="正在替换…"),s.onload=()=>{const r=this.createPhotoAssets(s,t.orbRadius);this.applyOrbAssets(t,r,n),this.closeImport()},s.onerror=()=>{this.importAddBtn&&(this.importAddBtn.disabled=!1,this.importAddBtn.textContent="替换并保存")},s.src=i}openPhoto(t){if(!t||!t.displayImage)return;this.photoOpen=!0,this.activePhoto=t,this.photoImage&&(this.photoImage.src=t.displayImage,this.photoImage.alt=t.meta?.description||"回忆照片");const n=t.meta||{};this.photoDesc&&(this.photoDesc.textContent=n.description?`“${n.description}”`:""),this.photoTime&&(this.photoTime.textContent=n.time?`拍摄于 ${this.formatMetaTime(n.time)}`:""),this.photoPlace&&(this.photoPlace.textContent=n.place?`拍摄地点 · ${n.place}`:""),this.photoViewer?.classList.add("open"),this.photoViewer?.setAttribute("aria-hidden","false")}closePhoto(){this.photoOpen=!1,this.activePhoto=null,this.photoViewer?.classList.remove("open"),this.photoViewer?.setAttribute("aria-hidden","true"),this.photoImage&&this.photoImage.removeAttribute("src"),this.photoDesc&&(this.photoDesc.textContent=""),this.photoTime&&(this.photoTime.textContent=""),this.photoPlace&&(this.photoPlace.textContent="")}gesturePan(t,n){this.opened&&(this.panTarget.x=Dn(this.panTarget.x-t*1250,-520,520),this.panTarget.y=Dn(this.panTarget.y+n*1250,-330,330))}gestureZoom(t){this.opened&&(this.zoomTarget=Dn(1+(t-1)*2.2,.62,2))}gestureOpenNextPhoto(){if(!this.opened||this.importOpen||this.photoOpen||!this.orbs.length)return!1;const t=this.gesturePhotoIndex%this.orbs.length,n=this.orbs[t];return n?(this.gesturePhotoIndex=(t+1)%this.orbs.length,this.openPhoto(n),!0):!1}gestureClosePhoto(){this.photoOpen&&this.closePhoto()}gestureClose(){this.opened&&this.close()}pickPhoto(t,n){if(!this.hitMeshes.length)return null;const i=this.canvas.getBoundingClientRect();this.pointerNdc.set((t-i.left)/i.width*2-1,-((n-i.top)/i.height)*2+1),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const s=this.raycaster.intersectObjects(this.hitMeshes,!1);return s.length?s[0].object.userData.orb:null}bindControls(){const t=this.canvas;t.addEventListener("pointerdown",i=>{if(!(i.button!==void 0&&i.button!==0)){if(t.setPointerCapture?.(i.pointerId),this.pointers.set(i.pointerId,{x:i.clientX,y:i.clientY}),this.pointers.size===1)this.dragging=!0,this.down={x:i.clientX,y:i.clientY,moved:0},this.overlay.classList.add("dragging");else if(this.pointers.size===2){this.dragging=!1;const s=[...this.pointers.values()];this.pinchDistance=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y),this.down=null}}}),t.addEventListener("pointermove",i=>{const s=this.pointers.get(i.pointerId);if(!s)return;const r=i.clientX-s.x,a=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,this.pointers.size===2){const o=[...this.pointers.values()],l=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y);this.pinchDistance>0&&(this.zoomTarget=Dn(this.zoomTarget*(l/this.pinchDistance),.62,2)),this.pinchDistance=l,this.panTarget.x=Dn(this.panTarget.x-r*.8/this.zoomTarget,-520,520),this.panTarget.y=Dn(this.panTarget.y+a*.8/this.zoomTarget,-330,330);return}this.dragging&&(this.down&&(this.down.moved+=Math.abs(r)+Math.abs(a)),this.panTarget.x=Dn(this.panTarget.x-r*.82/this.zoomTarget,-520,520),this.panTarget.y=Dn(this.panTarget.y+a*.82/this.zoomTarget,-330,330))});const n=i=>{if(this.pointers.has(i.pointerId))if(this.pointers.delete(i.pointerId),this.pointers.size===0){const s=this.down&&this.down.moved<6;if(this.dragging=!1,this.down=null,this.overlay.classList.remove("dragging"),s&&!this.importOpen&&!this.photoOpen){const r=this.pickPhoto(i.clientX,i.clientY);r&&this.openPhoto(r)}}else this.pointers.size===1&&(this.pinchDistance=0,this.dragging=!0)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointermove",i=>{if(this.pointers.size>0||this.importOpen||this.photoOpen)return;const s=this.pickPhoto(i.clientX,i.clientY);t.style.cursor=s?"pointer":"grab"}),t.addEventListener("wheel",i=>{i.preventDefault(),this.zoomTarget=Dn(this.zoomTarget*Math.exp(-i.deltaY*.0012),.62,2)},{passive:!1})}init(){if(this.initialized)return;this.initialized=!0;const t=new fg({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance"});if(t.setPixelRatio(Math.min(window.devicePixelRatio||1,this.mobile?1.3:1.5)),t.setClearColor(131591,1),t.outputColorSpace=ue,t.toneMapping=lc,t.toneMappingExposure=1.08,this.renderer=t,this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.contextLost=!0,this.stop()}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.viewportWidth=0,this.viewportHeight=0,this.resize(),this.opened&&this.start()}),this.scene=new Uu,this.camera=new Un(48,1,.1,4e3),this.camera.position.set(0,0,420),this.camera.lookAt(0,0,0),this.worldGroup=new mn,this.worldGroup.position.z=this.orbitAxisZ,this.worldContent=new mn,this.worldContent.position.z=-this.orbitAxisZ,this.worldGroup.add(this.worldContent),this.scene.add(this.worldGroup),this.composer=new vg(t),this.renderPass=new yg(this.scene,this.camera),this.bloomPass=new dr(new Nt(window.innerWidth,window.innerHeight),this.mobile?.48:.58,.52,.34),this.outputPass=new xg,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),this.starTexture=xb(),this.bigStarTexture=Mb(),this.flareTexture=Sb(),this.heroFlareTexture=Cb(),this.diamondStarTexture=Pb(),this.sixPointStarTexture=Rb(),this.eightPointStarTexture=Lb(),this.createStars(),this.createOrbParticles(),this.buildSlots(),this.setTheme(this.theme),this.resize(),this.pendingSnapshot?.photos?.length){const n=this.pendingSnapshot;this.pendingSnapshot=null,this.orbSizeScale=Dn(Number(n.orbSize)||1,.6,1.5),this.orbSizeInput&&(this.orbSizeInput.value=String(Math.round(this.orbSizeScale*100))),this.orbSizeValue&&(this.orbSizeValue.textContent=`${Math.round(this.orbSizeScale*100)}%`);for(const i of n.photos){const s=this.createPhotoAssets(i.source,i.orbRadius),r=this.addPhotoFromAssets(s,i.label,i.meta);r&&(r.isUser=i.isUser,r.displayImage=i.displayImage,i.baseX!==null&&i.baseY!==null&&i.baseZ!==null&&(r.baseX=i.baseX,r.baseY=i.baseY,r.baseZ=i.baseZ,r.group.position.set(r.baseX,r.baseY,r.baseZ)),i.phase!==null&&(r.phase=i.phase),i.floatSpeed!==null&&(r.floatSpeed=i.floatSpeed))}}else{const n=this.defaultPhotoCount,i=10,s=this.mobile?12.87:19.305,r=Xn(9427);this.photoTemplates=[];for(let a=0;a<i;a++){const o=s*(.82+r()*.32);this.photoTemplates.push(this.createPhotoAssets(bb(a),o))}for(let a=0;a<n;a++)this.addPhotoFromAssets(this.photoTemplates[a%this.photoTemplates.length],"回忆",this.defaultMemoryMeta(a))}}exportSnapshot(){return!this.initialized||!this.orbs.length?null:{orbSize:this.orbSizeScale,photos:this.orbs.map(t=>({label:t.label||"回忆",isUser:!!t.isUser,meta:{...t.meta},orbRadius:t.orbRadius,baseX:t.baseX,baseY:t.baseY,baseZ:t.baseZ,phase:t.phase,floatSpeed:t.floatSpeed,displayImage:t.displayImage}))}}createPhotoAssets(t,n){return{orbRadius:n,displayImage:Ib(t),photoGeometry:wb(t,n*.68),photoMaterial:new bn({map:this.starTexture,size:Math.max(.45,n*.03),sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.58,alphaTest:.08,blending:te,depthWrite:!1,depthTest:!0,toneMapped:!1}),coreMaterial:new cn({map:Ab(t),transparent:!0,opacity:.96,depthWrite:!1,depthTest:!0,toneMapped:!1})}}setTheme(t){this.theme=t,this.shellMaterial&&this.shellMaterial.color.set(t.light||"#ffe9b8"),this.ringMaterial&&this.ringMaterial.color.set(t.light||"#ffe9b8"),this.glassMaterial&&(this.glassMaterial.uniforms.uColor.value.set(t.light||"#ffe9b8"),this.glassMaterial.uniforms.uMain.value.set(t.main||"#ffd27a")),this.orbGlowMaterial&&this.orbGlowMaterial.color.set(t.main||"#ffd27a")}createStars(){const t=new mn;this.worldContent.add(t);const n=Xn(23011),i=[[1,.82,.56],[1,1,1],[.62,.78,1],[1,.58,.75],[.65,1,.85],[.8,.65,1]],s=[{count:this.mobile?2200:4800,size:4.6,opacity:1,minR:650,maxR:1300},{count:this.mobile?600:1300,size:10.5,opacity:1,minR:900,maxR:1700},{count:this.mobile?120:260,size:21,opacity:.92,minR:1100,maxR:2e3},{count:this.mobile?30:65,size:34,opacity:.84,minR:1400,maxR:2400},{count:this.mobile?50:120,size:34,opacity:.94,minR:800,maxR:1600,map:"big"},{count:this.mobile?22:48,size:60,opacity:.84,minR:1e3,maxR:2e3,map:"big"},{count:this.mobile?110:280,size:40,opacity:.86,minR:900,maxR:1800,map:"hero"},{count:this.mobile?110:280,size:26,opacity:.86,minR:1e3,maxR:2100,map:"flare"},{count:this.mobile?110:280,size:46,opacity:.88,minR:850,maxR:1800,map:"diamond"},{count:this.mobile?110:280,size:42,opacity:.88,minR:900,maxR:1900,map:"six"},{count:this.mobile?110:280,size:52,opacity:.86,minR:950,maxR:2e3,map:"eight"}],r={flare:this.flareTexture,hero:this.heroFlareTexture,big:this.bigStarTexture,diamond:this.diamondStarTexture,six:this.sixPointStarTexture,eight:this.eightPointStarTexture},a=()=>{const A=n()*2-1,b=n()*Math.PI*2,E=Math.sqrt(Math.max(0,1-A*A));return[Math.cos(b)*E,A,Math.sin(b)*E]};for(const A of s){const b=new Float32Array(A.count*3),E=new Float32Array(A.count*3);for(let S=0;S<A.count;S++){const[I,L,D]=a(),G=A.minR+n()*(A.maxR-A.minR);b[S*3]=I*G,b[S*3+1]=L*G,b[S*3+2]=D*G;const N=i[Math.floor(n()*i.length)],V=.72+n()*.48;E[S*3]=N[0]*V,E[S*3+1]=N[1]*V,E[S*3+2]=N[2]*V}const R=new le;R.setAttribute("position",new Ot(b,3)),R.setAttribute("color",new Ot(E,3));const z=new bn({map:r[A.map]||this.bigStarTexture,size:A.size,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:A.opacity,blending:te,depthWrite:!1,depthTest:!1,toneMapped:!1}),v=new qe(R,z);v.frustumCulled=!1,v.renderOrder=-10,t.add(v)}const o=this.mobile?100:250,l=new Float32Array(o*3),c=new Float32Array(o*3),h=[[.16,.23,.48],[.3,.18,.45],[.46,.32,.18],[.14,.3,.4]];for(let A=0;A<o;A++){const[b,E,R]=a(),z=900+n()*1800;l[A*3]=b*z,l[A*3+1]=E*z,l[A*3+2]=R*z;const v=h[Math.floor(n()*h.length)],S=.4+n()*.6;c[A*3]=v[0]*S,c[A*3+1]=v[1]*S,c[A*3+2]=v[2]*S}const u=new le;u.setAttribute("position",new Ot(l,3)),u.setAttribute("color",new Ot(c,3));const d=new bn({map:this.starTexture,size:38,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.075,blending:te,depthWrite:!1,depthTest:!1}),p=new qe(u,d);p.frustumCulled=!1,p.renderOrder=-12,t.add(p);const g=["#ffe1a6","#ffb3cc","#b8d2ff","#fff7dd","#b7ffe0","#d7c2ff"],_=g.map(A=>new cn({map:this.flareTexture,color:new Z(A),transparent:!0,opacity:.82,blending:te,depthWrite:!1,depthTest:!1,toneMapped:!1}));this.flares=[];const m=this.mobile?14:30;for(let A=0;A<m;A++){const b=new Yn(_[Math.floor(n()*_.length)]),[E,R,z]=a(),v=900+n()*1500;b.position.set(E*v,R*v,z*v);const S=13+n()*22;b.scale.set(S,S,1),b.renderOrder=-8,b.userData.baseOpacity=.58+n()*.3,b.userData.phase=n()*Math.PI*2,b.material=b.material.clone(),b.material.opacity=b.userData.baseOpacity,t.add(b),this.flares.push(b)}const f=g.map(A=>new cn({map:this.heroFlareTexture,color:new Z(A),transparent:!0,opacity:.9,blending:te,depthWrite:!1,depthTest:!1,toneMapped:!1})),y=this.mobile?6:12;for(let A=0;A<y;A++){const b=new Yn(f[Math.floor(n()*f.length)]),[E,R,z]=a(),v=700+n()*1300;b.position.set(E*v,R*v,z*v);const S=34+n()*36;b.scale.set(S,S,1),b.renderOrder=-8,b.userData.baseOpacity=.7+n()*.25,b.userData.phase=n()*Math.PI*2,b.material=b.material.clone(),b.material.opacity=b.userData.baseOpacity,t.add(b),this.flares.push(b)}const x=g.map(A=>new cn({map:this.bigStarTexture,color:new Z(A),transparent:!0,opacity:.72,blending:te,depthWrite:!1,depthTest:!1,toneMapped:!1})),M=this.mobile?10:18;for(let A=0;A<M;A++){const b=new Yn(x[Math.floor(n()*x.length)]),[E,R,z]=a(),v=620+n()*1250;b.position.set(E*v,R*v,z*v);const S=20+n()*38;b.scale.set(S,S,1),b.renderOrder=-9,t.add(b)}this.starGroup=t}createOrbParticles(){const t=new le,n=54,i=new Float32Array(n*3),s=new Float32Array(n),r=Xn(7081);for(let h=0;h<n;h++){const u=1-2*r(),d=Math.sqrt(Math.max(0,1-u*u)),p=r()*Math.PI*2,g=1.7+r()*.3;i[h*3]=Math.cos(p)*d*g,i[h*3+1]=u*g,i[h*3+2]=Math.sin(p)*d*g,s[h]=r()}t.setAttribute("position",new Ot(i,3)),t.setAttribute("aSeed",new Ot(s,1)),this.shellGeometry=t,this.shellMaterial=new bn({map:this.starTexture,color:new Z(this.theme.light||"#ffe9b8"),size:2,sizeAttenuation:!0,transparent:!0,opacity:1,blending:te,depthWrite:!1,depthTest:!0,toneMapped:!1});const a=new le,o=88,l=new Float32Array(o*3),c=Xn(4071);for(let h=0;h<o;h++){const u=h/o*Math.PI*2+(c()-.5)*.12,d=.98+c()*.07;l[h*3]=Math.cos(u)*d,l[h*3+1]=Math.sin(u)*d,l[h*3+2]=(c()-.5)*.03}a.setAttribute("position",new Ot(l,3)),this.ringGeometry=a,this.ringMaterial=new bn({map:this.starTexture,color:new Z(this.theme.light||"#ffe9b8"),size:1.9,sizeAttenuation:!0,transparent:!0,opacity:.95,blending:te,depthWrite:!1,depthTest:!0,toneMapped:!1}),this.orbGlowMaterial=new cn({map:this.starTexture,color:new Z(this.theme.main||"#ffd27a"),transparent:!0,opacity:.08,blending:te,depthWrite:!1,depthTest:!0,toneMapped:!1}),this.particleRingMaterial=new cn({map:Tb(this.theme),color:new Z("#ffffff"),transparent:!0,opacity:.9,blending:te,depthWrite:!1,depthTest:!0,toneMapped:!1}),this.glassGeometry=new sr(1,32,24),this.glassMaterial=new ke({uniforms:{uColor:{value:new Z(this.theme.light||"#ffe9b8")},uMain:{value:new Z(this.theme.main||"#ffd27a")}},vertexShader:`
        varying vec3 vNormal;
        varying vec3 vView;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform vec3 uMain;
        varying vec3 vNormal;
        varying vec3 vView;
        void main() {
          vec3 n = normalize(vNormal);
          vec3 v = normalize(vView);
          float fresnel = pow(1.0 - abs(dot(n, v)), 2.1);
          vec3 lightDir = normalize(vec3(-0.55, 0.65, 0.8));
          vec3 reflected = reflect(-v, n);
          float specular = pow(max(dot(reflected, lightDir), 0.0), 38.0);
          float alpha = 0.022 + fresnel * 0.4 + specular * 0.46;
          vec3 color = mix(uColor, uMain, 0.26) + vec3(1.0, 0.95, 0.82) * specular * 0.75;
          gl_FragColor = vec4(color, alpha);
        }
      `,transparent:!0,blending:te,depthWrite:!1,depthTest:!0,side:rs}),this.orbHitGeometry=new sr(1,12,8),this.orbHitMaterial=new oi({transparent:!0,opacity:0,colorWrite:!1,depthWrite:!1,depthTest:!1}),this.orbsGroup=new mn,this.worldContent.add(this.orbsGroup)}buildSlots(){const t=Xn(55031),n=[],i=-this.orbitAxisZ,s=this.defaultPhotoCount,r=this.mobile?300:250,a=Math.PI*(3-Math.sqrt(5));for(let o=0;o<s;o++){const l=o*a+(t()-.5)*.06,c=i*(.7+t()*.22);n.push({x:Math.sin(l)*c,y:-r+o/(s-1)*r*2+(t()-.5)*16,z:this.orbitAxisZ+Math.cos(l)*c})}this.slots=n,this.slotIndex=0}nextSlot(){if(this.slotIndex<this.slots.length)return{...this.slots[this.slotIndex++]};const t=Xn(1801+this.photos.length*71),n=-this.orbitAxisZ,i=this.mobile?300:250,s=Math.PI*(3-Math.sqrt(5)),r=this.photos.length*s+(t()-.5)*.08,a=n*(.7+t()*.22);return{x:Math.sin(r)*a,y:-i+this.photos.length*.381966%1*i*2+(t()-.5)*16,z:this.orbitAxisZ+Math.cos(r)*a}}addPhoto(t,n="回忆",i={}){if(this.initialized||this.init(),this.photos.length>=this.maxPhotos)return;const s=Xn(7101+this.photos.length*431),r=this.mobile?10.725+s()*5.3625:16.0875+s()*7.5075,a=this.createPhotoAssets(t,r);return this.addPhotoFromAssets(a,n,i)}addPhotoFromAssets(t,n="回忆",i={}){if(this.photos.length>=this.maxPhotos)return;const s={description:String(i.description||"").slice(0,15),place:String(i.place||"").slice(0,30),time:String(i.time||"")},r=this.nextSlot(),a=Xn(7101+this.photos.length*431),o=t.orbRadius,l=t.photoMaterial,c=new qe(t.photoGeometry,l);c.frustumCulled=!1,c.renderOrder=3;const h=t.coreMaterial,u=new Yn(h);u.scale.set(o*1.85,o*1.85,1),u.renderOrder=2;const d=new Yn(this.orbGlowMaterial);d.scale.set(o*2,o*2,1),d.position.z=-.08,d.renderOrder=1;const p=new qe(this.shellGeometry,this.shellMaterial);p.scale.setScalar(o*1.12/1.7),p.renderOrder=4;const g=new qe(this.ringGeometry,this.ringMaterial);g.scale.setScalar(o*1.18),g.renderOrder=4;const _=new Yn(this.particleRingMaterial);_.scale.set(o*2.65,o*2.65,1),_.position.z=-.02,_.renderOrder=2;const m=new Ce(this.glassGeometry,this.glassMaterial);m.scale.setScalar(o),m.renderOrder=4;const f=new mn;f.position.set(r.x,r.y,r.z);const y=new Ce(this.orbHitGeometry,this.orbHitMaterial);y.scale.setScalar(o*1.3),y.visible=!1,f.add(d,u,_,c,m,p,g,y),this.orbsGroup.add(f);const x=this.orbs.length,M={group:f,core:u,photo:c,glow:d,glass:m,shell:p,ring:g,particleRing:_,coreMaterial:h,material:l,index:x,orbRadius:o,isUser:!1,displayImage:t.displayImage,meta:s,baseX:r.x,baseY:r.y,baseZ:r.z,baseScale:1,phase:a()*Math.PI*2,floatSpeed:.22+a()*.3,label:n};return y.userData.orb=M,this.hitMeshes.push(y),this.orbs.push(M),this.photos.push({label:n,...s,displayImage:t.displayImage}),M}burstAt(t){if(!this.burstEl)return;const n=t?.clientX??window.innerWidth/2,i=t?.clientY??window.innerHeight/2;this.burstEl.style.setProperty("--bx",`${n/window.innerWidth*100}%`),this.burstEl.style.setProperty("--by",`${i/window.innerHeight*100}%`),this.burstEl.classList.remove("play"),this.burstEl.offsetWidth,this.burstEl.classList.add("play"),window.setTimeout(()=>this.burstEl.classList.remove("play"),1100)}open(t){this.init(),this.closePhoto(),this.closeImport(),this.gesturePhotoIndex=0,this.opened=!0,this.closing=!1,this.openTime=performance.now(),this.reveal=0,this.pan.x=0,this.pan.y=0,this.panTarget.x=0,this.panTarget.y=0,this.zoom=1,this.zoomTarget=1,this.overlay?.classList.add("open"),this.overlay?.setAttribute("aria-hidden","false"),this.burstAt(t),this.resize(),this.start()}close(){this.opened&&(this.closePhoto(),this.closeImport(),this.opened=!1,this.closing=!0,this.overlay?.classList.remove("open"),this.overlay?.setAttribute("aria-hidden","true"),this.onClose(),window.setTimeout(()=>{this.opened||(this.closing=!1,this.stop())},780))}resize(){if(!this.renderer)return;const t=Math.max(1,Math.round(this.canvas.clientWidth||window.innerWidth)),n=Math.max(1,Math.round(this.canvas.clientHeight||window.innerHeight));t===this.viewportWidth&&n===this.viewportHeight||(this.viewportWidth=t,this.viewportHeight=n,this.renderer.setSize(t,n,!1),this.composer&&this.composer.setSize(t,n),this.camera.aspect=t/n,this.camera.updateProjectionMatrix())}start(){if(this.raf)return;this.lastTime=performance.now();const t=n=>{this.raf=requestAnimationFrame(t);const i=Math.max(0,Math.min(.05,(n-this.lastTime)/1e3));this.lastTime=n,this.update(i),this.composer?this.composer.render():this.renderer?.render(this.scene,this.camera)};this.raf=requestAnimationFrame(t)}stop(){this.raf&&cancelAnimationFrame(this.raf),this.raf=0}update(t){this.opened?(this.reveal=Dn((performance.now()-this.openTime)/900,0,1),this.pan.x=Th(this.pan.x,this.panTarget.x,7,t),this.pan.y=Th(this.pan.y,this.panTarget.y,7,t),this.zoom=Th(this.zoom,this.zoomTarget,7,t),this.worldGroup.rotation.y+=t*.04):this.reveal=Dn(this.reveal-t/.45,0,1),this.camera&&(this.camera.position.x=this.pan.x,this.camera.position.y=this.pan.y,this.camera.position.z=420,this.camera.lookAt(this.pan.x,this.pan.y,0),this.camera.zoom=this.zoom,this.camera.updateProjectionMatrix());const i=performance.now()/1e3,s=1-Math.pow(1-this.reveal,3);for(const r of this.orbs){const a=.35+s*.65;r.group.scale.setScalar(r.baseScale*a*this.orbSizeScale),r.group.position.y=r.baseY+Math.sin(i*r.floatSpeed+r.phase)*.9*s,r.photo.rotation.y=-this.worldGroup.rotation.y,r.material.opacity=this.reveal*.58,r.coreMaterial&&(r.coreMaterial.opacity=this.reveal*.96)}if(this.flares)for(const r of this.flares)r.material.opacity=r.userData.baseOpacity*(.75+.25*Math.sin(i*.65+r.userData.phase))*s}}const kb=[{id:"all-i-want",title:"All I Want for Christmas Is You",artist:"Mariah Carey",file:"all-i-want-for-christmas-is-you.ogg"},{id:"christmas-list",title:"Christmas List",artist:"Anson Seabra",file:"christmas-list.ogg"},{id:"differences",title:"Differences",artist:"Rain",file:"differences.flac"},{id:"i-miss-your-christmas",title:"I Miss Your Christmas",artist:"Kid Travis",file:"i-miss-your-christmas.ogg"},{id:"jingle-bell-rock",title:"Jingle Bell Rock",artist:"Bobby Helms",file:"jingle-bell-rock.ogg"},{id:"last-christmas",title:"Last Christmas",artist:"Taylor Swift",file:"last-christmas.ogg"},{id:"merry-christmas-mr-lawrence",title:"Merry Christmas Mr. Lawrence",artist:"坂本龍一",file:"merry-christmas-mr-lawrence.mp3"},{id:"santa-tell-me",title:"Santa Tell Me",artist:"Ariana Grande",file:"santa-tell-me.ogg"},{id:"love-fool",title:"爱情废柴",artist:"周杰伦",file:"love-fool.ogg"},{id:"christmas-festival",title:"圣诞结",artist:"陈奕迅",file:"christmas-festival.ogg"},{id:"christmas-star",title:"圣诞星 (feat. 杨瑞代)",artist:"周杰伦",file:"christmas-star.ogg"},{id:"first-snow",title:"初雪 (첫 눈)",artist:"EXO",file:"first-snow.flac"},{id:"snow-distance",title:"雪 Distance",artist:"Capper / 罗言RollFlash",file:"snow-distance.m4a"}],xi="christmas-star",Ud=kb.map(({id:e,title:t,artist:n,file:i})=>({id:e,title:t,artist:n,subtitle:n,file:i})),im=e=>Math.max(0,Math.min(1,Number(e)||0));class Bb{constructor(t={}){this.playlist=Array.isArray(t.playlist)&&t.playlist.length?t.playlist.map(s=>({...s})):Ud.map(s=>({...s}));const n=this.playlist.find(s=>s.id===t.trackId),i=this.playlist.find(s=>s.id===xi)||this.playlist[0];this.trackId=n?.id||i?.id||null,this.volume=im((t.volume??46)/100),this.muted=t.muted??!1,this.playing=!1,this.loadedTrackId=null,this.onStateChange=t.onStateChange||(()=>{}),this.onError=t.onError||(()=>{}),this.audio=new Audio,this.audio.preload="metadata",this.audio.volume=this.volume,this.audio.muted=this.muted,this.audio.addEventListener("ended",()=>this.handleEnded()),this.audio.addEventListener("error",()=>this.handleAudioError()),this.audio.addEventListener("loadedmetadata",()=>this.updateMediaPosition()),this.audio.addEventListener("timeupdate",()=>this.updateMediaPosition()),this.bindMediaSession(),this.setMediaMetadata()}currentTrack(){return this.playlist.find(t=>t.id===this.trackId)||this.playlist.find(t=>t.id===xi)||this.playlist[0]||null}ensureLoaded(){const t=this.currentTrack();if(!t||this.loadedTrackId===t.id&&this.audio.getAttribute("src"))return;const n="./".replace(/\/?$/,"/");this.audio.src=t.url||`${n}music/${t.file}`,this.audio.load(),this.loadedTrackId=t.id,this.setMediaMetadata()}async unlock(){this.ensureLoaded()}bindMediaSession(){if("mediaSession"in navigator)try{navigator.mediaSession.setActionHandler("play",()=>this.play()),navigator.mediaSession.setActionHandler("pause",()=>this.pause()),navigator.mediaSession.setActionHandler("previoustrack",()=>this.previous()),navigator.mediaSession.setActionHandler("nexttrack",()=>this.next())}catch{}}setMediaMetadata(){if(!("mediaSession"in navigator))return;const t=this.currentTrack();if(t)try{typeof window.MediaMetadata=="function"&&(navigator.mediaSession.metadata=new window.MediaMetadata({title:t.title,artist:t.artist,album:"圣诞歌单"}))}catch{}}updateMediaSessionState(){if("mediaSession"in navigator)try{navigator.mediaSession.playbackState=this.playing?"playing":"paused"}catch{}}updateMediaPosition(){if(!("mediaSession"in navigator)||typeof navigator.mediaSession.setPositionState!="function")return;const t=this.audio.duration,n=this.audio.currentTime;if(!(!Number.isFinite(t)||t<=0||!Number.isFinite(n)))try{navigator.mediaSession.setPositionState({duration:t,position:Math.min(n,t),playbackRate:this.audio.playbackRate||1})}catch{}}async play(){this.ensureLoaded(),this.audio.volume=this.volume,this.audio.muted=this.muted,this.audio.ended&&(this.audio.currentTime=0);try{await this.audio.play(),this.playing=!0}catch(t){this.playing=!1,t?.name!=="AbortError"&&t?.name!=="NotAllowedError"&&this.onError("背景音乐暂时无法播放，请稍后重试或切换曲目")}return this.updateMediaSessionState(),this.onStateChange(this.state()),this.playing}pause(){this.playing=!1,this.audio.pause(),this.updateMediaSessionState(),this.onStateChange(this.state())}async toggle(){this.playing?this.pause():await this.play()}async selectTrack(t){if(!this.playlist.some(s=>s.id===t))return;const n=this.playing,i=t===this.trackId;if(this.trackId=t,i&&n){this.audio.currentTime=0,await this.play();return}this.ensureLoaded(),this.setMediaMetadata(),this.onStateChange(this.state()),n&&await this.play()}async next(){const t=this.playlist.findIndex(i=>i.id===this.trackId);if(!this.playlist.length)return;const n=this.playlist[(t+1+this.playlist.length)%this.playlist.length];await this.selectTrack(n.id)}async previous(){const t=this.playlist.findIndex(i=>i.id===this.trackId);if(!this.playlist.length)return;const n=this.playlist[(t-1+this.playlist.length)%this.playlist.length];await this.selectTrack(n.id)}async updatePlaylist(t,n=xi){const i=this.playing;if(this.playlist=Array.isArray(t)?t.map(s=>({...s})):[],!this.playlist.some(s=>s.id===this.trackId)){const s=this.playlist.find(r=>r.id===n)||this.playlist[0]||null;if(this.playing=!1,this.audio.pause(),!s){this.trackId=null,this.loadedTrackId=null,this.audio.removeAttribute("src"),this.audio.load(),this.updateMediaSessionState(),this.onStateChange(this.state());return}this.trackId=s.id,this.ensureLoaded(),this.setMediaMetadata(),this.updateMediaSessionState(),this.onStateChange(this.state()),i&&await this.play();return}this.setMediaMetadata(),this.onStateChange(this.state())}handleEnded(){this.playing&&this.next()}handleAudioError(){this.audio.error?.code!==1&&(this.playing=!1,this.updateMediaSessionState(),this.onError("当前浏览器无法播放这首歌，请切换到其他曲目"),this.onStateChange(this.state()))}setVolume(t){this.volume=im(t),this.volume>0&&this.muted&&(this.muted=!1),this.audio.volume=this.volume,this.audio.muted=this.muted,this.onStateChange(this.state())}setMuted(t){this.muted=!!t,this.audio.muted=this.muted,this.onStateChange(this.state())}toggleMute(){this.setMuted(!this.muted)}state(){return{playing:this.playing,muted:this.muted,volume:this.volume,trackId:this.trackId}}}function Ob(e){let t="";for(let i=0;i<e.length;i+=32768)t+=String.fromCharCode(...e.subarray(i,i+32768));return btoa(t)}function Sg(e){const t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}function zb(e){return Ob(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Gb(e){const t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4);return Sg(t)}async function Hb(e){return new Promise((t,n)=>{const i=new FileReader;i.onload=()=>t(String(i.result)),i.onerror=()=>n(i.error||new Error("无法读取媒体文件")),i.readAsDataURL(e)})}function Vb(e){if(typeof e!="string")throw new Error("媒体数据无效");const t=e.indexOf(",");if(t<0)throw new Error("媒体数据格式无效");const n=e.slice(0,t),i=/^data:([^,]*?)(;base64)?$/.exec(n);if(!i)throw new Error("媒体数据类型无效");const s=Sg(e.slice(t+1)),r=(i[1]||"").split(";")[0].trim()||"application/octet-stream";return new Blob([s],{type:r})}const Wb="golden-xmas-music-library-v1",ql="uploads",bg="golden-xmas-music-meta-v1",ss=15;let Za=null;function Xb(){return"indexedDB"in window?Za||(Za=new Promise((e,t)=>{const n=indexedDB.open(Wb,1);n.onupgradeneeded=()=>{const i=n.result;i.objectStoreNames.contains(ql)||i.createObjectStore(ql,{keyPath:"id"})},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error||new Error("无法打开音乐存储")),n.onblocked=()=>t(new Error("音乐存储被占用"))}).catch(e=>{throw Za=null,e}),Za):Promise.reject(new Error("IndexedDB unavailable"))}async function yl(e,t){const n=await Xb();return new Promise((i,s)=>{const r=n.transaction(ql,e),a=r.objectStore(ql);let o=null;const l=t(a);l&&(l.onsuccess=()=>o=l.result),r.oncomplete=()=>i(o),r.onerror=()=>s(r.error||new Error("音乐存储失败")),r.onabort=()=>s(r.error||new Error("音乐存储被中止"))})}function Yb(){try{const e=JSON.parse(localStorage.getItem(bg)||"null");return!e||typeof e!="object"?{overrides:{},deleted:[]}:{overrides:e.overrides&&typeof e.overrides=="object"?e.overrides:{},deleted:Array.isArray(e.deleted)?e.deleted:[]}}catch{return{overrides:{},deleted:[]}}}function qb(){return globalThis.crypto?.randomUUID?`upload-${crypto.randomUUID()}`:`upload-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function $b(e){return{id:e.id,title:e.title,artist:e.artist,fileName:e.fileName,mime:e.mime,size:e.size,addedAt:e.addedAt,blob:e.blob}}class sm{constructor(){this.builtins=Ud.map(t=>({...t,uploaded:!1})),this.builtinIds=new Set(this.builtins.map(t=>t.id)),this.uploads=[],this.overrides={},this.deleted=new Set}async load(){const t=Yb();for(const[n,i]of Object.entries(t.overrides))!this.builtinIds.has(n)||n===xi||!i||typeof i.title!="string"||typeof i.artist!="string"||(this.overrides[n]={title:i.title,artist:i.artist});for(const n of t.deleted)this.builtinIds.has(n)&&n!==xi&&this.deleted.add(n);try{const n=await yl("readonly",a=>a.getAll()),i=new Set,s=this.builtins.length-this.deleted.size,r=[...n||[]].sort((a,o)=>(a.addedAt||0)-(o.addedAt||0));for(const a of r){if(s+this.uploads.length>=ss)break;!a||!a.id||i.has(a.id)||!(a.blob instanceof Blob)||(i.add(a.id),this.uploads.push({...a,title:a.title||"未命名音乐",artist:a.artist||"未知歌手",subtitle:a.artist||"未知歌手",uploaded:!0,url:URL.createObjectURL(a.blob)}))}}catch(n){console.warn("[xmas] uploaded music unavailable",n)}}get tracks(){return[...this.builtins.filter(n=>!this.deleted.has(n.id)).map(n=>{const i=this.overrides[n.id],s=i?.title||n.title,r=i?.artist||n.artist;return{...n,title:s,artist:r,subtitle:r,uploaded:!1}}),...this.uploads.map(n=>({...n,subtitle:n.artist}))]}get uploadCount(){return this.uploads.length}get trackCount(){return this.tracks.length}isBuiltin(t){return this.builtinIds.has(t)}isProtected(t){return t===xi}saveMeta(){try{localStorage.setItem(bg,JSON.stringify({overrides:this.overrides,deleted:[...this.deleted]}))}catch(t){console.warn("[xmas] music metadata unavailable",t)}}async exportSnapshot(){const t=[];for(const n of this.uploads)t.push({id:n.id,title:n.title,artist:n.artist,fileName:n.fileName,mime:n.mime,size:n.size,addedAt:n.addedAt,data:await Hb(n.blob)});return{version:1,overrides:JSON.parse(JSON.stringify(this.overrides)),deleted:[...this.deleted],uploads:t}}async loadSnapshot(t){if(this.uploads=[],this.overrides={},this.deleted=new Set,!t||typeof t!="object")return;if(Array.isArray(t.deleted))for(const s of t.deleted)this.builtinIds.has(s)&&s!==xi&&this.deleted.add(s);if(t.overrides&&typeof t.overrides=="object")for(const[s,r]of Object.entries(t.overrides))!this.builtinIds.has(s)||s===xi||!r||typeof r.title!="string"||typeof r.artist!="string"||(this.overrides[s]={title:r.title.slice(0,80),artist:r.artist.slice(0,60)});const n=this.builtins.length-this.deleted.size,i=Math.max(0,ss-n);for(const s of Array.isArray(t.uploads)?t.uploads:[]){if(this.uploads.length>=i)break;if(!(!s||typeof s.id!="string"||!/^upload-[A-Za-z0-9-]{8,80}$/.test(s.id))&&!(this.builtinIds.has(s.id)||this.uploads.some(r=>r.id===s.id))&&!(typeof s.data!="string"||typeof s.title!="string"))try{const r=Vb(s.data),a=typeof s.artist=="string"&&s.artist.trim()||"未知歌手";this.uploads.push({id:s.id,title:s.title.slice(0,80)||"未命名音乐",artist:a.slice(0,60),fileName:typeof s.fileName=="string"?s.fileName:"",mime:typeof s.mime=="string"?s.mime:r.type||"",size:Number(s.size)||r.size,addedAt:Number(s.addedAt)||Date.now(),blob:r,uploaded:!0,subtitle:a.slice(0,60),url:URL.createObjectURL(r)})}catch{}}}async addUpload({title:t,artist:n,fileName:i,mime:s,size:r,blob:a},o){if(this.tracks.length>=ss)throw new Error("歌单最多保存 15 首音乐");const l={id:qb(),title:t,artist:n,fileName:i||"",mime:s||a.type||"",size:r||a.size||0,addedAt:Date.now(),blob:a};await yl("readwrite",h=>h.put(l));const c={...l,subtitle:n,uploaded:!0,url:o||URL.createObjectURL(a)};return this.uploads.push(c),c}async updateTrack(t,{title:n,artist:i}){if(this.isBuiltin(t)){if(this.isProtected(t))throw new Error("默认曲目不可编辑");this.overrides[t]={title:n,artist:i},this.saveMeta();return}const s=this.uploads.find(r=>r.id===t);if(!s)throw new Error("找不到这首歌");s.title=n,s.artist=i,s.subtitle=i,await yl("readwrite",r=>r.put($b(s)))}async removeTrack(t){if(this.isBuiltin(t)){if(this.isProtected(t))throw new Error("默认曲目不可删除");return this.deleted.add(t),this.saveMeta(),{url:null}}const n=this.uploads.findIndex(s=>s.id===t);if(n<0)throw new Error("找不到这首歌");const[i]=this.uploads.splice(n,1);try{await yl("readwrite",s=>s.delete(t))}catch(s){throw this.uploads.splice(n,0,i),s}return{url:i.url}}}var sa=typeof self<"u"?self:{};function wg(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=sa,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function Xs(){throw Error("Invalid UTF8")}function rm(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let xl,Ch;const jb=typeof TextDecoder<"u";let Kb;const Zb=typeof TextEncoder<"u";function Eg(e){if(Zb)e=(Kb||(Kb=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){const r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function Tg(e){sa.setTimeout(()=>{throw e},0)}var ku,Jb=wg(610401301,!1),am=wg(748402147,!0);function om(){var e=sa.navigator;return e&&(e=e.userAgent)?e:""}const lm=sa.navigator;function dc(e){return dc[" "](e),e}ku=lm&&lm.userAgentData||null,dc[" "]=function(){};const Ag={};let no=null;function Qb(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return function(r,a){function o(c){for(;l<r.length;){const h=r.charAt(l++),u=no[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Cg();let l=0;for(;;){const c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}}(e,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function Cg(){if(!no){no={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));Ag[n]=i;for(let s=0;s<i.length;s++){const r=i[s];no[r]===void 0&&(no[r]=s)}}}}var tw=typeof Uint8Array<"u",Pg=!(!(Jb&&ku&&ku.brands.length>0)&&(om().indexOf("Trident")!=-1||om().indexOf("MSIE")!=-1))&&typeof btoa=="function";const cm=/[-_.]/g,ew={"-":"+",_:"/",".":"="};function nw(e){return ew[e]||""}function Rg(e){if(!Pg)return Qb(e);e=cm.test(e)?e.replace(cm,nw):e,e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Nd(e){return tw&&e!=null&&e instanceof Uint8Array}var ra={};function fr(){return iw||(iw=new Fi(null,ra))}function Fd(e){Lg(ra);var t=e.g;return(t=t==null||Nd(t)?t:typeof t=="string"?Rg(t):null)==null?t:e.g=t}var Fi=class{h(){return new Uint8Array(Fd(this)||0)}constructor(e,t){if(Lg(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let iw,sw;function Lg(e){if(e!==ra)throw Error("illegal external caller")}function Ig(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Bu(e){return Ig(e=Error(e),"warning"),e}function aa(e,t){if(e!=null){var n=sw??(sw={}),i=n[e]||0;i>=t||(n[e]=i+1,Ig(e=Error(),"incident"),Tg(e))}}function Aa(){return typeof BigInt=="function"}var Ca=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Bi(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var rw=Bi("jas",void 0,!0),hm=Bi(void 0,"0di"),Ja=Bi(void 0,"1oa"),qn=Bi(void 0,Symbol()),aw=Bi(void 0,"0ub"),ow=Bi(void 0,"0ubs"),Ou=Bi(void 0,"0ubsb"),lw=Bi(void 0,"0actk"),oa=Bi("m_m","Pa",!0),um=Bi();const Dg={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Ug=Object.defineProperties,Tt=Ca?rw:"Ga";var _r;const dm=[];function Lo(e,t){Ca||Tt in e||Ug(e,Dg),e[Tt]|=t}function tn(e,t){Ca||Tt in e||Ug(e,Dg),e[Tt]=t}function Io(e){return Lo(e,34),e}function So(e){return Lo(e,8192),e}tn(dm,7),_r=Object.freeze(dm);var la={};function jn(e,t){return t===void 0?e.h!==pr&&!!(2&(0|e.v[Tt])):!!(2&t)&&e.h!==pr}const pr={};function kd(e,t){if(e!=null){if(typeof e=="string")e=e?new Fi(e,ra):fr();else if(e.constructor!==Fi)if(Nd(e))e=e.length?new Fi(new Uint8Array(e),ra):fr();else{if(!t)throw Error();e=void 0}}return e}class fm{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var cw=Object.freeze({});function Ng(e,t,n){const i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const a=s+(r?-1:0);for(t=128&t?1:0;t<a;t++)n(t-i,e[t]);if(r){e=e[s-1];for(const o in e)!isNaN(o)&&n(+o,e[o])}}var Fg={};function Pa(e){return 128&e?Fg:void 0}function fc(e){return e.Na=!0,e}var hw=fc(e=>typeof e=="number"),pm=fc(e=>typeof e=="string"),uw=fc(e=>typeof e=="boolean"),pc=typeof sa.BigInt=="function"&&typeof sa.BigInt(0)=="bigint";function $n(e){var t=e;if(pm(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(hw(t)&&!Number.isSafeInteger(t))throw Error(String(t));return pc?BigInt(e):e=uw(e)?e?"1":"0":pm(e)?e.trim()||"0":String(e)}var zu=fc(e=>pc?e>=fw&&e<=mw:e[0]==="-"?mm(e,dw):mm(e,pw));const dw=Number.MIN_SAFE_INTEGER.toString(),fw=pc?BigInt(Number.MIN_SAFE_INTEGER):void 0,pw=Number.MAX_SAFE_INTEGER.toString(),mw=pc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function mm(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}const gw=typeof Uint8Array.prototype.slice=="function";let _w,Pe=0,We=0;function gm(e){const t=e>>>0;Pe=t,We=(e-t)/4294967296>>>0}function ca(e){if(e<0){gm(-e);const[t,n]=zd(Pe,We);Pe=t>>>0,We=n>>>0}else gm(e)}function Bd(e){const t=_w||(_w=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),We=0,Pe=t.getUint32(0,!0)}function kg(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:bo(e,t)}function vw(e,t){return $n(Aa()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):bo(e,t))}function Bg(e,t){return Aa()?$n(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):$n(Od(e,t))}function bo(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Aa()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+_m(n)+_m(e));return n}function _m(e){return e=String(e),"0000000".slice(e.length)+e}function Od(e,t){if(2147483648&t)if(Aa())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=zd(e,t);e="-"+bo(n,i)}else e=bo(e,t);return e}function mc(e){if(e.length<16)ca(Number(e));else if(Aa())e=BigInt(e),Pe=Number(e&BigInt(4294967295))>>>0,We=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");We=Pe=0;const n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){const r=Number(e.slice(i,s));We*=1e6,Pe=1e6*Pe+r,Pe>=4294967296&&(We+=Math.trunc(Pe/4294967296),We>>>=0,Pe>>>=0)}if(t){const[i,s]=zd(Pe,We);Pe=i,We=s}}}function zd(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function bi(e){return Array.prototype.slice.call(e)}const Do=typeof BigInt=="function"?BigInt.asIntN:void 0,yw=typeof BigInt=="function"?BigInt.asUintN:void 0,mr=Number.isSafeInteger,gc=Number.isFinite,ha=Math.trunc,xw=$n(0);function io(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function Ui(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function wo(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function Og(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const Mw=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Uo(e){switch(typeof e){case"bigint":return!0;case"number":return gc(e);case"string":return Mw.test(e);default:return!1}}function Ra(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return gc(e)?0|e:void 0}function zg(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return gc(e)?e>>>0:void 0}function Gg(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(mc(e),Od(Pe,We))}function Gd(e){if(e=ha(e),!mr(e)){ca(e);var t=Pe,n=We;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=kg(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function Hg(e){var t=ha(Number(e));return mr(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Gg(e))}function Vg(e){var t=ha(Number(e));return mr(t)?$n(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Aa()?$n(Do(64,BigInt(e))):$n(Gg(e)))}function Wg(e){return mr(e)?e=$n(Gd(e)):(e=ha(e),mr(e)?e=String(e):(ca(e),e=Od(Pe,We)),e=$n(e)),e}function $l(e){const t=typeof e;return e==null?e:t==="bigint"?$n(Do(64,e)):Uo(e)?t==="string"?Vg(e):Wg(e):void 0}function Xg(e){if(typeof e!="string")throw Error();return e}function No(e){if(e!=null&&typeof e!="string")throw Error();return e}function hn(e){return e==null||typeof e=="string"?e:void 0}function Hd(e,t,n,i){return e!=null&&e[oa]===la?e:Array.isArray(e)?((i=(n=0|e[Tt])|32&i|2&i)!==n&&tn(e,i),new t(e)):(n?2&i?((e=t[hm])||(Io((e=new t).v),e=t[hm]=e),t=e):t=new t:t=void 0,t)}function Sw(e,t,n){if(t)t:{if(!Uo(t=e))throw Bu("int64");switch(typeof t){case"string":t=Vg(t);break t;case"bigint":t=$n(Do(64,t));break t;default:t=Wg(t)}}else t=$l(e);return(e=t)==null?n?xw:void 0:e}const bw={};let ww=function(){try{return dc(new class extends Map{constructor(){super()}}),!1}catch{return!0}}();class Ph{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const Ew=ww?(Object.setPrototypeOf(Ph.prototype,Map.prototype),Object.defineProperties(Ph.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ph):class extends Map{constructor(){super()}};function vm(e){return e}function Rh(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var os=class extends Ew{constructor(e,t,n=vm,i=vm){super(),this.J=0|e[Tt],this.K=t,this.S=n,this.fa=this.K?Tw:i;for(let s=0;s<e.length;s++){const r=e[s],a=n(r[0],!1,!0);let o=r[1];t?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.J),super.set(a,o)}}V(e){return So(Array.from(super.entries(),e))}clear(){Rh(this),super.clear()}delete(e){return Rh(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new fm(e,Aw,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new fm(e,os.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach((n,i,s)=>{e.call(t,s.get(i),i,s)}):super.forEach(e,t)}set(e,t){return Rh(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){const t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function Tw(e,t,n,i,s,r){return e=Hd(e,i,n,r),s&&(e=Wd(e)),e}function Aw(e){return[e,this.get(e)]}let Cw;function ym(){return Cw||(Cw=new os(Io([]),void 0,void 0,void 0,bw))}function _c(e){return qn?e[qn]:void 0}function jl(e,t){for(const n in e)!isNaN(n)&&t(e,+n,e[n])}os.prototype.toJSON=void 0;var Gu=class{};const Pw={Ka:!0};function Rw(e,t){t<100||aa(ow,1)}function vc(e,t,n,i){const s=i!==void 0;i=!!i;var r,a=qn;!s&&Ca&&a&&(r=e[a])&&jl(r,Rw),a=[];var o=e.length;let l;r=4294967295;let c=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(l=o&&e[o-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--o:l=void 0,!h||128&t||s||(c=!0,r=r-u+u)),t=void 0;for(var d=0;d<o;d++){let p=e[d];if(p!=null&&(p=n(p,i))!=null)if(h&&d>=r){const g=d-u;(t??(t={}))[g]=p}else a[d]=p}if(l)for(let p in l){if((o=l[p])==null||(o=n(o,i))==null)continue;let g;d=+p,h&&!Number.isNaN(d)&&(g=d+u)<r?a[g]=o:(t??(t={}))[p]=o}return t&&(c?a.push(t):a[r]=t),s&&qn&&(e=_c(e))&&e instanceof Gu&&(a[qn]=function(p){const g=new Gu;return jl(p,(_,m,f)=>{g[m]=bi(f)}),g.da=p.da,g}(e)),a}function Lw(e){return e[0]=Eo(e[0]),e[1]=Eo(e[1]),e}function Eo(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return zu(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[Tt];return e.length===0&&1&t?void 0:vc(e,t,Eo)}if(e!=null&&e[oa]===la)return Yg(e);if(e instanceof Fi){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(Pg){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),Cg(),n=Ag[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],a=t[c+1],o=t[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,t.length-c){case 2:o=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+o+s}t=i.join("")}e=e.g=t}return e}return e instanceof os?e=e.size!==0?e.V(Lw):void 0:void 0}return e}let Iw,Dw;function Yg(e){return vc(e=e.v,0|e[Tt],Eo)}function rr(e,t){return qg(e,t[0],t[1])}function qg(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[Tt],am&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&function(){if(am)throw Error("carr");aa(lw,5)}(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&tn(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var a=r-1;const l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+t]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break t}}if(t){if((o=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return tn(e,64|s|i),e}function Uw(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[Tt];return e.length===0&&1&n?void 0:xm(e,n,t)}if(e!=null&&e[oa]===la)return Mm(e);if(e instanceof os){if(2&(t=e.J))return e;if(!e.size)return;if(n=Io(e.V()),e.K)for(e=0;e<n.length;e++){const i=n[e];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[oa]===la?Mm(s):Array.isArray(s)?xm(s,0|s[Tt],!!(32&t)):void 0,i[1]=s}return n}return e instanceof Fi?e:void 0}function xm(e,t,n){return 2&t||(!n||4096&t||16&t?e=La(e,t,!1,n&&!(16&t)):(Lo(e,34),4&t&&Object.freeze(e))),e}function Vd(e,t,n){return e=new e.constructor(t),n&&(e.h=pr),e.m=pr,e}function Mm(e){const t=e.v,n=0|t[Tt];return jn(e,n)?e:Xd(e,t,n)?Vd(e,t):La(t,n)}function La(e,t,n,i){return i??(i=!!(34&t)),e=vc(e,t,Uw,i),i=32,n&&(i|=2),tn(e,t=16769217&t|i),e}function Wd(e){const t=e.v,n=0|t[Tt];return jn(e,n)?Xd(e,t,n)?Vd(e,t,!0):new e.constructor(La(t,n,!1)):e}function Ia(e){if(e.h!==pr)return!1;var t=e.v;return Lo(t=La(t,0|t[Tt]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function Da(e){if(!Ia(e)&&jn(e,0|e.v[Tt]))throw Error()}function vr(e,t){t===void 0&&(t=0|e[Tt]),32&t&&!(4096&t)&&tn(e,4096|t)}function Xd(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(tn(t,2|n),e.h=pr,!0)}const $g=$n(0),xs={};function Le(e,t,n,i,s){if((t=ls(e.v,t,n,s))!==null||i&&e.m!==pr)return t}function ls(e,t,n,i){if(t===-1)return null;const s=t+(n?0:-1),r=e.length-1;let a,o;if(!(r<1+(n?0:-1))){if(s>=r)if(a=e[r],a!=null&&typeof a=="object"&&a.constructor===Object)n=a[t],o=!0;else{if(s!==r)return;n=a}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[t]=i:e[s]=i,i}return n}}function _e(e,t,n,i){Da(e),Ke(e=e.v,0|e[Tt],t,n,i)}function Ke(e,t,n,i,s){const r=n+(s?0:-1);var a=e.length-1;if(a>=1+(s?0:-1)&&r>=a){const o=e[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,t}return r<=a?(e[r]=i,t):(i!==void 0&&(n>=(a=(t??(t=0|e[Tt]))>>14&1023||536870912)?i!=null&&(e[a+(s?0:-1)]={[n]:i}):e[r]=i),t)}function Qs(){return cw===void 0?2:4}function tr(e,t,n,i,s){let r=e.v,a=0|r[Tt];i=jn(e,a)?1:i,s=!!s||i===3,i===2&&Ia(e)&&(r=e.v,a=0|r[Tt]);let o=(e=Yd(r,t))===_r?7:0|e[Tt],l=qd(o,a);var c=!(4&l);if(c){4&l&&(e=bi(e),o=0,l=or(l,a),a=Ke(r,a,t,e));let h=0,u=0;for(;h<e.length;h++){const d=n(e[h]);d!=null&&(e[u++]=d)}u<h&&(e.length=u),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==o&&(tn(e,l),2&l&&Object.freeze(e)),jg(e,l,r,a,t,i,c,s)}function jg(e,t,n,i,s,r,a,o){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?ar(t)||((t|=!e.length||a&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&tn(e,t),Object.freeze(e)):(r===2&&ar(t)&&(e=bi(e),l=0,t=or(t,i),i=Ke(n,i,s,e)),ar(t)||(o||(t|=16),t!==l&&tn(e,t))),2&t||!(4096&t||16&t)||vr(n,i),e}function Yd(e,t,n){return e=ls(e,t,n),Array.isArray(e)?e:_r}function qd(e,t){return 2&t&&(e|=2),1|e}function ar(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function Kg(e){return kd(e,!0)}function Zg(e){e=bi(e);for(let t=0;t<e.length;t++){const n=e[t]=bi(e[t]);Array.isArray(n[1])&&(n[1]=Io(n[1]))}return So(e)}function bs(e,t,n,i){Da(e),Ke(e=e.v,0|e[Tt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Ua(e,t,n){if(2&t)throw Error();const i=Pa(t);let s=Yd(e,n,i),r=s===_r?7:0|s[Tt],a=qd(r,t);return(2&a||ar(a)||16&a)&&(a===r||ar(a)||tn(s,a),s=bi(s),r=0,a=or(a,t),Ke(e,t,n,s,i)),a&=-13,a!==r&&tn(s,a),s}function Lh(e,t){var n=H1;return jd($d(e=e.v),e,void 0,n)===t?t:-1}function $d(e){if(Ca)return e[Ja]??(e[Ja]=new Map);if(Ja in e)return e[Ja];const t=new Map;return Object.defineProperty(e,Ja,{value:t}),t}function Jg(e,t,n,i,s){const r=$d(e),a=jd(r,e,t,n,s);return a!==i&&(a&&(t=Ke(e,t,a,void 0,s)),r.set(n,i)),t}function jd(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){const o=i[a];ls(t,o,s)!=null&&(r!==0&&(n=Ke(t,n,r,void 0,s)),r=o)}return e.set(i,r),r}function Kd(e,t,n){let i=0|e[Tt];const s=Pa(i),r=ls(e,n,s);let a;if(r!=null&&r[oa]===la){if(!jn(r))return Ia(r),r.v;a=r.v}else Array.isArray(r)&&(a=r);if(a){const o=0|a[Tt];2&o&&(a=La(a,o))}return a=rr(a,t),a!==r&&Ke(e,i,n,a,s),a}function Qg(e,t,n,i,s){let r=!1;if((i=ls(e,i,s,a=>{const o=Hd(a,n,!1,t);return r=o!==a&&o!=null,o}))!=null)return r&&!jn(i)&&vr(e,t),i}function ae(e,t,n,i){let s=e.v,r=0|s[Tt];if((t=Qg(s,r,t,n,i))==null)return t;if(r=0|s[Tt],!jn(e,r)){const a=Wd(t);a!==t&&(Ia(e)&&(s=e.v,r=0|s[Tt]),r=Ke(s,r,n,t=a,i),vr(s,r))}return t}function t1(e,t,n,i,s,r,a,o){var l=jn(e,n);r=l?1:r,a=!!a||r===3,l=o&&!l,(r===2||l)&&Ia(e)&&(n=0|(t=e.v)[Tt]);var c=(e=Yd(t,s))===_r?7:0|e[Tt],h=qd(c,n);if(o=!(4&h)){var u=e,d=n;const p=!!(2&h);p&&(d|=2);let g=!p,_=!0,m=0,f=0;for(;m<u.length;m++){const y=Hd(u[m],i,!1,d);if(y instanceof i){if(!p){const x=jn(y);g&&(g=!x),_&&(_=x)}u[f++]=y}}f<m&&(u.length=f),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(tn(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(ar(h)&&(e=bi(e),h=or(h,n),n=Ke(t,n,s,e)),i=e,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=Wd(u))&&(i[c]=h);l|=8,tn(e,h=l=i.length?4096|l:-4097&l)}return jg(e,h,t,n,s,r,o,a)}function cs(e,t,n){const i=e.v;return t1(e,i,0|i[Tt],t,n,Qs(),!1,!0)}function e1(e){return e==null&&(e=void 0),e}function Ft(e,t,n,i,s){return _e(e,n,i=e1(i),s),i&&!jn(i)&&vr(e.v),e}function lo(e,t,n,i){t:{var s=i=e1(i);Da(e);const r=e.v;let a=0|r[Tt];if(s==null){const o=$d(r);if(jd(o,r,a,n)!==t)break t;o.set(n,0)}else a=Jg(r,a,n,t);Ke(r,a,t,s)}i&&!jn(i)&&vr(e.v)}function or(e,t){return-273&(2&t?2|e:-3&e)}function Zd(e,t,n,i){var s=i;Da(e),e=t1(e,i=e.v,0|i[Tt],n,t,2,!0),s=s??new n,e.push(s),t=n=e===_r?7:0|e[Tt],(s=jn(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&tn(e,n),s||vr(i)}function ci(e,t,n){return Ra(Le(e,t,void 0,n))}function ze(e,t){return Le(e,t,void 0,void 0,Ui)??0}function hs(e,t,n){if(n!=null){if(typeof n!="number"||!gc(n))throw Bu("int32");n|=0}_e(e,t,n)}function Lt(e,t,n){_e(e,t,io(n))}function Kn(e,t,n){bs(e,t,No(n),"")}function Kl(e,t,n){{Da(e);const a=e.v;let o=0|a[Tt];if(n==null)Ke(a,o,t);else{var i=e=n===_r?7:0|n[Tt],s=ar(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=bi(n),i=0,e=or(e,o),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){const l=n[s],c=Xg(l);Object.is(l,c)||(r&&(n=bi(n),i=0,e=or(e,o),r=!1),n[s]=c)}e!==i&&(r&&(n=bi(n),e=or(e,o)),tn(n,e)),Ke(a,o,t,n)}}}function yc(e,t,n){Da(e),tr(e,t,hn,2,!0).push(Xg(n))}var Gr=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function Jd(e,t){if(typeof e=="string")return new Gr(Rg(e),t);if(Array.isArray(e))return new Gr(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new Gr(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new Gr(e,!1);if(e.constructor===Fi)return t=Fd(e)||new Uint8Array(0),new Gr(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new Gr(e,!1);throw Error()}function Qd(e,t){let n,i=0,s=0,r=0;const a=e.h;let o=e.g;do n=a[o++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=a[o++],s|=(127&n)<<r;if(lr(e,o),!(128&n))return t(i>>>0,s>>>0);throw Error()}function tf(e){let t=0,n=e.g;const i=n+10,s=e.h;for(;n<i;){const r=s[n++];if(t|=r,(128&r)==0)return lr(e,n),!!(127&t)}throw Error()}function Is(e){const t=e.h;let n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return lr(e,n),s}function ki(e){return Is(e)>>>0}function Zl(e){var t=e.h;const n=e.g;var i=t[n],s=t[n+1];const r=t[n+2];return t=t[n+3],lr(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function Nw(e){return Is(e)}function lr(e,t){if(e.g=t,t>e.l)throw Error()}function n1(e,t){if(t<0)throw Error();const n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function i1(e,t){if(t==0)return fr();var n=n1(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):gw?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?fr():new Fi(n,ra)}var Sm=[];function s1(e,t,n,i){if(Jl.length){const s=Jl.pop();return s.o(i),s.g.init(e,t,n,i),s}return new Fw(e,t,n,i)}function r1(e){e.g.clear(),e.l=-1,e.h=-1,Jl.length<100&&Jl.push(e)}function a1(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=ki(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function Nl(e){switch(e.h){case 0:e.h!=0?Nl(e):tf(e.g);break;case 1:lr(e=e.g,e.g+8);break;case 2:if(e.h!=2)Nl(e);else{var t=ki(e.g);lr(e=e.g,e.g+t)}break;case 5:lr(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!a1(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Nl(e)}break;default:throw Error()}}function Fo(e,t,n){const i=e.g.l;var s=ki(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function ef(e){var t=ki(e.g),n=n1(e=e.g,t);if(e=e.h,jb){var i,s=e;(i=Ch)||(i=Ch=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(o){if(xl===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),xl=!0}catch{xl=!1}}throw!xl&&(Ch=void 0),o}}else{t=(r=n)+t,n=[];let o,l=null;for(;r<t;){var a=e[r++];a<128?n.push(a):a<224?r>=t?Xs():(o=e[r++],a<194||(192&o)!=128?(r--,Xs()):n.push((31&a)<<6|63&o)):a<240?r>=t-1?Xs():(o=e[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=e[r++]))!=128?(r--,Xs()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=t-2?Xs():(o=e[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Xs()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Xs(),n.length>=8192&&(l=rm(l,n),n.length=0)}r=rm(l,n)}return r}function o1(e){const t=ki(e.g);return i1(e.g,t)}function xc(e,t,n){var i=ki(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var Fw=class{constructor(e,t,n,i){if(Sm.length){const s=Sm.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,a,o){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,a,o)}init(s,r,a,{Y:o=!1,ea:l=!1}={}){this.Y=o,this.ea=l,s&&(s=Jd(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=a!==void 0?this.m+a:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},Jl=[];function bm(e){return e?/^\d+$/.test(e)?(mc(e),new Hu(Pe,We)):null:kw||(kw=new Hu(0,0))}var Hu=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let kw;function wm(e){return e?/^-?\d+$/.test(e)?(mc(e),new Vu(Pe,We)):null:Bw||(Bw=new Vu(0,0))}var Vu=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let Bw;function $r(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Na(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Mc(e,t){if(t>=0)Na(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function nf(e){var t=Pe;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function ua(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function hi(e,t,n){Na(e.g,8*t+n)}function sf(e,t){return hi(e,t,2),t=e.g.end(),ua(e,t),t.push(e.h),t}function rf(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function Sc(e,t,n){hi(e,t,2),Na(e.g,n.length),ua(e,e.g.end()),ua(e,n)}function Ql(e,t,n,i){n!=null&&(t=sf(e,t),i(n,e),rf(e,t))}function Oi(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var af=Oi(),l1=Oi(),of=Oi(),lf=Oi(),cf=Oi(),c1=Oi(),Ow=Oi(),bc=Oi(),h1=Oi(),u1=Oi();function zi(e,t,n){var i=e.v;qn&&qn in i&&(i=i[qn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var At=class{constructor(e,t){this.v=qg(e,t,void 0,2048)}toJSON(){return Yg(this)}j(){var e=xE,t=this.v,n=e.g,i=qn;if(Ca&&i&&t[i]?.[n]!=null&&aa(aw,3),t=e.g,um&&qn&&um===void 0&&(i=(n=this.v)[qn])&&(i=i.da))try{i(n,t,Pw)}catch(s){Tg(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const e=this.v,t=0|e[Tt];return Xd(this,e,t)?Vd(this,e,!0):new this.constructor(La(e,t,!1))}};At.prototype[oa]=la,At.prototype.toString=function(){return this.v.toString()};var Fa=class{constructor(e,t,n){this.g=e,this.h=t,e=af,this.l=!!e&&n===e||!1}};function wc(e,t){return new Fa(e,t,af)}function d1(e,t,n,i,s){Ql(e,n,g1(t,i),s)}const zw=wc(function(e,t,n,i,s){return e.h===2&&(Fo(e,Kd(t,i,n),s),!0)},d1),Gw=wc(function(e,t,n,i,s){return e.h===2&&(Fo(e,Kd(t,i,n),s),!0)},d1);var Ec=Symbol(),Tc=Symbol(),Wu=Symbol(),Em=Symbol(),Tm=Symbol();let f1,p1;function yr(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=function(u){switch(typeof u){case"boolean":return Iw||(Iw=[0,void 0,!0]);case"number":return u>0?void 0:u===0?Dw||(Dw=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}}(i[0]);var r=i[1];let a=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++a])=="function"&&(s.ma=!0,f1??(f1=r),p1??(p1=i[a+1]),r=i[a+=2]));const o={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof Fa?u=r:(u=zw,a--),u?.l){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){const d=o[l];c?n(s,l,u,c,d):t(s,l,u,d)}}return i[e]=s}function m1(e){return Array.isArray(e)?e[0]instanceof Fa?e:[Gw,e]:[e,void 0]}function g1(e,t){return e instanceof At?e.v:Array.isArray(e)?rr(e,t):void 0}function hf(e,t,n,i){const s=n.g;e[t]=i?(r,a,o)=>s(r,a,o,i):s}function uf(e,t,n,i,s){const r=n.g;let a,o;e[t]=(l,c,h)=>r(l,c,h,o||(o=yr(Tc,hf,uf,i).T),a||(a=df(i)),s)}function df(e){let t=e[Wu];if(t!=null)return t;const n=yr(Tc,hf,uf,e);return t=n.ma?(i,s)=>f1(i,s,n):(i,s)=>{for(;a1(s)&&s.h!=4;){var r=s.l,a=n[r];if(a==null){var o=n.ba;o&&(o=o[r])&&(o=Vw(o))!=null&&(a=n[r]=o)}if(a==null||!a(s,i,r)){if(a=(o=s).m,Nl(o),o.ha)var l=void 0;else l=o.g.g-a,o.g.g=a,l=i1(o.g,l);a=void 0,o=i,l&&((a=o[qn]??(o[qn]=new Gu))[r]??(a[r]=[])).push(l)}}return(i=_c(i))&&(i.da=n.qa[Tm]),!0},e[Wu]=t,e[Tm]=Hw.bind(e),t}function Hw(e,t,n,i){var s=this[Tc];const r=this[Wu],a=rr(void 0,s.T),o=_c(e);if(o){var l=!1,c=s.ba;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(const p of d){h=s1(p);try{l=!0,r(a,h)}finally{r1(h)}}else i?.(e,u,d)},t==null)jl(o,s);else if(o!=null){const h=o[t];h&&s(o,t,h)}if(l){let h=0|e[Tt];if(2&h&&2048&h&&!n?.Ka)throw Error();const u=Pa(h),d=(p,g)=>{if(ls(e,p,u)!=null){if(n?.Qa===1)return;throw Error()}g!=null&&(h=Ke(e,h,p,g,u)),delete o[p]};t==null?Ng(a,0|a[Tt],(p,g)=>{d(p,g)}):d(t,ls(a,t,u))}}}}function Vw(e){const t=(e=m1(e))[0].g;if(e=e[1]){const n=df(e),i=yr(Tc,hf,uf,e).T;return(s,r,a)=>t(s,r,a,i,n)}return t}function Ac(e,t,n){e[t]=n.h}function Cc(e,t,n,i){let s,r;const a=n.h;e[t]=(o,l,c)=>a(o,l,c,r||(r=yr(Ec,Ac,Cc,i).T),s||(s=_1(i)))}function _1(e){let t=e[Em];if(!t){const n=yr(Ec,Ac,Cc,e);t=(i,s)=>v1(i,s,n),e[Em]=t}return t}function v1(e,t,n){Ng(e,0|e[Tt],(i,s)=>{if(s!=null){var r=function(a,o){var l=a[o];if(l)return l;if((l=a.ba)&&(l=l[o])){var c=(l=m1(l))[0].h;if(l=l[1]){const h=_1(l),u=yr(Ec,Ac,Cc,l).T;l=a.ma?p1(u,h):(d,p,g)=>c(d,p,g,u,h)}else l=c;return a[o]=l}}(n,i);r?r(t,s,i):i<500||aa(Ou,3)}}),(e=_c(e))&&jl(e,(i,s,r)=>{for(ua(t,t.g.end()),i=0;i<r.length;i++)ua(t,Fd(r[i])||new Uint8Array(0))})}const Ww=$n(0);function ka(e,t){if(Array.isArray(t)){var n=0|t[Tt];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){const r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&tn(t,e),2&e&&Object.freeze(t),t}}function yn(e,t,n){return new Fa(e,t,n)}function Ba(e,t,n){return new Fa(e,t,n)}function xn(e,t,n){Ke(e,0|e[Tt],t,n,Pa(0|e[Tt]))}var Xw=wc(function(e,t,n,i,s){if(e.h!==2)return!1;if(e=bi(e=Fo(e,rr([void 0,void 0],i),s)),s=Pa(i=0|t[Tt]),2&i)throw Error();let r=ls(t,n,s);if(r instanceof os)2&r.J?(r=r.V(),r.push(e),Ke(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var a=0|r[Tt];8192&a||tn(r,a|=8192),2&a&&(r=Zg(r),Ke(t,i,n,r,s)),r.push(e)}else Ke(t,i,n,So([e]),s);return!0},function(e,t,n,i,s){if(t instanceof os)t.forEach((r,a)=>{Ql(e,n,rr([a,r],i),s)});else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const a=t[r];Array.isArray(a)&&Ql(e,n,rr(a,i),s)}So(t)}});function y1(e,t,n){(t=Ui(t))!=null&&(hi(e,n,5),e=e.g,Bd(t),nf(e))}function x1(e,t,n){if(t=function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Do(64,i));if(Uo(i)){if(s==="string")return Hg(i);if(s==="number")return Gd(i)}}(t),t!=null&&(typeof t=="string"&&wm(t),t!=null))switch(hi(e,n,0),typeof t){case"number":e=e.g,ca(t),$r(e,Pe,We);break;case"bigint":n=BigInt.asUintN(64,t),n=new Vu(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),$r(e.g,n.h,n.g);break;default:n=wm(t),$r(e.g,n.h,n.g)}}function M1(e,t,n){(t=Ra(t))!=null&&t!=null&&(hi(e,n,0),Mc(e.g,t))}function S1(e,t,n){(t=Og(t))!=null&&(hi(e,n,0),e.g.g.push(t?1:0))}function b1(e,t,n){(t=hn(t))!=null&&Sc(e,n,Eg(t))}function w1(e,t,n,i,s){Ql(e,n,g1(t,i),s)}function E1(e,t,n){(t=t==null||typeof t=="string"||t instanceof Fi?t:void 0)!=null&&Sc(e,n,Jd(t,!0).buffer)}function T1(e,t,n){(t=zg(t))!=null&&t!=null&&(hi(e,n,0),Na(e.g,t))}function A1(e,t,n){return(e.h===5||e.h===2)&&(t=Ua(t,0|t[Tt],n),e.h==2?xc(e,Zl,t):t.push(Zl(e.g)),!0)}var Xe=yn(function(e,t,n){return e.h===5&&(xn(t,n,Zl(e.g)),!0)},y1,bc),Yw=Ba(A1,function(e,t,n){if((t=ka(Ui,t))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(hi(i,s,5),i=i.g,Bd(r),nf(i))}},bc),ff=Ba(A1,function(e,t,n){if((t=ka(Ui,t))!=null&&t.length){hi(e,n,2),Na(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Bd(t[i]),nf(n)}},bc),qw=yn(function(e,t,n){return e.h===5&&(xn(t,n,(e=Zl(e.g))===0?void 0:e),!0)},y1,bc),Ds=yn(function(e,t,n){return e.h!==0?e=!1:(xn(t,n,Qd(e.g,Bg)),e=!0),e},x1,c1),Ih=yn(function(e,t,n){return e.h!==0?t=!1:(xn(t,n,(e=Qd(e.g,Bg))===Ww?void 0:e),t=!0),t},x1,c1),$w=yn(function(e,t,n){return e.h!==0?e=!1:(xn(t,n,Qd(e.g,vw)),e=!0),e},function(e,t,n){if(t=function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(yw(64,i));if(Uo(i)){if(s==="string")return s=ha(Number(i)),mr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(mc(i),i=bo(Pe,We))),i;if(s==="number")return(i=ha(i))>=0&&mr(i)||(ca(i),i=kg(Pe,We)),i}}(t),t!=null&&(typeof t=="string"&&bm(t),t!=null))switch(hi(e,n,0),typeof t){case"number":e=e.g,ca(t),$r(e,Pe,We);break;case"bigint":n=BigInt.asUintN(64,t),n=new Hu(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),$r(e.g,n.h,n.g);break;default:n=bm(t),$r(e.g,n.h,n.g)}},Ow),je=yn(function(e,t,n){return e.h===0&&(xn(t,n,Is(e.g)),!0)},M1,lf),ko=Ba(function(e,t,n){return(e.h===0||e.h===2)&&(t=Ua(t,0|t[Tt],n),e.h==2?xc(e,Is,t):t.push(Is(e.g)),!0)},function(e,t,n){if((t=ka(Ra,t))!=null&&t.length){n=sf(e,n);for(let i=0;i<t.length;i++)Mc(e.g,t[i]);rf(e,n)}},lf),Xr=yn(function(e,t,n){return e.h===0&&(xn(t,n,(e=Is(e.g))===0?void 0:e),!0)},M1,lf),Ie=yn(function(e,t,n){return e.h===0&&(xn(t,n,tf(e.g)),!0)},S1,l1),cr=yn(function(e,t,n){return e.h===0&&(xn(t,n,(e=tf(e.g))===!1?void 0:e),!0)},S1,l1),pn=Ba(function(e,t,n){return e.h===2&&(e=ef(e),Ua(t,0|t[Tt],n).push(e),!0)},function(e,t,n){if((t=ka(hn,t))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&Sc(i,s,Eg(r))}},of),Es=yn(function(e,t,n){return e.h===2&&(xn(t,n,(e=ef(e))===""?void 0:e),!0)},b1,of),Me=yn(function(e,t,n){return e.h===2&&(xn(t,n,ef(e)),!0)},b1,of),rn=function(e,t,n=af){return new Fa(e,t,n)}(function(e,t,n,i,s){return e.h===2&&(i=rr(void 0,i),Ua(t,0|t[Tt],n).push(i),Fo(e,i,s),!0)},function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)w1(e,t[r],n,i,s);1&(e=0|t[Tt])||tn(t,1|e)}}),Te=wc(function(e,t,n,i,s,r){if(e.h!==2)return!1;let a=0|t[Tt];return Jg(t,a,r,n,Pa(a)),Fo(e,t=Kd(t,i,n),s),!0},w1),C1=yn(function(e,t,n){return e.h===2&&(xn(t,n,o1(e)),!0)},E1,h1),jw=Ba(function(e,t,n){return(e.h===0||e.h===2)&&(t=Ua(t,0|t[Tt],n),e.h==2?xc(e,ki,t):t.push(ki(e.g)),!0)},function(e,t,n){if((t=ka(zg,t))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(hi(i,s,0),Na(i.g,r))}},cf),Kw=yn(function(e,t,n){return e.h===0&&(xn(t,n,(e=ki(e.g))===0?void 0:e),!0)},T1,cf),_n=yn(function(e,t,n){return e.h===0&&(xn(t,n,Is(e.g)),!0)},function(e,t,n){(t=Ra(t))!=null&&(t=parseInt(t,10),hi(e,n,0),Mc(e.g,t))},u1);class Zw{constructor(t,n){var i=Jn;this.g=t,this.h=n,this.m=ae,this.j=Ft,this.defaultValue=void 0,this.l=i.Oa!=null?Fg:void 0}register(){dc(this)}}function Gi(e,t){return new Zw(e,t)}function Ns(e,t){return(n,i)=>{{const r={ea:!0};i&&Object.assign(r,i),n=s1(n,void 0,void 0,r);try{const a=new e,o=a.v;df(t)(o,n);var s=a}finally{r1(n)}}return s}}function Pc(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const a=this.g;return this.g=[],a}}}};v1(this.v,t,yr(Ec,Ac,Cc,e)),ua(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let a=0;a<s;a++){const o=i[a];n.set(o,r),r+=o.length}return t.l=[n],n}}var Am=class extends At{constructor(e){super(e)}},Cm=[0,Es,yn(function(e,t,n){return e.h===2&&(xn(t,n,(e=o1(e))===fr()?void 0:e),!0)},function(e,t,n){if(t!=null){if(t instanceof At){const i=t.Ra;return void(i?(t=i(t),t!=null&&Sc(e,n,Jd(t,!0).buffer)):aa(Ou,3))}if(Array.isArray(t))return void aa(Ou,3)}E1(e,t,n)},h1)];let Dh,Pm=globalThis.trustedTypes;function Rm(e){var t;return Dh===void 0&&(Dh=function(){let n=null;if(!Pm)return n;try{const i=s=>s;n=Pm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n}()),e=(t=Dh)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function Ml(e,...t){if(t.length===0)return Rm(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Rm(n)}var P1=[0,je,_n,Ie,-1,ko,_n,-1,Ie],Jw=class extends At{constructor(e){super(e)}},R1=[0,Ie,Me,Ie,_n,-1,Ba(function(e,t,n){return(e.h===0||e.h===2)&&(t=Ua(t,0|t[Tt],n),e.h==2?xc(e,Nw,t):t.push(Is(e.g)),!0)},function(e,t,n){if((t=ka(Ra,t))!=null&&t.length){n=sf(e,n);for(let i=0;i<t.length;i++)Mc(e.g,t[i]);rf(e,n)}},u1),Me,-1,[0,Ie,-1],_n,Ie,-1],L1=[0,3,Ie,-1,2,[0,[2],je,Te,[0,yn(function(e,t,n){return e.h===0&&(xn(t,n,ki(e.g)),!0)},T1,cf)]],[0,_n,Ie,_n,Ie,_n,Ie,Me,-1],[0,[3,4],Me,-1,Te,[0,je],Te,[0,_n]],[0]],I1=[0,Me,-2],Lm=class extends At{constructor(e){super(e)}},D1=[0],U1=[0,je,Ie,1,Ie,-4],Jn=class extends At{constructor(e){super(e,2)}},Ze={};Ze[336783863]=[0,Me,Ie,-1,je,[0,[1,2,3,4,5,6,7,8,9],Te,D1,Te,R1,Te,I1,Te,U1,Te,P1,Te,[0,Me,-2],Te,[0,Me,_n],Te,L1,Te,[0,_n,-1,Ie]],[0,Me],Ie,[0,[1,3],[2,4],Te,[0,ko],-1,Te,[0,pn],-1,rn,[0,Me,-1]],Me];var Im=[0,Ih,-1,cr,-3,Ih,ko,Es,Xr,Ih,-1,cr,Xr,cr,-2,Es];function Ae(e,t){yc(e,3,t)}function ee(e,t){yc(e,4,t)}var kn=class extends At{constructor(e){super(e,500)}o(e){return Ft(this,0,7,e)}},co=[-1,{}],Dm=[0,Me,1,co],Um=[0,Me,pn,co];function ui(e,t){Zd(e,1,kn,t)}function De(e,t){yc(e,10,t)}function he(e,t){yc(e,15,t)}var Qn=class extends At{constructor(e){super(e,500)}o(e){return Ft(this,0,1001,e)}},N1=[-500,rn,[-500,Es,-1,pn,-3,[-2,Ze,Ie],rn,Cm,Xr,-1,Dm,Um,rn,[0,Es,cr],Es,Im,Xr,pn,987,pn],4,rn,[-500,Me,-1,[-1,{}],998,Me],rn,[-500,Me,pn,-1,[-2,{},Ie],997,pn,-1],Xr,rn,[-500,Me,pn,co,998,pn],pn,Xr,Dm,Um,rn,[0,Es,-1,co],pn,-2,Im,Es,-1,cr,[0,cr,Kw],978,co,rn,Cm];Qn.prototype.g=Pc(N1);var Qw=Ns(Qn,N1),tE=class extends At{constructor(e){super(e)}},F1=class extends At{constructor(e){super(e)}g(){return cs(this,tE,1)}},k1=[0,rn,[0,je,Xe,Me,-1]],Rc=Ns(F1,k1),eE=class extends At{constructor(e){super(e)}},nE=class extends At{constructor(e){super(e)}},Uh=class extends At{constructor(e){super(e)}l(){return ae(this,eE,2)}g(){return cs(this,nE,5)}},B1=Ns(class extends At{constructor(e){super(e)}},[0,pn,ko,ff,[0,_n,[0,je,-3],[0,Xe,-3],[0,je,-1,[0,rn,[0,je,-2]]],rn,[0,Xe,-1,Me,Xe]],Me,-1,Ds,rn,[0,je,Xe],pn,Ds]),O1=class extends At{constructor(e){super(e)}},jr=Ns(class extends At{constructor(e){super(e)}},[0,rn,[0,Xe,-4]]),z1=class extends At{constructor(e){super(e)}},Bo=Ns(class extends At{constructor(e){super(e)}},[0,rn,[0,Xe,-4]]),iE=class extends At{constructor(e){super(e)}},sE=[0,je,-1,ff,_n],G1=class extends At{constructor(e){super(e)}};G1.prototype.g=Pc([0,Xe,-4,Ds]);var rE=class extends At{constructor(e){super(e)}},aE=Ns(class extends At{constructor(e){super(e)}},[0,rn,[0,1,je,Me,k1],Ds]),Nm=class extends At{constructor(e){super(e)}},oE=class extends At{constructor(e){super(e)}na(){const e=Le(this,1,void 0,void 0,Kg);return e??fr()}},lE=class extends At{constructor(e){super(e)}},H1=[1,2],cE=Ns(class extends At{constructor(e){super(e)}},[0,rn,[0,H1,Te,[0,ff],Te,[0,C1],je,Me],Ds]),pf=class extends At{constructor(e){super(e)}},V1=[0,Me,je,Xe,pn,-1],Fm=class extends At{constructor(e){super(e)}},hE=[0,Ie,-1],km=class extends At{constructor(e){super(e)}},Fl=[1,2,3,4,5,6],tc=class extends At{constructor(e){super(e)}g(){return Le(this,1,void 0,void 0,Kg)!=null}l(){return hn(Le(this,2))!=null}},Be=class extends At{constructor(e){super(e)}g(){return Og(Le(this,2))??!1}},W1=[0,C1,Me,[0,je,Ds,-1],[0,$w,Ds]],Ye=[0,W1,Ie,[0,Fl,Te,U1,Te,R1,Te,P1,Te,D1,Te,I1,Te,L1],_n],Lc=class extends At{constructor(e){super(e)}},mf=[0,Ye,Xe,-1,je],uE=Gi(502141897,Lc);Ze[502141897]=mf;var dE=Ns(class extends At{constructor(e){super(e)}},[0,[0,_n,-1,Yw,jw],sE]),X1=class extends At{constructor(e){super(e)}},Y1=class extends At{constructor(e){super(e)}},Xu=[0,Ye,Xe,[0,Ye],Ie],fE=Gi(508968150,Y1);Ze[508968150]=[0,Ye,mf,Xu,Xe,[0,[0,W1]]],Ze[508968149]=Xu;var Hr=class extends At{constructor(e){super(e)}l(){return ae(this,pf,2)}g(){_e(this,2)}},q1=[0,Ye,V1];Ze[478825465]=q1;var pE=class extends At{constructor(e){super(e)}},$1=class extends At{constructor(e){super(e)}},gf=class extends At{constructor(e){super(e)}},_f=class extends At{constructor(e){super(e)}},j1=class extends At{constructor(e){super(e)}},Bm=[0,Ye,[0,Ye],q1,-1],K1=[0,Ye,Xe,je],vf=[0,Ye,Xe],Z1=[0,Ye,K1,vf,Xe],mE=Gi(479097054,j1);Ze[479097054]=[0,Ye,Z1,Bm],Ze[463370452]=Bm,Ze[464864288]=K1;var gE=Gi(462713202,_f);Ze[462713202]=Z1,Ze[474472470]=vf;var _E=class extends At{constructor(e){super(e)}},J1=class extends At{constructor(e){super(e)}},Q1=class extends At{constructor(e){super(e)}},t2=class extends At{constructor(e){super(e)}},yf=[0,Ye,Xe,-1,je],Yu=[0,Ye,Xe,Ie];t2.prototype.g=Pc([0,Ye,vf,[0,Ye],mf,Xu,yf,Yu]);var e2=class extends At{constructor(e){super(e)}},vE=Gi(456383383,e2);Ze[456383383]=[0,Ye,V1];var n2=class extends At{constructor(e){super(e)}},yE=Gi(476348187,n2);Ze[476348187]=[0,Ye,hE];var i2=class extends At{constructor(e){super(e)}},Om=class extends At{constructor(e){super(e)}},s2=[0,_n,-1],xE=Gi(458105876,class extends At{constructor(e){super(e)}g(){let e;var t=this.v;const n=0|t[Tt];return e=jn(this,n),t=function(i,s,r,a){var o=Om;!a&&Ia(i)&&(r=0|(s=i.v)[Tt]);var l=ls(s,2);if(i=!1,l==null){if(a)return ym();l=[]}else if(l.constructor===os){if(!(2&l.J)||a)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Tt])):l=[];if(a){if(!l.length)return ym();i||(i=!0,Io(l))}else i&&(i=!1,So(l),l=Zg(l));return!i&&32&r&&Lo(l,32),r=Ke(s,r,2,a=new os(l,o,Sw,void 0)),i||vr(s,r),a}(this,t,n,e),!e&&Om&&(t.ra=!0),t}});Ze[458105876]=[0,s2,Xw,[!0,Ds,[0,Me,-1,pn]],[0,ko,Ie,_n]];var xf=class extends At{constructor(e){super(e)}},r2=Gi(458105758,xf);Ze[458105758]=[0,Ye,Me,s2];var Nh=class extends At{constructor(e){super(e)}},zm=[0,qw,-1,cr],ME=class extends At{constructor(e){super(e)}},a2=class extends At{constructor(e){super(e)}},qu=[1,2];a2.prototype.g=Pc([0,qu,Te,zm,Te,[0,rn,zm]]);var o2=class extends At{constructor(e){super(e)}},SE=Gi(443442058,o2);Ze[443442058]=[0,Ye,Me,je,Xe,pn,-1,Ie,Xe],Ze[514774813]=yf;var l2=class extends At{constructor(e){super(e)}},bE=Gi(516587230,l2);function $u(e,t){return t=t?t.clone():new pf,e.displayNamesLocale!==void 0?_e(t,1,No(e.displayNamesLocale)):e.displayNamesLocale===void 0&&_e(t,1),e.maxResults!==void 0?hs(t,2,e.maxResults):"maxResults"in e&&_e(t,2),e.scoreThreshold!==void 0?Lt(t,3,e.scoreThreshold):"scoreThreshold"in e&&_e(t,3),e.categoryAllowlist!==void 0?Kl(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&_e(t,4),e.categoryDenylist!==void 0?Kl(t,5,e.categoryDenylist):"categoryDenylist"in e&&_e(t,5),t}function c2(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function Mf(e,t=-1,n=""){return{categories:e.map(i=>({index:ci(i,1)??0??-1,score:ze(i,2)??0,categoryName:hn(Le(i,3))??""??"",displayName:hn(Le(i,4))??""??""})),headIndex:t,headName:n}}function wE(e){const t={classifications:cs(e,rE,1).map(n=>Mf(ae(n,F1,4)?.g()??[],ci(n,2)??0,hn(Le(n,3))??""))};return function(n){return n==null?n:typeof n=="bigint"?(zu(n)?n=Number(n):(n=Do(64,n),n=zu(n)?Number(n):String(n)),n):Uo(n)?typeof n=="number"?Gd(n):Hg(n):void 0}(Le(e,2,void 0,void 0,$l))!=null&&(t.timestampMs=c2(Le(e,2,void 0,void 0,$l)??$g)),t}function h2(e){var t=tr(e,3,Ui,Qs()),n=tr(e,2,Ra,Qs()),i=tr(e,1,hn,Qs()),s=tr(e,9,hn,Qs());const r={categories:[],keypoints:[]};for(let a=0;a<t.length;a++)r.categories.push({score:t[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((t=ae(e,Uh,4)?.l())&&(r.boundingBox={originX:ci(t,1,xs)??0,originY:ci(t,2,xs)??0,width:ci(t,3,xs)??0,height:ci(t,4,xs)??0,angle:0}),ae(e,Uh,4)?.g().length)for(const a of ae(e,Uh,4).g())r.keypoints.push({x:Le(a,1,void 0,xs,Ui)??0,y:Le(a,2,void 0,xs,Ui)??0,score:Le(a,4,void 0,xs,Ui)??0,label:hn(Le(a,3,void 0,xs))??""});return r}function Ic(e){const t=[];for(const n of cs(e,z1,1))t.push({x:ze(n,1)??0,y:ze(n,2)??0,z:ze(n,3)??0,visibility:ze(n,4)??0});return t}function ho(e){const t=[];for(const n of cs(e,O1,1))t.push({x:ze(n,1)??0,y:ze(n,2)??0,z:ze(n,3)??0,visibility:ze(n,4)??0});return t}function Gm(e){return Array.from(e,t=>t>127?t-256:t)}function Hm(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let Sl;Ze[516587230]=[0,Ye,yf,Yu,Xe],Ze[518928384]=Yu;const EE=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function u2(e){if(e)return!0;if(Sl===void 0)try{await WebAssembly.instantiate(EE),Sl=!0}catch{Sl=!1}return Sl}async function bl(e,t,n){return{wasmLoaderPath:`${t}/${e}_${n=`wasm${n?"_module":""}${await u2(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var Vr=class{};function d2(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")}(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function Vm(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise((n,i)=>{t.addEventListener("load",()=>{n()},!1),t.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(t)})}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const n=self.import;n?await n(e.toString()):await import(e.toString())}}}function f2(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Ct(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Wm(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=f2(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Xm(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const s of i)e.i._free(s);e.i._free(t)}function Ci(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Ms(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}Vr.forVisionTasks=function(e,t=!1){return bl("vision",e??Ml``,t)},Vr.forTextTasks=function(e,t=!1){return bl("text",e??Ml``,t)},Vr.forGenAiTasks=function(e,t=!1){return bl("genai",e??Ml``,t)},Vr.forAudioTasks=function(e,t=!1){return bl("audio",e??Ml``,t)},Vr.isSimdSupported=function(e=!1){return u2(e)};async function TE(e,t,n,i){return e=await(async(s,r,a,o,l)=>{if(r&&await Vm(r),!self.ModuleFactory||a&&(await Vm(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Fh(e,t){const n=ae(e.baseOptions,tc,1)||new tc;typeof t=="string"?(_e(n,2,No(t)),_e(n,1)):t instanceof Uint8Array&&(_e(n,1,kd(t,!1)),_e(n,2)),Ft(e.baseOptions,0,1,n)}function Ym(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map(n=>n.message).join(", "))}finally{e.H=[]}}function xt(e,t){e.C=Math.max(e.C,t)}function Dc(e,t){e.B=new kn,Kn(e.B,2,"PassThroughCalculator"),Ae(e.B,"free_memory"),ee(e.B,"free_memory_unused_out"),De(t,"free_memory"),ui(t,e.B)}function da(e,t){Ae(e.B,t),ee(e.B,t+"_unused_out")}function Uc(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var ju=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){const n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ae(this.baseOptions,tc,1)?.g()||ae(this.baseOptions,tc,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if(function(i,s){let r=ae(i.baseOptions,km,3);if(!r){var a=r=new km,o=new Lm;lo(a,4,Fl,o)}"delegate"in s&&(s.delegate==="GPU"?(s=r,a=new Jw,lo(s,2,Fl,a)):(s=r,a=new Lm,lo(s,4,Fl,a))),Ft(i.baseOptions,0,3,r)}(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then(i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)}).then(i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Fh(this,"/model.dat"),this.m(),this.L()});if(n.modelAssetBuffer instanceof Uint8Array)Fh(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return async function(i){const s=[];for(var r=0;;){const{done:a,value:o}=await i.read();if(a)break;s.push(o),r+=o.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(const a of s)i.set(a,r),r+=a.length;return i}(n.modelAssetBuffer).then(i=>{Fh(this,i),this.m(),this.L()})}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca(t=>{e=Qw(t)}),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener((n,i)=>{this.H.push(Error(i))}),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,Ym(this)}finishProcessing(){this.g.finishProcessing(),Ym(this)}close(){this.B=void 0,this.g.closeGraph()}};function Cs(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}ju.prototype.close=ju.prototype.close;class AE{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function qm(e,t,n){const i=e.g;if(n=Cs(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function $m(e,t){const n=e.g,i=Cs(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=Cs(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=Cs(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new AE(n,i,s,r)}function Sf(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function CE(e,t,n,i){return Sf(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=$m(e,!0)),n=e.u):(e.A||(e.A=$m(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function p2(e,t,n){return Sf(e,t),e=Cs(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function m2(e,t,n){Sf(e,t),e.B||(e.B=Cs(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function PE(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var g2=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=Cs(e.createProgram(),"Failed to create WebGL program"),this.X=qm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=qm(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Qi(e,t){switch(t){case 0:return e.g.find(n=>n instanceof Uint8Array);case 1:return e.g.find(n=>n instanceof Float32Array);case 2:return e.g.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function Ku(e){var t=Qi(e,1);if(!t){if(t=Qi(e,0))t=new Float32Array(t).map(i=>i/255);else{t=new Float32Array(e.width*e.height);const i=fa(e);var n=bf(e);if(m2(n,i,_2(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function _2(e){let t=Qi(e,2);if(!t){const n=fa(e);t=y2(e);const i=Ku(e),s=v2(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Zu(e)}return t}function fa(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Cs(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function v2(e){if(e=fa(e),!wl)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))wl=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");wl=e.R16F}return wl}function bf(e){return e.l||(e.l=new g2),e.l}function y2(e){const t=fa(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Qi(e,2);return n||(n=p2(bf(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Zu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var wl,sn=class{constructor(e,t,n,i,s,r,a){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=a,this.j&&--jm===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Qi(this,0)}ka(){return!!Qi(this,1)}R(){return!!Qi(this,2)}ja(){return(t=Qi(e=this,0))||(t=Ku(e),t=new Uint8Array(t.map(n=>Math.round(255*n))),e.g.push(t)),t;var e,t}ia(){return Ku(this)}N(){return _2(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=fa(this),s=bf(this);i.activeTexture(i.TEXTURE1),n=p2(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=v2(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),m2(s,i,n),CE(s,i,!1,()=>{y2(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Zu(this)}),PE(s),Zu(this)}}e.push(n)}return new sn(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&fa(this).deleteTexture(Qi(this,2)),jm=-1}};sn.prototype.close=sn.prototype.close,sn.prototype.clone=sn.prototype.clone,sn.prototype.getAsWebGLTexture=sn.prototype.N,sn.prototype.getAsFloat32Array=sn.prototype.ia,sn.prototype.getAsUint8Array=sn.prototype.ja,sn.prototype.hasWebGLTexture=sn.prototype.R,sn.prototype.hasFloat32Array=sn.prototype.ka,sn.prototype.hasUint8Array=sn.prototype.Fa;var jm=250;function Ei(...e){return e.map(([t,n])=>({start:t,end:n}))}const RE=function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}}((Km=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:d2()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ct(this,i||"input_audio",r=>{Ct(this,s=s||"audio_header",a=>{this.i._configureAudio(r,a,e,t??0,n)})})}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){Ci(this,"__graph_config__",t=>{e(t)}),Ct(this,"__graph_config__",t=>{this.i._getGraphConfig(t,void 0)}),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){const r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Ct(this,i,a=>{this.i._addAudioToInputStream(this.g,t,n,a,s)})}addGpuBufferToStream(e,t,n){Ct(this,t,i=>{const[s,r]=Wm(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(e,t,n){Ct(this,t,i=>{this.i._addBoolToInputStream(e,i,n)})}addDoubleToStream(e,t,n){Ct(this,t,i=>{this.i._addDoubleToInputStream(e,i,n)})}addFloatToStream(e,t,n){Ct(this,t,i=>{this.i._addFloatToInputStream(e,i,n)})}addIntToStream(e,t,n){Ct(this,t,i=>{this.i._addIntToInputStream(e,i,n)})}addUintToStream(e,t,n){Ct(this,t,i=>{this.i._addUintToInputStream(e,i,n)})}addStringToStream(e,t,n){Ct(this,t,i=>{Ct(this,e,s=>{this.i._addStringToInputStream(s,i,n)})})}addStringRecordToStream(e,t,n){Ct(this,t,i=>{Xm(this,Object.keys(e),s=>{Xm(this,Object.values(e),r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)})})})}addProtoToStream(e,t,n,i){Ct(this,n,s=>{Ct(this,t,r=>{const a=this.i._malloc(e.length);this.i.HEAPU8.set(e,a),this.i._addProtoToInputStream(a,e.length,r,s,i),this.i._free(a)})})}addEmptyPacketToStream(e,t){Ct(this,e,n=>{this.i._addEmptyPacketToInputStream(n,t)})}addBoolVectorToStream(e,t,n){Ct(this,t,i=>{const s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(e,t,n){Ct(this,t,i=>{const s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(e,t,n){Ct(this,t,i=>{const s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(e,t,n){Ct(this,t,i=>{const s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(e,t,n){Ct(this,t,i=>{const s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(e,t,n){Ct(this,t,i=>{const s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Ct(this,r,a=>{this.i._addStringVectorEntry(s,a)});this.i._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(e,t){Ct(this,t,n=>{this.i._addBoolToInputSidePacket(e,n)})}addDoubleToInputSidePacket(e,t){Ct(this,t,n=>{this.i._addDoubleToInputSidePacket(e,n)})}addFloatToInputSidePacket(e,t){Ct(this,t,n=>{this.i._addFloatToInputSidePacket(e,n)})}addIntToInputSidePacket(e,t){Ct(this,t,n=>{this.i._addIntToInputSidePacket(e,n)})}addUintToInputSidePacket(e,t){Ct(this,t,n=>{this.i._addUintToInputSidePacket(e,n)})}addStringToInputSidePacket(e,t){Ct(this,t,n=>{Ct(this,e,i=>{this.i._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(e,t,n){Ct(this,n,i=>{Ct(this,t,s=>{const r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)})})}addBoolVectorToInputSidePacket(e,t){Ct(this,t,n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(e,t){Ct(this,t,n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(e,t){Ct(this,t,n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(e,t){Ct(this,t,n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(e,t){Ct(this,t,n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(e,t){Ct(this,t,n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Ct(this,s,r=>{this.i._addStringVectorEntry(i,r)});this.i._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(e,t){Ci(this,e,t),Ct(this,e,n=>{this.i._attachBoolListener(n)})}attachBoolVectorListener(e,t){Ms(this,e,t),Ct(this,e,n=>{this.i._attachBoolVectorListener(n)})}attachIntListener(e,t){Ci(this,e,t),Ct(this,e,n=>{this.i._attachIntListener(n)})}attachIntVectorListener(e,t){Ms(this,e,t),Ct(this,e,n=>{this.i._attachIntVectorListener(n)})}attachUintListener(e,t){Ci(this,e,t),Ct(this,e,n=>{this.i._attachUintListener(n)})}attachUintVectorListener(e,t){Ms(this,e,t),Ct(this,e,n=>{this.i._attachUintVectorListener(n)})}attachDoubleListener(e,t){Ci(this,e,t),Ct(this,e,n=>{this.i._attachDoubleListener(n)})}attachDoubleVectorListener(e,t){Ms(this,e,t),Ct(this,e,n=>{this.i._attachDoubleVectorListener(n)})}attachFloatListener(e,t){Ci(this,e,t),Ct(this,e,n=>{this.i._attachFloatListener(n)})}attachFloatVectorListener(e,t){Ms(this,e,t),Ct(this,e,n=>{this.i._attachFloatVectorListener(n)})}attachStringListener(e,t){Ci(this,e,t),Ct(this,e,n=>{this.i._attachStringListener(n)})}attachStringVectorListener(e,t){Ms(this,e,t),Ct(this,e,n=>{this.i._attachStringVectorListener(n)})}attachProtoListener(e,t,n){Ci(this,e,t),Ct(this,e,i=>{this.i._attachProtoListener(i,n||!1)})}attachProtoVectorListener(e,t,n){Ms(this,e,t),Ct(this,e,i=>{this.i._attachProtoVectorListener(i,n||!1)})}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ci(this,e,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)}),Ct(this,e,i=>{this.i._attachAudioListener(i,n||!1)})}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Km{get ga(){return this.i}pa(e,t,n){Ct(this,t,i=>{const[s,r]=Wm(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)})}Z(e,t){Ci(this,e,t),Ct(this,e,n=>{this.ga._attachImageListener(n)})}aa(e,t){Ms(this,e,t),Ct(this,e,n=>{this.ga._attachImageVectorListener(n)})}}));var Km,Ti=class extends RE{};async function ie(e,t,n){return async function(i,s,r,a){return TE(i,s,r,a)}(e,n.canvas??(d2()?void 0:document.createElement("canvas")),t,n)}function x2(e,t,n,i){if(e.U){const r=new G1;if(n?.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Lt(r,1,(s.left+s.right)/2),Lt(r,2,(s.top+s.bottom)/2),Lt(r,4,s.right-s.left),Lt(r,3,s.bottom-s.top)}else Lt(r,1,.5),Lt(r,2,.5),Lt(r,4,1),Lt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Lt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){const[a,o]=f2(t);n=ze(r,3)*o/a,s=ze(r,4)*a/o,Lt(r,4,n),Lt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function Ai(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");x2(e,t,n,e.C+1)}function Hi(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");x2(e,t,n,i)}function pa(e,t,n,i){var s=t.data;const r=t.width,a=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return e=new sn([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}var Zn=class extends ju{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new g2}l(e,t=!0){if("runningMode"in e&&_e(this.baseOptions,2,wo(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};Zn.prototype.close=Zn.prototype.close;var si=class extends Zn{constructor(e,t){super(new Ti(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ft(e=this.h=new Lc,0,1,t=new Be),Lt(this.h,2,.5),Lt(this.h,3,.3)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Lt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Lt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},Ai(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Hi(this,e,n,t),this.j}m(){var e=new Qn;De(e,"image_in"),De(e,"norm_rect_in"),he(e,"detections");const t=new Jn;zi(t,uE,this.h);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ae(n,"IMAGE:image_in"),Ae(n,"NORM_RECT:norm_rect_in"),ee(n,"DETECTIONS:detections"),n.o(t),ui(e,n),this.g.attachProtoVectorListener("detections",(i,s)=>{for(const r of i)i=B1(r),this.j.detections.push(h2(i));xt(this,s)}),this.g.attachEmptyPacketListener("detections",i=>{xt(this,i)}),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};si.prototype.detectForVideo=si.prototype.G,si.prototype.detect=si.prototype.F,si.prototype.setOptions=si.prototype.o,si.createFromModelPath=async function(e,t){return ie(si,e,{baseOptions:{modelAssetPath:t}})},si.createFromModelBuffer=function(e,t){return ie(si,e,{baseOptions:{modelAssetBuffer:t}})},si.createFromOptions=function(e,t){return ie(si,e,t)};var wf=Ei([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Ef=Ei([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Tf=Ei([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),M2=Ei([474,475],[475,476],[476,477],[477,474]),Af=Ei([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Cf=Ei([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),S2=Ei([469,470],[470,471],[471,472],[472,469]),Pf=Ei([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),b2=[...wf,...Ef,...Tf,...Af,...Cf,...Pf],w2=Ei([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Zm(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ne=class extends Zn{constructor(e,t){super(new Ti(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ft(e=this.h=new Y1,0,1,t=new Be),this.A=new X1,Ft(this.h,0,3,this.A),this.u=new Lc,Ft(this.h,0,2,this.u),hs(this.u,4,1),Lt(this.u,2,.5),Lt(this.A,2,.5),Lt(this.h,4,.5)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"numFaces"in e&&hs(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Lt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Lt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Zm(this),Ai(this,e,t),this.j}G(e,t,n){return Zm(this),Hi(this,e,n,t),this.j}m(){var e=new Qn;De(e,"image_in"),De(e,"norm_rect"),he(e,"face_landmarks");const t=new Jn;zi(t,fE,this.h);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ae(n,"IMAGE:image_in"),Ae(n,"NORM_RECT:norm_rect"),ee(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),ui(e,n),this.g.attachProtoVectorListener("face_landmarks",(i,s)=>{for(const r of i)i=Bo(r),this.j.faceLandmarks.push(Ic(i));xt(this,s)}),this.g.attachEmptyPacketListener("face_landmarks",i=>{xt(this,i)}),this.outputFaceBlendshapes&&(he(e,"blendshapes"),ee(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Rc(r),this.j.faceBlendshapes.push(Mf(i.g()??[]));xt(this,s)}),this.g.attachEmptyPacketListener("blendshapes",i=>{xt(this,i)})),this.outputFacialTransformationMatrixes&&(he(e,"face_geometry"),ee(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=ae(i=dE(r),iE,2))&&this.j.facialTransformationMatrixes.push({rows:ci(i,1)??0??0,columns:ci(i,2)??0??0,data:tr(i,3,Ui,Qs()).slice()??[]});xt(this,s)}),this.g.attachEmptyPacketListener("face_geometry",i=>{xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ne.prototype.detectForVideo=Ne.prototype.G,Ne.prototype.detect=Ne.prototype.F,Ne.prototype.setOptions=Ne.prototype.o,Ne.createFromModelPath=function(e,t){return ie(Ne,e,{baseOptions:{modelAssetPath:t}})},Ne.createFromModelBuffer=function(e,t){return ie(Ne,e,{baseOptions:{modelAssetBuffer:t}})},Ne.createFromOptions=function(e,t){return ie(Ne,e,t)},Ne.FACE_LANDMARKS_LIPS=wf,Ne.FACE_LANDMARKS_LEFT_EYE=Ef,Ne.FACE_LANDMARKS_LEFT_EYEBROW=Tf,Ne.FACE_LANDMARKS_LEFT_IRIS=M2,Ne.FACE_LANDMARKS_RIGHT_EYE=Af,Ne.FACE_LANDMARKS_RIGHT_EYEBROW=Cf,Ne.FACE_LANDMARKS_RIGHT_IRIS=S2,Ne.FACE_LANDMARKS_FACE_OVAL=Pf,Ne.FACE_LANDMARKS_CONTOURS=b2,Ne.FACE_LANDMARKS_TESSELATION=w2;var Rf=Ei([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Jm(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Qm(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function t0(e,t=!0){const n=[];for(const s of e){var i=Rc(s);e=[];for(const r of i.g())i=t&&ci(r,1)!=null?ci(r,1)??0:-1,e.push({score:ze(r,2)??0,index:i,categoryName:hn(Le(r,3))??""??"",displayName:hn(Le(r,4))??""??""});n.push(e)}return n}var Hn=class extends Zn{constructor(e,t){super(new Ti(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ft(e=this.j=new j1,0,1,t=new Be),this.u=new _f,Ft(this.j,0,2,this.u),this.D=new gf,Ft(this.u,0,3,this.D),this.A=new $1,Ft(this.u,0,2,this.A),this.h=new pE,Ft(this.j,0,3,this.h),Lt(this.A,2,.5),Lt(this.u,4,.5),Lt(this.D,2,.5)}get baseOptions(){return ae(this.j,Be,1)}set baseOptions(e){Ft(this.j,0,1,e)}o(e){if(hs(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&Lt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Lt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Hr,n=t,i=$u(e.cannedGesturesClassifierOptions,ae(this.h,Hr,3)?.l());Ft(n,0,2,i),Ft(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&ae(this.h,Hr,3)?.g();return e.customGesturesClassifierOptions?(Ft(n=t=new Hr,0,2,i=$u(e.customGesturesClassifierOptions,ae(this.h,Hr,4)?.l())),Ft(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&ae(this.h,Hr,4)?.g(),this.l(e)}Ha(e,t){return Jm(this),Ai(this,e,t),Qm(this)}Ia(e,t,n){return Jm(this),Hi(this,e,n,t),Qm(this)}m(){var e=new Qn;De(e,"image_in"),De(e,"norm_rect"),he(e,"hand_gestures"),he(e,"hand_landmarks"),he(e,"world_hand_landmarks"),he(e,"handedness");const t=new Jn;zi(t,mE,this.j);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ae(n,"IMAGE:image_in"),Ae(n,"NORM_RECT:norm_rect"),ee(n,"HAND_GESTURES:hand_gestures"),ee(n,"LANDMARKS:hand_landmarks"),ee(n,"WORLD_LANDMARKS:world_hand_landmarks"),ee(n,"HANDEDNESS:handedness"),n.o(t),ui(e,n),this.g.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(const r of i){i=Bo(r);const a=[];for(const o of cs(i,z1,1))a.push({x:ze(o,1)??0,y:ze(o,2)??0,z:ze(o,3)??0,visibility:ze(o,4)??0});this.landmarks.push(a)}xt(this,s)}),this.g.attachEmptyPacketListener("hand_landmarks",i=>{xt(this,i)}),this.g.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(const r of i){i=jr(r);const a=[];for(const o of cs(i,O1,1))a.push({x:ze(o,1)??0,y:ze(o,2)??0,z:ze(o,3)??0,visibility:ze(o,4)??0});this.worldLandmarks.push(a)}xt(this,s)}),this.g.attachEmptyPacketListener("world_hand_landmarks",i=>{xt(this,i)}),this.g.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...t0(i,!1)),xt(this,s)}),this.g.attachEmptyPacketListener("hand_gestures",i=>{xt(this,i)}),this.g.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...t0(i)),xt(this,s)}),this.g.attachEmptyPacketListener("handedness",i=>{xt(this,i)}),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function e0(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Hn.prototype.recognizeForVideo=Hn.prototype.Ia,Hn.prototype.recognize=Hn.prototype.Ha,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=function(e,t){return ie(Hn,e,{baseOptions:{modelAssetPath:t}})},Hn.createFromModelBuffer=function(e,t){return ie(Hn,e,{baseOptions:{modelAssetBuffer:t}})},Hn.createFromOptions=function(e,t){return ie(Hn,e,t)},Hn.HAND_CONNECTIONS=Rf;var In=class extends Zn{constructor(e,t){super(new Ti(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ft(e=this.h=new _f,0,1,t=new Be),this.u=new gf,Ft(this.h,0,3,this.u),this.j=new $1,Ft(this.h,0,2,this.j),hs(this.j,3,1),Lt(this.j,2,.5),Lt(this.u,2,.5),Lt(this.h,4,.5)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"numHands"in e&&hs(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Lt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Lt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ai(this,e,t),e0(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Hi(this,e,n,t),e0(this)}m(){var e=new Qn;De(e,"image_in"),De(e,"norm_rect"),he(e,"hand_landmarks"),he(e,"world_hand_landmarks"),he(e,"handedness");const t=new Jn;zi(t,gE,this.h);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ae(n,"IMAGE:image_in"),Ae(n,"NORM_RECT:norm_rect"),ee(n,"LANDMARKS:hand_landmarks"),ee(n,"WORLD_LANDMARKS:world_hand_landmarks"),ee(n,"HANDEDNESS:handedness"),n.o(t),ui(e,n),this.g.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(const r of i)i=Bo(r),this.landmarks.push(Ic(i));xt(this,s)}),this.g.attachEmptyPacketListener("hand_landmarks",i=>{xt(this,i)}),this.g.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(const r of i)i=jr(r),this.worldLandmarks.push(ho(i));xt(this,s)}),this.g.attachEmptyPacketListener("world_hand_landmarks",i=>{xt(this,i)}),this.g.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push;const o=[];for(const l of i){i=Rc(l);const c=[];for(const h of i.g())c.push({score:ze(h,2)??0,index:ci(h,1)??0??-1,categoryName:hn(Le(h,3))??""??"",displayName:hn(Le(h,4))??""??""});o.push(c)}a.call(r,...o),xt(this,s)}),this.g.attachEmptyPacketListener("handedness",i=>{xt(this,i)}),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};In.prototype.detectForVideo=In.prototype.G,In.prototype.detect=In.prototype.F,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=function(e,t){return ie(In,e,{baseOptions:{modelAssetPath:t}})},In.createFromModelBuffer=function(e,t){return ie(In,e,{baseOptions:{modelAssetBuffer:t}})},In.createFromOptions=function(e,t){return ie(In,e,t)},In.HAND_CONNECTIONS=Rf;var E2=Ei([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function n0(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function i0(e){try{if(!e.D)return e.h;e.D(e.h)}finally{Uc(e)}}function El(e,t){e=Bo(e),t.push(Ic(e))}var Ee=class extends Zn{constructor(e,t){super(new Ti(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ft(e=this.j=new t2,0,1,t=new Be),this.I=new gf,Ft(this.j,0,2,this.I),this.W=new _E,Ft(this.j,0,3,this.W),this.u=new Lc,Ft(this.j,0,4,this.u),this.O=new X1,Ft(this.j,0,5,this.O),this.A=new J1,Ft(this.j,0,6,this.A),this.M=new Q1,Ft(this.j,0,7,this.M),Lt(this.u,2,.5),Lt(this.u,3,.3),Lt(this.O,2,.5),Lt(this.A,2,.5),Lt(this.A,3,.3),Lt(this.M,2,.5),Lt(this.I,2,.5)}get baseOptions(){return ae(this.j,Be,1)}set baseOptions(e){Ft(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Lt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Lt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Lt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Lt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Lt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Lt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Lt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,n0(this),Ai(this,e,i),i0(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,n0(this),Hi(this,e,s,t),i0(this)}m(){var e=new Qn;De(e,"input_frames_image"),he(e,"pose_landmarks"),he(e,"pose_world_landmarks"),he(e,"face_landmarks"),he(e,"left_hand_landmarks"),he(e,"left_hand_world_landmarks"),he(e,"right_hand_landmarks"),he(e,"right_hand_world_landmarks");const t=new Jn,n=new Am;Kn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),function(s,r){if(r!=null)if(Array.isArray(r))_e(s,2,vc(r,0,Eo));else{if(!(typeof r=="string"||r instanceof Fi||Nd(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");bs(s,2,kd(r,!1),fr())}}(n,this.j.g());const i=new kn;Kn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Zd(i,8,Am,n),Ae(i,"IMAGE:input_frames_image"),ee(i,"POSE_LANDMARKS:pose_landmarks"),ee(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ee(i,"FACE_LANDMARKS:face_landmarks"),ee(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ee(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ee(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ee(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),ui(e,i),Dc(this,e),this.g.attachProtoListener("pose_landmarks",(s,r)=>{El(s,this.h.poseLandmarks),xt(this,r)}),this.g.attachEmptyPacketListener("pose_landmarks",s=>{xt(this,s)}),this.g.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.h.poseWorldLandmarks;s=jr(s),a.push(ho(s)),xt(this,r)}),this.g.attachEmptyPacketListener("pose_world_landmarks",s=>{xt(this,s)}),this.outputPoseSegmentationMasks&&(ee(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),da(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",(s,r)=>{this.h.poseSegmentationMasks=[pa(this,s,!0,!this.D)],xt(this,r)}),this.g.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.h.poseSegmentationMasks=[],xt(this,s)})),this.g.attachProtoListener("face_landmarks",(s,r)=>{El(s,this.h.faceLandmarks),xt(this,r)}),this.g.attachEmptyPacketListener("face_landmarks",s=>{xt(this,s)}),this.outputFaceBlendshapes&&(he(e,"extra_blendshapes"),ee(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Rc(s),a.push(Mf(s.g()??[]))),xt(this,r)}),this.g.attachEmptyPacketListener("extra_blendshapes",s=>{xt(this,s)})),this.g.attachProtoListener("left_hand_landmarks",(s,r)=>{El(s,this.h.leftHandLandmarks),xt(this,r)}),this.g.attachEmptyPacketListener("left_hand_landmarks",s=>{xt(this,s)}),this.g.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.h.leftHandWorldLandmarks;s=jr(s),a.push(ho(s)),xt(this,r)}),this.g.attachEmptyPacketListener("left_hand_world_landmarks",s=>{xt(this,s)}),this.g.attachProtoListener("right_hand_landmarks",(s,r)=>{El(s,this.h.rightHandLandmarks),xt(this,r)}),this.g.attachEmptyPacketListener("right_hand_landmarks",s=>{xt(this,s)}),this.g.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.h.rightHandWorldLandmarks;s=jr(s),a.push(ho(s)),xt(this,r)}),this.g.attachEmptyPacketListener("right_hand_world_landmarks",s=>{xt(this,s)}),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ee.prototype.detectForVideo=Ee.prototype.G,Ee.prototype.detect=Ee.prototype.F,Ee.prototype.setOptions=Ee.prototype.o,Ee.createFromModelPath=function(e,t){return ie(Ee,e,{baseOptions:{modelAssetPath:t}})},Ee.createFromModelBuffer=function(e,t){return ie(Ee,e,{baseOptions:{modelAssetBuffer:t}})},Ee.createFromOptions=function(e,t){return ie(Ee,e,t)},Ee.HAND_CONNECTIONS=Rf,Ee.POSE_CONNECTIONS=E2,Ee.FACE_LANDMARKS_LIPS=wf,Ee.FACE_LANDMARKS_LEFT_EYE=Ef,Ee.FACE_LANDMARKS_LEFT_EYEBROW=Tf,Ee.FACE_LANDMARKS_LEFT_IRIS=M2,Ee.FACE_LANDMARKS_RIGHT_EYE=Af,Ee.FACE_LANDMARKS_RIGHT_EYEBROW=Cf,Ee.FACE_LANDMARKS_RIGHT_IRIS=S2,Ee.FACE_LANDMARKS_FACE_OVAL=Pf,Ee.FACE_LANDMARKS_CONTOURS=b2,Ee.FACE_LANDMARKS_TESSELATION=w2;var ri=class extends Zn{constructor(e,t){super(new Ti(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ft(e=this.h=new e2,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return Ft(this.h,0,2,$u(e,ae(this.h,pf,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},Ai(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},Hi(this,e,n,t),this.j}m(){var e=new Qn;De(e,"input_image"),De(e,"norm_rect"),he(e,"classifications");const t=new Jn;zi(t,vE,this.h);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ae(n,"IMAGE:input_image"),Ae(n,"NORM_RECT:norm_rect"),ee(n,"CLASSIFICATIONS:classifications"),n.o(t),ui(e,n),this.g.attachProtoListener("classifications",(i,s)=>{this.j=wE(aE(i)),xt(this,s)}),this.g.attachEmptyPacketListener("classifications",i=>{xt(this,i)}),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ri.prototype.classifyForVideo=ri.prototype.ta,ri.prototype.classify=ri.prototype.sa,ri.prototype.setOptions=ri.prototype.o,ri.createFromModelPath=function(e,t){return ie(ri,e,{baseOptions:{modelAssetPath:t}})},ri.createFromModelBuffer=function(e,t){return ie(ri,e,{baseOptions:{modelAssetBuffer:t}})},ri.createFromOptions=function(e,t){return ie(ri,e,t)};var Vn=class extends Zn{constructor(e,t){super(new Ti(e,t),"image_in","norm_rect",!0),this.h=new n2,this.embeddings={embeddings:[]},Ft(e=this.h,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){var t=this.h,n=ae(this.h,Fm,2);return n=n?n.clone():new Fm,e.l2Normalize!==void 0?_e(n,1,wo(e.l2Normalize)):"l2Normalize"in e&&_e(n,1),e.quantize!==void 0?_e(n,2,wo(e.quantize)):"quantize"in e&&_e(n,2),Ft(t,0,2,n),this.l(e)}za(e,t){return Ai(this,e,t),this.embeddings}Aa(e,t,n){return Hi(this,e,n,t),this.embeddings}m(){var e=new Qn;De(e,"image_in"),De(e,"norm_rect"),he(e,"embeddings_out");const t=new Jn;zi(t,yE,this.h);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ae(n,"IMAGE:image_in"),Ae(n,"NORM_RECT:norm_rect"),ee(n,"EMBEDDINGS:embeddings_out"),n.o(t),ui(e,n),this.g.attachProtoListener("embeddings_out",(i,s)=>{i=cE(i),this.embeddings=function(r){return{embeddings:cs(r,lE,1).map(a=>{const o={headIndex:ci(a,3)??0??-1,headName:hn(Le(a,4))??""??""};var l=a.v;return Qg(l,0|l[Tt],Nm,Lh(a,1))!==void 0?(a=tr(a=ae(a,Nm,Lh(a,1),void 0),1,Ui,Qs()),o.floatEmbedding=a.slice()):(l=new Uint8Array(0),o.quantizedEmbedding=ae(a,oE,Lh(a,2),void 0)?.na()?.h()??l),o}),timestampMs:c2(Le(r,2,void 0,void 0,$l)??$g)}}(i),xt(this,s)}),this.g.attachEmptyPacketListener("embeddings_out",i=>{xt(this,i)}),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Vn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Hm(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Hm(Gm(e.quantizedEmbedding),Gm(t.quantizedEmbedding))}return e},Vn.prototype.embedForVideo=Vn.prototype.Aa,Vn.prototype.embed=Vn.prototype.za,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(e,t){return ie(Vn,e,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(e,t){return ie(Vn,e,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(e,t){return ie(Vn,e,t)};var Ju=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach(e=>{e.close()}),this.categoryMask?.close()}};function LE(e){const t=function(n){return cs(n,kn,1)}(e.ca()).filter(n=>(hn(Le(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ae(t[0],Jn,7)?.j()?.g()??new Map).forEach((n,i)=>{e.u[Number(i)]=hn(Le(n,1))??""})}function s0(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function r0(e){try{const t=new Ju(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Uc(e)}}Ju.prototype.close=Ju.prototype.close;var Rn=class extends Zn{constructor(e,t){super(new Ti(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new xf,this.A=new i2,Ft(this.h,0,3,this.A),Ft(e=this.h,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?_e(this.h,2,No(e.displayNamesLocale)):"displayNamesLocale"in e&&_e(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){LE(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,s0(this),Ai(this,e,i),r0(this)}La(e,t,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,s0(this),Hi(this,e,s,t),r0(this)}Da(){return this.u}m(){var e=new Qn;De(e,"image_in"),De(e,"norm_rect");const t=new Jn;zi(t,r2,this.h);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ae(n,"IMAGE:image_in"),Ae(n,"NORM_RECT:norm_rect"),n.o(t),ui(e,n),Dc(this,e),this.outputConfidenceMasks&&(he(e,"confidence_masks"),ee(n,"CONFIDENCE_MASKS:confidence_masks"),da(this,"confidence_masks"),this.g.aa("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>pa(this,r,!0,!this.j)),xt(this,s)}),this.g.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],xt(this,i)})),this.outputCategoryMask&&(he(e,"category_mask"),ee(n,"CATEGORY_MASK:category_mask"),da(this,"category_mask"),this.g.Z("category_mask",(i,s)=>{this.categoryMask=pa(this,i,!1,!this.j),xt(this,s)}),this.g.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,xt(this,i)})),he(e,"quality_scores"),ee(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,xt(this,s)}),this.g.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,xt(this,i)}),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Rn.prototype.getLabels=Rn.prototype.Da,Rn.prototype.segmentForVideo=Rn.prototype.La,Rn.prototype.segment=Rn.prototype.segment,Rn.prototype.setOptions=Rn.prototype.o,Rn.createFromModelPath=function(e,t){return ie(Rn,e,{baseOptions:{modelAssetPath:t}})},Rn.createFromModelBuffer=function(e,t){return ie(Rn,e,{baseOptions:{modelAssetBuffer:t}})},Rn.createFromOptions=function(e,t){return ie(Rn,e,t)};var Qu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach(e=>{e.close()}),this.categoryMask?.close()}};Qu.prototype.close=Qu.prototype.close;var Pi=class extends Zn{constructor(e,t){super(new Ti(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new xf,this.u=new i2,Ft(this.h,0,3,this.u),Ft(e=this.h,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new a2,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Nh;bs(r,3,wo(!0),!1),bs(r,1,io(t.keypoint.x),0),bs(r,2,io(t.keypoint.y),0),lo(i,1,qu,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const o=new ME;for(r of t.scribble)bs(t=new Nh,3,wo(!0),!1),bs(t,1,io(r.x),0),bs(t,2,io(r.y),0),Zd(o,1,Nh,t);lo(i,2,qu,o)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),Ai(this,e,s);t:{try{const o=new Qu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var a=o;break t}this.j(o)}finally{Uc(this)}a=void 0}return a}m(){var e=new Qn;De(e,"image_in"),De(e,"roi_in"),De(e,"norm_rect_in");const t=new Jn;zi(t,r2,this.h);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Ae(n,"IMAGE:image_in"),Ae(n,"ROI:roi_in"),Ae(n,"NORM_RECT:norm_rect_in"),n.o(t),ui(e,n),Dc(this,e),this.outputConfidenceMasks&&(he(e,"confidence_masks"),ee(n,"CONFIDENCE_MASKS:confidence_masks"),da(this,"confidence_masks"),this.g.aa("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>pa(this,r,!0,!this.j)),xt(this,s)}),this.g.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],xt(this,i)})),this.outputCategoryMask&&(he(e,"category_mask"),ee(n,"CATEGORY_MASK:category_mask"),da(this,"category_mask"),this.g.Z("category_mask",(i,s)=>{this.categoryMask=pa(this,i,!1,!this.j),xt(this,s)}),this.g.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,xt(this,i)})),he(e,"quality_scores"),ee(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,xt(this,s)}),this.g.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,xt(this,i)}),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Pi.prototype.segment=Pi.prototype.segment,Pi.prototype.setOptions=Pi.prototype.o,Pi.createFromModelPath=function(e,t){return ie(Pi,e,{baseOptions:{modelAssetPath:t}})},Pi.createFromModelBuffer=function(e,t){return ie(Pi,e,{baseOptions:{modelAssetBuffer:t}})},Pi.createFromOptions=function(e,t){return ie(Pi,e,t)};var ai=class extends Zn{constructor(e,t){super(new Ti(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ft(e=this.h=new o2,0,1,t=new Be)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?_e(this.h,2,No(e.displayNamesLocale)):"displayNamesLocale"in e&&_e(this.h,2),e.maxResults!==void 0?hs(this.h,3,e.maxResults):"maxResults"in e&&_e(this.h,3),e.scoreThreshold!==void 0?Lt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&_e(this.h,4),e.categoryAllowlist!==void 0?Kl(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&_e(this.h,5),e.categoryDenylist!==void 0?Kl(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&_e(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},Ai(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Hi(this,e,n,t),this.j}m(){var e=new Qn;De(e,"input_frame_gpu"),De(e,"norm_rect"),he(e,"detections");const t=new Jn;zi(t,SE,this.h);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ae(n,"IMAGE:input_frame_gpu"),Ae(n,"NORM_RECT:norm_rect"),ee(n,"DETECTIONS:detections"),n.o(t),ui(e,n),this.g.attachProtoVectorListener("detections",(i,s)=>{for(const r of i)i=B1(r),this.j.detections.push(h2(i));xt(this,s)}),this.g.attachEmptyPacketListener("detections",i=>{xt(this,i)}),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ai.prototype.detectForVideo=ai.prototype.G,ai.prototype.detect=ai.prototype.F,ai.prototype.setOptions=ai.prototype.o,ai.createFromModelPath=async function(e,t){return ie(ai,e,{baseOptions:{modelAssetPath:t}})},ai.createFromModelBuffer=function(e,t){return ie(ai,e,{baseOptions:{modelAssetBuffer:t}})},ai.createFromOptions=function(e,t){return ie(ai,e,t)};var td=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(e=>{e.close()})}};function a0(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function o0(e){try{const t=new td(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{Uc(e)}}td.prototype.close=td.prototype.close;var Wn=class extends Zn{constructor(e,t){super(new Ti(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ft(e=this.h=new l2,0,1,t=new Be),this.A=new Q1,Ft(this.h,0,3,this.A),this.j=new J1,Ft(this.h,0,2,this.j),hs(this.j,4,1),Lt(this.j,2,.5),Lt(this.A,2,.5),Lt(this.h,4,.5)}get baseOptions(){return ae(this.h,Be,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"numPoses"in e&&hs(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Lt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Lt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,a0(this),Ai(this,e,i),o0(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,a0(this),Hi(this,e,s,t),o0(this)}m(){var e=new Qn;De(e,"image_in"),De(e,"norm_rect"),he(e,"normalized_landmarks"),he(e,"world_landmarks"),he(e,"segmentation_masks");const t=new Jn;zi(t,bE,this.h);const n=new kn;Kn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ae(n,"IMAGE:image_in"),Ae(n,"NORM_RECT:norm_rect"),ee(n,"NORM_LANDMARKS:normalized_landmarks"),ee(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),ui(e,n),Dc(this,e),this.g.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(const r of i)i=Bo(r),this.landmarks.push(Ic(i));xt(this,s)}),this.g.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],xt(this,i)}),this.g.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(const r of i)i=jr(r),this.worldLandmarks.push(ho(i));xt(this,s)}),this.g.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],xt(this,i)}),this.outputSegmentationMasks&&(ee(n,"SEGMENTATION_MASK:segmentation_masks"),da(this,"segmentation_masks"),this.g.aa("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>pa(this,r,!0,!this.u)),xt(this,s)}),this.g.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Wn.prototype.detectForVideo=Wn.prototype.G,Wn.prototype.detect=Wn.prototype.F,Wn.prototype.setOptions=Wn.prototype.o,Wn.createFromModelPath=function(e,t){return ie(Wn,e,{baseOptions:{modelAssetPath:t}})},Wn.createFromModelBuffer=function(e,t){return ie(Wn,e,{baseOptions:{modelAssetBuffer:t}})},Wn.createFromOptions=function(e,t){return ie(Wn,e,t)},Wn.POSE_CONNECTIONS=E2;const l0=[{mcp:5,pip:6,dip:7,tip:8},{mcp:9,pip:10,dip:11,tip:12},{mcp:13,pip:14,dip:15,tip:16},{mcp:17,pip:18,dip:19,tip:20}],kh={straight:.35,curled:2.9},Bh={straight:.25,curled:1.5},IE=300,ed=e=>e<0?0:e>1?1:e,c0=(e,t,n)=>{const i=ed((n-e)/(t-e));return i*i*(3-2*i)},nd=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:(e.z||0)-(t.z||0)}),T2=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,id=e=>Math.sqrt(T2(e,e)),Qa=(e,t)=>id(nd(e,t));function to(e,t,n){const i=nd(t,e),s=nd(n,t),r=id(i),a=id(s);return r<1e-9||a<1e-9?0:Math.acos(Math.max(-1,Math.min(1,T2(i,s)/(r*a))))}function DE(e,t,n){if(Array.isArray(t)&&t.length===21)return t;const i=Number.isFinite(n)&&n>0?n:4/3;return e.map(s=>({x:s.x*i,y:s.y,z:(s.z||0)*i*.6}))}function A2(e,t){return e==="pinch"?"捏合":e==="fist"?"握拳":e==="open5"?"五指张开":e==="four"?"四指":e==="fingers"?`${t} 指`:"手势"}function UE(e,t,n=4/3,i=""){if(!Array.isArray(e)||e.length<21)return null;const s=e,r=DE(s,t,n),a=Math.max(Qa(r[0],r[9]),1e-6),o=[0,0,0,0,0];o[0]=ed((to(r[1],r[2],r[3])+to(r[2],r[3],r[4])-Bh.straight)/(Bh.curled-Bh.straight));for(let A=0;A<l0.length;A+=1){const{mcp:b,pip:E,dip:R,tip:z}=l0[A],v=.5*to(r[0],r[b],r[E])+to(r[b],r[E],r[R])+to(r[E],r[R],r[z]);o[A+1]=ed((v-kh.straight)/(kh.curled-kh.straight))}const l=Qa(r[4],r[5])/a,c=Qa(r[4],r[9])/a,h=c0(.3,.62,Math.min(l,c*1.15))*(1-.45*c0(.55,1,o[0])),u=[8,12,16,20].map(A=>Qa(r[4],r[A])/a),d=[0,5,9,13,17].reduce((A,b)=>(A.x+=r[b].x/5,A.y+=r[b].y/5,A.z+=(r[b].z||0)/5,A),{x:0,y:0,z:0}),p=[8,12,16,20].map(A=>Qa(r[A],d)/a),g=[0,5,9,13,17].reduce((A,b)=>(A.x+=s[b].x/5,A.y+=s[b].y/5,A),{x:0,y:0}),_=Math.max(1e-5,Math.hypot((s[9].x-s[0].x)*n,s[9].y-s[0].y)),m=o.slice(1).map(A=>A<.48),f=m.filter(Boolean).length,y=h>.5,x=u[0]<.34&&f>=2;let M="other";return x?M="pinch":f===0?M="fist":f===4?M=y?"open5":"four":M="fingers",{landmarks:s,handedness:i,curl:o,thumbOut:h,tipGap:u,tipPalm:p,extended:m,thumbExtended:y,nonThumbCount:f,pinching:x,open:f===4,fist:f===0&&!x,thumbOpen:y,pose:M,label:A2(M,f),center:g,screenX:1-g.x,screenY:g.y,scale:_,rawCurl:[...o]}}function NE(e){const t=e.extended.filter(Boolean).length,n=(e.curl[1]+e.curl[2]+e.curl[3]+e.curl[4])/4,i=!e.pinching&&t===0&&n>.5&&Math.max(...e.tipPalm)<1.05,s=t===4;let r="other";return e.pinching?r="pinch":i?r="fist":s?r=e.thumbExtended?"open5":"four":t>0&&(r="fingers"),{handedness:e.handedness,curl:e.curl,thumbOut:e.thumbOut,tipGap:e.tipGap,tipPalm:e.tipPalm,extended:e.extended,thumbExtended:e.thumbExtended,nonThumbCount:t,pinching:e.pinching,open:s,fist:i,thumbOpen:e.thumbExtended,pose:r,label:A2(r,t),center:e.center,screenX:1-e.center.x,screenY:e.center.y,scale:e.scale}}class FE{constructor(){this.tracks=[],this.nextId=1}reset(){this.tracks=[]}update(t=[],n=[],i=[],s=performance.now(),r=4/3){const a=[];for(let c=0;c<t.length;c+=1){const h=i?.[c]?.[0]?.categoryName||"",u=UE(t[c],n?.[c],r,h);u&&a.push(u)}const o=new Set,l=[];for(const c of a){let h=null,u=1/0;for(const p of this.tracks){if(o.has(p))continue;const g=Math.hypot(p.center.x-c.center.x,p.center.y-c.center.y),_=p.handedness&&c.handedness&&p.handedness!==c.handedness?.08:0,m=g+_;m<u&&(u=m,h=p)}if(!h||u>.3)h={id:this.nextId++,handedness:c.handedness,center:{...c.center},scale:c.scale,curl:[...c.curl],thumbOut:c.thumbOut,tipGap:[...c.tipGap],tipPalm:[...c.tipPalm],extended:[...c.extended],thumbExtended:c.thumbExtended,pinching:c.pinching,lastSeen:s},this.tracks.push(h);else{h.handedness=c.handedness||h.handedness,h.center.x+=(c.center.x-h.center.x)*.5,h.center.y+=(c.center.y-h.center.y)*.5,h.scale+=(c.scale-h.scale)*.35;for(let g=0;g<5;g+=1)h.curl[g]+=(c.curl[g]-h.curl[g])*.42;h.thumbOut+=(c.thumbOut-h.thumbOut)*.4;for(let g=0;g<4;g+=1)h.tipGap[g]+=(c.tipGap[g]-h.tipGap[g])*.4,h.tipPalm[g]+=(c.tipPalm[g]-h.tipPalm[g])*.4;h.lastSeen=s}o.add(h);for(let p=0;p<4;p+=1){const g=h.extended[p],_=h.curl[p+1];h.extended[p]=_<.42?!0:_>.62?!1:g}h.thumbOut>.55?h.thumbExtended=!0:h.thumbOut<.38&&(h.thumbExtended=!1);const d=h.extended.filter(Boolean).length;d>=2&&h.tipGap[0]<.3?h.pinching=!0:(d<2||h.tipGap[0]>.42)&&(h.pinching=!1),l.push(NE(h))}return this.tracks=this.tracks.filter(c=>s-c.lastSeen<=IE),l.sort((c,h)=>c.center.x-h.center.x),BE(l)}}function kE(){return{signature:"none",label:"未检测到手",target:0,hands:[],handCount:0,primary:null,openHand:null,hasOpen:!1,pinching:!1}}function BE(e=[]){if(!e.length)return kE();const t=e.length,n=e.find(r=>r.pinching);if(n)return{signature:"pinch",label:"捏合",target:0,hands:e,handCount:t,primary:n,openHand:null,hasOpen:!1,pinching:!0};if(t>=2&&e.every(r=>r.fist))return{signature:"twoFists",label:"双手握拳",target:0,hands:e,handCount:t,primary:e[0],openHand:null,hasOpen:!1,pinching:!1};if(t===1){const r=e[0];let a="other",o=0;return r.fist?a="fist":r.pose==="open5"?(a="open1",o=5):r.pose==="four"?(a="f4",o=4):r.nonThumbCount>=1&&r.nonThumbCount<=3&&(a=`f${r.nonThumbCount}`,o=r.nonThumbCount),{signature:a,label:r.label,target:o,hands:e,handCount:t,primary:r,openHand:r.open?r:null,hasOpen:r.open,pinching:!1}}const i=e.filter(r=>r.open),s=[...i].sort((r,a)=>a.scale-r.scale)[0]||null;if(i.length>=2){const r=i.find(o=>o.thumbOut>.62),a=r?i.find(o=>o!==r&&o.thumbOut<.5):null;return r&&a?{signature:"combo4",label:"双手 · 张开 + 4 指",target:9,hands:e,handCount:t,primary:r,openHand:r,hasOpen:!0,pinching:!1}:{signature:"open2",label:"双手张开",target:0,hands:e,handCount:t,primary:s,openHand:s,hasOpen:!0,pinching:!1}}if(i.length===1){const r=i[0],a=e.find(o=>o!==r&&o.nonThumbCount>=1&&o.nonThumbCount<=3);return a?{signature:`combo${a.nonThumbCount}`,label:`双手 · 张开 + ${a.nonThumbCount} 指`,target:5+a.nonThumbCount,hands:e,handCount:t,primary:r,openHand:r,hasOpen:!0,pinching:!1}:{signature:"other2",label:"双手手势",target:0,hands:e,handCount:t,primary:r,openHand:r,hasOpen:!0,pinching:!1}}return{signature:"other2",label:"双手手势",target:0,hands:e,handCount:t,primary:s||e[0],openHand:s,hasOpen:!!s,pinching:!1}}const h0={tree:{label:"圣诞树",hint:"张开手掌左右移动 · 握拳后再张开"},galaxy:{label:"星河",hint:"单手 1–5 指 · 双手张开＋1–4 指 · 第9段四指收拇指 · 双拳聚拢"},memory:{label:"回忆",hint:"移动手掌 · 靠近/远离缩放 · 捏合看图 · 握拳返回"},other:{label:"—",hint:"进入圣诞树后启用"}};class OE{constructor(t){this.video=t.video,this.hud=t.hud,this.poseEl=t.poseEl,this.statusEl=t.statusEl,this.modeEl=t.modeEl,this.hintEl=t.hintEl,this.handsEl=t.handsEl,this.getScene=t.getScene,this.getMemory=t.getMemory,this.openMemoryByIndex=t.openMemoryByIndex,this.isBlocked=t.isBlocked||(()=>!1),this.onError=t.onError||(()=>{}),this.enabled=!1,this.starting=!1,this.failed=!1,this.stream=null,this.landmarker=null,this.fileset=null,this.delegate=null,this.rebuilding=!1,this.detectErrors=0,this.raf=0,this.lastVideoTime=-1,this.lastDetectAt=0,this.lastResults=null,this.hideErrorTimer=0,this.handStabilizer=new FE,this.lastAnalysis=null,this.lastHandSeenAt=0,this.lastTwoHandAt=0,this.lastHandCount=null,this.mode="",this.poseKey="none",this.poseSince=0,this.actionLockUntil=0,this.fistArmed=!1,this.fistArmedAt=0,this.galaxyOpenEligible=!1,this.galaxyCooldownUntil=0,this.palmSmooth=null,this.lastPalm=null,this.memorySmooth=null,this.memoryLast=null,this.memoryBaseScale=null,this.pinchStart=0,this.pinchReleaseAt=0,this.pinchActive=!1,this.wasBlocked=!1,this.boundLoop=this.loop.bind(this)}setHudOpen(t){this.hud?.classList.toggle("open",t),this.hud?.setAttribute("aria-hidden",t?"false":"true")}setStatus(t){this.statusEl&&(this.statusEl.textContent=t)}setPose(t){this.poseEl&&(this.poseEl.textContent=t)}setHands(t){this.lastHandCount=t,this.handsEl&&(this.handsEl.textContent=`${t} 手`,this.handsEl.classList.toggle("two",t>=2),this.handsEl.classList.toggle("none",t===0))}setModeUI(t){const n=h0[t]||h0.other;this.modeEl&&(this.modeEl.textContent=n.label),this.hintEl&&(this.hintEl.textContent=n.hint)}async createLandmarker(t){const n="./".replace(/\/?$/,"/");return this.fileset||(this.fileset=await Vr.forVisionTasks(`${n}mediapipe`)),In.createFromOptions(this.fileset,{baseOptions:{modelAssetPath:`${n}models/hand_landmarker.task`,delegate:t},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.38,minHandPresenceConfidence:.35,minTrackingConfidence:.35})}async ensureLandmarker(t=!1){if(this.landmarker)return this.landmarker;if(!t)try{return this.landmarker=await this.createLandmarker("GPU"),this.delegate="GPU",this.landmarker}catch{this.setStatus("GPU 不可用，改用 CPU 识别…")}return this.landmarker=await this.createLandmarker("CPU"),this.delegate="CPU",this.landmarker}async fallbackToCpu(){if(!(this.delegate!=="GPU"||this.rebuilding)){this.rebuilding=!0,this.setStatus("GPU 识别中断，正在切换 CPU…");try{if(this.landmarker?.close(),this.landmarker=null,await this.ensureLandmarker(!0),!this.enabled){this.landmarker?.close(),this.landmarker=null;return}this.detectErrors=0,this.setStatus("识别中 · 已切换 CPU，手掌放在画面内")}catch{this.setStatus("识别中断，请关闭手势后重新开启")}finally{this.rebuilding=!1}}}async start(){if(!(this.enabled||this.starting)){this.starting=!0,this.enabled=!0,this.failed=!1,window.clearTimeout(this.hideErrorTimer),this.hud?.classList.remove("error"),this.setHudOpen(!0),this.setPose("等待手掌进入画面"),this.setHands(0),this.setStatus("正在打开摄像头…");try{if(!navigator.mediaDevices?.getUserMedia)throw new Error("当前浏览器不支持摄像头");const t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30,max:60}}});if(!this.enabled){t.getTracks().forEach(n=>n.stop());return}if(this.stream=t,this.video.srcObject=t,this.video.muted=!0,await this.video.play(),this.setStatus("正在加载手势模型…"),await this.ensureLandmarker(),!this.enabled){this.stop();return}this.starting=!1,this.lastVideoTime=-1,this.lastDetectAt=0,this.detectErrors=0,this.setStatus(`识别中 · ${this.delegate==="GPU"?"GPU":"CPU"} · 将手掌放入画面`),this.raf=requestAnimationFrame(this.boundLoop)}catch(t){this.starting=!1,this.fail(t)}}}fail(t){this.enabled=!1,this.starting=!1,this.failed=!0,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.stream&&(this.stream.getTracks().forEach(i=>i.stop()),this.stream=null),this.video&&(this.video.srcObject=null),this.handStabilizer.reset(),this.lastAnalysis=null,this.lastHandSeenAt=0,this.lastTwoHandAt=0,this.setHands(0),this.hud?.classList.add("open","error"),this.hud?.setAttribute("aria-hidden","false"),this.setModeUI("other"),this.setPose("摄像头不可用");const n=t?.name==="NotAllowedError"?"摄像头权限被拒绝，请在浏览器设置中允许后重新开启":t?.name==="NotFoundError"?"没有找到可用摄像头":t?.message||"摄像头或手势模型启动失败";this.setStatus(n),this.onError(n),this.hideErrorTimer=window.setTimeout(()=>{this.enabled||this.setHudOpen(!1)},9e3)}stop(){this.enabled=!1,this.starting=!1,this.failed=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.video&&(this.video.srcObject=null),this.landmarker&&(this.landmarker.close(),this.landmarker=null),this.delegate=null,this.rebuilding=!1,this.detectErrors=0,this.handStabilizer.reset(),this.lastAnalysis=null,this.lastHandSeenAt=0,this.lastTwoHandAt=0,this.setHands(0),window.clearTimeout(this.hideErrorTimer),this.hud?.classList.remove("error"),this.setHudOpen(!1),this.setPose("等待手掌进入画面"),this.setStatus("摄像头未开启"),this.setModeUI("other"),this.resetModeState("")}loop(t){if(this.enabled&&(this.raf=requestAnimationFrame(this.boundLoop),!(!this.landmarker||this.rebuilding)&&!(!this.video||this.video.readyState<2||this.video.videoWidth===0)&&this.video.currentTime!==this.lastVideoTime)){this.lastVideoTime=this.video.currentTime;try{const n=this.landmarker.detectForVideo(this.video,t);this.detectErrors=0,this.handleResults(n,t)}catch{this.detectErrors+=1,this.delegate==="GPU"&&this.detectErrors>=3?this.fallbackToCpu():this.setStatus("识别暂时中断，正在重试…")}}}resolveMode(){const t=this.getMemory?.(),n=this.getScene?.();return t?.opened?"memory":n?.phase==="scatter"?"galaxy":n?.phase==="tree"||n?.phase==="build"?"tree":"other"}resetModeState(t){this.palmSmooth=null,this.lastPalm=null,this.memorySmooth=null,this.memoryLast=null,this.memoryBaseScale=null,this.pinchStart=0,this.pinchReleaseAt=0,this.pinchActive=!1,this.fistArmed=!1,this.fistArmedAt=0,(t==="galaxy"||t==="")&&(this.galaxyOpenEligible=!1,this.galaxyCooldownUntil=performance.now()+750),t==="memory"&&(this.pinchActive=!1)}handleModeChange(t,n){t!==this.mode&&(this.mode=t,this.setModeUI(t),this.resetModeState(t),this.poseKey="none",this.poseSince=n,t==="memory"?this.setStatus("掌心移动 · 捏合查看照片 · 握拳返回"):t==="galaxy"?this.setStatus("已进入星河 · 请先改变手势再选择"):t==="tree"?this.setStatus("识别中 · 手掌放在画面内"):this.setStatus("等待进入圣诞树"))}resetMotionState(){this.palmSmooth=null,this.lastPalm=null,this.memorySmooth=null,this.memoryLast=null}handleResults(t,n){const i=this.video?.videoWidth&&this.video?.videoHeight?this.video.videoWidth/this.video.videoHeight:1.3333333333333333,s=this.handStabilizer.update(t?.landmarks||[],t?.worldLandmarks||[],t?.handednesses||[],n,i);this.lastResults=s;const r=this.resolveMode(),a=r!==this.mode;this.handleModeChange(r,n),s.handCount>0&&(this.lastAnalysis=s,this.lastHandSeenAt=n,s.handCount>=2&&(this.lastTwoHandAt=n));const o=s.handCount===0;if(o&&this.lastHandSeenAt>0&&n-this.lastHandSeenAt<450){this.setPose("追踪短暂中断"),this.setStatus("短暂未检测到手 · 保持手势"),this.resetMotionState(),this.setHands(0);return}if(o){const p=this.getMemory?.();p?.opened&&this.pinchActive&&(p.gestureClosePhoto?.(),this.pinchActive=!1,this.pinchReleaseAt=0,this.setStatus("手离开画面 · 已关闭照片")),this.lastAnalysis=null,this.lastTwoHandAt=0,this.poseKey="none",this.poseSince=n,this.resetMotionState(),this.setPose("未检测到手"),this.setStatus("未检测到手 · 请把手掌放进画面"),this.setHands(0);return}if(s.handCount===1&&this.lastTwoHandAt>0&&n-this.lastTwoHandAt<350){this.setPose("追踪短暂中断"),this.setStatus("短暂丢失一只手 · 请让双手都在画面内"),this.resetMotionState(),this.setHands(1);return}const h=this.lastHandCount;if(this.setHands(s.handCount),this.setPose(s.label),s.handCount!==h?r==="galaxy"&&s.handCount===1?this.setStatus("检测到 1 只手 · 第 6–9 段请双手同时入镜"):s.handCount===2?this.setStatus("检测到 2 只手"):s.handCount===1&&this.setStatus("检测到 1 只手"):a&&r==="galaxy"&&s.handCount===1&&this.setStatus("检测到 1 只手 · 第 6–9 段请双手同时入镜"),!!this.isBlocked?.()){this.wasBlocked=!0,this.setStatus("界面浮层打开，手势暂时停用"),this.poseKey="none",this.poseSince=n,this.resetMotionState(),this.fistArmed=!1,this.fistArmedAt=0,this.pinchStart=0,this.pinchReleaseAt=0;return}this.wasBlocked&&(this.wasBlocked=!1,this.setStatus(r==="memory"?"掌心移动 · 捏合查看照片 · 握拳返回":"识别中 · 手势已恢复")),s.signature!==this.poseKey&&(this.poseKey=s.signature,this.poseSince=n);const d=n-this.poseSince;r==="tree"?this.handleTree(s,d,n):r==="galaxy"?this.handleGalaxy(s,d,n):r==="memory"&&this.handleMemory(s,d,n)}handleTree(t,n,i){const s=this.getScene?.();if(!s||s.phase!=="tree"||s.buildProgress<1)return;if(s.layoutTransition){this.setStatus("正在就位，稍候即可用手势操控"),this.palmSmooth=null,this.lastPalm=null;return}t.signature==="fist"&&n>=220&&(this.fistArmed||(this.fistArmed=!0,this.fistArmedAt=i),i-this.fistArmedAt>2600&&(this.fistArmed=!1));const r=!!t.openHand;if(this.fistArmed&&r&&n>=180){if(i>this.actionLockUntil){this.fistArmed=!1,this.actionLockUntil=i+1300,this.palmSmooth=null,this.lastPalm=null,s.scatter(),this.setStatus("握拳后张开 · 正在散开成星河");return}this.fistArmed=!1}this.fistArmed&&i-this.fistArmedAt>2600&&(this.fistArmed=!1);const a=t.openHand;if(a)if(!this.palmSmooth)this.palmSmooth={x:a.screenX,y:a.screenY},this.lastPalm={...this.palmSmooth};else{this.palmSmooth.x+=(a.screenX-this.palmSmooth.x)*.34,this.palmSmooth.y+=(a.screenY-this.palmSmooth.y)*.34;const o=this.palmSmooth.x-this.lastPalm.x;Math.abs(o)>.0035&&s.rotateByGesture(o),this.lastPalm.x=this.palmSmooth.x,this.lastPalm.y=this.palmSmooth.y}else this.palmSmooth=null,this.lastPalm=null}handleGalaxy(t,n,i){const s=this.getScene?.();if(!s||s.phase!=="scatter")return;if(t.signature==="twoFists"&&n>=700&&i>this.actionLockUntil){this.actionLockUntil=i+2200,this.setStatus("双手握拳 · 正在聚拢圣诞树"),s.gather();return}if(!["open1","open2","none"].includes(t.signature)&&n>=240&&(this.galaxyOpenEligible=!0),i<this.galaxyCooldownUntil)return;const a=t.target;if(!a||a===5&&!this.galaxyOpenEligible||n<560||i<this.actionLockUntil)return;this.openMemoryByIndex?.(a-1)?(this.actionLockUntil=i+2200,this.setStatus(`第 ${a} 段回忆 · 正在进入`),this.setModeUI("memory")):this.setStatus("暂时无法打开这段回忆")}handleMemory(t,n,i){const s=this.getMemory?.();if(!s?.opened)return;if(s.importOpen){this.setStatus("界面浮层打开，手势暂时停用"),this.memorySmooth=null,this.memoryLast=null;return}const r=!!t.pinching;if(r?(this.pinchReleaseAt=0,this.pinchStart||(this.pinchStart=i),!this.pinchActive&&i-this.pinchStart>=120&&!s.photoOpen&&s.gestureOpenNextPhoto?.()&&(this.pinchActive=!0,this.setStatus("已打开照片 · 松开手指关闭"))):(this.pinchStart=0,this.pinchActive&&(this.pinchReleaseAt||(this.pinchReleaseAt=i),i-this.pinchReleaseAt>=100&&(s.gestureClosePhoto?.(),this.pinchActive=!1,this.pinchReleaseAt=0,this.setStatus("照片已关闭 · 再次捏合查看下一张")))),!r&&!this.pinchActive&&t.hands?.some(a=>a.fist)&&n>=650&&i>this.actionLockUntil){this.actionLockUntil=i+1200,this.pinchActive=!1,this.setStatus("握拳 · 正在返回星河"),s.gestureClose?.(),this.memorySmooth=null,this.memoryLast=null;return}if(t.openHand&&!r&&!s.photoOpen){const a=t.openHand;if(!this.memorySmooth)this.memorySmooth={x:a.screenX,y:a.screenY,scale:a.scale},this.memoryLast={...this.memorySmooth},this.memoryBaseScale||(this.memoryBaseScale=a.scale);else{this.memorySmooth.x+=(a.screenX-this.memorySmooth.x)*.32,this.memorySmooth.y+=(a.screenY-this.memorySmooth.y)*.32,this.memorySmooth.scale+=(a.scale-this.memorySmooth.scale)*.28;const o=this.memorySmooth.x-this.memoryLast.x,l=this.memorySmooth.y-this.memoryLast.y;(Math.abs(o)>.0025||Math.abs(l)>.0025)&&s.gesturePan?.(o,l),this.memoryBaseScale||(this.memoryBaseScale=this.memorySmooth.scale);const c=this.memorySmooth.scale/this.memoryBaseScale;Math.abs(c-1)>.035&&s.gestureZoom?.(c),this.memoryLast.x=this.memorySmooth.x,this.memoryLast.y=this.memorySmooth.y}}else this.memorySmooth=null,this.memoryLast=null}}const Nc="Skye06314",Fc="golden-christmas-tree",Lf="shares",zE=`https://${Nc.toLowerCase()}.github.io/${Fc}/`,GE=`https://raw.githubusercontent.com/${Nc}/${Fc}/${Lf}/shares/`,HE=`https://cdn.jsdelivr.net/gh/${Nc}/${Fc}@${Lf}/shares/`,VE=60*1024*1024,C2=[71,88,67,83,49],sd=18,WE=/^[a-f0-9]{24}$/,XE=/^[A-Za-z0-9_-]{43}$/;function YE(e=location.hostname){return e==="127.0.0.1"||e==="localhost"||e==="::1"}function qE(e=location.hash){const t=String(e||"").replace(/^#/,""),n=new URLSearchParams(t),i=n.get("share"),s=n.get("key");return!i&&!s?null:!i||!s||!WE.test(i)||!XE.test(s)?{invalid:!0}:{id:i,key:s}}function $E(){return[...crypto.getRandomValues(new Uint8Array(12))].map(t=>t.toString(16).padStart(2,"0")).join("")}function jE(){return zb(crypto.getRandomValues(new Uint8Array(32)))}function KE(e,t){return`${zE}#share=${e}&key=${t}`}function ZE(e){return`${GE}${e}.bin`}async function P2(e){const t=Gb(e);if(t.length!==32)throw new Error("分享密钥无效");return crypto.subtle.importKey("raw",t,{name:"AES-GCM"},!1,["encrypt","decrypt"])}async function JE(e){if(typeof CompressionStream!="function")return null;const t=new Blob([e]).stream().pipeThrough(new CompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}async function QE(e){const t=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}function R2(e){if(!e||typeof e!="object"||e.version!==1)throw new Error("分享内容格式无效");return e}async function tT(e,t){const n=new TextEncoder().encode(JSON.stringify(R2(e))),i=await JE(n),s=!!i,r=s?i:n,a=crypto.getRandomValues(new Uint8Array(12)),o=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:a},await P2(t),r)),l=new Uint8Array(sd+o.length);return l.set(C2,0),l[5]=s?1:0,l.set(a,6),l.set(o,sd),l}async function eT(e,t){const n=e instanceof Uint8Array?e:new Uint8Array(e);if(n.length<sd||C2.some((o,l)=>n[l]!==o))throw new Error("分享内容格式无效");const i=n[5];if(i!==0&&i!==1)throw new Error("分享内容版本不受支持");const s=n.slice(6,18),r=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:s},await P2(t),n.slice(18))),a=i===1&&typeof DecompressionStream=="function"?await QE(r):r;return R2(JSON.parse(new TextDecoder().decode(a)))}async function nT(e,t){const n=[{url:`${HE}${e}.bin`},{url:`https://api.github.com/repos/${Nc}/${Fc}/contents/shares/${e}.bin?ref=${Lf}`,headers:{Accept:"application/vnd.github.raw"}},{url:ZE(e)}];let i=null,s=!1;for(const a of n){const o=new AbortController,l=window.setTimeout(()=>o.abort(),16e3);try{const c=await fetch(a.url,{cache:"no-store",headers:a.headers,signal:o.signal});if(window.clearTimeout(l),c.ok){i=c;break}}catch{s=!0}finally{window.clearTimeout(l)}}if(!i)throw s?new Error("暂时无法读取分享内容，请检查网络后重试"):new Error("分享链接不存在或已失效");let r;try{r=await i.arrayBuffer()}catch{throw new Error("读取分享内容中断，请检查网络后重试")}try{return await eT(r,t)}catch{throw new Error("分享链接无效或密钥不匹配")}}async function iT(){const e=qE();if(e?.invalid)return{kind:"locked",message:"分享链接不完整或已损坏，请重新打开作者分享的链接或扫描海报二维码。"};if(e)try{return{kind:"shared",snapshot:await nT(e.id,e.key),share:e}}catch(t){return{kind:"locked",message:t.message||"无法读取分享内容"}}return YE()?{kind:"owner"}:{kind:"locked",message:"访问需要分享权限。请使用作者分享的链接，或扫描海报上的二维码打开。"}}async function sT({settings:e,musicLibrary:t,memoryGallery:n}){return{version:1,createdAt:new Date().toISOString(),settings:{...e,gestureEnabled:!1},music:await t.exportSnapshot(),memory:n?.exportSnapshot?.()??null}}const rT=/^#[0-9a-f]{6}$/i,u0=(e,t)=>typeof e=="string"?e.slice(0,t):null,d0=(e,t,n)=>typeof e=="number"&&Number.isFinite(e)?Math.max(t,Math.min(n,e)):null;function aT(e,t){if(!t||typeof t!="object")return e;const n={themeId:24,lightsMode:24,backgroundMode:24,fireworkMode:24,musicTrack:80};for(const[r,a]of Object.entries(n)){const o=u0(t[r],a);o&&(e[r]=o)}for(const[r,a]of Object.entries({mainTitle:120,subTitle:120,fireworkText:800})){const o=u0(t[r],a);o!==null&&(e[r]=o)}for(const r of["customMain","backgroundColor","fireworkColor"])typeof t[r]=="string"&&rT.test(t[r])&&(e[r]=t[r]);for(const r of["hideIntroText","hideMainTitle","hideSubTitle","muted"])typeof t[r]=="boolean"&&(e[r]=t[r]);const i=d0(t.snow,0,100);i!==null&&(e.snow=i);const s=d0(t.volume,0,100);return s!==null&&(e.volume=s),e.gestureEnabled=!1,e}async function oT(e,t=jE()){const n=$E(),i=await tT(e,t);if(i.byteLength>VE)throw new Error("分享内容过大，请减少上传音乐或回忆图片后再试");let s;try{s=await fetch("/api/share/publish",{method:"POST",headers:{"Content-Type":"application/octet-stream","x-share-id":n,"x-christmas-publish":"1"},body:i})}catch{throw new Error("发布服务不可用，请通过本地编辑页启动分享")}let r=null;try{r=await s.json()}catch{}if(!s.ok||!r?.ok)throw new Error(r?.error||"分享发布失败，请稍后重试");return{id:n,key:t,url:KE(n,t)}}var Oo={},lT=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then},L2={},ti={};let If;const cT=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];ti.getSymbolSize=function(t){if(!t)throw new Error('"version" cannot be null or undefined');if(t<1||t>40)throw new Error('"version" should be in range from 1 to 40');return t*4+17};ti.getSymbolTotalCodewords=function(t){return cT[t]};ti.getBCHDigit=function(e){let t=0;for(;e!==0;)t++,e>>>=1;return t};ti.setToSJISFunction=function(t){if(typeof t!="function")throw new Error('"toSJISFunc" is not a valid function.');If=t};ti.isKanjiModeEnabled=function(){return typeof If<"u"};ti.toSJIS=function(t){return If(t)};var kc={};(function(e){e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"l":case"low":return e.L;case"m":case"medium":return e.M;case"q":case"quartile":return e.Q;case"h":case"high":return e.H;default:throw new Error("Unknown EC Level: "+n)}}e.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},e.from=function(i,s){if(e.isValid(i))return i;try{return t(i)}catch{return s}}})(kc);function I2(){this.buffer=[],this.length=0}I2.prototype={get:function(e){const t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)===1},put:function(e,t){for(let n=0;n<t;n++)this.putBit((e>>>t-n-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}};var hT=I2;function zo(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}zo.prototype.set=function(e,t,n,i){const s=e*this.size+t;this.data[s]=n,i&&(this.reservedBit[s]=!0)};zo.prototype.get=function(e,t){return this.data[e*this.size+t]};zo.prototype.xor=function(e,t,n){this.data[e*this.size+t]^=n};zo.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]};var uT=zo,D2={};(function(e){const t=ti.getSymbolSize;e.getRowColCoords=function(i){if(i===1)return[];const s=Math.floor(i/7)+2,r=t(i),a=r===145?26:Math.ceil((r-13)/(2*s-2))*2,o=[r-7];for(let l=1;l<s-1;l++)o[l]=o[l-1]-a;return o.push(6),o.reverse()},e.getPositions=function(i){const s=[],r=e.getRowColCoords(i),a=r.length;for(let o=0;o<a;o++)for(let l=0;l<a;l++)o===0&&l===0||o===0&&l===a-1||o===a-1&&l===0||s.push([r[o],r[l]]);return s}})(D2);var U2={};const dT=ti.getSymbolSize,f0=7;U2.getPositions=function(t){const n=dT(t);return[[0,0],[n-f0,0],[0,n-f0]]};var N2={};(function(e){e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},e.from=function(s){return e.isValid(s)?parseInt(s,10):void 0},e.getPenaltyN1=function(s){const r=s.size;let a=0,o=0,l=0,c=null,h=null;for(let u=0;u<r;u++){o=l=0,c=h=null;for(let d=0;d<r;d++){let p=s.get(u,d);p===c?o++:(o>=5&&(a+=t.N1+(o-5)),c=p,o=1),p=s.get(d,u),p===h?l++:(l>=5&&(a+=t.N1+(l-5)),h=p,l=1)}o>=5&&(a+=t.N1+(o-5)),l>=5&&(a+=t.N1+(l-5))}return a},e.getPenaltyN2=function(s){const r=s.size;let a=0;for(let o=0;o<r-1;o++)for(let l=0;l<r-1;l++){const c=s.get(o,l)+s.get(o,l+1)+s.get(o+1,l)+s.get(o+1,l+1);(c===4||c===0)&&a++}return a*t.N2},e.getPenaltyN3=function(s){const r=s.size;let a=0,o=0,l=0;for(let c=0;c<r;c++){o=l=0;for(let h=0;h<r;h++)o=o<<1&2047|s.get(c,h),h>=10&&(o===1488||o===93)&&a++,l=l<<1&2047|s.get(h,c),h>=10&&(l===1488||l===93)&&a++}return a*t.N3},e.getPenaltyN4=function(s){let r=0;const a=s.data.length;for(let l=0;l<a;l++)r+=s.data[l];return Math.abs(Math.ceil(r*100/a/5)-10)*t.N4};function n(i,s,r){switch(i){case e.Patterns.PATTERN000:return(s+r)%2===0;case e.Patterns.PATTERN001:return s%2===0;case e.Patterns.PATTERN010:return r%3===0;case e.Patterns.PATTERN011:return(s+r)%3===0;case e.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case e.Patterns.PATTERN101:return s*r%2+s*r%3===0;case e.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case e.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}e.applyMask=function(s,r){const a=r.size;for(let o=0;o<a;o++)for(let l=0;l<a;l++)r.isReserved(l,o)||r.xor(l,o,n(s,l,o))},e.getBestMask=function(s,r){const a=Object.keys(e.Patterns).length;let o=0,l=1/0;for(let c=0;c<a;c++){r(c),e.applyMask(c,s);const h=e.getPenaltyN1(s)+e.getPenaltyN2(s)+e.getPenaltyN3(s)+e.getPenaltyN4(s);e.applyMask(c,s),h<l&&(l=h,o=c)}return o}})(N2);var Bc={};const Ts=kc,Tl=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],Al=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];Bc.getBlocksCount=function(t,n){switch(n){case Ts.L:return Tl[(t-1)*4+0];case Ts.M:return Tl[(t-1)*4+1];case Ts.Q:return Tl[(t-1)*4+2];case Ts.H:return Tl[(t-1)*4+3];default:return}};Bc.getTotalCodewordsCount=function(t,n){switch(n){case Ts.L:return Al[(t-1)*4+0];case Ts.M:return Al[(t-1)*4+1];case Ts.Q:return Al[(t-1)*4+2];case Ts.H:return Al[(t-1)*4+3];default:return}};var F2={},Oc={};const uo=new Uint8Array(512),ec=new Uint8Array(256);(function(){let t=1;for(let n=0;n<255;n++)uo[n]=t,ec[t]=n,t<<=1,t&256&&(t^=285);for(let n=255;n<512;n++)uo[n]=uo[n-255]})();Oc.log=function(t){if(t<1)throw new Error("log("+t+")");return ec[t]};Oc.exp=function(t){return uo[t]};Oc.mul=function(t,n){return t===0||n===0?0:uo[ec[t]+ec[n]]};(function(e){const t=Oc;e.mul=function(i,s){const r=new Uint8Array(i.length+s.length-1);for(let a=0;a<i.length;a++)for(let o=0;o<s.length;o++)r[a+o]^=t.mul(i[a],s[o]);return r},e.mod=function(i,s){let r=new Uint8Array(i);for(;r.length-s.length>=0;){const a=r[0];for(let l=0;l<s.length;l++)r[l]^=t.mul(s[l],a);let o=0;for(;o<r.length&&r[o]===0;)o++;r=r.slice(o)}return r},e.generateECPolynomial=function(i){let s=new Uint8Array([1]);for(let r=0;r<i;r++)s=e.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(F2);const k2=F2;function Df(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}Df.prototype.initialize=function(t){this.degree=t,this.genPoly=k2.generateECPolynomial(this.degree)};Df.prototype.encode=function(t){if(!this.genPoly)throw new Error("Encoder not initialized");const n=new Uint8Array(t.length+this.degree);n.set(t);const i=k2.mod(n,this.genPoly),s=this.degree-i.length;if(s>0){const r=new Uint8Array(this.degree);return r.set(i,s),r}return i};var fT=Df,B2={},Fs={},Uf={};Uf.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40};var Vi={};const O2="[0-9]+",pT="[A-Z $%*+\\-./:]+";let To="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";To=To.replace(/u/g,"\\u");const mT="(?:(?![A-Z0-9 $%*+\\-./:]|"+To+`)(?:.|[\r
]))+`;Vi.KANJI=new RegExp(To,"g");Vi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");Vi.BYTE=new RegExp(mT,"g");Vi.NUMERIC=new RegExp(O2,"g");Vi.ALPHANUMERIC=new RegExp(pT,"g");const gT=new RegExp("^"+To+"$"),_T=new RegExp("^"+O2+"$"),vT=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");Vi.testKanji=function(t){return gT.test(t)};Vi.testNumeric=function(t){return _T.test(t)};Vi.testAlphanumeric=function(t){return vT.test(t)};(function(e){const t=Uf,n=Vi;e.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},e.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},e.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(r,a){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(a))throw new Error("Invalid version: "+a);return a>=1&&a<10?r.ccBits[0]:a<27?r.ccBits[1]:r.ccBits[2]},e.getBestModeForData=function(r){return n.testNumeric(r)?e.NUMERIC:n.testAlphanumeric(r)?e.ALPHANUMERIC:n.testKanji(r)?e.KANJI:e.BYTE},e.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},e.isValid=function(r){return r&&r.bit&&r.ccBits};function i(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return e.NUMERIC;case"alphanumeric":return e.ALPHANUMERIC;case"kanji":return e.KANJI;case"byte":return e.BYTE;default:throw new Error("Unknown mode: "+s)}}e.from=function(r,a){if(e.isValid(r))return r;try{return i(r)}catch{return a}}})(Fs);(function(e){const t=ti,n=Bc,i=kc,s=Fs,r=Uf,a=7973,o=t.getBCHDigit(a);function l(d,p,g){for(let _=1;_<=40;_++)if(p<=e.getCapacity(_,g,d))return _}function c(d,p){return s.getCharCountIndicator(d,p)+4}function h(d,p){let g=0;return d.forEach(function(_){const m=c(_.mode,p);g+=m+_.getBitsLength()}),g}function u(d,p){for(let g=1;g<=40;g++)if(h(d,g)<=e.getCapacity(g,p,s.MIXED))return g}e.from=function(p,g){return r.isValid(p)?parseInt(p,10):g},e.getCapacity=function(p,g,_){if(!r.isValid(p))throw new Error("Invalid QR Code version");typeof _>"u"&&(_=s.BYTE);const m=t.getSymbolTotalCodewords(p),f=n.getTotalCodewordsCount(p,g),y=(m-f)*8;if(_===s.MIXED)return y;const x=y-c(_,p);switch(_){case s.NUMERIC:return Math.floor(x/10*3);case s.ALPHANUMERIC:return Math.floor(x/11*2);case s.KANJI:return Math.floor(x/13);case s.BYTE:default:return Math.floor(x/8)}},e.getBestVersionForData=function(p,g){let _;const m=i.from(g,i.M);if(Array.isArray(p)){if(p.length>1)return u(p,m);if(p.length===0)return 1;_=p[0]}else _=p;return l(_.mode,_.getLength(),m)},e.getEncodedBits=function(p){if(!r.isValid(p)||p<7)throw new Error("Invalid QR Code version");let g=p<<12;for(;t.getBCHDigit(g)-o>=0;)g^=a<<t.getBCHDigit(g)-o;return p<<12|g}})(B2);var z2={};const rd=ti,G2=1335,yT=21522,p0=rd.getBCHDigit(G2);z2.getEncodedBits=function(t,n){const i=t.bit<<3|n;let s=i<<10;for(;rd.getBCHDigit(s)-p0>=0;)s^=G2<<rd.getBCHDigit(s)-p0;return(i<<10|s)^yT};var H2={};const xT=Fs;function ma(e){this.mode=xT.NUMERIC,this.data=e.toString()}ma.getBitsLength=function(t){return 10*Math.floor(t/3)+(t%3?t%3*3+1:0)};ma.prototype.getLength=function(){return this.data.length};ma.prototype.getBitsLength=function(){return ma.getBitsLength(this.data.length)};ma.prototype.write=function(t){let n,i,s;for(n=0;n+3<=this.data.length;n+=3)i=this.data.substr(n,3),s=parseInt(i,10),t.put(s,10);const r=this.data.length-n;r>0&&(i=this.data.substr(n),s=parseInt(i,10),t.put(s,r*3+1))};var MT=ma;const ST=Fs,Oh=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function ga(e){this.mode=ST.ALPHANUMERIC,this.data=e}ga.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)};ga.prototype.getLength=function(){return this.data.length};ga.prototype.getBitsLength=function(){return ga.getBitsLength(this.data.length)};ga.prototype.write=function(t){let n;for(n=0;n+2<=this.data.length;n+=2){let i=Oh.indexOf(this.data[n])*45;i+=Oh.indexOf(this.data[n+1]),t.put(i,11)}this.data.length%2&&t.put(Oh.indexOf(this.data[n]),6)};var bT=ga;const wT=Fs;function _a(e){this.mode=wT.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}_a.getBitsLength=function(t){return t*8};_a.prototype.getLength=function(){return this.data.length};_a.prototype.getBitsLength=function(){return _a.getBitsLength(this.data.length)};_a.prototype.write=function(e){for(let t=0,n=this.data.length;t<n;t++)e.put(this.data[t],8)};var ET=_a;const TT=Fs,AT=ti;function va(e){this.mode=TT.KANJI,this.data=e}va.getBitsLength=function(t){return t*13};va.prototype.getLength=function(){return this.data.length};va.prototype.getBitsLength=function(){return va.getBitsLength(this.data.length)};va.prototype.write=function(e){let t;for(t=0;t<this.data.length;t++){let n=AT.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}};var CT=va,V2={exports:{}};(function(e){var t={single_source_shortest_paths:function(n,i,s){var r={},a={};a[i]=0;var o=t.PriorityQueue.make();o.push(i,0);for(var l,c,h,u,d,p,g,_,m;!o.empty();){l=o.pop(),c=l.value,u=l.cost,d=n[c]||{};for(h in d)d.hasOwnProperty(h)&&(p=d[h],g=u+p,_=a[h],m=typeof a[h]>"u",(m||_>g)&&(a[h]=g,o.push(h,g),r[h]=c))}if(typeof s<"u"&&typeof a[s]>"u"){var f=["Could not find a path from ",i," to ",s,"."].join("");throw new Error(f)}return r},extract_shortest_path_from_predecessor_list:function(n,i){for(var s=[],r=i;r;)s.push(r),n[r],r=n[r];return s.reverse(),s},find_path:function(n,i,s){var r=t.single_source_shortest_paths(n,i,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(n){var i=t.PriorityQueue,s={},r;n=n||{};for(r in i)i.hasOwnProperty(r)&&(s[r]=i[r]);return s.queue=[],s.sorter=n.sorter||i.default_sorter,s},default_sorter:function(n,i){return n.cost-i.cost},push:function(n,i){var s={value:n,cost:i};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};e.exports=t})(V2);var PT=V2.exports;(function(e){const t=Fs,n=MT,i=bT,s=ET,r=CT,a=Vi,o=ti,l=PT;function c(f){return unescape(encodeURIComponent(f)).length}function h(f,y,x){const M=[];let A;for(;(A=f.exec(x))!==null;)M.push({data:A[0],index:A.index,mode:y,length:A[0].length});return M}function u(f){const y=h(a.NUMERIC,t.NUMERIC,f),x=h(a.ALPHANUMERIC,t.ALPHANUMERIC,f);let M,A;return o.isKanjiModeEnabled()?(M=h(a.BYTE,t.BYTE,f),A=h(a.KANJI,t.KANJI,f)):(M=h(a.BYTE_KANJI,t.BYTE,f),A=[]),y.concat(x,M,A).sort(function(E,R){return E.index-R.index}).map(function(E){return{data:E.data,mode:E.mode,length:E.length}})}function d(f,y){switch(y){case t.NUMERIC:return n.getBitsLength(f);case t.ALPHANUMERIC:return i.getBitsLength(f);case t.KANJI:return r.getBitsLength(f);case t.BYTE:return s.getBitsLength(f)}}function p(f){return f.reduce(function(y,x){const M=y.length-1>=0?y[y.length-1]:null;return M&&M.mode===x.mode?(y[y.length-1].data+=x.data,y):(y.push(x),y)},[])}function g(f){const y=[];for(let x=0;x<f.length;x++){const M=f[x];switch(M.mode){case t.NUMERIC:y.push([M,{data:M.data,mode:t.ALPHANUMERIC,length:M.length},{data:M.data,mode:t.BYTE,length:M.length}]);break;case t.ALPHANUMERIC:y.push([M,{data:M.data,mode:t.BYTE,length:M.length}]);break;case t.KANJI:y.push([M,{data:M.data,mode:t.BYTE,length:c(M.data)}]);break;case t.BYTE:y.push([{data:M.data,mode:t.BYTE,length:c(M.data)}])}}return y}function _(f,y){const x={},M={start:{}};let A=["start"];for(let b=0;b<f.length;b++){const E=f[b],R=[];for(let z=0;z<E.length;z++){const v=E[z],S=""+b+z;R.push(S),x[S]={node:v,lastCount:0},M[S]={};for(let I=0;I<A.length;I++){const L=A[I];x[L]&&x[L].node.mode===v.mode?(M[L][S]=d(x[L].lastCount+v.length,v.mode)-d(x[L].lastCount,v.mode),x[L].lastCount+=v.length):(x[L]&&(x[L].lastCount=v.length),M[L][S]=d(v.length,v.mode)+4+t.getCharCountIndicator(v.mode,y))}}A=R}for(let b=0;b<A.length;b++)M[A[b]].end=0;return{map:M,table:x}}function m(f,y){let x;const M=t.getBestModeForData(f);if(x=t.from(y,M),x!==t.BYTE&&x.bit<M.bit)throw new Error('"'+f+'" cannot be encoded with mode '+t.toString(x)+`.
 Suggested mode is: `+t.toString(M));switch(x===t.KANJI&&!o.isKanjiModeEnabled()&&(x=t.BYTE),x){case t.NUMERIC:return new n(f);case t.ALPHANUMERIC:return new i(f);case t.KANJI:return new r(f);case t.BYTE:return new s(f)}}e.fromArray=function(y){return y.reduce(function(x,M){return typeof M=="string"?x.push(m(M,null)):M.data&&x.push(m(M.data,M.mode)),x},[])},e.fromString=function(y,x){const M=u(y,o.isKanjiModeEnabled()),A=g(M),b=_(A,x),E=l.find_path(b.map,"start","end"),R=[];for(let z=1;z<E.length-1;z++)R.push(b.table[E[z]].node);return e.fromArray(p(R))},e.rawSplit=function(y){return e.fromArray(u(y,o.isKanjiModeEnabled()))}})(H2);const zc=ti,zh=kc,RT=hT,LT=uT,IT=D2,DT=U2,ad=N2,od=Bc,UT=fT,nc=B2,NT=z2,FT=Fs,Gh=H2;function kT(e,t){const n=e.size,i=DT.getPositions(t);for(let s=0;s<i.length;s++){const r=i[s][0],a=i[s][1];for(let o=-1;o<=7;o++)if(!(r+o<=-1||n<=r+o))for(let l=-1;l<=7;l++)a+l<=-1||n<=a+l||(o>=0&&o<=6&&(l===0||l===6)||l>=0&&l<=6&&(o===0||o===6)||o>=2&&o<=4&&l>=2&&l<=4?e.set(r+o,a+l,!0,!0):e.set(r+o,a+l,!1,!0))}}function BT(e){const t=e.size;for(let n=8;n<t-8;n++){const i=n%2===0;e.set(n,6,i,!0),e.set(6,n,i,!0)}}function OT(e,t){const n=IT.getPositions(t);for(let i=0;i<n.length;i++){const s=n[i][0],r=n[i][1];for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++)a===-2||a===2||o===-2||o===2||a===0&&o===0?e.set(s+a,r+o,!0,!0):e.set(s+a,r+o,!1,!0)}}function zT(e,t){const n=e.size,i=nc.getEncodedBits(t);let s,r,a;for(let o=0;o<18;o++)s=Math.floor(o/3),r=o%3+n-8-3,a=(i>>o&1)===1,e.set(s,r,a,!0),e.set(r,s,a,!0)}function Hh(e,t,n){const i=e.size,s=NT.getEncodedBits(t,n);let r,a;for(r=0;r<15;r++)a=(s>>r&1)===1,r<6?e.set(r,8,a,!0):r<8?e.set(r+1,8,a,!0):e.set(i-15+r,8,a,!0),r<8?e.set(8,i-r-1,a,!0):r<9?e.set(8,15-r-1+1,a,!0):e.set(8,15-r-1,a,!0);e.set(i-8,8,1,!0)}function GT(e,t){const n=e.size;let i=-1,s=n-1,r=7,a=0;for(let o=n-1;o>0;o-=2)for(o===6&&o--;;){for(let l=0;l<2;l++)if(!e.isReserved(s,o-l)){let c=!1;a<t.length&&(c=(t[a]>>>r&1)===1),e.set(s,o-l,c),r--,r===-1&&(a++,r=7)}if(s+=i,s<0||n<=s){s-=i,i=-i;break}}}function HT(e,t,n){const i=new RT;n.forEach(function(l){i.put(l.mode.bit,4),i.put(l.getLength(),FT.getCharCountIndicator(l.mode,e)),l.write(i)});const s=zc.getSymbolTotalCodewords(e),r=od.getTotalCodewordsCount(e,t),a=(s-r)*8;for(i.getLengthInBits()+4<=a&&i.put(0,4);i.getLengthInBits()%8!==0;)i.putBit(0);const o=(a-i.getLengthInBits())/8;for(let l=0;l<o;l++)i.put(l%2?17:236,8);return VT(i,e,t)}function VT(e,t,n){const i=zc.getSymbolTotalCodewords(t),s=od.getTotalCodewordsCount(t,n),r=i-s,a=od.getBlocksCount(t,n),o=i%a,l=a-o,c=Math.floor(i/a),h=Math.floor(r/a),u=h+1,d=c-h,p=new UT(d);let g=0;const _=new Array(a),m=new Array(a);let f=0;const y=new Uint8Array(e.buffer);for(let E=0;E<a;E++){const R=E<l?h:u;_[E]=y.slice(g,g+R),m[E]=p.encode(_[E]),g+=R,f=Math.max(f,R)}const x=new Uint8Array(i);let M=0,A,b;for(A=0;A<f;A++)for(b=0;b<a;b++)A<_[b].length&&(x[M++]=_[b][A]);for(A=0;A<d;A++)for(b=0;b<a;b++)x[M++]=m[b][A];return x}function WT(e,t,n,i){let s;if(Array.isArray(e))s=Gh.fromArray(e);else if(typeof e=="string"){let c=t;if(!c){const h=Gh.rawSplit(e);c=nc.getBestVersionForData(h,n)}s=Gh.fromString(e,c||40)}else throw new Error("Invalid data");const r=nc.getBestVersionForData(s,n);if(!r)throw new Error("The amount of data is too big to be stored in a QR Code");if(!t)t=r;else if(t<r)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+r+`.
`);const a=HT(t,n,s),o=zc.getSymbolSize(t),l=new LT(o);return kT(l,t),BT(l),OT(l,t),Hh(l,n,0),t>=7&&zT(l,t),GT(l,a),isNaN(i)&&(i=ad.getBestMask(l,Hh.bind(null,l,n))),ad.applyMask(i,l),Hh(l,n,i),{modules:l,version:t,errorCorrectionLevel:n,maskPattern:i,segments:s}}L2.create=function(t,n){if(typeof t>"u"||t==="")throw new Error("No input text");let i=zh.M,s,r;return typeof n<"u"&&(i=zh.from(n.errorCorrectionLevel,zh.M),s=nc.from(n.version),r=ad.from(n.maskPattern),n.toSJISFunc&&zc.setToSJISFunction(n.toSJISFunc)),WT(t,s,i,r)};var W2={},Nf={};(function(e){function t(n){if(typeof n=="number"&&(n=n.toString()),typeof n!="string")throw new Error("Color should be defined as hex string");let i=n.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+n);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(r){return[r,r]}))),i.length===6&&i.push("F","F");const s=parseInt(i.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+i.slice(0,6).join("")}}e.getOptions=function(i){i||(i={}),i.color||(i.color={});const s=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,r=i.width&&i.width>=21?i.width:void 0,a=i.scale||4;return{width:r,scale:r?4:a,margin:s,color:{dark:t(i.color.dark||"#000000ff"),light:t(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},e.getScale=function(i,s){return s.width&&s.width>=i+s.margin*2?s.width/(i+s.margin*2):s.scale},e.getImageWidth=function(i,s){const r=e.getScale(i,s);return Math.floor((i+s.margin*2)*r)},e.qrToImageData=function(i,s,r){const a=s.modules.size,o=s.modules.data,l=e.getScale(a,r),c=Math.floor((a+r.margin*2)*l),h=r.margin*l,u=[r.color.light,r.color.dark];for(let d=0;d<c;d++)for(let p=0;p<c;p++){let g=(d*c+p)*4,_=r.color.light;if(d>=h&&p>=h&&d<c-h&&p<c-h){const m=Math.floor((d-h)/l),f=Math.floor((p-h)/l);_=u[o[m*a+f]?1:0]}i[g++]=_.r,i[g++]=_.g,i[g++]=_.b,i[g]=_.a}}})(Nf);(function(e){const t=Nf;function n(s,r,a){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=a,r.width=a,r.style.height=a+"px",r.style.width=a+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}e.render=function(r,a,o){let l=o,c=a;typeof l>"u"&&(!a||!a.getContext)&&(l=a,a=void 0),a||(c=i()),l=t.getOptions(l);const h=t.getImageWidth(r.modules.size,l),u=c.getContext("2d"),d=u.createImageData(h,h);return t.qrToImageData(d.data,r,l),n(u,c,h),u.putImageData(d,0,0),c},e.renderToDataURL=function(r,a,o){let l=o;typeof l>"u"&&(!a||!a.getContext)&&(l=a,a=void 0),l||(l={});const c=e.render(r,a,l),h=l.type||"image/png",u=l.rendererOpts||{};return c.toDataURL(h,u.quality)}})(W2);var X2={};const XT=Nf;function m0(e,t){const n=e.a/255,i=t+'="'+e.hex+'"';return n<1?i+" "+t+'-opacity="'+n.toFixed(2).slice(1)+'"':i}function Vh(e,t,n){let i=e+t;return typeof n<"u"&&(i+=" "+n),i}function YT(e,t,n){let i="",s=0,r=!1,a=0;for(let o=0;o<e.length;o++){const l=Math.floor(o%t),c=Math.floor(o/t);!l&&!r&&(r=!0),e[o]?(a++,o>0&&l>0&&e[o-1]||(i+=r?Vh("M",l+n,.5+c+n):Vh("m",s,0),s=0,r=!1),l+1<t&&e[o+1]||(i+=Vh("h",a),a=0)):s++}return i}X2.render=function(t,n,i){const s=XT.getOptions(n),r=t.modules.size,a=t.modules.data,o=r+s.margin*2,l=s.color.light.a?"<path "+m0(s.color.light,"fill")+' d="M0 0h'+o+"v"+o+'H0z"/>':"",c="<path "+m0(s.color.dark,"stroke")+' d="'+YT(a,r,s.margin)+'"/>',h='viewBox="0 0 '+o+" "+o+'"',d='<svg xmlns="http://www.w3.org/2000/svg" '+(s.width?'width="'+s.width+'" height="'+s.width+'" ':"")+h+' shape-rendering="crispEdges">'+l+c+`</svg>
`;return typeof i=="function"&&i(null,d),d};const qT=lT,ld=L2,Y2=W2,$T=X2;function Ff(e,t,n,i,s){const r=[].slice.call(arguments,1),a=r.length,o=typeof r[a-1]=="function";if(!o&&!qT())throw new Error("Callback required as last argument");if(o){if(a<2)throw new Error("Too few arguments provided");a===2?(s=n,n=t,t=i=void 0):a===3&&(t.getContext&&typeof s>"u"?(s=i,i=void 0):(s=i,i=n,n=t,t=void 0))}else{if(a<1)throw new Error("Too few arguments provided");return a===1?(n=t,t=i=void 0):a===2&&!t.getContext&&(i=n,n=t,t=void 0),new Promise(function(l,c){try{const h=ld.create(n,i);l(e(h,t,i))}catch(h){c(h)}})}try{const l=ld.create(n,i);s(null,e(l,t,i))}catch(l){s(l)}}Oo.create=ld.create;Oo.toCanvas=Ff.bind(null,Y2.render);Oo.toDataURL=Ff.bind(null,Y2.renderToDataURL);Oo.toString=Ff.bind(null,function(e,t,n){return $T.render(e,n)});const Ri=1080,Ss=1440,q2="#f4d28a",$2="#c9b78f";function j2(e){let t=e>>>0;return()=>{t+=1831565813;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function ic(e,t,n,i,s,r){e.beginPath(),e.moveTo(t+r,n),e.arcTo(t+i,n,t+i,n+s,r),e.arcTo(t+i,n+s,t,n+s,r),e.arcTo(t,n+s,t,n,r),e.arcTo(t,n,t+i,n,r),e.closePath()}function g0(e,t,n,i,s,r,a=400){let o=i;for(;o>s&&(e.font=`${a} ${o}px ${r}`,!(e.measureText(t).width<=n));)o-=2;return e.font=`${a} ${o}px ${r}`,o}function jT(e,t,n){const i=[];let s="";for(const r of t)s&&e.measureText(s+r).width>n?(i.push(s),s=r):s+=r;return s&&i.push(s),i}function sc(e,t,n,i,s,r,a=0){e.beginPath();for(let o=0;o<r*2;o++){const l=o%2===0?i:s,c=a-Math.PI/2+o*Math.PI/r,h=t+Math.cos(c)*l,u=n+Math.sin(c)*l;o===0?e.moveTo(h,u):e.lineTo(h,u)}e.closePath()}function KT(e){const t=e.createLinearGradient(0,0,0,Ss);t.addColorStop(0,"#06131a"),t.addColorStop(.45,"#0a1b20"),t.addColorStop(1,"#040b0e"),e.fillStyle=t,e.fillRect(0,0,Ri,Ss);const n=e.createRadialGradient(540,360,20,540,420,560);n.addColorStop(0,"rgba(255, 205, 120, 0.22)"),n.addColorStop(.45,"rgba(255, 190, 100, 0.08)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,Ri,900);const i=e.createRadialGradient(540,980,20,540,1e3,520);i.addColorStop(0,"rgba(255, 210, 130, 0.10)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=i,e.fillRect(0,560,Ri,820);const s=j2(20261225);for(let r=0;r<170;r++){const a=s()*Ri,o=s()*Ss,l=.6+s()*1.8,c=.12+s()*.42;e.fillStyle=`rgba(255, 238, 200, ${c.toFixed(3)})`,e.beginPath(),e.arc(a,o,l,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(244, 210, 138, 0.58)",e.lineWidth=1.5,ic(e,32,32,Ri-64,Ss-64,26),e.stroke(),e.strokeStyle="rgba(244, 210, 138, 0.18)",e.lineWidth=1,ic(e,46,46,Ri-92,Ss-92,18),e.stroke(),e.fillStyle=q2;for(const[r,a]of[[58,58],[Ri-58,58],[58,Ss-58],[Ri-58,Ss-58]])sc(e,r,a,10,4,4,0),e.fill()}function ZT(e){const t=j2(1225),n=540,i=318,s=682,r=e.createRadialGradient(n,530,10,n,530,310);r.addColorStop(0,"rgba(255, 207, 122, 0.15)"),r.addColorStop(.6,"rgba(255, 190, 100, 0.05)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=r,e.beginPath(),e.ellipse(n,530,320,310,0,0,Math.PI*2),e.fill(),e.save(),e.shadowColor="rgba(255, 207, 122, 0.85)";for(let o=0;o<330;o++){const l=Math.pow(t(),.78),c=i+24+l*(s-i-24),h=18+l*206,u=Math.pow(t(),.72)*2-1,d=n+u*h+Math.sin(c*.085+o)*4,p=.8+t()*2.1,g=.46+t()*.5;e.shadowBlur=t()>.55?8:0,e.fillStyle=t()>.25?`rgba(255, 218, 145, ${g.toFixed(2)})`:`rgba(255, 250, 235, ${g.toFixed(2)})`,e.beginPath(),e.arc(d,c,p,0,Math.PI*2),e.fill()}e.restore();const a=e.createRadialGradient(n,s+14,2,n,s+14,250);a.addColorStop(0,"rgba(255, 232, 184, 0.24)"),a.addColorStop(1,"rgba(255, 232, 184, 0)"),e.fillStyle=a,e.beginPath(),e.ellipse(n,s+14,250,28,0,0,Math.PI*2),e.fill(),e.save(),e.shadowColor="#ffdf9c",e.shadowBlur=34,e.fillStyle="#fff3d1",sc(e,n,i-2,28,8,8,0),e.fill(),e.shadowBlur=16,sc(e,n,i-2,13,4,4,0),e.fill(),e.restore(),e.strokeStyle="rgba(255, 235, 195, 0.42)",e.lineWidth=1.2,e.beginPath(),e.moveTo(n,i+34),e.lineTo(n,i+58),e.stroke()}function JT(e,t){e.strokeStyle="rgba(244, 210, 138, 0.45)",e.lineWidth=1,e.beginPath(),e.moveTo(300,t),e.lineTo(496,t),e.moveTo(584,t),e.lineTo(780,t),e.stroke(),e.fillStyle=q2,sc(e,540,t,8,3.5,4,0),e.fill(),e.beginPath(),e.arc(514,t,2,0,Math.PI*2),e.arc(566,t,2,0,Math.PI*2),e.fill()}function QT(e,t,n){const i='"Great Vibes", "STKaiti", "KaiTi", "Noto Serif SC", serif',s='"Cinzel", "Songti SC", "SimSun", serif';e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=$2,e.font=`400 21px ${s}`,e.fillText("A  LITTLE  CHRISTMAS  GIFT",540,101);const r=(t||"Merry Christmas").trim()||"Merry Christmas";g0(e,r,860,112,54,i,400);const a=e.createLinearGradient(0,110,0,220);a.addColorStop(0,"#fff8e8"),a.addColorStop(.55,"#ffe4aa"),a.addColorStop(1,"#e4b665"),e.fillStyle=a,e.shadowColor="rgba(255, 203, 118, 0.45)",e.shadowBlur=26,e.fillText(r,540,206),e.shadowBlur=0;const o=(n||"为你点亮一棵圣诞树").trim();g0(e,o,780,31,20,s,400),e.fillStyle="rgba(243, 226, 196, 0.86)",e.fillText(o,540,254),JT(e,281)}function t4(e,t){const n={x:290,y:712,w:500,h:486};e.save(),e.shadowColor="rgba(0, 0, 0, 0.5)",e.shadowBlur=32,e.shadowOffsetY=12,e.fillStyle="#fff8e9",ic(e,n.x,n.y,n.w,n.h,30),e.fill(),e.restore(),e.strokeStyle="rgba(183, 140, 70, 0.5)",e.lineWidth=2,ic(e,n.x+12,n.y+12,n.w-24,n.h-24,22),e.stroke();const i=384,s=(Ri-i)/2,r=n.y+28;e.imageSmoothingEnabled=!1,e.drawImage(t,s,r,i,i),e.imageSmoothingEnabled=!0,e.fillStyle="#3f3420",e.font='400 22px "Cinzel", "Songti SC", "SimSun", serif',e.textAlign="center",e.fillText("扫描二维码 · 打开我的圣诞树",540,n.y+n.h-34)}function e4(e,t){e.textAlign="center",e.fillStyle=$2,e.font='400 18px "Cinzel", "Songti SC", "SimSun", serif',e.fillText("或复制以下链接在浏览器中打开",540,1248);const n='400 17px "Courier New", Consolas, "Liberation Mono", monospace';e.font=n;const i=[],s=t.indexOf("#");if(s>0){const o=t.slice(0,s),l=t.slice(s+1),c=l.indexOf("&");i.push(o),c>0?(i.push(`#${l.slice(0,c)}`),i.push(`&${l.slice(c+1)}`)):i.push(`#${l}`)}else i.push(t);const a=i.flatMap(o=>jT(e,o,910)).slice(0,3);e.font=n,e.fillStyle="#f3e8cf",a.forEach((o,l)=>{e.fillText(o,540,1283+l*26)}),e.fillStyle="rgba(201, 183, 143, 0.78)",e.font='400 16px "Cinzel", "Songti SC", "SimSun", serif',e.fillText("仅限收到分享的人打开 · 只读页面 · 内容由作者保存",540,1382)}async function n4({url:e,title:t="Merry Christmas",subtitle:n=""}){try{await document.fonts.ready,await Promise.allSettled([document.fonts.load('112px "Great Vibes"'),document.fonts.load('400 21px "Cinzel"')])}catch{}const i=document.createElement("canvas");i.width=Ri,i.height=Ss;const s=i.getContext("2d");if(!s)throw new Error("当前浏览器无法生成海报");const r=await Oo.toDataURL(e,{width:768,margin:1,errorCorrectionLevel:"M",color:{dark:"#0a1418ff",light:"#fff9ecff"}}),a=await new Promise((o,l)=>{const c=new Image;c.onload=()=>o(c),c.onerror=()=>l(new Error("二维码生成失败")),c.src=r});return KT(s),QT(s,t,n),ZT(s),t4(s,a),e4(s,e),i.toDataURL("image/png")}const Q=e=>document.querySelector(e),Oa=e=>[...document.querySelectorAll(e)],T={scene:Q("#scene"),ambience:Q("#ambience"),intro:Q("#intro"),loading:Q("#loading"),birthFlash:Q("#birthFlash"),toast:Q("#toast"),topHint:Q("#topHint"),titleWrap:Q("#titleWrap"),mainTitle:Q("#mainTitle"),titleInk:Q("#titleInk"),subTitle:Q("#subTitle"),fireworkCopy:Q("#fireworkCopy"),scatterBtn:Q("#scatterBtn"),scatterLabel:Q("#scatterLabel"),bottomTip:Q("#bottomTip"),starHit:Q("#starHit"),musicBtn:Q("#musicBtn"),fullBtn:Q("#fullBtn"),settingsBtn:Q("#settingsBtn"),settingsPanel:Q("#settingsPanel"),panelScrim:Q("#panelScrim"),closeSettings:Q("#closeSettings"),swatches:Q("#swatches"),themeName:Q("#themeName"),lightsSeg:Q("#lightsSeg"),bgModeSeg:Q("#bgModeSeg"),bgColorRow:Q("#bgColorRow"),bgSwatches:Q("#bgSwatches"),bgColorName:Q("#bgColorName"),inputMain:Q("#inputMain"),inputSub:Q("#inputSub"),inputFireText:Q("#inputFireText"),toggleFireText:Q("#toggleFireText"),toggleMainTitle:Q("#toggleMainTitle"),toggleSubTitle:Q("#toggleSubTitle"),toggleGesture:Q("#toggleGesture"),gestureGuideSettingsBtn:Q("#gestureGuideSettingsBtn"),gestureGuideBtn:Q("#gestureGuideBtn"),gestureGuideModal:Q("#gestureGuideModal"),gestureGuideClose:Q("#gestureGuideClose"),gestureHud:Q("#gestureHud"),gestureVideo:Q("#gestureVideo"),gesturePose:Q("#gesturePose"),gestureStatus:Q("#gestureStatus"),gestureMode:Q("#gestureMode"),gestureHint:Q("#gestureHint"),gestureHands:Q("#gestureHands"),gestureClose:Q("#gestureClose"),snowRange:Q("#snowRange"),snowValue:Q("#snowValue"),fireworkSeg:Q("#fireworkSeg"),fwColorRow:Q("#fwColorRow"),fwColor:Q("#fwColor"),trackList:Q("#trackList"),musicUploadBtn:Q("#musicUploadBtn"),musicUploadCount:Q("#musicUploadCount"),musicFileInput:Q("#musicFileInput"),musicLibraryHelp:Q("#musicLibraryHelp"),muteBtn:Q("#muteBtn"),volumeRange:Q("#volumeRange"),volumeValue:Q("#volumeValue"),musicDock:Q("#musicDock"),musicDockTitle:Q("#musicDockTitle"),musicPickerBtn:Q("#musicPickerBtn"),musicPickerScrim:Q("#musicPickerScrim"),musicPickerPanel:Q("#musicPickerPanel"),musicPickerClose:Q("#musicPickerClose"),musicPickerList:Q("#musicPickerList"),musicPickerTitle:Q("#musicPickerTitle"),musicPickerArtist:Q("#musicPickerArtist"),musicPickerToggle:Q("#musicPickerToggle"),musicPickerPrev:Q("#musicPickerPrev"),musicPickerNext:Q("#musicPickerNext"),musicPickerMute:Q("#musicPickerMute"),wishModal:Q("#wishModal"),wishClose:Q("#wishClose"),wishInput:Q("#wishInput"),wishSubmit:Q("#wishSubmit"),wishHistory:Q("#wishHistory"),trackEditModal:Q("#trackEditModal"),trackEditClose:Q("#trackEditClose"),trackEditTitle:Q("#trackEditTitle"),trackEditArtist:Q("#trackEditArtist"),trackEditSave:Q("#trackEditSave"),shareBtn:Q("#shareBtn"),sharedBadge:Q("#sharedBadge"),shareModal:Q("#shareModal"),shareClose:Q("#shareClose"),shareIntro:Q("#shareIntro"),shareWorking:Q("#shareWorking"),shareError:Q("#shareError"),shareErrorText:Q("#shareErrorText"),shareRetry:Q("#shareRetry"),shareCancel:Q("#shareCancel"),shareResult:Q("#shareResult"),sharePoster:Q("#sharePoster"),shareLink:Q("#shareLink"),shareCopy:Q("#shareCopy"),shareDownload:Q("#shareDownload"),shareAgain:Q("#shareAgain"),shareStart:Q("#shareStart"),shareSummaryTracks:Q("#shareSummaryTracks"),shareSummaryPhotos:Q("#shareSummaryPhotos"),shareGate:Q("#shareGate"),shareGateMessage:Q("#shareGateMessage")};let tt=M_(),fo=b_(),Ii=Bl(tt),re=null,En=null,Zt=null,gn=null,Ni=null,Ps=null,Ao=null,Kr=!1,cd=null,$e=!1,_0=null,hd=null,Rs=!1,Co="";const K2=3800;let v0=null,Po=!0,Zr=0,y0=0;function i4(e,t,n,i){const s=3*e,r=3*(n-e)-s,a=1-s-r,o=3*t,l=3*(i-t)-o,c=1-o-l,h=g=>((a*g+r)*g+s)*g,u=g=>((c*g+l)*g+o)*g,d=g=>(3*a*g+2*r)*g+s,p=g=>{let _=g;for(let m=0;m<8;m++){const f=h(_)-g;if(Math.abs(f)<1e-6)break;const y=d(_);if(Math.abs(y)<1e-6)break;_-=f/y}return _};return g=>u(p(g))}const s4=i4(.42,0,.58,1);function r4(){const e=T.mainTitle,t=e.textContent;if(!t)return null;const n=getComputedStyle(e),i=parseFloat(n.fontSize),s=n.fontFamily,r=parseFloat(n.letterSpacing)||0,a=parseFloat(n.paddingLeft),o=parseFloat(n.paddingTop),l=parseFloat(n.lineHeight),c=e.getBoundingClientRect(),h=Math.max(1,Math.round(c.width)),u=Math.max(1,Math.round(c.height)),d=2,p=Math.max(1,Math.ceil(c.width*d)),g=Math.max(1,Math.ceil(c.height*d)),_=document.createElement("canvas");_.width=p,_.height=g;const m=_.getContext("2d");m.scale(d,d),m.font=`${i}px ${s}`;try{m.letterSpacing=`${r}px`}catch{}m.textAlign="left",m.textBaseline="alphabetic",m.fillStyle="#000";const f=m.measureText(t),y=f.actualBoundingBoxAscent||i*.8,x=f.actualBoundingBoxDescent||i*.3,M=y+x,A=o+(l-M)/2+y;m.fillText(t,a,A);const b=m.getImageData(0,0,p,g).data,E=Math.max(1,h),R=new Float64Array(E),z=new Float64Array(E);for(let D=0;D<g;D++)for(let G=0;G<p;G++){const N=b[(D*p+G)*4+3];if(N>24){const V=Math.min(E-1,Math.floor(G/d)),H=D/d;R[V]+=H*N,z[V]+=N}}const v=new Float32Array(E);let S=0;for(let D=0;D<E;D++)z[D]>0?(v[D]=R[D]/z[D],S=v[D]):v[D]=S;for(let D=0;D<E;D++)v[D]===0&&z[D]<=0&&D+1<E&&(v[D]=v[D+1]||0);const I=new Float32Array(E),L=6;for(let D=0;D<E;D++){let G=0,N=0;for(let V=Math.max(0,D-L);V<=Math.min(E-1,D+L);V++)G+=v[V],N++;I[D]=G/N}return{cols:E,yCent:I,width:h,height:u}}function kl(){return Po&&(v0=r4(),Po=!1),v0}function Gc(){Zr&&cancelAnimationFrame(Zr),Zr=0,T.titleInk&&(T.titleInk.style.opacity="0")}function x0(){if(!T.titleInk)return;cancelAnimationFrame(Zr),y0=performance.now();const e=kl();if(!e){T.titleInk.style.opacity="0";return}T.titleInk.style.opacity="0";const t=n=>{if(!T.titleWrap.classList.contains("show")){Gc();return}const i=Math.min(1,(n-y0)/K2),s=s4(i),r=e.width,a=Math.max(0,Math.min(r,1.06*s*r)),o=Math.max(0,Math.min(e.cols-1,Math.round(a))),l=e.yCent[o]||0,c=T.mainTitle.getBoundingClientRect(),h=T.titleWrap.getBoundingClientRect();T.titleInk.style.left=`${c.left-h.left+a}px`,T.titleInk.style.top=`${c.top-h.top+l}px`;let u=0;s<.02?u=s/.02:s<.94?u=1:u=Math.max(0,(1-s)/.06),T.titleInk.style.opacity=String(u),i<1?Zr=requestAnimationFrame(t):T.titleInk.style.opacity="0"};Zr=requestAnimationFrame(t)}let Ls=!1,rc=!1,Ro=!1,Z2=!1,ac=[],Ji=0;const a4=.12;let M0=0;function J2(e){const[t,n,i]=qh(e.main),s=document.documentElement.style;s.setProperty("--theme-main",e.main),s.setProperty("--theme-light",e.light),s.setProperty("--theme-accent",e.accent),s.setProperty("--theme-star",e.star),s.setProperty("--theme-rgb",`${t}, ${n}, ${i}`)}function S0(e,{renderPanel:t=!0}={}){Ii=e,J2(e),re?.setTheme(e),En?.setTheme(e),t&&(T.themeName.textContent=e.name,Oa(".swatch").forEach(n=>n.classList.toggle("active",n.dataset.theme===e.id)));try{const n=document.querySelector('meta[name="theme-color"]');n&&n.setAttribute("content","#050507")}catch{}}function Fe(){$e||S_(tt)}function Re(e,t=2400){T.toast.textContent=e,T.toast.classList.add("show"),window.clearTimeout(M0),M0=window.setTimeout(()=>T.toast.classList.remove("show"),t)}function o4(){T.swatches.innerHTML="";for(const n of Yh){const i=document.createElement("button");i.type="button",i.className=`swatch${n.id==="rainbow"?" rainbow":""}`,i.dataset.theme=n.id,i.style.setProperty("--swatch",n.main),i.title=n.name,i.setAttribute("aria-label",n.name),i.classList.toggle("active",Ii.id===n.id),i.addEventListener("click",()=>{tt.themeId=n.id,S0(Bl(tt)),Fe()}),T.swatches.appendChild(i)}const e=document.createElement("label");e.className=`swatch custom${tt.themeId==="custom"?" active":""}`,e.title="自定义颜色",e.dataset.theme="custom",e.innerHTML='<span>✦</span><input type="color" value="'+(tt.customMain||"#ffd27a")+'" aria-label="自定义主题色" />',e.querySelector("input").addEventListener("input",n=>{tt.themeId="custom",tt.customMain=n.target.value,S0(Bl(tt)),Fe()}),T.swatches.appendChild(e)}function Q2(){Oa("#lightsSeg button").forEach(e=>{const t=e.dataset.lights===tt.lightsMode;e.classList.toggle("active",t),e.onclick=()=>{tt.lightsMode=e.dataset.lights,Q2(),re?.setLightsMode(),Fe()}})}function t_(){Oa("#bgModeSeg button").forEach(e=>{const t=e.dataset.bgMode===tt.backgroundMode;e.classList.toggle("active",t),e.onclick=()=>{tt.backgroundMode=e.dataset.bgMode,t_(),re?.refreshBackground?.(),Fe()}}),T.bgColorRow.classList.toggle("hidden",tt.backgroundMode!=="solid")}function e_(){if(!T.bgSwatches)return;const e=$c.find(t=>t.value.toLowerCase()===String(tt.backgroundColor).toLowerCase())||$c[0];tt.backgroundColor=e.value,T.bgColorName.textContent=e.name,T.bgSwatches.innerHTML="";for(const t of $c){const n=document.createElement("button");n.type="button",n.className="swatch",n.dataset.bgColor=t.value,n.style.setProperty("--swatch",t.value),n.title=t.name,n.setAttribute("aria-label",t.name),n.classList.toggle("active",t.id===e.id),n.addEventListener("click",()=>{tt.backgroundColor=t.value,e_(),re?.refreshBackground?.(),Fe()}),T.bgSwatches.appendChild(n)}}function ud(){Oa("#fireworkSeg button").forEach(e=>{const t=e.dataset.fw===tt.fireworkMode;e.classList.toggle("active",t),e.onclick=()=>{tt.fireworkMode=e.dataset.fw,ud(),En?.setFireworkMode(tt.fireworkMode,tt.fireworkColor),Fe()}}),T.fwColorRow.classList.toggle("hidden",tt.fireworkMode!=="custom"),T.fwColor.value=tt.fireworkColor}function us(){return gn?.tracks||Ud}function n_(e){const t=document.createElement("button");return t.type="button",t.className=`track-btn${tt.musicTrack===e.id?" active":""}`,t.dataset.track=e.id,t.innerHTML='<span class="track-note">♪</span><span class="track-main"><span class="track-title"></span><span class="track-artist"></span></span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>',t.querySelector(".track-title").textContent=e.title,t.querySelector(".track-artist").textContent=e.artist,t.title=`${e.title} · ${e.artist}`,t.setAttribute("aria-label",`播放 ${e.title}，${e.artist}`),t.addEventListener("click",async()=>{tt.musicTrack=e.id,Fe(),Zt&&(await Zt.selectTrack(e.id),Zt.playing||await Zt.play()),_i(Zt?.state?.()||{playing:!1,muted:tt.muted,volume:tt.volume/100,trackId:tt.musicTrack})}),t}function l4(e){const t=document.createElement("div");if(t.className="track-row",t.dataset.track=e.id,t.appendChild(n_(e)),$e)return t;const n=document.createElement("div");if(n.className="track-actions",gn?.isProtected(e.id)){const i=document.createElement("span");i.className="track-default-mark",i.textContent="默认",i.title="默认曲目不可删除",n.appendChild(i)}else{const i=document.createElement("button");i.type="button",i.className="track-action",i.textContent="编辑",i.setAttribute("aria-label",`编辑 ${e.title} 的歌名和歌手`),i.addEventListener("click",r=>{r.stopPropagation(),h4(e)});const s=document.createElement("button");s.type="button",s.className="track-action danger",s.textContent="删除",s.setAttribute("aria-label",`删除 ${e.title}`),s.addEventListener("click",r=>{r.stopPropagation(),u4(e)}),n.append(i,s)}return t.appendChild(n),t}function c4(e=us()){const t=e.length;if($e){T.musicLibraryHelp&&(T.musicLibraryHelp.textContent=`分享页曲目 · 共 ${t} 首 · 曲终自动播放下一首`);return}const n=Math.max(0,ss-t),i=t>=ss;T.musicUploadCount&&(T.musicUploadCount.textContent=`歌单 ${t} / ${ss} 首`),T.musicUploadBtn&&(T.musicUploadBtn.disabled=Kr||i,T.musicUploadBtn.textContent=Kr?"上传中…":i?"歌单已满":"＋ 上传音乐"),T.musicFileInput&&(T.musicFileInput.disabled=Kr||i),T.musicLibraryHelp&&(T.musicLibraryHelp.textContent=`内置歌曲也计入上限 · 还可上传 ${n} 首 · 曲终自动播放下一首`)}function ya(){const e=us();if(T.trackList){T.trackList.replaceChildren();for(const t of e)T.trackList.appendChild(l4(t))}if(T.musicPickerList){T.musicPickerList.replaceChildren();for(const t of e)T.musicPickerList.appendChild(n_(t))}c4(e),_i(Zt?.state?.()||{playing:!1,muted:tt.muted,volume:tt.volume/100,trackId:tt.musicTrack})}function h4(e){if($e){Re("分享页音乐为只读，不能编辑");return}if(!e||gn?.isProtected(e.id)){Re("默认曲目不可编辑");return}Ao=e.id,T.trackEditTitle.value=e.title,T.trackEditArtist.value=e.artist,T.trackEditModal.classList.add("open"),T.trackEditModal.setAttribute("aria-hidden","false"),window.setTimeout(()=>{T.trackEditTitle.focus(),T.trackEditTitle.select()},160)}function po(){Ao=null,T.trackEditModal.classList.remove("open"),T.trackEditModal.setAttribute("aria-hidden","true")}function b0(e=null){cd=e;const t=Ps?.resolveMode?.()||"other";Oa(".gesture-guide-section").forEach(n=>{n.classList.toggle("current",n.dataset.guideMode===t)}),T.gestureGuideModal.classList.add("open"),T.gestureGuideModal.setAttribute("aria-hidden","false"),window.setTimeout(()=>T.gestureGuideClose.focus(),160)}function Wh(){T.gestureGuideModal.classList.remove("open"),T.gestureGuideModal.setAttribute("aria-hidden","true");const e=cd;cd=null,e?.isConnected&&e.focus()}async function w0(){if($e||!Ao||!gn)return;const e=T.trackEditTitle.value.trim(),t=T.trackEditArtist.value.trim()||"未知歌手";if(!e){Re("请先填写歌曲名"),T.trackEditTitle.focus();return}const n=Ao;T.trackEditSave.disabled=!0;try{await gn.updateTrack(n,{title:e.slice(0,80),artist:t.slice(0,60)}),await Zt?.updatePlaylist(us(),xi);const i=T.trackList?.scrollTop||0;po(),ya(),T.trackList&&(T.trackList.scrollTop=i),Re("音乐信息已更新")}catch(i){console.warn("[xmas] music edit failed",i),Re("音乐信息保存失败，请重试")}finally{T.trackEditSave.disabled=!1}}async function u4(e){if($e){Re("分享页音乐为只读，不能删除");return}if(!e||!gn)return;if(gn.isProtected(e.id)){Re("默认曲目不可删除");return}const t=e.uploaded?"这首歌的上传文件也会从本机音乐库移除，删除后不可恢复。":"删除后这首歌将不再显示在歌单中。";if(!window.confirm(`确定删除《${e.title}》吗？
${t}`))return;const n=Zt?.trackId===e.id,i=T.trackList?.scrollTop||0;try{const s=await gn.removeTrack(e.id);await Zt?.updatePlaylist(us(),xi),s?.url&&URL.revokeObjectURL(s.url),Ao===e.id&&po(),ya(),T.trackList&&(T.trackList.scrollTop=i),Re(n?"已删除，并切回默认曲目":"已删除曲目")}catch(s){console.warn("[xmas] music delete failed",s),Re("删除失败，请重试"),ya()}}function d4(e){return new Promise((t,n)=>{const i=new Audio;let s=!1;const r=(o,l)=>{s||(s=!0,window.clearTimeout(a),i.onloadedmetadata=null,i.onerror=null,i.removeAttribute("src"),i.load(),o?t():n(l))},a=window.setTimeout(()=>r(!1,new Error("读取音频超时")),15e3);i.preload="metadata",i.onloadedmetadata=()=>r(!0),i.onerror=()=>r(!1,new Error("当前浏览器无法播放该音频")),i.src=e})}async function f4(e){if($e){Re("分享页音乐为只读，不能上传");return}if(Kr||!gn)return;const t=[...e];if(!t.length)return;const n=ss-us().length;if(n<=0){Re(`歌单已保存 ${ss} 首音乐，请先删除一首再上传`);return}const i=t.slice(0,n),s=t.length-i.length;let r=0,a=0;Kr=!0,ya();for(const o of i){let l=null;try{if(!o.size)throw new Error("音频文件为空");const c=typeof o.type=="string"&&o.type.startsWith("audio/"),h=/\.(mp3|m4a|aac|ogg|oga|flac|wav|weba|opus|webm)$/i.test(o.name);if(!c&&!h)throw new Error("不是支持的音频文件");l=URL.createObjectURL(o),await d4(l);const u=(o.name.replace(/\.[^.]+$/,"").trim()||"未命名音乐").slice(0,80);await gn.addUpload({title:u,artist:"未知歌手",fileName:o.name,mime:o.type||"",size:o.size,blob:o},l),l=null,r+=1}catch(c){l&&URL.revokeObjectURL(l),a+=1,console.warn("[xmas] music upload skipped",o.name,c)}}Kr=!1,r&&await Zt?.updatePlaylist(us(),xi),ya(),T.settingsPanel.classList.contains("open")&&T.trackList&&(T.trackList.scrollTop=T.trackList.scrollHeight),r&&Re(`已上传 ${r} 首音乐`),s&&Re(`歌单最多保存 ${ss} 首，已忽略 ${s} 个文件`,3600),a&&Re(`${a} 个文件无法作为音乐播放或保存`,3600)}function E0(e){if(!e)return;const t=e.querySelector(".track-btn.active");if(!t)return;const n=e.getBoundingClientRect(),i=t.getBoundingClientRect();i.top<n.top?e.scrollTop+=i.top-n.top:i.bottom>n.bottom&&(e.scrollTop+=i.bottom-n.bottom)}function kf(){T.settingsPanel.classList.contains("open")&&E0(T.trackList),T.musicPickerPanel.classList.contains("open")&&E0(T.musicPickerList)}function _i(e){const t=!!e.playing,n=!!e.muted,i=us().find(o=>o.id===e.trackId),s=i?.title||"背景音乐",r=i?.artist||"",a=t?"暂停背景音乐":"播放背景音乐";T.musicBtn.classList.toggle("playing",t&&!n),T.musicBtn.classList.toggle("active",t&&!n),T.musicBtn.title=i?`${a} · ${i.title}`:a,T.musicBtn.setAttribute("aria-label",a),T.muteBtn.classList.toggle("muted",n),T.muteBtn.textContent=n?"×":"♪",T.volumeRange.value=String(Math.round((e.volume??.46)*100)),T.volumeValue.textContent=String(Math.round((e.volume??.46)*100)),Oa(".track-btn").forEach(o=>{o.classList.toggle("active",o.dataset.track===e.trackId),o.classList.toggle("playing",o.dataset.track===e.trackId&&t)}),T.musicDockTitle&&(T.musicDockTitle.textContent=s),T.musicPickerTitle&&(T.musicPickerTitle.textContent=s),T.musicPickerArtist&&(T.musicPickerArtist.textContent=r),T.musicPickerBtn&&(T.musicPickerBtn.setAttribute("aria-label",`打开背景音乐歌单，当前 ${s}`),T.musicPickerBtn.title=`背景音乐 · ${s}`),T.musicPickerToggle&&(T.musicPickerToggle.classList.toggle("playing",t),T.musicPickerToggle.setAttribute("aria-label",a),T.musicPickerToggle.title=t?"暂停":"播放"),T.musicPickerMute&&(T.musicPickerMute.classList.toggle("muted",n),T.musicPickerMute.textContent=n?"×":"♪",T.musicPickerMute.setAttribute("aria-label",n?"取消静音":"静音"),T.musicPickerMute.title=n?"取消静音":"静音"),kf()}function i_(){er(),T.settingsPanel.classList.add("open"),T.panelScrim.classList.add("open"),T.settingsPanel.setAttribute("aria-hidden","false"),T.settingsBtn.classList.add("active"),document.body.classList.add("settings-open"),window.requestAnimationFrame(kf)}function Ks(){T.settingsPanel.classList.remove("open"),T.panelScrim.classList.remove("open"),T.settingsPanel.setAttribute("aria-hidden","true"),T.settingsBtn.classList.remove("active"),document.body.classList.remove("settings-open")}function p4(){document.body.classList.add("shared-view"),T.sharedBadge&&(T.sharedBadge.hidden=!1),T.shareBtn&&(T.shareBtn.hidden=!0);for(const e of[T.inputMain,T.inputSub,T.inputFireText,T.toggleFireText,T.toggleMainTitle,T.toggleSubTitle])e&&(e.disabled=!0);T.musicUploadBtn&&(T.musicUploadBtn.disabled=!0)}function s_(){T.shareSummaryTracks&&(T.shareSummaryTracks.textContent=String(us().length));const e=Ni?.initialized?Ni.orbs.length:50;T.shareSummaryPhotos&&(T.shareSummaryPhotos.textContent=String(e))}function mo(e){for(const[t,n]of[["intro",T.shareIntro],["working",T.shareWorking],["error",T.shareError],["result",T.shareResult]])n&&(n.hidden=t!==e)}function r_(){$e||Rs||!T.shareModal||(Ks(),er(),Rs=!1,Co="",T.shareStart.disabled=!1,T.shareClose.disabled=!1,s_(),mo("intro"),T.shareModal.classList.add("open"),T.shareModal.setAttribute("aria-hidden","false"))}function so(){Rs||!T.shareModal||(T.shareModal.classList.remove("open"),T.shareModal.setAttribute("aria-hidden","true"))}async function m4(){if(Co)try{await navigator.clipboard.writeText(Co),Re("分享链接已复制")}catch{try{T.shareLink.focus(),T.shareLink.select(),document.execCommand("copy")?Re("分享链接已复制"):Re("请长按或手动复制分享链接",3200)}catch{Re("请长按或手动复制分享链接",3200)}}}async function dd(){if(!($e||Rs)){Rs=!0,T.shareStart.disabled=!0,T.shareClose.disabled=!0,mo("working");try{const e=await sT({settings:tt,musicLibrary:gn,memoryGallery:Ni}),t=await oT(e);let n;try{n=await n4({url:t.url,title:e.settings.mainTitle,subtitle:e.settings.subTitle})}catch(i){throw new Error(`分享已保存，但海报绘制失败：${i.message||"请重试"}`)}Co=t.url,T.sharePoster.src=n,T.shareLink.value=t.url,T.shareDownload.href=n,T.shareDownload.download="christmas-tree-share-poster.png",mo("result"),Re("分享已保存，海报已生成")}catch(e){console.warn("[xmas] share publish failed",e),T.shareErrorText.textContent=e.message||"分享发布失败，请稍后重试",mo("error")}finally{Rs=!1,T.shareStart.disabled=!1,T.shareClose.disabled=!1}}}function g4(e){T.shareGate&&(e&&T.shareGateMessage&&(T.shareGateMessage.textContent=e),T.shareGate.classList.add("open"),T.shareGate.setAttribute("aria-hidden","false"),T.loading?.classList.add("done"),document.documentElement.classList.remove("boot-loading"))}function _4(){!Ls||!T.musicPickerPanel||(T.musicPickerPanel.classList.add("open"),T.musicPickerPanel.setAttribute("aria-hidden","false"),T.musicPickerBtn.setAttribute("aria-expanded","true"),document.body.classList.add("music-picker-open"),window.requestAnimationFrame(kf))}function er(){T.musicPickerPanel.classList.remove("open"),T.musicPickerPanel.setAttribute("aria-hidden","true"),T.musicPickerBtn.setAttribute("aria-expanded","false"),document.body.classList.remove("music-picker-open")}function v4(){T.musicPickerPanel.classList.contains("open")?er():_4()}function a_(){if(T.wishHistory.innerHTML="",!fo.length){const t=document.createElement("div");t.textContent="还没有愿望 · 让第一颗星替你收好",T.wishHistory.appendChild(t);return}const e=document.createElement("div");e.textContent="最近的愿望",T.wishHistory.appendChild(e);for(const t of fo.slice(0,3)){const n=document.createElement("div"),i=new Date(t.date),s=Number.isNaN(i.getTime())?"":`${String(i.getMonth()+1).padStart(2,"0")}.${String(i.getDate()).padStart(2,"0")}`;n.innerHTML=`${s?`<span>${s}</span> · `:""}<span></span>`,n.querySelector("span:last-child").textContent=t.text,T.wishHistory.appendChild(n)}}function o_(){!re||re.phase!=="tree"||(a_(),T.wishModal.classList.add("open"),T.wishModal.setAttribute("aria-hidden","false"),window.setTimeout(()=>T.wishInput.focus(),220))}function go(){T.wishModal.classList.remove("open"),T.wishModal.setAttribute("aria-hidden","true")}function T0(){const e=T.wishInput.value.trim();if(!e){T.wishInput.focus(),Re("先写下一个心愿吧 ✦");return}fo=[{text:e,date:new Date().toISOString()},...fo].slice(0,30),w_(fo),T.wishInput.value="",go(),re?.triggerWishBurst(),y4(e),a_()}function y4(e){const t=T.starHit.getBoundingClientRect(),n=document.createElement("div");n.className="wish-float",n.textContent=e,n.style.left=`${t.left+t.width/2}px`,n.style.top=`${t.top+t.height/2}px`,document.getElementById("app").appendChild(n),window.setTimeout(()=>n.remove(),4200)}function Hc(e){e==="scatter"?(T.topHint.textContent="拖动 旋转 · 缩放 · 点击行星 / 核心 进入回忆",T.scatterLabel.textContent="聚拢圣诞树",T.bottomTip.textContent="拖动旋转 · 缩放 · 点击行星/核心进入回忆 · 空白处聚拢",T.titleWrap.classList.remove("show")):(e==="tree"||e==="build")&&(T.topHint.textContent="点击 散开 / 聚拢 · 拖动 旋转",T.scatterLabel.textContent="散开成星河",T.bottomTip.textContent="拖动旋转 · 滚轮缩放 · 点击树身散开")}function l_(){for(const e of ac)window.clearTimeout(e);ac=[],Ji&&cancelAnimationFrame(Ji),Ji=0}function x4(){l_(),rc=!0,Ro=!1,Gc(),T.titleWrap.classList.remove("show"),T.titleWrap.classList.add("soft-return"),T.titleWrap.offsetWidth;let e=!1;const t=()=>{e||re?.phase!=="tree"||(e=!0,Ji&&(cancelAnimationFrame(Ji),Ji=0),T.titleWrap.classList.add("show"),Ro=!0,ac.push(window.setTimeout(()=>{if(re?.phase==="tree"){if(tt.hideIntroText){xa();return}Vc({soft:!0})}},220)))},n=()=>{if(re?.phase!=="tree"){Ji=0;return}const s=re?.getState?.()?.morph??re?.morph??1,r=!re?.layoutTransition;if(s<=a4&&r){t();return}Ji=requestAnimationFrame(n)};Ji=requestAnimationFrame(n),ac.push(window.setTimeout(()=>{re?.phase==="tree"&&t()},3600))}function M4(e){Hc(e),En?.setGalaxyMode(e==="scatter"),e==="tree"&&(Z2?x4():window.setTimeout(()=>{T.titleWrap.classList.add("show")},530)),e==="scatter"&&(l_(),T.titleWrap.classList.remove("show","soft-return"),T.fireworkCopy.classList.remove("soft-return"),xa(),Gc(),En?.clearText())}function S4(){const e=T.mainTitle;let t=!1,n=0;const i=()=>{window.setTimeout(()=>{tt.hideIntroText||re?.phase!=="tree"||rc||(rc=!0,Vc({soft:T.titleWrap.classList.contains("soft-return")}))},150)},s=()=>{t||(t=!0,e.removeEventListener("animationend",r),window.clearTimeout(n),Ro=!0,i())},r=a=>{a.animationName==="titleWrite"&&s()};e.addEventListener("animationend",r),n=window.setTimeout(s,600+K2+400)}function b4(){Hc("tree"),Z2=!0,T.titleWrap.classList.remove("soft-return"),Ro=!1,window.setTimeout(()=>T.titleWrap.classList.add("show"),600),S4()}async function fd(){if(!Ls){Ls=!0,document.body.classList.add("stage-live"),T.intro.classList.add("gone"),window.setTimeout(()=>{T.intro.style.display="none",document.body.classList.add("intro-done")},1100),T.birthFlash.classList.remove("play"),T.birthFlash.offsetWidth,T.birthFlash.classList.add("play"),window.setTimeout(()=>T.birthFlash.classList.remove("play"),1900),re?.enter(),En?.setIntroMode(!1),En?.start(),tt.gestureEnabled&&Ps?.start();try{await Zt?.unlock(),await Zt?.play()}catch(e){console.warn("[xmas] audio unavailable",e)}Hc("tree"),window.setTimeout(()=>{T.loading.classList.add("done")},180)}}function c_(e){if(!Ls)return;const t=document.getElementById("app");t&&(t.scrollLeft=0,t.scrollTop=0),Ni||(Ni=new Fb(Q("#memoryCanvas"),{theme:Ii,readOnly:$e,snapshot:hd,onClose:()=>{document.body.classList.remove("memory-open"),re?.setPaused(!1)}})),Ni.setTheme(Ii),Ni.open(e),document.body.classList.add("memory-open"),re?.setPaused(!0)}function w4(e){if(!Ls||!re||re.phase!=="scatter"||Ni?.opened)return!1;const t=re.getMemoryTargetByIndex(e);return t?(c_(t),!0):!1}function A0(e){const t=e||"Merry Christmas";T.mainTitle.textContent=t,T.mainTitle.setAttribute("aria-label",t),Po=!0}function Xh(){T.titleWrap.classList.toggle("hide-main",!!tt.hideMainTitle),T.titleWrap.classList.toggle("hide-sub",!!tt.hideSubTitle)}function oc(){const e=(tt.fireworkText||"").split(/[\/｜|\n]/).map(i=>i.trim()).filter(Boolean).slice(0,5);let t=0;const n=e.map((i,s)=>{const r=document.createElement("span");r.className="fw-line";for(const a of Array.from(i)){const o=document.createElement("span");o.className="fw-char",o.textContent=a,o.style.setProperty("--i",String(t++)),o.style.setProperty("--line",String(s)),r.appendChild(o)}return r});return T.fireworkCopy.replaceChildren(...n),e.length}function xa(){T.fireworkCopy.classList.remove("show"),T.fireworkCopy.setAttribute("aria-hidden","true")}function Vc({soft:e=!1}={}){if(tt.hideIntroText){xa();return}if(!oc()){xa();return}T.fireworkCopy.classList.toggle("soft-return",e),T.fireworkCopy.classList.remove("show"),T.fireworkCopy.offsetWidth,T.fireworkCopy.classList.add("show"),T.fireworkCopy.setAttribute("aria-hidden","false")}function E4(){J2(Ii),o4(),Q2(),t_(),e_(),ud(),ya(),T.inputMain.value=tt.mainTitle,T.inputSub.value=tt.subTitle,T.inputFireText.value=tt.fireworkText,oc(),T.toggleFireText.checked=!tt.hideIntroText,T.toggleMainTitle.checked=!tt.hideMainTitle,T.toggleSubTitle.checked=!tt.hideSubTitle,T.toggleGesture.checked=!!tt.gestureEnabled,A0(tt.mainTitle),T.subTitle.textContent=tt.subTitle||"为你点亮一棵圣诞树",Xh(),T.snowRange.value=String(tt.snow),T.snowValue.textContent=qf(tt.snow),T.volumeRange.value=String(tt.volume),T.volumeValue.textContent=String(tt.volume),T.intro.addEventListener("click",fd),document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&(Ls||(e.preventDefault(),fd())),e.key==="Escape"){if(T.shareModal?.classList.contains("open")){e.preventDefault(),e.stopPropagation(),Rs||so();return}if(T.gestureGuideModal.classList.contains("open")){e.preventDefault(),e.stopPropagation(),Wh();return}if(T.trackEditModal.classList.contains("open")){e.preventDefault(),e.stopPropagation(),po();return}if(T.musicPickerPanel.classList.contains("open")){e.preventDefault(),e.stopPropagation(),er();return}go(),Ks()}}),T.settingsBtn.addEventListener("click",e=>{e.stopPropagation(),T.settingsPanel.classList.contains("open")?Ks():i_()}),T.closeSettings.addEventListener("click",Ks),T.panelScrim.addEventListener("click",Ks),T.scatterBtn.addEventListener("click",e=>{e.stopPropagation(),re?.toggle()}),T.starHit.addEventListener("click",e=>{e.stopPropagation(),o_()}),T.musicBtn.addEventListener("click",async e=>{e.stopPropagation(),Zt&&(await Zt.toggle(),_i(Zt.state()))}),T.musicPickerBtn.addEventListener("click",e=>{e.stopPropagation(),v4()}),T.musicPickerClose.addEventListener("click",e=>{e.stopPropagation(),er()}),T.musicPickerScrim.addEventListener("click",er),T.musicPickerToggle.addEventListener("click",async e=>{e.stopPropagation(),Zt&&(await Zt.toggle(),_i(Zt.state()))}),T.musicPickerPrev.addEventListener("click",async e=>{e.stopPropagation(),Zt&&(await Zt.previous(),_i(Zt.state()))}),T.musicPickerNext.addEventListener("click",async e=>{e.stopPropagation(),Zt&&(await Zt.next(),_i(Zt.state()))}),T.musicPickerMute.addEventListener("click",e=>{e.stopPropagation(),Zt?.toggleMute(),tt.muted=Zt?.state().muted??!tt.muted,Fe(),_i(Zt?.state?.()||{playing:!1,muted:tt.muted,volume:tt.volume/100,trackId:tt.musicTrack})}),T.fullBtn.addEventListener("click",async e=>{e.stopPropagation();try{document.fullscreenElement?(await document.exitFullscreen(),T.fullBtn.classList.remove("active")):(await document.documentElement.requestFullscreen(),T.fullBtn.classList.add("active"))}catch{Re("当前浏览器不支持全屏")}}),document.addEventListener("fullscreenchange",()=>{T.fullBtn.classList.toggle("active",!!document.fullscreenElement)}),T.shareBtn?.addEventListener("click",e=>{e.stopPropagation(),r_()}),T.shareClose?.addEventListener("click",so),T.shareModal?.addEventListener("click",e=>{e.target===T.shareModal&&so()}),T.shareStart?.addEventListener("click",dd),T.shareRetry?.addEventListener("click",dd),T.shareCancel?.addEventListener("click",so),T.shareCopy?.addEventListener("click",m4),T.shareAgain?.addEventListener("click",()=>{Rs||(Co="",s_(),mo("intro"))}),T.inputMain.addEventListener("input",e=>{$e||(tt.mainTitle=e.target.value,A0(e.target.value),Fe())}),T.inputSub.addEventListener("input",e=>{$e||(tt.subTitle=e.target.value,T.subTitle.textContent=e.target.value,Fe())}),T.inputFireText.addEventListener("input",e=>{if($e)return;tt.fireworkText=e.target.value,oc()||xa(),Fe()}),T.toggleFireText.addEventListener("change",e=>{$e||(tt.hideIntroText=!e.target.checked,Fe(),tt.hideIntroText?(xa(),En?.clearText()):Ls&&re?.phase==="tree"&&Ro&&(rc=!0,Vc({soft:T.titleWrap.classList.contains("soft-return")})))}),T.toggleMainTitle.addEventListener("change",e=>{$e||(tt.hideMainTitle=!e.target.checked,Xh(),Fe())}),T.toggleSubTitle.addEventListener("change",e=>{$e||(tt.hideSubTitle=!e.target.checked,Xh(),Fe())}),T.toggleGesture.addEventListener("change",e=>{tt.gestureEnabled=e.target.checked,Fe(),tt.gestureEnabled?Ls&&Ps?.start():Ps?.stop()}),T.snowRange.addEventListener("input",e=>{tt.snow=Number(e.target.value),T.snowValue.textContent=qf(tt.snow),En?.setSnow(tt.snow),Fe()}),T.fwColor.addEventListener("input",e=>{tt.fireworkColor=e.target.value,tt.fireworkMode!=="custom"&&(tt.fireworkMode="custom",ud()),En?.setFireworkMode(tt.fireworkMode,tt.fireworkColor),Fe()}),T.wishClose.addEventListener("click",go),T.wishModal.addEventListener("click",e=>{e.target===T.wishModal&&go()}),T.wishSubmit.addEventListener("click",T0),T.wishInput.addEventListener("keydown",e=>{e.key==="Enter"&&T0()}),T.volumeRange.addEventListener("input",e=>{tt.volume=Number(e.target.value),tt.muted=tt.volume===0,T.volumeValue.textContent=String(tt.volume),Zt?.setVolume(tt.volume/100),tt.muted&&Zt?.setMuted(!0),Fe(),_i(Zt?.state?.()||{playing:!1,muted:tt.muted,volume:tt.volume/100,trackId:tt.musicTrack})}),T.muteBtn.addEventListener("click",()=>{Zt?.toggleMute(),tt.muted=Zt?.state().muted??!tt.muted,Fe(),_i(Zt?.state())}),T.musicUploadBtn.addEventListener("click",()=>{T.musicUploadBtn.disabled||T.musicFileInput.click()}),T.musicFileInput.addEventListener("change",async e=>{const t=[...e.target.files];e.target.value="",await f4(t)}),T.trackEditClose.addEventListener("click",po),T.trackEditSave.addEventListener("click",w0),T.trackEditModal.addEventListener("click",e=>{e.target===T.trackEditModal&&po()});for(const e of[T.trackEditTitle,T.trackEditArtist])e.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),w0())});T.gestureClose?.addEventListener("click",e=>{e.stopPropagation(),tt.gestureEnabled=!1,T.toggleGesture.checked=!1,Fe(),Ps?.stop()}),T.gestureClose?.addEventListener("pointerdown",e=>{e.stopPropagation()}),T.gestureGuideBtn?.addEventListener("click",e=>{e.stopPropagation(),b0(T.gestureGuideBtn)}),T.gestureGuideBtn?.addEventListener("pointerdown",e=>{e.stopPropagation()}),T.gestureGuideSettingsBtn?.addEventListener("click",()=>{b0(T.gestureGuideSettingsBtn)}),T.gestureGuideClose.addEventListener("click",Wh),T.gestureGuideModal.addEventListener("click",e=>{e.target===T.gestureGuideModal&&Wh()}),document.addEventListener("pointerdown",e=>{T.shareModal?.classList.contains("open")||T.gestureGuideModal.classList.contains("open")||T.trackEditModal.classList.contains("open")||(T.settingsPanel.classList.contains("open")&&!T.settingsPanel.contains(e.target)&&!T.settingsBtn.contains(e.target)&&!T.gestureHud.contains(e.target)&&Ks(),T.musicPickerPanel.classList.contains("open")&&!T.musicPickerPanel.contains(e.target)&&!T.musicPickerBtn.contains(e.target)&&er())})}async function T4(){document.documentElement.classList.remove("boot-loading");let e;try{e=await iT()}catch{e={kind:"locked",message:"暂时无法读取分享内容，请检查网络后重试。"}}if(e.kind==="locked"){g4(e.message);return}if(e.kind==="shared"){$e=!0,_0=e.snapshot,aT(tt,e.snapshot.settings),Ii=Bl(tt),document.body.classList.add("shared-view");try{hd=await Db(e.snapshot.memory)}catch(t){console.warn("[xmas] memory snapshot unavailable",t),hd=null}gn=new sm;try{await gn.loadSnapshot(e.snapshot.music)}catch(t){console.warn("[xmas] music snapshot unavailable",t)}}else gn=new sm,await gn.load();E4(),$e&&p4();try{En=new yb(T.ambience,{settings:tt,theme:Ii}),Zt=new Bb({playlist:us(),volume:tt.volume,muted:tt.muted,trackId:tt.musicTrack,onStateChange:i=>{tt.volume=Math.round((i.volume??.46)*100),tt.muted=i.muted,tt.musicTrack=i.trackId,Fe(),_i(i)},onError:i=>Re(i,3600)}),re=new _b(T.scene,{settings:tt,starElement:T.starHit,onPhase:M4,onTreeReady:b4,onMemoryRequest:c_}),Ps=new OE({video:T.gestureVideo,hud:T.gestureHud,poseEl:T.gesturePose,statusEl:T.gestureStatus,modeEl:T.gestureMode,hintEl:T.gestureHint,handsEl:T.gestureHands,getScene:()=>re,getMemory:()=>Ni,openMemoryByIndex:w4,isBlocked:()=>T.settingsPanel.classList.contains("open")||document.body.classList.contains("music-picker-open")||!!document.querySelector(".modal.open"),onError:i=>{tt.gestureEnabled=!1,T.toggleGesture.checked=!1,Fe(),Re(i,3600)}}),window.addEventListener("pagehide",()=>Ps?.stop()),re.setTheme(Ii),re.setLightsMode(),En.setTheme(Ii),En.setSnow(tt.snow),En.setFireworkMode(tt.fireworkMode,tt.fireworkColor),En.start(),Hc("tree"),tt.muted&&T.muteBtn.classList.add("muted"),_i({playing:!1,muted:tt.muted,volume:tt.volume/100,trackId:tt.musicTrack}),document.fonts?.ready&&document.fonts.ready.then(()=>{Po=!0,T.titleWrap.classList.contains("show")&&!T.titleWrap.classList.contains("soft-return")&&(kl(),x0()),window.setTimeout(()=>T.loading.classList.add("done"),120)}),window.setTimeout(()=>T.loading.classList.add("done"),700);let t=T.titleWrap.classList.contains("show");new MutationObserver(()=>{const i=T.titleWrap.classList.contains("show"),s=T.titleWrap.classList.contains("soft-return");i?!t&&!s&&(kl(),x0()):Gc(),t=i}).observe(T.titleWrap,{attributes:!0,attributeFilter:["class"]}),window.addEventListener("resize",()=>{Po=!0,T.titleWrap.classList.contains("show")&&!T.titleWrap.classList.contains("soft-return")&&kl()}),window.__tree={get scene(){return re},get ambience(){return En},get audio(){return Zt},get musicLibrary(){return gn},get gesture(){return Ps},settings:()=>tt,theme:()=>Ii,enter:fd,scatter:()=>re?.scatter(),gather:()=>re?.gather(),toggle:()=>re?.toggle(),openSettings:i_,closeSettings:Ks,openWish:o_,closeWish:go,showText:i=>{i&&(tt.fireworkText=i,oc()),Vc()},state:()=>re?.getState(),shared:()=>$e,get memory(){return Ni},get sharedSnapshot(){return _0},openShare:r_,closeShare:so,publishShare:dd}}catch(t){console.error(t),T.loading.innerHTML='<span class="loading-star">✦</span><span>星光暂时无法点亮，请刷新页面重试</span>',T.loading.classList.remove("done")}}T4();
