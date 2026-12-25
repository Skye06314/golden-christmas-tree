(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Uf="modulepreload",Nf=function(n,t){return new URL(n,t).href},sh={},Yu=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=Promise.allSettled(e.map(c=>{if(c=Nf(c,i),c in sh)return;sh[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let g=a.length-1;g>=0;g--){const v=a[g];if(v.href===c&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":Uf,h||(m.as="script"),m.crossOrigin="",m.href=c,l&&m.setAttribute("nonce",l),document.head.appendChild(m),h)return new Promise((g,v)=>{m.addEventListener("load",g),m.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},ba=50,Cs=200;function Bf(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function Ff(){try{if(globalThis.crypto?.randomUUID)return`w-${crypto.randomUUID()}`}catch{}return`w-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function br(n){return typeof n!="string"?"":Array.from(n.replace(/\u0000/g,"").trim()).slice(0,ba).join("")}function Of(n){const t=new Date(n);return Number.isNaN(t.getTime())?new Date().toISOString():t.toISOString()}function $n(n,{limit:t=Cs}={}){if(!Array.isArray(n))return[];const e=new Set,i=[];for(const s of n){if(!s||typeof s!="object")continue;const r=br(s.text);if(!r)continue;const a=Of(s.date);let o=typeof s.id=="string"&&/^[A-Za-z0-9_-]{4,80}$/.test(s.id)?s.id:`w-legacy-${Bf(`${a}|${r}`)}`;if(e.has(o)&&(o=`${o}-${i.length}`),e.add(o),i.push({id:o,text:r,date:a}),i.length>=t)break}return i}function kf(n){return{id:Ff(),text:br(n),date:new Date().toISOString()}}function zf(n){const t=new Date(n);if(Number.isNaN(t.getTime()))return"";const e=new Date,i=r=>String(r).padStart(2,"0"),s=`${i(t.getMonth()+1)}.${i(t.getDate())}`;return t.getFullYear()===e.getFullYear()?s:`${t.getFullYear()}.${s}`}const Gf="golden-xmas-settings-v1",qu="golden-xmas-wishes-v1",ll=[{id:"rose",name:"玫瑰",main:"#ff8eb5",light:"#ffd1e2",accent:"#ff567f",star:"#ffe7f1",colors:["#ff6f9f","#ff9dc4","#ffc2d8","#fff0f6"]},{id:"coral",name:"珊瑚",main:"#ff8a70",light:"#ffcbb2",accent:"#ff5f45",star:"#ffe1cf",colors:["#ff6a4d","#ff9277","#ffc5a8","#fff2e6"]},{id:"amber",name:"琥珀",main:"#ffb057",light:"#ffe0a8",accent:"#ff8a26",star:"#fff0c8",colors:["#ff972f","#ffb45f","#ffd49a","#fff4dc"]},{id:"gold",name:"鎏金",main:"#ffd27a",light:"#ffe9b8",accent:"#ff9a3c",star:"#ffe9a0",colors:["#ffd27a","#ffe9a0","#ff9a3c","#ffeecb"]},{id:"mint",name:"薄荷",main:"#6ce6bd",light:"#d0fff0",accent:"#3acf9e",star:"#e8fff8",colors:["#45d6ac","#7de8c6","#bdf8e3","#effff9"]},{id:"pine",name:"松绿",main:"#51cf82",light:"#c6f5d7",accent:"#20a95a",star:"#e3ffec",colors:["#26b967","#5edb8d","#a9f2c2","#ebfff2"]},{id:"cyan",name:"青岚",main:"#6fdcea",light:"#d4fbff",accent:"#37bfd6",star:"#e9feff",colors:["#49c9dc","#7fe1ee","#baf4fa","#ecfeff"]},{id:"azure",name:"星蓝",main:"#7faeff",light:"#d6e4ff",accent:"#4f83ff",star:"#eef4ff",colors:["#5f92ff","#8db8ff","#c5d9ff","#f1f6ff"]},{id:"violet",name:"紫晶",main:"#ab8cff",light:"#e5dbff",accent:"#835dff",star:"#f2ecff",colors:["#906cff","#b69aff","#dbcaff","#f5f0ff"]},{id:"lilac",name:"丁香",main:"#d9a5ff",light:"#f3e0ff",accent:"#c274ff",star:"#fbf2ff",colors:["#c98cff","#deaefa","#efd4ff","#fcf5ff"]},{id:"ivory",name:"月白",main:"#e8e7e1",light:"#ffffff",accent:"#c8c6bd",star:"#fffdf4",colors:["#d7d5cb","#ecebe4","#fffdf4","#ffffff"]},{id:"rainbow",name:"流彩",main:"#ffd27a",light:"#fff3cf",accent:"#ff9a3c",star:"#fff7de",colors:["#ff7b9c","#ffd36e","#7df1d0","#a9c7ff"]}],rh={warm:{name:"暖白",colors:["#fff6df","#ffe9bc","#ffd79a","#ffffff","#ffcf8a"]},gold:{name:"金色",colors:["#ffc75f","#ffdf9a","#ff9e3d","#fff1c7","#ffb755"]},color:{name:"彩色",colors:["#ff6b76","#7ce2ac","#7fb8ff","#ffd166","#e2a0ff"]},ice:{name:"冰蓝",colors:["#9fe4ff","#5cc8ff","#c8f4ff","#ffffff","#2aa8ff"]},rose:{name:"玫瑰",colors:["#ffc1da","#ff8eb5","#ff5f96","#fff0f6","#ffb0d0"]},emerald:{name:"翡翠",colors:["#9df5cf","#55dfa7","#25c487","#effff8","#8df0cb"]},violet:{name:"紫晶",colors:["#d8bfff","#b18cff","#8f5fff","#f7f0ff","#cbb0ff"]},sunset:{name:"落日",colors:["#ffd0a8","#ff9f6b","#ff7b47","#fff2e3","#ffbe8e"]}},Mo=[{id:"midnight",name:"深夜蓝",value:"#071421"},{id:"navy",name:"藏青",value:"#0d1b2a"},{id:"ink",name:"墨黑",value:"#080b10"},{id:"slate",name:"灰蓝",value:"#182633"},{id:"forest",name:"松林绿",value:"#0f231d"},{id:"plum",name:"葡萄紫",value:"#21182b"}],Pt={centerX:0,centerY:0,centerZ:-10,diskRadius:240,armCount:8,cameraOffsetX:42,cameraOffsetY:54,cameraOffsetZ:84,targetOffsetX:9.6,targetOffsetY:0},Vf=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Ku=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],mc=n=>{const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Hf=[Pt.cameraOffsetX,Pt.cameraOffsetY,Pt.cameraOffsetZ],Wf=[Pt.targetOffsetX,Pt.targetOffsetY,0],pr=mc(Vf(Wf,Hf)),ju=mc(Ku(pr,[0,1,0])),Xf=mc(Ku(ju,pr)),$f=[-pr[0],-pr[1],-pr[2]],Oe={right:ju,up:Xf,out:$f,planeCos:Math.cos(-25*Math.PI/180),planeSin:Math.sin(-25*Math.PI/180)},vt={tree:{height:17.4,baseRadius:7.4,tiers:28,branchesPerTier:9,count:56e3,mobileCount:28e3,topY:8.2,starY:9.35},camera:{fov:42,position:[0,2.2,30.4],target:[0,-.5,0],minDistance:19.5,maxDistance:42,mobileDistance:36.5,mobileFov:50},buildDuration:7.8,scene:{autoRotate:.05,resumeDelay:2.6},snow:{baseCount:260,maxCount:1800},fireworks:{minDelay:2.1,maxDelay:5.2,maxAlive:5,palette:["#ffd27a","#ffc15e","#ffe8b0","#ff9d5c","#ff8b8b","#ff9fd4","#bca7ff","#8cd8ff","#8ff0c5","#fff4d2"]},meteors:{minDelay:3.2,maxDelay:8.5,angle:31,palette:["#fff5dc","#ffe6ad","#cfe0ff","#ead7ff","#ffd27a"]}},Yf={themeId:"gold",customMain:"#ffd27a",lightsMode:"warm",backgroundMode:"scene",backgroundColor:"#071421",mainTitle:"Merry Christmas",subTitle:"为你点亮一棵圣诞树",fireworkText:"To：亲爱的你/冬日浪漫加载完毕/愿平安与欢喜/一直落在你的身上/圣诞快乐！",hideIntroText:!1,hideMainTitle:!1,hideSubTitle:!1,gestureEnabled:!1,snow:55,fireworkMode:"random",fireworkColor:"#ffcf6f",musicTrack:"christmas-star",volume:46,muted:!1};function qf(){return{...Yf}}function Kf(n){try{localStorage.setItem(Gf,JSON.stringify(n))}catch{}}function jf(){try{const n=localStorage.getItem(qu),t=n?JSON.parse(n):[];return Array.isArray(t)?t.slice(0,Cs):[]}catch{return[]}}function Zu(n){try{localStorage.setItem(qu,JSON.stringify(n.slice(0,Cs)))}catch{}}function Ps(n){const t=ll.find(e=>e.id===n.themeId)||ll[4];if(n.themeId==="custom"){const e=n.customMain||"#ffd27a";return{...t,id:"custom",name:"自定色",main:e,light:Qn(e,"#ffffff",.55),accent:Qn(e,"#ff7a18",.35),star:Qn(e,"#ffffff",.72),colors:[Qn(e,"#ff9a2e",.25),e,Qn(e,"#ffffff",.45),Qn(e,"#ffffff",.8)]}}return t}function Qn(n,t,e){const i=cl(n),s=cl(t),r=Math.round(i[0]+(s[0]-i[0])*e),a=Math.round(i[1]+(s[1]-i[1])*e),o=Math.round(i[2]+(s[2]-i[2])*e);return`#${[r,a,o].map(l=>Math.max(0,Math.min(255,l)).toString(16).padStart(2,"0")).join("")}`}function cl(n){const t=n.replace("#",""),e=t.length===3?t.split("").map(i=>i+i).join(""):t;return[parseInt(e.slice(0,2),16),parseInt(e.slice(2,4),16),parseInt(e.slice(4,6),16)]}function ah(n){return n<=2?"关闭":n<22?"零星":n<42?"轻柔":n<65?"适中":n<84?"绵密":"大雪"}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gc="169",Zf=0,oh=1,Jf=2,Ju=1,Qf=2,Wi=3,Qi=0,Ke=1,ii=2,Ki=0,zn=1,Zt=2,lh=3,ch=4,tp=5,Ln=100,ep=101,ip=102,np=103,sp=104,rp=200,ap=201,op=202,lp=203,hl=204,ul=205,cp=206,hp=207,up=208,dp=209,fp=210,pp=211,mp=212,gp=213,vp=214,dl=0,fl=1,pl=2,Rs=3,ml=4,gl=5,vl=6,yl=7,Qu=0,yp=1,xp=2,vn=0,td=1,ed=2,id=3,io=4,bp=5,nd=6,sd=7,rd=300,Is=301,Ls=302,xl=303,bl=304,no=306,Na=1e3,Un=1001,_l=1002,ni=1003,_p=1004,Or=1005,Ei=1006,So=1007,Nn=1008,tn=1009,ad=1010,od=1011,_r=1012,vc=1013,Yn=1014,Di=1015,ji=1016,yc=1017,xc=1018,Ds=1020,ld=35902,cd=1021,hd=1022,Ai=1023,ud=1024,dd=1025,Ms=1026,Us=1027,bc=1028,_c=1029,fd=1030,Mc=1031,Sc=1033,_a=33776,Ma=33777,Sa=33778,wa=33779,Ml=35840,Sl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Cl=37496,Pl=37808,Rl=37809,Il=37810,Ll=37811,Dl=37812,Ul=37813,Nl=37814,Bl=37815,Fl=37816,Ol=37817,kl=37818,zl=37819,Gl=37820,Vl=37821,Ea=36492,Hl=36494,Wl=36495,pd=36283,Xl=36284,$l=36285,Yl=36286,Mp=3200,Sp=3201,wp=0,Ep=1,dn="",ne="srgb",xn="srgb-linear",wc="display-p3",so="display-p3-linear",Ba="linear",fe="srgb",Fa="rec709",Oa="p3",ts=7680,hh=519,Tp=512,Ap=513,Cp=514,md=515,Pp=516,Rp=517,Ip=518,Lp=519,ql=35044,uh="300 es",qi=2e3,ka=2001;class Gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dh=1234567;const mr=Math.PI/180,Mr=180/Math.PI;function Zi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function Ye(n,t,e){return Math.max(t,Math.min(e,n))}function Ec(n,t){return(n%t+t)%t}function Dp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Up(n,t,e){return n!==t?(e-n)/(t-n):0}function gr(n,t,e){return(1-e)*n+e*t}function Np(n,t,e,i){return gr(n,t,1-Math.exp(-e*i))}function Bp(n,t=1){return t-Math.abs(Ec(n,t*2)-t)}function Fp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Op(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function kp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function zp(n,t){return n+Math.random()*(t-n)}function Gp(n){return n*(.5-Math.random())}function Vp(n){n!==void 0&&(dh=n);let t=dh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hp(n){return n*mr}function Wp(n){return n*Mr}function Xp(n){return(n&n-1)===0&&n!==0}function $p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qp(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const gd={DEG2RAD:mr,RAD2DEG:Mr,generateUUID:Zi,clamp:Ye,euclideanModulo:Ec,mapLinear:Dp,inverseLerp:Up,lerp:gr,damp:Np,pingpong:Bp,smoothstep:Fp,smootherstep:Op,randInt:kp,randFloat:zp,randFloatSpread:Gp,seededRandom:Vp,degToRad:Hp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:$p,floorPowerOfTwo:Yp,setQuaternionFromProperEuler:qp,normalize:le,denormalize:Ti};class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,i,s,r,a,o,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],g=i[8],v=s[0],p=s[3],f=s[6],b=s[1],_=s[4],E=s[7],C=s[2],w=s[5],A=s[8];return r[0]=a*v+o*b+l*C,r[3]=a*p+o*_+l*w,r[6]=a*f+o*E+l*A,r[1]=c*v+h*b+d*C,r[4]=c*p+h*_+d*w,r[7]=c*f+h*E+d*A,r[2]=u*v+m*b+g*C,r[5]=u*p+m*_+g*w,r[8]=u*f+m*E+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,g=e*d+i*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wo.makeScale(t,e)),this}rotate(t){return this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wo=new Ht;function vd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kp(){const n=za("canvas");return n.style.display="block",n}const fh={};function Ta(n){n in fh||(fh[n]=!0,console.warn(n))}function jp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Zp(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jp(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ph=new Ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mh=new Ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qs={[xn]:{transfer:Ba,primaries:Fa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ne]:{transfer:fe,primaries:Fa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[so]:{transfer:Ba,primaries:Oa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(mh),fromReference:n=>n.applyMatrix3(ph)},[wc]:{transfer:fe,primaries:Oa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(mh),fromReference:n=>n.applyMatrix3(ph).convertLinearToSRGB()}},Qp=new Set([xn,so]),ie={enabled:!0,_workingColorSpace:xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Qp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=qs[t].toReference,s=qs[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return qs[n].primaries},getTransfer:function(n){return n===dn?Ba:qs[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(qs[t].luminanceCoefficients)}};function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Eo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let es;class tm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=za("canvas")),es.width=t.width,es.height=t.height;const i=es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=za("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ss(e[i]/255)*255):e[i]=Ss(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let em=0;class yd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(To(s[a].image)):r.push(To(s[a]))}else r=To(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function To(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let im=0;class ze extends Gs{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,i=Un,s=Un,r=Ei,a=Nn,o=Ai,l=tn,c=ze.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Zi(),this.name="",this.source=new yd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Na:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Na:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=rd;ze.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,i=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,E=(m+1)/2,C=(f+1)/2,w=(h+u)/4,A=(d+v)/4,I=(g+p)/4;return _>E&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=A/i):E>C?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=w/s,r=I/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=I/r),this.set(i,s,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nm extends Gs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new ze(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new yd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends nm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class xd extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sm extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==m||h!==g){let p=1-o;const f=l*u+c*m+h*g+d*v,b=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const C=Math.sqrt(_),w=Math.atan2(C,f*b);p=Math.sin(p*w)/C,o=Math.sin(o*w)/C}const E=o*b;if(l=l*p+u*E,c=c*p+m*E,h=h*p+g*E,d=d*p+v*E,p===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-o*m,t[e+2]=c*g+h*m+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ao.copy(this).projectOnVector(t),this.sub(Ao)}reflect(t){return this.sub(Ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ao=new O,gh=new qn;class jn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kr.copy(i.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),zr.subVectors(this.max,Ks),is.subVectors(t.a,Ks),ns.subVectors(t.b,Ks),ss.subVectors(t.c,Ks),nn.subVectors(ns,is),sn.subVectors(ss,ns),_n.subVectors(is,ss);let e=[0,-nn.z,nn.y,0,-sn.z,sn.y,0,-_n.z,_n.y,nn.z,0,-nn.x,sn.z,0,-sn.x,_n.z,0,-_n.x,-nn.y,nn.x,0,-sn.y,sn.x,0,-_n.y,_n.x,0];return!Co(e,is,ns,ss,zr)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,is,ns,ss,zr))?!1:(Gr.crossVectors(nn,sn),e=[Gr.x,Gr.y,Gr.z],Co(e,is,ns,ss,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ki=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,kr=new jn,is=new O,ns=new O,ss=new O,nn=new O,sn=new O,_n=new O,Ks=new O,zr=new O,Gr=new O,Mn=new O;function Co(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Mn.fromArray(n,r);const o=s.x*Math.abs(Mn.x)+s.y*Math.abs(Mn.y)+s.z*Math.abs(Mn.z),l=t.dot(Mn),c=e.dot(Mn),h=i.dot(Mn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const rm=new jn,js=new O,Po=new O;class Vs{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):rm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Po)),this.expandByPoint(js.copy(t.center).sub(Po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zi=new O,Ro=new O,Vr=new O,rn=new O,Io=new O,Hr=new O,Lo=new O;class Tc{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ro.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),rn.copy(this.origin).sub(Ro);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=rn.dot(this.direction),l=-rn.dot(Vr),c=rn.lengthSq(),h=Math.abs(1-a*a);let d,u,m,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ro).addScaledVector(Vr,u),m}intersectSphere(t,e){zi.subVectors(t.center,this.origin);const i=zi.dot(this.direction),s=zi.dot(zi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,i,s,r){Io.subVectors(e,t),Hr.subVectors(i,t),Lo.crossVectors(Io,Hr);let a=this.direction.dot(Lo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rn.subVectors(this.origin,t);const l=o*this.direction.dot(Hr.crossVectors(rn,Hr));if(l<0)return null;const c=o*this.direction.dot(Io.cross(rn));if(c<0||l+c>a)return null;const h=-o*rn.dot(Lo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,i,s,r,a,o,l,c,h,d,u,m,g,v,p){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,m,g,v,p)}set(t,e,i,s,r,a,o,l,c,h,d,u,m,g,v,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,m=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,m=l*d,g=c*h,v=c*d;e[0]=u+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,m=l*d,g=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,m=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(am,t,om)}lookAt(t,e,i){const s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),an.crossVectors(i,ai),an.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),an.crossVectors(i,ai)),an.normalize(),Wr.crossVectors(ai,an),s[0]=an.x,s[4]=Wr.x,s[8]=ai.x,s[1]=an.y,s[5]=Wr.y,s[9]=ai.y,s[2]=an.z,s[6]=Wr.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],g=i[2],v=i[6],p=i[10],f=i[14],b=i[3],_=i[7],E=i[11],C=i[15],w=s[0],A=s[4],I=s[8],V=s[12],y=s[1],M=s[5],R=s[9],D=s[13],L=s[2],z=s[6],U=s[10],W=s[14],G=s[3],it=s[7],st=s[11],rt=s[15];return r[0]=a*w+o*y+l*L+c*G,r[4]=a*A+o*M+l*z+c*it,r[8]=a*I+o*R+l*U+c*st,r[12]=a*V+o*D+l*W+c*rt,r[1]=h*w+d*y+u*L+m*G,r[5]=h*A+d*M+u*z+m*it,r[9]=h*I+d*R+u*U+m*st,r[13]=h*V+d*D+u*W+m*rt,r[2]=g*w+v*y+p*L+f*G,r[6]=g*A+v*M+p*z+f*it,r[10]=g*I+v*R+p*U+f*st,r[14]=g*V+v*D+p*W+f*rt,r[3]=b*w+_*y+E*L+C*G,r[7]=b*A+_*M+E*z+C*it,r[11]=b*I+_*R+E*U+C*st,r[15]=b*V+_*D+E*W+C*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],v=t[7],p=t[11],f=t[15];return g*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*m-i*l*m)+v*(+e*l*m-e*c*u+r*a*u-s*a*m+s*c*h-r*l*h)+p*(+e*c*d-e*o*m-r*a*d+i*a*m+r*o*h-i*c*h)+f*(-s*o*h-e*l*d+e*o*u+s*a*d-i*a*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],v=t[13],p=t[14],f=t[15],b=d*p*c-v*u*c+v*l*m-o*p*m-d*l*f+o*u*f,_=g*u*c-h*p*c-g*l*m+a*p*m+h*l*f-a*u*f,E=h*v*c-g*d*c+g*o*m-a*v*m-h*o*f+a*d*f,C=g*d*l-h*v*l-g*o*u+a*v*u+h*o*p-a*d*p,w=e*b+i*_+s*E+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=b*A,t[1]=(v*u*r-d*p*r-v*s*m+i*p*m+d*s*f-i*u*f)*A,t[2]=(o*p*r-v*l*r+v*s*c-i*p*c-o*s*f+i*l*f)*A,t[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*m-i*l*m)*A,t[4]=_*A,t[5]=(h*p*r-g*u*r+g*s*m-e*p*m-h*s*f+e*u*f)*A,t[6]=(g*l*r-a*p*r-g*s*c+e*p*c+a*s*f-e*l*f)*A,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*m+e*l*m)*A,t[8]=E*A,t[9]=(g*d*r-h*v*r-g*i*m+e*v*m+h*i*f-e*d*f)*A,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*f+e*o*f)*A,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*m-e*o*m)*A,t[12]=C*A,t[13]=(h*v*s-g*d*s+g*i*u-e*v*u-h*i*p+e*d*p)*A,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*p-e*o*p)*A,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*u+e*o*u)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,g=r*d,v=a*h,p=a*d,f=o*d,b=l*c,_=l*h,E=l*d,C=i.x,w=i.y,A=i.z;return s[0]=(1-(v+f))*C,s[1]=(m+E)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(m-E)*w,s[5]=(1-(u+f))*w,s[6]=(p+b)*w,s[7]=0,s[8]=(g+_)*A,s[9]=(p-b)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=rs.set(s[0],s[1],s[2]).length();const a=rs.set(s[4],s[5],s[6]).length(),o=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);const c=1/r,h=1/a,d=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,e.setFromRotationMatrix(bi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=qi){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let m,g;if(o===qi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ka)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qi){const l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(a-r),u=(e+t)*c,m=(i+s)*h;let g,v;if(o===qi)g=(a+r)*d,v=-2*d;else if(o===ka)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const rs=new O,bi=new ce,am=new O(0,0,0),om=new O(1,1,1),an=new O,Wr=new O,ai=new O,vh=new ce,yh=new qn;class Pi{constructor(t=0,e=0,i=0,s=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yh.setFromEuler(this),this.setFromQuaternion(yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lm=0;const xh=new O,as=new qn,Gi=new ce,Xr=new O,Zs=new O,cm=new O,hm=new qn,bh=new O(1,0,0),_h=new O(0,1,0),Mh=new O(0,0,1),Sh={type:"added"},um={type:"removed"},os={type:"childadded",child:null},Do={type:"childremoved",child:null};class je extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new O,e=new Pi,i=new qn,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ht}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xr.copy(t):Xr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Zs,Xr,this.up):Gi.lookAt(Xr,Zs,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Gi),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sh),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(um),Do.child=t,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sh),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}je.DEFAULT_UP=new O(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new O,Vi=new O,Uo=new O,Hi=new O,ls=new O,cs=new O,wh=new O,No=new O,Bo=new O,Fo=new O,Oo=new Se,ko=new Se,zo=new Se;class pi{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),Vi.subVectors(i,e),Uo.subVectors(t,e);const a=_i.dot(_i),o=_i.dot(Vi),l=_i.dot(Uo),c=Vi.dot(Vi),h=Vi.dot(Uo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,m=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Oo.setScalar(0),ko.setScalar(0),zo.setScalar(0),Oo.fromBufferAttribute(t,e),ko.fromBufferAttribute(t,i),zo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oo,r.x),a.addScaledVector(ko,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),Vi.subVectors(t,e),_i.cross(Vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),_i.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return pi.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;ls.subVectors(s,i),cs.subVectors(r,i),No.subVectors(t,i);const l=ls.dot(No),c=cs.dot(No);if(l<=0&&c<=0)return e.copy(i);Bo.subVectors(t,s);const h=ls.dot(Bo),d=cs.dot(Bo);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(ls,a);Fo.subVectors(t,r);const m=ls.dot(Fo),g=cs.dot(Fo);if(g>=0&&m<=g)return e.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(cs,o);const p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return wh.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(wh,o);const f=1/(p+v+u);return a=v*f,o=u*f,e.copy(i).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Go(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Q{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Ec(t,1),e=Ye(e,0,1),i=Ye(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Go(a,r,t+1/3),this.g=Go(a,r,t),this.b=Go(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ne){const i=bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ne){return ie.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Ye(Fe.r*255,0,255))*65536+Math.round(Ye(Fe.g*255,0,255))*256+Math.round(Ye(Fe.b*255,0,255))}getHexString(t=ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Fe.copy(this),e);const i=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=ne){ie.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,i=Fe.g,s=Fe.b;return t!==ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(on),t.getHSL($r);const i=gr(on.h,$r.h,e),s=gr(on.s,$r.s,e),r=gr(on.l,$r.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Q;Q.NAMES=bd;let dm=0;class Hs extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=zn,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zn&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hl&&(i.blendSrc=this.blendSrc),this.blendDst!==ul&&(i.blendDst=this.blendDst),this.blendEquation!==Ln&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class di extends Hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new O,Yr=new Rt;class Dt{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ql,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ql&&(t.usage=this.usage),t}}class _d extends Dt{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Md extends Dt{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ue extends Dt{constructor(t,e,i){super(new Float32Array(t),e,i)}}let fm=0;const hi=new ce,Vo=new je,hs=new O,oi=new jn,Js=new jn,Re=new O;class ee extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?Md:_d)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(oi.min,Js.min),oi.expandByPoint(Re),Re.addVectors(oi.max,Js.max),oi.expandByPoint(Re)):(oi.expandByPoint(Js.min),oi.expandByPoint(Js.max))}oi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),Re.add(hs)),s=Math.max(s,i.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new O,l[I]=new O;const c=new O,h=new O,d=new O,u=new Rt,m=new Rt,g=new Rt,v=new O,p=new O;function f(I,V,y){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,V),d.fromBufferAttribute(i,y),u.fromBufferAttribute(r,I),m.fromBufferAttribute(r,V),g.fromBufferAttribute(r,y),h.sub(c),d.sub(c),m.sub(u),g.sub(u);const M=1/(m.x*g.y-g.x*m.y);isFinite(M)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(M),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(M),o[I].add(v),o[V].add(v),o[y].add(v),l[I].add(p),l[V].add(p),l[y].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,V=b.length;I<V;++I){const y=b[I],M=y.start,R=y.count;for(let D=M,L=M+R;D<L;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const _=new O,E=new O,C=new O,w=new O;function A(I){C.fromBufferAttribute(s,I),w.copy(C);const V=o[I];_.copy(V),_.sub(C.multiplyScalar(C.dot(V))).normalize(),E.crossVectors(w,V);const M=E.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,M)}for(let I=0,V=b.length;I<V;++I){const y=b[I],M=y.start,R=y.count;for(let D=M,L=M+R;D<L;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[m++]}return new Dt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ee,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eh=new ce,Sn=new Tc,qr=new Vs,Th=new O,Kr=new O,jr=new O,Zr=new O,Ho=new O,Jr=new O,Ah=new O,Qr=new O;class ve extends je{constructor(t=new ee,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Ho.fromBufferAttribute(d,t),a?Jr.addScaledVector(Ho,h):Jr.addScaledVector(Ho.sub(e),h))}e.add(Jr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(r),Sn.copy(t.ray).recast(t.near),!(qr.containsPoint(Sn.origin)===!1&&(Sn.intersectSphere(qr,Th)===null||Sn.origin.distanceToSquared(Th)>(t.far-t.near)**2))&&(Eh.copy(r).invert(),Sn.copy(t.ray).applyMatrix4(Eh),!(i.boundingBox!==null&&Sn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Sn)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const p=u[g],f=a[p.materialIndex],b=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=b,C=_;E<C;E+=3){const w=o.getX(E),A=o.getX(E+1),I=o.getX(E+2);s=ta(this,f,t,i,c,h,d,w,A,I),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const b=o.getX(p),_=o.getX(p+1),E=o.getX(p+2);s=ta(this,a,t,i,c,h,d,b,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const p=u[g],f=a[p.materialIndex],b=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=b,C=_;E<C;E+=3){const w=E,A=E+1,I=E+2;s=ta(this,f,t,i,c,h,d,w,A,I),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const b=p,_=p+1,E=p+2;s=ta(this,a,t,i,c,h,d,b,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function pm(n,t,e,i,s,r,a,o){let l;if(t.side===Ke?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Qi,o),l===null)return null;Qr.copy(o),Qr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Qr);return c<e.near||c>e.far?null:{distance:c,point:Qr.clone(),object:n}}function ta(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Kr),n.getVertexPosition(l,jr),n.getVertexPosition(c,Zr);const h=pm(n,t,e,i,Kr,jr,Zr,Ah);if(h){const d=new O;pi.getBarycoord(Ah,Kr,jr,Zr,d),s&&(h.uv=pi.getInterpolatedAttribute(s,o,l,c,d,new Rt)),r&&(h.uv1=pi.getInterpolatedAttribute(r,o,l,c,d,new Rt)),a&&(h.normal=pi.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new O,materialIndex:0};pi.getNormal(Kr,jr,Zr,u.normal),h.face=u,h.barycoord=d}return h}class Ws extends ee{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function g(v,p,f,b,_,E,C,w,A,I,V){const y=E/A,M=C/I,R=E/2,D=C/2,L=w/2,z=A+1,U=I+1;let W=0,G=0;const it=new O;for(let st=0;st<U;st++){const rt=st*M-D;for(let yt=0;yt<z;yt++){const At=yt*y-R;it[v]=At*b,it[p]=rt*_,it[f]=L,c.push(it.x,it.y,it.z),it[v]=0,it[p]=0,it[f]=w>0?1:-1,h.push(it.x,it.y,it.z),d.push(yt/A),d.push(1-st/I),W+=1}}for(let st=0;st<I;st++)for(let rt=0;rt<A;rt++){const yt=u+rt+z*st,At=u+rt+z*(st+1),$=u+(rt+1)+z*(st+1),tt=u+(rt+1)+z*st;l.push(yt,At,tt),l.push(At,$,tt),G+=6}o.addGroup(m,G,V),m+=G,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ve(n){const t={};for(let e=0;e<n.length;e++){const i=Ns(n[e]);for(const s in i)t[s]=i[s]}return t}function mm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Sr={clone:Ns,merge:Ve};var gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class be extends Hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class wd extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ln=new O,Ch=new Rt,Ph=new Rt;class ei extends wd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ln.x,ln.y).multiplyScalar(-t/ln.z),ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ln.x,ln.y).multiplyScalar(-t/ln.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ph),e.subVectors(Ph,Ch)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const us=-90,ds=1;class ym extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ei(us,ds,t,e);s.layers=this.layers,this.add(s);const r=new ei(us,ds,t,e);r.layers=this.layers,this.add(r);const a=new ei(us,ds,t,e);a.layers=this.layers,this.add(a);const o=new ei(us,ds,t,e);o.layers=this.layers,this.add(o);const l=new ei(us,ds,t,e);l.layers=this.layers,this.add(l);const c=new ei(us,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ed extends ze{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xm extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ed(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:Ki});r.uniforms.tEquirect.value=e;const a=new ve(s,r),o=e.minFilter;return e.minFilter===Nn&&(e.minFilter=Ei),new ym(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const Wo=new O,bm=new O,_m=new Ht;class Cn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Wo.subVectors(i,e).cross(bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Wo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||_m.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wn=new Vs,ea=new O;class Td{constructor(t=new Cn,e=new Cn,i=new Cn,s=new Cn,r=new Cn,a=new Cn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],m=s[8],g=s[9],v=s[10],p=s[11],f=s[12],b=s[13],_=s[14],E=s[15];if(i[0].setComponents(l-r,u-c,p-m,E-f).normalize(),i[1].setComponents(l+r,u+c,p+m,E+f).normalize(),i[2].setComponents(l+a,u+h,p+g,E+b).normalize(),i[3].setComponents(l-a,u-h,p-g,E-b).normalize(),i[4].setComponents(l-o,u-d,p-v,E-_).normalize(),e===qi)i[5].setComponents(l+o,u+d,p+v,E+_).normalize();else if(e===ka)i[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wn)}intersectsSprite(t){return wn.center.set(0,0,0),wn.radius=.7071067811865476,wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(wn)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ad(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Mm(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<d.length;m++){const g=d[u],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let m=0,g=d.length;m<g;m++){const v=d[m];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Gn extends ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],g=[],v=[],p=[];for(let f=0;f<h;f++){const b=f*u-a;for(let _=0;_<c;_++){const E=_*d-r;g.push(E,-b,0),v.push(0,0,1),p.push(_/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){const _=b+c*f,E=b+c*(f+1),C=b+1+c*(f+1),w=b+1+c*f;m.push(_,E,w),m.push(E,C,w)}this.setIndex(m),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`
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
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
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
#endif`,_g=`struct PhysicalMaterial {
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
}`,Mg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,$0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,q0=`#define TOON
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
}`,K0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,tv=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Sm,alphahash_pars_fragment:wm,alphamap_fragment:Em,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Rm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Um,bsdfs:Nm,iridescence_fragment:Bm,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:Xm,common:$m,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:qm,displacementmap_pars_vertex:Km,displacementmap_vertex:jm,emissivemap_fragment:Zm,emissivemap_pars_fragment:Jm,colorspace_fragment:Qm,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ig,envmap_pars_fragment:ng,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:ag,fog_pars_vertex:og,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:dg,lights_lambert_pars_fragment:fg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:vg,lights_phong_fragment:yg,lights_phong_pars_fragment:xg,lights_physical_fragment:bg,lights_physical_pars_fragment:_g,lights_fragment_begin:Mg,lights_fragment_maps:Sg,lights_fragment_end:wg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Cg,map_fragment:Pg,map_pars_fragment:Rg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Ng,morphcolor_vertex:Bg,morphnormal_vertex:Fg,morphtarget_pars_vertex:Og,morphtarget_vertex:kg,normal_fragment_begin:zg,normal_fragment_maps:Gg,normal_pars_fragment:Vg,normal_pars_vertex:Hg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Kg,opaque_fragment:jg,packing:Zg,premultiplied_alpha_fragment:Jg,project_vertex:Qg,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:a0,shadowmask_pars_fragment:o0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:d0,specularmap_pars_fragment:f0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:v0,uv_pars_fragment:y0,uv_pars_vertex:x0,uv_vertex:b0,worldpos_vertex:_0,background_vert:M0,background_frag:S0,backgroundCube_vert:w0,backgroundCube_frag:E0,cube_vert:T0,cube_frag:A0,depth_vert:C0,depth_frag:P0,distanceRGBA_vert:R0,distanceRGBA_frag:I0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:U0,linedashed_frag:N0,meshbasic_vert:B0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:k0,meshmatcap_vert:z0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:H0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:$0,meshphysical_frag:Y0,meshtoon_vert:q0,meshtoon_frag:K0,points_vert:j0,points_frag:Z0,shadow_vert:J0,shadow_frag:Q0,sprite_vert:tv,sprite_frag:ev},ht={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Li={basic:{uniforms:Ve([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ve([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Q(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ve([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ve([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ve([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Q(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ve([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ve([ht.points,ht.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ve([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ve([ht.common,ht.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ve([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ve([ht.sprite,ht.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ve([ht.common,ht.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ve([ht.lights,ht.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Li.physical={uniforms:Ve([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const ia={r:0,b:0,g:0},En=new Pi,iv=new ce;function nv(n,t,e,i,s,r,a){const o=new Q(0);let l=r===!0?0:1,c,h,d=null,u=0,m=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function v(b){let _=!1;const E=g(b);E===null?f(o,l):E&&E.isColor&&(f(E,1),_=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===no)?(h===void 0&&(h=new ve(new Ws(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Ns(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),En.copy(_.backgroundRotation),En.x*=-1,En.y*=-1,En.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(En)),h.material.toneMapped=ie.getTransfer(E.colorSpace)!==fe,(d!==E||u!==E.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,m=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ve(new Gn(2,2),new be({name:"BackgroundMaterial",uniforms:Ns(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ie.getTransfer(E.colorSpace)!==fe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,u=E.version,m=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,_){b.getRGB(ia,Sd(n)),i.buffers.color.setClear(ia.r,ia.g,ia.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:v,addToRenderList:p}}function sv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(y,M,R,D,L){let z=!1;const U=d(D,R,M);r!==U&&(r=U,c(r.object)),z=m(y,D,R,L),z&&g(y,D,R,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,E(y,M,R,D),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function d(y,M,R){const D=R.wireframe===!0;let L=i[y.id];L===void 0&&(L={},i[y.id]=L);let z=L[M.id];z===void 0&&(z={},L[M.id]=z);let U=z[D];return U===void 0&&(U=u(l()),z[D]=U),U}function u(y){const M=[],R=[],D=[];for(let L=0;L<e;L++)M[L]=0,R[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:R,attributeDivisors:D,object:y,attributes:{},index:null}}function m(y,M,R,D){const L=r.attributes,z=M.attributes;let U=0;const W=R.getAttributes();for(const G in W)if(W[G].location>=0){const st=L[G];let rt=z[G];if(rt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),st===void 0||st.attribute!==rt||rt&&st.data!==rt.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function g(y,M,R,D){const L={},z=M.attributes;let U=0;const W=R.getAttributes();for(const G in W)if(W[G].location>=0){let st=z[G];st===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(st=y.instanceColor));const rt={};rt.attribute=st,st&&st.data&&(rt.data=st.data),L[G]=rt,U++}r.attributes=L,r.attributesNum=U,r.index=D}function v(){const y=r.newAttributes;for(let M=0,R=y.length;M<R;M++)y[M]=0}function p(y){f(y,0)}function f(y,M){const R=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;R[y]=1,D[y]===0&&(n.enableVertexAttribArray(y),D[y]=1),L[y]!==M&&(n.vertexAttribDivisor(y,M),L[y]=M)}function b(){const y=r.newAttributes,M=r.enabledAttributes;for(let R=0,D=M.length;R<D;R++)M[R]!==y[R]&&(n.disableVertexAttribArray(R),M[R]=0)}function _(y,M,R,D,L,z,U){U===!0?n.vertexAttribIPointer(y,M,R,L,z):n.vertexAttribPointer(y,M,R,D,L,z)}function E(y,M,R,D){v();const L=D.attributes,z=R.getAttributes(),U=M.defaultAttributeValues;for(const W in z){const G=z[W];if(G.location>=0){let it=L[W];if(it===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){const st=it.normalized,rt=it.itemSize,yt=t.get(it);if(yt===void 0)continue;const At=yt.buffer,$=yt.type,tt=yt.bytesPerElement,ut=$===n.INT||$===n.UNSIGNED_INT||it.gpuType===vc;if(it.isInterleavedBufferAttribute){const lt=it.data,Ct=lt.stride,gt=it.offset;if(lt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<G.locationSize;Wt++)f(G.location+Wt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Wt=0;Wt<G.locationSize;Wt++)p(G.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,At);for(let Wt=0;Wt<G.locationSize;Wt++)_(G.location+Wt,rt/G.locationSize,$,st,Ct*tt,(gt+rt/G.locationSize*Wt)*tt,ut)}else{if(it.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)f(G.location+lt,it.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt);n.bindBuffer(n.ARRAY_BUFFER,At);for(let lt=0;lt<G.locationSize;lt++)_(G.location+lt,rt/G.locationSize,$,st,rt*tt,rt/G.locationSize*lt*tt,ut)}}else if(U!==void 0){const st=U[W];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(G.location,st);break;case 3:n.vertexAttrib3fv(G.location,st);break;case 4:n.vertexAttrib4fv(G.location,st);break;default:n.vertexAttrib1fv(G.location,st)}}}}b()}function C(){I();for(const y in i){const M=i[y];for(const R in M){const D=M[R];for(const L in D)h(D[L].object),delete D[L];delete M[R]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const M=i[y.id];for(const R in M){const D=M[R];for(const L in D)h(D[L].object),delete D[L];delete M[R]}delete i[y.id]}function A(y){for(const M in i){const R=i[M];if(R[y.id]===void 0)continue;const D=R[y.id];for(const L in D)h(D[L].object),delete D[L];delete R[y.id]}}function I(){V(),a=!0,r!==s&&(r=s,c(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:V,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function rv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,i,1)}function l(c,h,d,u){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v];for(let v=0;v<u.length;v++)e.update(g,i,u[v])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function av(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Ai&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const I=A===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==tn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Di&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:E,vertexTextures:C,maxSamples:w}}function ov(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Cn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const b=r?0:i,_=b*4;let E=f.clippingState||null;l.value=E,E=h(g,u,_,m);for(let C=0;C!==_;++C)E[C]=e[C];f.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,m,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const f=m+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,E=m;_!==v;++_,E+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function lv(n){let t=new WeakMap;function e(a,o){return o===xl?a.mapping=Is:o===bl&&(a.mapping=Ls),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===xl||o===bl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new xm(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Cd extends wd{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const bs=4,Rh=[.125,.215,.35,.446,.526,.582],Dn=20,Xo=new Cd,Ih=new Q;let $o=null,Yo=0,qo=0,Ko=!1;const Pn=(1+Math.sqrt(5))/2,fs=1/Pn,Lh=[new O(-Pn,fs,0),new O(Pn,fs,0),new O(-fs,0,Pn),new O(fs,0,Pn),new O(0,Pn,-fs),new O(0,Pn,fs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Dh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){$o=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($o,Yo,qo),this._renderer.xr.enabled=Ko,t.scissorTest=!1,na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$o=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:ji,format:Ai,colorSpace:xn,depthBuffer:!1},s=Uh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cv(r)),this._blurMaterial=hv(r,t,e)}return s}_compileMaterial(t){const e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Xo)}_sceneToCubeUV(t,e,i,s){const o=new ei(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ih),h.toneMapping=vn,h.autoClear=!1;const m=new di({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new ve(new Ws,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(Ih),v=!0);for(let f=0;f<6;f++){const b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const _=this._cubeSize;na(s,b*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Is||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;na(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Xo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lh[(s-r-1)%Lh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ve(this._lodPlanes[s],c),u=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Dn-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):Dn;p>Dn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Dn}`);const f=[];let b=0;for(let A=0;A<Dn;++A){const I=A/v,V=Math.exp(-I*I/2);f.push(V),A===0?b+=V:A<p&&(b+=2*V)}for(let A=0;A<f.length;A++)f[A]=f[A]/b;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-i;const E=this._sizeLods[s],C=3*E*(s>_-bs?s-_+bs:0),w=4*(this._cubeSize-E);na(e,C,w,3*E,2*E),l.setRenderTarget(e),l.render(d,Xo)}}function cv(n){const t=[],e=[],i=[];let s=n;const r=n-bs+1+Rh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-bs?l=Rh[a-n+bs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,v=3,p=2,f=1,b=new Float32Array(v*g*m),_=new Float32Array(p*g*m),E=new Float32Array(f*g*m);for(let w=0;w<m;w++){const A=w%3*2/3-1,I=w>2?0:-1,V=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];b.set(V,v*g*w),_.set(u,p*g*w);const y=[w,w,w,w,w,w];E.set(y,f*g*w)}const C=new ee;C.setAttribute("position",new Dt(b,v)),C.setAttribute("uv",new Dt(_,p)),C.setAttribute("faceIndex",new Dt(E,f)),t.push(C),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Uh(n,t,e){const i=new Ci(n,t,e);return i.texture.mapping=no,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function na(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function hv(n,t,e){const i=new Float32Array(Dn),s=new O(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:Dn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Nh(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Bh(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function uv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===xl||l===bl,h=l===Is||l===Ls;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Dh(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Dh(n)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function dv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ta("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function fv(n,t,e,i){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}u.removeEventListener("dispose",a),delete s[u.id];const m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const v=m[g];for(let p=0,f=v.length;p<f;p++)t.update(v[p],n.ARRAY_BUFFER)}}function c(d){const u=[],m=d.index,g=d.attributes.position;let v=0;if(m!==null){const b=m.array;v=m.version;for(let _=0,E=b.length;_<E;_+=3){const C=b[_+0],w=b[_+1],A=b[_+2];u.push(C,w,w,A,A,C)}}else if(g!==void 0){const b=g.array;v=g.version;for(let _=0,E=b.length/3-1;_<E;_+=3){const C=_+0,w=_+1,A=_+2;u.push(C,w,w,A,A,C)}}else return;const p=new(vd(u)?Md:_d)(u,1);p.version=v;const f=r.get(d);f&&t.remove(f),r.set(d,p)}function h(d){const u=r.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function pv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){n.drawElements(i,m,r,u*a),e.update(m,i,1)}function c(u,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,u*a,g),e.update(m,i,g))}function h(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,i,1)}function d(u,m,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)c(u[f]/a,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,v,0,g);let f=0;for(let b=0;b<g;b++)f+=m[b];for(let b=0;b<v.length;b++)e.update(f,i,v[b])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function mv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function gv(n,t,e){const i=new WeakMap,s=new Se;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let V=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let E=o.attributes.position.count*_,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const w=new Float32Array(E*C*4*d),A=new xd(w,E,C,d);A.type=Di,A.needsUpdate=!0;const I=_*4;for(let y=0;y<d;y++){const M=p[y],R=f[y],D=b[y],L=E*C*4*y;for(let z=0;z<M.count;z++){const U=z*I;m===!0&&(s.fromBufferAttribute(M,z),w[L+U+0]=s.x,w[L+U+1]=s.y,w[L+U+2]=s.z,w[L+U+3]=0),g===!0&&(s.fromBufferAttribute(R,z),w[L+U+4]=s.x,w[L+U+5]=s.y,w[L+U+6]=s.z,w[L+U+7]=0),v===!0&&(s.fromBufferAttribute(D,z),w[L+U+8]=s.x,w[L+U+9]=s.y,w[L+U+10]=s.z,w[L+U+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new Rt(E,C)},i.set(o,u),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function vv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Pd extends ze{constructor(t,e,i,s,r,a,o,l,c,h=Ms){if(h!==Ms&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ms&&(i=Yn),i===void 0&&h===Us&&(i=Ds),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ni,this.minFilter=l!==void 0?l:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Rd=new ze,Fh=new Pd(1,1),Id=new xd,Ld=new sm,Dd=new Ed,Oh=[],kh=[],zh=new Float32Array(16),Gh=new Float32Array(9),Vh=new Float32Array(4);function Xs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ce(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ro(n,t){let e=kh[t];e===void 0&&(e=new Int32Array(t),kh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function yv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),Ce(e,t)}}function bv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),Ce(e,t)}}function _v(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),Ce(e,t)}}function Mv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,i))return;Vh.set(i),n.uniformMatrix2fv(this.addr,!1,Vh),Ce(e,i)}}function Sv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,i))return;Gh.set(i),n.uniformMatrix3fv(this.addr,!1,Gh),Ce(e,i)}}function wv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,i))return;zh.set(i),n.uniformMatrix4fv(this.addr,!1,zh),Ce(e,i)}}function Ev(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),Ce(e,t)}}function Av(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),Ce(e,t)}}function Cv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),Ce(e,t)}}function Pv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Rv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),Ce(e,t)}}function Iv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),Ce(e,t)}}function Lv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),Ce(e,t)}}function Dv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fh.compareFunction=md,r=Fh):r=Rd,e.setTexture2D(t||r,s)}function Uv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ld,s)}function Nv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Dd,s)}function Bv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Id,s)}function Fv(n){switch(n){case 5126:return yv;case 35664:return xv;case 35665:return bv;case 35666:return _v;case 35674:return Mv;case 35675:return Sv;case 35676:return wv;case 5124:case 35670:return Ev;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Rv;case 36295:return Iv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Bv}}function Ov(n,t){n.uniform1fv(this.addr,t)}function kv(n,t){const e=Xs(t,this.size,2);n.uniform2fv(this.addr,e)}function zv(n,t){const e=Xs(t,this.size,3);n.uniform3fv(this.addr,e)}function Gv(n,t){const e=Xs(t,this.size,4);n.uniform4fv(this.addr,e)}function Vv(n,t){const e=Xs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Hv(n,t){const e=Xs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Wv(n,t){const e=Xs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Xv(n,t){n.uniform1iv(this.addr,t)}function $v(n,t){n.uniform2iv(this.addr,t)}function Yv(n,t){n.uniform3iv(this.addr,t)}function qv(n,t){n.uniform4iv(this.addr,t)}function Kv(n,t){n.uniform1uiv(this.addr,t)}function jv(n,t){n.uniform2uiv(this.addr,t)}function Zv(n,t){n.uniform3uiv(this.addr,t)}function Jv(n,t){n.uniform4uiv(this.addr,t)}function Qv(n,t,e){const i=this.cache,s=t.length,r=ro(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Rd,r[a])}function ty(n,t,e){const i=this.cache,s=t.length,r=ro(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ld,r[a])}function ey(n,t,e){const i=this.cache,s=t.length,r=ro(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Dd,r[a])}function iy(n,t,e){const i=this.cache,s=t.length,r=ro(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Id,r[a])}function ny(n){switch(n){case 5126:return Ov;case 35664:return kv;case 35665:return zv;case 35666:return Gv;case 35674:return Vv;case 35675:return Hv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return $v;case 35668:case 35672:return Yv;case 35669:case 35673:return qv;case 5125:return Kv;case 36294:return jv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return iy}}class sy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fv(e.type)}}class ry{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ny(e.type)}}class ay{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function Hh(n,t){n.seq.push(t),n.map[t.id]=t}function oy(n,t,e){const i=n.name,s=i.length;for(jo.lastIndex=0;;){const r=jo.exec(i),a=jo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hh(e,c===void 0?new sy(o,n,t):new ry(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new ay(o),Hh(e,d)),e=d}}}class Aa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);oy(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Wh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ly=37297;let cy=0;function hy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function uy(n){const t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(n);let i;switch(t===e?i="":t===Oa&&e===Fa?i="LinearDisplayP3ToLinearSRGB":t===Fa&&e===Oa&&(i="LinearSRGBToLinearDisplayP3"),n){case xn:case so:return[i,"LinearTransferOETF"];case ne:case wc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Xh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hy(n.getShaderSource(t),a)}else return s}function dy(n,t){const e=uy(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function fy(n,t){let e;switch(t){case td:e="Linear";break;case ed:e="Reinhard";break;case id:e="Cineon";break;case io:e="ACESFilmic";break;case nd:e="AgX";break;case sd:e="Neutral";break;case bp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sa=new O;function py(){ie.getLuminanceCoefficients(sa);const n=sa.x.toFixed(4),t=sa.y.toFixed(4),e=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function gy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function dr(n){return n!==""}function $h(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(n){return n.replace(yy,by)}const xy=new Map;function by(n,t){let e=Vt[t];if(e===void 0){const i=xy.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kl(e)}const _y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(n){return n.replace(_y,My)}function My(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Sy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(t="SHADOWMAP_TYPE_VSM"),t}function wy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ls:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ey(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ls:t="ENVMAP_MODE_REFRACTION";break}return t}function Ty(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qu:t="ENVMAP_BLENDING_MULTIPLY";break;case yp:t="ENVMAP_BLENDING_MIX";break;case xp:t="ENVMAP_BLENDING_ADD";break}return t}function Ay(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Cy(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Sy(e),c=wy(e),h=Ey(e),d=Ty(e),u=Ay(e),m=my(e),g=gy(r),v=s.createProgram();let p,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),f.length>0&&(f+=`
`)):(p=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),f=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==vn?fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,dy("linearToOutputTexel",e.outputColorSpace),py(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),a=Kl(a),a=$h(a,e),a=Yh(a,e),o=Kl(o),o=$h(o,e),o=Yh(o,e),a=qh(a),o=qh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=b+p+a,E=b+f+o,C=Wh(s,s.VERTEX_SHADER,_),w=Wh(s,s.FRAGMENT_SHADER,E);s.attachShader(v,C),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(M){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(C).trim(),L=s.getShaderInfoLog(w).trim();let z=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,w);else{const W=Xh(s,C,"vertex"),G=Xh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+R+`
`+W+`
`+G)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(D===""||L==="")&&(U=!1);U&&(M.diagnostics={runnable:z,programLog:R,vertexShader:{log:D,prefix:p},fragmentShader:{log:L,prefix:f}})}s.deleteShader(C),s.deleteShader(w),I=new Aa(s,v),V=vy(s,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let V;this.getAttributes=function(){return V===void 0&&A(this),V};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,ly)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=w,this}let Py=0;class Ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Iy(t),e.set(t,i)),i}}class Iy{constructor(t){this.id=Py++,this.code=t,this.usedTimes=0}}function Ly(n,t,e,i,s,r,a){const o=new Ac,l=new Ry,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,m=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function f(y,M,R,D,L){const z=D.fog,U=L.geometry,W=y.isMeshStandardMaterial?D.environment:null,G=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),it=G&&G.mapping===no?G.image.height:null,st=v[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const rt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,yt=rt!==void 0?rt.length:0;let At=0;U.morphAttributes.position!==void 0&&(At=1),U.morphAttributes.normal!==void 0&&(At=2),U.morphAttributes.color!==void 0&&(At=3);let $,tt,ut,lt;if(st){const Je=Li[st];$=Je.vertexShader,tt=Je.fragmentShader}else $=y.vertexShader,tt=y.fragmentShader,l.update(y),ut=l.getVertexShaderID(y),lt=l.getFragmentShaderID(y);const Ct=n.getRenderTarget(),gt=L.isInstancedMesh===!0,Wt=L.isBatchedMesh===!0,Kt=!!y.map,zt=!!y.matcap,N=!!G,Le=!!y.aoMap,$t=!!y.lightMap,Yt=!!y.bumpMap,It=!!y.normalMap,se=!!y.displacementMap,Lt=!!y.emissiveMap,P=!!y.metalnessMap,S=!!y.roughnessMap,H=y.anisotropy>0,j=y.clearcoat>0,nt=y.dispersion>0,J=y.iridescence>0,St=y.sheen>0,ct=y.transmission>0,xt=H&&!!y.anisotropyMap,Qt=j&&!!y.clearcoatMap,at=j&&!!y.clearcoatNormalMap,bt=j&&!!y.clearcoatRoughnessMap,Ft=J&&!!y.iridescenceMap,Ot=J&&!!y.iridescenceThicknessMap,_t=St&&!!y.sheenColorMap,jt=St&&!!y.sheenRoughnessMap,kt=!!y.specularMap,de=!!y.specularColorMap,B=!!y.specularIntensityMap,pt=ct&&!!y.transmissionMap,K=ct&&!!y.thicknessMap,et=!!y.gradientMap,dt=!!y.alphaMap,mt=y.alphaTest>0,Jt=!!y.alphaHash,we=!!y.extensions;let Ze=vn;y.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Ze=n.toneMapping);const te={shaderID:st,shaderType:y.type,shaderName:y.name,vertexShader:$,fragmentShader:tt,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:lt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Wt,batchingColor:Wt&&L._colorsTexture!==null,instancing:gt,instancingColor:gt&&L.instanceColor!==null,instancingMorph:gt&&L.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:xn,alphaToCoverage:!!y.alphaToCoverage,map:Kt,matcap:zt,envMap:N,envMapMode:N&&G.mapping,envMapCubeUVHeight:it,aoMap:Le,lightMap:$t,bumpMap:Yt,normalMap:It,displacementMap:m&&se,emissiveMap:Lt,normalMapObjectSpace:It&&y.normalMapType===Ep,normalMapTangentSpace:It&&y.normalMapType===wp,metalnessMap:P,roughnessMap:S,anisotropy:H,anisotropyMap:xt,clearcoat:j,clearcoatMap:Qt,clearcoatNormalMap:at,clearcoatRoughnessMap:bt,dispersion:nt,iridescence:J,iridescenceMap:Ft,iridescenceThicknessMap:Ot,sheen:St,sheenColorMap:_t,sheenRoughnessMap:jt,specularMap:kt,specularColorMap:de,specularIntensityMap:B,transmission:ct,transmissionMap:pt,thicknessMap:K,gradientMap:et,opaque:y.transparent===!1&&y.blending===zn&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:mt,alphaHash:Jt,combine:y.combine,mapUv:Kt&&p(y.map.channel),aoMapUv:Le&&p(y.aoMap.channel),lightMapUv:$t&&p(y.lightMap.channel),bumpMapUv:Yt&&p(y.bumpMap.channel),normalMapUv:It&&p(y.normalMap.channel),displacementMapUv:se&&p(y.displacementMap.channel),emissiveMapUv:Lt&&p(y.emissiveMap.channel),metalnessMapUv:P&&p(y.metalnessMap.channel),roughnessMapUv:S&&p(y.roughnessMap.channel),anisotropyMapUv:xt&&p(y.anisotropyMap.channel),clearcoatMapUv:Qt&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:jt&&p(y.sheenRoughnessMap.channel),specularMapUv:kt&&p(y.specularMap.channel),specularColorMapUv:de&&p(y.specularColorMap.channel),specularIntensityMapUv:B&&p(y.specularIntensityMap.channel),transmissionMapUv:pt&&p(y.transmissionMap.channel),thicknessMapUv:K&&p(y.thicknessMap.channel),alphaMapUv:dt&&p(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(It||H),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Kt||dt),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:u,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:At,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Kt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ii,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:we&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&y.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function b(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(_(M,y),E(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function E(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),y.push(o.mask)}function C(y){const M=v[y.type];let R;if(M){const D=Li[M];R=Sr.clone(D.uniforms)}else R=y.uniforms;return R}function w(y,M){let R;for(let D=0,L=h.length;D<L;D++){const z=h[D];if(z.cacheKey===M){R=z,++R.usedTimes;break}}return R===void 0&&(R=new Cy(n,M,y,r),h.push(R)),R}function A(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function I(y){l.remove(y)}function V(){l.dispose()}return{getParameters:f,getProgramCacheKey:b,getUniforms:C,acquireProgram:w,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:V}}function Dy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Uy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function jh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Zh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,m,g,v,p){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},n[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=p),t++,f}function o(d,u,m,g,v,p){const f=a(d,u,m,g,v,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(d,u,m,g,v,p){const f=a(d,u,m,g,v,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||Uy),i.length>1&&i.sort(u||jh),s.length>1&&s.sort(u||jh)}function h(){for(let d=t,u=n.length;d<u;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ny(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Zh,n.set(i,[a])):s>=r.length?(a=new Zh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function By(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Q};break;case"SpotLight":e={position:new O,direction:new O,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":e={color:new Q,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Fy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Oy=0;function ky(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zy(n){const t=new By,e=Fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,r=new ce,a=new ce;function o(c){let h=0,d=0,u=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,b=0,_=0,E=0,C=0,w=0,A=0;c.sort(ky);for(let V=0,y=c.length;V<y;V++){const M=c[V],R=M.color,D=M.intensity,L=M.distance,z=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=R.r*D,d+=R.g*D,u+=R.b*D;else if(M.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(M.sh.coefficients[U],D);A++}else if(M.isDirectionalLight){const U=t.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const W=M.shadow,G=e.get(M);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=M.shadow.matrix,b++}i.directional[m]=U,m++}else if(M.isSpotLight){const U=t.get(M);U.position.setFromMatrixPosition(M.matrixWorld),U.color.copy(R).multiplyScalar(D),U.distance=L,U.coneCos=Math.cos(M.angle),U.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),U.decay=M.decay,i.spot[v]=U;const W=M.shadow;if(M.map&&(i.spotLightMap[C]=M.map,C++,W.updateMatrices(M),M.castShadow&&w++),i.spotLightMatrix[v]=W.matrix,M.castShadow){const G=e.get(M);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=z,E++}v++}else if(M.isRectAreaLight){const U=t.get(M);U.color.copy(R).multiplyScalar(D),U.halfWidth.set(M.width*.5,0,0),U.halfHeight.set(0,M.height*.5,0),i.rectArea[p]=U,p++}else if(M.isPointLight){const U=t.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),U.distance=M.distance,U.decay=M.decay,M.castShadow){const W=M.shadow,G=e.get(M);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=M.shadow.matrix,_++}i.point[g]=U,g++}else if(M.isHemisphereLight){const U=t.get(M);U.skyColor.copy(M.color).multiplyScalar(D),U.groundColor.copy(M.groundColor).multiplyScalar(D),i.hemi[f]=U,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==f||I.numDirectionalShadows!==b||I.numPointShadows!==_||I.numSpotShadows!==E||I.numSpotMaps!==C||I.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=E+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=f,I.numDirectionalShadows=b,I.numPointShadows=_,I.numSpotShadows=E,I.numSpotMaps=C,I.numLightProbes=A,i.version=Oy++)}function l(c,h){let d=0,u=0,m=0,g=0,v=0;const p=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){const _=c[f];if(_.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(_.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(_.isRectAreaLight){const E=i.rectArea[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const E=i.point[u];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function Jh(n){const t=new zy(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Gy(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Jh(n),t.set(s,[o])):r>=a.length?(o=new Jh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Vy extends Hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hy extends Hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`;function $y(n,t,e){let i=new Td;const s=new Rt,r=new Rt,a=new Se,o=new Vy({depthPacking:Sp}),l=new Hy,c={},h=e.maxTextureSize,d={[Qi]:Ke,[Ke]:Qi,[ii]:ii},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Wy,fragmentShader:Xy}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new ee;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ve(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ju;let f=this.type;this.render=function(w,A,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const V=n.getRenderTarget(),y=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ki),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=f!==Wi&&this.type===Wi,L=f===Wi&&this.type!==Wi;for(let z=0,U=w.length;z<U;z++){const W=w[z],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const it=G.getFrameExtents();if(s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||D===!0||L===!0){const rt=this.type!==Wi?{minFilter:ni,magFilter:ni}:{};G.map!==null&&G.map.dispose(),G.map=new Ci(s.x,s.y,rt),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const st=G.getViewportCount();for(let rt=0;rt<st;rt++){const yt=G.getViewport(rt);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),R.viewport(a),G.updateMatrices(W,rt),i=G.getFrustum(),E(A,I,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===Wi&&b(G,I),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(V,y,M)};function b(w,A){const I=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ci(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,I,u,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,I,m,v,null)}function _(w,A,I,V){let y=null;const M=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)y=M;else if(y=I.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const R=y.uuid,D=A.uuid;let L=c[R];L===void 0&&(L={},c[R]=L);let z=L[D];z===void 0&&(z=y.clone(),L[D]=z,A.addEventListener("dispose",C)),y=z}if(y.visible=A.visible,y.wireframe=A.wireframe,V===Wi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const R=n.properties.get(y);R.light=I}return y}function E(w,A,I,V,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Wi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const D=t.update(w),L=w.material;if(Array.isArray(L)){const z=D.groups;for(let U=0,W=z.length;U<W;U++){const G=z[U],it=L[G.materialIndex];if(it&&it.visible){const st=_(w,it,V,y);w.onBeforeShadow(n,w,A,I,D,st,G),n.renderBufferDirect(I,null,D,st,w,G),w.onAfterShadow(n,w,A,I,D,st,G)}}}else if(L.visible){const z=_(w,L,V,y);w.onBeforeShadow(n,w,A,I,D,z,null),n.renderBufferDirect(I,null,D,z,w,null),w.onAfterShadow(n,w,A,I,D,z,null)}}const R=w.children;for(let D=0,L=R.length;D<L;D++)E(R[D],A,I,V,y)}function C(w){w.target.removeEventListener("dispose",C);for(const I in c){const V=c[I],y=w.target.uuid;y in V&&(V[y].dispose(),delete V[y])}}}const Yy={[dl]:fl,[pl]:vl,[ml]:yl,[Rs]:gl,[fl]:dl,[vl]:pl,[yl]:ml,[gl]:Rs};function qy(n){function t(){let B=!1;const pt=new Se;let K=null;const et=new Se(0,0,0,0);return{setMask:function(dt){K!==dt&&!B&&(n.colorMask(dt,dt,dt,dt),K=dt)},setLocked:function(dt){B=dt},setClear:function(dt,mt,Jt,we,Ze){Ze===!0&&(dt*=we,mt*=we,Jt*=we),pt.set(dt,mt,Jt,we),et.equals(pt)===!1&&(n.clearColor(dt,mt,Jt,we),et.copy(pt))},reset:function(){B=!1,K=null,et.set(-1,0,0,0)}}}function e(){let B=!1,pt=!1,K=null,et=null,dt=null;return{setReversed:function(mt){pt=mt},setTest:function(mt){mt?ut(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(mt){K!==mt&&!B&&(n.depthMask(mt),K=mt)},setFunc:function(mt){if(pt&&(mt=Yy[mt]),et!==mt){switch(mt){case dl:n.depthFunc(n.NEVER);break;case fl:n.depthFunc(n.ALWAYS);break;case pl:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case ml:n.depthFunc(n.EQUAL);break;case gl:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=mt}},setLocked:function(mt){B=mt},setClear:function(mt){dt!==mt&&(n.clearDepth(mt),dt=mt)},reset:function(){B=!1,K=null,et=null,dt=null}}}function i(){let B=!1,pt=null,K=null,et=null,dt=null,mt=null,Jt=null,we=null,Ze=null;return{setTest:function(te){B||(te?ut(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(te){pt!==te&&!B&&(n.stencilMask(te),pt=te)},setFunc:function(te,Je,Oi){(K!==te||et!==Je||dt!==Oi)&&(n.stencilFunc(te,Je,Oi),K=te,et=Je,dt=Oi)},setOp:function(te,Je,Oi){(mt!==te||Jt!==Je||we!==Oi)&&(n.stencilOp(te,Je,Oi),mt=te,Jt=Je,we=Oi)},setLocked:function(te){B=te},setClear:function(te){Ze!==te&&(n.clearStencil(te),Ze=te)},reset:function(){B=!1,pt=null,K=null,et=null,dt=null,mt=null,Jt=null,we=null,Ze=null}}}const s=new t,r=new e,a=new i,o=new WeakMap,l=new WeakMap;let c={},h={},d=new WeakMap,u=[],m=null,g=!1,v=null,p=null,f=null,b=null,_=null,E=null,C=null,w=new Q(0,0,0),A=0,I=!1,V=null,y=null,M=null,R=null,D=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,U=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=U>=1):W.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=U>=2);let G=null,it={};const st=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),yt=new Se().fromArray(st),At=new Se().fromArray(rt);function $(B,pt,K,et){const dt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(B,mt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<K;Jt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(pt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return mt}const tt={};tt[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),r.setFunc(Rs),$t(!1),Yt(oh),ut(n.CULL_FACE),N(Ki);function ut(B){c[B]!==!0&&(n.enable(B),c[B]=!0)}function lt(B){c[B]!==!1&&(n.disable(B),c[B]=!1)}function Ct(B,pt){return h[B]!==pt?(n.bindFramebuffer(B,pt),h[B]=pt,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pt),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function gt(B,pt){let K=u,et=!1;if(B){K=d.get(pt),K===void 0&&(K=[],d.set(pt,K));const dt=B.textures;if(K.length!==dt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Jt=dt.length;mt<Jt;mt++)K[mt]=n.COLOR_ATTACHMENT0+mt;K.length=dt.length,et=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,et=!0);et&&n.drawBuffers(K)}function Wt(B){return m!==B?(n.useProgram(B),m=B,!0):!1}const Kt={[Ln]:n.FUNC_ADD,[ep]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};Kt[np]=n.MIN,Kt[sp]=n.MAX;const zt={[rp]:n.ZERO,[ap]:n.ONE,[op]:n.SRC_COLOR,[hl]:n.SRC_ALPHA,[fp]:n.SRC_ALPHA_SATURATE,[up]:n.DST_COLOR,[cp]:n.DST_ALPHA,[lp]:n.ONE_MINUS_SRC_COLOR,[ul]:n.ONE_MINUS_SRC_ALPHA,[dp]:n.ONE_MINUS_DST_COLOR,[hp]:n.ONE_MINUS_DST_ALPHA,[pp]:n.CONSTANT_COLOR,[mp]:n.ONE_MINUS_CONSTANT_COLOR,[gp]:n.CONSTANT_ALPHA,[vp]:n.ONE_MINUS_CONSTANT_ALPHA};function N(B,pt,K,et,dt,mt,Jt,we,Ze,te){if(B===Ki){g===!0&&(lt(n.BLEND),g=!1);return}if(g===!1&&(ut(n.BLEND),g=!0),B!==tp){if(B!==v||te!==I){if((p!==Ln||_!==Ln)&&(n.blendEquation(n.FUNC_ADD),p=Ln,_=Ln),te)switch(B){case zn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zt:n.blendFunc(n.ONE,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}f=null,b=null,E=null,C=null,w.set(0,0,0),A=0,v=B,I=te}return}dt=dt||pt,mt=mt||K,Jt=Jt||et,(pt!==p||dt!==_)&&(n.blendEquationSeparate(Kt[pt],Kt[dt]),p=pt,_=dt),(K!==f||et!==b||mt!==E||Jt!==C)&&(n.blendFuncSeparate(zt[K],zt[et],zt[mt],zt[Jt]),f=K,b=et,E=mt,C=Jt),(we.equals(w)===!1||Ze!==A)&&(n.blendColor(we.r,we.g,we.b,Ze),w.copy(we),A=Ze),v=B,I=!1}function Le(B,pt){B.side===ii?lt(n.CULL_FACE):ut(n.CULL_FACE);let K=B.side===Ke;pt&&(K=!K),$t(K),B.blending===zn&&B.transparent===!1?N(Ki):N(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);const et=B.stencilWrite;a.setTest(et),et&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),se(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(B){V!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),V=B)}function Yt(B){B!==Zf?(ut(n.CULL_FACE),B!==y&&(B===oh?n.cullFace(n.BACK):B===Jf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),y=B}function It(B){B!==M&&(z&&n.lineWidth(B),M=B)}function se(B,pt,K){B?(ut(n.POLYGON_OFFSET_FILL),(R!==pt||D!==K)&&(n.polygonOffset(pt,K),R=pt,D=K)):lt(n.POLYGON_OFFSET_FILL)}function Lt(B){B?ut(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function P(B){B===void 0&&(B=n.TEXTURE0+L-1),G!==B&&(n.activeTexture(B),G=B)}function S(B,pt,K){K===void 0&&(G===null?K=n.TEXTURE0+L-1:K=G);let et=it[K];et===void 0&&(et={type:void 0,texture:void 0},it[K]=et),(et.type!==B||et.texture!==pt)&&(G!==K&&(n.activeTexture(K),G=K),n.bindTexture(B,pt||tt[B]),et.type=B,et.texture=pt)}function H(){const B=it[G];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ft(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(B){yt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),yt.copy(B))}function _t(B){At.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),At.copy(B))}function jt(B,pt){let K=l.get(pt);K===void 0&&(K=new WeakMap,l.set(pt,K));let et=K.get(B);et===void 0&&(et=n.getUniformBlockIndex(pt,B.name),K.set(B,et))}function kt(B,pt){const et=l.get(pt).get(B);o.get(pt)!==et&&(n.uniformBlockBinding(pt,et,B.__bindingPointIndex),o.set(pt,et))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},G=null,it={},h={},d=new WeakMap,u=[],m=null,g=!1,v=null,p=null,f=null,b=null,_=null,E=null,C=null,w=new Q(0,0,0),A=0,I=!1,V=null,y=null,M=null,R=null,D=null,yt.set(0,0,n.canvas.width,n.canvas.height),At.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ut,disable:lt,bindFramebuffer:Ct,drawBuffers:gt,useProgram:Wt,setBlending:N,setMaterial:Le,setFlipSided:$t,setCullFace:Yt,setLineWidth:It,setPolygonOffset:se,setScissorTest:Lt,activeTexture:P,bindTexture:S,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:bt,texImage3D:Ft,updateUBOMapping:jt,uniformBlockBinding:kt,texStorage2D:Qt,texStorage3D:at,texSubImage2D:J,texSubImage3D:St,compressedTexSubImage2D:ct,compressedTexSubImage3D:xt,scissor:Ot,viewport:_t,reset:de}}function Qh(n,t,e,i){const s=Ky(i);switch(e){case cd:return n*t;case ud:return n*t;case dd:return n*t*2;case bc:return n*t/s.components*s.byteLength;case _c:return n*t/s.components*s.byteLength;case fd:return n*t*2/s.components*s.byteLength;case Mc:return n*t*2/s.components*s.byteLength;case hd:return n*t*3/s.components*s.byteLength;case Ai:return n*t*4/s.components*s.byteLength;case Sc:return n*t*4/s.components*s.byteLength;case _a:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sl:case El:return Math.max(n,16)*Math.max(t,8)/4;case Ml:case wl:return Math.max(n,8)*Math.max(t,8)/2;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ea:case Hl:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pd:case Xl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $l:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ky(n){switch(n){case tn:case ad:return{byteLength:1,components:1};case _r:case od:case ji:return{byteLength:2,components:1};case yc:case xc:return{byteLength:2,components:4};case Yn:case vc:case Di:return{byteLength:4,components:1};case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function jy(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap;let d;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):za("canvas")}function v(P,S,H){let j=1;const nt=Lt(P);if((nt.width>H||nt.height>H)&&(j=H/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(j*nt.width),St=Math.floor(j*nt.height);d===void 0&&(d=g(J,St));const ct=S?g(J,St):d;return ct.width=J,ct.height=St,ct.getContext("2d").drawImage(P,0,0,J,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+St+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function p(P){return P.generateMipmaps&&P.minFilter!==ni&&P.minFilter!==Ei}function f(P){n.generateMipmap(P)}function b(P,S,H,j,nt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=S;if(S===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),S===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),S===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),S===n.RGBA){const St=nt?Ba:ie.getTransfer(j);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=St===fe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(P,S){let H;return P?S===null||S===Yn||S===Ds?H=n.DEPTH24_STENCIL8:S===Di?H=n.DEPTH32F_STENCIL8:S===_r&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yn||S===Ds?H=n.DEPTH_COMPONENT24:S===Di?H=n.DEPTH_COMPONENT32F:S===_r&&(H=n.DEPTH_COMPONENT16),H}function E(P,S){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==ni&&P.minFilter!==Ei?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){const S=P.target;S.removeEventListener("dispose",C),A(S),S.isVideoTexture&&h.delete(S)}function w(P){const S=P.target;S.removeEventListener("dispose",w),V(S)}function A(P){const S=i.get(P);if(S.__webglInit===void 0)return;const H=P.source,j=u.get(H);if(j){const nt=j[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&I(P),Object.keys(j).length===0&&u.delete(H)}i.remove(P)}function I(P){const S=i.get(P);n.deleteTexture(S.__webglTexture);const H=P.source,j=u.get(H);delete j[S.__cacheKey],a.memory.textures--}function V(P){const S=i.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let nt=0;nt<S.__webglFramebuffer[j].length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[j][nt]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=P.textures;for(let j=0,nt=H.length;j<nt;j++){const J=i.get(H[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(H[j])}i.remove(P)}let y=0;function M(){y=0}function R(){const P=y;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),y+=1,P}function D(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function L(P,S){const H=i.get(P);if(P.isVideoTexture&&It(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{At(H,P,S);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function z(P,S){const H=i.get(P);if(P.version>0&&H.__version!==P.version){At(H,P,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function U(P,S){const H=i.get(P);if(P.version>0&&H.__version!==P.version){At(H,P,S);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function W(P,S){const H=i.get(P);if(P.version>0&&H.__version!==P.version){$(H,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}const G={[Na]:n.REPEAT,[Un]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},it={[ni]:n.NEAREST,[_p]:n.NEAREST_MIPMAP_NEAREST,[Or]:n.NEAREST_MIPMAP_LINEAR,[Ei]:n.LINEAR,[So]:n.LINEAR_MIPMAP_NEAREST,[Nn]:n.LINEAR_MIPMAP_LINEAR},st={[Tp]:n.NEVER,[Lp]:n.ALWAYS,[Ap]:n.LESS,[md]:n.LEQUAL,[Cp]:n.EQUAL,[Ip]:n.GEQUAL,[Pp]:n.GREATER,[Rp]:n.NOTEQUAL};function rt(P,S){if(S.type===Di&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ei||S.magFilter===So||S.magFilter===Or||S.magFilter===Nn||S.minFilter===Ei||S.minFilter===So||S.minFilter===Or||S.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,G[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,G[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,G[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,it[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,it[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,st[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ni||S.minFilter!==Or&&S.minFilter!==Nn||S.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function yt(P,S){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",C));const j=S.source;let nt=u.get(j);nt===void 0&&(nt={},u.set(j,nt));const J=D(S);if(J!==P.__cacheKey){nt[J]===void 0&&(nt[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),nt[J].usedTimes++;const St=nt[P.__cacheKey];St!==void 0&&(nt[P.__cacheKey].usedTimes--,St.usedTimes===0&&I(S)),P.__cacheKey=J,P.__webglTexture=nt[J].texture}return H}function At(P,S,H){let j=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=n.TEXTURE_3D);const nt=yt(P,S),J=S.source;e.bindTexture(j,P.__webglTexture,n.TEXTURE0+H);const St=i.get(J);if(J.version!==St.__version||nt===!0){e.activeTexture(n.TEXTURE0+H);const ct=ie.getPrimaries(ie.workingColorSpace),xt=S.colorSpace===dn?null:ie.getPrimaries(S.colorSpace),Qt=S.colorSpace===dn||ct===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let at=v(S.image,!1,s.maxTextureSize);at=se(S,at);const bt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type);let Ot=b(S.internalFormat,bt,Ft,S.colorSpace,S.isVideoTexture);rt(j,S);let _t;const jt=S.mipmaps,kt=S.isVideoTexture!==!0,de=St.__version===void 0||nt===!0,B=J.dataReady,pt=E(S,at);if(S.isDepthTexture)Ot=_(S.format===Us,S.type),de&&(kt?e.texStorage2D(n.TEXTURE_2D,1,Ot,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ot,at.width,at.height,0,bt,Ft,null));else if(S.isDataTexture)if(jt.length>0){kt&&de&&e.texStorage2D(n.TEXTURE_2D,pt,Ot,jt[0].width,jt[0].height);for(let K=0,et=jt.length;K<et;K++)_t=jt[K],kt?B&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,bt,Ft,_t.data):e.texImage2D(n.TEXTURE_2D,K,Ot,_t.width,_t.height,0,bt,Ft,_t.data);S.generateMipmaps=!1}else kt?(de&&e.texStorage2D(n.TEXTURE_2D,pt,Ot,at.width,at.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,bt,Ft,at.data)):e.texImage2D(n.TEXTURE_2D,0,Ot,at.width,at.height,0,bt,Ft,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){kt&&de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Ot,jt[0].width,jt[0].height,at.depth);for(let K=0,et=jt.length;K<et;K++)if(_t=jt[K],S.format!==Ai)if(bt!==null)if(kt){if(B)if(S.layerUpdates.size>0){const dt=Qh(_t.width,_t.height,S.format,S.type);for(const mt of S.layerUpdates){const Jt=_t.data.subarray(mt*dt/_t.data.BYTES_PER_ELEMENT,(mt+1)*dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,mt,_t.width,_t.height,1,bt,Jt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,at.depth,bt,_t.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Ot,_t.width,_t.height,at.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,at.depth,bt,Ft,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,Ot,_t.width,_t.height,at.depth,0,bt,Ft,_t.data)}else{kt&&de&&e.texStorage2D(n.TEXTURE_2D,pt,Ot,jt[0].width,jt[0].height);for(let K=0,et=jt.length;K<et;K++)_t=jt[K],S.format!==Ai?bt!==null?kt?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,bt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,K,Ot,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?B&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,bt,Ft,_t.data):e.texImage2D(n.TEXTURE_2D,K,Ot,_t.width,_t.height,0,bt,Ft,_t.data)}else if(S.isDataArrayTexture)if(kt){if(de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Ot,at.width,at.height,at.depth),B)if(S.layerUpdates.size>0){const K=Qh(at.width,at.height,S.format,S.type);for(const et of S.layerUpdates){const dt=at.data.subarray(et*K/at.data.BYTES_PER_ELEMENT,(et+1)*K/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,bt,Ft,dt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Ft,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,at.width,at.height,at.depth,0,bt,Ft,at.data);else if(S.isData3DTexture)kt?(de&&e.texStorage3D(n.TEXTURE_3D,pt,Ot,at.width,at.height,at.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Ft,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,at.width,at.height,at.depth,0,bt,Ft,at.data);else if(S.isFramebufferTexture){if(de)if(kt)e.texStorage2D(n.TEXTURE_2D,pt,Ot,at.width,at.height);else{let K=at.width,et=at.height;for(let dt=0;dt<pt;dt++)e.texImage2D(n.TEXTURE_2D,dt,Ot,K,et,0,bt,Ft,null),K>>=1,et>>=1}}else if(jt.length>0){if(kt&&de){const K=Lt(jt[0]);e.texStorage2D(n.TEXTURE_2D,pt,Ot,K.width,K.height)}for(let K=0,et=jt.length;K<et;K++)_t=jt[K],kt?B&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,bt,Ft,_t):e.texImage2D(n.TEXTURE_2D,K,Ot,bt,Ft,_t);S.generateMipmaps=!1}else if(kt){if(de){const K=Lt(at);e.texStorage2D(n.TEXTURE_2D,pt,Ot,K.width,K.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Ft,at)}else e.texImage2D(n.TEXTURE_2D,0,Ot,bt,Ft,at);p(S)&&f(j),St.__version=J.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function $(P,S,H){if(S.image.length!==6)return;const j=yt(P,S),nt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);const J=i.get(nt);if(nt.version!==J.__version||j===!0){e.activeTexture(n.TEXTURE0+H);const St=ie.getPrimaries(ie.workingColorSpace),ct=S.colorSpace===dn?null:ie.getPrimaries(S.colorSpace),xt=S.colorSpace===dn||St===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Qt=S.isCompressedTexture||S.image[0].isCompressedTexture,at=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let et=0;et<6;et++)!Qt&&!at?bt[et]=v(S.image[et],!0,s.maxCubemapSize):bt[et]=at?S.image[et].image:S.image[et],bt[et]=se(S,bt[et]);const Ft=bt[0],Ot=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),jt=b(S.internalFormat,Ot,_t,S.colorSpace),kt=S.isVideoTexture!==!0,de=J.__version===void 0||j===!0,B=nt.dataReady;let pt=E(S,Ft);rt(n.TEXTURE_CUBE_MAP,S);let K;if(Qt){kt&&de&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,jt,Ft.width,Ft.height);for(let et=0;et<6;et++){K=bt[et].mipmaps;for(let dt=0;dt<K.length;dt++){const mt=K[dt];S.format!==Ai?Ot!==null?kt?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,mt.width,mt.height,Ot,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,jt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,mt.width,mt.height,Ot,_t,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,jt,mt.width,mt.height,0,Ot,_t,mt.data)}}}else{if(K=S.mipmaps,kt&&de){K.length>0&&pt++;const et=Lt(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,jt,et.width,et.height)}for(let et=0;et<6;et++)if(at){kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,bt[et].width,bt[et].height,Ot,_t,bt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,bt[et].width,bt[et].height,0,Ot,_t,bt[et].data);for(let dt=0;dt<K.length;dt++){const Jt=K[dt].image[et].image;kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Jt.width,Jt.height,Ot,_t,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,jt,Jt.width,Jt.height,0,Ot,_t,Jt.data)}}else{kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot,_t,bt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,Ot,_t,bt[et]);for(let dt=0;dt<K.length;dt++){const mt=K[dt];kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Ot,_t,mt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,jt,Ot,_t,mt.image[et])}}}p(S)&&f(n.TEXTURE_CUBE_MAP),J.__version=nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function tt(P,S,H,j,nt,J){const St=r.convert(H.format,H.colorSpace),ct=r.convert(H.type),xt=b(H.internalFormat,St,ct,H.colorSpace);if(!i.get(S).__hasExternalTextures){const at=Math.max(1,S.width>>J),bt=Math.max(1,S.height>>J);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,xt,at,bt,S.depth,0,St,ct,null):e.texImage2D(nt,J,xt,at,bt,0,St,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Yt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,nt,i.get(H).__webglTexture,0,$t(S)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,nt,i.get(H).__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(P,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){const j=S.depthTexture,nt=j&&j.isDepthTexture?j.type:null,J=_(S.stencilBuffer,nt),St=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=$t(S);Yt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,J,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,P)}else{const j=S.textures;for(let nt=0;nt<j.length;nt++){const J=j[nt],St=r.convert(J.format,J.colorSpace),ct=r.convert(J.type),xt=b(J.internalFormat,St,ct,J.colorSpace),Qt=$t(S);H&&Yt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,xt,S.width,S.height):Yt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,xt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,xt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function lt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);const j=i.get(S.depthTexture).__webglTexture,nt=$t(S);if(S.depthTexture.format===Ms)Yt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(S.depthTexture.format===Us)Yt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ct(P){const S=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=j}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");lt(S.__webglFramebuffer,P)}else if(H){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=n.createRenderbuffer(),ut(S.__webglDepthbuffer[j],P,!1);else{const nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ut(S.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(P,S,H){const j=i.get(P);S!==void 0&&tt(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ct(P)}function Wt(P){const S=P.texture,H=i.get(P),j=i.get(S);P.addEventListener("dispose",w);const nt=P.textures,J=P.isWebGLCubeRenderTarget===!0,St=nt.length>1;if(St||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=S.version,a.memory.textures++),J){H.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[ct]=[];for(let xt=0;xt<S.mipmaps.length;xt++)H.__webglFramebuffer[ct][xt]=n.createFramebuffer()}else H.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)H.__webglFramebuffer[ct]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(St)for(let ct=0,xt=nt.length;ct<xt;ct++){const Qt=i.get(nt[ct]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Yt(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){const xt=nt[ct];H.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ct]);const Qt=r.convert(xt.format,xt.colorSpace),at=r.convert(xt.type),bt=b(xt.internalFormat,Qt,at,xt.colorSpace,P.isXRRenderTarget===!0),Ft=$t(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,bt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,H.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),rt(n.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)tt(H.__webglFramebuffer[ct][xt],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt);else tt(H.__webglFramebuffer[ct],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(S)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ct=0,xt=nt.length;ct<xt;ct++){const Qt=nt[ct],at=i.get(Qt);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),rt(n.TEXTURE_2D,Qt),tt(H.__webglFramebuffer,P,Qt,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),p(Qt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,j.__webglTexture),rt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)tt(H.__webglFramebuffer[xt],P,S,n.COLOR_ATTACHMENT0,ct,xt);else tt(H.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,ct,0);p(S)&&f(ct),e.unbindTexture()}P.depthBuffer&&Ct(P)}function Kt(P){const S=P.textures;for(let H=0,j=S.length;H<j;H++){const nt=S[H];if(p(nt)){const J=P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,St=i.get(nt).__webglTexture;e.bindTexture(J,St),f(J),e.unbindTexture()}}}const zt=[],N=[];function Le(P){if(P.samples>0){if(Yt(P)===!1){const S=P.textures,H=P.width,j=P.height;let nt=n.COLOR_BUFFER_BIT;const J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(P),ct=S.length>1;if(ct)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const Qt=i.get(S[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,H,j,0,0,H,j,nt,n.NEAREST),l===!0&&(zt.length=0,N.length=0,zt.push(n.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(zt.push(J),N.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const Qt=i.get(S[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function $t(P){return Math.min(s.maxSamples,P.samples)}function Yt(P){const S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(P){const S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function se(P,S){const H=P.colorSpace,j=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==xn&&H!==dn&&(ie.getTransfer(H)===fe?(j!==Ai||nt!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Lt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=M,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=U,this.setTextureCube=W,this.rebindTextures=gt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Yt}function Zy(n,t){function e(i,s=dn){let r;const a=ie.getTransfer(s);if(i===tn)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return n.BYTE;if(i===od)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===cd)return n.ALPHA;if(i===hd)return n.RGB;if(i===Ai)return n.RGBA;if(i===ud)return n.LUMINANCE;if(i===dd)return n.LUMINANCE_ALPHA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===bc)return n.RED;if(i===_c)return n.RED_INTEGER;if(i===fd)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===_a||i===Ma||i===Sa||i===wa)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ml||i===Sl||i===wl||i===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===Al||i===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tl||i===Al)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pl||i===Rl||i===Il||i===Ll||i===Dl||i===Ul||i===Nl||i===Bl||i===Fl||i===Ol||i===kl||i===zl||i===Gl||i===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ul)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ea||i===Hl||i===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ea)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pd||i===Xl||i===$l||i===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ea)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Jy extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ke extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qy={type:"move"};class Zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,i),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`;class ix{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new be({vertexShader:tx,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nx extends Gs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null;const v=new ix,p=e.getContextAttributes();let f=null,b=null;const _=[],E=[],C=new Rt;let w=null;const A=new ei;A.layers.enable(1),A.viewport=new Se;const I=new ei;I.layers.enable(2),I.viewport=new Se;const V=[A,I],y=new Jy;y.layers.enable(1),y.layers.enable(2);let M=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=_[$];return tt===void 0&&(tt=new Zo,_[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=_[$];return tt===void 0&&(tt=new Zo,_[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=_[$];return tt===void 0&&(tt=new Zo,_[$]=tt),tt.getHandSpace()};function D($){const tt=E.indexOf($.inputSource);if(tt===-1)return;const ut=_[tt];ut!==void 0&&(ut.update($.inputSource,$.frame,c||a),ut.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let $=0;$<_.length;$++){const tt=E[$];tt!==null&&(E[$]=null,_[$].disconnect(tt))}M=null,R=null,v.reset(),t.setRenderTarget(f),m=null,u=null,d=null,s=null,b=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ci(m.framebufferWidth,m.framebufferHeight,{format:Ai,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,ut=null,lt=null;p.depth&&(lt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?Us:Ms,ut=p.stencil?Ds:Yn);const Ct={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ci(u.textureWidth,u.textureHeight,{format:Ai,type:tn,depthTexture:new Pd(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z($){for(let tt=0;tt<$.removed.length;tt++){const ut=$.removed[tt],lt=E.indexOf(ut);lt>=0&&(E[lt]=null,_[lt].disconnect(ut))}for(let tt=0;tt<$.added.length;tt++){const ut=$.added[tt];let lt=E.indexOf(ut);if(lt===-1){for(let gt=0;gt<_.length;gt++)if(gt>=E.length){E.push(ut),lt=gt;break}else if(E[gt]===null){E[gt]=ut,lt=gt;break}if(lt===-1)break}const Ct=_[lt];Ct&&Ct.connect(ut)}}const U=new O,W=new O;function G($,tt,ut){U.setFromMatrixPosition(tt.matrixWorld),W.setFromMatrixPosition(ut.matrixWorld);const lt=U.distanceTo(W),Ct=tt.projectionMatrix.elements,gt=ut.projectionMatrix.elements,Wt=Ct[14]/(Ct[10]-1),Kt=Ct[14]/(Ct[10]+1),zt=(Ct[9]+1)/Ct[5],N=(Ct[9]-1)/Ct[5],Le=(Ct[8]-1)/Ct[0],$t=(gt[8]+1)/gt[0],Yt=Wt*Le,It=Wt*$t,se=lt/(-Le+$t),Lt=se*-Le;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Lt),$.translateZ(se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const P=Wt+se,S=Kt+se,H=Yt-Lt,j=It+(lt-Lt),nt=zt*Kt/S*P,J=N*Kt/S*P;$.projectionMatrix.makePerspective(H,j,nt,J,P,S),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function it($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,ut=$.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(ut=v.depthFar)),y.near=I.near=A.near=tt,y.far=I.far=A.far=ut,(M!==y.near||R!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,R=y.far);const lt=$.parent,Ct=y.cameras;it(y,lt);for(let gt=0;gt<Ct.length;gt++)it(Ct[gt],lt);Ct.length===2?G(y,A,I):y.projectionMatrix.copy(A.projectionMatrix),st($,y,lt)};function st($,tt,ut){ut===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(ut.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Mr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let rt=null;function yt($,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){const ut=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let lt=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let gt=0;gt<ut.length;gt++){const Wt=ut[gt];let Kt=null;if(m!==null)Kt=m.getViewport(Wt);else{const N=d.getViewSubImage(u,Wt);Kt=N.viewport,gt===0&&(t.setRenderTargetTextures(b,N.colorTexture,u.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(b))}let zt=V[gt];zt===void 0&&(zt=new ei,zt.layers.enable(gt),zt.viewport=new Se,V[gt]=zt),zt.matrix.fromArray(Wt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Wt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),gt===0&&(y.matrix.copy(zt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(zt)}const Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const gt=d.getDepthInformation(ut[0]);gt&&gt.isValid&&gt.texture&&v.init(t,gt,s.renderState)}}for(let ut=0;ut<_.length;ut++){const lt=E[ut],Ct=_[ut];lt!==null&&Ct!==void 0&&Ct.update(lt,tt,c||a)}rt&&rt($,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}const At=new Ad;At.setAnimationLoop(yt),this.setAnimationLoop=function($){rt=$},this.dispose=function(){}}}const Tn=new Pi,sx=new ce;function rx(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Sd(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,b,_,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,b,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ke&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ke&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const b=t.get(f),_=b.envMap,E=b.envMapRotation;_&&(p.envMap.value=_,Tn.copy(E),Tn.x*=-1,Tn.y*=-1,Tn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Tn.y*=-1,Tn.z*=-1),p.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(Tn)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,b,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*b,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,b){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ke&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const b=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ax(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){const E=_.program;i.uniformBlockBinding(b,E)}function c(b,_){let E=s[b.id];E===void 0&&(g(b),E=h(b),s[b.id]=E,b.addEventListener("dispose",p));const C=_.program;i.updateUBOMapping(b,C);const w=t.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function h(b){const _=d();b.__bindingPointIndex=_;const E=n.createBuffer(),C=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,E),E}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const _=s[b.id],E=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,A=E.length;w<A;w++){const I=Array.isArray(E[w])?E[w]:[E[w]];for(let V=0,y=I.length;V<y;V++){const M=I[V];if(m(M,w,V,C)===!0){const R=M.__offset,D=Array.isArray(M.value)?M.value:[M.value];let L=0;for(let z=0;z<D.length;z++){const U=D[z],W=v(U);typeof U=="number"||typeof U=="boolean"?(M.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,R+L,M.__data)):U.isMatrix3?(M.__data[0]=U.elements[0],M.__data[1]=U.elements[1],M.__data[2]=U.elements[2],M.__data[3]=0,M.__data[4]=U.elements[3],M.__data[5]=U.elements[4],M.__data[6]=U.elements[5],M.__data[7]=0,M.__data[8]=U.elements[6],M.__data[9]=U.elements[7],M.__data[10]=U.elements[8],M.__data[11]=0):(U.toArray(M.__data,L),L+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,_,E,C){const w=b.value,A=_+"_"+E;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{const I=C[A];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return C[A]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(b){const _=b.uniforms;let E=0;const C=16;for(let A=0,I=_.length;A<I;A++){const V=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,M=V.length;y<M;y++){const R=V[y],D=Array.isArray(R.value)?R.value:[R.value];for(let L=0,z=D.length;L<z;L++){const U=D[L],W=v(U),G=E%C,it=G%W.boundary,st=G+it;E+=it,st!==0&&C-st<W.storage&&(E+=C-st),R.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=E,E+=W.storage}}}const w=E%C;return w>0&&(E+=C-w),b.__size=E,b.__cache={},this}function v(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function p(b){const _=b.target;_.removeEventListener("dispose",p);const E=a.indexOf(_.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Ud{constructor(t={}){const{canvas:e=Kp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const f=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ne,this.toneMapping=vn,this.toneMappingExposure=1;const _=this;let E=!1,C=0,w=0,A=null,I=-1,V=null;const y=new Se,M=new Se;let R=null;const D=new Q(0);let L=0,z=e.width,U=e.height,W=1,G=null,it=null;const st=new Se(0,0,z,U),rt=new Se(0,0,z,U);let yt=!1;const At=new Td;let $=!1,tt=!1;const ut=new ce,lt=new ce,Ct=new O,gt=new Se,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function zt(){return A===null?W:1}let N=i;function Le(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${gc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),N===null){const F="webgl2";if(N=Le(F,T),N===null)throw Le(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let $t,Yt,It,se,Lt,P,S,H,j,nt,J,St,ct,xt,Qt,at,bt,Ft,Ot,_t,jt,kt,de,B;function pt(){$t=new dv(N),$t.init(),kt=new Zy(N,$t),Yt=new av(N,$t,t,kt),It=new qy(N),Yt.reverseDepthBuffer&&It.buffers.depth.setReversed(!0),se=new mv(N),Lt=new Dy,P=new jy(N,$t,It,Lt,Yt,kt,se),S=new lv(_),H=new uv(_),j=new Mm(N),de=new sv(N,j),nt=new fv(N,j,se,de),J=new vv(N,nt,j,se),Ot=new gv(N,Yt,P),at=new ov(Lt),St=new Ly(_,S,H,$t,Yt,de,at),ct=new rx(_,Lt),xt=new Ny,Qt=new Gy($t),Ft=new nv(_,S,H,It,J,u,l),bt=new $y(_,J,Yt),B=new ax(N,se,Yt,It),_t=new rv(N,$t,se),jt=new pv(N,$t,se),se.programs=St.programs,_.capabilities=Yt,_.extensions=$t,_.properties=Lt,_.renderLists=xt,_.shadowMap=bt,_.state=It,_.info=se}pt();const K=new nx(_,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=$t.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=$t.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(z,U,!1))},this.getSize=function(T){return T.set(z,U)},this.setSize=function(T,F,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,U=F,e.width=Math.floor(T*W),e.height=Math.floor(F*W),X===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(z*W,U*W).floor()},this.setDrawingBufferSize=function(T,F,X){z=T,U=F,W=X,e.width=Math.floor(T*X),e.height=Math.floor(F*X),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(y)},this.getViewport=function(T){return T.copy(st)},this.setViewport=function(T,F,X,Y){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,F,X,Y),It.viewport(y.copy(st).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,F,X,Y){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,F,X,Y),It.scissor(M.copy(rt).multiplyScalar(W).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(T){It.setScissorTest(yt=T)},this.setOpaqueSort=function(T){G=T},this.setTransparentSort=function(T){it=T},this.getClearColor=function(T){return T.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(T=!0,F=!0,X=!0){let Y=0;if(T){let k=!1;if(A!==null){const ot=A.texture.format;k=ot===Sc||ot===Mc||ot===_c}if(k){const ot=A.texture.type,ft=ot===tn||ot===Yn||ot===_r||ot===Ds||ot===yc||ot===xc,Mt=Ft.getClearColor(),wt=Ft.getClearAlpha(),Ut=Mt.r,Bt=Mt.g,Et=Mt.b;ft?(m[0]=Ut,m[1]=Bt,m[2]=Et,m[3]=wt,N.clearBufferuiv(N.COLOR,0,m)):(g[0]=Ut,g[1]=Bt,g[2]=Et,g[3]=wt,N.clearBufferiv(N.COLOR,0,g))}else Y|=N.COLOR_BUFFER_BIT}F&&(Y|=N.DEPTH_BUFFER_BIT,N.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),Qt.dispose(),Lt.dispose(),S.dispose(),H.dispose(),J.dispose(),de.dispose(),B.dispose(),St.dispose(),K.dispose(),K.removeEventListener("sessionstart",jc),K.removeEventListener("sessionend",Zc),bn.stop()};function et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=se.autoReset,F=bt.enabled,X=bt.autoUpdate,Y=bt.needsUpdate,k=bt.type;pt(),se.autoReset=T,bt.enabled=F,bt.autoUpdate=X,bt.needsUpdate=Y,bt.type=k}function mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Jt(T){const F=T.target;F.removeEventListener("dispose",Jt),we(F)}function we(T){Ze(T),Lt.remove(T)}function Ze(T){const F=Lt.get(T).programs;F!==void 0&&(F.forEach(function(X){St.releaseProgram(X)}),T.isShaderMaterial&&St.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,Y,k,ot){F===null&&(F=Wt);const ft=k.isMesh&&k.matrixWorld.determinant()<0,Mt=Rf(T,F,X,Y,k);It.setMaterial(Y,ft);let wt=X.index,Ut=1;if(Y.wireframe===!0){if(wt=nt.getWireframeAttribute(X),wt===void 0)return;Ut=2}const Bt=X.drawRange,Et=X.attributes.position;let oe=Bt.start*Ut,pe=(Bt.start+Bt.count)*Ut;ot!==null&&(oe=Math.max(oe,ot.start*Ut),pe=Math.min(pe,(ot.start+ot.count)*Ut)),wt!==null?(oe=Math.max(oe,0),pe=Math.min(pe,wt.count)):Et!=null&&(oe=Math.max(oe,0),pe=Math.min(pe,Et.count));const ye=pe-oe;if(ye<0||ye===1/0)return;de.setup(k,Y,Mt,X,wt);let si,re=_t;if(wt!==null&&(si=j.get(wt),re=jt,re.setIndex(si)),k.isMesh)Y.wireframe===!0?(It.setLineWidth(Y.wireframeLinewidth*zt()),re.setMode(N.LINES)):re.setMode(N.TRIANGLES);else if(k.isLine){let Tt=Y.linewidth;Tt===void 0&&(Tt=1),It.setLineWidth(Tt*zt()),k.isLineSegments?re.setMode(N.LINES):k.isLineLoop?re.setMode(N.LINE_LOOP):re.setMode(N.LINE_STRIP)}else k.isPoints?re.setMode(N.POINTS):k.isSprite&&re.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)re.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))re.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Tt=k._multiDrawStarts,De=k._multiDrawCounts,ae=k._multiDrawCount,yi=wt?j.get(wt).bytesPerElement:1,Jn=Lt.get(Y).currentProgram.getUniforms();for(let ri=0;ri<ae;ri++)Jn.setValue(N,"_gl_DrawID",ri),re.render(Tt[ri]/yi,De[ri])}else if(k.isInstancedMesh)re.renderInstances(oe,ye,k.count);else if(X.isInstancedBufferGeometry){const Tt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,De=Math.min(X.instanceCount,Tt);re.renderInstances(oe,ye,De)}else re.render(oe,ye)};function te(T,F,X){T.transparent===!0&&T.side===ii&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,Fr(T,F,X),T.side=Qi,T.needsUpdate=!0,Fr(T,F,X),T.side=ii):Fr(T,F,X)}this.compile=function(T,F,X=null){X===null&&(X=T),p=Qt.get(X),p.init(F),b.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==X&&T.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Y=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ot=k.material;if(ot)if(Array.isArray(ot))for(let ft=0;ft<ot.length;ft++){const Mt=ot[ft];te(Mt,X,k),Y.add(Mt)}else te(ot,X,k),Y.add(ot)}),b.pop(),p=null,Y},this.compileAsync=function(T,F,X=null){const Y=this.compile(T,F,X);return new Promise(k=>{function ot(){if(Y.forEach(function(ft){Lt.get(ft).currentProgram.isReady()&&Y.delete(ft)}),Y.size===0){k(T);return}setTimeout(ot,10)}$t.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Je=null;function Oi(T){Je&&Je(T)}function jc(){bn.stop()}function Zc(){bn.start()}const bn=new Ad;bn.setAnimationLoop(Oi),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(T){Je=T,K.setAnimationLoop(T),T===null?bn.stop():bn.start()},K.addEventListener("sessionstart",jc),K.addEventListener("sessionend",Zc),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,A),p=Qt.get(T,b.length),p.init(F),b.push(p),lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),At.setFromProjectionMatrix(lt),tt=this.localClippingEnabled,$=at.init(this.clippingPlanes,tt),v=xt.get(T,f.length),v.init(),f.push(v),K.enabled===!0&&K.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&yo(ot,F,-1/0,_.sortObjects)}yo(T,F,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(G,it),Kt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Kt&&Ft.addToRenderList(v,T),this.info.render.frame++,$===!0&&at.beginShadows();const X=p.state.shadowsArray;bt.render(X,T,F),$===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=v.opaque,k=v.transmissive;if(p.setupLights(),F.isArrayCamera){const ot=F.cameras;if(k.length>0)for(let ft=0,Mt=ot.length;ft<Mt;ft++){const wt=ot[ft];Qc(Y,k,T,wt)}Kt&&Ft.render(T);for(let ft=0,Mt=ot.length;ft<Mt;ft++){const wt=ot[ft];Jc(v,T,wt,wt.viewport)}}else k.length>0&&Qc(Y,k,T,F),Kt&&Ft.render(T),Jc(v,T,F);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(_,T,F),de.resetDefaultState(),I=-1,V=null,b.pop(),b.length>0?(p=b[b.length-1],$===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function yo(T,F,X,Y){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||At.intersectsSprite(T)){Y&&gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(lt);const ft=J.update(T),Mt=T.material;Mt.visible&&v.push(T,ft,Mt,X,gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||At.intersectsObject(T))){const ft=J.update(T),Mt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),gt.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),gt.copy(ft.boundingSphere.center)),gt.applyMatrix4(T.matrixWorld).applyMatrix4(lt)),Array.isArray(Mt)){const wt=ft.groups;for(let Ut=0,Bt=wt.length;Ut<Bt;Ut++){const Et=wt[Ut],oe=Mt[Et.materialIndex];oe&&oe.visible&&v.push(T,ft,oe,X,gt.z,Et)}}else Mt.visible&&v.push(T,ft,Mt,X,gt.z,null)}}const ot=T.children;for(let ft=0,Mt=ot.length;ft<Mt;ft++)yo(ot[ft],F,X,Y)}function Jc(T,F,X,Y){const k=T.opaque,ot=T.transmissive,ft=T.transparent;p.setupLightsView(X),$===!0&&at.setGlobalState(_.clippingPlanes,X),Y&&It.viewport(y.copy(Y)),k.length>0&&Br(k,F,X),ot.length>0&&Br(ot,F,X),ft.length>0&&Br(ft,F,X),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Qc(T,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Ci(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?ji:tn,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ot=p.state.transmissionRenderTarget[Y.id],ft=Y.viewport||y;ot.setSize(ft.z,ft.w);const Mt=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(D),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),Kt&&Ft.render(X);const wt=_.toneMapping;_.toneMapping=vn;const Ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),$===!0&&at.setGlobalState(_.clippingPlanes,Y),Br(T,X,Y),P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Et=0,oe=F.length;Et<oe;Et++){const pe=F[Et],ye=pe.object,si=pe.geometry,re=pe.material,Tt=pe.group;if(re.side===ii&&ye.layers.test(Y.layers)){const De=re.side;re.side=Ke,re.needsUpdate=!0,th(ye,X,Y,si,re,Tt),re.side=De,re.needsUpdate=!0,Bt=!0}}Bt===!0&&(P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot))}_.setRenderTarget(Mt),_.setClearColor(D,L),Ut!==void 0&&(Y.viewport=Ut),_.toneMapping=wt}function Br(T,F,X){const Y=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ot=T.length;k<ot;k++){const ft=T[k],Mt=ft.object,wt=ft.geometry,Ut=Y===null?ft.material:Y,Bt=ft.group;Mt.layers.test(X.layers)&&th(Mt,F,X,wt,Ut,Bt)}}function th(T,F,X,Y,k,ot){T.onBeforeRender(_,F,X,Y,k,ot),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,F,X,Y,T,ot),k.transparent===!0&&k.side===ii&&k.forceSinglePass===!1?(k.side=Ke,k.needsUpdate=!0,_.renderBufferDirect(X,F,Y,k,T,ot),k.side=Qi,k.needsUpdate=!0,_.renderBufferDirect(X,F,Y,k,T,ot),k.side=ii):_.renderBufferDirect(X,F,Y,k,T,ot),T.onAfterRender(_,F,X,Y,k,ot)}function Fr(T,F,X){F.isScene!==!0&&(F=Wt);const Y=Lt.get(T),k=p.state.lights,ot=p.state.shadowsArray,ft=k.state.version,Mt=St.getParameters(T,k.state,ot,F,X),wt=St.getProgramCacheKey(Mt);let Ut=Y.programs;Y.environment=T.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(T.isMeshStandardMaterial?H:S).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Jt),Ut=new Map,Y.programs=Ut);let Bt=Ut.get(wt);if(Bt!==void 0){if(Y.currentProgram===Bt&&Y.lightsStateVersion===ft)return ih(T,Mt),Bt}else Mt.uniforms=St.getUniforms(T),T.onBeforeCompile(Mt,_),Bt=St.acquireProgram(Mt,wt),Ut.set(wt,Bt),Y.uniforms=Mt.uniforms;const Et=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Et.clippingPlanes=at.uniform),ih(T,Mt),Y.needsLights=Lf(T),Y.lightsStateVersion=ft,Y.needsLights&&(Et.ambientLightColor.value=k.state.ambient,Et.lightProbe.value=k.state.probe,Et.directionalLights.value=k.state.directional,Et.directionalLightShadows.value=k.state.directionalShadow,Et.spotLights.value=k.state.spot,Et.spotLightShadows.value=k.state.spotShadow,Et.rectAreaLights.value=k.state.rectArea,Et.ltc_1.value=k.state.rectAreaLTC1,Et.ltc_2.value=k.state.rectAreaLTC2,Et.pointLights.value=k.state.point,Et.pointLightShadows.value=k.state.pointShadow,Et.hemisphereLights.value=k.state.hemi,Et.directionalShadowMap.value=k.state.directionalShadowMap,Et.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Et.spotShadowMap.value=k.state.spotShadowMap,Et.spotLightMatrix.value=k.state.spotLightMatrix,Et.spotLightMap.value=k.state.spotLightMap,Et.pointShadowMap.value=k.state.pointShadowMap,Et.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Bt,Y.uniformsList=null,Bt}function eh(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Aa.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function ih(T,F){const X=Lt.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Rf(T,F,X,Y,k){F.isScene!==!0&&(F=Wt),P.resetTextureUnits();const ot=F.fog,ft=Y.isMeshStandardMaterial?F.environment:null,Mt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xn,wt=(Y.isMeshStandardMaterial?H:S).get(Y.envMap||ft),Ut=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Bt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Et=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,pe=!!X.morphAttributes.color;let ye=vn;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ye=_.toneMapping);const si=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,re=si!==void 0?si.length:0,Tt=Lt.get(Y),De=p.state.lights;if($===!0&&(tt===!0||T!==V)){const ci=T===V&&Y.id===I;at.setState(Y,T,ci)}let ae=!1;Y.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==De.state.version||Tt.outputColorSpace!==Mt||k.isBatchedMesh&&Tt.batching===!1||!k.isBatchedMesh&&Tt.batching===!0||k.isBatchedMesh&&Tt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Tt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Tt.instancing===!1||!k.isInstancedMesh&&Tt.instancing===!0||k.isSkinnedMesh&&Tt.skinning===!1||!k.isSkinnedMesh&&Tt.skinning===!0||k.isInstancedMesh&&Tt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Tt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Tt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Tt.instancingMorph===!1&&k.morphTexture!==null||Tt.envMap!==wt||Y.fog===!0&&Tt.fog!==ot||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==at.numPlanes||Tt.numIntersection!==at.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==Bt||Tt.morphTargets!==Et||Tt.morphNormals!==oe||Tt.morphColors!==pe||Tt.toneMapping!==ye||Tt.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Tt.__version=Y.version);let yi=Tt.currentProgram;ae===!0&&(yi=Fr(Y,F,k));let Jn=!1,ri=!1,xo=!1;const _e=yi.getUniforms(),en=Tt.uniforms;if(It.useProgram(yi.program)&&(Jn=!0,ri=!0,xo=!0),Y.id!==I&&(I=Y.id,ri=!0),Jn||V!==T){Yt.reverseDepthBuffer?(ut.copy(T.projectionMatrix),Zp(ut),Jp(ut),_e.setValue(N,"projectionMatrix",ut)):_e.setValue(N,"projectionMatrix",T.projectionMatrix),_e.setValue(N,"viewMatrix",T.matrixWorldInverse);const ci=_e.map.cameraPosition;ci!==void 0&&ci.setValue(N,Ct.setFromMatrixPosition(T.matrixWorld)),Yt.logarithmicDepthBuffer&&_e.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_e.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,ri=!0,xo=!0)}if(k.isSkinnedMesh){_e.setOptional(N,k,"bindMatrix"),_e.setOptional(N,k,"bindMatrixInverse");const ci=k.skeleton;ci&&(ci.boneTexture===null&&ci.computeBoneTexture(),_e.setValue(N,"boneTexture",ci.boneTexture,P))}k.isBatchedMesh&&(_e.setOptional(N,k,"batchingTexture"),_e.setValue(N,"batchingTexture",k._matricesTexture,P),_e.setOptional(N,k,"batchingIdTexture"),_e.setValue(N,"batchingIdTexture",k._indirectTexture,P),_e.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&_e.setValue(N,"batchingColorTexture",k._colorsTexture,P));const bo=X.morphAttributes;if((bo.position!==void 0||bo.normal!==void 0||bo.color!==void 0)&&Ot.update(k,X,yi),(ri||Tt.receiveShadow!==k.receiveShadow)&&(Tt.receiveShadow=k.receiveShadow,_e.setValue(N,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(en.envMap.value=wt,en.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(en.envMapIntensity.value=F.environmentIntensity),ri&&(_e.setValue(N,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&If(en,xo),ot&&Y.fog===!0&&ct.refreshFogUniforms(en,ot),ct.refreshMaterialUniforms(en,Y,W,U,p.state.transmissionRenderTarget[T.id]),Aa.upload(N,eh(Tt),en,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Aa.upload(N,eh(Tt),en,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_e.setValue(N,"center",k.center),_e.setValue(N,"modelViewMatrix",k.modelViewMatrix),_e.setValue(N,"normalMatrix",k.normalMatrix),_e.setValue(N,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const ci=Y.uniformsGroups;for(let _o=0,Df=ci.length;_o<Df;_o++){const nh=ci[_o];B.update(nh,yi),B.bind(nh,yi)}}return yi}function If(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Lf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,F,X){Lt.get(T.texture).__webglTexture=F,Lt.get(T.depthTexture).__webglTexture=X;const Y=Lt.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const X=Lt.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,X=0){A=T,C=F,w=X;let Y=!0,k=null,ot=!1,ft=!1;if(T){const wt=Lt.get(T);if(wt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(wt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(wt.__hasExternalTextures)P.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Et=T.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&Lt.has(Et)&&(T.width!==Et.image.width||T.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);const Bt=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?k=Bt[F][X]:k=Bt[F],ot=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?k=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?k=Bt[X]:k=Bt,y.copy(T.viewport),M.copy(T.scissor),R=T.scissorTest}else y.copy(st).multiplyScalar(W).floor(),M.copy(rt).multiplyScalar(W).floor(),R=yt;if(It.bindFramebuffer(N.FRAMEBUFFER,k)&&Y&&It.drawBuffers(T,k),It.viewport(y),It.scissor(M),It.setScissorTest(R),ot){const wt=Lt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,X)}else if(ft){const wt=Lt.get(T.texture),Ut=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.__webglTexture,X||0,Ut)}I=-1},this.readRenderTargetPixels=function(T,F,X,Y,k,ot,ft){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){It.bindFramebuffer(N.FRAMEBUFFER,Mt);try{const wt=T.texture,Ut=wt.format,Bt=wt.type;if(!Yt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Y&&X>=0&&X<=T.height-k&&N.readPixels(F,X,Y,k,kt.convert(Ut),kt.convert(Bt),ot)}finally{const wt=A!==null?Lt.get(A).__webglFramebuffer:null;It.bindFramebuffer(N.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,Y,k,ot,ft){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){const wt=T.texture,Ut=wt.format,Bt=wt.type;if(!Yt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-Y&&X>=0&&X<=T.height-k){It.bindFramebuffer(N.FRAMEBUFFER,Mt);const Et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.bufferData(N.PIXEL_PACK_BUFFER,ot.byteLength,N.STREAM_READ),N.readPixels(F,X,Y,k,kt.convert(Ut),kt.convert(Bt),0);const oe=A!==null?Lt.get(A).__webglFramebuffer:null;It.bindFramebuffer(N.FRAMEBUFFER,oe);const pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await jp(N,pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ot),N.deleteBuffer(Et),N.deleteSync(pe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,X=0){T.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-X),k=Math.floor(T.image.width*Y),ot=Math.floor(T.image.height*Y),ft=F!==null?F.x:0,Mt=F!==null?F.y:0;P.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,ft,Mt,k,ot),It.unbindTexture()},this.copyTextureToTexture=function(T,F,X=null,Y=null,k=0){T.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],F=arguments[2],k=arguments[3]||0,X=null);let ot,ft,Mt,wt,Ut,Bt;X!==null?(ot=X.max.x-X.min.x,ft=X.max.y-X.min.y,Mt=X.min.x,wt=X.min.y):(ot=T.image.width,ft=T.image.height,Mt=0,wt=0),Y!==null?(Ut=Y.x,Bt=Y.y):(Ut=0,Bt=0);const Et=kt.convert(F.format),oe=kt.convert(F.type);P.setTexture2D(F,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const pe=N.getParameter(N.UNPACK_ROW_LENGTH),ye=N.getParameter(N.UNPACK_IMAGE_HEIGHT),si=N.getParameter(N.UNPACK_SKIP_PIXELS),re=N.getParameter(N.UNPACK_SKIP_ROWS),Tt=N.getParameter(N.UNPACK_SKIP_IMAGES),De=T.isCompressedTexture?T.mipmaps[k]:T.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,De.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,De.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Mt),N.pixelStorei(N.UNPACK_SKIP_ROWS,wt),T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,Ut,Bt,ot,ft,Et,oe,De.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,Ut,Bt,De.width,De.height,Et,De.data):N.texSubImage2D(N.TEXTURE_2D,k,Ut,Bt,ot,ft,Et,oe,De),N.pixelStorei(N.UNPACK_ROW_LENGTH,pe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye),N.pixelStorei(N.UNPACK_SKIP_PIXELS,si),N.pixelStorei(N.UNPACK_SKIP_ROWS,re),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Tt),k===0&&F.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),It.unbindTexture()},this.copyTextureToTexture3D=function(T,F,X=null,Y=null,k=0){T.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],F=arguments[3],k=arguments[4]||0);let ot,ft,Mt,wt,Ut,Bt,Et,oe,pe;const ye=T.isCompressedTexture?T.mipmaps[k]:T.image;X!==null?(ot=X.max.x-X.min.x,ft=X.max.y-X.min.y,Mt=X.max.z-X.min.z,wt=X.min.x,Ut=X.min.y,Bt=X.min.z):(ot=ye.width,ft=ye.height,Mt=ye.depth,wt=0,Ut=0,Bt=0),Y!==null?(Et=Y.x,oe=Y.y,pe=Y.z):(Et=0,oe=0,pe=0);const si=kt.convert(F.format),re=kt.convert(F.type);let Tt;if(F.isData3DTexture)P.setTexture3D(F,0),Tt=N.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)P.setTexture2DArray(F,0),Tt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const De=N.getParameter(N.UNPACK_ROW_LENGTH),ae=N.getParameter(N.UNPACK_IMAGE_HEIGHT),yi=N.getParameter(N.UNPACK_SKIP_PIXELS),Jn=N.getParameter(N.UNPACK_SKIP_ROWS),ri=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ye.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt),T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Tt,k,Et,oe,pe,ot,ft,Mt,si,re,ye.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Tt,k,Et,oe,pe,ot,ft,Mt,si,ye.data):N.texSubImage3D(Tt,k,Et,oe,pe,ot,ft,Mt,si,re,ye),N.pixelStorei(N.UNPACK_ROW_LENGTH,De),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ae),N.pixelStorei(N.UNPACK_SKIP_PIXELS,yi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Jn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ri),k===0&&F.generateMipmaps&&N.generateMipmap(Tt),It.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),It.unbindTexture()},this.resetState=function(){C=0,w=0,A=null,It.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===wc?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===so?"display-p3":"srgb"}}class Pc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Q(t),this.density=e}clone(){return new Pc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jl extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ox{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new O;class Ga{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ti(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Dt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ga(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ne extends Hs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const Qs=new O,ms=new O,gs=new O,vs=new Rt,tr=new Rt,Nd=new ce,ra=new O,er=new O,aa=new O,tu=new Rt,Jo=new Rt,eu=new Rt;class li extends je{constructor(t=new Ne){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ox(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Ga(i,3,0,!1)),ps.setAttribute("uv",new Ga(i,2,3,!1))}this.geometry=ps,this.material=t,this.center=new Rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Nd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;oa(ra.set(-.5,-.5,0),gs,a,ms,s,r),oa(er.set(.5,-.5,0),gs,a,ms,s,r),oa(aa.set(.5,.5,0),gs,a,ms,s,r),tu.set(0,0),Jo.set(1,0),eu.set(1,1);let o=t.ray.intersectTriangle(ra,er,aa,!1,Qs);if(o===null&&(oa(er.set(-.5,.5,0),gs,a,ms,s,r),Jo.set(0,1),o=t.ray.intersectTriangle(ra,aa,er,!1,Qs),o===null))return;const l=t.ray.origin.distanceTo(Qs);l<t.near||l>t.far||e.push({distance:l,point:Qs.clone(),uv:pi.getInterpolation(Qs,ra,er,aa,tu,Jo,eu,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function oa(n,t,e,i,s,r){vs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(tr.x=r*vs.x-s*vs.y,tr.y=s*vs.x+r*vs.y):tr.copy(vs),n.copy(t),n.x+=tr.x,n.y+=tr.y,n.applyMatrix4(Nd)}class lx extends ze{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ni,h=ni,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class iu extends Dt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new ce,nu=new ce,la=[],su=new jn,cx=new ce,ir=new ve,nr=new Vs;class Qo extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new iu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),su.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(su)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),nr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(i),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),nu.multiplyMatrices(i,ys),ir.matrixWorld=nu,ir.raycast(t,la);for(let a=0,o=la.length;a<o;a++){const l=la[a];l.instanceId=r,l.object=this,e.push(l)}la.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new iu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new lx(new Float32Array(s*this.count),s,this.count,bc,Di));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xe extends Hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ru=new ce,Zl=new Tc,ca=new Vs,ha=new O;class Te extends je{constructor(t=new ee,e=new Xe){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;ru.copy(s).invert(),Zl.copy(t.ray).applyMatrix4(ru);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=u,v=m;g<v;g++){const p=c.getX(g);ha.fromBufferAttribute(d,p),au(ha,p,l,s,t,e,this)}}else{const u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=u,v=m;g<v;g++)ha.fromBufferAttribute(d,g),au(ha,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function au(n,t,e,i,s,r,a){const o=Zl.distanceSqToPoint(n);if(o<e){const l=new O;Zl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Pe extends ze{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rc extends ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new O,h=new Rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const m=i+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ic extends ee{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],m=[];let g=0;const v=[],p=i/2;let f=0;b(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(m,2));function b(){const E=new O,C=new O;let w=0;const A=(e-t)/i;for(let I=0;I<=r;I++){const V=[],y=I/r,M=y*(e-t)+t;for(let R=0;R<=s;R++){const D=R/s,L=D*l+o,z=Math.sin(L),U=Math.cos(L);C.x=M*z,C.y=-y*i+p,C.z=M*U,d.push(C.x,C.y,C.z),E.set(z,A,U).normalize(),u.push(E.x,E.y,E.z),m.push(D,1-y),V.push(g++)}v.push(V)}for(let I=0;I<s;I++)for(let V=0;V<r;V++){const y=v[V][I],M=v[V+1][I],R=v[V+1][I+1],D=v[V][I+1];t>0&&(h.push(y,M,D),w+=3),e>0&&(h.push(M,R,D),w+=3)}c.addGroup(f,w,0),f+=w}function _(E){const C=g,w=new Rt,A=new O;let I=0;const V=E===!0?t:e,y=E===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,p*y,0),u.push(0,y,0),m.push(.5,.5),g++;const M=g;for(let R=0;R<=s;R++){const L=R/s*l+o,z=Math.cos(L),U=Math.sin(L);A.x=V*U,A.y=p*y,A.z=V*z,d.push(A.x,A.y,A.z),u.push(0,y,0),w.x=z*.5+.5,w.y=U*.5*y+.5,m.push(w.x,w.y),g++}for(let R=0;R<s;R++){const D=C+R,L=M+R;E===!0?h.push(L,L+1,D):h.push(L+1,L,D),I+=3}c.addGroup(f,I,E===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Va extends Ic{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Va(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vn extends ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new O,u=new O,m=[],g=[],v=[],p=[];for(let f=0;f<=i;f++){const b=[],_=f/i;let E=0;f===0&&a===0?E=.5/e:f===i&&l===Math.PI&&(E=-.5/e);for(let C=0;C<=e;C++){const w=C/e;d.x=-t*Math.cos(s+w*r)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(s+w*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(w+E,1-_),b.push(c++)}h.push(b)}for(let f=0;f<i;f++)for(let b=0;b<e;b++){const _=h[f][b+1],E=h[f][b],C=h[f+1][b],w=h[f+1][b+1];(f!==0||a>0)&&m.push(_,E,w),(f!==i-1||l<Math.PI)&&m.push(E,C,w)}this.setIndex(m),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hx extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ou(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ou();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ou(){return performance.now()}const lu=new ce;class Fd{constructor(t,e,i=0,s=1/0){this.ray=new Tc(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(t,e=!0,i=[]){return Jl(t,this,i,e),i.sort(cu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Jl(t[s],this,i,e);return i.sort(cu),i}}function cu(n,t){return n.distance-t.distance}function Jl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Jl(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gc);const Od={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ux=new Cd(-1,1,1,-1,0,1);class dx extends ee{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}}const fx=new dx;class Lc{constructor(t){this._mesh=new ve(fx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ux)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class px extends $s{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Sr.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Lc(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class hu extends $s{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class mx extends $s{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class kd{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Rt);this._width=i.width,this._height=i.height,e=new Ci(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ji}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new px(Od),this.copyPass.material.blending=Ki,this.clock=new Bd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hu!==void 0&&(a instanceof hu?i=!0:a instanceof mx&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class zd extends $s{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const gx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Kn extends $s{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Rt(t.x,t.y):new Rt(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ci(r,a,{type:ji}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Ci(r,a,{type:ji});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const m=new Ci(r,a,{type:ji});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}const o=gx;this.highPassUniforms=Sr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Od;this.copyUniforms=Sr.clone(h.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Zt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new di,this.fsQuad=new Lc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Rt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Kn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Kn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Rt(.5,.5)},direction:{value:new Rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Kn.BlurDirectionX=new Rt(1,0);Kn.BlurDirectionY=new Rt(0,1);const vx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Gd extends $s{constructor(){super();const t=vx;this.uniforms=Sr.clone(t.uniforms),this.material=new hx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Lc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===td?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ed?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===id?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===nd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Ue(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function he(n,t=0,e=1){let i=0,s=0;for(;i===0;)i=n();for(;s===0;)s=n();return t+e*Math.sqrt(-2*Math.log(i))*Math.cos(Math.PI*2*s)}function wr(n){const t=Math.max(0,Math.min(1,n));return vt.tree.baseRadius*Math.pow(t,.82)*(.97+.06*Math.sin(t*11.4))}function Er(n){return vt.tree.topY-Math.max(0,Math.min(1,n))*vt.tree.height}function yx(n){return n<.52?0:n<.76?1:n<.88?2:3}function xx(n=vt.tree.count){const t=Ue(20251224),{tiers:e,branchesPerTier:i}=vt.tree,s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),h=new Float32Array(n),d=new Float32Array(n),u=new Float32Array(n);let m=0;const g=R=>Math.max(0,Math.min(1,R)),v=R=>{const D=g(R);return D*D*(3-2*D)},p=(R,D,L)=>{const U=.045+g((vt.tree.topY-D)/vt.tree.height)*.93,W=.35+U*3.65*Math.PI*2,G=Math.atan2(L,R),it=.5+.5*Math.cos(G-W);return Math.min(.845,Math.max(.012,U*.8+(1-it)*.065+(t()-.5)*.016))},f=(R,D,L,z,U,W,G,it)=>{m>=n||(s[m*3]=R,s[m*3+1]=D,s[m*3+2]=L,o[m]=z,d[m]=U,h[m]=p(R,D,L),u[m]=G,c[m]=it,l[m]=yx(t()),m++)},b=Math.floor(n*.9),_=Math.max(1,Math.floor(b/(e*i)));for(let R=0;R<e;R++){const D=.012+R/(e-1)*.975,L=Er(D),z=wr(D),U=Math.max(8,Math.round(i*(.86+.14*Math.min(1,D*1.8))));for(let yt=0;yt<U;yt++){const At=yt/U*Math.PI*2+R*.43+(t()-.5)*.14,$=z*(.84+t()*.2),tt=Math.max(.02,z*(.03+t()*.04)),ut=(.12+D*.52)*(.78+t()*.4),lt=.18+t()*.38;for(let Ct=0;Ct<_;Ct++){const gt=Math.pow(t(),.76),Wt=At+lt*gt+he(t,0,.032),Kt=tt+($-tt)*gt,zt=t()<.4,N=zt?(.055+gt*.15)*(.8+.38*Math.min(1,D*1.4)):(.014+gt*.06)*(.9+.24*Math.min(1,D*1.4)),Le=Math.cos(Wt)*Kt+he(t,0,N),$t=Math.sin(Wt)*Kt+he(t,0,N);let Yt=L+Math.sin(Math.PI*gt)*(.18+D*.08)-ut*Math.pow(gt,1.65);Yt+=he(t,0,zt?.05+gt*.035:.016+gt*.02),zt&&t()<.35&&(Yt-=Math.pow(t(),2)*(.08+gt*.18));const It=gt>.84,se=t()<.006,Lt=.74+.26*v(D/.62),P=.7+.3*v(D/.16),S=(.9+.1*v(D/.62))*(.94+.06*v(D/.16)),H=(se?2.2+t()*1.7:(zt?.64+t()*.8:1+t()*.9)*(It?1.1:1))*S,j=(se?1.08:(zt?.34+t()*.34:.7+t()*.3)*(.82+.18*D)*(.9+gt*.18))*Lt*P,nt=D*.82+t()*.045;f(Le,Yt,$t,H,j,nt,.6+t()*1.8,t())}}const W=Math.max(12,Math.round(z*11)),G=R%2===0,it=.74+.26*v(D/.62),st=.7+.3*v(D/.16),rt=(.9+.1*v(D/.62))*(.94+.06*v(D/.16));for(let yt=0;yt<W;yt++){const At=yt/W*Math.PI*2+R*.37+he(t,0,.07),$=z*(.94+t()*.07),tt=L-(.06+t()*.22)*(.5+D);f(Math.cos(At)*$+he(t,0,.035),tt,Math.sin(At)*$+he(t,0,.035),(.78+t()*.85)*rt,(G?.58+t()*.3:.36+t()*.24)*(.82+D*.22)*it*st,D*.82+t()*.04,.8+t()*1.4,t())}}for(;m<n;){const R=Math.pow(t(),1.1)*.94+.02,D=Er(R),L=wr(R)*.46*Math.sqrt(t()),z=t()*Math.PI*2,U=.74+.26*v(R/.62),W=.7+.3*v(R/.16);f(Math.cos(z)*L,D+he(t,0,.18),Math.sin(z)*L,(.8+t()*1)*(.9+.1*v(R/.62))*(.94+.06*v(R/.16)),(.35+t()*.35)*U*W,R*.82+t()*.06,.4+t()*1.4,t())}const E=Ue(20261225),{right:C,up:w,out:A,planeCos:I,planeSin:V}=Oe,y=(R,D,L)=>{const z=D*I-L*V,U=D*V+L*I;return[C[0]*R+A[0]*z+w[0]*U+Pt.centerX,C[1]*R+A[1]*z+w[1]*U+Pt.centerY,C[2]*R+A[2]*z+w[2]*U+Pt.centerZ]},M=(R,D,L)=>[C[0]*R+A[0]*D+w[0]*L+Pt.centerX,C[1]*R+A[1]*D+w[1]*L+Pt.centerY,C[2]*R+A[2]*D+w[2]*L+Pt.centerZ];for(let R=0;R<n;R++){const D=E();let L,z,U;if(D<.14){const W=Math.pow(E(),1.55)*4.8,G=E()*Math.PI*2,it=E()*2-1,st=Math.sqrt(Math.max(0,1-it*it)),rt=Math.sin(G)*st*W,yt=Math.cos(G)*st*W*.82,At=it*W;[L,z,U]=M(rt,yt,At)}else if(D<.84){const W=5.5+Math.pow(E(),.8)*(Pt.diskRadius-5.5),it=Math.floor(E()*Pt.armCount)*(Math.PI*2/Pt.armCount)+Math.log(1+W/4)*1.55,st=Math.min(1,Math.max(0,(W-5.5)/(Pt.diskRadius-5.5))),yt=E()<.82?2+Math.pow(st,.65)*16:1+Math.pow(st,.8)*6,At=Math.cos(it),$=Math.sin(it),tt=he(E,0,.24+st*1.4+W*.004),ut=he(E,0,yt),lt=At*W+At*tt-$*ut,Ct=$*W+$*tt+At*ut,gt=he(E,0,.22+.5*(1-W/Pt.diskRadius));[L,z,U]=y(lt,Ct,gt)}else if(D<.94){const W=8+Math.pow(E(),.55)*(Pt.diskRadius+3-8),G=E()*Math.PI*2,it=Math.cos(G)*W+he(E,0,.4+W*.025),st=Math.sin(G)*W+he(E,0,.36+W*.022),rt=he(E,0,.3);[L,z,U]=y(it,st,rt)}else{const W=Math.pow(E(),.8)*(Pt.diskRadius+8),G=E()*Math.PI*2,it=Math.cos(G)*W+he(E,0,.9),st=Math.sin(G)*W+he(E,0,.9),rt=he(E,0,2.2+3.2*E());[L,z,U]=y(it,st,rt)}r[R*3]=L,r[R*3+1]=z,r[R*3+2]=U}for(let R=0;R<n;R++){const D=t();let L,z,U;if(D<.68){const W=2.2+Math.pow(t(),.56)*16.5,G=t()*Math.PI*2,it=Math.acos(t()*2-1);L=Math.sin(it)*Math.cos(G)*W*1.15,z=Math.cos(it)*W*.7+1.1,U=Math.sin(it)*Math.sin(G)*W*.72}else if(D<.86){const W=3.5+Math.pow(t(),.48)*15,G=t()*Math.PI*2;L=Math.cos(G)*W,z=-5.6+t()*4.2,U=Math.sin(G)*W*.58-2}else L=(t()*2-1)*25,z=(t()*2-1)*13+.8,U=-14+t()*26;a[R*3]=L,a[R*3+1]=z,a[R*3+2]=U}return{count:n,position:s,scatter:r,cloud:a,size:o,tint:l,seed:c,delay:h,bright:d,twinkle:u}}function bx(n=1900,t=260){const e=Ue(77123),i=C=>{const w=Math.max(0,Math.min(1,C));return w*w*(3-2*w)},s=new Float32Array(n*3),r=new Float32Array(n),a=new Float32Array(n),o=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),h=new Float32Array(n),d=[{turns:3.65,phase:.35,share:.72,width:1.055,emphasis:1,brightness:1},{turns:2.05,phase:2.35,share:.21,width:.985,emphasis:.62,brightness:.72},{turns:1.12,phase:4.7,share:.07,width:1.12,emphasis:.42,brightness:.52}];let u=0;for(const C of d){const w=Math.round(n*C.share);for(let A=0;A<w;A++,u++){const I=.045+A/w*.93,V=C.phase+I*C.turns*Math.PI*2,y=wr(I)*C.width+.155+Math.sin(I*33+C.phase)*.022+(e()-.5)*.045,M=Er(I)+Math.sin(I*27+C.phase)*.02+(e()-.5)*.035;s[u*3]=Math.cos(V)*y,s[u*3+1]=M,s[u*3+2]=Math.sin(V)*y;const R=i((I-.45)/.5),D=.65+.35*i(I/.14),L=.92+.08*i(I/.14);r[u]=(.8+e()*.85)*(.62+C.emphasis*.38)*(1+.18*R)*L,c[u]=(.76+e()*.24)*C.brightness*(1+.12*R)*D,a[u]=C.emphasis===1?e()<.34?1:0:e()<.5?1:2,o[u]=e(),l[u]=I*.82+e()*.02,h[u]=1.2+e()*2.4}}const m=new Float32Array(t*3),g=new Float32Array(t),v=new Float32Array(t),p=new Float32Array(t),f=new Float32Array(t),b=new Float32Array(t),_=new Float32Array(t),E=Math.round(t*.82);for(let C=0;C<t;C++){const w=C<E,A=w?d[0]:d[1],I=w?C:C-E,V=w?E:t-E,y=Math.min(.955,.055+(I+e()*.35)/Math.max(1,V-.35)*.895),M=A.phase+y*A.turns*Math.PI*2,R=wr(y)*A.width+.17+(e()-.5)*.05;m[C*3]=Math.cos(M)*R,m[C*3+1]=Er(y)+(e()-.5)*.035,m[C*3+2]=Math.sin(M)*R;const D=i((y-.45)/.5),L=.65+.35*i(y/.14);g[C]=(1.35+e()*1.65)*(w?1:.88)*(1+.22*D)*(.94+.06*i(y/.14)),b[C]=(1.02+e()*.34)*(w?1:.82)*(1+.12*D)*L,v[C]=C%5,p[C]=e(),f[C]=y*.82+e()*.02,_[C]=.7+e()*1.8}return{lineCount:n,positions:s,sizes:r,tints:a,seeds:o,delays:l,brights:c,twinkles:h,bulbCount:t,bulbPos:m,bulbSizes:g,bulbTints:v,bulbSeeds:p,bulbDelays:f,bulbBrights:b,bulbTwinkles:_}}function _x(n=170){const t=Ue(99821),e=new Float32Array(n*3),i=new Float32Array(n),s=new Float32Array(n),r=new Float32Array(n),a=new Float32Array(n),o=new Float32Array(n),l=new Float32Array(n);for(let c=0;c<n;c++){const h=.055+Math.pow(t(),.88)*.91,d=t()*Math.PI*2,u=wr(h)*(.9+t()*.1);e[c*3]=Math.cos(d)*u,e[c*3+1]=Er(h)-t()*.35,e[c*3+2]=Math.sin(d)*u,i[c]=1.15+t()*2.25,o[c]=.8+t()*.46,s[c]=c%5,r[c]=t(),a[c]=h*.82+t()*.02,l[c]=.5+t()*1.1}return{count:n,position:e,size:i,tint:s,seed:r,delay:a,bright:o,twinkle:l}}const Mx=`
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
`,Sx=`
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
`,wx=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ex=`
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
`,Tx=`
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
`,Ax=`
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;
    float a = exp(-r * r * 24.0) * vAlpha;
    gl_FragColor = vec4(vColor, a * 0.85);
  }
`,Cx=`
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
`,Px=`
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
`,Rx=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ix=`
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
`,Lx=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Dx=`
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
`,ui=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Qe=(n,t,e)=>Math.max(t,Math.min(e,n)),ua=Math.PI*2,da=n=>Math.atan2(Math.sin(n),Math.cos(n)),cn=(n,t,e)=>{const i=Qe((e-n)/(t-n),0,1);return i*i*(3-2*i)},uu=-Math.PI*2/3;function Mi(n=256,t=[[0,"rgba(255,255,255,1)"],[.25,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]){const e=document.createElement("canvas");e.width=e.height=n;const i=e.getContext("2d"),s=i.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);for(const[a,o]of t)s.addColorStop(a,o);i.fillStyle=s,i.fillRect(0,0,n,n);const r=new Pe(e);return r.colorSpace=ne,r}function Ux(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,30);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,244,210,.95)"),e.addColorStop(.5,"rgba(255,205,110,.25)"),e.addColorStop(1,"rgba(255,180,60,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t.globalCompositeOperation="lighter",t.strokeStyle="rgba(255,255,255,.65)",t.lineWidth=1.2,t.beginPath(),t.moveTo(32,5),t.lineTo(32,59),t.moveTo(5,32),t.lineTo(59,32),t.stroke();const i=new Pe(n);return i.colorSpace=ne,i}function Nx(n){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),i=n.split("").reduce((c,h)=>c+h.charCodeAt(0),0)*97,s=Ue(i),r=(c,h=18)=>{let d=0;for(;d<256;){const u=4+s()*18;e.fillStyle=c[Math.floor(s()*c.length)],e.fillRect(0,d,512,u+1),d+=u}},a=(c,h,d,u,m=1)=>{for(let g=0;g<h;g++){const v=s()*512,p=24+s()*208,f=d+s()*(u-d),b=f*(.35+s()*.65);e.globalAlpha=m*(.5+s()*.5),e.fillStyle=c,e.beginPath(),e.ellipse(v,p,f,b,s()*Math.PI,0,Math.PI*2),e.fill()}e.globalAlpha=1},o=()=>{e.fillStyle="rgba(240,244,248,.85)",e.fillRect(0,0,512,12),e.fillRect(0,244,512,12),e.globalAlpha=.5,e.fillRect(0,12,512,8),e.fillRect(0,236,512,8),e.globalAlpha=1};n==="mercury"?(e.fillStyle="#8b8780",e.fillRect(0,0,512,256),a("#6f6b64",80,2,18,.55),a("#b3aea4",45,1,11,.35)):n==="venus"?(e.fillStyle="#d9b86c",e.fillRect(0,0,512,256),a("#f2dda3",36,24,100,.35),a("#b48b45",18,12,50,.28)):n==="earth"?(e.fillStyle="#174b91",e.fillRect(0,0,512,256),a("#3f7c46",22,12,68,.95),a("#7f8f4d",18,8,44,.6),a("#8b6845",12,6,30,.55),a("#ffffff",20,6,34,.22),o()):n==="mars"?(e.fillStyle="#b55636",e.fillRect(0,0,512,256),a("#7d3b26",40,6,42,.5),a("#d27b4f",28,4,26,.4),o()):n==="jupiter"?(r(["#d9b58c","#f0ddc0","#b77b56","#c9a078","#e6cba6"],24),e.fillStyle="#bf5a3d",e.globalAlpha=.85,e.beginPath(),e.ellipse(340,164,46,24,-.15,0,Math.PI*2),e.fill(),e.globalAlpha=1,a("#fff0d4",18,8,40,.18)):n==="saturn"?(r(["#ddc68f","#f0dfb2","#c9ad74","#e4cf9b"],22),a("#fff0c9",16,10,45,.16)):n==="uranus"?(e.fillStyle="#9fd2db",e.fillRect(0,0,512,256),a("#c8eef1",26,20,80,.25),a("#7fb9c8",16,8,36,.2)):(e.fillStyle="#3f62c6",e.fillRect(0,0,512,256),a("#6c8de7",24,14,54,.28),a("#a8bdf5",14,5,24,.35));const l=new Pe(t);return l.colorSpace=ne,l.wrapS=Na,l.anisotropy=4,l}function Bx(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,30);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,.92)"),e.addColorStop(.52,"rgba(255,255,255,.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t.globalCompositeOperation="lighter",t.strokeStyle="rgba(255,255,255,.55)",t.lineWidth=1,t.beginPath(),t.moveTo(32,8),t.lineTo(32,56),t.moveTo(8,32),t.lineTo(56,32),t.stroke();const i=new Pe(n);return i.colorSpace=ne,i}function Fx(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,26);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.16,"rgba(255,255,255,.72)"),e.addColorStop(.5,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t.globalCompositeOperation="lighter";for(const s of[0,Math.PI/2,Math.PI/4,-Math.PI/4]){t.save(),t.translate(32,32),t.rotate(s);const r=t.createLinearGradient(-30,0,30,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.32,"rgba(255,255,255,.28)"),r.addColorStop(.5,"rgba(255,255,255,.92)"),r.addColorStop(.68,"rgba(255,255,255,.28)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(-30,-.55,60,1.1),t.restore()}const i=new Pe(n);return i.colorSpace=ne,i}function Ox(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");t.translate(64,68);const e=t.createRadialGradient(0,4,4,0,4,58);e.addColorStop(0,"rgba(255,226,155,.42)"),e.addColorStop(.48,"rgba(255,194,105,.12)"),e.addColorStop(1,"rgba(255,170,70,0)"),t.fillStyle=e,t.fillRect(-64,-64,128,128);const i=t.createLinearGradient(-26,-18,26,38);i.addColorStop(0,"#fffdf0"),i.addColorStop(.2,"#ffe8ac"),i.addColorStop(.56,"#ffc15a"),i.addColorStop(.82,"#dd982e"),i.addColorStop(1,"#9f641a"),t.shadowColor="rgba(255,205,115,.95)",t.shadowBlur=16,t.fillStyle=i,t.strokeStyle="rgba(255,248,220,.95)",t.lineWidth=1.2,t.beginPath(),t.moveTo(-7,-22),t.bezierCurveTo(-4,-10,-23,0,-27,20),t.bezierCurveTo(-30,32,-37,38,-43,41),t.quadraticCurveTo(0,51,43,41),t.bezierCurveTo(37,38,30,32,27,20),t.bezierCurveTo(23,0,4,-10,7,-22),t.closePath(),t.fill(),t.shadowBlur=0,t.strokeStyle="rgba(128,76,16,.88)",t.lineWidth=2.6,t.stroke(),t.strokeStyle="rgba(255,248,220,.75)",t.lineWidth=.9,t.stroke(),t.shadowBlur=6,t.beginPath(),t.arc(0,-27,7.5,Math.PI*.12,Math.PI*.88,!0),t.strokeStyle="#ffe9b1",t.lineWidth=2.4,t.stroke(),t.shadowBlur=0,t.strokeStyle="rgba(255,255,240,.62)",t.lineWidth=2,t.beginPath(),t.moveTo(-17,-2),t.bezierCurveTo(-25,12,-26,25,-31,35),t.stroke(),t.fillStyle="#c8892c",t.beginPath(),t.arc(0,46,5.6,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,244,203,.85)",t.beginPath(),t.arc(-2,44,2,0,Math.PI*2),t.fill();const s=new Pe(n);return s.colorSpace=ne,s}function kx(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");t.translate(64,68);const e=t.createRadialGradient(0,4,2,0,4,55);e.addColorStop(0,"rgba(220,244,255,.38)"),e.addColorStop(.5,"rgba(154,212,255,.12)"),e.addColorStop(1,"rgba(120,170,255,0)"),t.fillStyle=e,t.fillRect(-64,-64,128,128);const i=t.createRadialGradient(-12,-15,3,4,6,37);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.16,"rgba(229,248,255,.98)"),i.addColorStop(.42,"rgba(151,217,255,.78)"),i.addColorStop(.72,"rgba(91,158,229,.55)"),i.addColorStop(.92,"rgba(67,124,196,.3)"),i.addColorStop(1,"rgba(50,100,170,.08)"),t.shadowColor="rgba(185,228,255,.9)",t.shadowBlur=18,t.fillStyle=i,t.beginPath(),t.arc(0,3,34,0,Math.PI*2),t.fill(),t.shadowBlur=0,t.strokeStyle="rgba(176,219,255,.72)",t.lineWidth=2.2,t.stroke(),t.strokeStyle="rgba(255,255,255,.5)",t.lineWidth=.9,t.stroke(),t.fillStyle="rgba(255,255,255,.8)",t.beginPath(),t.ellipse(-13,-12,8,5.5,-.55,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,.36)",t.beginPath(),t.ellipse(9,17,6,3.4,.6,0,Math.PI*2),t.fill();const s=t.createLinearGradient(-10,-33,10,-25);s.addColorStop(0,"#fff2c6"),s.addColorStop(1,"#c68b33"),t.fillStyle=s,t.beginPath(),t.moveTo(-10,-31),t.lineTo(10,-31),t.lineTo(8,-24),t.lineTo(-8,-24),t.closePath(),t.fill(),t.strokeStyle="rgba(255,240,190,.95)",t.lineWidth=1.6,t.beginPath(),t.arc(0,-35,5,Math.PI*.12,Math.PI*.88,!0),t.stroke();const r=new Pe(n);return r.colorSpace=ne,r}function du(n=!1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.translate(64,66);const i=n?.56:1,s=e.createRadialGradient(0,4,3,0,4,56);s.addColorStop(0,`rgba(255,142,126,${.4*i})`),s.addColorStop(.48,`rgba(205,56,66,${.15*i})`),s.addColorStop(1,"rgba(160,28,42,0)"),e.fillStyle=s,e.fillRect(-64,-64,128,128);const r=e.createRadialGradient(-12,-15,3,2,4,37);r.addColorStop(0,"#fff8f2"),r.addColorStop(.14,"#ffd8cd"),r.addColorStop(.38,"#ec6a68"),r.addColorStop(.66,"#c62f3d"),r.addColorStop(.88,"#8f1728"),r.addColorStop(1,"#5d0c18"),e.shadowColor=`rgba(232,92,90,${n?.34:.55})`,e.shadowBlur=n?10:15,e.fillStyle=r,e.beginPath(),e.arc(0,3,34,0,Math.PI*2),e.fill(),e.shadowBlur=0,e.strokeStyle="rgba(103,22,32,.95)",e.lineWidth=2.6,e.stroke(),e.strokeStyle="rgba(255,208,178,.55)",e.lineWidth=.9,e.stroke(),e.fillStyle="rgba(255,255,255,.78)",e.beginPath(),e.ellipse(-13,-13,8,5.2,-.55,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,.26)",e.beginPath(),e.ellipse(10,17,5.5,3,.65,0,Math.PI*2),e.fill();const a=e.createLinearGradient(-11,-35,11,-25);a.addColorStop(0,"#fff4cc"),a.addColorStop(.55,"#f0c46b"),a.addColorStop(1,"#b97b28"),e.fillStyle=a,e.beginPath(),e.moveTo(-11,-31),e.lineTo(11,-31),e.lineTo(8,-23),e.lineTo(-8,-23),e.closePath(),e.fill(),e.strokeStyle="rgba(255,242,198,.95)",e.lineWidth=1.5,e.beginPath(),e.arc(0,-36,5.4,Math.PI*.12,Math.PI*.88,!0),e.stroke();const o=new Pe(t);return o.colorSpace=ne,o}function zx(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");t.translate(64,68);const e=t.createRadialGradient(0,2,4,0,2,58);e.addColorStop(0,"rgba(255,216,144,.32)"),e.addColorStop(.5,"rgba(222,160,74,.1)"),e.addColorStop(1,"rgba(190,120,40,0)"),t.fillStyle=e,t.fillRect(-64,-64,128,128),t.shadowColor="rgba(255,211,134,.5)",t.shadowBlur=12;const i=t.createLinearGradient(-26,-10,28,34);i.addColorStop(0,"#fff6de"),i.addColorStop(.55,"#f3dfb4"),i.addColorStop(1,"#d7b374"),t.fillStyle=i,t.strokeStyle="rgba(117,73,22,.9)",t.lineWidth=2,t.beginPath(),t.roundRect(-26,-8,52,40,3),t.fill(),t.stroke();const s=t.createLinearGradient(-31,-22,31,-4);s.addColorStop(0,"#fffbea"),s.addColorStop(.52,"#ffe9b8"),s.addColorStop(1,"#d7ae68"),t.fillStyle=s,t.beginPath(),t.roundRect(-31,-20,62,13,3),t.fill(),t.stroke(),t.fillStyle="#c43544",t.fillRect(-5,-20,10,52),t.fillStyle="rgba(255,150,145,.6)",t.fillRect(-4,-20,2,52),t.fillStyle="#d8a44d",t.fillRect(-26,-13,52,4),t.shadowBlur=6,t.fillStyle="#c43544",t.beginPath(),t.ellipse(-13,-27,12,7,-.35,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(13,-27,12,7,.35,0,Math.PI*2),t.fill(),t.fillStyle="#f0c56a",t.beginPath(),t.arc(0,-26,4.4,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(120,36,43,.8)",t.lineWidth=1.1,t.beginPath(),t.ellipse(-13,-27,12,7,-.35,0,Math.PI*2),t.stroke(),t.beginPath(),t.ellipse(13,-27,12,7,.35,0,Math.PI*2),t.stroke(),t.fillStyle="#b92e3d",t.beginPath(),t.moveTo(-5,-20),t.lineTo(-13,-8),t.lineTo(-6,-10),t.lineTo(-2,-19),t.closePath(),t.fill(),t.beginPath(),t.moveTo(5,-20),t.lineTo(13,-8),t.lineTo(6,-10),t.lineTo(2,-19),t.closePath(),t.fill();const r=new Pe(n);return r.colorSpace=ne,r}function Gx(){const s=new Float32Array([-.5,0,.5,.5,0,.5,0,1,.5,.5,0,-.5,-.5,0,-.5,0,1,-.5,-.5,0,.5,-.5,0,-.5,0,1,-.5,-.5,0,.5,0,1,-.5,0,1,.5,.5,0,-.5,.5,0,.5,0,1,.5,.5,0,-.5,0,1,.5,0,1,-.5]),r=new ee;return r.setAttribute("position",new Dt(s,3)),r}function Vx(){const t=document.createElement("canvas");t.width=t.height=1024;const e=t.getContext("2d"),i=Ue(88121),s=e.createRadialGradient(1024*.5,1024*.56,20,1024*.5,1024*.5,1024*.72);s.addColorStop(0,"#10263a"),s.addColorStop(.42,"#0b1c2d"),s.addColorStop(1,"#050e1a"),e.fillStyle=s,e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let a=0;a<22;a++){const o=i()*1024,l=4+i()*18,c=e.createLinearGradient(0,o,1024,o+120);c.addColorStop(0,"rgba(70,118,151,0)"),c.addColorStop(.4,`rgba(76,132,166,${.018+i()*.025})`),c.addColorStop(1,"rgba(70,118,151,0)"),e.fillStyle=c,e.beginPath(),e.moveTo(-20,o),e.bezierCurveTo(1024*.3,o-24,1024*.7,o+26,1044,o-8),e.lineTo(1044,o-8+l),e.bezierCurveTo(1024*.7,o+26+l,1024*.3,o-24+l,-20,o+l),e.closePath(),e.fill()}for(let a=0;a<5200;a++){const o=i()*1024,l=i()*1024,c=.5+Math.pow(i(),2.2)*2.4,h=.03+i()*.12;e.fillStyle=i()<.76?`rgba(199,225,243,${h})`:`rgba(255,225,164,${h*.8})`,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}for(let a=0;a<30;a++){const o=i()*1024,l=i()*1024,c=24+i()*120,h=e.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(170,202,224,0.045)"),h.addColorStop(1,"rgba(170,202,224,0)"),e.fillStyle=h,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}e.globalCompositeOperation="source-over";const r=new Pe(t);return r.colorSpace=ne,r}class Hx{constructor(t,e={}){this.canvas=t,this.settings=e.settings,this.onPhase=e.onPhase||(()=>{}),this.onTreeReady=e.onTreeReady||(()=>{}),this.onFps=e.onFps||(()=>{}),this.onMemoryRequest=e.onMemoryRequest||(()=>{}),this.starElement=e.starElement||null,this.memoryHitTargets=[],this.memoryHitMaterial=new di({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,colorWrite:!1}),this.mobile=window.matchMedia("(max-width: 760px)").matches,this.width=window.innerWidth,this.height=window.innerHeight,this.pixelRatio=Math.min(window.devicePixelRatio||1,this.mobile?1.65:1.9),this.count=this.mobile?vt.tree.mobileCount:vt.tree.count,this.phase="intro",this.paused=!1,this.buildProgress=0,this.buildStart=0,this.morph=0,this.morphTarget=0,this.kick=0,this.kickAt=-10,this.elapsed=0,this.starPulse=0,this.starVisible=0,this.yaw=0,this.yawTarget=0,this.pitch=0,this.pitchTarget=0,this.roll=0,this.rollTarget=0,this.galaxyView=0,this.galaxySpin=0,this.galaxySpinTarget=0,this.galaxyZoom=.9,this.galaxyZoomTarget=.9,this.galaxySpinAxis=new O(Oe.out[0]*-Oe.planeSin+Oe.up[0]*Oe.planeCos,Oe.out[1]*-Oe.planeSin+Oe.up[1]*Oe.planeCos,Oe.out[2]*-Oe.planeSin+Oe.up[2]*Oe.planeCos).normalize(),this.lastInteraction=-10,this.distance=this.mobile?vt.camera.mobileDistance+1:vt.camera.position[2]+1,this.distanceTarget=this.mobile?vt.camera.mobileDistance:vt.camera.position[2],this.cameraTargetY=this.mobile?-.15:vt.camera.target[1],this.cameraPan=0,this.layoutPanTarget=0,this.layoutTransition=null,this.splitLayout=!1,this.clock=new Bd,this.raycaster=new Fd,this.pointer=new Rt,this.pointers=new Map,this.downInfo=null,this.pinching=!1,this.pinchStartDistance=0,this.colorMaterials=[],this._tmpVec=new O,this._cameraBasePos=new O,this._cameraBaseTarget=new O,this._cameraGalaxyPos=new O,this._cameraGalaxyTarget=new O,this._cameraLookAt=new O,this._starScreenX=null,this._starScreenY=null,this._starScreenVisible=null,this._backgroundKey="",this._fps={frames:0,t:0,value:60,lowStreak:0,janks:0,pendingReduce:!1,lastReduceAt:-10},this.initRenderer(),this.initScene(),this.createBackground(),this.createSky(),this.createGalaxyBackdrop(),this.createGroundGlow(),this.createGroundSnow(),this.createTree(),this.createStar(),this.createWishBurst(),this.bindEvents(),this.resize(),this.clock.start(),this.animate=this.animate.bind(this),requestAnimationFrame(this.animate)}initRenderer(){this.renderer=new Ud({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setClearColor(328967,1),this.renderer.outputColorSpace=ne,this.renderer.toneMapping=io,this.renderer.toneMappingExposure=.95,this.composer=new kd(this.renderer),this.composer.setPixelRatio(this.pixelRatio),this.renderPass=new zd(this.scene||new jl,new ei),this.bloom=new Kn(new Rt(this.width,this.height),.72,.52,.58),this.outputPass=new Gd}initScene(){this.scene=new jl,this.scene.background=new Q(328967),this.scene.fog=new Pc(397599,.0032),this.camera=new ei(this.mobile?vt.camera.mobileFov:vt.camera.fov,this.width/this.height,.1,400),this.camera.position.set(0,2.2,this.distance),this.camera.lookAt(new O(0,this.cameraTargetY,0)),this.treeGroup=new ke,this.scene.add(this.treeGroup),this.renderPass.scene=this.scene,this.renderPass.camera=this.camera,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(this.outputPass)}createBackground(){this.backgroundGroup=new ke,this.backgroundGroup.name="nordic-background",this.backgroundGroup.visible=!1,this.scene.add(this.backgroundGroup),this.createAuroraDome(),this.createBackgroundGround(),this.createMountainRing({radius:230,baseY:-17,minHeight:24,maxHeight:68,baseColor:"#040d16",midColor:"#071421",peakColor:"#788fa0",seed:8.63,segments:240,center:-Math.PI/2,halfArc:Math.PI/3,edgeFade:.18}),this.createMountainRing({radius:170,baseY:-14,minHeight:12,maxHeight:36,baseColor:"#030b12",midColor:"#06111c",peakColor:"#536d7f",seed:19.7,segments:200,center:-Math.PI/2,halfArc:Math.PI/3,edgeFade:.16}),this.createMountainRing({radius:125,baseY:-11.5,minHeight:3,maxHeight:9,baseColor:"#03080e",midColor:"#050d15",peakColor:"#304751",seed:31.2,segments:160,center:-Math.PI/2,halfArc:Math.PI/3,edgeFade:.14}),this.createVillage(),this.createBackgroundPines()}createAuroraDome(){const t=new Vn(280,48,28);this.auroraMaterial=new be({uniforms:{uTime:{value:0},uAurora:{value:new Q("#24c987")},uHorizon:{value:new Q("#05111d")},uZenith:{value:new Q("#010309")}},vertexShader:Rx,fragmentShader:Ix,side:Ke,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!0});const e=new ve(t,this.auroraMaterial);e.renderOrder=-100,e.frustumCulled=!1,this.backgroundGroup.add(e)}createBackgroundGround(){const t=Vx(),e=new di({map:t,color:16777215,fog:!0}),i=new ve(new Rc(480,180),e);i.rotation.x=-Math.PI/2,i.position.y=-9.9,i.frustumCulled=!1,this.backgroundGroup.add(i)}createMountainRing(t){const{radius:e,baseY:i,minHeight:s,maxHeight:r,baseColor:a,midColor:o,peakColor:l,seed:c,segments:h=160,center:d=-Math.PI/2,halfArc:u=Math.PI/2,edgeFade:m=.3}=t,g=[],v=[],p=[],f=new Q(a),b=new Q(o),_=new Q(l),E=Ue(Math.floor(c*1e3)+17),C=new Float32Array(h);for(let y=0;y<h;y++)C[y]=E();const w=y=>C[(y+h)%h];for(let y=0;y<=h;y++){const M=y/h*Math.PI*2,R=w(y),D=(w(y-1)+R*2+w(y+1))/4,L=1+.022*Math.sin(M*3+c)+.014*Math.sin(M*9-c*2)+(R-.5)*.035,z=e*L,U=.07*Math.sin(M*47+c*3.7),W=.24+.58*D+.18*Math.sin(M*2.6+c*.7)+.1*Math.sin(M*6.1+c*1.3)+U,G=s+(r-s)*Qe(W,.12,1),it=Math.atan2(Math.sin(M-d),Math.cos(M-d)),st=1-cn(u-m,u,Math.abs(it)),rt=G*st,yt=i+rt*.72,At=i+rt,$=z+rt*.055,tt=Math.cos(M),ut=Math.sin(M);g.push(tt*z,i,ut*z),g.push(tt*(z+rt*.018),yt,ut*(z+rt*.018)),g.push(tt*$,At,ut*$),v.push(f.r,f.g,f.b),v.push(b.r,b.g,b.b),v.push(_.r,_.g,_.b)}for(let y=0;y<h;y++){const M=y*3,R=(y+1)*3;for(let D=0;D<2;D++){const L=M+D,z=L+1,U=R+D,W=U+1;p.push(L,z,U,z,W,U)}}const A=new ee;A.setAttribute("position",new ue(g,3)),A.setAttribute("color",new ue(v,3)),A.setIndex(p);const I=new di({vertexColors:!0,side:ii,fog:!0}),V=new ve(A,I);V.frustumCulled=!1,this.backgroundGroup.add(V)}createVillage(){const t=Ue(71435),e=this.mobile?38:60,i=-Math.PI/2,s=.8,r=new Ws(1,1,1),a=Gx(),o=new di({color:16777215,fog:!0}),l=new di({color:16777215,fog:!0,side:ii}),c=new Qo(r,o,e),h=new Qo(a,l,e);c.frustumCulled=!1,h.frustumCulled=!1;const d=[new Q("#2b1d20"),new Q("#192630"),new Q("#27221e"),new Q("#332426"),new Q("#1b2833")],u=[new Q("#8ca5b6"),new Q("#a7bdc9"),new Q("#758e9e")],m=[new Q("#121e28"),new Q("#241c1b")],g=[],v=[],p=[],f=[],b=new ce,_=new qn,E=new Pi,C=new O,w=new O;for(let yt=0;yt<e;yt++){const At=(yt+t()*.8)/e*2-1,$=i+At*s,tt=64+t()*44,ut=1.8+t()*1.9,lt=2+t()*2.2,Ct=1.2+t()*1.7,gt=-9.84+(t()-.5)*.08,Wt=Math.cos($)*tt,Kt=Math.sin($)*tt,zt=$+Math.PI/2+(t()-.5)*.7;_.setFromEuler(E.set(0,zt,0)),C.set(Wt,gt+Ct/2,Kt),w.set(ut,Ct,lt),b.compose(C,_,w),c.setMatrixAt(yt,b),c.setColorAt(yt,d[Math.floor(t()*d.length)]);const N=.55+t()*.6;C.set(Wt,gt+Ct,Kt),w.set(ut*1.14,N,lt*1.14),b.compose(C,_,w),h.setMatrixAt(yt,b);const Le=t()<.76?u[Math.floor(t()*u.length)]:m[Math.floor(t()*m.length)];h.setColorAt(yt,Le);const $t=-Math.cos($),Yt=-Math.sin($),It=-Math.sin($),se=Math.cos($),Lt=tt-lt*.56,P=3+Math.floor(t()*2);for(let S=0;S<P;S++){const H=(t()-.5)*ut*.58,j=Math.cos($)*Lt+$t*.06+It*H,nt=Math.sin($)*Lt+Yt*.06+se*H,J=gt+Ct*(.34+t()*.32);g.push(j,J,nt);const St=t(),ct=St<.58?new Q("#ffd27a"):St<.84?new Q("#ffb15f"):new Q("#fff1c7");v.push(ct.r,ct.g,ct.b)}if(yt%4===0){const S=Math.cos($)*(tt-3.4),H=Math.sin($)*(tt-3.4);p.push(S,gt+1.9,H);const j=new Q("#ffd49a");f.push(j.r,j.g,j.b)}}c.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),h.instanceColor&&(h.instanceColor.needsUpdate=!0),this.backgroundGroup.add(c),this.backgroundGroup.add(h);const A=new ee;A.setAttribute("position",new ue(g,3)),A.setAttribute("color",new ue(v,3));const I=Mi(64,[[0,"rgba(255,255,255,1)"],[.18,"rgba(255,244,201,1)"],[.52,"rgba(255,190,95,.36)"],[1,"rgba(255,150,50,0)"]]),V=new Xe({map:I,color:16777215,size:1,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.94,blending:Zt,depthWrite:!1,fog:!1}),y=new Te(A,V);y.frustumCulled=!1,y.renderOrder=1,this.backgroundGroup.add(y);const M=A.clone(),R=new Xe({map:I,color:16777215,size:2.8,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.14,blending:Zt,depthWrite:!1,fog:!1}),D=new Te(M,R);D.frustumCulled=!1,D.renderOrder=1,this.backgroundGroup.add(D);const L=new ee;L.setAttribute("position",new ue(p,3)),L.setAttribute("color",new ue(f,3));const z=new Xe({map:I,color:16777215,size:1.7,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.86,blending:Zt,depthWrite:!1,fog:!1}),U=new Te(L,z);U.frustumCulled=!1,U.renderOrder=1,this.backgroundGroup.add(U);const W=[],G=Ue(55107);for(let yt=0;yt<46;yt++){const At=i+(G()*2-1)*s,$=66+G()*42;W.push(Math.cos(At)*$,-8.65+G()*1.6,Math.sin(At)*$)}const it=new ee;it.setAttribute("position",new ue(W,3));const st=new Xe({map:I,color:16763274,size:4.2,sizeAttenuation:!0,transparent:!0,opacity:.055,blending:Zt,depthWrite:!1,fog:!1}),rt=new Te(it,st);rt.frustumCulled=!1,rt.renderOrder=1,this.backgroundGroup.add(rt),this.villageLights=y}createBackgroundPines(){const t=Ue(99817),e=this.mobile?80:160,i=this.mobile?4:8,s=e+i,r=Math.PI/6,a=Math.PI/3-.08,o=new Va(1,1,7,1),l=new di({color:16777215,fog:!0}),c=new Qo(o,l,s);c.frustumCulled=!1;const h=new ce,d=new qn,u=new Pi,m=new O,g=new O,v=[new Q("#071820"),new Q("#082126"),new Q("#0a2a2a"),new Q("#06141c"),new Q("#0d3030")];for(let p=0;p<s;p++){let f,b,_,E;p<e?(f=r+(t()*2-1)*a,b=95+Math.pow(t(),.75)*125,_=7+t()*13+(b>170?4:0),E=1.2+t()*2):(f=-Math.PI/2+(t()*2-1)*.7,b=120+t()*65,_=7+t()*8,E=1.1+t()*1.7),d.setFromEuler(u.set(0,t()*Math.PI,0)),m.set(Math.cos(f)*b,-9.84+_/2,Math.sin(f)*b),g.set(E,_,E),h.compose(m,d,g),c.setMatrixAt(p,h),c.setColorAt(p,v[Math.floor(t()*v.length)])}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),this.backgroundGroup.add(c)}createSky(){const t=this.mobile?1100:2100,e=Ue(55117),i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t),o=new Q("#fff0cc"),l=new Q("#b7c8ef"),c=new Q("#ffffff"),h=new Q;for(let m=0;m<t;m++){const g=45+e()*95,v=e()*Math.PI*2,p=Math.acos(e()*2-1),f=Math.sin(p)*Math.cos(v)*g,b=Math.cos(p)*g*.62,_=Math.sin(p)*Math.sin(v)*g-12;i[m*3]=f,i[m*3+1]=b,i[m*3+2]=_;const E=e();h.copy(E<.62?o:E<.86?l:c),s[m*3]=h.r,s[m*3+1]=h.g,s[m*3+2]=h.b,r[m]=.4+Math.pow(e(),1.7)*1.35,a[m]=e()}const d=new ee;d.setAttribute("position",new Dt(i,3)),d.setAttribute("aColor",new Dt(s,3)),d.setAttribute("aSize",new Dt(r,1)),d.setAttribute("aSeed",new Dt(a,1));const u=new be({uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio}},vertexShader:Tx,fragmentShader:Ax,transparent:!0,depthWrite:!1,depthTest:!1,blending:Zt});this.sky=new Te(d,u),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.scene.add(this.sky),this.halo=new li(new Ne({map:Mi(256,[[0,"rgba(255,255,255,.8)"],[.18,"rgba(255,255,255,.35)"],[.5,"rgba(255,255,255,.08)"],[1,"rgba(255,255,255,0)"]]),color:new Q(this.currentTheme().main),transparent:!0,opacity:.07,blending:Zt,depthWrite:!1,depthTest:!1})),this.halo.scale.set(46,46,1),this.halo.position.set(0,1.2,-25),this.scene.add(this.halo)}createGalaxyBackdrop(){const t=Ue(73421),e=this.mobile,i=[{count:e?4e3:8e3,size:1.05,opacity:.95,map:Mi(64,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]])},{count:e?1500:3e3,size:2.5,opacity:.9,map:Mi(64,[[0,"rgba(255,255,255,1)"],[.18,"rgba(255,255,255,.78)"],[.52,"rgba(255,255,255,.16)"],[1,"rgba(255,255,255,0)"]])},{count:e?400:800,size:4.4,opacity:.98,map:Fx()}],s=[new Q("#fff6e2"),new Q("#fff0cc"),new Q("#ffffff"),new Q("#c9d9ff"),new Q("#ffd8c2"),new Q("#e8ebff")],r=new Q;this.galaxyBackdrop=new ke,this.galaxyBackdropMaterials=[];for(const a of i){const o=new Float32Array(a.count*3),l=new Float32Array(a.count*3);for(let u=0;u<a.count;u++){const m=140+t()*150,g=t()*Math.PI*2,v=Math.acos(t()*2-1);o[u*3]=Math.sin(v)*Math.cos(g)*m,o[u*3+1]=Math.cos(v)*m*.72,o[u*3+2]=Math.sin(v)*Math.sin(g)*m-20;const p=s[Math.floor(t()*s.length)],f=.62+t()*.44;r.copy(p).multiplyScalar(f),l[u*3]=r.r,l[u*3+1]=r.g,l[u*3+2]=r.b}const c=new ee;c.setAttribute("position",new Dt(o,3)),c.setAttribute("color",new Dt(l,3));const h=new Xe({map:a.map,color:new Q("#ffffff"),size:a.size,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,blending:Zt,depthWrite:!1,depthTest:!1});h.userData.baseOpacity=a.opacity;const d=new Te(c,h);d.frustumCulled=!1,d.renderOrder=-5,this.galaxyBackdrop.add(d),this.galaxyBackdropMaterials.push(h)}this.galaxyBackdrop.visible=!1,this.scene.add(this.galaxyBackdrop)}createGroundGlow(){const t=Mi(256,[[0,"rgba(255,255,255,.72)"],[.3,"rgba(255,255,255,.23)"],[.7,"rgba(255,255,255,.03)"],[1,"rgba(255,255,255,0)"]]);this.ground=new ve(new Gn(30,30),new di({map:t,color:new Q(this.currentTheme().main),transparent:!0,opacity:.1,blending:Zt,depthWrite:!1,depthTest:!0})),this.ground.rotation.x=-Math.PI/2,this.ground.position.set(0,vt.tree.topY-vt.tree.height-.02,1.5),this.treeGroup.add(this.ground)}createGroundSnow(){const t=this.mobile?14e3:3e4,e=Ue(49217),i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t),l=vt.tree.topY-vt.tree.height,c=new Q("#fff5d8"),h=new Q("#ffd78e"),d=new Q("#d7e8ff");for(let m=0;m<t;m++){const g=e()<.44,v=g?.4+Math.pow(e(),.68)*16:16+Math.pow(e(),.65)*44,p=e()*Math.PI*2,f=Math.pow(e(),2.2)*(g?.42:.18);i[m*3]=Math.cos(p)*v+(e()-.5)*.7,i[m*3+1]=l+f-.04,i[m*3+2]=Math.sin(p)*v*.86+(e()-.5)*.7;const b=e(),_=b<.64?c:b<.84?h:d;s[m*3]=_.r,s[m*3+1]=_.g,s[m*3+2]=_.b;const E=e()<.02;r[m]=E?2.4+e()*2:.45+Math.pow(e(),1.5)*1.35,o[m]=E?.16+e()*.14:.24+e()*.38,a[m]=e()}const u=new ee;u.setAttribute("position",new Dt(i,3)),u.setAttribute("aColor",new Dt(s,3)),u.setAttribute("aSize",new Dt(r,1)),u.setAttribute("aSeed",new Dt(a,1)),u.setAttribute("aBright",new Dt(o,1)),this.groundSnowMaterial=new be({uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uReveal:{value:0}},vertexShader:Cx,fragmentShader:Px,transparent:!0,depthWrite:!1,depthTest:!0,blending:Zt}),this.groundSnow=new Te(u,this.groundSnowMaterial),this.groundSnow.frustumCulled=!1,this.groundSnow.visible=!1,this.groundSnow.renderOrder=1,this.treeGroup.add(this.groundSnow)}currentTheme(){return this.theme||{main:"#ffd27a",light:"#ffe9b8",accent:"#ff9a3c",star:"#ffe9a0",colors:["#ffd27a","#ffe9a0","#ff9a3c","#ffeecb"]}}createGlowMaterial(t,e={}){const i=[...t];for(;i.length<5;)i.push(i[i.length-1]||"#ffffff");const s=new be({uniforms:{uTime:{value:0},uBuild:{value:0},uMorph:{value:0},uKick:{value:0},uPixelRatio:{value:this.pixelRatio},uSizeScale:{value:e.sizeScale??1},uMorphFade:{value:e.morphFade??0},uFlare:{value:e.flare??1},uOpacity:{value:e.opacity??1},uRevealGlow:{value:e.revealGlow??0},uAssemble:{value:e.useCloud?0:1},uCloudAlpha:{value:0},uCloudExpand:{value:e.useCloud?.35:1},uGalaxyShift:{value:0},uGalaxyCenterDepth:{value:Math.hypot(Pt.cameraOffsetX,Pt.cameraOffsetY,Pt.cameraOffsetZ)},uGalaxyDepthRange:{value:110},uGalaxySpin:{value:0},uGalaxySpinAxis:{value:this.galaxySpinAxis.clone()},uGalaxyCenter:{value:new O(0,Pt.centerY,Pt.centerZ)},uColor0:{value:new Q(i[0])},uColor1:{value:new Q(i[1])},uColor2:{value:new Q(i[2])},uColor3:{value:new Q(i[3])},uColor4:{value:new Q(i[4])}},vertexShader:Mx,fragmentShader:Sx,transparent:!0,depthWrite:!1,depthTest:!0,blending:Zt});return s.userData.targets=i.map(r=>new Q(r)),s.userData.useCloud=!!e.useCloud,this.colorMaterials.push(s),s}setMaterialColors(t,e){const i=[...e];for(;i.length<5;)i.push(i[i.length-2]||i[i.length-1]||"#ffffff");t.userData.targets=i.slice(0,5).map(s=>new Q(s))}createPoints(t,e){const i=new ee,s=t.position||t.positions;i.setAttribute("position",new Dt(s,3));const r=s.length/3;i.setAttribute("aScatter",new Dt(t.scatter||new Float32Array(r*3),3)),i.setAttribute("aCloud",new Dt(t.cloud||new Float32Array(r*3),3)),i.setAttribute("aSize",new Dt(t.size||t.sizes,1)),i.setAttribute("aTint",new Dt(t.tint||t.tints,1)),i.setAttribute("aSeed",new Dt(t.seed||t.seeds,1)),i.setAttribute("aDelay",new Dt(t.delay||t.delays,1)),i.setAttribute("aBright",new Dt(t.bright||t.brights,1)),i.setAttribute("aTwinkle",new Dt(t.twinkle||t.twinkles,1));const a=new Te(i,e);return a.frustumCulled=!1,a}createTree(){const t=xx(this.count);this.foliageMaterial=this.createGlowMaterial(this.currentTheme().colors,{sizeScale:1.2,flare:.65,opacity:.97,revealGlow:.35,useCloud:!0}),this.foliage=this.createPoints(t,this.foliageMaterial),this.foliage.renderOrder=2,this.treeGroup.add(this.foliage);const e=new di({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1,side:ii});this.hitCone=new ve(new Va(vt.tree.baseRadius*1.02,vt.tree.height,18,1,!0),e),this.hitCone.position.y=vt.tree.topY-vt.tree.height/2,this.treeGroup.add(this.hitCone);const i=bx(this.mobile?2800:4600,this.mobile?270:400);this.garlandMaterial=this.createGlowMaterial(this.lightPalette(),{sizeScale:.95,flare:.95,opacity:.74,revealGlow:1.8}),this.garlandCoreMaterial=this.createGlowMaterial(this.lightPalette(),{sizeScale:.5,flare:0,opacity:.88,revealGlow:2.2}),this.garlandBulbMaterial=this.createGlowMaterial(this.lightPalette(),{sizeScale:1.2,flare:2,opacity:.98,revealGlow:2.6}),this.garlandHaloMaterial=this.createGlowMaterial(this.lightPalette(),{sizeScale:2.1,flare:0,opacity:.045,revealGlow:1.2}),this.garlandSparkles=this.createPoints({position:i.positions,scatter:new Float32Array(i.lineCount*3),size:i.sizes,tint:i.tints,seed:i.seeds,delay:i.delays,bright:i.brights,twinkle:i.twinkles},this.garlandMaterial),this.garlandSparkles.renderOrder=3,this.treeGroup.add(this.garlandSparkles),this.garlandHalo=new Te(this.garlandSparkles.geometry,this.garlandHaloMaterial),this.garlandHalo.frustumCulled=!1,this.garlandHalo.renderOrder=2,this.treeGroup.add(this.garlandHalo),this.garlandCore=new Te(this.garlandSparkles.geometry,this.garlandCoreMaterial),this.garlandCore.frustumCulled=!1,this.garlandCore.renderOrder=4,this.treeGroup.add(this.garlandCore),this.garlandBulbs=this.createPoints({position:i.bulbPos,scatter:new Float32Array(i.bulbCount*3),size:i.bulbSizes,tint:i.bulbTints,seed:i.bulbSeeds,delay:i.bulbDelays,bright:i.bulbBrights,twinkle:i.bulbTwinkles},this.garlandBulbMaterial),this.garlandBulbs.renderOrder=3,this.treeGroup.add(this.garlandBulbs),this.createGarlandCharms(i);const s=_x(this.mobile?110:190);this.ornamentMaterial=this.createGlowMaterial(this.ornamentPalette(),{sizeScale:.9,flare:2.4,opacity:.82,morphFade:1}),this.ornaments=this.createPoints(s,this.ornamentMaterial),this.ornaments.renderOrder=4,this.treeGroup.add(this.ornaments),this.ornamentGlowMaterial=this.createGlowMaterial(this.ornamentPalette(),{sizeScale:2,flare:0,opacity:.1,morphFade:1}),this.ornamentGlow=this.createPoints(s,this.ornamentGlowMaterial),this.ornamentGlow.renderOrder=1,this.treeGroup.add(this.ornamentGlow),this.createGalaxyNebula(),this.createGalaxyDust(),this.createPlanets()}createGarlandCharms(t){this.charmsGroup=new ke,this.charms=[],this.treeGroup.add(this.charmsGroup);const e=Ox(),i=kx();this.redBallTexture=du(),this.softRedBallTexture=du(!0);const s=this.currentTheme().id==="gold"?this.softRedBallTexture:this.redBallTexture,r=zx();this.charmBellMaterial=new Ne({map:e,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),this.charmCrystalMaterial=new Ne({map:i,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),this.charmRedBallMaterial=new Ne({map:s,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),this.charmGiftMaterial=new Ne({map:r,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),this.charmBellMaterial.userData.baseOpacity=.98,this.charmCrystalMaterial.userData.baseOpacity=.9,this.charmRedBallMaterial.userData.baseOpacity=.96,this.charmGiftMaterial.userData.baseOpacity=.93;const a={goldBell:this.charmBellMaterial,crystal:this.charmCrystalMaterial,redBall:this.charmRedBallMaterial,gift:this.charmGiftMaterial},o={goldBell:[.64,.24],crystal:[.4,.16],redBall:[.56,.22],gift:[.62,.24]},l={goldBell:.016,crystal:.012,redBall:.014,gift:.01},c=Ue(63901),h=this.mobile,d=h?40:60,u=h?5:8,m=["crystal","redBall","goldBell","crystal","gift","crystal","redBall","crystal","goldBell","gift"],g=(C,w)=>{const A=t.positions[C*3],I=t.positions[C*3+1],V=t.positions[C*3+2],y=Math.hypot(A,V)||1,M=.02+c()*.03,R=new li(a[w]);R.position.set(A+A/y*M,I-.06+(c()-.5)*.12,V+V/y*M);const[D,L]=o[w],z=D+c()*L;R.scale.setScalar(0),R.visible=!1,R.renderOrder=5,this.charmsGroup.add(R),this.charms.push({sprite:R,baseScale:z,delay:t.delays[C]??0,baseY:R.position.y,phase:c()*Math.PI*2,bob:l[w]})};for(let C=0;C<d;C++){const w=(C+.5)/d,A=Math.min(t.lineCount-1,Math.floor(w*t.lineCount));g(A,m[C%m.length])}const v=[];for(let C=0;C<t.lineCount;C++)v.push(t.positions[C*3+1]);const p=Math.min(...v),f=Math.max(...v),b=p+(f-p)*.38,_=[];for(let C=0;C<t.lineCount;C++)t.positions[C*3+1]<=b&&_.push(C);const E=["redBall","gift","goldBell","crystal","gift","redBall","crystal","goldBell"];for(let C=0;C<u;C++){const w=_[Math.floor(c()*_.length)];g(w,E[C%E.length])}this.charmMaterials=[this.charmBellMaterial,this.charmCrystalMaterial,this.charmRedBallMaterial,this.charmGiftMaterial],this.charmsGroup.visible=!1}createGalaxyNebula(){this.galaxyGroup=new ke,this.galaxyGroup.visible=!1,this.treeGroup.add(this.galaxyGroup);const t=this.currentTheme();this.galaxyCoreMaterial=new Ne({map:Mi(256,[[0,"rgba(255,255,255,.92)"],[.16,"rgba(255,255,255,.35)"],[.52,"rgba(255,255,255,.05)"],[1,"rgba(255,255,255,0)"]]),color:new Q(t.star),transparent:!0,opacity:0,blending:Zt,depthWrite:!1,depthTest:!1}),this.galaxyCore=new li(this.galaxyCoreMaterial),this.galaxyCore.scale.set(5,5,1),this.galaxyCore.renderOrder=-1,this.galaxyGroup.add(this.galaxyCore);const e=new ve(new Vn(9.5,20,14),this.memoryHitMaterial);e.userData={kind:"memory",type:"core",label:"星系中心",color:t.main},this.galaxyGroup.add(e),this.memoryHitTargets.push(e),this.galaxyBackdropMaskMaterial=new Ne({map:Mi(256,[[0,"rgba(0,0,0,.72)"],[.52,"rgba(0,0,0,.65)"],[.82,"rgba(0,0,0,.22)"],[1,"rgba(0,0,0,0)"]]),color:new Q("#000000"),transparent:!0,opacity:0,blending:zn,depthWrite:!1,depthTest:!1}),this.galaxyBackdropMask=new li(this.galaxyBackdropMaskMaterial),this.galaxyBackdropMask.scale.set(360,360,1),this.galaxyBackdropMask.renderOrder=-4,this.galaxyGroup.add(this.galaxyBackdropMask),this.galaxyHazeMaterial=new Ne({map:Mi(256,[[0,"rgba(255,255,255,.3)"],[.28,"rgba(255,255,255,.08)"],[.66,"rgba(255,255,255,.018)"],[1,"rgba(255,255,255,0)"]]),color:new Q(t.main),transparent:!0,opacity:0,blending:Zt,depthWrite:!1,depthTest:!1}),this.galaxyHazeSprites=[];const i=Ue(88213),{right:s,up:r,out:a,planeCos:o,planeSin:l}=Oe,c=(m,g,v)=>{const p=g*o-v*l,f=g*l+v*o;return[s[0]*m+a[0]*p+r[0]*f,s[1]*m+a[1]*p+r[1]*f,s[2]*m+a[2]*p+r[2]*f]},h=(m,g,v)=>[s[0]*m+a[0]*g+r[0]*v,s[1]*m+a[1]*g+r[1]*v,s[2]*m+a[2]*g+r[2]*v],d=200,u=Math.ceil(d/Pt.armCount);for(let m=0;m<14+d;m++){let g,v;if(m<14){const b=Math.pow(i(),1.2)*5.4,_=i()*Math.PI*2,E=i()*2-1,C=Math.sqrt(Math.max(0,1-E*E));g=h(Math.sin(_)*C*b,Math.cos(_)*C*b*.8,E*b),v=3.4+i()*3}else{const b=m-14,_=b%Pt.armCount,E=Math.floor(b/Pt.armCount),w=6+Math.min(.999,(E+.2+i()*.6)/u)*(Pt.diskRadius+3-6),I=_*(Math.PI*2/Pt.armCount)+Math.log(1+w/4)*1.55,V=Math.cos(I),y=Math.sin(I),M=Math.min(1,Math.max(0,(w-6)/(Pt.diskRadius-6))),R=he(i,0,1.6+M*10.5);g=c(V*w-y*R,y*w+V*R,(i()-.5)*2.4),v=2.6+i()*3.8}const p=this.galaxyHazeMaterial,f=new li(p);f.position.set(g[0],g[1],g[2]),f.scale.set(v,v,1),f.renderOrder=-2,this.galaxyGroup.add(f),this.galaxyHazeSprites.push(f)}}createGalaxyDust(){const t=this.mobile?225e3:45e4,e=Math.round(t*.05),i=Math.round(t*.08),s=Math.round(t*.05),r=Math.round((t-e-i-s)*.75),a=e+i+s+r,o=Ue(92831),l=new Float32Array(a*3),c=new Float32Array(a*3),{right:h,up:d,out:u,planeCos:m,planeSin:g}=Oe,v=(w,A,I)=>{const V=A*m-I*g,y=A*g+I*m;return[h[0]*w+u[0]*V+d[0]*y,h[1]*w+u[1]*V+d[1]*y,h[2]*w+u[2]*V+d[2]*y]},p=(w,A,I)=>[h[0]*w+u[0]*A+d[0]*I,h[1]*w+u[1]*A+d[1]*I,h[2]*w+u[2]*A+d[2]*I],f=[[1,1,1],[.9,.9,.9],[1,.97,.95],[.9,.93,.98]];let b=0;const _=w=>{l[b*3]=w[0],l[b*3+1]=w[1],l[b*3+2]=w[2];const A=w[0]*u[0]+w[1]*u[1]+w[2]*u[2],I=Math.max(.6,Math.min(1.28,1+A/230)),V=f[Math.floor(o()*f.length)];c[b*3]=V[0]*I,c[b*3+1]=V[1]*I,c[b*3+2]=V[2]*I,b+=1};for(let w=0;w<e;w++){const A=Math.pow(o(),1.55)*5.4,I=o()*Math.PI*2,V=o()*2-1,y=Math.sqrt(Math.max(0,1-V*V));_(p(Math.sin(I)*y*A,Math.cos(I)*y*A*.82,V*A))}const E=Math.ceil(r/Pt.armCount);for(let w=0;w<r;w++){const A=w%Pt.armCount,I=Math.floor(w/Pt.armCount),V=Math.min(.999,(I+.1+o()*.8)/E),y=5.5+Math.pow(V,.8)*(Pt.diskRadius+4-5.5),R=A*(Math.PI*2/Pt.armCount)+Math.log(1+y/4)*1.55,D=Math.min(1,Math.max(0,(y-5.5)/(Pt.diskRadius-5.5))),z=o()<.82?2+Math.pow(D,.65)*16:1+Math.pow(D,.8)*6,U=Math.cos(R),W=Math.sin(R),G=he(o,0,.24+D*1.4+y*.004),it=he(o,0,z),st=U*y+U*G-W*it,rt=W*y+W*G+U*it,yt=he(o,0,.22+.5*(1-y/Pt.diskRadius));_(v(st,rt,yt))}for(let w=0;w<i;w++){const A=8+Math.pow(o(),.5)*(Pt.diskRadius+4-8),I=o()*Math.PI*2,V=Math.cos(I)*A+he(o,0,.4+A*.024),y=Math.sin(I)*A+he(o,0,.38+A*.022),M=he(o,0,.28);_(v(V,y,M))}for(let w=0;w<s;w++){const A=Math.pow(o(),.75)*(Pt.diskRadius+14),I=o()*Math.PI*2,V=Math.cos(I)*A+he(o,0,1),y=Math.sin(I)*A+he(o,0,1),M=he(o,0,2.5+3.5*o());_(v(V,y,M))}const C=new ee;C.setAttribute("position",new Dt(l,3)),C.setAttribute("color",new Dt(c,3)),this.galaxyDustMaterial=new Xe({map:Bx(),color:new Q(this.currentTheme().main),size:.21,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,blending:Zt,depthWrite:!1,depthTest:!0}),this.galaxyDust=new Te(C,this.galaxyDustMaterial),this.galaxyDust.frustumCulled=!1,this.galaxyDust.renderOrder=1,this.galaxyGroup.add(this.galaxyDust)}createPlanets(){const{right:t,up:e,out:i,planeCos:s,planeSin:r}=Oe,a=(v,p,f)=>{const b=Math.cos(p)*v,_=Math.sin(p)*v,E=_*s-f*r,C=_*r+f*s;return new O(t[0]*b+i[0]*E+e[0]*C,t[1]*b+i[1]*E+e[1]*C,t[2]*b+i[2]*E+e[2]*C)},o=[{kind:"mercury",radius:40,angle:.05,size:1.05,height:4,spin:.12},{kind:"venus",radius:38,angle:.83,size:1.3,height:-3,spin:.09},{kind:"earth",radius:41,angle:1.62,size:1.45,height:5,spin:.14},{kind:"mars",radius:39,angle:2.4,size:1.15,height:-4,spin:.11},{kind:"jupiter",radius:42,angle:3.18,size:2,height:6,spin:.2},{kind:"saturn",radius:37,angle:3.95,size:1.7,height:-5,spin:.16},{kind:"uranus",radius:40,angle:4.72,size:1.4,height:4,spin:.12},{kind:"neptune",radius:38,angle:5.5,size:1.3,height:-4,spin:.1}],l={mercury:"#a39d93",venus:"#e7ce8c",earth:"#4d8fe8",mars:"#c86a47",jupiter:"#d7b087",saturn:"#e0c98f",uranus:"#a5dce4",neptune:"#5474da"},c=Ue(44107),h=Mi(64,[[0,"rgba(255,255,255,1)"],[.32,"rgba(255,255,255,.72)"],[1,"rgba(255,255,255,0)"]]),d=Mi(128,[[0,"rgba(255,255,255,.75)"],[.24,"rgba(255,255,255,.28)"],[.6,"rgba(255,255,255,.04)"],[1,"rgba(255,255,255,0)"]]),u=new O(-.48,.58,.66).normalize(),m=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4),g=Math.PI*(3-Math.sqrt(5));this.planetsGroup=new ke,this.planetsGroup.visible=!1,this.galaxyGroup.add(this.planetsGroup),this.planets=[],this.planetPointMaterials=[],this.planetGlowMaterials=[],this.planetRingMaterials=[];for(const v of o){const p=new ke;p.position.copy(a(v.radius,v.angle,v.height)),v.kind==="saturn"&&p.rotation.set(.15,0,.38);const f=new ve(new Vn(Math.max(2.3,v.size*1.7),18,12),this.memoryHitMaterial);f.userData={kind:"memory",type:"planet",id:v.kind,label:v.kind,color:l[v.kind]},p.add(f),this.memoryHitTargets.push(f);const _=Nx(v.kind).image,C=_.getContext("2d").getImageData(0,0,_.width,_.height).data,w=Math.round(1800+v.size*v.size*260),A=new Float32Array(w*3),I=new Float32Array(w*3);for(let L=0;L<w;L++){const z=1-2*(L+.5)/w,U=Math.sqrt(Math.max(0,1-z*z)),W=g*L+c()*.22,G=Math.cos(W)*U,it=Math.sin(W)*U,st=.96+c()*.06;A[L*3]=G*v.size*st,A[L*3+1]=z*v.size*st,A[L*3+2]=it*v.size*st;const rt=(Math.atan2(it,G)/(Math.PI*2)+1.2)%1,yt=(1-z)*.5,At=Math.min(_.width-1,Math.floor(rt*_.width)),tt=(Math.min(_.height-1,Math.floor(yt*_.height))*_.width+At)*4,lt=(.38+.78*Math.max(0,G*u.x+z*u.y+it*u.z))*(.9+c()*.1);I[L*3]=m(C[tt]/255)*lt,I[L*3+1]=m(C[tt+1]/255)*lt,I[L*3+2]=m(C[tt+2]/255)*lt}const V=new ee;V.setAttribute("position",new Dt(A,3)),V.setAttribute("color",new Dt(I,3));const y=new Xe({map:h,color:new Q("#ffffff"),size:Math.max(.14,v.size*.07),sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,blending:Zt,depthWrite:!1,depthTest:!0}),M=new Te(V,y);M.frustumCulled=!1,M.renderOrder=0,p.add(M),this.planetPointMaterials.push(y),this.planets.push({points:M,spin:v.spin});const R=new Ne({map:d,color:new Q(l[v.kind]),transparent:!0,opacity:0,blending:Zt,depthWrite:!1,depthTest:!1}),D=new li(R);if(D.scale.set(v.size*2,v.size*2,1),D.renderOrder=-1,p.add(D),this.planetGlowMaterials.push(R),v.kind==="saturn"){const L=Math.round(1400+v.size*v.size*190),z=new Float32Array(L*3),U=new Float32Array(L*3),W=new Q("#e5d1a0");for(let rt=0;rt<L;rt++){const yt=v.size*(1.35+c()*1),At=c()*Math.PI*2;z[rt*3]=Math.cos(At)*yt,z[rt*3+1]=(c()-.5)*v.size*.06,z[rt*3+2]=Math.sin(At)*yt;const $=.5+c()*.5;U[rt*3]=W.r*$,U[rt*3+1]=W.g*$,U[rt*3+2]=W.b*$}const G=new ee;G.setAttribute("position",new Dt(z,3)),G.setAttribute("color",new Dt(U,3));const it=new Xe({map:h,color:new Q("#ffffff"),size:Math.max(.1,v.size*.05),sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,blending:Zt,depthWrite:!1,depthTest:!0}),st=new Te(G,it);st.frustumCulled=!1,p.add(st),this.planetRingMaterials.push(it)}this.planetsGroup.add(p)}}lightPalette(){return(rh[this.settings.lightsMode]||rh.warm).colors}ornamentPalette(){const t=this.settings.lightsMode;return t==="color"?["#ff6b76","#7ce2ac","#7fb8ff","#ffd166","#f0b4ff"]:t==="gold"?["#ffc75f","#ffdf9a","#ff9e3d","#fff1c7","#ffb755"]:["#fff3d6","#ffe3ad","#ffc97a","#ffffff","#ffb267"]}createStar(){const t=this.currentTheme(),e=new be({uniforms:{uColor:{value:new Q(t.main)},uCore:{value:new Q(t.star)},uTime:{value:0},uPulse:{value:0},uVisibility:{value:0}},vertexShader:wx,fragmentShader:Ex,transparent:!0,depthWrite:!1,depthTest:!1,blending:Zt,side:ii});this.starMaterial=e,this.star=new ve(new Gn(7,7),e),this.star.position.set(0,vt.tree.starY,0),this.star.renderOrder=8,this.star.visible=!1,this.treeGroup.add(this.star),this.starHalo=new li(new Ne({map:Mi(256,[[0,"rgba(255,255,255,.56)"],[.14,"rgba(255,255,255,.14)"],[.46,"rgba(255,255,255,.025)"],[1,"rgba(255,255,255,0)"]]),color:new Q(t.main),transparent:!0,opacity:0,blending:Zt,depthWrite:!1,depthTest:!1})),this.starHalo.position.set(0,vt.tree.starY,-.1),this.starHalo.scale.set(4.8,4.8,1),this.starHalo.renderOrder=7,this.treeGroup.add(this.starHalo)}createWishBurst(){this.wishCount=260;const e=new Float32Array(260*3),i=new Float32Array(260*3),s=new Q("#fff4d0");for(let o=0;o<260;o++)e[o*3]=0,e[o*3+1]=vt.tree.starY,e[o*3+2]=0,i[o*3]=s.r,i[o*3+1]=s.g,i[o*3+2]=s.b;const r=new ee;r.setAttribute("position",new Dt(e,3)),r.setAttribute("color",new Dt(i,3)),this.wishVel=new Float32Array(260*3);const a=new Xe({color:16774352,size:.26,map:Ux(),transparent:!0,opacity:0,blending:Zt,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0});this.wishPoints=new Te(r,a),this.wishPoints.position.y=0,this.wishPoints.visible=!1,this.wishPoints.frustumCulled=!1,this.wishPoints.renderOrder=10,this.treeGroup.add(this.wishPoints),this.wishActive=!1,this.wishStart=0,this.ringMaterial=new be({uniforms:{uColor:{value:new Q(this.currentTheme().light)},uProgress:{value:0}},vertexShader:Lx,fragmentShader:Dx,transparent:!0,depthWrite:!1,depthTest:!1,blending:Zt,side:ii}),this.ring=new ve(new Gn(4.5,4.5),this.ringMaterial),this.ring.position.set(0,vt.tree.starY,.05),this.ring.visible=!1,this.ring.renderOrder=9,this.treeGroup.add(this.ring),this.ringActive=!1,this.ringStart=0}setTheme(t){if(this.theme=t,this.charmRedBallMaterial&&this.softRedBallTexture&&this.redBallTexture){const e=t.id==="gold"?this.softRedBallTexture:this.redBallTexture;this.charmRedBallMaterial.map!==e&&(this.charmRedBallMaterial.map=e,this.charmRedBallMaterial.needsUpdate=!0)}this.setMaterialColors(this.foliageMaterial,t.colors),this.setMaterialColors(this.garlandMaterial,this.lightPalette()),this.setMaterialColors(this.garlandCoreMaterial,this.lightPalette()),this.setMaterialColors(this.garlandBulbMaterial,this.lightPalette()),this.setMaterialColors(this.garlandHaloMaterial,this.lightPalette()),this.setMaterialColors(this.ornamentMaterial,this.ornamentPalette()),this.setMaterialColors(this.ornamentGlowMaterial,this.ornamentPalette()),this.starMaterial.uniforms.uColor.value.set(t.main),this.starMaterial.uniforms.uCore.value.set(t.star),this.starHalo.material.color.set(t.main),this.halo.material.color.set(t.main),this.ground.material.color.set(t.main),this.ringMaterial.uniforms.uColor.value.set(t.light),this.wishPoints.material.color.set(t.light),this.galaxyCoreMaterial&&this.galaxyCoreMaterial.color.set(t.star),this.galaxyHazeMaterial&&this.galaxyHazeMaterial.color.set(t.main),this.galaxyDustMaterial&&this.galaxyDustMaterial.color.set(t.main)}refreshBackground(){if(!this.scene)return;const t=this.phase==="build"||this.phase==="tree",e=t&&this.settings.backgroundMode==="solid",i=e?this.settings.backgroundColor||"#071421":328967,s=`${t?1:0}|${e?1:0}|${i}`;s!==this._backgroundKey&&(this._backgroundKey=s,this.backgroundGroup&&(this.backgroundGroup.visible=t&&!e),this.sky&&(this.sky.visible=!(t&&e)),this.scene.background.set(i))}setLightsMode(){this.garlandMaterial&&(this.setMaterialColors(this.garlandMaterial,this.lightPalette()),this.setMaterialColors(this.garlandCoreMaterial,this.lightPalette()),this.setMaterialColors(this.garlandBulbMaterial,this.lightPalette()),this.setMaterialColors(this.garlandHaloMaterial,this.lightPalette()),this.setMaterialColors(this.ornamentMaterial,this.ornamentPalette()),this.setMaterialColors(this.ornamentGlowMaterial,this.ornamentPalette()))}enter(){this.phase==="intro"&&(this.phase="build",this.buildStart=performance.now(),this.buildProgress=0,this.starPulse=1,this.onPhase("build"))}normalizeTransitionAngles(){const t=da(this.yawTarget-this.yaw);this.yaw=da(this.yaw),this.yawTarget=this.yaw+t;const e=da(this.galaxySpinTarget-this.galaxySpin);this.galaxySpin=da(this.galaxySpin),this.galaxySpinTarget=this.galaxySpin+e}scatter(){this.phase!=="tree"||this.layoutTransition||(this.morph<.001&&this.normalizeTransitionAngles(),this.phase="scatter",this.lastInteraction=Math.min(this.lastInteraction,this.elapsed-vt.scene.resumeDelay+.2),this.morphTarget=1,this.kickAt=this.elapsed,this.kick=1,this.rollTarget=0,this.canvas.style.cursor="",this.onPhase("scatter"))}gather(){this.phase==="scatter"&&(this.phase="tree",this.morphTarget=0,this.rollTarget=0,this.canvas.style.cursor="",this.onPhase("tree"))}toggle(){this.phase==="tree"?this.scatter():this.phase==="scatter"&&this.gather()}triggerWishBurst(){this.starPulse=1,this.wishActive=!0,this.wishStart=this.elapsed,this.ringActive=!0,this.ringStart=this.elapsed,this.wishPoints.visible=!0,this.ring.visible=!0;const t=this.wishPoints.geometry.attributes.position,e=this.wishPoints.geometry.attributes.color,i=Math.random;for(let s=0;s<this.wishCount;s++){t.array[s*3]=0,t.array[s*3+1]=vt.tree.starY,t.array[s*3+2]=0;const r=i()*Math.PI*2,a=(i()-.5)*Math.PI*.85,o=2.4+i()*6.4;this.wishVel[s*3]=Math.cos(r)*Math.cos(a)*o,this.wishVel[s*3+1]=Math.sin(a)*o+1.7,this.wishVel[s*3+2]=Math.sin(r)*Math.cos(a)*o;const l=new Q(i()<.7?this.currentTheme().light:"#ffffff");e.array[s*3]=l.r,e.array[s*3+1]=l.g,e.array[s*3+2]=l.b}t.needsUpdate=!0,e.needsUpdate=!0}updateWish(t){if(this.starPulse>0&&(this.starPulse=Math.max(0,this.starPulse-t*1.2)),this.wishActive){const e=this.elapsed-this.wishStart;if(e>2.7)this.wishActive=!1,this.wishPoints.visible=!1;else{const i=this.wishPoints.geometry.attributes.position,s=-3.6;for(let r=0;r<this.wishCount;r++)i.array[r*3]=this.wishVel[r*3]*e,i.array[r*3+1]=vt.tree.starY+this.wishVel[r*3+1]*e+.5*s*e*e,i.array[r*3+2]=this.wishVel[r*3+2]*e;i.needsUpdate=!0,this.wishPoints.material.opacity=Math.max(0,1-e/2.5)}}if(this.ringActive){const e=this.elapsed-this.ringStart;if(e>1.6)this.ringActive=!1,this.ring.visible=!1;else{this.ringMaterial.uniforms.uProgress.value=e/1.6;const i=.5+e*1.35;this.ring.scale.set(i,i,i)}}}bindEvents(){const t=this.canvas;t.addEventListener("pointerdown",i=>{if(!(i.button!==void 0&&i.button!==0)){if(t.setPointerCapture?.(i.pointerId),this.pointers.set(i.pointerId,{x:i.clientX,y:i.clientY}),this.lastInteraction=this.elapsed,this.pointers.size===1)this.downInfo={x:i.clientX,y:i.clientY,time:performance.now(),moved:0,pointerId:i.pointerId},this.dragging=!0;else if(this.pointers.size===2){this.dragging=!1,this.pinching=!0;const s=[...this.pointers.values()];this.pinchStartDistance=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y),this.downInfo&&(this.downInfo.moved=99)}}}),t.addEventListener("pointermove",i=>{const s=this.pointers.get(i.pointerId);if(!s)return;const r=i.clientX-s.x,a=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,this.downInfo&&(this.downInfo.moved+=Math.abs(r)+Math.abs(a)),this.lastInteraction=this.elapsed,this.pinching&&this.pointers.size===2){const o=[...this.pointers.values()],l=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y);if(this.phase==="scatter"){if(this.pinchStartDistance>0){const c=l-this.pinchStartDistance;this.galaxyZoomTarget=Qe(this.galaxyZoomTarget-c*.0018,.4,1)}}else this.pinchStartDistance>0&&(this.distanceTarget=Qe(this.distanceTarget-(l-this.pinchStartDistance)*.045,vt.camera.minDistance,vt.camera.maxDistance));this.pinchStartDistance=l;return}this.dragging&&this.phase==="scatter"?this.galaxySpinTarget-=r*.0062:this.dragging&&this.phase!=="intro"&&(this.yawTarget+=r*.0062,this.pitchTarget=Qe(this.pitchTarget+a*.0025,-.5,.5))});const e=i=>{if(this.pointers.has(i.pointerId))if(this.lastInteraction=this.elapsed,this.pointers.delete(i.pointerId),this.pointers.size===0){this.dragging=!1,this.pinching=!1;const s=this.downInfo;if(s&&s.pointerId===i.pointerId&&s.moved<7&&performance.now()-s.time<440&&this.phase==="tree"&&this.isTreeHit(i.clientX,i.clientY))this.scatter();else if(s&&s.moved<7&&performance.now()-s.time<440&&this.phase==="scatter"){const r=this.pickMemoryTarget(i.clientX,i.clientY);r?this.onMemoryRequest(r):this.gather()}this.downInfo=null}else this.pointers.size===1&&(this.pinching=!1,this.dragging=!0)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",i=>{if(i.preventDefault(),this.lastInteraction=this.elapsed,this.phase==="scatter"){this.galaxyZoomTarget=Qe(this.galaxyZoomTarget+i.deltaY*7e-4,.4,1);return}this.distanceTarget=Qe(this.distanceTarget+i.deltaY*.02,vt.camera.minDistance,vt.camera.maxDistance)},{passive:!1}),t.addEventListener("pointermove",i=>{if(this.pointers.size>0)return;if(this.phase!=="scatter"){t.style.cursor==="pointer"&&(t.style.cursor="");return}const s=this.pickMemoryTarget(i.clientX,i.clientY);t.style.cursor=s?"pointer":""}),t.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("resize",()=>this.resize())}isTreeHit(t,e){const i=this.canvas.getBoundingClientRect(),s=(t-i.left)/i.width*2-1,r=-((e-i.top)/i.height)*2+1;return this.raycaster.setFromCamera(new Rt(s,r),this.camera),this.raycaster.intersectObject(this.hitCone,!1).length>0}pickMemoryTarget(t,e){if(!this.memoryHitTargets.length)return null;const i=this.canvas.getBoundingClientRect(),s=(t-i.left)/i.width*2-1,r=-((e-i.top)/i.height)*2+1;this.raycaster.setFromCamera(new Rt(s,r),this.camera);const a=this.raycaster.intersectObjects(this.memoryHitTargets,!1);return a.length?{...a[0].object.userData,clientX:t,clientY:e}:null}getMemoryTargetByIndex(t){const e=this.memoryHitTargets[t];if(!e)return null;const i=new O;e.getWorldPosition(i),i.project(this.camera);const s=this.canvas.getBoundingClientRect(),r=s.left+(i.x*.5+.5)*s.width,a=s.top+(-i.y*.5+.5)*s.height;return{...e.userData,clientX:r,clientY:a}}rotateByGesture(t){this.phase!=="tree"||!Number.isFinite(t)||(this.yawTarget+=Qe(t*4.2,-.6,.6),this.lastInteraction=this.elapsed)}resize(){const t=this.mobile;this.width=window.innerWidth,this.height=window.innerHeight,this.mobile=window.matchMedia("(max-width: 760px)").matches,this.mobile!==t&&(this.distanceTarget=this.mobile?vt.camera.mobileDistance:vt.camera.position[2],this.cameraTargetY=this.mobile?-.15:vt.camera.target[1]),this.renderer.setSize(this.width,this.height),this.composer.setSize(this.width,this.height),this.camera.aspect=this.width/this.height,this.camera.fov=this.mobile?vt.camera.mobileFov:vt.camera.fov,this.camera.updateProjectionMatrix(),this.distanceTarget=Qe(this.distanceTarget,vt.camera.minDistance,vt.camera.maxDistance),this.ground.material.opacity=.1,this.bloom.resolution.set(this.width,this.height),this.updateLayoutShift()}updateLayoutShift(){const t=this.width/this.height,e=this.width>=1e3&&t>=1.25;if(this.splitLayout=e,e){const i=gd.degToRad(this.mobile?vt.camera.mobileFov:vt.camera.fov),s=Math.tan(i/2)*this.distanceTarget*t;this.layoutPanTarget=(.5-.365)*2*s}else this.layoutPanTarget=0;(this.phase==="tree"||this.phase==="scatter")&&this.cameraPan!==void 0&&(Math.abs(this.cameraPan-this.layoutPanTarget)>.001?this.startCameraPan(.75):this.layoutTransition||(this.cameraPan=this.layoutPanTarget))}startCameraPan(t=1.6){if(Math.abs(this.layoutPanTarget-this.cameraPan)<.001){this.cameraPan=this.layoutPanTarget,this.layoutTransition=null;return}this.layoutTransition={from:this.cameraPan,to:this.layoutPanTarget,start:this.elapsed,duration:Math.max(.1,t)},this.lastInteraction=Math.max(this.lastInteraction,this.elapsed+t-vt.scene.resumeDelay)}updateStarScreen(){if(!this.starElement)return;const t=this.phase==="tree"&&this.buildProgress>.9&&this.morph<.35&&!this.layoutTransition;if(t){this.star.getWorldPosition(this._tmpVec),this._tmpVec.project(this.camera);const e=(this._tmpVec.x*.5+.5)*this.width,i=(-this._tmpVec.y*.5+.5)*this.height;(this._starScreenX===null||Math.abs(e-this._starScreenX)>.05)&&(this.starElement.style.left=`${e.toFixed(1)}px`,this._starScreenX=e),(this._starScreenY===null||Math.abs(i-this._starScreenY)>.05)&&(this.starElement.style.top=`${i.toFixed(1)}px`,this._starScreenY=i)}t!==this._starScreenVisible&&(this.starElement.style.opacity=t?"1":"0",this.starElement.style.pointerEvents=t?"auto":"none",this._starScreenVisible=t)}updateColors(t){const e=1-Math.exp(-3.2*t);for(const i of this.colorMaterials){const s=i.userData.targets;s&&(i.uniforms.uColor0.value.lerp(s[0],e),i.uniforms.uColor1.value.lerp(s[1],e),i.uniforms.uColor2.value.lerp(s[2],e),i.uniforms.uColor3.value.lerp(s[3],e),i.uniforms.uColor4.value.lerp(s[4],e))}}updateCamera(t){if(this.distance=ui(this.distance,this.distanceTarget,5.2,t),this.galaxyZoom=ui(this.galaxyZoom,this.galaxyZoomTarget,5.2,t),this.layoutTransition){const p=this.layoutTransition,f=Qe((this.elapsed-p.start)/p.duration,0,1),b=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;this.cameraPan=p.from+(p.to-p.from)*b,f>=1&&(this.cameraPan=p.to,this.layoutTransition=null)}const e=this.mobile?1.9:2.2,i=this.cameraTargetY,s=this._cameraBasePos.set(this.cameraPan,e,this.distance),r=this._cameraBaseTarget.set(this.cameraPan,i,0),a=this.cameraPan+Pt.centerX,o=Pt.centerY,l=Pt.centerZ,c=this._cameraGalaxyPos.set(a+Pt.cameraOffsetX,o+Pt.cameraOffsetY,l+Pt.cameraOffsetZ),h=this._cameraGalaxyTarget.set(a+Pt.targetOffsetX,o+Pt.targetOffsetY,l),d=Qe(this.galaxyView,0,1),u=d*d*(3-2*d);this.camera.position.lerpVectors(s,c,u);const m=this._cameraLookAt.lerpVectors(r,h,u);this.camera.lookAt(m);const v=(this.mobile?vt.camera.mobileFov:vt.camera.fov)*(1-d*(1-this.galaxyZoom));Math.abs(this.camera.fov-v)>.001&&(this.camera.fov=v,this.camera.updateProjectionMatrix())}update(t){this.elapsed+=t;const e=this.elapsed;this.phase==="build"&&(this.buildProgress=Math.min(1,(performance.now()-this.buildStart)/(vt.buildDuration*1e3)),this.buildProgress>=1&&(this.buildProgress=1,this.phase="tree",this.startCameraPan(1.6),this.onPhase("tree"),this.onTreeReady()));const i=this.phase==="scatter"?1:0,s=this.phase==="scatter"?1.7:1.4;this.morph=ui(this.morph,i,s,t),this.phase==="tree"&&this.morph<.01&&(this.morph=0),this.phase==="scatter"&&this.morph>.995&&(this.morph=1);const r=Math.max(0,e-this.kickAt);if(this.kick=this.kickAt<0?0:.9*Math.exp(-4.4*r)*(this.phase==="scatter"?1:0),this.phase==="tree"&&!this.dragging&&!this.pinching&&e-this.lastInteraction>vt.scene.resumeDelay&&(this.yawTarget+=vt.scene.autoRotate*t),this.phase==="tree"&&this.morph<.001&&Math.abs(this.yawTarget)>Math.PI){const b=Math.round(this.yawTarget/ua)*ua;this.yawTarget-=b,this.yaw-=b}this.yaw=ui(this.yaw,this.yawTarget,5.5,t),this.pitch=ui(this.pitch,this.pitchTarget,6,t),this.roll=ui(this.roll,this.phase==="scatter"?this.rollTarget:0,4.8,t),this.galaxyView=ui(this.galaxyView,this.phase==="scatter"?1:0,2.4,t),this.phase==="scatter"&&(this.pitchTarget=ui(this.pitchTarget,0,1.5,t)),this.treeGroup.rotation.y=this.yaw*(1-this.morph*.98),this.treeGroup.rotation.x=this.pitch*(1-this.morph*.98),this.treeGroup.rotation.z=this.roll*this.morph,this.star.rotation.x=-this.treeGroup.rotation.x,this.star.rotation.y=-this.treeGroup.rotation.y,this.backgroundGroup&&(this.backgroundGroup.rotation.y=this.yaw+uu,this.backgroundGroup.rotation.x=this.pitch*.1),this.sky&&(this.sky.rotation.y=this.yaw+uu,this.sky.rotation.x=this.pitch*.1),this.refreshBackground(),this.updateCamera(t);const a=this.phase==="intro"?0:Qe(this.buildProgress/.16,0,1);this.starVisible=ui(this.starVisible,a,5,t);const o=.55+.45*this.starVisible;this.star.scale.setScalar(o*(1-this.morph*.6)),this.star.visible=this.starVisible>.015&&this.morph<.55,this.starMaterial.uniforms.uVisibility.value=this.starVisible*(1-this.morph*.95),this.starMaterial.uniforms.uTime.value=e,this.starMaterial.uniforms.uPulse.value=this.starPulse*.35,this.starHalo.visible=this.star.visible,this.starHalo.material.opacity=this.starVisible*(.022+Math.sin(e*1.7)*.004)*(1-this.morph*.95),this.starHalo.scale.setScalar(4.6+Math.sin(e*1.4)*.18);const l=Qe((this.morph-.08)/.72,0,1),c=l*l*(3-2*l);if(this.phase==="scatter"&&!this.dragging&&!this.pinching&&e-this.lastInteraction>vt.scene.resumeDelay&&(this.galaxySpinTarget-=.04*t),Math.abs(this.galaxySpinTarget)>Math.PI){const b=Math.round(this.galaxySpinTarget/ua)*ua;this.galaxySpinTarget-=b,this.galaxySpin-=b}if(this.galaxySpin=ui(this.galaxySpin,this.galaxySpinTarget,5.5,t),this.galaxyGroup){if(this.galaxyGroup.visible=c>.01,this.galaxyGroup.position.set(this.cameraPan+Pt.centerX,Pt.centerY,Pt.centerZ),this.galaxyGroup.quaternion.setFromAxisAngle(this.galaxySpinAxis,this.galaxySpin),this.galaxyBackdropMaskMaterial.opacity=c*.6,this.galaxyCoreMaterial.opacity=c*(.5+this.kick*.42),this.galaxyHazeMaterial.opacity=c*(.08+this.kick*.035),this.galaxyDustMaterial.opacity=c*.9,this.galaxyCore.scale.setScalar(5+c*.35+this.kick*.65),this.galaxyBackdrop){this.galaxyBackdrop.visible=c>.01;for(const b of this.galaxyBackdropMaterials)b.opacity=c*b.userData.baseOpacity}if(this.planetsGroup){this.planetsGroup.visible=c>.01;for(const b of this.planetPointMaterials)b.opacity=c;for(const b of this.planetGlowMaterials)b.opacity=c*.4;for(const b of this.planetRingMaterials)b.opacity=c*.78}}if(this.planets)for(const b of this.planets)b.points.rotation.y+=t*b.spin;const h=this.phase==="intro"?0:Qe((this.buildProgress-.36)/.64,0,1),d=this.phase==="intro"?0:cn(.16,.82,this.buildProgress),u=this.phase==="build"?cn(0,.075,this.buildProgress):0,m=this.phase==="intro"?.35:.35+cn(0,.26,this.buildProgress)*.65;this.assemble=d;const g=e;for(const b of this.colorMaterials)b.uniforms.uTime.value=g,b.uniforms.uBuild.value=h,b.uniforms.uMorph.value=this.morph,b.uniforms.uKick.value=this.kick,b.uniforms.uPixelRatio.value=this.pixelRatio,b.uniforms.uGalaxyShift.value=this.cameraPan,b.uniforms.uGalaxySpin.value=this.galaxySpin,b.uniforms.uGalaxyCenter.value.set(this.cameraPan+Pt.centerX,Pt.centerY,Pt.centerZ),b.userData.useCloud&&(b.uniforms.uAssemble.value=d,b.uniforms.uCloudAlpha.value=u,b.uniforms.uCloudExpand.value=m);this.sky.material.uniforms.uTime.value=e,this.auroraMaterial&&(this.auroraMaterial.uniforms.uTime.value=e),this.ornaments.visible=this.morph<.5,this.ornamentGlow.visible=this.ornaments.visible,this.garlandBulbs.visible=this.phase!=="intro"&&this.morph<.72,this.garlandSparkles.visible=this.phase!=="intro"&&this.morph<.72,this.garlandCore.visible=this.phase!=="intro"&&this.morph<.72,this.garlandHalo.visible=this.phase!=="intro"&&this.morph<.72;const v=this.phase==="intro"?0:this.buildProgress,p=cn(.58,.96,v)*(1-cn(.02,.35,this.morph));this.groundSnowMaterial.uniforms.uTime.value=e,this.groundSnowMaterial.uniforms.uPixelRatio.value=this.pixelRatio,this.groundSnowMaterial.uniforms.uReveal.value=p,this.groundSnow.visible=p>.005;const f=1-cn(.02,.3,this.morph);for(const b of this.charmMaterials)b.opacity=(b.userData.baseOpacity??.95)*f;if(this.charmsGroup.visible=this.phase!=="intro"&&f>.01,this.charmsGroup.visible)for(const b of this.charms){const _=cn(b.delay,b.delay+.14,h);b.sprite.visible=_>.002,b.sprite.scale.setScalar(b.baseScale*_),b.sprite.visible&&(b.sprite.position.y=b.baseY+Math.sin(e*1.15+b.phase)*b.bob)}this.halo.material.opacity=(.045+.045*h+(1-d)*.055)*(1-this.morph*.75),this.ground.material.opacity=(.075+.045*h)*(1-this.morph*.92),this.updateColors(t),this.updateWish(t),this.updateStarScreen(),this.morph>.28?(this.treeGroup.position.x=Math.sin(e*.23)*.35*this.morph,this.treeGroup.position.y=Math.sin(e*.19)*.22*this.morph):(this.treeGroup.position.x=ui(this.treeGroup.position.x,0,5,t),this.treeGroup.position.y=ui(this.treeGroup.position.y,0,5,t)),this.updateFps(t)}applyRenderScale(t){const e=Math.max(.8,Math.min(1.9,Number(t)||1));if(!(Math.abs(e-this.pixelRatio)<.005)){this.pixelRatio=e,this.renderer.setPixelRatio(e),this.composer.setPixelRatio(e),this.composer.setSize(this.width,this.height);for(const i of this.colorMaterials)i.uniforms?.uPixelRatio&&(i.uniforms.uPixelRatio.value=e);this.sky?.material?.uniforms?.uPixelRatio&&(this.sky.material.uniforms.uPixelRatio.value=e),this.groundSnowMaterial?.uniforms?.uPixelRatio&&(this.groundSnowMaterial.uniforms.uPixelRatio.value=e)}}updateFps(t){const e=this._fps;if(e.frames++,e.t+=t,t>.028&&(e.janks+=1),e.t>=1){e.value=e.frames/e.t,e.frames=0,e.t=0,this.onFps(e.value),e.lowStreak=e.value<55?e.lowStreak+1:0,e.janks>=3&&(e.pendingReduce=!0),e.janks=0;const i=!this.layoutTransition&&(this.morph<=.02||this.morph>=.98);if(this.elapsed>5&&i&&(e.lowStreak>=2||e.pendingReduce)&&this.elapsed-e.lastReduceAt>=1.5){let s=this.pixelRatio;s>1.06?s=1:s>.81&&(s=Math.max(.8,s*.8)),s<this.pixelRatio-.005&&(this.applyRenderScale(s),e.lastReduceAt=this.elapsed),e.lowStreak=0,e.pendingReduce=!1}}}animate(){const t=Math.min(this.clock.getDelta(),.1);this.paused||(this.update(t),this.composer.render()),requestAnimationFrame(this.animate)}setPaused(t){this.paused&&!t&&this.phase==="scatter"&&(this.lastInteraction=Math.min(this.lastInteraction,this.elapsed-vt.scene.resumeDelay+.2)),this.paused=t}getState(){return{phase:this.phase,buildProgress:this.buildProgress,assemble:this.assemble??0,morph:this.morph,yaw:this.yaw,roll:this.roll,splitLayout:this.splitLayout,cameraPan:this.cameraPan,panning:!!this.layoutTransition,distance:this.distance,count:this.count,fps:this._fps.value}}}const sr=Math.PI*2;function Wx(n,t=64,e=1){const i=document.createElement("canvas");i.width=i.height=t;const s=i.getContext("2d"),r=s.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,$i(n,1)),r.addColorStop(.42*e,$i(n,.22)),r.addColorStop(1,$i(n,0)),s.fillStyle=r,s.fillRect(0,0,t,t),i}function $i(n,t){if(n.startsWith("rgba"))return n.replace(/[\d.]+\)$/u,`${t})`);const e=n.replace("#",""),i=e.length===3?e.split("").map(o=>o+o).join(""):e,s=parseInt(i.slice(0,2),16),r=parseInt(i.slice(2,4),16),a=parseInt(i.slice(4,6),16);return`rgba(${s},${r},${a},${t})`}class Xx{constructor(t,e={}){this.canvas=t,this.ctx=t.getContext("2d"),this.settings=e.settings,this.theme=e.theme||{main:"#ffd27a",light:"#ffe9b8",accent:"#ff9a3c",star:"#ffe9a0"},this.width=0,this.height=0,this.dpr=1,this.started=!1,this.last=performance.now(),this.time=0,this.snow=[],this.rockets=[],this.bursts=[],this.meteors=[],this.textGroups=[],this.sprites=new Map,this.fireworkTimers=[2.1,3.6],this.meteorTimer=2.4,this.snowDensity=(this.settings?.snow??55)/100,this.fireworkMode=this.settings?.fireworkMode||"random",this.fireworkColor=this.settings?.fireworkColor||"#ffcf6f",this.galaxyMode=!1,this.introMode=!0,this.raf=0,this.resize(),window.addEventListener("resize",()=>this.resize())}resize(){this.width=window.innerWidth,this.height=window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.canvas.width=Math.round(this.width*this.dpr),this.canvas.height=Math.round(this.height*this.dpr),this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),this.rebuildSnow()}sprite(t,e=64){const i=`${t}-${e}`;return this.sprites.has(i)||this.sprites.set(i,Wx(t,e)),this.sprites.get(i)}start(){if(this.started)return;this.started=!0,this.last=performance.now(),this.fireworkTimers=[1.8,3.1],this.meteorTimer=2.2;const t=e=>{const i=Math.min(.05,(e-this.last)/1e3);this.last=e,this.time+=i,this.update(i),this.draw(),this.raf=requestAnimationFrame(t)};this.raf=requestAnimationFrame(t)}setTheme(t){this.theme=t}setSnow(t){this.snowDensity=Math.max(0,Math.min(1,t/100)),this.rebuildSnow()}setGalaxyMode(t){this.galaxyMode!==t&&(this.galaxyMode=t,t?(this.rockets.length=0,this.bursts.length=0,this.textGroups.length=0,this.textFlash=0):this.fireworkTimers=[1.8,3.1])}setIntroMode(t){this.introMode!==t&&(this.introMode=t,t?(this.rockets.length=0,this.bursts.length=0,this.textGroups.length=0,this.textFlash=0):this.fireworkTimers=[1.8,3.1])}setFireworkMode(t,e){this.fireworkMode=t,e&&(this.fireworkColor=e)}clearText(){this.textGroups=[],this.textAge=0,this.textFlash=0}desiredSnowCount(){const t=this.width*this.height,e=vt.snow.baseCount+t*.0012,i=Math.min(vt.snow.maxCount,e);return Math.round(Math.pow(this.snowDensity,1.12)*i)}rebuildSnow(){const t=this.desiredSnowCount();if(t<=0){this.snow.length=0;return}for(;this.snow.length>t;)this.snow.pop();for(;this.snow.length<t;)this.snow.push(this.makeSnow(!0))}makeSnow(t=!1){const e=Math.random()<.42,i=Math.random()<.14;return{x:Math.random()*this.width,y:t?Math.random()*this.height:-20-Math.random()*90,r:i?2.8+Math.random()*2.5:e?1.35+Math.random()*1.75:.55+Math.random()*1,speed:12+Math.random()*(e?48:34),drift:(Math.random()-.5)*22,phase:Math.random()*sr,alpha:i?.15+Math.random()*.17:(e?.44:.24)+Math.random()*.33,near:e,bokeh:i,sparkle:!i&&Math.random()<.12}}pickFireworkColor(){if(this.fireworkMode==="custom")return this.fireworkColor;if(this.fireworkMode==="theme"){const e=[this.theme.main,this.theme.light,this.theme.accent,this.theme.star,"#ffffff"];return e[Math.floor(Math.random()*e.length)]}const t=vt.fireworks.palette;return t[Math.floor(Math.random()*t.length)]}spawnFirework(t){const i=t===0?this.width*(.07+Math.random()*.24):this.width*(.69+Math.random()*.24),s=this.height*(.12+Math.random()*.32),r=Math.min(this.width,this.height)*(.082+Math.random()*.075),a=this.pickFireworkColor(),o=Math.random()<.45?this.pickFireworkColor():a,l=["chrysanthemum","peony","willow","chrysanthemum","peony"],c=l[Math.floor(Math.random()*l.length)];this.rockets.push({x0:i+(Math.random()-.5)*this.width*.05,y0:s+this.height*(.12+Math.random()*.12),x:i,y:s,t:0,duration:.5+Math.random()*.28,color:a,color2:o,size:r,style:c,side:t})}explode(t){const e=t.style==="willow"?180:Math.round(155+Math.random()*85),i=[],s=t.style==="willow"?130:76,r=t.style==="willow"?.48:.88,a=1.85+Math.random()*1.15;for(let o=0;o<e;o++){const l=o/e*sr+(Math.random()-.5)*.12,c=Math.random()<.34,h=t.size*(c?.16+Math.random()*.5:.72+Math.random()*.82),d=a*(.72+Math.random()*.45),u=o%3===0&&t.color2!==t.color;i.push({x:t.x,y:t.y,vx:Math.cos(l)*h*(.82+Math.random()*.32),vy:Math.sin(l)*h*(.82+Math.random()*.32)-(t.style==="willow"?h*.12:0),life:d,maxLife:d,size:1.35+Math.random()*2.1,color:u?t.color2:t.color,twinkle:Math.random()*7})}this.bursts.push({x:t.x,y:t.y,age:0,maxAge:3.15,color:t.color,size:t.size,gravity:s,drag:r,particles:i})}spawnMeteor(){const t=vt.meteors.angle*Math.PI/180,e=Math.min(this.width,this.height)*(.1+Math.random()*.13),i=vt.meteors.palette[Math.floor(Math.random()*vt.meteors.palette.length)];this.meteors.push({x:this.width*(.5+Math.random()*.58),y:this.height*(-.06+Math.random()*.38),dx:-Math.cos(t),dy:Math.sin(t),life:0,maxLife:.9+Math.random()*.8,len:e,width:.8+Math.random()*1.9,color:i,speed:Math.min(this.width,this.height)*(.42+Math.random()*.22)})}sampleText(t){const e=document.createElement("canvas");e.width=900,e.height=210;const i=e.getContext("2d"),s='"KaiTi", "STKaiti", "Kaiti SC", "楷体", serif';let r=116;i.font=`600 ${r}px ${s}`;let a=i.measureText(t).width;a>e.width-44&&(r=Math.floor(r*(e.width-44)/a),i.font=`600 ${r}px ${s}`,a=i.measureText(t).width),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",i.fillText(t,e.width/2,e.height/2);const o=i.getImageData(0,0,e.width,e.height).data;let l=[],c=e.width,h=e.height,d=-1,u=-1;const m=2;for(let v=0;v<e.height;v+=m)for(let p=0;p<e.width;p+=m)o[(v*e.width+p)*4+3]>140&&Math.random()<.95&&(l.push([p,v]),p<c&&(c=p),p>d&&(d=p),v<h&&(h=v),v>u&&(u=v));if(l.length>1800){const v=Math.ceil(l.length/1800);l=l.filter((p,f)=>f%v===0)}const g=l.length?{minX:c,minY:h,maxX:d,maxY:u,width:Math.max(1,d-c+1),height:Math.max(1,u-h+1),centerX:(c+d)/2,centerY:(h+u)/2}:{minX:0,minY:0,maxX:0,maxY:0,width:1,height:1,centerX:0,centerY:0};return{points:l,width:Math.max(1,a),offWidth:e.width,offHeight:e.height,fontSize:r,fontFamily:s,bbox:g}}showTextFirework(t){if(!t)return;const e=t.split(/[\/｜|\n]/).map(d=>d.trim()).filter(Boolean).slice(0,5);if(!e.length)return;const i=[],s=this.width<700,r=this.width>=1e3&&this.width/this.height>=1.25,a=r?Math.min(this.width*.3,430):s?this.width*.86:Math.min(this.width*.64,540),o=r?70:s?42:54,l=o*1.35,c=r?this.width*.7:this.width*.5,h=r?this.height*.36:s?this.height*.15:this.height*.19;e.forEach((d,u)=>{const m=this.sampleText(d);if(!m.points.length)return;const{bbox:g}=m,v=Math.min(a/(g.width+16),o/g.height),p=h+u*l,f=m.points.map(([b,_])=>{const E=c+(b-g.centerX)*v,C=p+(_-g.centerY)*v,w=Math.random()*sr,A=Math.random()*26;return{sx:c+Math.cos(w)*A,sy:p+Math.sin(w)*A,tx:E,ty:C,size:.5+Math.random()*.65,phase:Math.random()*sr,delay:Math.random()*.34,speed:1.15+Math.random()*.85,color:Math.random()<.84?this.theme.light:Math.random()<.62?this.theme.main:"#ffffff"}});i.push({particles:f,age:0,cx:c,cy:p,phrase:d,scale:v,fontSize:m.fontSize,fontFamily:m.fontFamily,offWidth:m.offWidth,offHeight:m.offHeight,bbox:g})}),this.textGroups=i,this.textAge=0,this.textFlash=1}update(t){if(!this.started)return;const e=this.time;if(!this.galaxyMode){this.snowDensity>0&&this.snow.length!==this.desiredSnowCount()&&this.rebuildSnow();for(const i of this.snow)i.y+=i.speed*t,i.x+=(i.drift+Math.sin(e*1.25+i.phase)*8)*t,i.x<-12&&(i.x=this.width+12),i.x>this.width+12&&(i.x=-12),i.y>this.height+16&&(i.y=-16-Math.random()*60,i.x=Math.random()*this.width)}this.meteorTimer-=t,this.meteorTimer<=0&&(this.meteorTimer=vt.meteors.minDelay+Math.random()*(vt.meteors.maxDelay-vt.meteors.minDelay),this.meteors.length<2&&this.spawnMeteor());for(let i=this.meteors.length-1;i>=0;i--){const s=this.meteors[i];s.life+=t,s.x+=s.dx*s.speed*t,s.y+=s.dy*s.speed*t,(s.life>s.maxLife||s.x<-s.len||s.y>this.height+80)&&this.meteors.splice(i,1)}if(!(this.galaxyMode||this.introMode)){for(let i=0;i<2;i++)this.fireworkTimers[i]-=t,this.fireworkTimers[i]<=0&&(this.fireworkTimers[i]=vt.fireworks.minDelay+Math.random()*(vt.fireworks.maxDelay-vt.fireworks.minDelay),this.bursts.length<vt.fireworks.maxAlive&&this.spawnFirework(i));for(let i=this.rockets.length-1;i>=0;i--){const s=this.rockets[i];s.t+=t,s.t>=s.duration&&(this.explode(s),this.rockets.splice(i,1))}for(let i=this.bursts.length-1;i>=0;i--){const s=this.bursts[i];if(s.age+=t,s.age>s.maxAge){this.bursts.splice(i,1);continue}for(const r of s.particles){if(r.life-=t,r.life<=0)continue;const a=1-s.drag*t;r.vx*=a,r.vy=r.vy*a+s.gravity*t,r.x+=r.vx*t,r.y+=r.vy*t}}this.textGroups.length&&(this.textAge+=t,this.textFlash=Math.max(0,this.textFlash-t*2.6))}}drawSnow(){const t=this.ctx,e=this.sprite("rgba(255,245,219,0.9)"),i=this.sprite("rgba(203,224,255,0.85)");t.globalCompositeOperation="lighter";for(const s of this.snow){const r=s.alpha*(.66+.34*Math.sin(this.time*1.1+s.phase)),a=s.bokeh?s.r*3.4:s.near?s.r*2.9:s.r*2.2;t.globalAlpha=Math.max(0,r),t.drawImage(s.near||s.bokeh?e:i,s.x-a,s.y-a,a*2,a*2),s.near&&!s.bokeh&&(t.globalAlpha=Math.max(0,r*.8),t.fillStyle="#fff8ec",t.beginPath(),t.arc(s.x,s.y,Math.max(.65,s.r*.38),0,sr),t.fill()),s.sparkle&&(t.globalAlpha=r*.6,t.fillStyle="#fff8e8",t.fillRect(s.x-.5,s.y-3.5,1,7),t.fillRect(s.x-3.5,s.y-.5,7,1))}t.globalAlpha=1,t.globalCompositeOperation="source-over"}drawMeteors(){const t=this.ctx;t.globalCompositeOperation="lighter";for(const e of this.meteors){const i=Math.min(1,e.life/.16)*Math.min(1,(e.maxLife-e.life)/(e.maxLife*.42));if(i<=0)continue;const s=e.x-e.dx*e.len,r=e.y-e.dy*e.len,a=t.createLinearGradient(e.x,e.y,s,r);a.addColorStop(0,$i(e.color,.9*i)),a.addColorStop(.18,$i(e.color,.45*i)),a.addColorStop(1,$i(e.color,0)),t.strokeStyle=a,t.lineWidth=e.width,t.lineCap="round",t.beginPath(),t.moveTo(e.x,e.y),t.lineTo(s,r),t.stroke();const o=this.sprite(e.color,48),l=4+e.width*3;t.globalAlpha=i,t.drawImage(o,e.x-l,e.y-l,l*2,l*2),t.globalAlpha=1}t.globalCompositeOperation="source-over"}drawFireworks(){const t=this.ctx;t.globalCompositeOperation="lighter";for(const e of this.rockets){const i=Math.min(1,e.t/e.duration),s=1-Math.pow(1-i,2.2),r=e.x0+(e.x-e.x0)*s,a=e.y0+(e.y-e.y0)*s,o=a+17+24*i,l=t.createLinearGradient(r,a,r,o);l.addColorStop(0,$i(e.color,.95)),l.addColorStop(1,$i(e.color,0)),t.strokeStyle=l,t.lineWidth=1.2,t.beginPath(),t.moveTo(r,a),t.lineTo(r,o),t.stroke();const c=this.sprite(e.color,48);t.globalAlpha=.95,t.drawImage(c,r-5,a-5,10,10),t.globalAlpha=1}for(const e of this.bursts){if(e.age<.6){const i=1-e.age/.6,s=e.size*(1+e.age*3);t.globalAlpha=i*.64,t.drawImage(this.sprite(e.color,96),e.x-s,e.y-s,s*2,s*2),t.globalAlpha=1}for(const i of e.particles){if(i.life<=0)continue;const s=Math.max(0,i.life/i.maxLife),r=.75+.25*Math.sin(this.time*6+i.twinkle),a=Math.pow(s,.62)*r,o=i.x-i.vx*.052,l=i.y-i.vy*.052;t.strokeStyle=$i(i.color,a*.88),t.lineWidth=Math.max(.75,i.size*(.38+s*.5)),t.lineCap="round",t.beginPath(),t.moveTo(i.x,i.y),t.lineTo(o,l),t.stroke();const c=1.25+i.size*1.45;t.globalAlpha=a*.92,t.drawImage(this.sprite(i.color,32),i.x-c,i.y-c,c*2,c*2),t.globalAlpha=1}}t.globalCompositeOperation="source-over"}drawTextFirework(){if(!this.textGroups.length)return;const t=this.ctx;t.globalCompositeOperation="lighter";const e=this.textAge,i=1.4;for(const s of this.textGroups){if(s.phrase&&(t.save(),t.globalAlpha=.12,t.fillStyle=this.theme.light,t.translate(s.cx,s.cy),t.scale(s.scale,s.scale),t.font=`600 ${s.fontSize}px ${s.fontFamily}`,t.textAlign="center",t.textBaseline="middle",t.fillText(s.phrase,s.offWidth/2-s.bbox.centerX,s.offHeight/2-s.bbox.centerY),t.restore()),this.textFlash>0){const r=26+(1-this.textFlash)*80;t.globalAlpha=this.textFlash*.25,t.drawImage(this.sprite(this.theme.main,96),s.cx-r,s.cy-r,r*2,r*2),t.globalAlpha=1}for(const r of s.particles){const a=Math.max(0,Math.min(1,(e-r.delay)/i)),o=1-Math.pow(1-a,2.8),l=Math.sin(o*Math.PI)*(r.tx>s.cx?30:-30),c=r.sx+(r.tx-r.sx)*o+l*(1-o),h=r.sy+(r.ty-r.sy)*o-Math.sin(o*Math.PI)*18,d=.88+.12*Math.sin(this.time*3.4+r.phase),u=Math.min(1,a*2.4)*d;if(u<=.01)continue;const m=1.35+r.size*1.05;if(t.globalAlpha=u*.98,t.fillStyle=r.color,t.fillRect(c-m/2,h-m/2,m,m),r.size>.9){const g=r.size*2.5;t.globalAlpha=u*.14,t.drawImage(this.sprite(r.color,24),c-g,h-g,g*2,g*2)}}}t.globalAlpha=1,t.globalCompositeOperation="source-over"}draw(){this.ctx.clearRect(0,0,this.width,this.height),this.started&&(this.galaxyMode||this.drawSnow(),this.drawMeteors(),!this.galaxyMode&&!this.introMode&&(this.drawFireworks(),this.drawTextFirework()))}}const $x=30,Vd=50,ws=[{key:"mercury",name:"水星",label:"水星相册"},{key:"venus",name:"金星",label:"金星相册"},{key:"earth",name:"地球",label:"地球相册"},{key:"mars",name:"火星",label:"火星相册"},{key:"jupiter",name:"木星",label:"木星相册"},{key:"saturn",name:"土星",label:"土星相册"},{key:"uranus",name:"天王星",label:"天王星相册"},{key:"neptune",name:"海王星",label:"海王星相册"},{key:"core",name:"星系中心",label:"星系中心相册"}],Ri=ws.map(n=>n.key),Ql=new Map(ws.map((n,t)=>[n.key,{...n,index:t}]));function Rn(n){return Ql.get(n)||Ql.get("core")}function Yx(n){return n?.type==="core"?"core":n?.id&&Ql.has(n.id)?n.id:"core"}const qx="golden-xmas-memory-albums-v1",Kx=1,Bi="albums";let rr=null;function Hd(n,t=""){return t?`${t}::${n}`:n}function ao(){return"indexedDB"in window?rr||(rr=new Promise((n,t)=>{const e=indexedDB.open(qx,Kx);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(Bi)||i.createObjectStore(Bi,{keyPath:"key"})},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error||new Error("无法打开回忆相册存储")),e.onblocked=()=>t(new Error("回忆相册存储被占用"))}).catch(n=>{throw rr=null,n}),rr):Promise.reject(new Error("IndexedDB unavailable"))}async function Dc(n,t){const e=await ao();return new Promise((i,s)=>{const r=e.transaction(Bi,n),a=r.objectStore(Bi);let o=null;const l=t(a);l&&(l.onsuccess=()=>o=l.result),r.oncomplete=()=>i(o),r.onerror=()=>s(r.error||new Error("回忆相册存储失败")),r.onabort=()=>s(r.error||new Error("回忆相册存储被中止"))})}async function fu(n,t=""){if(!Ri.includes(n))return null;const e=Hd(n,t);try{const i=await Dc("readonly",s=>s.get(e));return!i||i.key!==e?null:{...i,key:n}}catch(i){return console.warn("[xmas] memory album read failed",n,i),null}}async function jx(n,t,e=""){if(!Ri.includes(n))return!1;const i=Hd(n,e);try{return await Dc("readwrite",s=>s.put({...t,key:i,...e?{scope:e,baseKey:n}:{},updatedAt:Date.now()})),!0}catch(s){return console.warn("[xmas] memory album save failed",n,s),!1}}async function In(n=""){try{const t=await Dc("readonly",i=>i.getAll()),e={};for(const i of t||[])if(i)if(n){if(i.scope!==n)continue;const s=i.baseKey||String(i.key||"").slice(n.length+2);Ri.includes(s)&&(e[s]={...i,key:s})}else!i.scope&&Ri.includes(i.key)&&(e[i.key]=i);return e}catch(t){return console.warn("[xmas] memory albums read failed",t),{}}}async function Zx(n=[]){const t=Array.isArray(n)&&n.length?new Set(n.filter(i=>Ri.includes(i))):null;if(t&&!t.size)return;const e=await ao();await new Promise((i,s)=>{const r=e.transaction(Bi,"readwrite"),o=r.objectStore(Bi).openCursor();o.onsuccess=()=>{const l=o.result;if(!l)return;const c=l.value;c&&!c.scope&&(!t||t.has(c.key))&&l.delete(),l.continue()},r.oncomplete=()=>i(),r.onerror=()=>s(r.error||new Error("无法清除本机相册记录")),r.onabort=()=>s(r.error||new Error("清除本机相册记录被中止"))})}async function Wd(n){const t=Object.entries(n||{}).filter(([i,s])=>Ri.includes(i)&&s&&Array.isArray(s.photos)),e=await ao();await new Promise((i,s)=>{const r=e.transaction(Bi,"readwrite"),a=r.objectStore(Bi),o=a.openCursor();o.onsuccess=()=>{const l=o.result;if(l){l.value&&!l.value.scope&&l.delete(),l.continue();return}for(const[c,h]of t){const{scope:d,...u}=h;a.put({...u,key:c,updatedAt:Date.now()})}},r.oncomplete=()=>i(),r.onerror=()=>s(r.error||new Error("无法恢复相册备份")),r.onabort=()=>s(r.error||new Error("恢复相册备份被中止"))})}const Jx="golden-xmas-memory-archives-v1",Ha="archives";let ar=null;function Qx(){return"indexedDB"in window?ar||(ar=new Promise((n,t)=>{const e=indexedDB.open(Jx,1);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(Ha)||i.createObjectStore(Ha,{keyPath:"id"})},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error||new Error("无法打开回忆备份存储")),e.onblocked=()=>t(new Error("回忆备份存储被占用"))}).catch(n=>{throw ar=null,n}),ar):Promise.reject(new Error("IndexedDB unavailable"))}async function oo(n,t){const e=await Qx();return new Promise((i,s)=>{const r=e.transaction(Ha,n),a=r.objectStore(Ha);let o=null;const l=t(a);l&&(l.onsuccess=()=>o=l.result),r.oncomplete=()=>i(o),r.onerror=()=>s(r.error||new Error("回忆备份存储失败")),r.onabort=()=>s(r.error||new Error("回忆备份存储被中止"))})}function Xd(n){const t=n?.albums&&typeof n.albums=="object"?n.albums:{},e=Object.keys(t),i=e.reduce((s,r)=>s+(Array.isArray(t[r]?.photos)?t[r].photos.length:0),0);return{id:n.id,createdAt:n.createdAt||0,albumCount:e.length,photoCount:i}}async function pu(n=null){const t=n||await In(),e={};for(const[r,a]of Object.entries(t))if(Ri.includes(r)&&a&&Array.isArray(a.photos)){const{scope:o,...l}=a;e[r]=l}if(!Object.keys(e).length)return null;const s={id:`memory-archive-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,createdAt:Date.now(),albums:e};return await oo("readwrite",r=>r.put(s)),Xd(s)}async function mu(){try{return(await oo("readonly",t=>t.getAll())||[]).filter(t=>t&&t.id&&t.albums).map(Xd).sort((t,e)=>e.createdAt-t.createdAt)}catch(n){return console.warn("[xmas] memory archives read failed",n),[]}}async function tb(n){if(!n)return null;const t=await oo("readonly",e=>e.get(n));return t&&t.albums?t:null}async function eb(n){n&&await oo("readwrite",t=>t.delete(n))}async function ib(n){if(!n)return;const t=await ao();await new Promise((e,i)=>{const s=t.transaction(Bi,"readwrite"),a=s.objectStore(Bi).openCursor();a.onsuccess=()=>{const o=a.result;o&&(o.value?.scope===n&&o.delete(),o.continue())},s.oncomplete=()=>e(),s.onerror=()=>i(s.error||new Error("无法清除访客回忆相册修改")),s.onabort=()=>i(s.error||new Error("清除访客回忆相册修改被中止"))})}const $d=512,Yd=384,qd=.84,Kd=.78;let hn=null,tc=!1,nb=1;const Bs=new Map;function jd(){return!tc&&typeof Worker<"u"&&typeof OffscreenCanvas<"u"}function sb(n){for(const t of Bs.values())window.clearTimeout(t.timer),t.reject(n);Bs.clear()}function rb(){if(hn||!jd())return hn;try{hn=new Worker(new URL(""+new URL("image-worker-Dl6MuNfZ.js",import.meta.url).href,import.meta.url),{type:"module"})}catch{return tc=!0,null}return hn.onmessage=n=>{const t=n.data||{},e=Bs.get(t.id);e&&(Bs.delete(t.id),window.clearTimeout(e.timer),t.ok?e.resolve({displayImage:t.displayImage,shareImage:t.shareImage}):e.reject(new Error(t.error||"图片处理失败")))},hn.onerror=()=>{tc=!0,hn?.terminate?.(),hn=null,sb(new Error("图片处理线程不可用"))},hn}function ab(n){return new Promise((t,e)=>{const i=rb();if(!i){e(new Error("图片处理线程不可用"));return}const s=nb++,r=window.setTimeout(()=>{Bs.delete(s),e(new Error("图片处理超时"))},45e3);Bs.set(s,{resolve:t,reject:e,timer:r}),i.postMessage({id:s,file:n,displaySize:$d,shareSize:Yd,displayQuality:qd,shareQuality:Kd})})}function ob(n,t){const e=Math.max(1,n.width||n.naturalWidth||1),i=Math.max(1,n.height||n.naturalHeight||1),s=Math.min(t/e,t/i);return{width:Math.max(1,Math.round(e*s)),height:Math.max(1,Math.round(i*s))}}function lb(n,t){return new Promise((e,i)=>{if(n.convertToBlob){n.convertToBlob({type:"image/jpeg",quality:t}).then(s=>{const r=new FileReader;r.onload=()=>e(String(r.result)),r.onerror=()=>i(r.error||new Error("图片编码失败")),r.readAsDataURL(s)}).catch(i);return}e(n.toDataURL("image/jpeg",t))})}async function gu(n,t,e,i){const{width:s,height:r}=ob(n,t),a=document.createElement("canvas");a.width=s,a.height=r;const o=a.getContext("2d");if(!o)throw new Error("图片处理画布不可用");return o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(n,0,0,s,r),lb(a,e)}async function cb(n){let t,e=()=>{};if(typeof createImageBitmap=="function")t=await createImageBitmap(n,{imageOrientation:"from-image"}),e=()=>t.close?.();else{const i=URL.createObjectURL(n);t=await new Promise((s,r)=>{const a=new Image;a.onload=()=>s(a),a.onerror=()=>r(new Error("图片读取失败")),a.src=i}),e=()=>URL.revokeObjectURL(i)}try{const i=await gu(t,$d,qd,!1),s=await gu(t,Yd,Kd,!1);return{displayImage:i,shareImage:s}}finally{e()}}async function fa(n){if(!n||!n.type?.startsWith("image/"))throw new Error("不是图片文件");if(jd())try{return await ab(n)}catch(t){console.warn("[xmas] image worker fallback",t)}return cb(n)}const Ie=(n,t,e)=>Math.max(t,Math.min(e,n)),tl=(n,t,e,i)=>gd.damp(n,t,e,i),pa=()=>new Promise(n=>window.requestAnimationFrame(n)),Tr=1.3,Zd=100,Jd=50,Qd=150,He=Tr*Zd/100,Ca=Tr*Jd/100,Pa=Tr*Qd/100,fr=2;function Xi(n,t){const e=Ie(Number(n)||He,Ca,Pa);return t!==fr&&Math.abs(e-1)<.001?He:e}function or(n){return new Promise((t,e)=>{const i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("图片读取失败")),i.src=n})}function We(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function hb(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,31);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.16,"rgba(255,255,255,.95)"),e.addColorStop(.5,"rgba(255,255,255,.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const i=new Pe(n);return i.colorSpace=ne,i}function ub(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,62);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.16,"rgba(255,255,255,1)"),e.addColorStop(.36,"rgba(255,255,255,.72)"),e.addColorStop(.62,"rgba(255,255,255,.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const i=new Pe(n);return i.colorSpace=ne,i}function db(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");t.translate(64,64);const e=t.createRadialGradient(0,0,0,0,0,28);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.22,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-64,-64,128,128),t.globalCompositeOperation="lighter";const i=(r,a,o,l)=>{t.save(),t.rotate(r);const c=t.createLinearGradient(0,0,a,0);c.addColorStop(0,`rgba(255,255,255,${o})`),c.addColorStop(.25,`rgba(255,255,255,${o*.45})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.moveTo(0,-l),t.lineTo(a,0),t.lineTo(0,l),t.closePath(),t.fill(),t.restore()};i(0,58,.95,1.1),i(Math.PI,58,.95,1.1),i(Math.PI*.5,58,.95,1.1),i(Math.PI*1.5,58,.95,1.1),i(Math.PI*.25,33,.32,.55),i(Math.PI*.75,33,.32,.55),i(Math.PI*1.25,33,.32,.55),i(Math.PI*1.75,33,.32,.55);const s=new Pe(n);return s.colorSpace=ne,s}function tf(n,t,e,i,s,r){const a=t.width||t.videoWidth||1,o=t.height||t.videoHeight||1,l=Math.max(s/a,r/o),c=s/l,h=r/l,d=(a-c)*.5,u=(o-h)*.5;n.drawImage(t,d,u,c,h,e,i,s,r)}function Ra(n){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d"),i=We(9107+n*733),s=[{top:"#0a152b",bottom:"#6f6070",sun:"#ffe4af",hill:"#111827",hill2:"#1e2934"},{top:"#061a2a",bottom:"#1d4453",sun:"#c9f8ee",hill:"#08151b",hill2:"#112a2d"},{top:"#2a1011",bottom:"#7d4d3a",sun:"#ffd2a0",hill:"#170e10",hill2:"#2b1a17"},{top:"#121427",bottom:"#4a4664",sun:"#f5e7d2",hill:"#0b0d16",hill2:"#202137"},{top:"#0d1b16",bottom:"#3e5c4b",sun:"#d8f0c5",hill:"#07100c",hill2:"#15251c"},{top:"#1b1022",bottom:"#5c3c62",sun:"#ffd9c2",hill:"#100914",hill2:"#25172e"}],r=s[n%s.length],a=e.createLinearGradient(0,0,0,512);a.addColorStop(0,r.top),a.addColorStop(.6,r.bottom),a.addColorStop(1,r.hill),e.fillStyle=a,e.fillRect(0,0,512,512);const o=120+i()*280,l=105+i()*80,c=e.createRadialGradient(o,l,2,o,l,112+i()*40);c.addColorStop(0,"rgba(255,255,240,.98)"),c.addColorStop(.04,r.sun),c.addColorStop(.24,"rgba(255,226,180,.2)"),c.addColorStop(1,"rgba(255,200,130,0)"),e.fillStyle=c,e.fillRect(0,0,512,512),e.fillStyle="rgba(255,250,235,.8)",e.beginPath(),e.arc(o,l,12+i()*8,0,Math.PI*2),e.fill();for(let f=0;f<58;f++){const b=i()*512,_=i()*310,E=.3+i()*1.5;e.fillStyle=`rgba(255,248,226,${.12+i()*.52})`,e.beginPath(),e.arc(b,_,E,0,Math.PI*2),e.fill()}if(n%3===0){e.strokeStyle="rgba(255,234,190,.16)",e.lineWidth=2,e.beginPath();for(let f=0;f<=512;f+=5){const b=150+Math.sin(f*.014+n)*17+Math.sin(f*.032)*6;f===0?e.moveTo(f,b):e.lineTo(f,b)}e.stroke()}const h=(f,b,_,E)=>{e.fillStyle=_,e.beginPath(),e.moveTo(0,512);for(let C=0;C<=512;C+=6){const w=f+Math.sin(C*.011+E)*b+Math.sin(C*.027+E*1.9)*b*.34;e.lineTo(C,w)}e.lineTo(512,512),e.closePath(),e.fill()};h(312+i()*38,34+i()*24,r.hill2,1.4+n),h(382+i()*42,30+i()*18,r.hill,3.1+n*1.2);const d=n%2===0;if(d){const f=e.createLinearGradient(0,390,0,512);f.addColorStop(0,"rgba(203,220,232,.28)"),f.addColorStop(1,"rgba(232,243,250,.08)"),e.fillStyle=f,e.beginPath(),e.ellipse(256,480,340,100,0,0,Math.PI*2),e.fill()}const u=(f,b,_,E,C)=>{e.fillStyle=E,e.globalAlpha=C;for(let w=0;w<3;w++){const A=w/3,I=_*(.28-A*.055),V=b-_*A*.42;e.beginPath(),e.moveTo(f,V-_*.45),e.lineTo(f-I,V+_*.08),e.lineTo(f+I,V+_*.08),e.closePath(),e.fill()}e.globalAlpha=1};if(d){const f=3+Math.floor(i()*5);for(let b=0;b<f;b++){const _=20+i()*472,E=410+i()*60;u(_,E,80+i()*120,"rgba(5,12,14,.9)",.85+i()*.15)}}if(n%4===0){const f=306+i()*80,b=395+i()*25;e.fillStyle="#17100d",e.fillRect(f-32,b-38,64,43),e.beginPath(),e.moveTo(f-42,b-38),e.lineTo(f,b-66),e.lineTo(f+42,b-38),e.closePath(),e.fill(),e.fillStyle="rgba(255,203,114,.8)",e.shadowColor="rgba(255,187,89,.8)",e.shadowBlur=14,e.fillRect(f-19,b-26,11,13),e.fillRect(f+8,b-26,11,13),e.shadowBlur=0}const m=20+Math.floor(i()*22);for(let f=0;f<m;f++){const b=i()*512,_=280+i()*210,E=1+i()*4;e.fillStyle=`rgba(255,210,135,${.08+i()*.28})`,e.beginPath(),e.arc(b,_,E,0,Math.PI*2),e.fill()}const g=e.createRadialGradient(256,248,100,256,256,360);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(.72,"rgba(0,0,0,.08)"),g.addColorStop(1,"rgba(0,0,0,.55)"),e.fillStyle=g,e.fillRect(0,0,512,512);const v=document.createElement("canvas");v.width=v.height=512;const p=v.getContext("2d");return p.filter="brightness(1.4) contrast(1.08) saturate(1.2)",p.drawImage(t,0,0),v}function fb(n,t){const i=document.createElement("canvas");i.width=i.height=64;const s=i.getContext("2d");s.filter="brightness(1.65) contrast(1.15) saturate(1.25)",tf(s,n,0,0,64,64),s.filter="none";const r=s.getImageData(0,0,64,64).data,a=[],o=[],l=We(7211);for(let h=0;h<64;h++)for(let d=0;d<64;d++){const u=(d+.5)/64,m=(h+.5)/64,g=(u-.5)*2*t,v=(.5-m)*2*t;if(g*g+v*v>t*t)continue;const p=(h*64+d)*4;if(r[p+3]<10)continue;const b=r[p]/255,_=r[p+1]/255,E=r[p+2]/255,C=b*.299+_*.587+E*.114;if(C<.028&&l()<.45)continue;const w=1.35+C*.32+l()*.18;a.push(g+(l()-.5)*t*.035,v+(l()-.5)*t*.035,(l()-.5)*t*.1),o.push(b*w,_*w,E*w)}const c=new ee;return c.setAttribute("position",new ue(a,3)),c.setAttribute("color",new ue(o,3)),c}let ma=null;function pb(n=512){if(ma&&ma.width===n)return ma;const t=document.createElement("canvas");t.width=t.height=n;const e=t.getContext("2d"),i=We(3317),s=n/512,r=Math.round(6800*s*s);for(let a=0;a<r;a++){const o=i()*n,l=i()*n,c=(1.1+Math.pow(i(),1.4)*2.6)*s;e.fillStyle=`rgba(255,255,255,${.5+i()*.5})`,e.beginPath(),e.arc(o,l,Math.max(.3,c),0,Math.PI*2),e.fill()}return ma=t,t}function mb(n){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=512/2,r=222,a=We(1883),o=new Q(n?.main||"#ffd27a"),l=new Q(n?.light||"#ffe9b8");for(let h=0;h<210;h++){const d=h/210*Math.PI*2+(a()-.5)*.08,u=r+(a()-.5)*13,m=s+Math.cos(d)*u,g=s+Math.sin(d)*u,v=a()<.7?l:o,p=.3+a()*.65,f=.9+a()*2.2;i.shadowColor=`rgba(255,226,164,${p*.55})`,i.shadowBlur=3.5,i.fillStyle=`rgba(${Math.round(v.r*255)},${Math.round(v.g*255)},${Math.round(v.b*255)},${p})`,i.beginPath(),i.arc(m,g,f,0,Math.PI*2),i.fill()}i.shadowBlur=0;for(let h=0;h<44;h++){const d=a()*Math.PI*2,u=r+18+a()*42,m=s+Math.cos(d)*u,g=s+Math.sin(d)*u;i.fillStyle=`rgba(255,242,210,${.1+a()*.42})`,i.beginPath(),i.arc(m,g,.5+a()*1.6,0,Math.PI*2),i.fill()}const c=new Pe(e);return c.colorSpace=ne,c.anisotropy=4,c}function gb(n){const i=document.createElement("canvas");i.width=i.height=256;const s=i.getContext("2d"),r=256/2,a=202*.5;s.save(),s.beginPath(),s.arc(r,r,a,0,Math.PI*2),s.clip(),s.filter="brightness(1.8) contrast(1.12) saturate(1.18)",tf(s,n,r-a,r-a,a*2,a*2),s.filter="none";const o=s.createRadialGradient(r-58*.5,r-76*.5,24*.5,r,r,a*1.05);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.62,"rgba(0,0,0,0.03)"),o.addColorStop(1,"rgba(0,0,0,0.38)"),s.fillStyle=o,s.fillRect(0,0,256,256),s.globalCompositeOperation="destination-out";const l=We(6417),c=Math.round(760*.5*.5);for(let u=0;u<c;u++){const m=l()*Math.PI*2,g=Math.sqrt(l())*a,v=r+Math.cos(m)*g,p=r+Math.sin(m)*g;s.fillStyle=`rgba(0,0,0,${.18+l()*.42})`,s.beginPath(),s.arc(v,p,(.6+l()*1.6)*.5,0,Math.PI*2),s.fill()}const h=s.createRadialGradient(r,r,a*.72,r,r,a);h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.78,"rgba(0,0,0,0.82)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.restore(),s.globalCompositeOperation="destination-in",s.fillStyle=h,s.fillRect(0,0,256,256),s.globalCompositeOperation="destination-in",s.drawImage(pb(256),0,0),s.globalCompositeOperation="source-over";const d=new Pe(i);return d.colorSpace=ne,d.anisotropy=4,d}function vb(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.translate(128,128);const e=t.createRadialGradient(0,0,0,0,0,92);e.addColorStop(0,"rgba(255,255,255,.92)"),e.addColorStop(.12,"rgba(255,255,255,.48)"),e.addColorStop(.42,"rgba(255,255,255,.1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-128,-128,256,256);const i=(r,a,o,l)=>{t.save(),t.rotate(r);const c=t.createLinearGradient(0,0,a,0);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.35,`rgba(255,255,255,${l*.62})`),c.addColorStop(.76,`rgba(255,255,255,${l*.16})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.moveTo(0,-o),t.lineTo(a,0),t.lineTo(0,o),t.closePath(),t.fill(),t.restore()};i(0,118,6.2,.96),i(Math.PI,118,6.2,.96),i(Math.PI*.5,118,6.2,.96),i(Math.PI*1.5,118,6.2,.96),i(Math.PI*.25,58,3.2,.5),i(Math.PI*.75,58,3.2,.5),i(Math.PI*1.25,58,3.2,.5),i(Math.PI*1.75,58,3.2,.5);const s=new Pe(n);return s.colorSpace=ne,s}function yb(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.translate(128,128);const e=t.createRadialGradient(0,0,0,0,0,94);e.addColorStop(0,"rgba(255,255,255,.85)"),e.addColorStop(.3,"rgba(255,255,255,.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-128,-128,256,256);const i=(a,o,l,c)=>{t.save(),t.rotate(a);const h=t.createLinearGradient(0,-o,0,o);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.28,`rgba(255,255,255,${c*.55})`),h.addColorStop(.5,`rgba(255,255,255,${c})`),h.addColorStop(.72,`rgba(255,255,255,${c*.55})`),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.beginPath(),t.moveTo(0,-o),t.lineTo(l,0),t.lineTo(0,o),t.lineTo(-l,0),t.closePath(),t.fill(),t.restore()};i(0,108,15,.96),i(Math.PI*.25,58,7,.42);const s=t.createRadialGradient(0,0,0,0,0,26);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.4,"rgba(255,255,255,.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(-32,-32,64,64);const r=new Pe(n);return r.colorSpace=ne,r}function xb(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.translate(128,128);const e=t.createRadialGradient(0,0,0,0,0,90);e.addColorStop(0,"rgba(255,255,255,.78)"),e.addColorStop(.38,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-128,-128,256,256),t.globalCompositeOperation="lighter";for(let s=0;s<6;s++){t.save(),t.rotate(s/6*Math.PI*2);const r=t.createLinearGradient(0,0,0,-105);r.addColorStop(0,"rgba(255,255,255,.95)"),r.addColorStop(.42,"rgba(255,255,255,.38)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.beginPath(),t.moveTo(0,0),t.lineTo(4.2,-18),t.lineTo(0,-105),t.lineTo(-4.2,-18),t.closePath(),t.fill(),t.restore()}const i=new Pe(n);return i.colorSpace=ne,i}function bb(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.translate(128,128);const e=t.createRadialGradient(0,0,0,0,0,92);e.addColorStop(0,"rgba(255,255,255,.82)"),e.addColorStop(.35,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-128,-128,256,256),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++){t.save(),t.rotate(s/8*Math.PI*2);const r=s%2===0?108:57,a=s%2===0?3.4:1.7,o=t.createLinearGradient(0,0,0,-r);o.addColorStop(0,"rgba(255,255,255,.95)"),o.addColorStop(.45,"rgba(255,255,255,.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.moveTo(0,0),t.lineTo(a,-14),t.lineTo(0,-r),t.lineTo(-a,-14),t.closePath(),t.fill(),t.restore()}const i=new Pe(n);return i.colorSpace=ne,i}function ec(n){const e=Math.max(1,n.width||n.naturalWidth||1),i=Math.max(1,n.height||n.naturalHeight||1),s=Math.min(512/e,512/i),r=Math.max(1,Math.round(e*s)),a=Math.max(1,Math.round(i*s)),o=document.createElement("canvas");o.width=r,o.height=a;const l=o.getContext("2d");return l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(n,0,0,r,a),o.toDataURL("image/jpeg",.84)}async function vu(n,{albumIndex:t=null,templateCache:e=null}={}){const i=[];for(const s of(Array.isArray(n)?n:[]).slice(0,Vd)){if(!s)continue;let r=typeof s.displayImage=="string"?s.displayImage:"";if(!r.startsWith("data:image/")&&Number.isInteger(s.defaultTemplate)&&s.defaultTemplate>=0&&s.defaultTemplate<10&&Number.isInteger(t)){const o=`${t}:${s.defaultTemplate}`;e&&!e.has(o)&&e.set(o,ec(Ra(t*10+s.defaultTemplate))),r=e?.get(o)||""}if(!r.startsWith("data:image/"))continue;const a=s.meta&&typeof s.meta=="object"?s.meta:{};i.push({displayImage:r,label:typeof s.label=="string"?s.label.slice(0,20):"回忆",isUser:!!s.isUser,meta:{description:String(a.description||"").slice(0,15),place:String(a.place||"").slice(0,30),time:String(a.time||"").slice(0,40)},orbRadius:Ie(Number(s.orbRadius)||18,6,80),baseX:Number.isFinite(s.baseX)?s.baseX:null,baseY:Number.isFinite(s.baseY)?s.baseY:null,baseZ:Number.isFinite(s.baseZ)?s.baseZ:null,phase:Number.isFinite(s.phase)?s.phase:null,floatSpeed:Number.isFinite(s.floatSpeed)?s.floatSpeed:null})}return i}async function _b(n){if(!n)return null;if(n.version===2&&n.albums&&typeof n.albums=="object"){const e={},i=new Map;for(const s of ws){const r=n.albums[s.key],a=Xi(r?.orbSize,n.sizeVersion);if(r&&!r.default&&Array.isArray(r.photos)){const o=await vu(r.photos,{albumIndex:Rn(s.key).index,templateCache:i});if(o.length){e[s.key]={default:!1,orbSize:a,photos:o};continue}}e[s.key]={default:!0,orbSize:r?.default?a:He}}return{version:2,sizeVersion:n.sizeVersion,albums:e}}const t=await vu(n.photos);return t.length?{version:2,sizeVersion:n.sizeVersion,legacy:!0,orbSize:Xi(n.orbSize,n.sizeVersion),photos:t}:null}function ef(n,t,e){let i="";for(let s=0;s<e;s++){const r=n.getUint8(t+s);if(r===0)break;i+=String.fromCharCode(r)}return i}function el(n,t,e,i){const s=t+e;if(!Number.isFinite(s)||s<0||s+2>n.byteLength)return null;const r=n.getUint16(s,i);if(r>512)return null;const a=new Map;for(let o=0;o<r;o++){const l=s+2+o*12;if(l+12>n.byteLength)break;a.set(n.getUint16(l,i),l)}return a}function Uc(n,t,e,i){if(e===void 0||e+12>n.byteLength)return null;const s=n.getUint16(e+2,i),r=n.getUint32(e+4,i),o={1:1,2:1,3:2,4:4,5:8,7:1,9:4,10:8}[s];if(!o)return null;const l=o*r;if(!Number.isFinite(l)||l<=0||l>4e6)return null;const c=l<=4?e+8:t+n.getUint32(e+8,i);return c<0||c+l>n.byteLength?null:{type:s,count:r,offset:c}}function An(n,t,e,i,s){const r=e?.get(i),a=Uc(n,t,r,s);return!a||a.type!==2?"":ef(n,a.offset,a.count).trim()}function yu(n,t,e,i,s){const r=e?.get(i),a=Uc(n,t,r,s);return a?a.type===4&&a.count>=1?n.getUint32(a.offset,s):a.type===3&&a.count>=1?n.getUint16(a.offset,s):a.type===9&&a.count>=1?n.getInt32(a.offset,s):null:null}function xu(n,t,e,i,s){const r=e?.get(i),a=Uc(n,t,r,s);if(!a||a.type!==5)return[];const o=[];for(let l=0;l<a.count;l++){const c=n.getUint32(a.offset+l*8,s),h=n.getUint32(a.offset+l*8+4,s);o.push(h?c/h:0)}return o}function Mb(n){const t=/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2})/.exec(String(n||"").trim());return t?`${t[1]}-${t[2]}-${t[3]}T${t[4]}:${t[5]}`:""}function bu(n,t){if(!Array.isArray(n)||n.length<3)return null;const e=n[0]+n[1]/60+n[2]/3600;return Number.isFinite(e)?t==="S"||t==="W"?-e:e:null}async function il(n){const t={time:"",place:""};if(!(/jpe?g/i.test(n?.type||"")||/\.jpe?g$/i.test(n?.name||"")))return t;let i;try{i=await n.arrayBuffer()}catch{return t}if(!i||i.byteLength<20)return t;const s=new DataView(i);if(s.getUint16(0,!1)!==65496)return t;let r=2,a=-1;for(;r+4<=s.byteLength;){if(s.getUint8(r)!==255){r++;continue}let p=s.getUint8(r+1);for(r+=2;p===255&&r<s.byteLength;)p=s.getUint8(r),r++;if(p===216||p===217||p===1||p>=208&&p<=215)continue;if(r+2>s.byteLength)break;const f=s.getUint16(r,!1);if(f<2||r+f>s.byteLength)break;if(p===225){const b=r+2;if(f>=8&&ef(s,b,6)==="Exif"){a=b+6;break}}if(p===218)break;r+=f}if(a<0||a+8>s.byteLength)return t;const o=s.getUint16(a,!1);if(o!==18761&&o!==19789)return t;const l=o===18761;if(s.getUint16(a+2,l)!==42)return t;const c=s.getUint32(a+4,l),h=el(s,a,c,l);if(!h)return t;const d=yu(s,a,h,34665,l),u=d?el(s,a,d,l):null,m=[];u&&(m.push(An(s,a,u,36867,l)),m.push(An(s,a,u,36868,l))),m.push(An(s,a,h,36867,l)),m.push(An(s,a,h,36868,l)),m.push(An(s,a,h,306,l));for(const p of m){const f=Mb(p);if(f){t.time=f;break}}const g=yu(s,a,h,34853,l),v=g?el(s,a,g,l):null;if(v){const p=An(s,a,v,1,l).toUpperCase(),f=An(s,a,v,3,l).toUpperCase(),b=bu(xu(s,a,v,2,l),p),_=bu(xu(s,a,v,4,l),f);b!==null&&_!==null&&(t.place=`GPS ${Math.abs(b).toFixed(5)}°${b>=0?"N":"S"}, ${Math.abs(_).toFixed(5)}°${_>=0?"E":"W"}`)}return t}class Sb{constructor(t,e={}){this.canvas=t,this.theme=e.theme||{main:"#ffd27a",light:"#ffe9b8",star:"#ffe9a0"},this.onClose=e.onClose||(()=>{}),this.onError=e.onError||(()=>{}),this.onNotice=e.onNotice||(()=>{}),this.readOnly=!!e.readOnly,this.sharedSnapshot=e.snapshot||null,this.onBeforeResetDefault=typeof e.onBeforeResetDefault=="function"?e.onBeforeResetDefault:null,this.storageScope=typeof e.storageScope=="string"?e.storageScope:"",this.mobile=window.matchMedia("(max-width: 760px)").matches,this.overlay=document.getElementById("memory"),this.addBtn=document.getElementById("memoryAdd"),this.fileInput=document.getElementById("memoryFile"),this.addPhotoBtn=document.getElementById("memoryAddPhoto"),this.addFileInput=document.getElementById("memoryAddFile"),this.albumNameEl=document.getElementById("memoryAlbumName"),this.albumCountEl=document.getElementById("memoryAlbumCount"),this.albumLoadingEl=document.getElementById("memoryAlbumLoading"),this.closeBtn=document.getElementById("memoryClose"),this.burstEl=document.getElementById("memoryBurst"),this.importEl=document.getElementById("memoryImport"),this.importTitleEl=document.getElementById("memoryImportTitle"),this.importCloseBtn=document.getElementById("memoryImportClose"),this.importPickBtn=document.getElementById("memoryImportPick"),this.importPreview=document.getElementById("memoryImportPreview"),this.importTimeInput=document.getElementById("memoryImportTime"),this.importPlaceInput=document.getElementById("memoryImportPlace"),this.importDescInput=document.getElementById("memoryImportDesc"),this.importCountEl=document.getElementById("memoryImportCount"),this.importAddBtn=document.getElementById("memoryImportAdd"),this.importExifEl=document.getElementById("memoryImportExif"),this.galleryGrid=document.getElementById("memoryGalleryGrid"),this.galleryCountEl=document.getElementById("memoryGalleryCount"),this.selectedLabel=document.getElementById("memorySelectedLabel"),this.tabGallery=document.getElementById("memoryTabGallery"),this.tabEdit=document.getElementById("memoryTabEdit"),this.tabGalleryCount=document.getElementById("memoryTabGalleryCount"),this.galleryPage=document.getElementById("memoryGalleryPage"),this.editPage=document.getElementById("memoryEditPage"),this.settingsScroll=document.getElementById("memorySettingsScroll"),this.editBackBtn=document.getElementById("memoryEditBack"),this.orbSizeInput=document.getElementById("memoryOrbSize"),this.orbSizeValue=document.getElementById("memoryOrbSizeValue"),this.deleteConfirmEl=document.getElementById("memoryDeleteConfirm"),this.deleteTitleEl=document.getElementById("memoryDeleteTitle"),this.deleteNameEl=document.getElementById("memoryDeleteName"),this.deleteCancelBtn=document.getElementById("memoryDeleteCancel"),this.deleteConfirmBtn=document.getElementById("memoryDeleteConfirmBtn"),this.batchToggleBtn=document.getElementById("memoryBatchToggle"),this.resetDefaultBtn=document.getElementById("memoryResetDefault"),this.batchBar=document.getElementById("memoryBatchBar"),this.batchCountEl=document.getElementById("memoryBatchCount"),this.batchSelectAllBtn=document.getElementById("memoryBatchSelectAll"),this.batchClearBtn=document.getElementById("memoryBatchClear"),this.batchReplaceBtn=document.getElementById("memoryBatchReplace"),this.batchEditBtn=document.getElementById("memoryBatchEdit"),this.batchDeleteBtn=document.getElementById("memoryBatchDelete"),this.batchDoneBtn=document.getElementById("memoryBatchDone"),this.batchFileInput=document.getElementById("memoryBatchFile"),this.batchEditEl=document.getElementById("memoryBatchEditDialog"),this.batchEditCount=document.getElementById("memoryBatchEditCount"),this.batchTimeEnable=document.getElementById("memoryBatchTimeEnable"),this.batchTimeInput=document.getElementById("memoryBatchTimeInput"),this.batchPlaceEnable=document.getElementById("memoryBatchPlaceEnable"),this.batchPlaceInput=document.getElementById("memoryBatchPlaceInput"),this.batchDescEnable=document.getElementById("memoryBatchDescEnable"),this.batchDescInput=document.getElementById("memoryBatchDescInput"),this.batchEditCloseBtn=document.getElementById("memoryBatchEditClose"),this.batchEditCancelBtn=document.getElementById("memoryBatchEditCancel"),this.batchEditApplyBtn=document.getElementById("memoryBatchEditApply"),this.resetDialogEl=document.getElementById("memoryResetDialog"),this.resetCurrentNameEl=document.getElementById("memoryResetCurrentName"),this.resetArchiveInfoEl=document.getElementById("memoryResetArchiveInfo"),this.resetRestoreBtn=document.getElementById("memoryRestoreArchive"),this.resetCancelBtn=document.getElementById("memoryResetCancel"),this.resetApplyBtn=document.getElementById("memoryResetApply"),this.photoViewer=document.getElementById("memoryPhotoViewer"),this.photoCloseBtn=document.getElementById("memoryPhotoClose"),this.photoImage=document.getElementById("memoryPhotoImage"),this.photoDesc=document.getElementById("memoryPhotoDesc"),this.photoTime=document.getElementById("memoryPhotoTime"),this.photoPlace=document.getElementById("memoryPhotoPlace"),this.importOpen=!1,this.photoOpen=!1,this.importPage="gallery",this.pendingFile=null,this.pendingImageUrl="",this.pendingProcessPromise=null,this.exifRequestId=0,this.addPhotoBusy=!1,this.activePhoto=null,this.selectedOrb=null,this.galleryItems=[],this.gesturePhotoIndex=0,this.orbSizeScale=He,this.pendingDeleteIndex=-1,this.pendingDeleteBatch=!1,this.deleteConfirmOpen=!1,this.batchSelecting=!1,this.batchSelected=new Set,this.batchAnchorIndex=-1,this.batchBusy=!1,this.batchProgress=null,this.batchEditOpen=!1,this.resetDialogOpen=!1,this.pendingResetScope="all",this.raycaster=new Fd,this.pointerNdc=new Rt,this.hitMeshes=[],this.initialized=!1,this.opened=!1,this.closing=!1,this.reveal=0,this.openTime=0,this.raf=0,this.lastTime=0,this.pointers=new Map,this.dragging=!1,this.pinchDistance=0,this.down=null,this.pan={x:0,y:0},this.panTarget={x:0,y:0},this.zoom=1,this.zoomTarget=1,this.photos=[],this.orbs=[],this.slots=[],this.slotIndex=0,this.orbitAxisZ=-650,this.defaultPhotoCount=$x,this.maxPhotos=Vd,this.photoTemplates=null,this.albumKey="",this.albumLoaded=!1,this.albumLoading=!1,this.albumModified=!1,this.albumPreviewVisible=!1,this.albumLoadingNotice=!1,this.albumLoadingNoticeTimer=0,this.prewarmed=!1,this.prewarmMaterials=[],this.albumLoadToken=0,this.albumSaveTimer=0,this.albumSaveChain=Promise.resolve(),this.bindUI(),this.bindControls()}bindUI(){this.addBtn?.addEventListener("click",e=>{e.stopPropagation(),this.openImport()}),this.closeBtn?.addEventListener("click",e=>{e.stopPropagation(),this.close()}),this.importCloseBtn?.addEventListener("click",e=>{e.stopPropagation(),this.closeImport()}),this.importPickBtn?.addEventListener("click",e=>{e.stopPropagation(),this.fileInput?.click()}),this.fileInput?.addEventListener("change",()=>{const e=(this.fileInput.files||[])[0];!e||!e.type.startsWith("image/")||this.setPendingFile(e)}),this.importDescInput?.addEventListener("input",()=>{const e=this.importDescInput.value.slice(0,15);this.importDescInput.value!==e&&(this.importDescInput.value=e),this.importCountEl&&(this.importCountEl.textContent=`${e.length} / 15`)}),this.importAddBtn?.addEventListener("click",e=>{e.stopPropagation(),this.commitImport()}),this.photoCloseBtn?.addEventListener("click",e=>{e.stopPropagation(),this.closePhoto()}),this.tabGallery?.addEventListener("click",e=>{e.stopPropagation(),this.setImportPage("gallery")}),this.tabEdit?.addEventListener("click",e=>{e.stopPropagation(),this.setImportPage("edit")}),this.editBackBtn?.addEventListener("click",e=>{e.stopPropagation(),this.setImportPage("gallery")}),this.orbSizeInput?.addEventListener("input",()=>{if(this.readOnly)return;if(!this.albumLoaded||this.albumLoading){this.syncOrbSizeUI();return}const e=Math.max(Jd,Math.min(Qd,Number(this.orbSizeInput.value)||Zd));this.orbSizeScale=e/100*Tr,this.orbSizeValue&&(this.orbSizeValue.textContent=`${e}%`),this.markAlbumModified()}),this.addPhotoBtn?.addEventListener("click",e=>{if(e.stopPropagation(),!(this.readOnly||this.addPhotoBusy||this.batchBusy||!this.albumLoaded)){if(this.orbs.length>=this.maxPhotos){this.onError(`每个相册最多保存 ${this.maxPhotos} 张回忆`);return}this.addFileInput&&(this.addFileInput.value=""),this.addFileInput?.click()}});const t=e=>{const i=[...e||[]].filter(s=>s&&s.type?.startsWith("image/"));i.length&&(i.length===1?this.addPhotoFromFile(i[0]):this.addPhotosFromFiles(i))};for(const e of["dragenter","dragover"])this.addPhotoBtn?.addEventListener(e,i=>{i.preventDefault(),i.stopPropagation(),!(this.readOnly||this.addPhotoBusy||this.batchBusy||!this.albumLoaded)&&this.addPhotoBtn.classList.add("is-dragover")});this.addPhotoBtn?.addEventListener("dragleave",e=>{this.addPhotoBtn.contains(e.relatedTarget)||this.addPhotoBtn.classList.remove("is-dragover")}),this.addPhotoBtn?.addEventListener("drop",e=>{e.preventDefault(),e.stopPropagation(),this.addPhotoBtn.classList.remove("is-dragover"),!(this.readOnly||this.addPhotoBusy||this.batchBusy||!this.albumLoaded)&&t(e.dataTransfer?.files)}),this.addFileInput?.addEventListener("change",()=>{const e=[...this.addFileInput.files||[]];this.addFileInput&&(this.addFileInput.value=""),t(e)}),this.batchToggleBtn?.addEventListener("click",e=>{e.stopPropagation(),this.batchSelecting?this.exitBatchMode():this.enterBatchMode()}),this.resetDefaultBtn?.addEventListener("click",e=>{e.stopPropagation(),this.openResetDialog()}),this.batchSelectAllBtn?.addEventListener("click",e=>{e.stopPropagation(),!this.batchBusy&&(this.batchSelected=new Set(this.orbs),this.batchAnchorIndex=this.orbs.length-1,this.syncBatchSelectionUI())}),this.batchClearBtn?.addEventListener("click",e=>{e.stopPropagation(),!this.batchBusy&&(this.batchSelected.clear(),this.batchAnchorIndex=-1,this.syncBatchSelectionUI())}),this.batchReplaceBtn?.addEventListener("click",e=>{e.stopPropagation(),!(this.batchBusy||this.addPhotoBusy||!this.batchSelected.size)&&(this.batchFileInput&&(this.batchFileInput.value=""),this.batchFileInput?.click())}),this.batchFileInput?.addEventListener("change",()=>{const e=[...this.batchFileInput.files||[]];this.batchFileInput&&(this.batchFileInput.value=""),this.replaceSelectedFromFiles(e)}),this.batchEditBtn?.addEventListener("click",e=>{e.stopPropagation(),this.openBatchEdit()}),this.batchDeleteBtn?.addEventListener("click",e=>{e.stopPropagation(),this.askDeleteSelected()}),this.batchDoneBtn?.addEventListener("click",e=>{e.stopPropagation(),!this.batchBusy&&this.exitBatchMode()});for(const[e,i]of[[this.batchTimeEnable,this.batchTimeInput],[this.batchPlaceEnable,this.batchPlaceInput],[this.batchDescEnable,this.batchDescInput]])e?.addEventListener("change",()=>{i&&(i.disabled=!e.checked),e.checked&&i?.focus?.()});this.batchEditCloseBtn?.addEventListener("click",e=>{e.stopPropagation(),this.closeBatchEdit()}),this.batchEditCancelBtn?.addEventListener("click",e=>{e.stopPropagation(),this.closeBatchEdit()}),this.batchEditApplyBtn?.addEventListener("click",e=>{e.stopPropagation(),this.applyBatchEdit()}),this.batchEditEl?.addEventListener("click",e=>{e.target===this.batchEditEl&&this.closeBatchEdit()}),this.resetCancelBtn?.addEventListener("click",e=>{e.stopPropagation(),this.closeResetDialog()}),this.resetApplyBtn?.addEventListener("click",e=>{e.stopPropagation(),this.resetAlbumsToDefault()}),this.resetRestoreBtn?.addEventListener("click",e=>{e.stopPropagation(),this.restoreLatestArchive()}),this.resetDialogEl?.addEventListener("click",e=>{e.target===this.resetDialogEl&&this.closeResetDialog()}),this.deleteCancelBtn?.addEventListener("click",e=>{e.stopPropagation(),this.closeDeleteConfirm()}),this.deleteConfirmBtn?.addEventListener("click",e=>{e.stopPropagation(),this.confirmDeleteOrb()}),this.photoViewer?.addEventListener("click",e=>{e.target===this.photoViewer&&this.closePhoto()}),this.importEl?.addEventListener("click",e=>{e.target===this.importEl&&this.closeImport()}),window.addEventListener("keydown",e=>{if(!this.opened)return;const i=e.target?.tagName||"";if(this.batchSelecting&&!this.batchEditOpen&&!this.resetDialogOpen&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="a"&&!["INPUT","TEXTAREA"].includes(i)){e.preventDefault(),this.batchSelected=new Set(this.orbs),this.batchAnchorIndex=this.orbs.length-1,this.syncBatchSelectionUI();return}e.key==="Escape"&&(e.preventDefault(),this.photoOpen?this.closePhoto():this.deleteConfirmOpen?this.closeDeleteConfirm():this.batchEditOpen?this.closeBatchEdit():this.resetDialogOpen?this.closeResetDialog():this.batchSelecting?this.exitBatchMode():this.importOpen?this.closeImport():this.close())}),window.addEventListener("resize",()=>{this.initialized&&this.resize()}),window.addEventListener("pagehide",()=>{this.readOnly||this.flushAlbumSave()})}defaultMemoryMeta(t){const e=["把这一刻藏进星光","那年冬天的第一场雪","愿所有美好如期而至","温柔的人间烟火","和喜欢的人一起","听雪落下的声音","把愿望挂在树上","回家的路有灯","圣诞快乐，平平安安","一树星光，一屋暖意","留住今晚的月色","岁岁常欢愉"],i=["哈尔滨 · 中央大街","家里的圣诞树旁","北海道 · 小樽","北京 · 胡同小院","上海 · 梧桐区","芬兰 · 罗瓦涅米","窗边的暖灯下","外婆家的客厅","雪后的松林","远方的小镇","冬夜的街角","温暖的壁炉旁"],s=["2025-12-24T20:18","2025-12-24T18:40","2025-12-25T09:12","2025-12-23T21:05","2024-12-24T19:36","2025-12-20T16:28","2025-12-24T23:10","2025-12-18T20:45","2025-12-25T11:02","2024-12-25T22:16","2025-12-21T18:58","2025-12-24T17:20"],r=t%e.length;return{description:e[r],place:i[r],time:s[r]}}formatMetaTime(t){if(!t)return"";const[e,i]=String(t).split("T");return`${e.replace(/-/g,".")}${i?` ${i}`:""}`}getBatchSelectedOrbs(){return this.orbs.filter(t=>this.batchSelected.has(t))}updateBatchUI(){const t=this.batchSelected.size,e=this.batchBusy||this.addPhotoBusy;this.batchBar&&(this.batchBar.hidden=!this.batchSelecting),this.batchCountEl&&(this.batchCountEl.textContent=`已选 ${t} 张`),this.batchToggleBtn&&(this.batchToggleBtn.textContent=this.batchSelecting?"退出批量":"☑ 批量选择",this.batchToggleBtn.setAttribute("aria-pressed",String(this.batchSelecting)),this.batchToggleBtn.disabled=this.readOnly||!this.albumLoaded||!!this.albumLoading||e),this.resetDefaultBtn&&(this.resetDefaultBtn.hidden=!!this.storageScope,this.resetDefaultBtn.disabled=this.readOnly||!this.albumLoaded||!!this.albumLoading||e),this.batchSelectAllBtn&&(this.batchSelectAllBtn.disabled=e||!this.albumLoaded||t>=this.orbs.length),this.batchClearBtn&&(this.batchClearBtn.disabled=e||t===0),this.batchReplaceBtn&&(this.batchReplaceBtn.disabled=e||t===0,this.batchReplaceBtn.textContent=this.batchProgress?.type==="replace"?`正在替换 ${this.batchProgress.current} / ${this.batchProgress.total}…`:"批量替换照片"),this.batchEditBtn&&(this.batchEditBtn.disabled=e||t===0),this.batchDeleteBtn&&(this.batchDeleteBtn.disabled=e||t===0||t>=this.orbs.length),this.batchDoneBtn&&(this.batchDoneBtn.disabled=!!this.batchBusy),this.galleryGrid&&this.galleryGrid.classList.toggle("is-batch-selecting",this.batchSelecting)}syncBatchSelectionUI(){this.galleryItems.forEach((t,e)=>{const i=this.orbs[e],s=this.batchSelecting&&this.batchSelected.has(i);t.classList.toggle("batch-selected",s),this.batchSelecting?t.setAttribute("aria-pressed",String(s)):t.removeAttribute("aria-pressed")}),this.updateBatchUI()}enterBatchMode(){this.readOnly||!this.albumLoaded||this.batchBusy||this.addPhotoBusy||(this.closeDeleteConfirm(),this.closeResetDialog(),this.importPage!=="gallery"&&this.setImportPage("gallery"),this.batchSelecting=!0,this.batchSelected.clear(),this.batchAnchorIndex=-1,this.syncBatchSelectionUI())}exitBatchMode(){this.batchSelecting=!1,this.batchSelected.clear(),this.batchAnchorIndex=-1,this.galleryItems.forEach(t=>{t.classList.remove("batch-selected"),t.removeAttribute("aria-pressed")}),this.updateBatchUI()}openBatchEdit(){if(this.readOnly||this.batchBusy||this.addPhotoBusy||!this.albumLoaded)return;const t=this.getBatchSelectedOrbs();if(!t.length)return;this.closeDeleteConfirm();const e=i=>{const s=new Set(t.map(r=>r.meta?.[i]||""));return s.size===1?[...s][0]:""};this.batchTimeInput&&(this.batchTimeInput.value=e("time")),this.batchPlaceInput&&(this.batchPlaceInput.value=e("place")),this.batchDescInput&&(this.batchDescInput.value=e("description"));for(const[i,s]of[[this.batchTimeEnable,this.batchTimeInput],[this.batchPlaceEnable,this.batchPlaceInput],[this.batchDescEnable,this.batchDescInput]])i&&(i.checked=!1),s&&(s.disabled=!0);this.batchEditCount&&(this.batchEditCount.textContent=`已选 ${t.length} 张 · 勾选字段后统一覆盖`),this.batchEditApplyBtn&&(this.batchEditApplyBtn.textContent=`应用到 ${t.length} 张照片`),this.batchEditOpen=!0,this.batchEditEl?.classList.add("open"),this.batchEditEl?.setAttribute("aria-hidden","false"),window.setTimeout(()=>this.batchTimeEnable?.focus(),120)}closeBatchEdit(){this.batchEditOpen&&(this.batchEditOpen=!1,this.batchEditEl?.classList.remove("open"),this.batchEditEl?.setAttribute("aria-hidden","true"))}applyBatchEdit(){if(this.readOnly||this.batchBusy)return;const t=this.getBatchSelectedOrbs();if(!t.length)return;const e=!!this.batchTimeEnable?.checked,i=!!this.batchPlaceEnable?.checked,s=!!this.batchDescEnable?.checked;if(!e&&!i&&!s){this.onError("请先勾选要修改的字段");return}const r=e?this.batchTimeInput?.value||"":null,a=i?(this.batchPlaceInput?.value||"").trim().slice(0,30):null,o=s?(this.batchDescInput?.value||"").trim().slice(0,15):null;let l=0;for(const c of t){if(!this.orbs.includes(c))continue;const h={...c.meta||{}};r!==null&&(h.time=r),a!==null&&(h.place=a),o!==null&&(h.description=o),this.applyOrbMeta(c,h),l+=1}l&&(this.closeBatchEdit(),this.exitBatchMode(),this.flushAlbumSave(),this.onNotice(`已更新 ${l} 张照片的信息`))}async addPhotosFromFiles(t){if(this.readOnly||this.addPhotoBusy||this.batchBusy||!this.albumLoaded)return;const e=[...t||[]].filter(c=>c&&c.type?.startsWith("image/"));if(!e.length){this.onError("请选择图片文件");return}const i=this.maxPhotos-this.orbs.length;if(i<=0){this.onError(`每个相册最多保存 ${this.maxPhotos} 张回忆`);return}const s=e.slice(0,i),r=e.length-s.length,a=this.albumKey;this.addPhotoBusy=!0,this.batchProgress={type:"add",current:0,total:s.length},this.updateAlbumUI();let o=0,l=0;try{for(let c=0;c<s.length;c++){this.batchProgress={type:"add",current:c+1,total:s.length},this.updateAlbumUI();const h=s[c];try{const d=il(h).catch(()=>({})),u=await fa(h);if(!u?.displayImage)throw new Error("图片处理失败");if(this.albumKey!==a||!this.albumLoaded)break;const m=await or(u.displayImage),g=await d;if(this.albumKey!==a||!this.albumLoaded)break;const v=We(7101+this.photos.length*431),p=this.mobile?10.725+v()*5.3625:16.0875+v()*7.5075,f=this.createPhotoAssets(m,p,u.displayImage);f.unique=!0,f.displayImage=u.displayImage,f.shareImage=u.shareImage;const b=this.addPhotoFromAssets(f,"我的照片",{description:"",place:g.place?String(g.place).slice(0,30):"",time:g.time||""});if(!b)throw new Error("相册已满");b.isUser=!0,b.shareImage=u.shareImage,o+=1}catch(d){l+=1,console.warn("[xmas] batch photo add skipped",h?.name,d)}}o&&this.albumKey===a&&this.albumLoaded?(this.markAlbumModified(),await this.flushAlbumSave(),this.renderGallery(),this.orbs.length&&this.selectOrb(this.orbs.length-1),this.setImportPage("gallery"),this.onNotice(`已添加 ${o} 张照片${l?`，${l} 张处理失败`:""}${r?`，已达上限忽略 ${r} 张`:""}`),window.requestAnimationFrame(()=>{this.settingsScroll&&(this.settingsScroll.scrollTop=this.settingsScroll.scrollHeight)})):o||this.onError("照片处理失败，请检查图片后重试")}finally{this.addPhotoBusy=!1,this.batchProgress=null,this.updateAlbumUI()}}async replaceSelectedFromFiles(t){if(this.readOnly||this.batchBusy||this.addPhotoBusy||!this.albumLoaded)return;const e=this.getBatchSelectedOrbs();if(!e.length)return;const i=[...t||[]].filter(h=>h&&h.type?.startsWith("image/"));if(!i.length){this.onError("请选择图片文件");return}const s=i.slice(0,e.length),r=i.length-s.length,a=e.length-s.length,o=this.albumKey;this.batchBusy=!0,this.batchProgress={type:"replace",current:0,total:s.length},this.updateAlbumUI();let l=0,c=0;try{for(let h=0;h<s.length;h++){this.batchProgress={type:"replace",current:h+1,total:s.length},this.updateBatchUI();const d=e[h];try{const u=await fa(s[h]);if(!u?.displayImage)throw new Error("图片处理失败");if(this.albumKey!==o||!this.orbs.includes(d))break;const m=await or(u.displayImage);if(this.albumKey!==o||!this.orbs.includes(d))break;const g=this.createPhotoAssets(m,d.orbRadius,u.displayImage);g.unique=!0,g.displayImage=u.displayImage,g.shareImage=u.shareImage,this.applyOrbAssets(d,g,d.meta||{}),l+=1}catch(u){c+=1,console.warn("[xmas] batch photo replace skipped",s[h]?.name,u)}}l&&this.albumKey===o&&this.albumLoaded?(await this.flushAlbumSave(),this.exitBatchMode(),this.renderGallery(),this.onNotice(`已按选中顺序替换 ${l} 张照片${c?`，${c} 张失败`:""}${a?`，其余 ${a} 张保持原样`:""}${r?`，多出的 ${r} 张未使用`:""}`)):l||this.onError("照片处理失败，请更换图片后重试")}finally{this.batchBusy=!1,this.batchProgress=null,this.updateAlbumUI()}}async openResetDialog(){if(this.readOnly||this.storageScope||!this.albumLoaded||this.batchBusy)return;this.closeBatchEdit(),this.closeDeleteConfirm(),this.resetDialogOpen=!0,this.resetCurrentNameEl&&(this.resetCurrentNameEl.textContent=`${Rn(this.albumKey).name}相册`);const t=this.resetDialogEl?.querySelector('input[name="memoryResetScope"][value="all"]');t&&(t.checked=!0),this.resetApplyBtn&&(this.resetApplyBtn.disabled=!0,this.resetApplyBtn.textContent="检查中…"),this.resetArchiveInfoEl&&(this.resetArchiveInfoEl.hidden=!1,this.resetArchiveInfoEl.textContent="正在检查本机照片与备份…"),this.resetRestoreBtn&&(this.resetRestoreBtn.disabled=!1,this.resetRestoreBtn.hidden=!0),this.resetDialogEl?.classList.add("open"),this.resetDialogEl?.setAttribute("aria-hidden","false"),window.setTimeout(()=>this.resetCancelBtn?.focus(),120);try{await this.flushAlbumSave();const[e,i]=await Promise.all([In(),mu()]),s=Object.keys(e).length,r=i[0]||null;if(this.resetApplyBtn&&(this.resetApplyBtn.disabled=s===0,this.resetApplyBtn.textContent=s?"恢复默认":"已是默认"),this.resetArchiveInfoEl){const a=[];if(r){const o=new Date(r.createdAt),l=c=>String(c).padStart(2,"0");a.push(`本机备份：${r.albumCount} 个相册 · ${r.photoCount} 张照片（${l(o.getMonth()+1)}-${l(o.getDate())} ${l(o.getHours())}:${l(o.getMinutes())}）`)}s===0&&a.push("当前回忆星河已是默认状态"),this.resetArchiveInfoEl.hidden=!a.length,this.resetArchiveInfoEl.textContent=a.join(" · ")}this.resetRestoreBtn&&(this.resetRestoreBtn.hidden=!r,r&&(this.resetRestoreBtn.textContent=`恢复上次自定义（${r.photoCount} 张）`))}catch(e){console.warn("[xmas] reset dialog prepare failed",e),this.resetApplyBtn&&(this.resetApplyBtn.disabled=!0,this.resetApplyBtn.textContent="恢复默认"),this.resetArchiveInfoEl&&(this.resetArchiveInfoEl.hidden=!1,this.resetArchiveInfoEl.textContent="暂时无法读取本机照片与备份，请稍后再试")}}closeResetDialog(){this.resetDialogOpen&&(this.resetDialogOpen=!1,this.resetDialogEl?.classList.remove("open"),this.resetDialogEl?.setAttribute("aria-hidden","true"))}async reloadCurrentAlbumAfterStorageChange(){const t=this.albumKey;this.albumSaveTimer&&(window.clearTimeout(this.albumSaveTimer),this.albumSaveTimer=0),await this.albumSaveChain,this.albumModified=!1,this.closePhoto(),this.closeDeleteConfirm(),this.closeBatchEdit(),this.exitBatchMode(),this.disposeCurrentAlbum(),this.albumKey=t,await this.openAlbum(t),this.renderGallery(),this.orbs[0]&&this.selectOrb(0),this.setImportPage("gallery"),this.updateAlbumUI(),this.settingsScroll&&(this.settingsScroll.scrollTop=0)}async resetAlbumsToDefault(){if(this.readOnly||this.storageScope||!this.albumLoaded||this.batchBusy)return;const e=this.resetDialogEl?.querySelector('input[name="memoryResetScope"]:checked')?.value==="current"?"current":"all";this.resetApplyBtn&&(this.resetApplyBtn.disabled=!0,this.resetApplyBtn.textContent="正在备份…");try{await this.flushAlbumSave();const i=await In();if(!Object.keys(i).length){this.onNotice("当前回忆星河已是默认状态"),this.closeResetDialog();return}if(this.onBeforeResetDefault){this.resetApplyBtn&&(this.resetApplyBtn.textContent="正在保存当前版本…");try{await this.onBeforeResetDefault({scope:e,albumKey:this.albumKey})}catch(o){console.warn("[xmas] save version before reset failed",o),this.onError(o?.message||"当前版本未能保存，已取消恢复默认"),this.resetApplyBtn&&(this.resetApplyBtn.disabled=!1,this.resetApplyBtn.textContent="恢复默认");return}this.resetApplyBtn&&(this.resetApplyBtn.textContent="正在备份照片…")}const s=await pu(i),r=e==="current"?[this.albumKey]:[];await Zx(r);const a=Rn(this.albumKey).name;this.closeResetDialog(),await this.reloadCurrentAlbumAfterStorageChange(),this.onNotice(e==="all"?"已恢复全部默认回忆星河 · 旧版已存入「版本」与原照片备份":`已恢复「${a}相册」默认回忆 · 旧版已存入「版本」与原照片备份`)}catch(i){console.warn("[xmas] reset memory defaults failed",i),this.onError("恢复默认失败，请稍后重试"),this.resetApplyBtn&&(this.resetApplyBtn.disabled=!1,this.resetApplyBtn.textContent="恢复默认")}}async restoreLatestArchive(){if(!(this.readOnly||this.storageScope||this.batchBusy)){this.resetRestoreBtn&&(this.resetRestoreBtn.disabled=!0,this.resetRestoreBtn.textContent="正在恢复…");try{await this.flushAlbumSave();const t=await mu();if(!t.length){this.onNotice("没有可恢复的本机备份"),this.closeResetDialog();return}const e=t[0],i=await tb(e.id);if(!i)throw new Error("备份不存在");const s=await In();Object.keys(s).length&&await pu(s),await Wd(i.albums),await eb(e.id),this.closeResetDialog(),await this.reloadCurrentAlbumAfterStorageChange(),this.onNotice("已恢复上次自定义照片 · 当前状态也已备份，可再次切换")}catch(t){console.warn("[xmas] restore memory archive failed",t),this.onError("恢复上次自定义失败，请稍后重试"),this.resetRestoreBtn&&(this.resetRestoreBtn.disabled=!1,this.resetRestoreBtn.textContent="恢复上次自定义")}}}openImport(){if(this.readOnly||!this.opened)return;this.photoOpen&&this.closePhoto(),this.closeBatchEdit(),this.closeResetDialog(),this.exitBatchMode(),this.importOpen=!0,this.importTitleEl&&(this.importTitleEl.textContent=`${Rn(this.albumKey).name} · 回忆星河`),document.body.classList.add("memory-import-open"),this.importEl?.classList.add("open"),this.importEl?.setAttribute("aria-hidden","false"),this.renderGallery();let t=0;if(this.selectedOrb&&this.orbs.includes(this.selectedOrb))t=this.selectedOrb.index;else{const e=this.orbs.findIndex(i=>!i.isUser);t=e>=0?e:0}this.selectOrb(t),this.setImportPage("gallery")}setImportPage(t){if(this.closeDeleteConfirm(),this.closeBatchEdit(),this.closeResetDialog(),t!=="gallery"&&this.batchSelecting&&this.exitBatchMode(),t==="edit"&&!this.selectedOrb){const e=this.orbs.findIndex(i=>!i.isUser);this.selectOrb(e>=0?e:0)}if(this.importPage=t,this.importEl&&(this.importEl.dataset.page=t),this.tabGallery){const e=t==="gallery";this.tabGallery.classList.toggle("active",e),this.tabGallery.setAttribute("aria-selected",String(e))}if(this.tabEdit){const e=t==="edit";this.tabEdit.classList.toggle("active",e),this.tabEdit.setAttribute("aria-selected",String(e))}this.galleryPage&&(this.galleryPage.classList.toggle("active",t==="gallery"),this.galleryPage.setAttribute("aria-hidden",String(t!=="gallery"))),this.editPage&&(this.editPage.classList.toggle("active",t==="edit"),this.editPage.setAttribute("aria-hidden",String(t!=="edit"))),this.settingsScroll&&(this.settingsScroll.scrollTop=0)}updateAlbumUI(){const t=Rn(this.albumKey);this.albumNameEl&&(this.albumNameEl.textContent=t.label);const e=!!this.albumLoading&&!this.albumPreviewVisible&&this.albumLoadingNotice;if(this.albumCountEl&&(this.albumCountEl.textContent=this.albumLoaded||this.albumPreviewVisible?`${this.orbs.length} / ${this.maxPhotos} 枚`:"正在展开相册…"),this.albumLoadingEl&&(this.albumLoadingEl.classList.toggle("show",e),this.albumLoadingEl.setAttribute("aria-hidden",String(!e))),this.overlay?.classList.toggle("album-loading",e),this.galleryCountEl&&(this.galleryCountEl.textContent=`${this.orbs.length} / ${this.maxPhotos} 枚`),this.tabGalleryCount&&(this.tabGalleryCount.textContent=`${this.orbs.length}/${this.maxPhotos}`),this.addPhotoBtn){const i=this.orbs.length>=this.maxPhotos,s=this.readOnly||this.addPhotoBusy||this.batchBusy||!this.albumLoaded||i;this.addPhotoBtn.disabled=s,this.addPhotoBtn.classList.toggle("is-full",i);const r=this.addPhotoBtn.querySelector(".memory-add-photo-text");r&&(r.textContent=this.batchProgress?.type==="add"?`正在添加 ${this.batchProgress.current} / ${this.batchProgress.total} 张…`:this.addPhotoBusy?"正在处理照片…":i?`本相册已满 ${this.maxPhotos} 张`:"添加照片");const a=this.addPhotoBtn.querySelector(".memory-add-photo-hint");a&&(a.textContent=i?`${this.orbs.length} / ${this.maxPhotos}`:`可多选 · ${this.orbs.length} / ${this.maxPhotos}`)}this.addBtn&&(this.addBtn.disabled=!this.albumLoaded||!!this.albumLoading),this.selectedOrb&&(this.selectedOrb.index=this.orbs.indexOf(this.selectedOrb),this.selectedLabel&&(this.selectedLabel.textContent=`第 ${this.selectedOrb.index+1} 枚 / ${this.orbs.length}`)),this.updateBatchUI()}revealAlbumPreview(){this.albumPreviewVisible||(window.clearTimeout(this.albumLoadingNoticeTimer),this.albumLoadingNoticeTimer=0,this.albumLoadingNotice=!1,this.albumPreviewVisible=!0,this.updateAlbumUI())}renderGallery(){this.galleryGrid&&(this.galleryGrid.innerHTML="",this.galleryItems=[],this.batchSelected=new Set([...this.batchSelected].filter(t=>this.orbs.includes(t))),this.orbs.forEach((t,e)=>{const i=document.createElement("div");i.className="memory-gallery-item",i.setAttribute("role","button"),i.tabIndex=0,t.isUser&&i.classList.add("user-photo"),i.title=t.meta?.description||`第 ${e+1} 枚回忆`;const s=document.createElement("img");s.src=t.displayImage,s.alt=t.meta?.description||`第 ${e+1} 枚回忆`,t.isUser&&i.style.setProperty("--photo-bg",`url("${t.displayImage}")`);const r=document.createElement("span");r.className="memory-gallery-status";const a=document.createElement("span");if(a.className="memory-gallery-check",a.setAttribute("aria-hidden","true"),a.textContent="✓",i.append(s,r,a),this.orbs.length>1){const c=document.createElement("button");c.type="button",c.className="memory-gallery-delete",c.textContent="×",c.title="删除这颗回忆",c.setAttribute("aria-label",`删除第 ${e+1} 枚回忆`),c.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),this.askDeleteOrb(e)}),i.append(c)}const o=()=>{this.selectOrb(e),this.setImportPage("edit")},l=(c=!1)=>{if(this.batchSelecting){if(c&&this.batchAnchorIndex>=0){const h=Math.min(this.batchAnchorIndex,e),d=Math.max(this.batchAnchorIndex,e);for(let u=h;u<=d;u++)this.orbs[u]&&this.batchSelected.add(this.orbs[u])}else this.batchSelected.has(t)?(this.batchSelected.delete(t),this.batchAnchorIndex=e):(this.batchSelected.add(t),this.batchAnchorIndex=e);this.syncBatchSelectionUI();return}o()};i.addEventListener("click",c=>{c.stopPropagation(),l(c.shiftKey)}),i.addEventListener("keydown",c=>{c.target===i&&(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),l())}),this.galleryGrid.append(i),this.galleryItems.push(i)}),this.updateAlbumUI(),this.syncBatchSelectionUI())}askDeleteOrb(t){if(this.orbs.length<=1)return;const e=this.orbs[t];e&&(this.pendingDeleteBatch=!1,this.pendingDeleteIndex=t,this.deleteConfirmOpen=!0,this.deleteTitleEl&&(this.deleteTitleEl.textContent=this.storageScope?"从我的本机版本删除这颗回忆？":"删除这颗回忆？"),this.deleteNameEl&&(this.deleteNameEl.textContent=this.storageScope?`第 ${t+1} 枚 · ${e.meta?.description||"未命名回忆"} · 只改你的本机版本，原分享不变`:`第 ${t+1} 枚 · ${e.meta?.description||"未命名回忆"} · 删除后不可恢复`),this.deleteConfirmEl?.classList.add("open"),this.deleteConfirmEl?.setAttribute("aria-hidden","false"))}askDeleteSelected(){if(this.readOnly||this.batchBusy)return;const t=this.getBatchSelectedOrbs();if(t.length){if(this.orbs.length-t.length<1){this.onError("每个相册至少保留 1 颗回忆");return}this.closeDeleteConfirm(),this.pendingDeleteBatch=!0,this.pendingDeleteIndex=-1,this.deleteConfirmOpen=!0,this.deleteTitleEl&&(this.deleteTitleEl.textContent=`删除选中的 ${t.length} 张照片？`),this.deleteNameEl&&(this.deleteNameEl.textContent=this.storageScope?"只改你的本机版本，原分享不变 · 至少保留 1 颗回忆":"仅从当前相册移除 · 至少保留 1 颗回忆"),this.deleteConfirmEl?.classList.add("open"),this.deleteConfirmEl?.setAttribute("aria-hidden","false")}}closeDeleteConfirm(){this.pendingDeleteIndex=-1,this.pendingDeleteBatch=!1,this.deleteConfirmOpen=!1,this.deleteConfirmEl?.classList.remove("open"),this.deleteConfirmEl?.setAttribute("aria-hidden","true")}confirmDeleteOrb(){const t=this.pendingDeleteBatch,e=this.pendingDeleteIndex;if(this.closeDeleteConfirm(),t){this.deleteSelectedOrbs();return}this.deleteOrb(e)}deleteSelectedOrbs(){if(this.readOnly||this.batchBusy)return;const t=this.getBatchSelectedOrbs();if(!t.length)return;if(this.orbs.length-t.length<1){this.onError("每个相册至少保留 1 颗回忆");return}const e=new Set(t),i=[...this.orbs];for(const s of i)e.has(s)&&(this.orbsGroup.remove(s.group),s.uniqueAssets&&(s.coreMaterial?.map?.dispose(),s.coreMaterial?.dispose(),s.material?.dispose(),s.photo?.geometry?.dispose()));this.hitMeshes=this.hitMeshes.filter(s=>!e.has(s.userData.orb)),this.photos=this.photos.filter((s,r)=>!e.has(i[r])),this.orbs=i.filter(s=>!e.has(s)),this.orbs.forEach((s,r)=>{s.index=r}),this.selectedOrb&&e.has(this.selectedOrb)&&(this.selectedOrb=this.orbs[0]||null),this.selectedOrb&&(this.selectedOrb.index=this.orbs.indexOf(this.selectedOrb)),this.exitBatchMode(),this.renderGallery(),this.selectedOrb&&this.selectOrb(this.selectedOrb.index),this.setImportPage("gallery"),this.markAlbumModified(),this.flushAlbumSave(),this.onNotice(`已移除 ${t.length} 张照片`)}deleteOrb(t){if(this.readOnly||this.orbs.length<=1)return;const e=this.orbs[t];if(!e)return;const i=this.selectedOrb===e;this.orbsGroup.remove(e.group),this.hitMeshes=this.hitMeshes.filter(s=>s.userData.orb!==e),this.orbs.splice(t,1),this.photos.splice(t,1),this.orbs.forEach((s,r)=>{s.index=r}),e.uniqueAssets&&(e.coreMaterial?.map?.dispose(),e.coreMaterial?.dispose(),e.material?.dispose(),e.photo?.geometry?.dispose()),i&&(this.selectedOrb=this.orbs[Math.min(t,this.orbs.length-1)]||null),this.selectedOrb&&(this.selectedOrb.index=this.orbs.indexOf(this.selectedOrb)),this.renderGallery(),this.selectedOrb&&this.selectOrb(this.selectedOrb.index),this.setImportPage("gallery"),this.markAlbumModified()}selectOrb(t){const e=this.orbs[t];if(!e)return;this.closeDeleteConfirm(),this.exifRequestId++,this.setExifStatus(""),this.selectedOrb=e,this.releasePendingUrl(),this.pendingFile=null,this.pendingProcessPromise=null,this.fileInput&&(this.fileInput.value=""),this.galleryItems.forEach((s,r)=>s.classList.toggle("selected",r===t)),this.selectedLabel&&(this.selectedLabel.textContent=`第 ${t+1} 枚 / ${this.orbs.length}`);const i=e.meta||{};this.importTimeInput&&(this.importTimeInput.value=i.time||""),this.importPlaceInput&&(this.importPlaceInput.value=i.place||""),this.importDescInput&&(this.importDescInput.value=i.description||""),this.importCountEl&&(this.importCountEl.textContent=`${(i.description||"").length} / 15`),this.importPreview&&(this.importPreview.src=e.displayImage),this.importPickBtn?.classList.add("has-image"),this.importAddBtn&&(this.importAddBtn.disabled=!1,this.importAddBtn.textContent="保存这颗回忆")}setExifStatus(t,e=""){const i=this.importExifEl;if(i){if(!t){i.hidden=!0,i.textContent="",i.classList.remove("detected","manual");return}i.hidden=!1,i.textContent=t,i.classList.toggle("detected",e==="detected"),i.classList.toggle("manual",e==="manual")}}releasePendingUrl(){this.pendingImageUrl&&(URL.revokeObjectURL(this.pendingImageUrl),this.pendingImageUrl="")}setPendingFile(t){if(this.readOnly)return;this.releasePendingUrl(),this.exifRequestId++;const e=this.exifRequestId;this.pendingFile=t,this.pendingImageUrl=URL.createObjectURL(t),this.pendingProcessPromise=fa(t),this.pendingProcessPromise.catch(()=>{}),this.fileInput&&(this.fileInput.value=""),this.importPreview&&(this.importPreview.src=this.pendingImageUrl),this.importPickBtn?.classList.add("has-image"),this.importTimeInput&&(this.importTimeInput.value=""),this.importPlaceInput&&(this.importPlaceInput.value=""),this.setExifStatus("正在识别照片中的拍摄信息…"),this.importAddBtn&&(this.importAddBtn.disabled=!1,this.importAddBtn.textContent="替换并保存"),il(t).then(i=>{if(e!==this.exifRequestId||this.pendingFile!==t)return;const s=[];i.time&&this.importTimeInput&&(this.importTimeInput.value=i.time,s.push("拍摄时间")),i.place&&this.importPlaceInput&&(this.importPlaceInput.value=i.place.slice(0,30),s.push("拍摄地点")),s.length===2?this.setExifStatus("已自动读取拍摄时间与拍摄地点","detected"):s.length===1?this.setExifStatus(s[0]==="拍摄时间"?"已自动读取拍摄时间，请手动填写拍摄地点":"已自动读取拍摄地点，请手动填写拍摄时间","detected"):this.setExifStatus("未检测到拍摄信息，请手动填写拍摄时间和地点","manual")}).catch(()=>{e===this.exifRequestId&&this.setExifStatus("未能读取拍摄信息，请手动填写拍摄时间和地点","manual")}),window.requestAnimationFrame(()=>{this.importPreview?.scrollIntoView({block:"nearest",behavior:"smooth"})})}closeImport(){this.exifRequestId++,this.closeDeleteConfirm(),this.closeBatchEdit(),this.closeResetDialog(),this.exitBatchMode(),this.setExifStatus(""),this.importOpen=!1,document.body.classList.remove("memory-import-open"),this.importEl?.classList.remove("open"),this.importEl?.setAttribute("aria-hidden","true"),this.galleryGrid&&(this.galleryGrid.replaceChildren(),this.galleryItems=[]),this.releasePendingUrl(),this.pendingFile=null,this.pendingProcessPromise=null,this.fileInput&&(this.fileInput.value=""),this.importPreview&&this.importPreview.removeAttribute("src"),this.importPickBtn?.classList.remove("has-image"),this.importAddBtn&&(this.importAddBtn.disabled=!0,this.importAddBtn.textContent="保存这颗回忆")}normalizeMeta(t={}){return{description:String(t.description||"").trim().slice(0,15),place:String(t.place||"").trim().slice(0,30),time:String(t.time||"")}}applyOrbMeta(t,e){this.readOnly||(t.meta=this.normalizeMeta(e),this.photos[t.index]={label:t.label,...t.meta,displayImage:t.displayImage},this.updateGalleryItem(t),this.markAlbumModified())}applyOrbAssets(t,e,i){this.readOnly||(t.uniqueAssets&&(t.photo?.geometry?.dispose?.(),t.material?.dispose?.(),t.coreMaterial?.map?.dispose?.(),t.coreMaterial?.dispose?.()),t.core.material=e.coreMaterial,t.photo.geometry=e.photoGeometry,t.photo.material=e.photoMaterial,t.material=e.photoMaterial,t.coreMaterial=e.coreMaterial,t.displayImage=e.displayImage,t.shareImage=e.shareImage||null,t.uniqueAssets=e.unique===!0,t.label="我的照片",t.isUser=!0,t.meta=this.normalizeMeta(i),this.photos[t.index]={label:t.label,...t.meta,displayImage:t.displayImage},this.updateGalleryItem(t),this.reveal>0&&(e.photoMaterial.opacity=.58*this.reveal,e.coreMaterial.opacity=.96*Math.min(1,this.reveal*1.3)),this.markAlbumModified())}updateGalleryItem(t){const e=this.galleryItems[t.index];if(!e)return;e.classList.toggle("user-photo",!!t.isUser),t.isUser?e.style.setProperty("--photo-bg",`url("${t.displayImage}")`):e.style.removeProperty("--photo-bg"),e.title=t.meta?.description||`第 ${t.index+1} 枚回忆`;const i=e.querySelector("img");i&&(i.src=t.displayImage,i.alt=t.meta?.description||`第 ${t.index+1} 枚回忆`)}async commitImport(){if(this.readOnly)return;const t=this.selectedOrb;if(!t)return;const e=this.albumKey,i={description:(this.importDescInput?.value||"").trim().slice(0,15),place:(this.importPlaceInput?.value||"").trim().slice(0,30),time:this.importTimeInput?.value||""};if(!this.pendingFile||!this.pendingImageUrl){this.applyOrbMeta(t,i),this.closeImport();return}this.importAddBtn&&(this.importAddBtn.disabled=!0,this.importAddBtn.textContent="正在处理照片…");try{const s=await this.pendingProcessPromise;if(!s?.displayImage)throw new Error("图片处理失败");if(this.albumKey!==e||!this.orbs.includes(t))return;const r=await or(s.displayImage);if(this.albumKey!==e||!this.orbs.includes(t))return;const a=this.createPhotoAssets(r,t.orbRadius,s.displayImage);a.unique=!0,a.displayImage=s.displayImage,a.shareImage=s.shareImage,this.applyOrbAssets(t,a,i),this.closeImport()}catch(s){console.warn("[xmas] memory photo replace failed",s),this.importAddBtn&&(this.importAddBtn.disabled=!1,this.importAddBtn.textContent="替换并保存"),this.onError("照片处理失败，请更换照片后重试")}}async addPhotoFromFile(t){if(this.readOnly||this.addPhotoBusy||this.batchBusy||!this.albumLoaded)return;if(this.orbs.length>=this.maxPhotos){this.onError(`每个相册最多保存 ${this.maxPhotos} 张回忆`);return}this.addPhotoBusy=!0,this.updateAlbumUI();const e=this.albumKey;try{const i=il(t).catch(()=>({})),s=await fa(t);if(!s?.displayImage)throw new Error("图片处理失败");if(this.albumKey!==e||!this.albumLoaded)return;const r=await or(s.displayImage),a=await i;if(this.albumKey!==e||!this.albumLoaded)return;const o=We(7101+this.photos.length*431),l=this.mobile?10.725+o()*5.3625:16.0875+o()*7.5075,c=this.createPhotoAssets(r,l,s.displayImage);c.unique=!0,c.displayImage=s.displayImage,c.shareImage=s.shareImage;const h=this.addPhotoFromAssets(c,"我的照片",{description:"",place:a.place?String(a.place).slice(0,30):"",time:a.time||""});if(!h)throw new Error("相册已满");h.isUser=!0,h.shareImage=s.shareImage,this.addPhotoBusy=!1,this.renderGallery(),this.selectOrb(h.index),this.setImportPage("edit"),this.markAlbumModified(),this.onNotice("已添加一颗新的回忆，可继续填写时间、地点与描述")}catch(i){console.warn("[xmas] memory add photo failed",i),this.onError("添加照片失败，请换一张图片重试")}finally{this.addPhotoBusy=!1,this.updateAlbumUI()}}openPhoto(t){if(!t||!t.displayImage)return;this.photoOpen=!0,this.activePhoto=t;const e=this.photoImage?.closest?.(".memory-polaroid-image-wrap");e&&e.style.setProperty("--photo-bg",`url("${t.displayImage}")`),this.photoImage&&(this.photoImage.src=t.displayImage,this.photoImage.alt=t.meta?.description||"回忆照片");const i=t.meta||{};this.photoDesc&&(this.photoDesc.textContent=i.description?`“${i.description}”`:""),this.photoTime&&(this.photoTime.textContent=i.time?`拍摄于 ${this.formatMetaTime(i.time)}`:""),this.photoPlace&&(this.photoPlace.textContent=i.place?`拍摄地点 · ${i.place}`:""),this.photoViewer?.classList.add("open"),this.photoViewer?.setAttribute("aria-hidden","false")}closePhoto(){this.photoOpen=!1,this.activePhoto=null,this.photoViewer?.classList.remove("open"),this.photoViewer?.setAttribute("aria-hidden","true");const t=this.photoImage?.closest?.(".memory-polaroid-image-wrap");t&&t.style.removeProperty("--photo-bg"),this.photoImage&&this.photoImage.removeAttribute("src"),this.photoDesc&&(this.photoDesc.textContent=""),this.photoTime&&(this.photoTime.textContent=""),this.photoPlace&&(this.photoPlace.textContent="")}gesturePan(t,e){this.opened&&(this.panTarget.x=Ie(this.panTarget.x-t*1250,-520,520),this.panTarget.y=Ie(this.panTarget.y+e*1250,-330,330))}gestureZoom(t){this.opened&&(this.zoomTarget=Ie(1+(t-1)*2.2,.62,2))}gestureOpenNextPhoto(){if(!this.opened||this.importOpen||this.photoOpen||!this.orbs.length)return!1;const t=this.gesturePhotoIndex%this.orbs.length,e=this.orbs[t];return e?(this.gesturePhotoIndex=(t+1)%this.orbs.length,this.openPhoto(e),!0):!1}gestureClosePhoto(){this.photoOpen&&this.closePhoto()}gestureClose(){this.opened&&this.close()}pickPhoto(t,e){if(!this.hitMeshes.length)return null;const i=this.canvas.getBoundingClientRect();this.pointerNdc.set((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const s=this.raycaster.intersectObjects(this.hitMeshes,!1);return s.length?s[0].object.userData.orb:null}bindControls(){const t=this.canvas;t.addEventListener("pointerdown",i=>{if(!(i.button!==void 0&&i.button!==0)){if(t.setPointerCapture?.(i.pointerId),this.pointers.set(i.pointerId,{x:i.clientX,y:i.clientY}),this.pointers.size===1)this.dragging=!0,this.down={x:i.clientX,y:i.clientY,moved:0},this.overlay.classList.add("dragging");else if(this.pointers.size===2){this.dragging=!1;const s=[...this.pointers.values()];this.pinchDistance=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y),this.down=null}}}),t.addEventListener("pointermove",i=>{const s=this.pointers.get(i.pointerId);if(!s)return;const r=i.clientX-s.x,a=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,this.pointers.size===2){const o=[...this.pointers.values()],l=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y);this.pinchDistance>0&&(this.zoomTarget=Ie(this.zoomTarget*(l/this.pinchDistance),.62,2)),this.pinchDistance=l,this.panTarget.x=Ie(this.panTarget.x-r*.8/this.zoomTarget,-520,520),this.panTarget.y=Ie(this.panTarget.y+a*.8/this.zoomTarget,-330,330);return}this.dragging&&(this.down&&(this.down.moved+=Math.abs(r)+Math.abs(a)),this.panTarget.x=Ie(this.panTarget.x-r*.82/this.zoomTarget,-520,520),this.panTarget.y=Ie(this.panTarget.y+a*.82/this.zoomTarget,-330,330))});const e=i=>{if(this.pointers.has(i.pointerId))if(this.pointers.delete(i.pointerId),this.pointers.size===0){const s=this.down&&this.down.moved<6;if(this.dragging=!1,this.down=null,this.overlay.classList.remove("dragging"),s&&!this.importOpen&&!this.photoOpen){const r=this.pickPhoto(i.clientX,i.clientY);r&&this.openPhoto(r)}}else this.pointers.size===1&&(this.pinchDistance=0,this.dragging=!0)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("pointermove",i=>{if(this.pointers.size>0||this.importOpen||this.photoOpen)return;const s=this.pickPhoto(i.clientX,i.clientY);t.style.cursor=s?"zoom-in":"grab"}),t.addEventListener("wheel",i=>{i.preventDefault(),this.zoomTarget=Ie(this.zoomTarget*Math.exp(-i.deltaY*.0012),.62,2)},{passive:!1})}init(){if(this.initialized)return;this.initialized=!0;const t=new Ud({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,this.mobile?1.3:1.5)),t.setClearColor(131591,1),t.outputColorSpace=ne,t.toneMapping=io,t.toneMappingExposure=1.08,this.renderer=t,this.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.contextLost=!0,this.stop()}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.viewportWidth=0,this.viewportHeight=0,this.resize(),this.opened&&this.start()}),this.scene=new jl,this.camera=new ei(48,1,.1,4e3),this.camera.position.set(0,0,420),this.camera.lookAt(0,0,0),this.worldGroup=new ke,this.worldGroup.position.z=this.orbitAxisZ,this.worldContent=new ke,this.worldContent.position.z=-this.orbitAxisZ,this.worldGroup.add(this.worldContent),this.scene.add(this.worldGroup),this.composer=new kd(t),this.renderPass=new zd(this.scene,this.camera),this.bloomPass=new Kn(new Rt(window.innerWidth,window.innerHeight),this.mobile?.48:.58,.52,.34),this.outputPass=new Gd,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),this.starTexture=hb(),this.bigStarTexture=ub(),this.flareTexture=db(),this.heroFlareTexture=vb(),this.diamondStarTexture=yb(),this.sixPointStarTexture=xb(),this.eightPointStarTexture=bb(),this.createStars(),this.createOrbParticles(),this.setTheme(this.theme),this.resize()}prewarm(){if(this.initialized||this.prewarmed||this.opened||(this.init(),!this.composer))return!1;this.resize(),this.composer.render();try{const t=Ra(0),e=this.createPhotoAssets(t,18);e.unique=!0;const i=this.addPhotoFromAssets(e,"",{});i&&(i.group.position.set(0,0,0),i.group.scale.setScalar(1),i.material.opacity=1,i.coreMaterial.opacity=1,this.renderer.compile(this.scene,this.camera),this.composer.render(),this.orbsGroup.remove(i.group),this.prewarmMaterials=[i.material,i.coreMaterial],i.photo.geometry.dispose(),this.orbs=[],this.photos=[],this.hitMeshes=[],this.slots=[],this.slotIndex=0,this.composer.render())}catch(t){console.warn("[xmas] memory prewarm skipped",t)}return this.prewarmed=!0,!0}syncOrbSizeUI(){this.orbSizeScale=Ie(Number(this.orbSizeScale)||He,Ca,Pa);const t=Math.round(this.orbSizeScale/Tr*100);this.orbSizeInput&&(this.orbSizeInput.value=String(t)),this.orbSizeValue&&(this.orbSizeValue.textContent=`${t}%`)}isValidAlbumRecord(t,e){return!t||t.key!==e||!Array.isArray(t.photos)||t.photos.length<1||t.photos.length>this.maxPhotos?!1:t.photos.every(i=>i&&typeof i.displayImage=="string"&&i.displayImage.startsWith("data:image/"))}async buildDefaultAlbum(t,e=He,i=this.albumLoadToken){const r=Rn(t).index,a=10,o=this.mobile?12.87:19.305,l=We(9427+r*1777);this.orbSizeScale=Ie(Number(e)||He,Ca,Pa),this.syncOrbSizeUI(),this.photoTemplates=[],this.buildSlots(this.defaultPhotoCount);for(let c=0;c<a;c++){const h=o*(.82+l()*.32),d=this.createPhotoAssets(Ra(r*10+c),h);if(d.unique=!1,this.photoTemplates.push(d),this.addPhotoFromAssets(d,"回忆",this.defaultMemoryMeta(r*31+c)),c===0&&this.revealAlbumPreview(),this.updateAlbumUI(),i!==this.albumLoadToken||c<a-1&&(await pa(),i!==this.albumLoadToken))return!1}for(let c=a;c<this.defaultPhotoCount;c++)if(this.addPhotoFromAssets(this.photoTemplates[c%this.photoTemplates.length],"回忆",this.defaultMemoryMeta(r*31+c)),(c%5===4||c===this.defaultPhotoCount-1)&&(this.updateAlbumUI(),i!==this.albumLoadToken)||c<this.defaultPhotoCount-1&&c%5===4&&(await pa(),i!==this.albumLoadToken))return!1;return this.updateAlbumUI(),!0}async buildAlbumFromEntries(t,e,{orbSize:i=He,token:s=this.albumLoadToken}={}){this.orbSizeScale=Ie(Number(i)||He,Ca,Pa),this.syncOrbSizeUI(),this.buildSlots(e.length),this.photoTemplates=null;for(let r=0;r<e.length;r++){const a=e[r];let o=a.source;if(o||(o=await or(a.displayImage)),s!==this.albumLoadToken)return!1;const l=Ie(Number(a.orbRadius)||18,6,80),c=this.createPhotoAssets(o,l,a.displayImage);c.unique=!0,c.displayImage=a.displayImage,c.shareImage=a.shareImage||null;const h=this.addPhotoFromAssets(c,a.label||"回忆",a.meta||{});if(h&&(h.isUser=!!a.isUser,h.displayImage=a.displayImage,h.shareImage=a.shareImage||null,Number.isFinite(a.baseX)&&Number.isFinite(a.baseY)&&Number.isFinite(a.baseZ)&&(h.baseX=a.baseX,h.baseY=a.baseY,h.baseZ=a.baseZ,h.group.position.set(h.baseX,h.baseY,h.baseZ)),Number.isFinite(a.phase)&&(h.phase=a.phase),Number.isFinite(a.floatSpeed)&&(h.floatSpeed=a.floatSpeed),r===0&&this.revealAlbumPreview(),this.updateAlbumUI(),r%4===3&&(await pa(),s!==this.albumLoadToken)))return!1}return this.orbs.length&&this.revealAlbumPreview(),!0}async loadAlbumData(t){if(this.storageScope){const i=await fu(t,this.storageScope);if(i&&i.modified&&this.isValidAlbumRecord(i,t))return{default:!1,entries:i.photos,orbSize:Xi(i.orbSize,i.sizeVersion),modified:!0}}if(this.sharedSnapshot){if(this.sharedSnapshot.legacy)return{default:!1,entries:this.sharedSnapshot.photos,orbSize:this.sharedSnapshot.orbSize,modified:!1};const i=this.sharedSnapshot.albums?.[t];return i&&!i.default&&i.photos?.length?{default:!1,entries:i.photos,orbSize:Xi(i.orbSize,this.sharedSnapshot.sizeVersion),modified:!1}:{default:!0,orbSize:Xi(i?.orbSize??He,i?this.sharedSnapshot.sizeVersion:fr)}}const e=await fu(t);return e&&e.modified&&this.isValidAlbumRecord(e,t)?{default:!1,entries:e.photos,orbSize:Xi(e.orbSize,e.sizeVersion),modified:!0}:{default:!0,orbSize:e?Xi(e.orbSize,e.sizeVersion):He}}async openAlbum(t){if(this.albumLoaded&&this.albumKey===t&&this.orbs.length)return this.updateAlbumUI(),!0;await this.flushAlbumSave();const e=++this.albumLoadToken;if(this.albumKey=t,this.albumLoading=!0,this.albumLoaded=!1,this.albumModified=!1,this.albumPreviewVisible=!1,this.albumLoadingNotice=!1,window.clearTimeout(this.albumLoadingNoticeTimer),this.albumLoadingNoticeTimer=0,this.selectedOrb=null,this.updateAlbumUI(),await pa(),e!==this.albumLoadToken)return!1;const i=await this.loadAlbumData(t);if(e!==this.albumLoadToken)return!1;this.disposeCurrentAlbum(),this.albumKey=t,this.albumLoading=!0,this.albumLoadingNotice=!1,window.clearTimeout(this.albumLoadingNoticeTimer),this.albumLoadingNoticeTimer=window.setTimeout(()=>{this.albumLoadingNoticeTimer=0,this.albumLoading&&!this.albumPreviewVisible&&(this.albumLoadingNotice=!0,this.updateAlbumUI())},220);let s=!1;try{i.default?s=await this.buildDefaultAlbum(t,i.orbSize,e):s=await this.buildAlbumFromEntries(t,i.entries,{orbSize:i.orbSize,token:e})}catch(r){console.warn("[xmas] memory album restore failed",t,r)}if(e!==this.albumLoadToken)return!1;if(!s||!this.orbs.length){if(this.disposeCurrentAlbum(),this.albumKey=t,await this.buildDefaultAlbum(t,He,e),e!==this.albumLoadToken)return!1;this.albumModified=!1}else this.albumModified=!!i.modified&&!this.readOnly;return window.clearTimeout(this.albumLoadingNoticeTimer),this.albumLoadingNoticeTimer=0,this.albumLoadingNotice=!1,this.albumLoading=!1,this.albumLoaded=!0,this.albumPreviewVisible=!0,this.updateAlbumUI(),!0}disposeCurrentAlbum(){this.photoOpen&&this.closePhoto(),this.closeDeleteConfirm(),this.closeBatchEdit(),this.closeResetDialog(),this.exitBatchMode(),this.batchBusy=!1,this.batchProgress=null;const t=new Set,e=new Set,i=new Set;for(const s of this.orbs)s.photo?.geometry&&t.add(s.photo.geometry),s.material&&e.add(s.material),s.coreMaterial&&(e.add(s.coreMaterial),s.coreMaterial.map&&i.add(s.coreMaterial.map)),this.orbsGroup?.remove(s.group);for(const s of t)s.dispose?.();for(const s of e)s.dispose?.();for(const s of i)s.dispose?.();this.orbs=[],this.photos=[],this.hitMeshes=[],this.galleryItems=[],this.selectedOrb=null,this.photoTemplates=null,this.slots=[],this.slotIndex=0,this.albumLoaded=!1,this.albumPreviewVisible=!1,this.albumLoadingNotice=!1,window.clearTimeout(this.albumLoadingNoticeTimer),this.albumLoadingNoticeTimer=0,this.galleryGrid&&this.galleryGrid.replaceChildren()}serializeOrbPhoto(t,e=!1){const i={label:t.label||"回忆",isUser:!!t.isUser,meta:{...t.meta},orbRadius:t.orbRadius,baseX:t.baseX,baseY:t.baseY,baseZ:t.baseZ,phase:t.phase,floatSpeed:t.floatSpeed,displayImage:e&&t.shareImage||t.displayImage};return e||(i.shareImage=t.shareImage||null),i}serializeStoredPhotoForShare(t){return{label:t.label||"回忆",isUser:!!t.isUser,meta:{...t.meta||{}},orbRadius:t.orbRadius,baseX:t.baseX,baseY:t.baseY,baseZ:t.baseZ,phase:t.phase,floatSpeed:t.floatSpeed,displayImage:t.shareImage||t.displayImage}}buildCurrentAlbumRecord(){return{version:1,key:this.albumKey,modified:!0,orbSize:this.orbSizeScale,sizeVersion:fr,photos:this.orbs.map(t=>this.serializeOrbPhoto(t,!1)),updatedAt:Date.now()}}markAlbumModified(){this.readOnly||!this.albumKey||!this.albumLoaded||(this.albumModified=!0,this.scheduleAlbumSave())}scheduleAlbumSave(){this.readOnly||!this.albumKey||(window.clearTimeout(this.albumSaveTimer),this.albumSaveTimer=window.setTimeout(()=>{this.albumSaveTimer=0,this.flushAlbumSave()},260))}flushAlbumSave(){if(this.albumSaveTimer&&(window.clearTimeout(this.albumSaveTimer),this.albumSaveTimer=0),this.readOnly||!this.albumKey||!this.albumLoaded||!this.albumModified)return this.albumSaveChain;const t=this.albumKey,e=this.buildCurrentAlbumRecord();return this.albumSaveChain=this.albumSaveChain.then(async()=>{!await jx(t,e,this.storageScope)&&!this.readOnly&&this.onError("本地回忆相册保存失败，请检查浏览器存储空间")}).catch(i=>console.warn("[xmas] memory album save chain failed",i)),this.albumSaveChain}async exportSnapshot(){await this.flushAlbumSave();const t=await In(this.storageScope),e={},i=new Map,s=async a=>{if(i.has(a))return i.get(a);const o=Rn(a).index,l=new Map;for(let c=0;c<10;c++)l.set(ec(Ra(o*10+c)),c);return i.set(a,l),l},r=async(a,o)=>{if(!o.some(c=>!c.isUser))return o;const l=await s(a);return o.map(c=>{if(c.isUser)return c;const h=l.get(c.displayImage);if(!Number.isInteger(h))return c;const{displayImage:d,...u}=c;return{...u,defaultTemplate:h}})};for(const a of ws){const o=a.key;if(this.albumLoaded&&this.albumKey===o&&this.orbs.length){e[o]=this.albumModified?{default:!1,orbSize:this.orbSizeScale,photos:await r(o,this.orbs.map(c=>this.serializeOrbPhoto(c,!0)))}:{default:!0,orbSize:He};continue}const l=t[o];l&&l.modified&&this.isValidAlbumRecord(l,o)?e[o]={default:!1,orbSize:Xi(l.orbSize,l.sizeVersion),photos:await r(o,l.photos.map(c=>this.serializeStoredPhotoForShare(c)))}:e[o]={default:!0,orbSize:He}}return{version:2,sizeVersion:fr,defaultCount:this.defaultPhotoCount,maxPhotos:this.maxPhotos,albums:e}}async getTotalPhotoCount(){await this.flushAlbumSave();const t=await In(this.storageScope);let e=0;for(const i of ws)if(this.albumLoaded&&this.albumKey===i.key&&this.orbs.length)e+=this.orbs.length;else{const s=t[i.key];if(s&&s.modified&&this.isValidAlbumRecord(s,i.key))e+=s.photos.length;else if(this.sharedSnapshot&&!this.sharedSnapshot.legacy){const r=this.sharedSnapshot.albums?.[i.key];e+=r&&!r.default&&r.photos?.length?r.photos.length:this.defaultPhotoCount}else this.sharedSnapshot?.legacy?e+=this.sharedSnapshot.photos?.length||this.defaultPhotoCount:e+=this.defaultPhotoCount}return e}async exportLocalVersion(){if(this.storageScope||this.readOnly)return null;await this.flushAlbumSave();const t=await In(),e={};for(const i of ws){const s=i.key,r=t[s];r&&r.modified&&this.isValidAlbumRecord(r,s)?e[s]={default:!1,orbSize:Xi(r.orbSize,r.sizeVersion),photos:r.photos.map(a=>({...a,meta:{...a.meta||{}},...a.shareImage?{shareImage:a.shareImage}:{shareImage:null}}))}:e[s]={default:!0,orbSize:He}}return{version:2,sizeVersion:fr,defaultCount:this.defaultPhotoCount,maxPhotos:this.maxPhotos,localFull:!0,albums:e}}prepareForExternalReload(){this.albumSaveTimer&&(window.clearTimeout(this.albumSaveTimer),this.albumSaveTimer=0),this.albumModified=!1,this.readOnly=!0}createPhotoAssets(t,e,i=null){return{orbRadius:e,displayImage:i||ec(t),photoGeometry:fb(t,e*.68),photoMaterial:new Xe({map:this.starTexture,size:Math.max(.45,e*.03),sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.58,alphaTest:.08,blending:Zt,depthWrite:!1,depthTest:!0,toneMapped:!1}),coreMaterial:new Ne({map:gb(t),transparent:!0,opacity:.96,depthWrite:!1,depthTest:!0,toneMapped:!1})}}setTheme(t){this.theme=t,this.shellMaterial&&this.shellMaterial.color.set(t.light||"#ffe9b8"),this.ringMaterial&&this.ringMaterial.color.set(t.light||"#ffe9b8"),this.glassMaterial&&(this.glassMaterial.uniforms.uColor.value.set(t.light||"#ffe9b8"),this.glassMaterial.uniforms.uMain.value.set(t.main||"#ffd27a")),this.orbGlowMaterial&&this.orbGlowMaterial.color.set(t.main||"#ffd27a")}createStars(){const t=new ke;this.worldContent.add(t);const e=We(23011),i=[[1,.82,.56],[1,1,1],[.62,.78,1],[1,.58,.75],[.65,1,.85],[.8,.65,1]],s=[{count:this.mobile?2200:4800,size:4.6,opacity:1,minR:650,maxR:1300},{count:this.mobile?600:1300,size:10.5,opacity:1,minR:900,maxR:1700},{count:this.mobile?120:260,size:21,opacity:.92,minR:1100,maxR:2e3},{count:this.mobile?30:65,size:34,opacity:.84,minR:1400,maxR:2400},{count:this.mobile?50:120,size:34,opacity:.94,minR:800,maxR:1600,map:"big"},{count:this.mobile?22:48,size:60,opacity:.84,minR:1e3,maxR:2e3,map:"big"},{count:this.mobile?110:280,size:40,opacity:.86,minR:900,maxR:1800,map:"hero"},{count:this.mobile?110:280,size:26,opacity:.86,minR:1e3,maxR:2100,map:"flare"},{count:this.mobile?110:280,size:46,opacity:.88,minR:850,maxR:1800,map:"diamond"},{count:this.mobile?110:280,size:42,opacity:.88,minR:900,maxR:1900,map:"six"},{count:this.mobile?110:280,size:52,opacity:.86,minR:950,maxR:2e3,map:"eight"}],r={flare:this.flareTexture,hero:this.heroFlareTexture,big:this.bigStarTexture,diamond:this.diamondStarTexture,six:this.sixPointStarTexture,eight:this.eightPointStarTexture},a=()=>{const C=e()*2-1,w=e()*Math.PI*2,A=Math.sqrt(Math.max(0,1-C*C));return[Math.cos(w)*A,C,Math.sin(w)*A]};for(const C of s){const w=new Float32Array(C.count*3),A=new Float32Array(C.count*3);for(let M=0;M<C.count;M++){const[R,D,L]=a(),z=C.minR+e()*(C.maxR-C.minR);w[M*3]=R*z,w[M*3+1]=D*z,w[M*3+2]=L*z;const U=i[Math.floor(e()*i.length)],W=.72+e()*.48;A[M*3]=U[0]*W,A[M*3+1]=U[1]*W,A[M*3+2]=U[2]*W}const I=new ee;I.setAttribute("position",new Dt(w,3)),I.setAttribute("color",new Dt(A,3));const V=new Xe({map:r[C.map]||this.bigStarTexture,size:C.size,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:C.opacity,blending:Zt,depthWrite:!1,depthTest:!1,toneMapped:!1}),y=new Te(I,V);y.frustumCulled=!1,y.renderOrder=-10,t.add(y)}const o=this.mobile?100:250,l=new Float32Array(o*3),c=new Float32Array(o*3),h=[[.16,.23,.48],[.3,.18,.45],[.46,.32,.18],[.14,.3,.4]];for(let C=0;C<o;C++){const[w,A,I]=a(),V=900+e()*1800;l[C*3]=w*V,l[C*3+1]=A*V,l[C*3+2]=I*V;const y=h[Math.floor(e()*h.length)],M=.4+e()*.6;c[C*3]=y[0]*M,c[C*3+1]=y[1]*M,c[C*3+2]=y[2]*M}const d=new ee;d.setAttribute("position",new Dt(l,3)),d.setAttribute("color",new Dt(c,3));const u=new Xe({map:this.starTexture,size:38,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.075,blending:Zt,depthWrite:!1,depthTest:!1}),m=new Te(d,u);m.frustumCulled=!1,m.renderOrder=-12,t.add(m);const g=["#ffe1a6","#ffb3cc","#b8d2ff","#fff7dd","#b7ffe0","#d7c2ff"],v=g.map(C=>new Ne({map:this.flareTexture,color:new Q(C),transparent:!0,opacity:.82,blending:Zt,depthWrite:!1,depthTest:!1,toneMapped:!1}));this.flares=[];const p=this.mobile?14:30;for(let C=0;C<p;C++){const w=new li(v[Math.floor(e()*v.length)]),[A,I,V]=a(),y=900+e()*1500;w.position.set(A*y,I*y,V*y);const M=13+e()*22;w.scale.set(M,M,1),w.renderOrder=-8,w.userData.baseOpacity=.58+e()*.3,w.userData.phase=e()*Math.PI*2,w.material=w.material.clone(),w.material.opacity=w.userData.baseOpacity,t.add(w),this.flares.push(w)}const f=g.map(C=>new Ne({map:this.heroFlareTexture,color:new Q(C),transparent:!0,opacity:.9,blending:Zt,depthWrite:!1,depthTest:!1,toneMapped:!1})),b=this.mobile?6:12;for(let C=0;C<b;C++){const w=new li(f[Math.floor(e()*f.length)]),[A,I,V]=a(),y=700+e()*1300;w.position.set(A*y,I*y,V*y);const M=34+e()*36;w.scale.set(M,M,1),w.renderOrder=-8,w.userData.baseOpacity=.7+e()*.25,w.userData.phase=e()*Math.PI*2,w.material=w.material.clone(),w.material.opacity=w.userData.baseOpacity,t.add(w),this.flares.push(w)}const _=g.map(C=>new Ne({map:this.bigStarTexture,color:new Q(C),transparent:!0,opacity:.72,blending:Zt,depthWrite:!1,depthTest:!1,toneMapped:!1})),E=this.mobile?10:18;for(let C=0;C<E;C++){const w=new li(_[Math.floor(e()*_.length)]),[A,I,V]=a(),y=620+e()*1250;w.position.set(A*y,I*y,V*y);const M=20+e()*38;w.scale.set(M,M,1),w.renderOrder=-9,t.add(w)}this.starGroup=t}createOrbParticles(){const t=new ee,e=54,i=new Float32Array(e*3),s=new Float32Array(e),r=We(7081);for(let h=0;h<e;h++){const d=1-2*r(),u=Math.sqrt(Math.max(0,1-d*d)),m=r()*Math.PI*2,g=1.7+r()*.3;i[h*3]=Math.cos(m)*u*g,i[h*3+1]=d*g,i[h*3+2]=Math.sin(m)*u*g,s[h]=r()}t.setAttribute("position",new Dt(i,3)),t.setAttribute("aSeed",new Dt(s,1)),this.shellGeometry=t,this.shellMaterial=new Xe({map:this.starTexture,color:new Q(this.theme.light||"#ffe9b8"),size:2,sizeAttenuation:!0,transparent:!0,opacity:1,blending:Zt,depthWrite:!1,depthTest:!0,toneMapped:!1});const a=new ee,o=88,l=new Float32Array(o*3),c=We(4071);for(let h=0;h<o;h++){const d=h/o*Math.PI*2+(c()-.5)*.12,u=.98+c()*.07;l[h*3]=Math.cos(d)*u,l[h*3+1]=Math.sin(d)*u,l[h*3+2]=(c()-.5)*.03}a.setAttribute("position",new Dt(l,3)),this.ringGeometry=a,this.ringMaterial=new Xe({map:this.starTexture,color:new Q(this.theme.light||"#ffe9b8"),size:1.9,sizeAttenuation:!0,transparent:!0,opacity:.95,blending:Zt,depthWrite:!1,depthTest:!0,toneMapped:!1}),this.orbGlowMaterial=new Ne({map:this.starTexture,color:new Q(this.theme.main||"#ffd27a"),transparent:!0,opacity:.08,blending:Zt,depthWrite:!1,depthTest:!0,toneMapped:!1}),this.particleRingMaterial=new Ne({map:mb(this.theme),color:new Q("#ffffff"),transparent:!0,opacity:.9,blending:Zt,depthWrite:!1,depthTest:!0,toneMapped:!1}),this.glassGeometry=new Vn(1,32,24),this.glassMaterial=new be({uniforms:{uColor:{value:new Q(this.theme.light||"#ffe9b8")},uMain:{value:new Q(this.theme.main||"#ffd27a")}},vertexShader:`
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
      `,transparent:!0,blending:Zt,depthWrite:!1,depthTest:!0,side:Qi}),this.orbHitGeometry=new Vn(1,12,8),this.orbHitMaterial=new di({transparent:!0,opacity:0,colorWrite:!1,depthWrite:!1,depthTest:!1}),this.orbsGroup=new ke,this.worldContent.add(this.orbsGroup)}buildSlots(t=this.defaultPhotoCount){const e=We(55031),i=[],s=-this.orbitAxisZ;t=Math.max(1,t);const r=this.mobile?300:250,a=Math.PI*(3-Math.sqrt(5));for(let o=0;o<t;o++){const l=o*a+(e()-.5)*.06,c=s*(.7+e()*.22);i.push({x:Math.sin(l)*c,y:-r+(t>1?o/(t-1):.5)*r*2+(e()-.5)*16,z:this.orbitAxisZ+Math.cos(l)*c})}this.slots=i,this.slotIndex=0}nextSlot(){if(this.slotIndex<this.slots.length)return{...this.slots[this.slotIndex++]};const t=We(1801+this.photos.length*71),e=-this.orbitAxisZ,i=this.mobile?300:250,s=Math.PI*(3-Math.sqrt(5)),r=this.photos.length*s+(t()-.5)*.08,a=e*(.7+t()*.22);return{x:Math.sin(r)*a,y:-i+this.photos.length*.381966%1*i*2+(t()-.5)*16,z:this.orbitAxisZ+Math.cos(r)*a}}addPhoto(t,e="回忆",i={}){if(this.initialized||this.init(),this.photos.length>=this.maxPhotos)return;const s=We(7101+this.photos.length*431),r=this.mobile?10.725+s()*5.3625:16.0875+s()*7.5075,a=this.createPhotoAssets(t,r);return a.unique=!0,this.addPhotoFromAssets(a,e,i)}addPhotoFromAssets(t,e="回忆",i={}){if(this.photos.length>=this.maxPhotos)return;const s={description:String(i.description||"").slice(0,15),place:String(i.place||"").slice(0,30),time:String(i.time||"")},r=this.nextSlot(),a=We(7101+this.photos.length*431),o=t.orbRadius,l=t.photoMaterial,c=new Te(t.photoGeometry,l);c.frustumCulled=!1,c.renderOrder=3;const h=t.coreMaterial,d=new li(h);d.scale.set(o*1.85,o*1.85,1),d.renderOrder=2;const u=new li(this.orbGlowMaterial);u.scale.set(o*2,o*2,1),u.position.z=-.08,u.renderOrder=1;const m=new Te(this.shellGeometry,this.shellMaterial);m.scale.setScalar(o*1.12/1.7),m.renderOrder=4;const g=new Te(this.ringGeometry,this.ringMaterial);g.scale.setScalar(o*1.18),g.renderOrder=4;const v=new li(this.particleRingMaterial);v.scale.set(o*2.65,o*2.65,1),v.position.z=-.02,v.renderOrder=2;const p=new ve(this.glassGeometry,this.glassMaterial);p.scale.setScalar(o),p.renderOrder=4;const f=new ke;f.position.set(r.x,r.y,r.z);const b=new ve(this.orbHitGeometry,this.orbHitMaterial);b.scale.setScalar(o*1.3),b.visible=!1,f.add(u,d,v,c,p,m,g,b),this.orbsGroup.add(f);const _=this.orbs.length,E={group:f,core:d,photo:c,glow:u,glass:p,shell:m,ring:g,particleRing:v,coreMaterial:h,material:l,index:_,orbRadius:o,isUser:!1,uniqueAssets:t.unique===!0,displayImage:t.displayImage,shareImage:t.shareImage||null,meta:s,baseX:r.x,baseY:r.y,baseZ:r.z,baseScale:1,phase:a()*Math.PI*2,floatSpeed:.22+a()*.3,appearAt:performance.now(),label:e};return b.userData.orb=E,this.hitMeshes.push(b),this.orbs.push(E),this.photos.push({label:e,...s,displayImage:t.displayImage}),E}burstAt(t){if(!this.burstEl)return;const e=t?.clientX??window.innerWidth/2,i=t?.clientY??window.innerHeight/2;this.burstEl.style.setProperty("--bx",`${e/window.innerWidth*100}%`),this.burstEl.style.setProperty("--by",`${i/window.innerHeight*100}%`),this.burstEl.classList.remove("play"),this.burstEl.offsetWidth,this.burstEl.classList.add("play"),window.setTimeout(()=>this.burstEl.classList.remove("play"),1100)}async open(t){this.init(),this.closePhoto(),this.closeImport(),this.gesturePhotoIndex=0,this.opened=!0,this.closing=!1;const e=performance.now();this.openTime=e,this.reveal=0,this.orbs.forEach((s,r)=>{s.appearAt=e+Math.min(r*10,180)}),this.pan.x=0,this.pan.y=0,this.panTarget.x=0,this.panTarget.y=0,this.zoom=1,this.zoomTarget=1,this.overlay?.classList.add("open"),this.overlay?.setAttribute("aria-hidden","false"),this.burstAt(t),this.resize(),this.start();const i=Yx(t);try{await this.openAlbum(i)}catch(s){console.warn("[xmas] memory album open failed",i,s),window.clearTimeout(this.albumLoadingNoticeTimer),this.albumLoadingNoticeTimer=0,this.albumLoadingNotice=!1,this.albumLoading=!1,this.updateAlbumUI(),this.onError("回忆相册展开失败，请重新打开")}}close(){this.opened&&(this.closePhoto(),this.closeImport(),this.opened=!1,this.closing=!0,this.overlay?.classList.remove("open"),this.overlay?.setAttribute("aria-hidden","true"),this.readOnly||this.flushAlbumSave(),this.onClose(),window.setTimeout(()=>{this.opened||(this.closing=!1,this.stop())},780))}resize(){if(!this.renderer)return;const t=Math.max(1,Math.round(this.canvas.clientWidth||window.innerWidth)),e=Math.max(1,Math.round(this.canvas.clientHeight||window.innerHeight));t===this.viewportWidth&&e===this.viewportHeight||(this.viewportWidth=t,this.viewportHeight=e,this.renderer.setSize(t,e,!1),this.composer&&this.composer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}start(){if(this.raf)return;this.lastTime=performance.now();const t=e=>{this.raf=requestAnimationFrame(t);const i=Math.max(0,Math.min(.05,(e-this.lastTime)/1e3));this.lastTime=e,this.update(i),this.composer?this.composer.render():this.renderer?.render(this.scene,this.camera)};this.raf=requestAnimationFrame(t)}stop(){this.raf&&cancelAnimationFrame(this.raf),this.raf=0}update(t){this.opened?(this.reveal=Ie((performance.now()-this.openTime)/900,0,1),this.pan.x=tl(this.pan.x,this.panTarget.x,7,t),this.pan.y=tl(this.pan.y,this.panTarget.y,7,t),this.zoom=tl(this.zoom,this.zoomTarget,7,t),this.worldGroup.rotation.y+=t*.04):this.reveal=Ie(this.reveal-t/.45,0,1),this.camera&&(this.camera.position.x=this.pan.x,this.camera.position.y=this.pan.y,this.camera.position.z=420,this.camera.lookAt(this.pan.x,this.pan.y,0),this.camera.zoom=this.zoom,this.camera.updateProjectionMatrix());const i=performance.now(),s=i/1e3,r=1-Math.pow(1-this.reveal,3),a=this.opened?1:this.reveal;for(const o of this.orbs){const l=Ie((i-(o.appearAt??this.openTime))/480,0,1),c=(1-Math.pow(1-l,3))*a,h=.35+c*.65;o.group.scale.setScalar(o.baseScale*h*this.orbSizeScale),o.group.position.y=o.baseY+Math.sin(s*o.floatSpeed+o.phase)*.9*l,o.photo.rotation.y=-this.worldGroup.rotation.y,o.material.opacity=c*.58,o.coreMaterial&&(o.coreMaterial.opacity=c*.96)}if(this.flares)for(const o of this.flares)o.material.opacity=o.userData.baseOpacity*(.75+.25*Math.sin(s*.65+o.userData.phase))*r}}const wb=[{id:"all-i-want",title:"All I Want for Christmas Is You",artist:"Mariah Carey",file:"all-i-want-for-christmas-is-you.ogg"},{id:"christmas-list",title:"Christmas List",artist:"Anson Seabra",file:"christmas-list.ogg"},{id:"differences",title:"Differences",artist:"Rain",file:"differences.flac"},{id:"i-miss-your-christmas",title:"I Miss Your Christmas",artist:"Kid Travis",file:"i-miss-your-christmas.ogg"},{id:"jingle-bell-rock",title:"Jingle Bell Rock",artist:"Bobby Helms",file:"jingle-bell-rock.ogg"},{id:"last-christmas",title:"Last Christmas",artist:"Taylor Swift",file:"last-christmas.ogg"},{id:"merry-christmas-mr-lawrence",title:"Merry Christmas Mr. Lawrence",artist:"坂本龍一",file:"merry-christmas-mr-lawrence.mp3"},{id:"santa-tell-me",title:"Santa Tell Me",artist:"Ariana Grande",file:"santa-tell-me.ogg"},{id:"love-fool",title:"爱情废柴",artist:"周杰伦",file:"love-fool.ogg"},{id:"lonely-christmas",title:"Lonely Christmas",artist:"陈奕迅",file:"lonely-christmas.flac"},{id:"christmas-star",title:"圣诞星 (feat. 杨瑞代)",artist:"周杰伦",file:"christmas-star.ogg"},{id:"first-snow",title:"初雪 (첫 눈)",artist:"EXO",file:"first-snow.flac"},{id:"snow-distance",title:"雪 Distance",artist:"Capper / 罗言RollFlash",file:"snow-distance.m4a"}],ti="christmas-star",Nc=wb.map(({id:n,title:t,artist:e,file:i})=>({id:n,title:t,artist:e,subtitle:e,file:i})),_u=n=>Math.max(0,Math.min(1,Number(n)||0));class Eb{constructor(t={}){this.playlist=Array.isArray(t.playlist)&&t.playlist.length?t.playlist.map(s=>({...s})):Nc.map(s=>({...s}));const e=this.playlist.find(s=>s.id===t.trackId),i=this.playlist.find(s=>s.id===ti)||this.playlist[0];this.trackId=e?.id||i?.id||null,this.volume=_u((t.volume??46)/100),this.muted=t.muted??!1,this.playing=!1,this.loadedTrackId=null,this.onStateChange=t.onStateChange||(()=>{}),this.onError=t.onError||(()=>{}),this.audio=new Audio,this.audio.preload="metadata",this.audio.volume=this.volume,this.audio.muted=this.muted,this.audio.addEventListener("ended",()=>this.handleEnded()),this.audio.addEventListener("error",()=>this.handleAudioError()),this.audio.addEventListener("loadedmetadata",()=>this.updateMediaPosition()),this.audio.addEventListener("timeupdate",()=>this.updateMediaPosition()),this.bindMediaSession(),this.setMediaMetadata()}currentTrack(){return this.playlist.find(t=>t.id===this.trackId)||this.playlist.find(t=>t.id===ti)||this.playlist[0]||null}ensureLoaded(){const t=this.currentTrack();if(!t||this.loadedTrackId===t.id&&this.audio.getAttribute("src"))return;const e="./".replace(/\/?$/,"/");this.audio.src=t.url||`${e}music/${t.file}`,this.audio.load(),this.loadedTrackId=t.id,this.setMediaMetadata()}async unlock(){this.ensureLoaded()}bindMediaSession(){if("mediaSession"in navigator)try{navigator.mediaSession.setActionHandler("play",()=>this.play()),navigator.mediaSession.setActionHandler("pause",()=>this.pause()),navigator.mediaSession.setActionHandler("previoustrack",()=>this.previous()),navigator.mediaSession.setActionHandler("nexttrack",()=>this.next())}catch{}}setMediaMetadata(){if(!("mediaSession"in navigator))return;const t=this.currentTrack();if(t)try{typeof window.MediaMetadata=="function"&&(navigator.mediaSession.metadata=new window.MediaMetadata({title:t.title,artist:t.artist,album:"圣诞歌单"}))}catch{}}updateMediaSessionState(){if("mediaSession"in navigator)try{navigator.mediaSession.playbackState=this.playing?"playing":"paused"}catch{}}updateMediaPosition(){if(!("mediaSession"in navigator)||typeof navigator.mediaSession.setPositionState!="function")return;const t=this.audio.duration,e=this.audio.currentTime;if(!(!Number.isFinite(t)||t<=0||!Number.isFinite(e)))try{navigator.mediaSession.setPositionState({duration:t,position:Math.min(e,t),playbackRate:this.audio.playbackRate||1})}catch{}}async play(){this.ensureLoaded(),this.audio.volume=this.volume,this.audio.muted=this.muted,this.audio.ended&&(this.audio.currentTime=0);try{await this.audio.play(),this.playing=!0}catch(t){this.playing=!1,t?.name!=="AbortError"&&t?.name!=="NotAllowedError"&&this.onError("背景音乐暂时无法播放，请稍后重试或切换曲目")}return this.updateMediaSessionState(),this.onStateChange(this.state()),this.playing}pause(){this.playing=!1,this.audio.pause(),this.updateMediaSessionState(),this.onStateChange(this.state())}async toggle(){this.playing?this.pause():await this.play()}async selectTrack(t){if(!this.playlist.some(s=>s.id===t))return;const e=this.playing,i=t===this.trackId;if(this.trackId=t,i&&e){this.audio.currentTime=0,await this.play();return}this.ensureLoaded(),this.setMediaMetadata(),this.onStateChange(this.state()),e&&await this.play()}async next(){const t=this.playlist.findIndex(i=>i.id===this.trackId);if(!this.playlist.length)return;const e=this.playlist[(t+1+this.playlist.length)%this.playlist.length];await this.selectTrack(e.id)}async previous(){const t=this.playlist.findIndex(i=>i.id===this.trackId);if(!this.playlist.length)return;const e=this.playlist[(t-1+this.playlist.length)%this.playlist.length];await this.selectTrack(e.id)}async updatePlaylist(t,e=ti){const i=this.playing;if(this.playlist=Array.isArray(t)?t.map(s=>({...s})):[],!this.playlist.some(s=>s.id===this.trackId)){const s=this.playlist.find(r=>r.id===e)||this.playlist[0]||null;if(this.playing=!1,this.audio.pause(),!s){this.trackId=null,this.loadedTrackId=null,this.audio.removeAttribute("src"),this.audio.load(),this.updateMediaSessionState(),this.onStateChange(this.state());return}this.trackId=s.id,this.ensureLoaded(),this.setMediaMetadata(),this.updateMediaSessionState(),this.onStateChange(this.state()),i&&await this.play();return}this.setMediaMetadata(),this.onStateChange(this.state())}handleEnded(){this.playing&&this.next()}handleAudioError(){this.audio.error?.code!==1&&(this.playing=!1,this.updateMediaSessionState(),this.onError("当前浏览器无法播放这首歌，请切换到其他曲目"),this.onStateChange(this.state()))}setVolume(t){this.volume=_u(t),this.volume>0&&this.muted&&(this.muted=!1),this.audio.volume=this.volume,this.audio.muted=this.muted,this.onStateChange(this.state())}setMuted(t){this.muted=!!t,this.audio.muted=this.muted,this.onStateChange(this.state())}toggleMute(){this.setMuted(!this.muted)}state(){return{playing:this.playing,muted:this.muted,volume:this.volume,trackId:this.trackId}}}function Tb(n){let t="";for(let i=0;i<n.length;i+=32768)t+=String.fromCharCode(...n.subarray(i,i+32768));return btoa(t)}function nf(n){const t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}function Wa(n){return Tb(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Xa(n){const t=n.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-n.length%4)%4);return nf(t)}async function Ab(n){return new Promise((t,e)=>{const i=new FileReader;i.onload=()=>t(String(i.result)),i.onerror=()=>e(i.error||new Error("无法读取媒体文件")),i.readAsDataURL(n)})}function Cb(n){if(typeof n!="string")throw new Error("媒体数据无效");const t=n.indexOf(",");if(t<0)throw new Error("媒体数据格式无效");const e=n.slice(0,t),i=/^data:([^,]*?)(;base64)?$/.exec(e);if(!i)throw new Error("媒体数据类型无效");const s=nf(n.slice(t+1)),r=(i[1]||"").split(";")[0].trim()||"application/octet-stream";return new Blob([s],{type:r})}const Pb="golden-xmas-music-library-v1",$a="uploads",sf="golden-xmas-music-meta-v1",Rb="golden-xmas-music-visitor-v1",Ya="libraries",Ui=15;let lr=null,cr=null;function Ib(){return"indexedDB"in window?lr||(lr=new Promise((n,t)=>{const e=indexedDB.open(Pb,1);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains($a)||i.createObjectStore($a,{keyPath:"id"})},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error||new Error("无法打开音乐存储")),e.onblocked=()=>t(new Error("音乐存储被占用"))}).catch(n=>{throw lr=null,n}),lr):Promise.reject(new Error("IndexedDB unavailable"))}async function hr(n,t){const e=await Ib();return new Promise((i,s)=>{const r=e.transaction($a,n),a=r.objectStore($a);let o=null;const l=t(a);l&&(l.onsuccess=()=>o=l.result),r.oncomplete=()=>i(o),r.onerror=()=>s(r.error||new Error("音乐存储失败")),r.onabort=()=>s(r.error||new Error("音乐存储被中止"))})}function Lb(){return"indexedDB"in window?cr||(cr=new Promise((n,t)=>{const e=indexedDB.open(Rb,1);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(Ya)||i.createObjectStore(Ya,{keyPath:"scope"})},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error||new Error("无法打开访客音乐存储")),e.onblocked=()=>t(new Error("访客音乐存储被占用"))}).catch(n=>{throw cr=null,n}),cr):Promise.reject(new Error("IndexedDB unavailable"))}async function ic(n,t){const e=await Lb();return new Promise((i,s)=>{const r=e.transaction(Ya,n),a=r.objectStore(Ya);let o=null;const l=t(a);l&&(l.onsuccess=()=>o=l.result),r.oncomplete=()=>i(o),r.onerror=()=>s(r.error||new Error("访客音乐存储失败")),r.onabort=()=>s(r.error||new Error("访客音乐存储被中止"))})}async function Db(n){n&&await ic("readwrite",t=>t.delete(n))}function Ub(){try{const n=JSON.parse(localStorage.getItem(sf)||"null");return!n||typeof n!="object"?{overrides:{},deleted:[]}:{overrides:n.overrides&&typeof n.overrides=="object"?n.overrides:{},deleted:Array.isArray(n.deleted)?n.deleted:[]}}catch{return{overrides:{},deleted:[]}}}function Nb(){return globalThis.crypto?.randomUUID?`upload-${crypto.randomUUID()}`:`upload-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Mu(n){return{id:n.id,title:n.title,artist:n.artist,fileName:n.fileName,mime:n.mime,size:n.size,addedAt:n.addedAt,blob:n.blob}}class Su{constructor(t={}){this.builtins=Nc.map(e=>({...e,uploaded:!1})),this.builtinIds=new Set(this.builtins.map(e=>e.id)),this.uploads=[],this.overrides={},this.deleted=new Set,this.visitorScope=typeof t.visitorScope=="string"?t.visitorScope:""}async load(){const t=Ub();for(const[e,i]of Object.entries(t.overrides))!this.builtinIds.has(e)||e===ti||!i||typeof i.title!="string"||typeof i.artist!="string"||(this.overrides[e]={title:i.title,artist:i.artist});for(const e of t.deleted)this.builtinIds.has(e)&&e!==ti&&this.deleted.add(e);try{const e=await hr("readonly",a=>a.getAll()),i=new Set,s=this.builtins.length-this.deleted.size,r=[...e||[]].sort((a,o)=>(a.addedAt||0)-(o.addedAt||0));for(const a of r){if(s+this.uploads.length>=Ui)break;!a||!a.id||i.has(a.id)||!(a.blob instanceof Blob)||(i.add(a.id),this.uploads.push({...a,title:a.title||"未命名音乐",artist:a.artist||"未知歌手",subtitle:a.artist||"未知歌手",uploaded:!0,url:URL.createObjectURL(a.blob)}))}}catch(e){console.warn("[xmas] uploaded music unavailable",e)}}async loadVisitorState(){if(!this.visitorScope)return!1;let t=null;try{t=await ic("readonly",r=>r.get(this.visitorScope))}catch(r){return console.warn("[xmas] visitor music state unavailable",r),!1}const e=t?.library;if(!e||typeof e!="object")return!1;for(const r of this.uploads)r.url&&URL.revokeObjectURL(r.url);if(this.uploads=[],this.overrides={},this.deleted=new Set,e.overrides&&typeof e.overrides=="object")for(const[r,a]of Object.entries(e.overrides))!this.builtinIds.has(r)||r===ti||!a||typeof a.title!="string"||typeof a.artist!="string"||(this.overrides[r]={title:a.title.slice(0,80),artist:a.artist.slice(0,60)});for(const r of Array.isArray(e.deleted)?e.deleted:[])this.builtinIds.has(r)&&r!==ti&&this.deleted.add(r);const i=this.builtins.length-this.deleted.size,s=Math.max(0,Ui-i);for(const r of Array.isArray(e.uploads)?e.uploads:[]){if(this.uploads.length>=s)break;if(!r||typeof r.id!="string"||!/^upload-[A-Za-z0-9-]{8,80}$/.test(r.id)||!(r.blob instanceof Blob))continue;const a=typeof r.title=="string"&&r.title.trim()||"未命名音乐",o=typeof r.artist=="string"&&r.artist.trim()||"未知歌手";this.uploads.push({id:r.id,title:a.slice(0,80),artist:o.slice(0,60),fileName:typeof r.fileName=="string"?r.fileName:"",mime:typeof r.mime=="string"?r.mime:r.blob.type||"",size:Number(r.size)||r.blob.size,addedAt:Number(r.addedAt)||Date.now(),blob:r.blob,subtitle:o.slice(0,60),uploaded:!0,url:URL.createObjectURL(r.blob)})}return!0}async persistVisitorState(){if(!this.visitorScope)return;const t={version:1,overrides:JSON.parse(JSON.stringify(this.overrides)),deleted:[...this.deleted],uploads:this.uploads.map(e=>({id:e.id,title:e.title,artist:e.artist,fileName:e.fileName||"",mime:e.mime||e.blob?.type||"",size:Number(e.size)||e.blob?.size||0,addedAt:e.addedAt||Date.now(),blob:e.blob}))};await ic("readwrite",e=>e.put({scope:this.visitorScope,library:t,updatedAt:Date.now()}))}get tracks(){return[...this.builtins.filter(e=>!this.deleted.has(e.id)).map(e=>{const i=this.overrides[e.id],s=i?.title||e.title,r=i?.artist||e.artist;return{...e,title:s,artist:r,subtitle:r,uploaded:!1}}),...this.uploads.map(e=>({...e,subtitle:e.artist}))]}get uploadCount(){return this.uploads.length}get trackCount(){return this.tracks.length}isBuiltin(t){return this.builtinIds.has(t)}isProtected(t){return t===ti}saveMeta(){try{localStorage.setItem(sf,JSON.stringify({overrides:this.overrides,deleted:[...this.deleted]}))}catch(t){console.warn("[xmas] music metadata unavailable",t)}}async exportSnapshot(){const t=[];for(const e of this.uploads)t.push({id:e.id,title:e.title,artist:e.artist,fileName:e.fileName,mime:e.mime,size:e.size,addedAt:e.addedAt,data:await Ab(e.blob)});return{version:1,overrides:JSON.parse(JSON.stringify(this.overrides)),deleted:[...this.deleted],uploads:t}}async loadSnapshot(t){if(this.uploads=[],this.overrides={},this.deleted=new Set,!t||typeof t!="object")return;if(Array.isArray(t.deleted))for(const s of t.deleted)this.builtinIds.has(s)&&s!==ti&&this.deleted.add(s);if(t.overrides&&typeof t.overrides=="object")for(const[s,r]of Object.entries(t.overrides))!this.builtinIds.has(s)||s===ti||!r||typeof r.title!="string"||typeof r.artist!="string"||(this.overrides[s]={title:r.title.slice(0,80),artist:r.artist.slice(0,60)});const e=this.builtins.length-this.deleted.size,i=Math.max(0,Ui-e);for(const s of Array.isArray(t.uploads)?t.uploads:[]){if(this.uploads.length>=i)break;if(!(!s||typeof s.id!="string"||!/^upload-[A-Za-z0-9-]{8,80}$/.test(s.id))&&!(this.builtinIds.has(s.id)||this.uploads.some(r=>r.id===s.id))&&!(typeof s.data!="string"||typeof s.title!="string"))try{const r=Cb(s.data),a=typeof s.artist=="string"&&s.artist.trim()||"未知歌手";this.uploads.push({id:s.id,title:s.title.slice(0,80)||"未命名音乐",artist:a.slice(0,60),fileName:typeof s.fileName=="string"?s.fileName:"",mime:typeof s.mime=="string"?s.mime:r.type||"",size:Number(s.size)||r.size,addedAt:Number(s.addedAt)||Date.now(),blob:r,uploaded:!0,subtitle:a.slice(0,60),url:URL.createObjectURL(r)})}catch{}}}async restoreOwnerFromSnapshot(t){if(this.visitorScope)throw new Error("访客本机版本不可写回作者歌单");await this.loadSnapshot(t),this.saveMeta();const e=this.uploads.map(Mu);await hr("readwrite",i=>{i.clear();for(const s of e)i.put(s)})}async addUpload({title:t,artist:e,fileName:i,mime:s,size:r,blob:a},o){if(this.tracks.length>=Ui)throw new Error("歌单最多保存 15 首音乐");const l={id:Nb(),title:t,artist:e,fileName:i||"",mime:s||a.type||"",size:r||a.size||0,addedAt:Date.now(),blob:a},c={...l,subtitle:e,uploaded:!0,url:o||URL.createObjectURL(a)};if(this.visitorScope){this.uploads.push(c);try{await this.persistVisitorState()}catch(h){throw this.uploads.pop(),c.url&&URL.revokeObjectURL(c.url),h}return c}return await hr("readwrite",h=>h.put(l)),this.uploads.push(c),c}async updateTrack(t,{title:e,artist:i}){if(this.isBuiltin(t)){if(this.isProtected(t))throw new Error("默认曲目不可编辑");this.overrides[t]={title:e,artist:i},this.visitorScope?await this.persistVisitorState():this.saveMeta();return}const s=this.uploads.find(r=>r.id===t);if(!s)throw new Error("找不到这首歌");s.title=e,s.artist=i,s.subtitle=i,this.visitorScope?await this.persistVisitorState():await hr("readwrite",r=>r.put(Mu(s)))}async removeTrack(t){if(this.isBuiltin(t)){if(this.isProtected(t))throw new Error("默认曲目不可删除");return this.deleted.add(t),this.visitorScope?await this.persistVisitorState():this.saveMeta(),{url:null}}const e=this.uploads.findIndex(s=>s.id===t);if(e<0)throw new Error("找不到这首歌");const[i]=this.uploads.splice(e,1);try{this.visitorScope?await this.persistVisitorState():await hr("readwrite",s=>s.delete(t))}catch(s){throw this.uploads.splice(e,0,i),s}return{url:i.url}}}const Bn="Skye06314",Fn="golden-christmas-tree",_s="shares",Bc=`https://${Bn.toLowerCase()}.github.io/${Fn}/`,Bb=`https://raw.githubusercontent.com/${Bn}/${Fn}/${_s}/shares/`,Fb=`https://cdn.jsdelivr.net/gh/${Bn}/${Fn}@${_s}/shares/`,Ob=60*1024*1024,Fc=[71,88,67,83,49],qa=18,kb=/^[a-f0-9]{24}$/,zb=/^[A-Za-z0-9_-]{43}$/;function Gb(n=location.hostname){return n==="127.0.0.1"||n==="localhost"||n==="::1"}function Vb(n=location.hash){const t=String(n||"").replace(/^#/,""),e=new URLSearchParams(t),i=e.get("share"),s=e.get("key");return!i&&!s?null:!i||!s||!kb.test(i)||!zb.test(s)?{invalid:!0}:{id:i,key:s}}function Hb(){return[...crypto.getRandomValues(new Uint8Array(12))].map(t=>t.toString(16).padStart(2,"0")).join("")}function Wb(){return Wa(crypto.getRandomValues(new Uint8Array(32)))}function Xb(n,t){return`${Bc}#share=${n}&key=${t}`}function $b(n){return`${Bb}${n}.bin`}async function rf(n){const t=Xa(n);if(t.length!==32)throw new Error("分享密钥无效");return crypto.subtle.importKey("raw",t,{name:"AES-GCM"},!1,["encrypt","decrypt"])}async function Yb(n){if(typeof CompressionStream!="function")return null;const t=new Blob([n]).stream().pipeThrough(new CompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}async function qb(n){const t=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}function af(n){if(!n||typeof n!="object"||n.version!==1)throw new Error("分享内容格式无效");return n}const Oc="xmas-share-bin-v1",wu="__xmas-share-cache__/";function Kb(n){try{return new URL(`shares/${n}.bin`,location.href.split("#")[0]).href}catch{return`${Bc}shares/${n}.bin`}}function kc(n){try{return new URL(`${wu}${n}.bin`,location.href.split("#")[0]).href}catch{return`${wu}${n}.bin`}}async function jb(n){try{if(!("caches"in window))return null;const e=await(await caches.open(Oc)).match(kc(n));return e?new Uint8Array(await e.arrayBuffer()):null}catch{return null}}async function Eu(n,t){try{if(!("caches"in window)||!t?.length)return;await(await caches.open(Oc)).put(kc(n),new Response(t,{headers:{"Content-Type":"application/octet-stream"}}))}catch{}}async function Tu(n){try{if(!("caches"in window))return;await(await caches.open(Oc)).delete(kc(n))}catch{}}function Au(n){return!!(n&&n.length>=qa&&Fc.every((t,e)=>n[e]===t))}async function Zb(n,t){const e=new TextEncoder().encode(JSON.stringify(af(n))),i=await Yb(e),s=!!i,r=s?i:e,a=crypto.getRandomValues(new Uint8Array(12)),o=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:a},await rf(t),r)),l=new Uint8Array(qa+o.length);return l.set(Fc,0),l[5]=s?1:0,l.set(a,6),l.set(o,qa),l}async function ga(n,t){const e=n instanceof Uint8Array?n:new Uint8Array(n);if(e.length<qa||Fc.some((o,l)=>e[l]!==o))throw new Error("分享内容格式无效");const i=e[5];if(i!==0&&i!==1)throw new Error("分享内容版本不受支持");const s=e.slice(6,18),r=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:s},await rf(t),e.slice(18))),a=i===1&&typeof DecompressionStream=="function"?await qb(r):r;return af(JSON.parse(new TextDecoder().decode(a)))}async function Jb(n,t,e={}){const i=f=>{try{e.onStatus?.(f)}catch{}};i("正在读取分享内容…");const s=await jb(n);if(s?.length)try{return await ga(s,t)}catch{await Tu(n)}const r=window.__xmasSharePreload?.id===n?window.__xmasSharePreload:null;if(r?.buffer?.length)try{return await ga(r.buffer,t)}catch{await Tu(n)}if(r?.promise){const b=Symbol("preload-timeout");let _=null;try{_=await Promise.race([r.promise.catch(()=>null),new Promise(E=>window.setTimeout(()=>E(b),1200))])}catch{_=null}if(_&&_!==b&&_.length&&Au(_))try{const E=await ga(_,t);return i("已取回这份圣诞心意"),Eu(n,_),E}catch{}}const a=new Set,o=[];let l=!1,c=!1,h=!1,d=!1,u=!1,m=0,g=0,v=0,p=0;return new Promise((f,b)=>{const _=()=>{window.clearTimeout(g),window.clearTimeout(v),window.clearTimeout(p);for(const R of a)R.abort();a.clear()},E=(R,D)=>{l||(l=!0,_(),i("已取回这份圣诞心意"),Eu(n,D),f(R))},C=()=>{l||m>0||!u||(l=!0,_(),b(c?Object.assign(new Error("分享链接无效或密钥不匹配"),{code:"DECRYPT"}):h?Object.assign(new Error("暂时无法读取分享内容，请检查网络后重试"),{code:"NETWORK"}):d?Object.assign(new Error("分享链接不存在或已失效"),{code:"NOT_FOUND"}):Object.assign(new Error("暂时无法读取分享内容，请检查网络后重试"),{code:"NETWORK"})))},w=(R,D)=>{if(l)return;const L=new AbortController;a.add(L),m+=1;const z=window.setTimeout(()=>L.abort(),16e3);Promise.resolve().then(()=>D(L.signal)).then(async U=>{if(!l){if(!U||!U.length){h=!0,o.push(`${R}:empty`);return}if(!Au(U)){h=!0,o.push(`${R}:invalid-envelope`);return}c=!0,i("正在解密这份心意…");try{const W=await ga(U,t);E(W,U)}catch{o.push(`${R}:decrypt`)}}}).catch(U=>{l||U?.name==="AbortError"||(U?.status===404?d=!0:h=!0,o.push(`${R}:${U?.status||U?.name||"error"}`))}).finally(()=>{window.clearTimeout(z),a.delete(L),m-=1,!l&&(!u&&m===0&&I(),C())})},A=(R,D={})=>async L=>{const z=await fetch(R,{cache:D.cache||"default",headers:D.headers,signal:L});if(!z.ok){const U=new Error(`HTTP ${z.status}`);throw U.status=z.status,U}return new Uint8Array(await z.arrayBuffer())},I=()=>{l||u||(u=!0,window.clearTimeout(g),w("testingcf",A(`https://testingcf.jsdelivr.net/gh/${Bn}/${Fn}@${_s}/shares/${n}.bin`)),w("jsdmirror",A(`https://cdn.jsdmirror.com/gh/${Bn}/${Fn}@${_s}/shares/${n}.bin`)),w("api",A(`https://api.github.com/repos/${Bn}/${Fn}/contents/shares/${n}.bin?ref=${_s}`,{headers:{Accept:"application/vnd.github.raw"},cache:"no-store"})),w("raw",A($b(n))),C())};v=window.setTimeout(()=>{l||i("网络有些慢，正在自动尝试备用线路…")},2600),p=window.setTimeout(()=>{l||(l=!0,_(),b(c?Object.assign(new Error("分享链接无效或密钥不匹配"),{code:"DECRYPT"}):Object.assign(new Error("暂时无法读取分享内容，请检查网络后重试"),{code:"NETWORK"})))},23e3);const V=Kb(n),y=`${Bn}/${Fn}@${_s}/shares/${n}.bin`,M=()=>{w("gcore",A(`https://gcore.jsdelivr.net/gh/${y}`)),w("jsd-cn",A(`https://jsd.onmicrosoft.cn/gh/${y}`)),w("jsdelivr",A(`${Fb}${n}.bin`))};r?.promise?(w("preload",async R=>{const D=await Promise.race([r.promise,new Promise((L,z)=>{R.addEventListener("abort",()=>z(Object.assign(new Error("aborted"),{name:"AbortError"})),{once:!0})})]);return D?new Uint8Array(D):null}),M()):(w("mirror",A(V,{cache:"no-store"})),M()),g=window.setTimeout(()=>{!l&&!u&&I()},1400)})}async function Qb(n={}){const t=Vb();if(t?.invalid)return{kind:"locked",message:"分享链接不完整或已损坏，请重新打开作者分享的链接或扫描海报二维码。",retryable:!1};if(t)try{return{kind:"shared",snapshot:await Jb(t.id,t.key,n),share:t}}catch(e){return{kind:"locked",message:e.message||"无法读取分享内容",retryable:!0,code:e.code||"NETWORK"}}return Gb()?{kind:"owner"}:{kind:"locked",message:"访问需要分享权限。请使用作者分享的链接，或扫描海报上的二维码打开。"}}function t_(n){const t=n==="editable";return{music:t?"edit":"view",memory:t?"edit":"view"}}function e_(n){return{music:n?.permissions?.music==="edit",memory:n?.permissions?.memory==="edit"}}async function i_({settings:n,musicLibrary:t,memoryGallery:e,wishes:i=[],permissions:s={}}){return{version:1,createdAt:new Date().toISOString(),settings:{...n,gestureEnabled:!1},music:await t.exportSnapshot(),memory:await e?.exportSnapshot?.()??null,wishes:$n(i,{limit:Cs}),permissions:{music:s?.music==="edit"?"edit":"view",memory:s?.memory==="edit"?"edit":"view"}}}const n_=/^#[0-9a-f]{6}$/i,Cu=(n,t)=>typeof n=="string"?n.slice(0,t):null,Pu=(n,t,e)=>typeof n=="number"&&Number.isFinite(n)?Math.max(t,Math.min(e,n)):null;function Ru(n,t){if(!t||typeof t!="object")return n;const e={themeId:24,lightsMode:24,backgroundMode:24,fireworkMode:24,musicTrack:80};for(const[r,a]of Object.entries(e)){const o=Cu(t[r],a);o&&(n[r]=o)}for(const[r,a]of Object.entries({mainTitle:120,subTitle:120,fireworkText:800})){const o=Cu(t[r],a);o!==null&&(n[r]=o)}for(const r of["customMain","backgroundColor","fireworkColor"])typeof t[r]=="string"&&n_.test(t[r])&&(n[r]=t[r]);for(const r of["hideIntroText","hideMainTitle","hideSubTitle","muted"])typeof t[r]=="boolean"&&(n[r]=t[r]);const i=Pu(t.snow,0,100);i!==null&&(n.snow=i);const s=Pu(t.volume,0,100);return s!==null&&(n.volume=s),n.gestureEnabled=!1,n}async function s_(n,t=Wb()){const e=Hb(),i=await Zb(n,t);if(i.byteLength>Ob)throw new Error("分享内容过大，请减少上传音乐或回忆图片后再试");let s;try{s=await fetch("/api/share/publish",{method:"POST",headers:{"Content-Type":"application/octet-stream","x-share-id":e,"x-christmas-publish":"1"},body:i})}catch{throw new Error("发布服务不可用，请通过本地编辑页启动分享")}let r=null;try{r=await s.json()}catch{}if(!s.ok||!r?.ok)throw new Error(r?.error||"分享发布失败，请稍后重试");return{id:e,key:t,url:Xb(e,t)}}const r_="https://giga.mobile",a_="anon_78969ca974f2476b86de",o_="golden-xmas-wish-",of=100,nc="golden-xmas-wish-session-v1",sc="gxwish1.",l_=14e3,lf="golden-xmas-wish-keys-v1:";class mi extends Error{constructor(t,e=0){super(t),this.name="WishServiceError",this.status=e}}function c_(){return["127.0.0.1","localhost","::1"].includes(location.hostname)}function h_(n){return c_()?`/api/fora${n}`:`${r_}${n}`}async function Fs(n,{method:t="GET",body:e,timeout:i=l_}={}){const s=new AbortController,r=window.setTimeout(()=>s.abort(),i);try{const a=await fetch(h_(n),{method:t,cache:"no-store",headers:e===void 0?void 0:{"Content-Type":"application/json"},body:e===void 0?void 0:JSON.stringify(e),signal:s.signal});let o=null;try{o=await a.json()}catch{o=null}if(!a.ok)throw new mi(o?.error||(a.status===429?"许愿的人太多啦，请稍等片刻再试":"许愿服务暂时不可用"),a.status);return o}catch(a){throw a instanceof mi?a:a?.name==="AbortError"?new mi("许愿服务响应超时，请稍后再试"):new mi("无法连接许愿服务，请检查网络后再试")}finally{window.clearTimeout(r)}}let xs=null;async function Ka(n,{force:t=!1}={}){const e=Date.now();if(!t&&xs&&xs.shareId===n&&e-xs.fetchedAt<15*60*1e3)return xs;const i=`${o_}${n}`,s=await Fs("/api/embed/config",{method:"POST",body:{site_key:a_,page_identifier:i,page_url:`${Bc}#share=${n}`,page_title:"圣诞许愿墙",requested_features:[]}});if(!s?.ctx||!s?.thread_id)throw new mi("许愿服务暂时不可用，请稍后再试");return xs={shareId:n,ctx:s.ctx,threadId:s.thread_id,postId:s.post_id||"",fetchedAt:e},xs}let va=null;function u_(){try{return localStorage.getItem(nc)||""}catch{return""}}function d_(n){try{n?localStorage.setItem(nc,n):localStorage.removeItem(nc)}catch{}}function zc(n){try{const t=JSON.parse(localStorage.getItem(`${lf}${n}`)||"{}");return t&&typeof t=="object"&&!Array.isArray(t)?t:{}}catch{return{}}}function cf(n,t){try{const e=`${lf}${n}`;Object.keys(t).length?localStorage.setItem(e,JSON.stringify(t)):localStorage.removeItem(e)}catch{}}function f_(){const n=crypto.getRandomValues(new Uint8Array(18));return Wa(n)}async function Iu({force:n=!1}={}){if(!n&&va)return va;const t=u_();let e=null;try{e=await Fs("/api/session",{method:"POST",body:t?{token:t}:{}})}catch(i){if(!t)throw i;e=await Fs("/api/session",{method:"POST",body:{}})}if(!e?.token)throw new mi("无法创建匿名访客会话，请稍后再试");return d_(e.token),va={token:e.token,name:String(e.name||"访客").trim().slice(0,24)||"访客"},va}const nl=new Map;async function hf(n){if(nl.has(n))return nl.get(n);const t=Xa(n);if(t.length!==32)throw new mi("分享密钥无效，无法读取许愿墙");const e=await crypto.subtle.importKey("raw",t,{name:"AES-GCM"},!1,["encrypt","decrypt"]);return nl.set(n,e),e}async function uf(n,t){const e=await hf(t),i=crypto.getRandomValues(new Uint8Array(12)),s=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:i},e,new TextEncoder().encode(JSON.stringify(n))));return`${sc}${Wa(i)}.${Wa(s)}`}async function p_(n,t){if(typeof n!="string"||!n.startsWith(sc))return"";const e=n.slice(sc.length).split(".");if(e.length!==2)return"";try{const i=await hf(t),s=Xa(e[0]),r=Xa(e[1]);if(s.length!==12||!r.length)return"";const a=await crypto.subtle.decrypt({name:"AES-GCM",iv:s},i,r);return new TextDecoder().decode(a)}catch{return""}}function m_(n){const t=Number(n);if(Number.isFinite(t)&&t>0){const i=new Date(t>1e11?t:t*1e3);if(!Number.isNaN(i.getTime()))return i.toISOString()}const e=new Date(n);return Number.isNaN(e.getTime())?new Date().toISOString():e.toISOString()}function rc(n,t,e=""){return{id:`guest-${n.id}`,remoteId:n.id,role:"guest",text:t,date:m_(n.created_at),author:String(n.author_name||"访客").trim().slice(0,24)||"访客",deleteKey:e}}function Lu(n){return`/api/embed/threads/${encodeURIComponent(n.threadId)}/comments?ctx=${encodeURIComponent(n.ctx)}&sort=new&limit=${of}`}async function g_({shareId:n,shareKey:t}){let e=await Ka(n),i;try{i=await Fs(Lu(e))}catch(h){if(!(h instanceof mi)||![401,403].includes(h.status))throw h;e=await Ka(n,{force:!0}),i=await Fs(Lu(e))}const r=(Array.isArray(i)?i:[]).filter(h=>h&&!h.is_deleted&&!h.parent_id&&(!h.status||h.status==="active")),a=[],o=await Promise.all(r.map(async h=>{const d=(await p_(h.body,t)).trim();if(!d)return null;let u=null;try{u=JSON.parse(d)}catch{}if(u&&typeof u=="object"&&u.v===1){if(typeof u.d=="string"&&typeof u.k=="string")return a.push({target:u.d,key:u.k}),null;if(typeof u.t=="string"){const g=br(u.t);return g?rc(h,g,String(u.k||"")):null}return null}const m=br(d);return m?rc(h,m):null})),l=new Map(o.filter(Boolean).map(h=>[h.remoteId,h]));for(const h of a){const d=l.get(h.target);d&&d.deleteKey&&d.deleteKey===h.key&&l.delete(h.target)}const c=zc(n);return[...l.values()].sort((h,d)=>new Date(d.date).getTime()-new Date(h.date).getTime()).slice(0,of).map(({deleteKey:h,...d})=>({...d,canDelete:!!(h&&c[d.remoteId]===h)}))}async function df(n,t){let e=await Ka(n),i=await Iu(),s=null;for(let r=0;r<2;r++)try{s=await Fs(`/api/embed/threads/${encodeURIComponent(e.threadId)}/comments`,{method:"POST",body:{ctx:e.ctx,token:i.token,content:t,parent_id:null}});break}catch(a){if(r===0&&a instanceof mi&&[401,403,404].includes(a.status)){e=await Ka(n,{force:!0}),i=await Iu({force:!0});continue}throw a}if(!s?.id)throw new mi("心愿没有成功钉上墙，请稍后再试");return{created:s,session:i}}async function v_({shareId:n,shareKey:t,text:e}){const i=f_(),s=await uf({v:1,t:e,k:i},t),{created:r,session:a}=await df(n,s),o=rc({id:r.id,created_at:r.created_at,author_name:a.name},e,i),l=zc(n);l[r.id]=i,cf(n,l);const{deleteKey:c,...h}=o;return{...h,canDelete:!0}}async function y_({shareId:n,shareKey:t,remoteId:e}){if(!e)throw new mi("没有找到要取下的心愿");const i=zc(n),s=i[e];if(!s)throw new mi("只能取下自己在这台设备上许下的心愿");const r=await uf({v:1,d:e,k:s},t);await df(n,r),delete i[e],cf(n,i)}const Du=[-2.6,-1.4,-2.1,1.2,2.5,1.8,-1.1,2.1,-2.3,1.5],Uu=[{paper:"#f3d9dc",pinA:"#e7a1a0",pinB:"#93464b"},{paper:"#dfeadb",pinA:"#b7d2aa",pinB:"#557755"},{paper:"#dceaf1",pinA:"#b0d1e0",pinB:"#4c7587"},{paper:"#ecdff1",pinA:"#d0b1dd",pinB:"#765781"},{paper:"#f6e6c2",pinA:"#f0cf7b",pinB:"#9b762a"},{paper:"#f6e0cf",pinA:"#efb28e",pinB:"#9b5b38"}],x_={paper:"#fbf0d0",pinA:"#ffe3a0",pinB:"#a96d21"};function b_(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Nu(n,t){const e=new Set(t.map(s=>s.id));return[...n.filter(s=>s.id.startsWith("guest-")&&!e.has(s.id)),...t].sort((s,r)=>new Date(r.date).getTime()-new Date(s.date).getTime())}function xe(n,t,e){const i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i}class __{constructor({modal:t,shared:e=!1,shareId:i="",shareKey:s="",ownerWishes:r=[],localWishes:a=[],onLocalWishesChange:o=()=>{},onWishAdded:l=()=>{},onNotice:c=()=>{}}={}){if(this.root=t,!this.root)throw new Error("wish wall modal missing");if(this.shared=!!e,this.shareId=i,this.shareKey=s,this.onLocalWishesChange=o,this.onWishAdded=l,this.onNotice=c,this.ownerWishes=$n(e?r:[]),this.localWishes=$n(e?[]:a),this.guestWishes=[],this.guestLoading=!1,this.guestLoaded=!1,this.guestError="",this.filter="all",this.pendingDeleteId="",this.deletingId="",this.submitting=!1,this.isOpen=!1,this.loadToken=0,this.returnFocus=null,this.el={card:this.root.querySelector(".wish-wall-card"),close:this.root.querySelector("#wishClose"),title:this.root.querySelector("#wishWallTitle"),subtitle:this.root.querySelector("#wishWallSubtitle"),total:this.root.querySelector("#wishWallTotal"),breakdown:this.root.querySelector("#wishWallBreakdown"),composerHint:this.root.querySelector("#wishComposerHint"),error:this.root.querySelector("#wishComposerError"),input:this.root.querySelector("#wishInput"),charCount:this.root.querySelector("#wishCharCount"),submit:this.root.querySelector("#wishSubmit"),toolbar:this.root.querySelector("#wishWallToolbar"),filters:this.root.querySelector("#wishWallFilters"),status:this.root.querySelector("#wishWallStatus"),board:this.root.querySelector("#wishWallBoard"),notes:this.root.querySelector("#wishWallNotes"),lights:this.root.querySelector("#wishWallLights"),footNote:this.root.querySelector("#wishWallFootNote")},!this.el.card||!this.el.notes||!this.el.input||!this.el.submit)throw new Error("wish wall elements missing");this.applyModeCopy(),this.renderLights(),this.bind(),this.updateCharCount()}applyModeCopy(){this.shared?(this.el.title.textContent="圣诞许愿墙",this.el.subtitle.textContent="写下你的心愿，也看看主人钉在这面墙上的愿望。",this.el.composerHint.textContent="许下的心愿会保存在这份分享里，所有打开链接的人都能看到。",this.el.footNote.textContent="主人的心愿为只读 · 访客可以许下新愿，但不能修改或删除主人的心愿",this.el.input.placeholder="写下一句祝福或心愿…",this.el.toolbar.hidden=!1):(this.el.title.textContent="我的许愿墙",this.el.subtitle.textContent="把心里的小愿望写在便利贴上，一枚一枚钉在星光里。",this.el.composerHint.textContent="心愿会保存在本机，并随下一次分享出现在许愿墙上。",this.el.footNote.textContent="所有心愿保存在本机 · 点击便利贴右上角 × 可取下心愿 · 分享时会一起带上",this.el.input.placeholder="愿新的一年，平安喜乐…",this.el.toolbar.hidden=!0)}renderLights(){if(!this.el.lights)return;this.el.lights.replaceChildren();const t=18,e=["#ffe4a6","#ffd078","#fff5da","#d5efc2"];for(let i=0;i<t;i++){const s=document.createElement("span");s.className="wish-bulb",s.style.setProperty("--x",`${(i+.5)/t*100}%`),s.style.setProperty("--y",`${9+Math.abs(Math.sin(i*.72))*8+i%3}px`),s.style.setProperty("--delay",`${i*.37%3.2}s`),s.style.setProperty("--color",e[i%e.length]),this.el.lights.appendChild(s)}}bind(){this.el.close?.addEventListener("click",()=>this.close()),this.root.addEventListener("click",t=>{t.target===this.root&&this.close()}),this.el.submit.addEventListener("click",()=>this.submit()),this.el.input.addEventListener("input",()=>{this.updateCharCount(),this.clearError()}),this.el.input.addEventListener("keydown",t=>{t.key==="Enter"&&!t.shiftKey&&!t.isComposing&&(t.preventDefault(),this.submit())}),this.el.filters?.addEventListener("click",t=>{const e=t.target.closest("[data-wish-filter]");e&&this.setFilter(e.dataset.wishFilter)}),this.el.notes.addEventListener("click",t=>{const e=t.target.closest("[data-wish-action]");if(!e)return;const i=e.dataset.wishAction;i==="ask-delete"?this.askDelete(e.dataset.wishId):i==="cancel-delete"?this.cancelDelete():i==="confirm-delete"?this.confirmDelete(e.dataset.wishId):i==="retry-guests"&&this.loadGuests()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&this.isOpen&&(t.preventDefault(),this.close())})}open(){this.isOpen||(this.isOpen=!0,this.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.filter="all",this.pendingDeleteId="",this.deletingId="",this.clearError(),this.applyModeCopy(),this.root.classList.add("open"),this.root.setAttribute("aria-hidden","false"),document.body.classList.add("wish-wall-open"),this.render(),this.el.board&&(this.el.board.scrollTop=0),this.shared&&this.loadGuests(),window.matchMedia("(min-width: 760px) and (pointer: fine)").matches&&window.setTimeout(()=>{this.isOpen&&this.el.input.focus({preventScroll:!0})},280))}close(){if(!this.isOpen)return;this.isOpen=!1,this.pendingDeleteId="",this.clearError(),this.root.classList.remove("open"),this.root.setAttribute("aria-hidden","true"),document.body.classList.remove("wish-wall-open"),this.el.input.blur();const t=this.returnFocus;this.returnFocus=null,t&&document.contains(t)&&window.setTimeout(()=>t.focus?.(),80)}setFilter(t){const e=["all","owner","guest"].includes(t)?t:"all";this.filter!==e&&(this.filter=e,this.pendingDeleteId="",this.render(),this.el.board&&(this.el.board.scrollTop=0))}updateCharCount(){if(!this.el.charCount)return;const t=Array.from(this.el.input.value||"").length;this.el.charCount.textContent=`${Math.min(t,ba)} / ${ba}`,this.el.charCount.classList.toggle("is-limit",t>=ba)}setError(t){this.el.error&&(this.el.error.textContent=t||"",this.el.error.hidden=!t)}clearError(){this.setError("")}setSubmitting(t){this.submitting!==t&&(this.submitting=t,this.el.submit.disabled=t,this.el.submit.classList.toggle("is-busy",t),this.el.submit.setAttribute("aria-busy",String(t)),this.el.submit.innerHTML=t?"正在钉上 <span>✦</span>":"钉上心愿 <span>✦</span>")}getOwnerList(){return this.shared?this.ownerWishes:this.localWishes}emitLocalChange(){this.onLocalWishesChange?.(this.localWishes.map(({id:t,text:e,date:i})=>({id:t,text:e,date:i})))}async loadGuests(){if(!this.shared||this.guestLoading)return;const t=++this.loadToken;this.guestLoading=!0,this.guestError="",this.render();try{const e=await g_({shareId:this.shareId,shareKey:this.shareKey});if(t!==this.loadToken)return;this.guestWishes=Nu(this.guestWishes,e),this.guestLoaded=!0,this.guestError=""}catch(e){if(t!==this.loadToken)return;this.guestError=e?.message||"访客心愿暂时没有取回，请稍后再试"}finally{t===this.loadToken&&(this.guestLoading=!1,this.render())}}async submit(){if(this.submitting)return;const t=br(this.el.input.value);if(!t){this.setError("先写下一枚心愿吧 ✦"),this.el.input.focus();return}this.clearError(),this.setSubmitting(!0);try{let e;if(this.shared)e=await v_({shareId:this.shareId,shareKey:this.shareKey,text:t}),this.guestWishes=Nu([e],this.guestWishes),this.guestLoaded=!0,this.guestError="",this.filter="all";else{if(this.localWishes.length>=Cs)throw new Error(`许愿墙最多保留 ${Cs} 枚心愿，可以先取下几枚旧愿`);e=kf(t),this.localWishes=[e,...this.localWishes],this.emitLocalChange(),this.filter="all"}this.el.input.value="",this.updateCharCount(),this.render({revealId:e.id}),this.onWishAdded?.(t)}catch(e){this.setError(e?.message||"许愿失败，请稍后再试")}finally{this.setSubmitting(!1),this.isOpen&&this.el.input.focus({preventScroll:!0})}}askDelete(t){!t||this.deletingId||!(this.shared?this.guestWishes.some(i=>i.id===t&&i.canDelete):this.localWishes.some(i=>i.id===t))||(this.pendingDeleteId=t,this.render(),window.requestAnimationFrame(()=>{this.el.notes.querySelector('[data-wish-action="cancel-delete"]')?.focus?.()}))}cancelDelete(){this.pendingDeleteId&&(this.pendingDeleteId="",this.render())}async confirmDelete(t){if(!t||this.deletingId)return;if(!this.shared){const i=this.localWishes.filter(s=>s.id!==t);if(i.length===this.localWishes.length)return;this.localWishes=i,this.pendingDeleteId="",this.emitLocalChange(),this.render();return}const e=this.guestWishes.find(i=>i.id===t);if(e?.canDelete){this.deletingId=t,this.clearError();try{await y_({shareId:this.shareId,shareKey:this.shareKey,remoteId:e.remoteId}),this.guestWishes=this.guestWishes.filter(i=>i.id!==t),this.pendingDeleteId="",this.deletingId="",this.render()}catch(i){this.deletingId="",this.pendingDeleteId="",this.setError(i?.message||"没能取下这枚心愿，请稍后再试"),this.render()}}}render({revealId:t=""}={}){if(!this.isOpen)return;const e=this.getOwnerList(),i=this.shared?this.guestWishes:[],s=e.length,r=i.length,a=s+r;if(this.el.total&&(this.el.total.textContent=String(a)),this.el.breakdown&&(this.el.breakdown.textContent=this.shared?`主人 ${s} 枚 · 访客 ${r} 枚`:"仅保存在本机"),this.el.toolbar&&(this.el.toolbar.hidden=!this.shared),this.el.filters)for(const v of this.el.filters.querySelectorAll("[data-wish-filter]")){const p=v.dataset.wishFilter,f=this.shared&&this.filter===p;v.classList.toggle("is-active",f),v.setAttribute("aria-selected",String(f));const b=v.querySelector("[data-wish-count]");b&&(b.textContent=String(p==="owner"?s:p==="guest"?r:a))}this.el.status&&(this.shared?this.guestError?this.el.status.textContent="访客心愿暂时未同步":this.guestLoading&&this.guestWishes.length?this.el.status.textContent="正在刷新访客心愿…":this.el.status.textContent="":this.el.status.textContent="");const o=!this.shared||this.filter==="all"||this.filter==="owner",l=this.shared&&(this.filter==="all"||this.filter==="guest"),c=o?e:[],h=l?i:[],d=l&&this.guestLoading&&!i.length,u=l&&!this.guestLoading&&!!this.guestError,m=document.createDocumentFragment();let g=0;if(d){const v=xe("div","wish-wall-state wish-wall-state--loading"),p=xe("span","wish-wall-spinner");p.setAttribute("aria-hidden","true"),v.append(p,xe("p","wish-wall-state-text","正在取回访客们的心愿…")),m.appendChild(v)}if(u){const v=xe("div","wish-wall-state wish-wall-state--error");v.append(xe("p","wish-wall-state-text",this.guestError||"访客心愿暂时没有取回"));const p=xe("button","wish-wall-retry","重新取回");p.type="button",p.dataset.wishAction="retry-guests",v.appendChild(p),m.appendChild(v)}for(const v of c)m.appendChild(this.buildNote(v,"owner",g++));for(const v of h)m.appendChild(this.buildNote(v,"guest",g++));if(g===0&&!d&&!u){const v=xe("div","wish-wall-state wish-wall-state--empty"),p=xe("span","wish-wall-empty-star","✦");p.setAttribute("aria-hidden","true");let f="许愿墙还空着，写下第一枚心愿吧。";this.shared&&this.filter==="guest"?f="还没有访客许下心愿，来当第一个吧。":this.shared&&this.filter==="owner"?f="主人还没有在这里留下心愿。":this.shared&&(f="这里还空着，写下第一枚心愿吧。"),v.append(p,xe("p","wish-wall-state-text",f)),m.appendChild(v)}this.el.notes.replaceChildren(m),t&&window.requestAnimationFrame(()=>{const v=Array.from(this.el.notes.querySelectorAll(".wish-note")).find(_=>_.dataset.wishId===t);if(!v||!this.el.board)return;v.classList.add("is-new");const p=this.el.board.getBoundingClientRect(),b=v.getBoundingClientRect().top-p.top+this.el.board.scrollTop;this.el.board.scrollTo({top:Math.max(0,b-60),behavior:"smooth"}),window.setTimeout(()=>v.classList.remove("is-new"),1800)})}buildNote(t,e,i){const s=e==="owner",r=b_(t.id),a=s?0:Math.max(0,this.guestWishes.findIndex(f=>f.id===t.id)),o=s?x_:Uu[a%Uu.length],l=Du[r%Du.length]*(s?.72:1),c=document.createElement("article");c.className=`wish-note wish-note--${e}`,c.dataset.wishId=t.id,c.setAttribute("aria-label",`${s?"主人":"访客"}的心愿：${t.text}`),c.style.setProperty("--tilt",`${l.toFixed(2)}deg`),c.style.setProperty("--note-paper",o.paper),c.style.setProperty("--pin-a",o.pinA),c.style.setProperty("--pin-b",o.pinB),c.style.setProperty("--i",String(Math.min(i,16)));const h=xe("span","wish-note-pin");h.setAttribute("aria-hidden","true"),c.appendChild(h);const d=xe("div","wish-note-top");let u="访客";s&&(u=this.shared?"✦ 主人的心愿":"✦ 我的心愿");const m=xe("span","wish-note-badge",u);d.appendChild(m);const g=this.shared?!s&&!!t.canDelete:s;if(g&&!(this.pendingDeleteId===t.id)){const b=xe("button","wish-note-delete","×");b.type="button",b.dataset.wishAction="ask-delete",b.dataset.wishId=t.id,b.disabled=this.deletingId===t.id,b.setAttribute("aria-label",`取下这枚心愿：${t.text.slice(0,16)}`),b.title="取下心愿",d.appendChild(b)}c.appendChild(d),c.appendChild(xe("p","wish-note-text",t.text));const v=xe("div","wish-note-foot");v.appendChild(xe("span","wish-note-date",zf(t.date)));let p="";if(s?p=this.shared?"— 主人":"— 我":p=`— ${t.author||"访客"}`,v.appendChild(xe("span","wish-note-sign",p)),c.appendChild(v),g&&this.pendingDeleteId===t.id){const f=xe("div","wish-note-confirm");f.append(xe("span","wish-note-confirm-text","要把这枚心愿取下来吗？"));const b=xe("div","wish-note-confirm-actions"),_=xe("button","wish-confirm-cancel","先留着");_.type="button",_.dataset.wishAction="cancel-delete";const E=xe("button","wish-confirm-yes","取下来");E.type="button",E.dataset.wishAction="confirm-delete",E.dataset.wishId=t.id,b.append(_,E),f.appendChild(b),c.appendChild(f)}return c}}const M_="golden-xmas-page-versions-v1",vi="versions",Os="snapshots",Ia="golden-xmas-pending-version-v1",ac="golden-xmas-open-share-after-version-v1",S_=40;let ur=null;function lo(){return"indexedDB"in window?ur||(ur=new Promise((n,t)=>{const e=indexedDB.open(M_,1);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(vi)||i.createObjectStore(vi,{keyPath:"id"}),i.objectStoreNames.contains(Os)||i.createObjectStore(Os,{keyPath:"id"})},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error||new Error("无法打开版本库")),e.onblocked=()=>t(new Error("版本库被其他页面占用"))}).catch(n=>{throw ur=null,n}),ur):Promise.reject(new Error("IndexedDB unavailable"))}async function Ys(n,t,e){const i=await lo();return new Promise((s,r)=>{const a=i.transaction(n,t);let o=null;try{o=e(a)}catch(l){r(l);return}a.oncomplete=()=>s(o),a.onerror=()=>r(a.error||new Error("版本库操作失败")),a.onabort=()=>r(a.error||new Error("版本库操作被中止"))})}function Gc(n){return new Promise((t,e)=>{n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error||new Error("版本库读取失败"))})}function Fi(n){return String(n||"").replace(/\s+/g," ").trim().slice(0,S_)}function Vc(n,t=!1){const e=new Date(n||Date.now());if(Number.isNaN(e.getTime()))return"";const i=r=>String(r).padStart(2,"0"),s=`${i(e.getMonth()+1)}-${i(e.getDate())} ${i(e.getHours())}:${i(e.getMinutes())}`;return t?`${e.getFullYear()}-${s}`:s}function w_(n){const t={};for(const e of Object.keys(n?.memory?.albums||{})){const i=n.memory.albums[e];i&&(t[e]=i.default?{default:!0,orbSize:i.orbSize}:{default:!1,orbSize:i.orbSize,photos:(i.photos||[]).map(s=>({label:s.label,isUser:s.isUser,meta:s.meta,orbRadius:s.orbRadius,baseX:s.baseX,baseY:s.baseY,baseZ:s.baseZ,phase:s.phase,floatSpeed:s.floatSpeed,displayImage:s.displayImage,shareImage:s.shareImage||null}))})}return{settings:n?.settings||{},wishes:n?.wishes||[],music:n?.music||null,memory:{version:n?.memory?.version,sizeVersion:n?.memory?.sizeVersion,albums:t}}}async function co(n){const t=JSON.stringify(w_(n));try{if(crypto?.subtle)return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(s=>s.toString(16).padStart(2,"0")).join("")}catch{}let e=2166136261;for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return`fnv-${(e>>>0).toString(16).padStart(8,"0")}`}async function Ur(){try{const n=await lo();return(await Ys([vi],"readonly",e=>Gc(e.objectStore(vi).getAll()))||[]).filter(e=>e&&e.id).sort((e,i)=>(i.createdAt||0)-(e.createdAt||0))}catch(n){return console.warn("[xmas] page versions read failed",n),[]}}async function ff(n){return n?(await lo(),Ys([vi],"readonly",t=>Gc(t.objectStore(vi).get(n)))):null}async function E_(n){return n?(await lo(),(await Ys([Os],"readonly",e=>Gc(e.objectStore(Os).get(n))))?.snapshot||null):null}async function ho(n){return n&&(await Ur()).find(e=>e.fingerprint===n)||null}async function uo({name:n,state:t,fingerprint:e,summary:i={},cover:s={},shares:r=[],thumbnail:a=""}){const o=Date.now(),l=`ver-${o.toString(36)}-${Math.random().toString(36).slice(2,8)}`,c=Fi(n)||`版本 · ${Vc(o)}`,h=(Array.isArray(r)?r:[]).filter(u=>u&&u.id&&u.url).map(u=>({...u})),d={id:l,name:c,createdAt:o,updatedAt:o,fingerprint:e,summary:{...i},cover:{...s},shares:h,thumbnail:typeof a=="string"?a:""};return await Ys([vi,Os],"readwrite",u=>{u.objectStore(vi).put(d),u.objectStore(Os).put({id:l,createdAt:o,snapshot:t})}),d}async function T_(n,t){const i=(await Ur()).find(a=>a.id===n);if(!i)return null;const s=(i.shares||[]).filter(a=>a.mode!==t.mode);s.push({...t});const r={...i,shares:s,thumbnail:t.thumbnail||i.thumbnail||"",updatedAt:Date.now()};return await Ys([vi],"readwrite",a=>a.objectStore(vi).put(r)),r}async function Hc(n,t){const e=Fi(t);if(!e)throw new Error("版本名称不能为空");const i=await ff(n);if(!i)return null;const s={...i,name:e,updatedAt:Date.now()};return await Ys([vi],"readwrite",r=>r.objectStore(vi).put(s)),s}function A_(n,t=""){try{localStorage.setItem(Ia,JSON.stringify({settings:n||{},versionName:t||"",at:Date.now()}))}catch{}}function C_(){try{const n=localStorage.getItem(Ia);if(!n)return null;localStorage.removeItem(Ia);const t=JSON.parse(n);return!t||typeof t!="object"||!t.settings||typeof t.settings!="object"?null:t}catch{try{localStorage.removeItem(Ia)}catch{}return null}}function P_(){try{sessionStorage.setItem(ac,"1")}catch{}}function R_(){try{const n=sessionStorage.getItem(ac)==="1";return n&&sessionStorage.removeItem(ac),n}catch{return!1}}const q=n=>document.querySelector(n),Zn=n=>[...document.querySelectorAll(n)],x={scene:q("#scene"),ambience:q("#ambience"),intro:q("#intro"),loading:q("#loading"),birthFlash:q("#birthFlash"),toast:q("#toast"),topHint:q("#topHint"),loadingText:q("#loadingText"),titleWrap:q("#titleWrap"),mainTitle:q("#mainTitle"),titleInk:q("#titleInk"),subTitle:q("#subTitle"),fireworkCopy:q("#fireworkCopy"),scatterBtn:q("#scatterBtn"),scatterLabel:q("#scatterLabel"),bottomTip:q("#bottomTip"),starHit:q("#starHit"),musicBtn:q("#musicBtn"),fullBtn:q("#fullBtn"),settingsBtn:q("#settingsBtn"),settingsPanel:q("#settingsPanel"),panelScrim:q("#panelScrim"),closeSettings:q("#closeSettings"),swatches:q("#swatches"),themeName:q("#themeName"),lightsSeg:q("#lightsSeg"),bgModeSeg:q("#bgModeSeg"),bgColorRow:q("#bgColorRow"),bgSwatches:q("#bgSwatches"),bgColorName:q("#bgColorName"),inputMain:q("#inputMain"),inputSub:q("#inputSub"),inputFireText:q("#inputFireText"),toggleFireText:q("#toggleFireText"),toggleMainTitle:q("#toggleMainTitle"),toggleSubTitle:q("#toggleSubTitle"),toggleGesture:q("#toggleGesture"),gestureGuideSettingsBtn:q("#gestureGuideSettingsBtn"),gestureGuideBtn:q("#gestureGuideBtn"),gestureGuideModal:q("#gestureGuideModal"),gestureGuideClose:q("#gestureGuideClose"),gestureHud:q("#gestureHud"),gestureVideo:q("#gestureVideo"),gesturePose:q("#gesturePose"),gestureStatus:q("#gestureStatus"),gestureMode:q("#gestureMode"),gestureHint:q("#gestureHint"),gestureHands:q("#gestureHands"),gestureClose:q("#gestureClose"),snowRange:q("#snowRange"),snowValue:q("#snowValue"),fireworkSeg:q("#fireworkSeg"),fwColorRow:q("#fwColorRow"),fwColor:q("#fwColor"),trackList:q("#trackList"),musicUploadBtn:q("#musicUploadBtn"),musicUploadCount:q("#musicUploadCount"),musicFileInput:q("#musicFileInput"),musicLibraryHelp:q("#musicLibraryHelp"),muteBtn:q("#muteBtn"),volumeRange:q("#volumeRange"),volumeValue:q("#volumeValue"),musicDock:q("#musicDock"),musicDockTitle:q("#musicDockTitle"),musicPickerBtn:q("#musicPickerBtn"),musicPickerScrim:q("#musicPickerScrim"),musicPickerPanel:q("#musicPickerPanel"),musicPickerClose:q("#musicPickerClose"),musicPickerList:q("#musicPickerList"),musicPickerTitle:q("#musicPickerTitle"),musicPickerArtist:q("#musicPickerArtist"),musicPickerToggle:q("#musicPickerToggle"),musicPickerPrev:q("#musicPickerPrev"),musicPickerNext:q("#musicPickerNext"),musicPickerMute:q("#musicPickerMute"),wishModal:q("#wishModal"),trackEditModal:q("#trackEditModal"),trackEditClose:q("#trackEditClose"),trackEditTitle:q("#trackEditTitle"),trackEditArtist:q("#trackEditArtist"),trackEditSave:q("#trackEditSave"),shareBtn:q("#shareBtn"),versionsBtn:q("#versionsBtn"),sharedBadge:q("#sharedBadge"),shareModal:q("#shareModal"),shareClose:q("#shareClose"),shareIntro:q("#shareIntro"),shareWorking:q("#shareWorking"),shareError:q("#shareError"),shareErrorText:q("#shareErrorText"),shareRetry:q("#shareRetry"),shareCancel:q("#shareCancel"),shareResult:q("#shareResult"),sharePoster:q("#sharePoster"),shareLink:q("#shareLink"),shareCopy:q("#shareCopy"),shareDownload:q("#shareDownload"),shareAgain:q("#shareAgain"),shareStart:q("#shareStart"),shareStartLabel:q("#shareStartLabel"),shareModeInputs:Zn('input[name="shareMode"]'),shareModeNote:q("#shareModeNote"),shareSummaryMode:q("#shareSummaryMode"),shareResultMode:q("#shareResultMode"),shareResultTip:q("#shareResultTip"),shareResultFoot:q("#shareResultFoot"),shareSummaryTracks:q("#shareSummaryTracks"),shareSummaryAlbums:q("#shareSummaryAlbums"),shareSummaryPhotos:q("#shareSummaryPhotos"),shareSaveVersion:q("#shareSaveVersion"),shareVersionName:q("#shareVersionName"),shareOpenVersions:q("#shareOpenVersions"),shareResultVersion:q("#shareResultVersion"),shareResultVersionText:q("#shareResultVersionText"),shareResultVersions:q("#shareResultVersions"),versionsModal:q("#versionsModal"),versionsClose:q("#versionsClose"),versionsList:q("#versionsList"),versionsCount:q("#versionsCount"),versionNameInput:q("#versionNameInput"),versionSaveBtn:q("#versionSaveBtn"),shareGate:q("#shareGate"),shareGateTitle:q("#shareGateTitle"),shareGateMessage:q("#shareGateMessage"),shareGateNote:q("#shareGateNote"),shareGateRetry:q("#shareGateRetry"),sharedViewNotice:q("#sharedViewNotice"),sharedEditActions:q("#sharedEditActions"),sharedResetEdits:q("#sharedResetEdits"),memoryShareBar:q("#memoryShareBar"),memoryShareNotice:q("#memoryShareNotice"),memoryShareReset:q("#memoryShareReset")};let Z=qf(),vr=$n(jf()),wi=Ps(Z),Gt=null,qe=null,qt=null,Me=null,me=null,fi=null,ya=null,Hn=null,La="",pf="",Es="",Wn={music:!1,memory:!1},Ar="readonly",Bu=!1,Cr=null,Ts=!1,oc=null,Xt=!1,lc=null,cc=null,gi=!1,Pr="",$e=!1,Ji="",On=[],sl="";const mf={readonly:{summary:"只读分享页",button:"生成只读分享与海报",result:"只读分享 · 仅查看",note:"访客可以正常浏览圣诞树、星河与回忆，并互动、许愿、播放音乐；但无法修改主副标题、开场祝福、音乐与回忆星河图片。",tip:"把海报或链接发给对方，扫码或打开链接即可进入只读网页。",foot:"每次分享都是独立快照；之后继续编辑当前网页不会自动更新已分享页面。",toast:"只读分享已保存，海报已生成"},editable:{summary:"可编辑分享页",button:"生成可编辑分享与海报",result:"可编辑分享 · 音乐与回忆可修改",note:"访客可更换音乐、添加 / 替换 / 删除回忆照片并调整玻璃球大小；主副标题与开场祝福仍保持作者原文。访客的修改仅保存在访客自己的浏览器中，不会改写原分享。",tip:"把海报或链接发给对方，扫码或打开链接即可进入可编辑分享：可更换音乐、编辑回忆星河，主副标题与开场文字保持原文。",foot:"每次分享都是独立快照；之后继续编辑当前网页不会自动更新已分享页面。访客修改仅保存在访客自己的浏览器中，不会写回此分享。",toast:"可编辑分享已保存，海报已生成"}};function yn(){return!Xt||Wn.music}function ja(){return!Xt||Wn.memory}function Wc(){return Xt&&(Wn.music||Wn.memory)}const gf=3800;let Fu=null,Rr=!0,As=0,Ou=0;function I_(n,t,e,i){const s=3*n,r=3*(e-n)-s,a=1-s-r,o=3*t,l=3*(i-t)-o,c=1-o-l,h=g=>((a*g+r)*g+s)*g,d=g=>((c*g+l)*g+o)*g,u=g=>(3*a*g+2*r)*g+s,m=g=>{let v=g;for(let p=0;p<8;p++){const f=h(v)-g;if(Math.abs(f)<1e-6)break;const b=u(v);if(Math.abs(b)<1e-6)break;v-=f/b}return v};return g=>d(m(g))}const L_=I_(.42,0,.58,1);function D_(){const n=x.mainTitle,t=n.textContent;if(!t)return null;const e=getComputedStyle(n),i=parseFloat(e.fontSize),s=e.fontFamily,r=parseFloat(e.letterSpacing)||0,a=parseFloat(e.paddingLeft),o=parseFloat(e.paddingTop),l=parseFloat(e.lineHeight),c=n.getBoundingClientRect(),h=Math.max(1,Math.round(c.width)),d=Math.max(1,Math.round(c.height)),u=2,m=Math.max(1,Math.ceil(c.width*u)),g=Math.max(1,Math.ceil(c.height*u)),v=document.createElement("canvas");v.width=m,v.height=g;const p=v.getContext("2d");p.scale(u,u),p.font=`${i}px ${s}`;try{p.letterSpacing=`${r}px`}catch{}p.textAlign="left",p.textBaseline="alphabetic",p.fillStyle="#000";const f=p.measureText(t),b=f.actualBoundingBoxAscent||i*.8,_=f.actualBoundingBoxDescent||i*.3,E=b+_,C=o+(l-E)/2+b;p.fillText(t,a,C);const w=p.getImageData(0,0,m,g).data,A=Math.max(1,h),I=new Float64Array(A),V=new Float64Array(A);for(let L=0;L<g;L++)for(let z=0;z<m;z++){const U=w[(L*m+z)*4+3];if(U>24){const W=Math.min(A-1,Math.floor(z/u)),G=L/u;I[W]+=G*U,V[W]+=U}}const y=new Float32Array(A);let M=0;for(let L=0;L<A;L++)V[L]>0?(y[L]=I[L]/V[L],M=y[L]):y[L]=M;for(let L=0;L<A;L++)y[L]===0&&V[L]<=0&&L+1<A&&(y[L]=y[L+1]||0);const R=new Float32Array(A),D=6;for(let L=0;L<A;L++){let z=0,U=0;for(let W=Math.max(0,L-D);W<=Math.min(A-1,L+D);W++)z+=y[W],U++;R[L]=z/U}return{cols:A,yCent:R,width:h,height:d}}function Da(){return Rr&&(Fu=D_(),Rr=!1),Fu}function fo(){As&&cancelAnimationFrame(As),As=0,x.titleInk&&(x.titleInk.style.opacity="0")}function ku(){if(!x.titleInk)return;cancelAnimationFrame(As),Ou=performance.now();const n=Da();if(!n){x.titleInk.style.opacity="0";return}x.titleInk.style.opacity="0";const t=e=>{if(!x.titleWrap.classList.contains("show")){fo();return}const i=Math.min(1,(e-Ou)/gf),s=L_(i),r=n.width,a=Math.max(0,Math.min(r,1.06*s*r)),o=Math.max(0,Math.min(n.cols-1,Math.round(a))),l=n.yCent[o]||0,c=x.mainTitle.getBoundingClientRect(),h=x.titleWrap.getBoundingClientRect();x.titleInk.style.left=`${c.left-h.left+a}px`,x.titleInk.style.top=`${c.top-h.top+l}px`;let d=0;s<.02?d=s/.02:s<.94?d=1:d=Math.max(0,(1-s)/.06),x.titleInk.style.opacity=String(d),i<1?As=requestAnimationFrame(t):x.titleInk.style.opacity="0"};As=requestAnimationFrame(t)}let Ni=!1,Za=!1,Ir=!1,vf=!1,Ja=[],Yi=0;const U_=.12;let zu=0,fn=0,kn=0;function yf(n){const[t,e,i]=cl(n.main),s=document.documentElement.style;s.setProperty("--theme-main",n.main),s.setProperty("--theme-light",n.light),s.setProperty("--theme-accent",n.accent),s.setProperty("--theme-star",n.star),s.setProperty("--theme-rgb",`${t}, ${e}, ${i}`)}function Gu(n,{renderPanel:t=!0}={}){wi=n,yf(n),Gt?.setTheme(n),qe?.setTheme(n),t&&(x.themeName.textContent=n.name,Zn(".swatch").forEach(e=>e.classList.toggle("active",e.dataset.theme===n.id)));try{const e=document.querySelector('meta[name="theme-color"]');e&&e.setAttribute("content","#050507")}catch{}}function ge(){Xt||Kf(Z)}function Nt(n,t=2400){x.toast.textContent=n,x.toast.classList.add("show"),window.clearTimeout(zu),zu=window.setTimeout(()=>x.toast.classList.remove("show"),t)}function N_(){x.swatches.innerHTML="";for(const e of ll){const i=document.createElement("button");i.type="button",i.className=`swatch${e.id==="rainbow"?" rainbow":""}`,i.dataset.theme=e.id,i.style.setProperty("--swatch",e.main),i.title=e.name,i.setAttribute("aria-label",e.name),i.classList.toggle("active",wi.id===e.id),i.addEventListener("click",()=>{Z.themeId=e.id,Gu(Ps(Z)),ge()}),x.swatches.appendChild(i)}const n=document.createElement("label");n.className=`swatch custom${Z.themeId==="custom"?" active":""}`,n.title="自定义颜色",n.dataset.theme="custom",n.innerHTML='<span>✦</span><input type="color" value="'+(Z.customMain||"#ffd27a")+'" aria-label="自定义主题色" />',n.querySelector("input").addEventListener("input",e=>{Z.themeId="custom",Z.customMain=e.target.value,Gu(Ps(Z)),ge()}),x.swatches.appendChild(n)}function xf(){Zn("#lightsSeg button").forEach(n=>{const t=n.dataset.lights===Z.lightsMode;n.classList.toggle("active",t),n.onclick=()=>{Z.lightsMode=n.dataset.lights,xf(),Gt?.setLightsMode(),ge()}})}function bf(){Zn("#bgModeSeg button").forEach(n=>{const t=n.dataset.bgMode===Z.backgroundMode;n.classList.toggle("active",t),n.onclick=()=>{Z.backgroundMode=n.dataset.bgMode,bf(),Gt?.refreshBackground?.(),ge()}}),x.bgColorRow.classList.toggle("hidden",Z.backgroundMode!=="solid")}function _f(){if(!x.bgSwatches)return;const n=Mo.find(t=>t.value.toLowerCase()===String(Z.backgroundColor).toLowerCase())||Mo[0];Z.backgroundColor=n.value,x.bgColorName.textContent=n.name,x.bgSwatches.innerHTML="";for(const t of Mo){const e=document.createElement("button");e.type="button",e.className="swatch",e.dataset.bgColor=t.value,e.style.setProperty("--swatch",t.value),e.title=t.name,e.setAttribute("aria-label",t.name),e.classList.toggle("active",t.id===n.id),e.addEventListener("click",()=>{Z.backgroundColor=t.value,_f(),Gt?.refreshBackground?.(),ge()}),x.bgSwatches.appendChild(e)}}function hc(){Zn("#fireworkSeg button").forEach(n=>{const t=n.dataset.fw===Z.fireworkMode;n.classList.toggle("active",t),n.onclick=()=>{Z.fireworkMode=n.dataset.fw,hc(),qe?.setFireworkMode(Z.fireworkMode,Z.fireworkColor),ge()}}),x.fwColorRow.classList.toggle("hidden",Z.fireworkMode!=="custom"),x.fwColor.value=Z.fireworkColor}function Ii(){return Me?.tracks||Nc}function Mf(n){const t=document.createElement("button");return t.type="button",t.className=`track-btn${Z.musicTrack===n.id?" active":""}`,t.dataset.track=n.id,t.innerHTML='<span class="track-note">♪</span><span class="track-main"><span class="track-title"></span><span class="track-artist"></span></span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>',t.querySelector(".track-title").textContent=n.title,t.querySelector(".track-artist").textContent=n.artist,t.title=`${n.title} · ${n.artist}`,t.setAttribute("aria-label",`播放 ${n.title}，${n.artist}`),t.addEventListener("click",async()=>{Z.musicTrack=n.id,ge(),qt&&(await qt.selectTrack(n.id),qt.playing||await qt.play()),Si(qt?.state?.()||{playing:!1,muted:Z.muted,volume:Z.volume/100,trackId:Z.musicTrack})}),t}function B_(n){const t=document.createElement("div");if(t.className="track-row",t.dataset.track=n.id,t.appendChild(Mf(n)),!yn())return t;const e=document.createElement("div");if(e.className="track-actions",Me?.isProtected(n.id)){const i=document.createElement("span");i.className="track-default-mark",i.textContent="默认",i.title="默认曲目不可删除",e.appendChild(i)}else{const i=document.createElement("button");i.type="button",i.className="track-action",i.textContent="编辑",i.setAttribute("aria-label",`编辑 ${n.title} 的歌名和歌手`),i.addEventListener("click",r=>{r.stopPropagation(),O_(n)});const s=document.createElement("button");s.type="button",s.className="track-action danger",s.textContent="删除",s.setAttribute("aria-label",`删除 ${n.title}`),s.addEventListener("click",r=>{r.stopPropagation(),k_(n)}),e.append(i,s)}return t.appendChild(e),t}function F_(n=Ii()){const t=n.length;if(!yn()){x.musicLibraryHelp&&(x.musicLibraryHelp.textContent=`分享页曲目 · 共 ${t} 首 · 曲终自动播放下一首`);return}const e=Math.max(0,Ui-t),i=t>=Ui;x.musicUploadCount&&(x.musicUploadCount.textContent=`歌单 ${t} / ${Ui} 首`),x.musicUploadBtn&&(x.musicUploadBtn.disabled=Ts||i,x.musicUploadBtn.textContent=Ts?"上传中…":i?"歌单已满":"＋ 上传音乐"),x.musicFileInput&&(x.musicFileInput.disabled=Ts||i),x.musicLibraryHelp&&(x.musicLibraryHelp.textContent=Xt?`可编辑分享 · 修改仅保存在你的浏览器中 · 还可上传 ${e} 首 · 曲终自动播放下一首`:`内置歌曲也计入上限 · 还可上传 ${e} 首 · 曲终自动播放下一首`)}function ks(){const n=Ii();if(x.trackList){x.trackList.replaceChildren();for(const t of n)x.trackList.appendChild(B_(t))}if(x.musicPickerList){x.musicPickerList.replaceChildren();for(const t of n)x.musicPickerList.appendChild(Mf(t))}F_(n),Si(qt?.state?.()||{playing:!1,muted:Z.muted,volume:Z.volume/100,trackId:Z.musicTrack})}function O_(n){if(!yn()){Nt("当前分享为只读，不能编辑音乐");return}if(!n||Me?.isProtected(n.id)){Nt("默认曲目不可编辑");return}Cr=n.id,x.trackEditTitle.value=n.title,x.trackEditArtist.value=n.artist,x.trackEditModal.classList.add("open"),x.trackEditModal.setAttribute("aria-hidden","false"),window.setTimeout(()=>{x.trackEditTitle.focus(),x.trackEditTitle.select()},160)}function yr(){Cr=null,x.trackEditModal.classList.remove("open"),x.trackEditModal.setAttribute("aria-hidden","true")}async function Vu(n=null){if(oc=n,!fi)try{await Kc()}catch{}const t=fi?.resolveMode?.()||"other";Zn(".gesture-guide-section").forEach(e=>{e.classList.toggle("current",e.dataset.guideMode===t)}),x.gestureGuideModal.classList.add("open"),x.gestureGuideModal.setAttribute("aria-hidden","false"),window.setTimeout(()=>x.gestureGuideClose.focus(),160)}function rl(){x.gestureGuideModal.classList.remove("open"),x.gestureGuideModal.setAttribute("aria-hidden","true");const n=oc;oc=null,n?.isConnected&&n.focus()}async function Hu(){if(!yn()||!Cr||!Me)return;const n=x.trackEditTitle.value.trim(),t=x.trackEditArtist.value.trim()||"未知歌手";if(!n){Nt("请先填写歌曲名"),x.trackEditTitle.focus();return}const e=Cr;x.trackEditSave.disabled=!0;try{await Me.updateTrack(e,{title:n.slice(0,80),artist:t.slice(0,60)}),await qt?.updatePlaylist(Ii(),ti);const i=x.trackList?.scrollTop||0;yr(),ks(),x.trackList&&(x.trackList.scrollTop=i),Nt(Xt?"音乐信息已更新（仅保存在本机）":"音乐信息已更新")}catch(i){console.warn("[xmas] music edit failed",i),Nt("音乐信息保存失败，请重试")}finally{x.trackEditSave.disabled=!1}}async function k_(n){if(!yn()){Nt("当前分享为只读，不能删除音乐");return}if(!n||!Me)return;if(Me.isProtected(n.id)){Nt("默认曲目不可删除");return}const t=Xt?"此次删除仅保存在你的浏览器中，不会改写作者的原分享。":n.uploaded?"这首歌的上传文件也会从本机音乐库移除，删除后不可恢复。":"删除后这首歌将不再显示在歌单中。";if(!window.confirm(`${Xt?`从你的本机版本移除《${n.title}》吗？`:`确定删除《${n.title}》吗？`}
${t}`))return;const e=qt?.trackId===n.id,i=x.trackList?.scrollTop||0;try{const s=await Me.removeTrack(n.id);await qt?.updatePlaylist(Ii(),ti),s?.url&&URL.revokeObjectURL(s.url),Cr===n.id&&yr(),ks(),x.trackList&&(x.trackList.scrollTop=i),Nt(Xt?e?"已从本机版本删除，并切回默认曲目":"已从本机版本删除曲目":e?"已删除，并切回默认曲目":"已删除曲目")}catch(s){console.warn("[xmas] music delete failed",s),Nt("删除失败，请重试"),ks()}}function z_(n){return new Promise((t,e)=>{const i=new Audio;let s=!1;const r=(o,l)=>{s||(s=!0,window.clearTimeout(a),i.onloadedmetadata=null,i.onerror=null,i.removeAttribute("src"),i.load(),o?t():e(l))},a=window.setTimeout(()=>r(!1,new Error("读取音频超时")),15e3);i.preload="metadata",i.onloadedmetadata=()=>r(!0),i.onerror=()=>r(!1,new Error("当前浏览器无法播放该音频")),i.src=n})}async function G_(n){if(!yn()){Nt("当前分享为只读，不能上传音乐");return}if(Ts||!Me)return;const t=[...n];if(!t.length)return;const e=Ui-Ii().length;if(e<=0){Nt(`歌单已保存 ${Ui} 首音乐，请先删除一首再上传`);return}const i=t.slice(0,e),s=t.length-i.length;let r=0,a=0;Ts=!0,ks();for(const o of i){let l=null;try{if(!o.size)throw new Error("音频文件为空");const c=typeof o.type=="string"&&o.type.startsWith("audio/"),h=/\.(mp3|m4a|aac|ogg|oga|flac|wav|weba|opus|webm)$/i.test(o.name);if(!c&&!h)throw new Error("不是支持的音频文件");l=URL.createObjectURL(o),await z_(l);const d=(o.name.replace(/\.[^.]+$/,"").trim()||"未命名音乐").slice(0,80);await Me.addUpload({title:d,artist:"未知歌手",fileName:o.name,mime:o.type||"",size:o.size,blob:o},l),l=null,r+=1}catch(c){l&&URL.revokeObjectURL(l),a+=1,console.warn("[xmas] music upload skipped",o.name,c)}}Ts=!1,r&&await qt?.updatePlaylist(Ii(),ti),ks(),x.settingsPanel.classList.contains("open")&&x.trackList&&(x.trackList.scrollTop=x.trackList.scrollHeight),r&&Nt(Xt?`已上传 ${r} 首音乐（仅保存在本机）`:`已上传 ${r} 首音乐`),s&&Nt(`歌单最多保存 ${Ui} 首，已忽略 ${s} 个文件`,3600),a&&Nt(`${a} 个文件无法作为音乐播放或保存`,3600)}function Wu(n){if(!n)return;const t=n.querySelector(".track-btn.active");if(!t)return;const e=n.getBoundingClientRect(),i=t.getBoundingClientRect();i.top<e.top?n.scrollTop+=i.top-e.top:i.bottom>e.bottom&&(n.scrollTop+=i.bottom-e.bottom)}function Xc(){x.settingsPanel.classList.contains("open")&&Wu(x.trackList),x.musicPickerPanel.classList.contains("open")&&Wu(x.musicPickerList)}function Si(n){const t=!!n.playing,e=!!n.muted,i=Ii().find(o=>o.id===n.trackId),s=i?.title||"背景音乐",r=i?.artist||"",a=t?"暂停背景音乐":"播放背景音乐";x.musicBtn.classList.toggle("playing",t&&!e),x.musicBtn.classList.toggle("active",t&&!e),x.musicBtn.title=i?`${a} · ${i.title}`:a,x.musicBtn.setAttribute("aria-label",a),x.muteBtn.classList.toggle("muted",e),x.muteBtn.textContent=e?"×":"♪",x.volumeRange.value=String(Math.round((n.volume??.46)*100)),x.volumeValue.textContent=String(Math.round((n.volume??.46)*100)),Zn(".track-btn").forEach(o=>{o.classList.toggle("active",o.dataset.track===n.trackId),o.classList.toggle("playing",o.dataset.track===n.trackId&&t)}),x.musicDockTitle&&(x.musicDockTitle.textContent=s),x.musicPickerTitle&&(x.musicPickerTitle.textContent=s),x.musicPickerArtist&&(x.musicPickerArtist.textContent=r),x.musicPickerBtn&&(x.musicPickerBtn.setAttribute("aria-label",`打开背景音乐歌单，当前 ${s}`),x.musicPickerBtn.title=`背景音乐 · ${s}`),x.musicPickerToggle&&(x.musicPickerToggle.classList.toggle("playing",t),x.musicPickerToggle.setAttribute("aria-label",a),x.musicPickerToggle.title=t?"暂停":"播放"),x.musicPickerMute&&(x.musicPickerMute.classList.toggle("muted",e),x.musicPickerMute.textContent=e?"×":"♪",x.musicPickerMute.setAttribute("aria-label",e?"取消静音":"静音"),x.musicPickerMute.title=e?"取消静音":"静音"),Xc()}function Sf(){gn(),x.settingsPanel.classList.add("open"),x.panelScrim.classList.add("open"),x.settingsPanel.setAttribute("aria-hidden","false"),x.settingsBtn.classList.add("active"),document.body.classList.add("settings-open"),window.requestAnimationFrame(Xc)}function pn(){x.settingsPanel.classList.remove("open"),x.panelScrim.classList.remove("open"),x.settingsPanel.setAttribute("aria-hidden","true"),x.settingsBtn.classList.remove("active"),document.body.classList.remove("settings-open")}function V_(){const n=Wc();document.body.classList.add("shared-view"),document.body.classList.toggle("shared-editable",n),document.body.classList.toggle("shared-readonly",!n),document.body.classList.toggle("shared-edit-music",yn()),document.body.classList.toggle("shared-edit-memory",ja()),x.sharedBadge&&(x.sharedBadge.hidden=!1,x.sharedBadge.textContent=n?"可编辑分享":"只读分享",x.sharedBadge.classList.toggle("is-editable",n),x.sharedBadge.title=n?"可编辑分享 · 音乐与回忆可修改，文字保持作者原文":"只读分享 · 文字、音乐和回忆均不可修改"),x.shareBtn&&(x.shareBtn.hidden=!0),x.versionsBtn&&(x.versionsBtn.hidden=!0);for(const t of[x.inputMain,x.inputSub,x.inputFireText,x.toggleFireText,x.toggleMainTitle,x.toggleSubTitle])t&&(t.disabled=!0);x.musicUploadBtn&&!yn()&&(x.musicUploadBtn.disabled=!0),x.sharedViewNotice&&(x.sharedViewNotice.textContent=n?"可编辑分享 · 你可以更换音乐和回忆星河照片；主副标题、开场祝福保持作者原文。修改只保存在你的浏览器中，不会改写原分享。":"只读分享页 · 主副标题、开场祝福、音乐与回忆内容不可修改，其余体验正常可用。"),x.sharedEditActions&&(x.sharedEditActions.hidden=!n),x.memoryShareBar&&(x.memoryShareBar.hidden=!Xt),x.memoryShareNotice&&(x.memoryShareNotice.textContent=n?"可编辑分享 · 音乐与回忆的修改只保存在你的浏览器中，不会改写作者的原分享。":"只读分享 · 音乐与回忆照片由作者设置，不可修改。"),x.memoryShareReset&&(x.memoryShareReset.hidden=!n)}async function wf(){x.shareSummaryTracks&&(x.shareSummaryTracks.textContent=String(Ii().length)),x.shareSummaryAlbums&&(x.shareSummaryAlbums.textContent=String(Ri.length)),x.shareSummaryPhotos&&(x.shareSummaryPhotos.textContent="…");try{const n=me?await me.getTotalPhotoCount():0;x.shareSummaryPhotos&&(x.shareSummaryPhotos.textContent=String(n))}catch{x.shareSummaryPhotos&&(x.shareSummaryPhotos.textContent="—")}}function Lr(){const n=Ar==="editable"?"editable":"readonly";Ar=n;const t=mf[n];for(const e of x.shareModeInputs){const i=e.value===n;e.checked=i,e.closest(".share-mode-card")?.classList.toggle("is-selected",i)}x.shareSummaryMode&&(x.shareSummaryMode.textContent=t.summary),x.shareStartLabel&&(x.shareStartLabel.textContent=t.button),x.shareModeNote&&(x.shareModeNote.textContent=t.note),x.shareResultMode&&(x.shareResultMode.textContent=t.result,x.shareResultMode.classList.toggle("is-editable",n==="editable")),x.shareResultTip&&(x.shareResultTip.textContent=t.tip),x.shareResultFoot&&(x.shareResultFoot.textContent=t.foot)}function H_(n){Ar=n==="editable"?"editable":"readonly",Lr()}function xr(n){for(const[t,e]of[["intro",x.shareIntro],["working",x.shareWorking],["error",x.shareError],["result",x.shareResult]])e&&(e.hidden=t!==n)}function Qa(){Xt||gi||!x.shareModal||(pn(),gn(),gi=!1,Pr="",Ar="readonly",Lr(),x.shareSaveVersion&&(x.shareSaveVersion.checked=!0),x.shareVersionName&&(x.shareVersionName.value="",x.shareVersionName.disabled=!1),$c(null),x.shareStart.disabled=!1,x.shareClose.disabled=!1,wf(),xr("intro"),x.shareModal.classList.add("open"),x.shareModal.setAttribute("aria-hidden","false"))}function mn(){gi||!x.shareModal||(x.shareModal.classList.remove("open"),x.shareModal.setAttribute("aria-hidden","true"))}async function W_(){if(Pr)try{await navigator.clipboard.writeText(Pr),Nt("分享链接已复制")}catch{try{x.shareLink.focus(),x.shareLink.select(),document.execCommand("copy")?Nt("分享链接已复制"):Nt("请长按或手动复制分享链接",3200)}catch{Nt("请长按或手动复制分享链接",3200)}}}async function uc(){if(Xt||gi)return;const n=Ar==="editable"?"editable":"readonly",t=mf[n],e=!!x.shareSaveVersion?.checked,i=Fi(x.shareVersionName?.value||"");gi=!0,x.shareStart.disabled=!0,x.shareClose.disabled=!0;for(const s of x.shareModeInputs)s.disabled=!0;x.shareSaveVersion&&(x.shareSaveVersion.disabled=!0),x.shareVersionName&&(x.shareVersionName.disabled=!0),xr("working");try{const s=await i_({settings:Z,musicLibrary:Me,memoryGallery:me,wishes:vr,permissions:t_(n)}),r=await s_(s);let a;try{const{createSharePoster:l}=await Yu(async()=>{const{createSharePoster:c}=await import("./share-poster-BpOeDTIu.js");return{createSharePoster:c}},[],import.meta.url);a=await l({url:r.url,title:s.settings.mainTitle,subtitle:s.settings.subTitle,editable:n==="editable"})}catch(l){throw new Error(`分享已保存，但海报绘制失败：${l.message||"请重试"}`)}let o=null;if(e)try{let l="";try{l=await K_(a)}catch{l=""}o=await q_({name:i,share:{id:r.id,mode:n,url:r.url,createdAt:Date.now(),thumbnail:l}})}catch(l){console.warn("[xmas] save page version after share failed",l),o={error:l?.message||"未知错误"}}$c(o),Pr=r.url,x.sharePoster.src=a,x.shareLink.value=r.url,x.shareDownload.href=a,x.shareDownload.download="christmas-tree-share-poster.png",Lr(),xr("result"),o?.version?Nt(`${t.toast} · 已存入版本「${o.version.name}」`,3400):o?.error?Nt(`${t.toast} · 版本保存失败`,3600):Nt(t.toast)}catch(s){console.warn("[xmas] share publish failed",s),x.shareErrorText.textContent=s.message||"分享发布失败，请稍后重试",xr("error")}finally{gi=!1,x.shareStart.disabled=!1,x.shareClose.disabled=!1;for(const s of x.shareModeInputs)s.disabled=!1;x.shareSaveVersion&&(x.shareSaveVersion.disabled=!1),x.shareVersionName&&(x.shareVersionName.disabled=!x.shareSaveVersion?.checked)}}async function Xu(){if(!(!Xt||!Wc()||!Es)&&window.confirm(`恢复为作者分享的初始版本？
你在这台设备上对音乐与回忆星河所做的修改都会被清除，原分享不会受影响。`))try{me&&(me.readOnly=!0,await me.flushAlbumSave?.()),await Promise.all([Db(Es),ib(Es)]),window.location.reload()}catch(n){me&&(me.readOnly=!ja()),console.warn("[xmas] reset shared visitor edits failed",n),Nt("恢复原分享失败，请稍后重试",3600)}}const X_={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function un(n){return String(n??"").replace(/[&<>"']/g,t=>X_[t])}function xa(n,t){return typeof n=="string"&&/^#[0-9a-f]{6}$/i.test(n)?n:t}function $_(n){const t=n?.albums||{},e=Number(n?.defaultCount)||30;let i=0,s=0;for(const r of Ri){const a=t[r];a&&!a.default&&Array.isArray(a.photos)&&a.photos.length?(i+=a.photos.length,s+=a.photos.filter(o=>o?.isUser).length):i+=e}return{photos:i,userPhotos:s}}async function Nr(){if(Xt||!me||!Me)throw new Error("版本功能仅在作者本机编辑页可用");const n=await me.exportLocalVersion();if(!n||!n.albums)throw new Error("无法读取当前回忆相册");const t=await Me.exportSnapshot(),e={...Z,gestureEnabled:!1},i={settings:e,music:t,memory:n,wishes:$n(vr)},s=Ps(e),r=$_(n);return{state:i,summary:{tracks:Ii().length,albums:Ri.length,photos:r.photos,userPhotos:r.userPhotos,wishes:i.wishes.length},cover:{main:s.main,light:s.light,accent:s.accent,star:s.star,title:e.mainTitle||"Merry Christmas",subtitle:e.subTitle||""}}}async function po(n=""){const t=Vc(Date.now());if(n)return Fi(`${n} · ${t}`);const e=(await Ur()).length;return Fi(`第 ${e+1} 版 · ${t}`)}async function Y_(n=""){if(Xt)return null;const t=await Nr(),e=await co(t.state),i=await ho(e);return i||uo({name:await po(n),state:t.state,fingerprint:e,summary:t.summary,cover:t.cover})}async function q_({name:n="",share:t}){const e=await Nr(),i=await co(e.state),s=await ho(i);return s?{version:await T_(s.id,t)||s,created:!1}:{version:await uo({name:Fi(n)||await po(),state:e.state,fingerprint:i,summary:e.summary,cover:e.cover,shares:[t],thumbnail:t.thumbnail||""}),created:!0}}function K_(n){return new Promise(t=>{try{const e=new Image;e.onload=()=>{try{const i=document.createElement("canvas");i.width=270,i.height=360;const s=i.getContext("2d");s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(e,0,0,i.width,i.height),t(i.toDataURL("image/jpeg",.78))}catch{t("")}},e.onerror=()=>t(""),e.src=n}catch{t("")}})}async function j_(n,t,{openShare:e=!1}={}){if(!n||!n.memory||!n.memory.albums)throw new Error("版本内容不完整");const i={};for(const s of Ri){const r=n.memory.albums[s];if(!(!r||r.default)){if(!Array.isArray(r.photos)||r.photos.length<1||r.photos.length>50)throw new Error("版本相册内容异常");for(const a of r.photos)if(!a||typeof a.displayImage!="string"||!a.displayImage.startsWith("data:image/"))throw new Error("版本照片内容异常");i[s]={version:1,key:s,modified:!0,orbSize:Number(r.orbSize)||void 0,sizeVersion:Number(n.memory.sizeVersion)||2,photos:r.photos.map(a=>({...a,meta:{...a.meta||{}}})),updatedAt:Date.now()}}}me?.prepareForExternalReload?.(),await Wd(i),await Me.restoreOwnerFromSnapshot(n.music||{}),Zu($n(n.wishes)),A_(n.settings||{},t?.name||""),e&&P_(),window.location.reload()}async function dc(n,{openShare:t=!1}={}){if($e||Xt)return;const e=await ff(n);if(!e){Nt("版本不存在或已不可用",3200);return}Xn(!0,`正在准备「${e.name}」…`);try{const i=await E_(n);if(!i)throw new Error("版本内容缺失");const s=await Nr(),r=await co(s.state);if(await ho(r)||await uo({name:await po("切换前自动保存"),state:s.state,fingerprint:r,summary:s.summary,cover:s.cover}),e.fingerprint===r){Xn(!1),Dr(),Nt(`当前内容正是「${e.name}」，可直接继续编辑`,3e3),t&&Qa();return}await j_(i,e,{openShare:t})}catch(i){console.warn("[xmas] load page version failed",i),Xn(!1),Nt(`载入版本失败：${i?.message||"请稍后重试"}`,3600)}}function Xn(n,t=""){$e=!!n,x.versionsModal?.classList.toggle("is-busy",$e),x.versionSaveBtn&&(x.versionSaveBtn.disabled=$e,x.versionSaveBtn.textContent=$e?"正在处理…":"＋ 保存当前为版本"),x.versionNameInput&&(x.versionNameInput.disabled=$e),x.versionsClose&&(x.versionsClose.disabled=$e),$e&&t&&x.versionsCount&&(x.versionsCount.textContent=t)}function Z_(n,t){const e=un(n.name||"未命名版本"),i=Array.isArray(n.shares)?n.shares:[],s=n.summary||{},r=n.cover||{},a=un(r.title||"Merry Christmas"),o=un(r.subtitle||""),l=[`--v-main:${xa(r.main,"#ffd27a")}`,`--v-light:${xa(r.light,"#ffe9b8")}`,`--v-accent:${xa(r.accent,"#ff9a3c")}`,`--v-star:${xa(r.star,"#ffe9a0")}`].join(";"),c=typeof n.thumbnail=="string"&&n.thumbnail.startsWith("data:image/")?`<img class="version-cover-img" src="${un(n.thumbnail)}" alt="" />`:"",d=Ji===n.id?`<div class="version-rename-row">
         <input id="versionRenameInput" class="version-rename-input" type="text" maxlength="40" value="${e}" aria-label="版本名称" />
         <button class="version-mini-btn is-primary" type="button" data-action="rename-save">保存</button>
         <button class="version-mini-btn" type="button" data-action="rename-cancel">取消</button>
       </div>`:`<div class="version-title-row">
         <h3 class="version-name">${e}</h3>
         <button class="version-mini-btn" type="button" data-action="rename">重命名</button>
       </div>`,u=i.map(g=>{const v=g.mode==="editable";return`<div class="version-share-item">
          <span class="version-share-mode${v?" is-editable":""}">${v?"可编辑分享":"只读分享"}</span>
          <button class="version-link-btn" type="button" data-action="copy-share" data-url="${un(g.url||"")}">复制链接</button>
          <a class="version-link-btn" href="${un(g.url||"#")}" target="_blank" rel="noopener">打开分享页 ↗</a>
        </div>`}).join(""),m=c||`
    <span class="version-cover-kicker">CHRISTMAS EDITION</span>
    <strong class="version-cover-title">${a}</strong>
    <span class="version-cover-sub">${o||"回忆星河 · 圣诞夜"}</span>
    <span class="version-cover-star" aria-hidden="true">✦</span>`;return`<article class="version-card${t?" is-newest":""}" data-id="${un(n.id)}">
      <div class="version-cover" style="${l}">
        ${m}
        <div class="version-badges">
          ${t?'<span class="version-badge is-new">最新</span>':""}
          ${i.length?'<span class="version-badge is-shared">已分享</span>':""}
        </div>
      </div>
      <div class="version-body">
        ${d}
        <p class="version-meta">${un(Vc(n.createdAt))} · ${s.photos??"—"} 张回忆 · ${s.tracks??"—"} 首音乐 · ${s.wishes??0} 个心愿</p>
        <p class="version-subtitle">「${a}」${r.subtitle?` · ${o}`:""}</p>
        ${u?`<div class="version-shares">${u}</div>`:""}
        <div class="version-actions">
          <button class="version-action primary" type="button" data-action="load">载入编辑</button>
          <button class="version-action" type="button" data-action="share">${i.length?"再次分享此版":"载入并分享"}</button>
        </div>
      </div>
    </article>`}function to(n){if(On=Array.isArray(n)?n:[],x.versionsCount&&(x.versionsCount.textContent=`${On.length} 个版本`),!!x.versionsList){if(!On.length){x.versionsList.innerHTML=`<div class="versions-empty">
        <span class="versions-empty-star" aria-hidden="true">✦</span>
        <p>还没有保存的版本</p>
        <small>点击上方「保存当前为版本」，或直接分享当前页面。<br />以后每次分享、载入其他版本与恢复默认前，都会自动留存当时的一版。</small>
      </div>`;return}x.versionsList.innerHTML=On.map((t,e)=>Z_(t,e===0)).join(""),Ji&&window.setTimeout(()=>{const t=x.versionsList?.querySelector(".version-rename-input");t?.focus(),t?.select()},30)}}async function mo(){const n=await Ur();to(n)}async function Ua(){if(!(Xt||!x.versionsModal||$e)){pn(),gn(),x.shareModal?.classList.contains("open")&&!gi&&mn(),Ji="",x.versionNameInput&&(x.versionNameInput.value=""),x.versionsModal.classList.add("open"),x.versionsModal.setAttribute("aria-hidden","false"),x.versionsList&&(x.versionsList.innerHTML='<div class="versions-empty"><span class="versions-empty-star" aria-hidden="true">✦</span><p>正在读取本机版本…</p></div>'),Xn(!0,"正在读取版本…");try{await mo()}catch(n){console.warn("[xmas] read page versions failed",n),Nt("读取版本失败，请稍后重试",3200)}finally{Xn(!1)}x.versionNameInput&&window.setTimeout(()=>{!$e&&x.versionsModal?.classList.contains("open")&&x.versionNameInput.focus()},160)}}function Dr(){x.versionsModal&&(Ji="",x.versionsModal.classList.remove("open"),x.versionsModal.setAttribute("aria-hidden","true"),x.versionsModal.contains(document.activeElement)&&x.versionsBtn?.focus())}async function fc(){if($e||Xt)return;const n=Fi(x.versionNameInput?.value||"");Xn(!0,"正在保存当前编辑…");try{const t=await Nr(),e=await co(t.state),i=await ho(e);let s,r=!1,a=!1;i?n&&n!==i.name?(s=await Hc(i.id,n)||i,a=!0):s=i:(s=await uo({name:n||await po(),state:t.state,fingerprint:e,summary:t.summary,cover:t.cover}),r=!0),x.versionNameInput&&(x.versionNameInput.value=""),await mo(),Nt(r?`已保存版本「${s.name}」`:a?`已更新版本名称为「${s.name}」`:`当前内容与版本「${s.name}」一致`)}catch(t){console.warn("[xmas] save page version failed",t),Nt(`保存版本失败：${t?.message||"请检查浏览器存储空间"}`,3600)}finally{Xn(!1)}}function $c(n){if(x.shareResultVersion){if(!n){x.shareResultVersion.hidden=!0;return}if(x.shareResultVersion.hidden=!1,n.error){x.shareResultVersionText&&(x.shareResultVersionText.textContent=`分享已生成，但自动保存版本失败：${n.error}`),x.shareResultVersions&&(x.shareResultVersions.hidden=!0);return}x.shareResultVersions&&(x.shareResultVersions.hidden=!1),x.shareResultVersionText&&(x.shareResultVersionText.textContent=n.created?`已保存到我的版本「${n.version.name}」`:`已关联到我的版本「${n.version.name}」`)}}async function J_(n){if(n){try{await navigator.clipboard.writeText(n),Nt("分享链接已复制");return}catch{}try{const t=document.createElement("textarea");t.value=n,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const e=document.execCommand("copy");t.remove(),Nt(e?"分享链接已复制":"复制失败，请打开分享页后手动复制链接",3200)}catch{Nt("复制失败，请打开分享页后手动复制链接",3200)}}}async function Q_(n){const t=n.target.closest?.("[data-action]");if(!t||$e)return;const e=t.dataset.action,i=t.closest(".version-card"),s=i?.dataset.id||"";if(s)if(e==="load")await dc(s);else if(e==="share")await dc(s,{openShare:!0});else if(e==="rename")Ji=s,to(On);else if(e==="rename-cancel")Ji="",to(On);else if(e==="rename-save"){const r=i.querySelector(".version-rename-input"),a=Fi(r?.value||"");if(!a){Nt("请输入版本名称",2400),r?.focus();return}try{await Hc(s,a),Ji="",await mo(),Nt("版本已重命名")}catch(o){console.warn("[xmas] rename page version failed",o),Nt("重命名失败，请稍后重试",3e3)}}else e==="copy-share"&&await J_(t.dataset.url||"")}function tM(){x.versionsBtn?.addEventListener("click",n=>{n.stopPropagation(),Ua()}),x.versionsClose?.addEventListener("click",n=>{n.stopPropagation(),$e||Dr()}),x.versionsModal?.addEventListener("click",n=>{n.target===x.versionsModal&&!$e&&Dr()}),x.versionSaveBtn?.addEventListener("click",n=>{n.stopPropagation(),fc()}),x.versionNameInput?.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),fc())}),x.versionsList?.addEventListener("click",Q_),x.versionsList?.addEventListener("keydown",async n=>{const t=n.target;if(t?.classList?.contains("version-rename-input"))if(n.key==="Enter"){n.preventDefault(),n.stopPropagation();const i=t.closest(".version-card")?.dataset.id,s=Fi(t.value||"");if(!i)return;if(!s){Nt("请输入版本名称",2400);return}try{await Hc(i,s),Ji="",await mo(),Nt("版本已重命名")}catch(r){console.warn("[xmas] rename page version failed",r),Nt("重命名失败，请稍后重试",3e3)}}else n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),Ji="",to(On))}),x.shareSaveVersion?.addEventListener("change",()=>{x.shareVersionName&&(x.shareVersionName.disabled=!x.shareSaveVersion.checked)}),x.shareOpenVersions?.addEventListener("click",n=>{n.stopPropagation(),!gi&&(mn(),Ua())}),x.shareResultVersions?.addEventListener("click",n=>{n.stopPropagation(),!gi&&(mn(),Ua())})}function al(n){if(!n)return;const t=x.loadingText||document.getElementById("loadingText");t&&(t.textContent=n)}function eM(n,{retryable:t=!1}={}){x.shareGate&&(n&&x.shareGateMessage&&(x.shareGateMessage.textContent=n),x.shareGateTitle&&(x.shareGateTitle.innerHTML=t?"圣诞心意暂时<br />没能送达":"这份圣诞心意<br />需要分享权限"),x.shareGateNote&&(x.shareGateNote.textContent=t?"网络较慢或线路暂时不可用 · 可点击下方按钮重新读取":"没有找到有效的分享凭证 · 请向分享者确认链接或二维码"),x.shareGateRetry&&(x.shareGateRetry.hidden=!t),x.shareGate.classList.add("open"),x.shareGate.setAttribute("aria-hidden","false"),x.loading?.classList.add("done"),document.documentElement.classList.remove("boot-loading"))}function iM(){!Ni||!x.musicPickerPanel||(x.musicPickerPanel.classList.add("open"),x.musicPickerPanel.setAttribute("aria-hidden","false"),x.musicPickerBtn.setAttribute("aria-expanded","true"),document.body.classList.add("music-picker-open"),window.requestAnimationFrame(Xc))}function gn(){x.musicPickerPanel.classList.remove("open"),x.musicPickerPanel.setAttribute("aria-hidden","true"),x.musicPickerBtn.setAttribute("aria-expanded","false"),document.body.classList.remove("music-picker-open")}function nM(){x.musicPickerPanel.classList.contains("open")?gn():iM()}function sM(){Hn||!x.wishModal||(Hn=new __({modal:x.wishModal,shared:Xt,shareId:Xt?La:"",shareKey:Xt?pf:"",ownerWishes:Xt?lc?.wishes||[]:[],localWishes:vr,onLocalWishesChange:n=>{vr=$n(n),Zu(vr)},onWishAdded:n=>{Gt?.triggerWishBurst(),Hn?.isOpen||rM(n)}}))}function Ef(){!Gt||Gt.phase!=="tree"||!Hn||Hn.open()}function Tf(){Hn?.close()}function rM(n){const t=x.starHit.getBoundingClientRect(),e=document.createElement("div");e.className="wish-float",e.textContent=n,e.style.left=`${t.left+t.width/2}px`,e.style.top=`${t.top+t.height/2}px`,document.getElementById("app").appendChild(e),window.setTimeout(()=>e.remove(),4200)}function go(n){n==="scatter"?(x.topHint.textContent="拖动 旋转 · 缩放 · 点击行星 / 核心 进入回忆",x.scatterLabel.textContent="聚拢圣诞树",x.bottomTip.textContent="拖动旋转 · 缩放 · 点击行星/核心进入回忆 · 空白处聚拢",x.titleWrap.classList.remove("show")):(n==="tree"||n==="build")&&(x.topHint.textContent="点击 散开 / 聚拢 · 拖动 旋转 · 树顶星 · 许愿墙",x.scatterLabel.textContent="散开成星河",x.bottomTip.textContent="拖动旋转 · 滚轮缩放 · 点击树身散开")}function Af(){for(const n of Ja)window.clearTimeout(n);Ja=[],Yi&&cancelAnimationFrame(Yi),Yi=0}function aM(){Af(),Za=!0,Ir=!1,fo(),x.titleWrap.classList.remove("show"),x.titleWrap.classList.add("soft-return"),x.titleWrap.offsetWidth;let n=!1;const t=()=>{n||Gt?.phase!=="tree"||(n=!0,Yi&&(cancelAnimationFrame(Yi),Yi=0),x.titleWrap.classList.add("show"),Ir=!0,Ja.push(window.setTimeout(()=>{if(Gt?.phase==="tree"){if(Z.hideIntroText){zs();return}vo({soft:!0})}},220)))},e=()=>{if(Gt?.phase!=="tree"){Yi=0;return}const s=Gt?.getState?.()?.morph??Gt?.morph??1,r=!Gt?.layoutTransition;if(s<=U_&&r){t();return}Yi=requestAnimationFrame(e)};Yi=requestAnimationFrame(e),Ja.push(window.setTimeout(()=>{Gt?.phase==="tree"&&t()},3600))}function oM(n){n==="scatter"?uM():qc(),go(n),qe?.setGalaxyMode(n==="scatter"),n==="tree"&&(vf?aM():window.setTimeout(()=>{x.titleWrap.classList.add("show")},530)),n==="scatter"&&(Af(),x.titleWrap.classList.remove("show","soft-return"),x.fireworkCopy.classList.remove("soft-return"),zs(),fo(),qe?.clearText())}function lM(){const n=x.mainTitle;let t=!1,e=0;const i=()=>{window.setTimeout(()=>{Z.hideIntroText||Gt?.phase!=="tree"||Za||(Za=!0,vo({soft:x.titleWrap.classList.contains("soft-return")}))},150)},s=()=>{t||(t=!0,n.removeEventListener("animationend",r),window.clearTimeout(e),Ir=!0,i())},r=a=>{a.animationName==="titleWrite"&&s()};n.addEventListener("animationend",r),e=window.setTimeout(s,600+gf+400)}function cM(){go("tree"),vf=!0,x.titleWrap.classList.remove("soft-return"),Ir=!1,window.setTimeout(()=>x.titleWrap.classList.add("show"),600),lM()}async function pc(){if(!Ni){Ni=!0,document.body.classList.add("stage-live"),x.intro.classList.add("gone"),window.setTimeout(()=>{x.intro.style.display="none",document.body.classList.add("intro-done")},1100),x.birthFlash.classList.remove("play"),x.birthFlash.offsetWidth,x.birthFlash.classList.add("play"),window.setTimeout(()=>x.birthFlash.classList.remove("play"),1900),Gt?.enter(),qe?.setIntroMode(!1),qe?.start(),Z.gestureEnabled&&Kc().then(n=>{Z.gestureEnabled&&n?.start()}).catch(Pf);try{await qt?.unlock(),await qt?.play()}catch(n){console.warn("[xmas] audio unavailable",n)}go("tree"),Xt&&Wc()&&!Bu&&(Bu=!0,window.setTimeout(()=>{Nt("可编辑分享 · 音乐与回忆可修改，修改仅保存在本机",4200)},900)),window.setTimeout(()=>{x.loading.classList.add("done")},180)}}function Yc(){return me||(me=new Sb(q("#memoryCanvas"),{theme:wi,readOnly:Xt&&!ja(),snapshot:cc,storageScope:Xt&&ja()?Es:"",onBeforeResetDefault:async()=>{if(!Xt)try{await Y_("恢复默认前")}catch(n){throw console.warn("[xmas] auto save version before reset failed",n),new Error("当前版本自动保存失败，已取消恢复默认；请检查浏览器存储空间")}},onClose:()=>{document.body.classList.remove("memory-open"),Gt?.setPaused(!1)},onError:n=>Nt(n,3600),onNotice:n=>Nt(n,2800)}),me)}function Cf(n){if(!Ni)return;qc();const t=document.getElementById("app");t&&(t.scrollLeft=0,t.scrollTop=0),Yc(),me.setTheme(wi),me.open(n),document.body.classList.add("memory-open"),Gt?.setPaused(!0)}function hM(n){if(!Ni||!Gt||Gt.phase!=="scatter"||me?.opened)return!1;const t=Gt.getMemoryTargetByIndex(n);return t?(Cf(t),!0):!1}function qc(){fn&&(window.clearTimeout(fn),fn=0),kn&&(typeof window.cancelIdleCallback=="function"?window.cancelIdleCallback(kn):window.clearTimeout(kn),kn=0)}function uM(){qc(),fn=window.setTimeout(function n(){if(fn=0,!Ni||Gt?.phase!=="scatter"||me?.opened||me?.albumLoading)return;if((Gt?.morph??1)<.995){fn=window.setTimeout(n,140);return}if(Gt?.dragging||Gt.elapsed-Gt.lastInteraction<.8){fn=window.setTimeout(n,280);return}const t=()=>{if(kn=0,!(!Ni||Gt?.phase!=="scatter"||me?.opened||me?.albumLoading)){if(Gt?.dragging||Gt.elapsed-Gt.lastInteraction<.8){fn=window.setTimeout(n,280);return}Yc().prewarm()}};typeof window.requestIdleCallback=="function"?kn=window.requestIdleCallback(t,{timeout:700}):kn=window.setTimeout(t,90)},2600)}function $u(n){const t=n||"Merry Christmas";x.mainTitle.textContent=t,x.mainTitle.setAttribute("aria-label",t),Rr=!0}function ol(){x.titleWrap.classList.toggle("hide-main",!!Z.hideMainTitle),x.titleWrap.classList.toggle("hide-sub",!!Z.hideSubTitle)}function eo(){const n=(Z.fireworkText||"").split(/[\/｜|\n]/).map(i=>i.trim()).filter(Boolean).slice(0,5);let t=0;const e=n.map((i,s)=>{const r=document.createElement("span");r.className="fw-line";for(const a of Array.from(i)){const o=document.createElement("span");o.className="fw-char",o.textContent=a,o.style.setProperty("--i",String(t++)),o.style.setProperty("--line",String(s)),r.appendChild(o)}return r});return x.fireworkCopy.replaceChildren(...e),n.length}function zs(){x.fireworkCopy.classList.remove("show"),x.fireworkCopy.setAttribute("aria-hidden","true")}function vo({soft:n=!1}={}){if(Z.hideIntroText){zs();return}if(!eo()){zs();return}x.fireworkCopy.classList.toggle("soft-return",n),x.fireworkCopy.classList.remove("show"),x.fireworkCopy.offsetWidth,x.fireworkCopy.classList.add("show"),x.fireworkCopy.setAttribute("aria-hidden","false")}function dM(){yf(wi),N_(),xf(),bf(),_f(),hc(),ks(),x.inputMain.value=Z.mainTitle,x.inputSub.value=Z.subTitle,x.inputFireText.value=Z.fireworkText,eo(),x.toggleFireText.checked=!Z.hideIntroText,x.toggleMainTitle.checked=!Z.hideMainTitle,x.toggleSubTitle.checked=!Z.hideSubTitle,x.toggleGesture.checked=!!Z.gestureEnabled,$u(Z.mainTitle),x.subTitle.textContent=Z.subTitle||"为你点亮一棵圣诞树",ol(),x.snowRange.value=String(Z.snow),x.snowValue.textContent=ah(Z.snow),x.volumeRange.value=String(Z.volume),x.volumeValue.textContent=String(Z.volume),x.intro.addEventListener("click",pc),document.addEventListener("keydown",n=>{if((n.key==="Enter"||n.key===" ")&&(Ni||(n.preventDefault(),pc())),n.key==="Escape"){if(x.versionsModal?.classList.contains("open")){n.preventDefault(),n.stopPropagation(),$e||Dr();return}if(x.shareModal?.classList.contains("open")){n.preventDefault(),n.stopPropagation(),gi||mn();return}if(x.gestureGuideModal.classList.contains("open")){n.preventDefault(),n.stopPropagation(),rl();return}if(x.trackEditModal.classList.contains("open")){n.preventDefault(),n.stopPropagation(),yr();return}if(x.musicPickerPanel.classList.contains("open")){n.preventDefault(),n.stopPropagation(),gn();return}Tf(),pn()}}),x.settingsBtn.addEventListener("click",n=>{n.stopPropagation(),x.settingsPanel.classList.contains("open")?pn():Sf()}),x.closeSettings.addEventListener("click",pn),x.panelScrim.addEventListener("click",pn),x.scatterBtn.addEventListener("click",n=>{n.stopPropagation(),Gt?.toggle()}),x.starHit.addEventListener("click",n=>{n.stopPropagation(),Ef()}),x.musicBtn.addEventListener("click",async n=>{n.stopPropagation(),qt&&(await qt.toggle(),Si(qt.state()))}),x.musicPickerBtn.addEventListener("click",n=>{n.stopPropagation(),nM()}),x.musicPickerClose.addEventListener("click",n=>{n.stopPropagation(),gn()}),x.musicPickerScrim.addEventListener("click",gn),x.musicPickerToggle.addEventListener("click",async n=>{n.stopPropagation(),qt&&(await qt.toggle(),Si(qt.state()))}),x.musicPickerPrev.addEventListener("click",async n=>{n.stopPropagation(),qt&&(await qt.previous(),Si(qt.state()))}),x.musicPickerNext.addEventListener("click",async n=>{n.stopPropagation(),qt&&(await qt.next(),Si(qt.state()))}),x.musicPickerMute.addEventListener("click",n=>{n.stopPropagation(),qt?.toggleMute(),Z.muted=qt?.state().muted??!Z.muted,ge(),Si(qt?.state?.()||{playing:!1,muted:Z.muted,volume:Z.volume/100,trackId:Z.musicTrack})}),x.fullBtn.addEventListener("click",async n=>{n.stopPropagation();try{document.fullscreenElement?(await document.exitFullscreen(),x.fullBtn.classList.remove("active")):(await document.documentElement.requestFullscreen(),x.fullBtn.classList.add("active"))}catch{Nt("当前浏览器不支持全屏")}}),document.addEventListener("fullscreenchange",()=>{x.fullBtn.classList.toggle("active",!!document.fullscreenElement)}),x.shareBtn?.addEventListener("click",n=>{n.stopPropagation(),Qa()}),x.shareClose?.addEventListener("click",mn),x.shareModal?.addEventListener("click",n=>{n.target===x.shareModal&&mn()}),x.shareStart?.addEventListener("click",uc),x.shareRetry?.addEventListener("click",uc),x.shareCancel?.addEventListener("click",mn),x.shareCopy?.addEventListener("click",W_),x.shareAgain?.addEventListener("click",()=>{gi||(Pr="",x.shareSaveVersion&&(x.shareSaveVersion.checked=!0,x.shareSaveVersion.disabled=!1),x.shareVersionName&&(x.shareVersionName.value="",x.shareVersionName.disabled=!1),$c(null),wf(),Lr(),xr("intro"))});for(const n of x.shareModeInputs)n.addEventListener("change",()=>{n.checked&&H_(n.value)});Lr(),x.sharedResetEdits?.addEventListener("click",n=>{n.stopPropagation(),Xu()}),x.memoryShareReset?.addEventListener("click",n=>{n.stopPropagation(),Xu()}),x.inputMain.addEventListener("input",n=>{Xt||(Z.mainTitle=n.target.value,$u(n.target.value),ge())}),x.inputSub.addEventListener("input",n=>{Xt||(Z.subTitle=n.target.value,x.subTitle.textContent=n.target.value,ge())}),x.inputFireText.addEventListener("input",n=>{if(Xt)return;Z.fireworkText=n.target.value,eo()||zs(),ge()}),x.toggleFireText.addEventListener("change",n=>{Xt||(Z.hideIntroText=!n.target.checked,ge(),Z.hideIntroText?(zs(),qe?.clearText()):Ni&&Gt?.phase==="tree"&&Ir&&(Za=!0,vo({soft:x.titleWrap.classList.contains("soft-return")})))}),x.toggleMainTitle.addEventListener("change",n=>{Xt||(Z.hideMainTitle=!n.target.checked,ol(),ge())}),x.toggleSubTitle.addEventListener("change",n=>{Xt||(Z.hideSubTitle=!n.target.checked,ol(),ge())}),x.toggleGesture.addEventListener("change",n=>{Z.gestureEnabled=n.target.checked,ge(),Z.gestureEnabled?Kc().then(t=>{Z.gestureEnabled&&Ni&&t?.start()}).catch(Pf):fi?.stop()}),x.snowRange.addEventListener("input",n=>{Z.snow=Number(n.target.value),x.snowValue.textContent=ah(Z.snow),qe?.setSnow(Z.snow),ge()}),x.fwColor.addEventListener("input",n=>{Z.fireworkColor=n.target.value,Z.fireworkMode!=="custom"&&(Z.fireworkMode="custom",hc()),qe?.setFireworkMode(Z.fireworkMode,Z.fireworkColor),ge()}),x.volumeRange.addEventListener("input",n=>{Z.volume=Number(n.target.value),Z.muted=Z.volume===0,x.volumeValue.textContent=String(Z.volume),qt?.setVolume(Z.volume/100),Z.muted&&qt?.setMuted(!0),ge(),Si(qt?.state?.()||{playing:!1,muted:Z.muted,volume:Z.volume/100,trackId:Z.musicTrack})}),x.muteBtn.addEventListener("click",()=>{qt?.toggleMute(),Z.muted=qt?.state().muted??!Z.muted,ge(),Si(qt?.state())}),x.musicUploadBtn.addEventListener("click",()=>{x.musicUploadBtn.disabled||x.musicFileInput.click()}),x.musicFileInput.addEventListener("change",async n=>{const t=[...n.target.files];n.target.value="",await G_(t)}),x.trackEditClose.addEventListener("click",yr),x.trackEditSave.addEventListener("click",Hu),x.trackEditModal.addEventListener("click",n=>{n.target===x.trackEditModal&&yr()});for(const n of[x.trackEditTitle,x.trackEditArtist])n.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),Hu())});x.gestureClose?.addEventListener("click",n=>{n.stopPropagation(),Z.gestureEnabled=!1,x.toggleGesture.checked=!1,ge(),fi?.stop()}),x.gestureClose?.addEventListener("pointerdown",n=>{n.stopPropagation()}),x.gestureGuideBtn?.addEventListener("click",n=>{n.stopPropagation(),Vu(x.gestureGuideBtn)}),x.gestureGuideBtn?.addEventListener("pointerdown",n=>{n.stopPropagation()}),x.gestureGuideSettingsBtn?.addEventListener("click",()=>{Vu(x.gestureGuideSettingsBtn)}),x.gestureGuideClose.addEventListener("click",rl),x.gestureGuideModal.addEventListener("click",n=>{n.target===x.gestureGuideModal&&rl()}),document.addEventListener("pointerdown",n=>{x.shareModal?.classList.contains("open")||x.gestureGuideModal.classList.contains("open")||x.trackEditModal.classList.contains("open")||(x.settingsPanel.classList.contains("open")&&!x.settingsPanel.contains(n.target)&&!x.settingsBtn.contains(n.target)&&!x.gestureHud.contains(n.target)&&pn(),x.musicPickerPanel.classList.contains("open")&&!x.musicPickerPanel.contains(n.target)&&!x.musicPickerBtn.contains(n.target)&&gn())})}async function Kc(){return fi||(ya||(ya=Yu(async()=>{const{GestureController:n}=await import("./gesture-BsUG98nn.js");return{GestureController:n}},[],import.meta.url).then(({GestureController:n})=>fi||(fi=new n({video:x.gestureVideo,hud:x.gestureHud,poseEl:x.gesturePose,statusEl:x.gestureStatus,modeEl:x.gestureMode,hintEl:x.gestureHint,handsEl:x.gestureHands,getScene:()=>Gt,getMemory:()=>me,openMemoryByIndex:hM,isBlocked:()=>x.settingsPanel.classList.contains("open")||document.body.classList.contains("music-picker-open")||!!document.querySelector(".modal.open"),onError:t=>{Z.gestureEnabled=!1,x.toggleGesture.checked=!1,ge(),Nt(t,3600)}}),window.addEventListener("pagehide",()=>fi?.stop()),fi)).catch(n=>{throw ya=null,n})),ya)}function Pf(n){console.warn("[xmas] gesture module load failed",n),Z.gestureEnabled=!1,x.toggleGesture&&(x.toggleGesture.checked=!1),ge(),Nt("手势交互模块加载失败，请检查网络后重试",3600)}async function fM(){document.documentElement.classList.remove("boot-loading"),x.shareGateRetry?.addEventListener("click",()=>{window.location.reload()});let n;try{n=await Qb({onStatus:al})}catch{n={kind:"locked",message:"暂时无法读取分享内容，请检查网络后重试。",retryable:!0}}if(n.kind==="locked"){eM(n.message,{retryable:!!n.retryable});return}if(n.kind==="shared"){Xt=!0,lc=n.snapshot,La=n.share?.id||"",pf=n.share?.key||"",Es=La?`share-${La}`:"",Wn=e_(n.snapshot),Ru(Z,n.snapshot.settings),wi=Ps(Z),document.body.classList.add("shared-view"),al("正在展开这份圣诞星河…");try{cc=await _b(n.snapshot.memory)}catch(t){console.warn("[xmas] memory snapshot unavailable",t),cc=null}Me=new Su(Wn.music?{visitorScope:Es}:{});try{await Me.loadSnapshot(n.snapshot.music),Me.visitorScope&&await Me.loadVisitorState(),Ii().some(t=>t.id===Z.musicTrack)||(Z.musicTrack=ti),al("正在点亮圣诞树…")}catch(t){console.warn("[xmas] music snapshot unavailable",t)}}else{const t=C_();t?.settings&&(Ru(Z,t.settings),wi=Ps(Z),sl=Fi(t.versionName||"")),Me=new Su,await Me.load()}dM(),tM(),Xt&&V_(),sM(),Yc();try{qe=new Xx(x.ambience,{settings:Z,theme:wi}),qt=new Eb({playlist:Ii(),volume:Z.volume,muted:Z.muted,trackId:Z.musicTrack,onStateChange:i=>{Z.volume=Math.round((i.volume??.46)*100),Z.muted=i.muted,Z.musicTrack=i.trackId,ge(),Si(i)},onError:i=>Nt(i,3600)}),Gt=new Hx(x.scene,{settings:Z,starElement:x.starHit,onPhase:oM,onTreeReady:cM,onMemoryRequest:Cf}),Gt.setTheme(wi),Gt.setLightsMode(),qe.setTheme(wi),qe.setSnow(Z.snow),qe.setFireworkMode(Z.fireworkMode,Z.fireworkColor),qe.start(),go("tree"),Z.muted&&x.muteBtn.classList.add("muted"),Si({playing:!1,muted:Z.muted,volume:Z.volume/100,trackId:Z.musicTrack}),document.fonts?.ready&&document.fonts.ready.then(()=>{Rr=!0,x.titleWrap.classList.contains("show")&&!x.titleWrap.classList.contains("soft-return")&&(Da(),ku()),window.setTimeout(()=>x.loading.classList.add("done"),120)}),window.setTimeout(()=>x.loading.classList.add("done"),700);let t=x.titleWrap.classList.contains("show");new MutationObserver(()=>{const i=x.titleWrap.classList.contains("show"),s=x.titleWrap.classList.contains("soft-return");i?!t&&!s&&(Da(),ku()):fo(),t=i}).observe(x.titleWrap,{attributes:!0,attributeFilter:["class"]}),window.addEventListener("resize",()=>{Rr=!0,x.titleWrap.classList.contains("show")&&!x.titleWrap.classList.contains("soft-return")&&Da()}),window.__tree={get scene(){return Gt},get ambience(){return qe},get audio(){return qt},get musicLibrary(){return Me},get gesture(){return fi},get wishWall(){return Hn},settings:()=>Z,theme:()=>wi,enter:pc,scatter:()=>Gt?.scatter(),gather:()=>Gt?.gather(),toggle:()=>Gt?.toggle(),openSettings:Sf,closeSettings:pn,openWish:Ef,closeWish:Tf,showText:i=>{i&&(Z.fireworkText=i,eo()),vo()},state:()=>Gt?.getState(),shared:()=>Xt,permissions:()=>Xt?{...Wn}:null,get memory(){return me},get sharedSnapshot(){return lc},openShare:Qa,closeShare:mn,publishShare:uc,versions:{list:Ur,open:Ua,close:Dr,saveCurrent:fc,load:dc,capture:Nr}},Xt||(sl&&window.setTimeout(()=>{Nt(`已载入版本「${sl}」 · 可继续修改并保存新版本`,3600)},850),R_()&&window.setTimeout(()=>{!Xt&&!gi&&!x.shareModal?.classList.contains("open")&&Qa()},1e3))}catch(t){console.error(t),x.loading.innerHTML='<span class="loading-star">✦</span><span>星光暂时无法点亮，请刷新页面重试</span>',x.loading.classList.remove("done")}}fM();export{Bn as S,Fn as a};
