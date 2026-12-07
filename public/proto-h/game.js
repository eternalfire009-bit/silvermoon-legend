var bo=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var fv=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function dv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function N0(){let n=Ma("canvas");return n.style.display="block",n}function Oo(...n){let e="THREE."+n.shift();ba?ba("log",e,...n):console.log(e,...n)}function D0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=D0(n);let e="THREE."+n.shift();if(ba)ba("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){n=D0(n);let e="THREE."+n.shift();if(ba)ba("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yr(...n){let e=n.join(" ");e in ug||(ug[e]=!0,Le(...n))}function U0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function ud(n,e){return(n%e+e)%e}function mv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function gv(n,e,t){return n!==e?(t-n)/(e-n):0}function No(n,e,t){return(1-t)*n+t*e}function xv(n,e,t,i){return No(n,e,1-Math.exp(-t*i))}function _v(n,e=1){return e-Math.abs(ud(n,e*2)-e)}function vv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Mv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function bv(n,e){return n+Math.random()*(e-n)}function Sv(n){return n*(.5-Math.random())}function Tv(n){n!==void 0&&(hg=n);let e=hg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wv(n){return n*Lo}function Ev(n){return n*Sr}function Av(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Rv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cv(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*u,o*l);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ku(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(n,e){if(e.constructor===Float32Array)return n;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function dd(n,e){if(e.constructor===Float32Array)return n;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function Iv(){let n={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=xa(s.r),s.g=xa(s.g),s.b=xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pn]:{primaries:e,whitePoint:i,transfer:Uo,toXYZ:dg,fromXYZ:pg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:dg,fromXYZ:pg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function of(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}function uf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function _f(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){mr.fromArray(n,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),c=e.dot(mr),l=t.dot(mr),u=i.dot(mr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function Sg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function $v(n,e,t,i,s,r,a,o){let c;if(e.side===Un?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Fi,o),c===null)return null;bc.copy(o),bc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(bc);return l<t.near||l>t.far?null:{distance:l,point:bc.clone(),object:n}}function Sc(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,_c),n.getVertexPosition(c,vc),n.getVertexPosition(l,yc);let u=$v(n,e,t,i,_c,vc,yc,Eg);if(u){let h=new F;Bs.getBarycoord(Eg,_c,vc,yc,h),s&&(u.uv=Bs.getInterpolatedAttribute(s,o,c,l,h,new Ve)),r&&(u.uv1=Bs.getInterpolatedAttribute(r,o,c,l,h,new Ve)),a&&(u.normal=Bs.getInterpolatedAttribute(a,o,c,l,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};Bs.getNormal(_c,vc,yc,f.normal),u.face=f,u.barycoord=h}return u}function Rc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if($c.fromBufferAttribute(o,s),qc.fromBufferAttribute(o,r),t.distanceSqToSegment($c,qc,Ef,Og)>i)return;Ef.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ef);if(!(l<e.near||l>e.far))return{distance:l,point:Og.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function kg(n,e,t,i,s,r,a){let o=Pf.distanceSqToPoint(n);if(o<t){let c=new F;Pf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Hg(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function En(n){let e={};for(let t=0;t<n.length;t++){let i=Br(n[t]);for(let s in i)e[s]=i[s]}return e}function Hg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function Fs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Po(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function ey(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Gg(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function ty(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}function z0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ny(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function iy(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=z0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=ny(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function Vg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Wg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function sy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hs;case"vector":case"vector2":case"vector3":case"vector4":return Ws;case"color":return jo;case"quaternion":return fs;case"bool":case"boolean":return us;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function ry(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sy(n.type);if(n.times===void 0){let i=[],s=[];ty(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Po(n.settings)&&(t.settings={inTangents:Fs(n.settings.inTangents,Float32Array),outTangents:Fs(n.settings.outTangents,Float32Array)}),t}function Xg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Jg(n,e){return n.distance-e.distance}function Ff(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ff(r[a],e,t,!0)}}function xd(n,e,t,i){let s=my(i);switch(t){case nd:return n*e;case pu:return n*e/s.components*s.byteLength;case mu:return n*e/s.components*s.byteLength;case $s:return n*e*2/s.components*s.byteLength;case gu:return n*e*2/s.components*s.byteLength;case id:return n*e*3/s.components*s.byteLength;case di:return n*e*4/s.components*s.byteLength;case xu:return n*e*4/s.components*s.byteLength;case ol:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vu:case Mu:return Math.max(n,16)*Math.max(e,8)/4;case _u:case yu:return Math.max(n,8)*Math.max(e,8)/2;case bu:case Su:case wu:case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tu:case hl:case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ku:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gu:case Vu:case Wu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xu:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fl:case qu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function my(n){switch(n){case Hn:case jf:return{byteLength:1,components:1};case Ha:case Qf:case wi:return{byteLength:2,components:1};case fu:case du:return{byteLength:2,components:4};case Ti:case hu:case Yn:return{byteLength:4,components:1};case ed:case td:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var jg,zf,Qg,al,e0,Ba,Fi,Un,_n,Lr,Xs,Nr,kf,Hf,t0,Dr,n0,i0,s0,r0,a0,o0,l0,c0,Gf,Vf,u0,h0,f0,d0,p0,m0,g0,x0,_0,Uc,Oc,Fc,_a,Bc,zc,kc,Hc,ou,v0,y0,Bi,Wf,Xf,$f,qf,Yf,Kf,Zf,Cf,M0,Jf,Ur,za,lu,cu,bi,oi,va,Ht,uu,Or,tn,ka,fi,Hn,jf,Qf,Ha,hu,Ti,Yn,wi,fu,du,Fr,ed,td,nd,id,di,as,ms,pu,mu,$s,gu,xu,ol,ll,cl,ul,_u,vu,yu,Mu,bu,Su,Tu,wu,Eu,hl,Au,Ru,Cu,Iu,Pu,Lu,Nu,Du,Uu,Ou,Fu,Bu,zu,ku,Hu,Gu,Vu,Wu,Xu,$u,fl,qu,dl,b0,S0,Mr,br,Nc,If,_r,vr,Do,Yu,T0,sd,pl,Ga,w0,ml,E0,gs,Bt,Pn,Uo,gt,Dc,A0,R0,C0,I0,rd,P0,L0,ad,od,ld,gl,cd,li,ya,ug,ba,O0,Si,Tn,hg,Lo,Sr,Zu,_d,Ve,pn,vd,F,rf,fg,yd,qe,af,dg,pg,it,ia,Gc,Pv,Sa,Lv,lf,nn,Md,Mt,Vc,qn,Fo,Wc,au,$e,sa,vi,Nv,Dv,Ls,lc,Wn,mg,gg,ci,Ta,Uv,xg,ra,Qi,cc,So,Ov,Fv,_g,vg,yg,Mg,Bv,aa,cf,bt,Ot,zv,wa,F0,Ns,uc,me,wn,Bo,zo,yi,es,hf,ts,oa,la,bg,ff,df,pf,mf,gf,xf,Bs,Ln,ns,Mi,hc,ca,ua,ha,Ds,Us,pr,To,fc,dc,mr,$t,pc,kv,Nt,ko,Ho,tt,Hv,wo,vf,zn,Gv,ai,yf,fa,Xn,Eo,dn,Ct,Ea,In,Aa,Mf,Vv,Wv,$n,Xv,Nn,is,bf,mc,gc,zs,zt,Tg,gr,xc,wg,_c,vc,yc,Sf,Mc,Eg,bc,Oe,Ao,Ag,Rg,qv,Cg,Tc,Tf,Ig,wf,Go,Ra,Ca,Pg,Yv,Vo,os,da,Lg,wc,Ng,Kv,Ro,Co,It,xr,Zv,Ec,ks,Dg,Xc,Hs,$c,qc,Ug,Io,Ac,Ef,Og,Tr,Fg,Bg,wr,Wo,Ia,zg,Pf,Cc,Ic,Er,Xo,$o,ls,qo,Yo,qt,Pa,Ko,Yt,Di,Zo,La,cs,ui,Gs,Vs,Na,B0,jv,Qv,hi,Yc,Ar,Dn,je,Kc,Zc,Ui,Jc,Jo,jc,Qc,kn,us,jo,hs,eu,fs,ds,Ws,Rr,Ni,tu,k0,Oi,ss,Lf,Da,pa,nu,Qo,Cr,el,Af,$g,qg,Ua,Pc,Lc,Li,tl,Os,Yg,Kg,en,Nf,nl,Df,il,Ir,Uf,Pr,ps,Rf,sl,ma,ga,Oa,iu,su,md,ay,gd,oy,ly,cy,uy,hy,fy,dy,Of,Tt,ru,py,Fa,Zg,rl,bd,Bf,Sd=bo(()=>{jg=0,zf=1,Qg=2,al=1,e0=2,Ba=3,Fi=0,Un=1,_n=2,Lr=0,Xs=1,Nr=2,kf=3,Hf=4,t0=5,Dr=100,n0=101,i0=102,s0=103,r0=104,a0=200,o0=201,l0=202,c0=203,Gf=204,Vf=205,u0=206,h0=207,f0=208,d0=209,p0=210,m0=211,g0=212,x0=213,_0=214,Uc=0,Oc=1,Fc=2,_a=3,Bc=4,zc=5,kc=6,Hc=7,ou=0,v0=1,y0=2,Bi=0,Wf=1,Xf=2,$f=3,qf=4,Yf=5,Kf=6,Zf=7,Cf="attached",M0="detached",Jf=300,Ur=301,za=302,lu=303,cu=304,bi=1e3,oi=1001,va=1002,Ht=1003,uu=1004,Or=1005,tn=1006,ka=1007,fi=1008,Hn=1009,jf=1010,Qf=1011,Ha=1012,hu=1013,Ti=1014,Yn=1015,wi=1016,fu=1017,du=1018,Fr=1020,ed=35902,td=35899,nd=1021,id=1022,di=1023,as=1026,ms=1027,pu=1028,mu=1029,$s=1030,gu=1031,xu=1033,ol=33776,ll=33777,cl=33778,ul=33779,_u=35840,vu=35841,yu=35842,Mu=35843,bu=36196,Su=37492,Tu=37496,wu=37488,Eu=37489,hl=37490,Au=37491,Ru=37808,Cu=37809,Iu=37810,Pu=37811,Lu=37812,Nu=37813,Du=37814,Uu=37815,Ou=37816,Fu=37817,Bu=37818,zu=37819,ku=37820,Hu=37821,Gu=36492,Vu=36494,Wu=36495,Xu=36283,$u=36284,fl=36285,qu=36286,dl=2200,b0=2201,S0=2202,Mr=2300,br=2301,Nc=2302,If=2303,_r=2400,vr=2401,Do=2402,Yu=2500,T0=2501,sd=0,pl=1,Ga=2,w0=3200,ml=0,E0=1,gs="",Bt="srgb",Pn="srgb-linear",Uo="linear",gt="srgb",Dc=7680,A0=519,R0=512,C0=513,I0=514,rd=515,P0=516,L0=517,ad=518,od=519,ld=35044,gl=35048,cd="300 es",li=2e3,ya=2001;ug={},ba=null;O0={[Uc]:Uc,[Fc]:kc,[Bc]:Bc,[_a]:zc,[Oc]:Oc,[kc]:Fc,[Hc]:Hc,[zc]:_a},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hg=1234567,Lo=Math.PI/180,Sr=180/Math.PI;Zu={DEG2RAD:Lo,RAD2DEG:Sr,generateUUID:zi,clamp:at,euclideanModulo:ud,mapLinear:mv,inverseLerp:gv,lerp:No,damp:xv,pingpong:_v,smoothstep:vv,smootherstep:yv,randInt:Mv,randFloat:bv,randFloatSpread:Sv,seededRandom:Tv,degToRad:wv,radToDeg:Ev,isPowerOfTwo:Av,ceilPowerOfTwo:Rv,floorPowerOfTwo:hd,setQuaternionFromProperEuler:Cv,normalize:dd,denormalize:fd},_d=class _d{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_d.prototype.isVector2=!0;Ve=_d,pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(h!==b||c!==f||l!==p||u!==g){let m=c*f+l*p+u*g+h*b;m<0&&(f=-f,p=-p,g=-g,b=-b,m=-m);let x=1-o;if(m<.9995){let S=Math.acos(m),A=Math.sin(S);x=Math.sin(x*S)/A,o=Math.sin(o*S)/A,c=c*x+f*o,l=l*x+p*o,u=u*x+g*o,h=h*x+b*o}else{c=c*x+f*o,l=l*x+p*o,u=u*x+g*o,h=h*x+b*o;let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-o*p,e[t+2]=l*g+u*p+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vd=class vd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rf.copy(this).projectOnVector(e),this.sub(rf)}reflect(e){return this.sub(rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vd.prototype.isVector3=!0;F=vd,rf=new F,fg=new pn,yd=class yd{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],b=s[0],m=s[3],x=s[6],S=s[1],A=s[4],v=s[7],R=s[2],C=s[5],y=s[8];return r[0]=a*b+o*S+c*R,r[3]=a*m+o*A+c*C,r[6]=a*x+o*v+c*y,r[1]=l*b+u*S+h*R,r[4]=l*m+u*A+h*C,r[7]=l*x+u*v+h*y,r[2]=f*b+p*S+g*R,r[5]=f*m+p*A+g*C,r[8]=f*x+p*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,p=l*r-a*c,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*l-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=f*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(af.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(af.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(af.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yd.prototype.isMatrix3=!0;qe=yd,af=new qe,dg=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pg=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=Iv();Gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ia===void 0&&(ia=Ma("canvas")),ia.width=e.width,ia.height=e.height;let s=ia.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ia}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rs(t[i]/255)*255):t[i]=rs(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pv=0,Sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(of(s[a].image)):r.push(of(s[a]))}else r=of(s);i.url=r}return t||(e.images[this.uuid]=i),i}};Lv=0,lf=new F,nn=class n extends Si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=tn,a=fi,o=di,c=Hn,l=n.DEFAULT_ANISOTROPY,u=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=zi(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lf).x}get height(){return this.source.getSize(lf).y}get depth(){return this.source.getSize(lf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Jf;nn.DEFAULT_ANISOTROPY=1;Md=class Md{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],b=c[2],m=c[6],x=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,v=(p+1)/2,R=(x+1)/2,C=(u+f)/4,y=(h+b)/4,E=(g+m)/4;return A>v&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=C/i,r=y/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=C/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=y/r,s=E/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-b)/S,this.z=(f-u)/S,this.w=Math.acos((l+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Md.prototype.isVector4=!0;Mt=Md,Vc=class extends Si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fo=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wc=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},au=class au{constructor(e,t,i,s,r,a,o,c,l,u,h,f,p,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,f,p,g,b,m)}set(e,t,i,s,r,a,o,c,l,u,h,f,p,g,b,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=u,x[10]=h,x[14]=f,x[3]=p,x[7]=g,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new au().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sa.setFromMatrixColumn(e,0).length(),r=1/sa.setFromMatrixColumn(e,1).length(),a=1/sa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,g=l*u,b=l*h;t[0]=f+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,g=l*u,b=l*h;t[0]=f-b*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+b,t[1]=c*h,t[5]=b*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+b,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nv,e,Dv)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ls.crossVectors(i,Wn),Ls.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ls.crossVectors(i,Wn)),Ls.normalize(),lc.crossVectors(Wn,Ls),s[0]=Ls.x,s[4]=lc.x,s[8]=Wn.x,s[1]=Ls.y,s[5]=lc.y,s[9]=Wn.y,s[2]=Ls.z,s[6]=lc.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],b=i[6],m=i[10],x=i[14],S=i[3],A=i[7],v=i[11],R=i[15],C=s[0],y=s[4],E=s[8],U=s[12],P=s[1],L=s[5],O=s[9],V=s[13],N=s[2],q=s[6],Z=s[10],X=s[14],ne=s[3],H=s[7],Y=s[11],j=s[15];return r[0]=a*C+o*P+c*N+l*ne,r[4]=a*y+o*L+c*q+l*H,r[8]=a*E+o*O+c*Z+l*Y,r[12]=a*U+o*V+c*X+l*j,r[1]=u*C+h*P+f*N+p*ne,r[5]=u*y+h*L+f*q+p*H,r[9]=u*E+h*O+f*Z+p*Y,r[13]=u*U+h*V+f*X+p*j,r[2]=g*C+b*P+m*N+x*ne,r[6]=g*y+b*L+m*q+x*H,r[10]=g*E+b*O+m*Z+x*Y,r[14]=g*U+b*V+m*X+x*j,r[3]=S*C+A*P+v*N+R*ne,r[7]=S*y+A*L+v*q+R*H,r[11]=S*E+A*O+v*Z+R*Y,r[15]=S*U+A*V+v*X+R*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],b=e[7],m=e[11],x=e[15],S=c*p-l*f,A=o*p-l*h,v=o*f-c*h,R=a*p-l*u,C=a*f-c*u,y=a*h-o*u;return t*(b*S-m*A+x*v)-i*(g*S-m*R+x*C)+s*(g*A-b*R+x*y)-r*(g*v-b*C+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],b=e[13],m=e[14],x=e[15],S=t*o-i*a,A=t*c-s*a,v=t*l-r*a,R=i*c-s*o,C=i*l-r*o,y=s*l-r*c,E=u*b-h*g,U=u*m-f*g,P=u*x-p*g,L=h*m-f*b,O=h*x-p*b,V=f*x-p*m,N=S*V-A*O+v*L+R*P-C*U+y*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/N;return e[0]=(o*V-c*O+l*L)*q,e[1]=(s*O-i*V-r*L)*q,e[2]=(b*y-m*C+x*R)*q,e[3]=(f*C-h*y-p*R)*q,e[4]=(c*P-a*V-l*U)*q,e[5]=(t*V-s*P+r*U)*q,e[6]=(m*v-g*y-x*A)*q,e[7]=(u*y-f*v+p*A)*q,e[8]=(a*O-o*P+l*E)*q,e[9]=(i*P-t*O-r*E)*q,e[10]=(g*C-b*v+x*S)*q,e[11]=(h*v-u*C-p*S)*q,e[12]=(o*U-a*L-c*E)*q,e[13]=(t*L-i*U+s*E)*q,e[14]=(b*A-g*R-m*S)*q,e[15]=(u*R-h*A+f*S)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,p=r*u,g=r*h,b=a*u,m=a*h,x=o*h,S=c*l,A=c*u,v=c*h,R=i.x,C=i.y,y=i.z;return s[0]=(1-(b+x))*R,s[1]=(p+v)*R,s[2]=(g-A)*R,s[3]=0,s[4]=(p-v)*C,s[5]=(1-(f+x))*C,s[6]=(m+S)*C,s[7]=0,s[8]=(g+A)*y,s[9]=(m-S)*y,s[10]=(1-(f+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sa.set(s[0],s[1],s[2]).length(),o=sa.set(s[4],s[5],s[6]).length(),c=sa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let l=1/a,u=1/o,h=1/c;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=li,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===li)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ya)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===li)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===ya)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};au.prototype.isMatrix4=!0;$e=au,sa=new F,vi=new $e,Nv=new F(0,0,0),Dv=new F(1,1,1),Ls=new F,lc=new F,Wn=new F,mg=new $e,gg=new pn,ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gg.setFromEuler(this),this.setFromQuaternion(gg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uv=0,xg=new F,ra=new pn,Qi=new $e,cc=new F,So=new F,Ov=new F,Fv=new pn,_g=new F(1,0,0),vg=new F(0,1,0),yg=new F(0,0,1),Mg={type:"added"},Bv={type:"removed"},aa={type:"childadded",child:null},cf={type:"childremoved",child:null},bt=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new ci,i=new pn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.multiply(ra),this}rotateOnWorldAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.premultiply(ra),this}rotateX(e){return this.rotateOnAxis(_g,e)}rotateY(e){return this.rotateOnAxis(vg,e)}rotateZ(e){return this.rotateOnAxis(yg,e)}translateOnAxis(e,t){return xg.copy(e).applyQuaternion(this.quaternion),this.position.add(xg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_g,e)}translateY(e){return this.translateOnAxis(vg,e)}translateZ(e){return this.translateOnAxis(yg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cc.copy(e):cc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(So,cc,this.up):Qi.lookAt(cc,So,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),ra.setFromRotationMatrix(Qi),this.quaternion.premultiply(ra.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mg),aa.child=e,this.dispatchEvent(aa),aa.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bv),cf.child=e,this.dispatchEvent(cf),cf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mg),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,Ov),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,Fv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bt.DEFAULT_UP=new F(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ot=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zv={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),x=this._getHandJoint(l,b);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},F0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},uc={h:0,s:0,l:0};me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=ud(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=uf(a,r,e+1/3),this.g=uf(a,r,e),this.b=uf(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=F0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return it.workingToColorSpace(wn.copy(this),e),Math.round(at(wn.r*255,0,255))*65536+Math.round(at(wn.g*255,0,255))*256+Math.round(at(wn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(wn.copy(this),t);let i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Bt){it.workingToColorSpace(wn.copy(this),e);let t=wn.r,i=wn.g,s=wn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(uc);let i=No(Ns.h,uc.h,t),s=No(Ns.s,uc.s,t),r=No(Ns.l,uc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new me;me.NAMES=F0;Bo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zo=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new F,es=new F,hf=new F,ts=new F,oa=new F,la=new F,bg=new F,ff=new F,df=new F,pf=new F,mf=new Mt,gf=new Mt,xf=new Mt,Bs=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yi.subVectors(s,t),es.subVectors(i,t),hf.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(es),c=yi.dot(hf),l=es.dot(es),u=es.dot(hf),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ts.x),c.addScaledVector(a,ts.y),c.addScaledVector(o,ts.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return mf.setScalar(0),gf.setScalar(0),xf.setScalar(0),mf.fromBufferAttribute(e,t),gf.fromBufferAttribute(e,i),xf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mf,r.x),a.addScaledVector(gf,r.y),a.addScaledVector(xf,r.z),a}static isFrontFacing(e,t,i,s){return yi.subVectors(i,t),es.subVectors(e,t),yi.cross(es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),yi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;oa.subVectors(s,i),la.subVectors(r,i),ff.subVectors(e,i);let c=oa.dot(ff),l=la.dot(ff);if(c<=0&&l<=0)return t.copy(i);df.subVectors(e,s);let u=oa.dot(df),h=la.dot(df);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(oa,a);pf.subVectors(e,r);let p=oa.dot(pf),g=la.dot(pf);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(la,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return bg.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(bg,o);let x=1/(m+b+f);return a=b*x,o=f*x,t.copy(i).addScaledVector(oa,a).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hc.copy(i.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),fc.subVectors(this.max,To),ca.subVectors(e.a,To),ua.subVectors(e.b,To),ha.subVectors(e.c,To),Ds.subVectors(ua,ca),Us.subVectors(ha,ua),pr.subVectors(ca,ha);let t=[0,-Ds.z,Ds.y,0,-Us.z,Us.y,0,-pr.z,pr.y,Ds.z,0,-Ds.x,Us.z,0,-Us.x,pr.z,0,-pr.x,-Ds.y,Ds.x,0,-Us.y,Us.x,0,-pr.y,pr.x,0];return!_f(t,ca,ua,ha,fc)||(t=[1,0,0,0,1,0,0,0,1],!_f(t,ca,ua,ha,fc))?!1:(dc.crossVectors(Ds,Us),t=[dc.x,dc.y,dc.z],_f(t,ca,ua,ha,fc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new F,new F,new F,new F,new F,new F,new F,new F],Mi=new F,hc=new Ln,ca=new F,ua=new F,ha=new F,Ds=new F,Us=new F,pr=new F,To=new F,fc=new F,dc=new F,mr=new F;$t=new F,pc=new Ve,kv=0,Nt=class extends Si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ld,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?Ku(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pc.fromBufferAttribute(this,t),pc.applyMatrix3(e),this.setXY(t,pc.x,pc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.array)}},ko=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ho=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},tt=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hv=new Ln,wo=new F,vf=new F,zn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(vf)),this.expandByPoint(wo.copy(e.center).sub(vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gv=0,ai=new $e,yf=new bt,fa=new F,Xn=new Ln,Eo=new Ln,dn=new F,Ct=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dv(e)?Ho:ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return yf.lookAt(e),yf.updateMatrix(),this.applyMatrix4(yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Eo.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Xn.min,Eo.min),Xn.expandByPoint(dn),dn.addVectors(Xn.max,Eo.max),Xn.expandByPoint(dn)):(Xn.expandByPoint(Eo.min),Xn.expandByPoint(Eo.max))}Xn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)dn.fromBufferAttribute(o,l),c&&(fa.fromBufferAttribute(e,l),dn.add(fa)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new F,c[U]=new F;let u=new F,h=new F,f=new F,p=new Ve,g=new Ve,b=new Ve,m=new F,x=new F;function S(U,P,L){l[U]=l[P]=l[L]=1,u.fromBufferAttribute(i,U),h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,L),p.fromBufferAttribute(r,U),g.fromBufferAttribute(r,P),b.fromBufferAttribute(r,L),h.sub(u),f.sub(u),g.sub(p),b.sub(p);let O=1/(g.x*b.y-b.x*g.y);isFinite(O)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(O),x.copy(f).multiplyScalar(g.x).addScaledVector(h,-b.x).multiplyScalar(O),o[U].add(m),o[P].add(m),o[L].add(m),c[U].add(x),c[P].add(x),c[L].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let U=0,P=A.length;U<P;++U){let L=A[U],O=L.start,V=L.count;for(let N=O,q=O+V;N<q;N+=3)S(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new F,R=new F,C=new F,y=new F;function E(U){C.fromBufferAttribute(s,U),y.copy(C);let P=o[U];v.copy(P),v.sub(C.multiplyScalar(C.dot(P))).normalize(),R.crossVectors(y,P);let O=R.dot(c[U])<0?-1:1;a.setXYZW(U,v.x,v.y,v.z,O)}for(let U=0,P=i.count;U<P;++U)l[U]&&E(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*u;for(let x=0;x<u;x++)f[g++]=l[p++]}return new Nt(f,u,h)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ld,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};In=new F,Aa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ku(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.data.array)}},Mf=new F,Vv=new F,Wv=new qe,$n=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mf.subVectors(i,t).cross(Vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Mf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wv.getNormalMatrix(e),s=this.coplanarPoint(Mf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xv=0,Nn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Xs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gf,this.blendDst=Vf,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dc,this.stencilZFail=Dc,this.stencilZPass=Dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $n().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},is=new F,bf=new F,mc=new F,gc=new F,zs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bf.copy(e).add(t).multiplyScalar(.5),mc.copy(t).sub(e).normalize(),gc.copy(this.origin).sub(bf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mc),o=gc.dot(this.direction),c=-gc.dot(mc),l=gc.lengthSq(),u=Math.abs(1-a*a),h,f,p,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let b=1/u;h*=b,f*=b,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bf).addScaledVector(mc,f),p}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,x=i.x-a.x,S=i.y-a.y,A=i.z-a.z,v=Math.abs(c),R=Math.abs(l),C=Math.abs(u),y,E,U,P,L,O,V,N,q,Z,X,ne;if(v>=R&&v>=C?(U=c,O=h,q=g,ne=x,c>=0?(y=l,E=u,P=f,L=p,V=b,N=m,Z=S,X=A):(y=u,E=l,P=p,L=f,V=m,N=b,Z=A,X=S)):R>=C?(U=l,O=f,q=b,ne=S,l>=0?(y=u,E=c,P=p,L=h,V=m,N=g,Z=A,X=x):(y=c,E=u,P=h,L=p,V=g,N=m,Z=x,X=A)):(U=u,O=p,q=m,ne=A,u>=0?(y=c,E=l,P=h,L=f,V=g,N=b,Z=x,X=S):(y=l,E=c,P=f,L=h,V=b,N=g,Z=S,X=x)),U===0)return null;let H=y/U,Y=E/U,j=1/U,Ee=P-H*O,Xe=L-Y*O,ee=V-H*q,ye=N-Y*q,Re=Z-H*ne,Fe=X-Y*ne,Me=Re*ye-Fe*ee,Ze=Ee*Fe-Xe*Re,Wt=ee*Xe-ye*Ee;if(s){if(Me<0||Ze<0||Wt<0)return null}else if((Me<0||Ze<0||Wt<0)&&(Me>0||Ze>0||Wt>0))return null;let He=Me+Ze+Wt;if(He===0)return null;let vt=j*(Me*O+Ze*q+Wt*ne);return(He>0?vt<0:vt>0)?null:this.at(vt/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tg=new $e,gr=new zs,xc=new zn,wg=new F,_c=new F,vc=new F,yc=new F,Sf=new F,Mc=new F,Eg=new F,bc=new F,Oe=class extends bt{constructor(e=new Ct,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Mc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Sf.fromBufferAttribute(h,e),a?Mc.addScaledVector(Sf,u):Mc.addScaledVector(Sf.sub(t),u))}t.add(Mc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(xc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(xc,wg)===null||gr.origin.distanceToSquared(wg)>(e.far-e.near)**2))&&(Tg.copy(r).invert(),gr.copy(e.ray).applyMatrix4(Tg),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],x=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=S,R=A;v<R;v+=3){let C=o.getX(v),y=o.getX(v+1),E=o.getX(v+2);s=Sc(this,x,e,i,l,u,h,C,y,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,x=b;m<x;m+=3){let S=o.getX(m),A=o.getX(m+1),v=o.getX(m+2);s=Sc(this,a,e,i,l,u,h,S,A,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],x=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=S,R=A;v<R;v+=3){let C=v,y=v+1,E=v+2;s=Sc(this,x,e,i,l,u,h,C,y,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,x=b;m<x;m+=3){let S=m,A=m+1,v=m+2;s=Sc(this,a,e,i,l,u,h,S,A,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Ao=new Mt,Ag=new Mt,Rg=new Mt,qv=new Mt,Cg=new $e,Tc=new F,Tf=new zn,Ig=new $e,wf=new zs,Go=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cf,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Tc),this.boundingSphere.expandByPoint(Tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tf.copy(this.boundingSphere),Tf.applyMatrix4(s),e.ray.intersectsSphere(Tf)!==!1&&(Ig.copy(s).invert(),wf.copy(e.ray).applyMatrix4(Ig),!(this.boundingBox!==null&&wf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===M0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Ag.fromBufferAttribute(s.attributes.skinIndex,e),Rg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ao.copy(t),t.set(0,0,0,0)):(Ao.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Rg.getComponent(r);if(a!==0){let o=Ag.getComponent(r);Cg.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(qv.copy(Ao).applyMatrix4(Cg),a)}}return t.isVector4&&(t.w=Ao.w),t.applyMatrix4(this.bindMatrixInverse)}},Ra=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ca=class extends nn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Ht,u=Ht,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pg=new $e,Yv=new $e,Vo=class n{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new $e;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Yv;Pg.multiplyMatrices(o,t[r]),Pg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ca(t,e,e,di,Yn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new Ra),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},os=class extends Nt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},da=new $e,Lg=new $e,wc=[],Ng=new Ln,Kv=new $e,Ro=new Oe,Co=new zn,It=class extends Oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Kv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,da),Ng.copy(e.boundingBox).applyMatrix4(da),this.boundingBox.union(Ng)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,da),Co.copy(e.boundingSphere).applyMatrix4(da),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,da),Lg.multiplyMatrices(i,da),Ro.matrixWorld=Lg,Ro.raycast(e,wc);for(let a=0,o=wc.length;a<o;a++){let c=wc[a];c.instanceId=r,c.object=this,t.push(c)}wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(s*this.count),s,this.count,pu,Yn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xr=new zn,Zv=new Ve(.5,.5),Ec=new F,ks=class{constructor(e=new $n,t=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],b=r[9],m=r[10],x=r[11],S=r[12],A=r[13],v=r[14],R=r[15];if(s[0].setComponents(l-a,p-u,x-g,R-S).normalize(),s[1].setComponents(l+a,p+u,x+g,R+S).normalize(),s[2].setComponents(l+o,p+h,x+b,R+A).normalize(),s[3].setComponents(l-o,p-h,x-b,R-A).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,p-f,x-m,R-v).normalize();else if(s[4].setComponents(l-c,p-f,x-m,R-v).normalize(),t===li)s[5].setComponents(l+c,p+f,x+m,R+v).normalize();else if(t===ya)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=Zv.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ec.x=s.normal.x>0?e.max.x:e.min.x,Ec.y=s.normal.y>0?e.max.y:e.min.y,Ec.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dg=new $e,Xc=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Dg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ks),i[s].setFromProjectionMatrix(Dg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ks),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},Hs=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$c=new F,qc=new F,Ug=new $e,Io=new zs,Ac=new zn,Ef=new F,Og=new F,Tr=class extends bt{constructor(e=new Ct,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)$c.fromBufferAttribute(t,s-1),qc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=$c.distanceTo(qc);e.setAttribute("lineDistance",new tt(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(s),Ac.radius+=r,e.ray.intersectsSphere(Ac)===!1)return;Ug.copy(s).invert(),Io.copy(e.ray).applyMatrix4(Ug);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let x=u.getX(b),S=u.getX(b+1),A=Rc(this,e,Io,c,x,S,b);A&&t.push(A)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(p),x=Rc(this,e,Io,c,b,m,g-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let x=Rc(this,e,Io,c,b,b+1,b);x&&t.push(x)}if(this.isLineLoop){let b=Rc(this,e,Io,c,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Fg=new F,Bg=new F,wr=class extends Tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Fg.fromBufferAttribute(t,s),Bg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fg.distanceTo(Bg);e.setAttribute("lineDistance",new tt(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wo=class extends Tr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ia=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zg=new $e,Pf=new zs,Cc=new zn,Ic=new F,Er=class extends bt{constructor(e=new Ct,t=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,e.ray.intersectsSphere(Cc)===!1)return;zg.copy(s).invert(),Pf.copy(e.ray).applyMatrix4(zg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,b=p;g<b;g++){let m=l.getX(g);Ic.fromBufferAttribute(h,m),kg(Ic,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,b=p;g<b;g++)Ic.fromBufferAttribute(h,g),kg(Ic,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Xo=class extends nn{constructor(e=[],t=Ur,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$o=class extends nn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ls=class extends nn{constructor(e,t,i=Ti,s,r,a,o=Ht,c=Ht,l,u=as,h=1){if(u!==as&&u!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qo=class extends ls{constructor(e,t=Ti,i=Ur,s,r,a=Ht,o=Ht,c,l=as){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yo=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qt=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function g(b,m,x,S,A,v,R,C,y,E,U){let P=v/y,L=R/E,O=v/2,V=R/2,N=C/2,q=y+1,Z=E+1,X=0,ne=0,H=new F;for(let Y=0;Y<Z;Y++){let j=Y*L-V;for(let Ee=0;Ee<q;Ee++){let Xe=Ee*P-O;H[b]=Xe*S,H[m]=j*A,H[x]=N,l.push(H.x,H.y,H.z),H[b]=0,H[m]=0,H[x]=C>0?1:-1,u.push(H.x,H.y,H.z),h.push(Ee/y),h.push(1-Y/E),X+=1}}for(let Y=0;Y<E;Y++)for(let j=0;j<y;j++){let Ee=f+j+q*Y,Xe=f+j+q*(Y+1),ee=f+(j+1)+q*(Y+1),ye=f+(j+1)+q*Y;c.push(Ee,Xe,ye),c.push(Xe,ee,ye),ne+=6}o.addGroup(p,ne,U),p+=ne,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Pa=class n extends Ct{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=i*2+r,b=s+1,m=new F,x=new F;for(let S=0;S<=g;S++){let A=0,v=0,R=0,C=0;if(S<=i){let U=S/i,P=U*Math.PI/2;v=-u-e*Math.cos(P),R=e*Math.sin(P),C=-e*Math.cos(P),A=U*h}else if(S<=i+r){let U=(S-i)/r;v=-u+U*t,R=e,C=0,A=h+U*f}else{let U=(S-i-r)/i,P=U*Math.PI/2;v=u+e*Math.sin(P),R=e*Math.cos(P),C=e*Math.sin(P),A=h+f+U*h}let y=Math.max(0,Math.min(1,A/p)),E=0;S===0?E=.5/s:S===g&&(E=-.5/s);for(let U=0;U<=s;U++){let P=U/s,L=P*Math.PI*2,O=Math.sin(L),V=Math.cos(L);x.x=-R*V,x.y=v,x.z=R*O,o.push(x.x,x.y,x.z),m.set(-R*V,C,R*O),m.normalize(),c.push(m.x,m.y,m.z),l.push(P+E,y)}if(S>0){let U=(S-1)*b;for(let P=0;P<s;P++){let L=U+P,O=U+P+1,V=S*b+P,N=S*b+P+1;a.push(L,O,V),a.push(O,N,V)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ko=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new F,u=new Ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=i+h/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yt=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,b=[],m=i/2,x=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(p,2));function S(){let v=new F,R=new F,C=0,y=(t-e)/i;for(let E=0;E<=r;E++){let U=[],P=E/r,L=P*(t-e)+e;for(let O=0;O<=s;O++){let V=O/s,N=V*c+o,q=Math.sin(N),Z=Math.cos(N);R.x=L*q,R.y=-P*i+m,R.z=L*Z,h.push(R.x,R.y,R.z),v.set(q,y,Z).normalize(),f.push(v.x,v.y,v.z),p.push(V,1-P),U.push(g++)}b.push(U)}for(let E=0;E<s;E++)for(let U=0;U<r;U++){let P=b[U][E],L=b[U+1][E],O=b[U+1][E+1],V=b[U][E+1];(e>0||U!==0)&&(u.push(P,L,V),C+=3),(t>0||U!==r-1)&&(u.push(L,O,V),C+=3)}l.addGroup(x,C,0),x+=C}function A(v){let R=g,C=new Ve,y=new F,E=0,U=v===!0?e:t,P=v===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*P,0),f.push(0,P,0),p.push(.5,.5),g++;let L=g;for(let O=0;O<=s;O++){let N=O/s*c+o,q=Math.cos(N),Z=Math.sin(N);y.x=U*Z,y.y=m*P,y.z=U*q,h.push(y.x,y.y,y.z),f.push(0,P,0),C.x=q*.5+.5,C.y=Z*.5*P+.5,p.push(C.x,C.y),g++}for(let O=0;O<s;O++){let V=R+O,N=L+O;v===!0?u.push(N,N+1,V):u.push(N+1,N,V),E+=3}l.addGroup(x,E,v===!0?1:2),x+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Di=class n extends Yt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zo=class n extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let A=new F,v=new F,R=new F;for(let C=0;C<t.length;C+=3)p(t[C+0],A),p(t[C+1],v),p(t[C+2],R),c(A,v,R,S)}function c(S,A,v,R){let C=R+1,y=[];for(let E=0;E<=C;E++){y[E]=[];let U=S.clone().lerp(v,E/C),P=A.clone().lerp(v,E/C),L=C-E;for(let O=0;O<=L;O++)O===0&&E===C?y[E][O]=U:y[E][O]=U.clone().lerp(P,O/L)}for(let E=0;E<C;E++)for(let U=0;U<2*(C-E)-1;U++){let P=Math.floor(U/2);U%2===0?(f(y[E][P+1]),f(y[E+1][P]),f(y[E][P])):(f(y[E][P+1]),f(y[E+1][P+1]),f(y[E+1][P]))}}function l(S){let A=new F;for(let v=0;v<r.length;v+=3)A.x=r[v+0],A.y=r[v+1],A.z=r[v+2],A.normalize().multiplyScalar(S),r[v+0]=A.x,r[v+1]=A.y,r[v+2]=A.z}function u(){let S=new F;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];let v=m(S)/2/Math.PI+.5,R=x(S)/Math.PI+.5;a.push(v,1-R)}g(),h()}function h(){for(let S=0;S<a.length;S+=6){let A=a[S+0],v=a[S+2],R=a[S+4],C=Math.max(A,v,R),y=Math.min(A,v,R);C>.9&&y<.1&&(A<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),R<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function p(S,A){let v=S*3;A.x=e[v+0],A.y=e[v+1],A.z=e[v+2]}function g(){let S=new F,A=new F,v=new F,R=new F,C=new Ve,y=new Ve,E=new Ve;for(let U=0,P=0;U<r.length;U+=9,P+=6){S.set(r[U+0],r[U+1],r[U+2]),A.set(r[U+3],r[U+4],r[U+5]),v.set(r[U+6],r[U+7],r[U+8]),C.set(a[P+0],a[P+1]),y.set(a[P+2],a[P+3]),E.set(a[P+4],a[P+5]),R.copy(S).add(A).add(v).divideScalar(3);let L=m(R);b(C,P+0,S,L),b(y,P+2,A,L),b(E,P+4,v,L)}}function b(S,A,v,R){R<0&&S.x===1&&(a[A]=S.x-1),v.x===0&&v.z===0&&(a[A]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function x(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},La=class n extends Zo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},cs=class n extends Zo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ui=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,p=[],g=[],b=[],m=[];for(let x=0;x<u;x++){let S=x*f-a;for(let A=0;A<l;A++){let v=A*h-r;g.push(v,-S,0),b.push(0,0,1),m.push(A/o),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let S=0;S<o;S++){let A=S+l*x,v=S+l*(x+1),R=S+1+l*(x+1),C=S+1+l*x;p.push(A,v,C),p.push(v,R,C)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Gs=class n extends Ct{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],h=e,f=(t-e)/s,p=new F,g=new Ve;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let x=r+m/i*a;p.x=h*Math.cos(x),p.y=h*Math.sin(x),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let b=0;b<s;b++){let m=b*(i+1);for(let x=0;x<i;x++){let S=x+m,A=S,v=S+i+1,R=S+i+2,C=S+1;o.push(A,v,C),o.push(v,R,C)}}this.setIndex(o),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Vs=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new F,f=new F,p=[],g=[],b=[],m=[];for(let x=0;x<=i;x++){let S=[],A=x/i,v=a+A*o,R=e*Math.cos(v),C=Math.sqrt(e*e-R*R),y=0;x===0&&a===0?y=.5/t:x===i&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let U=E/t,P=s+U*r;h.x=-C*Math.cos(P),h.y=R,h.z=C*Math.sin(P),g.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),m.push(U+y,1-A),S.push(l++)}u.push(S)}for(let x=0;x<i;x++)for(let S=0;S<t;S++){let A=u[x][S+1],v=u[x][S],R=u[x+1][S],C=u[x+1][S+1];(x!==0||a>0)&&p.push(A,v,C),(x!==i-1||c<Math.PI)&&p.push(v,R,C)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Na=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new F,p=new F,g=new F;for(let b=0;b<=i;b++){let m=a+b/i*o;for(let x=0;x<=s;x++){let S=x/s*r;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),g.subVectors(p,f).normalize(),u.push(g.x,g.y,g.z),h.push(x/s),h.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=s;m++){let x=(s+1)*b+m-1,S=(s+1)*(b-1)+m-1,A=(s+1)*(b-1)+m,v=(s+1)*b+m;c.push(x,S,v),c.push(S,A,v)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};B0={clone:Br,merge:En},jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jv,this.fragmentShader=Qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=Jv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new me().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $e().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yc=class extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ar=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends Ar{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},je=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=ou,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kc=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zc=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ui=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jc=class extends Ui{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_r,endingEnd:_r}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vr:r=e,o=2*t-i;break;case Do:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vr:a=e,c=2*i-t;break;case Do:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),b=g*g,m=b*g,x=-f*m+2*f*b-f*g,S=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,A=(-1-p)*m+(1.5+p)*b+.5*g,v=p*m-p*b;for(let R=0;R!==o;++R)r[R]=x*a[u+R]+S*a[l+R]+A*a[c+R]+v*a[h+R];return r}},Jo=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},jc=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qc=class extends Ui{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),b=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*g;return r}let f=o*2,p=e-1;for(let g=0;g!==o;++g){let b=a[l+g],m=a[c+g],x=p*f+g*2,S=h[x],A=h[x+1],v=e*f+g*2,R=u[v],C=u[v+1],y=iy(i,t,S,R,s);r[g]=z0(y,b,A,C,m)}return r}};kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Po(e.settings)&&(i.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case br:t=this.InterpolantFactoryMethodLinear;break;case Nc:t=this.InterpolantFactoryMethodSmooth;break;case If:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return Nc;case this.InterpolantFactoryMethodBezier:return If}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Po(this.settings)&&(Vg(this.settings.inTangents,e),Vg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Po(this.settings)&&(Wg(this.settings.inTangents,e),Wg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ge("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ge("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&pv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=br;us=class extends kn{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Mr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;jo=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};jo.prototype.ValueTypeName="color";hs=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};hs.prototype.ValueTypeName="number";eu=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},fs=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;ds=class extends kn{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Mr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;Ws=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Ws.prototype.ValueTypeName="vector";Rr=class{constructor(e="",t=-1,i=[],s=Yu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(ry(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(kn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=ey(c);c=Gg(c,1,u),l=Gg(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new hs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Ni={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Xg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Xg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};tu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},k0=new tu,Oi=class{constructor(e){this.manager=e!==void 0?e:k0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";ss={},Lf=class extends Error{constructor(e,t){super(e),this.response=t}},Da=class extends Oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ss[e]!==void 0){ss[e].push({onLoad:t,onProgress:i,onError:s});return}ss[e]=[],ss[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ss[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,b=0,m=new ReadableStream({start(x){S();function S(){h.read().then(({done:A,value:v})=>{if(A)x.close();else{b+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let C=0,y=u.length;C<y;C++){let E=u[C];E.onProgress&&E.onProgress(R)}x.enqueue(v),S()}},A=>{x.error(A)})}}});return new Response(m)}else throw new Lf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Ni.add(`file:${e}`,l);let u=ss[e];delete ss[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=ss[e];if(u===void 0)throw this.manager.itemError(e),l;delete ss[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},pa=new WeakMap,nu=class extends Oi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=pa.get(a);h===void 0&&(h=[],pa.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ma("img");function c(){u(),t&&t(this);let h=pa.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}pa.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ni.remove(`image:${e}`);let f=pa.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(h)}pa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Qo=class extends Oi{constructor(e){super(e)}load(e,t,i,s){let r=new nn,a=new nu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Cr=class extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},el=class extends Cr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Af=new $e,$g=new F,qg=new F,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$g.setFromMatrixPosition(e.matrixWorld),t.position.copy($g),qg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Af,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ya||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pc=new F,Lc=new pn,Li=new F,tl=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pc,Lc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Lc,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Pc,Lc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Lc,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new F,Yg=new Ve,Kg=new Ve,en=class extends tl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Yg,Kg),t.subVectors(Kg,Yg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nf=class extends Ua{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Sr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nl=class extends Cr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Df=class extends Ua{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},il=class extends Cr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Df}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ir=class extends tl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uf=class extends Ua{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Uf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ps=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Rf=new WeakMap,sl=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Rf.has(a)===!0?(s&&s(Rf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ni.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Rf.set(c,l),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ma=-90,ga=1,Oa=class extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(ma,ga,e,t);s.layers=this.layers,this.add(s);let r=new en(ma,ga,e,t);r.layers=this.layers,this.add(r);let a=new en(ma,ga,e,t);a.layers=this.layers,this.add(a);let o=new en(ma,ga,e,t);o.layers=this.layers,this.add(o);let c=new en(ma,ga,e,t);c.layers=this.layers,this.add(c);let l=new en(ma,ga,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},iu=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},su=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){pn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;pn.multiplyQuaternionsFlat(e,a,e,t,e,i),pn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},md="\\[\\]\\.:\\/",ay=new RegExp("["+md+"]","g"),gd="[^"+md+"]",oy="[^"+md.replace("\\.","")+"]",ly=/((?:WC+[\/:])*)/.source.replace("WC",gd),cy=/(WCOD+)?/.source.replace("WCOD",oy),uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gd),hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gd),fy=new RegExp("^"+ly+cy+uy+hy+"$"),dy=["material","materials","bones","map"],Of=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ay,"")}static parseTrackName(e){let t=fy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Of;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ru=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:_r,endingEnd:_r};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=b0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case T0:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Yu:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===S0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===dl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=vr,s.endingEnd=vr):(e?s.endingStart=this.zeroSlopeAtStart?vr:_r:s.endingStart=Do,t?s.endingEnd=this.zeroSlopeAtEnd?vr:_r:s.endingEnd=Do)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=i,this}},py=new Float32Array(1),Fa=class extends Si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=s[h],p=f.name,g=u[p];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,p));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;g=new su(Tt.create(i,p,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,p),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Jo(new Float32Array(2),new Float32Array(2),1,py),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Rr.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Yu),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new ru(this,a,t,i);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Rr.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},Zg=new $e,rl=class{constructor(e,t,i=0,s=1/0){this.ray=new zs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zg),this}intersectObject(e,t=!0,i=[]){return Ff(e,this,i,t),i.sort(Jg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ff(e[s],this,i,t);return i.sort(Jg),i}};bd=class bd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};bd.prototype.isMatrix2=!0;Bf=bd;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function lx(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function xy(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],b=h[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let b=h[p];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function jb(n,e,t,i,s,r){let a=new me(0),o=s===!0?0:1,c,l,u=null,h=0,f=null;function p(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let v=S.backgroundBlurriness>0;A=e.get(A,v)}return A}function g(S){let A=!1,v=p(S);v===null?m(a,o):v&&v.isColor&&(m(v,1),A=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(S,A){let v=p(A);v&&v.isCubeTexture?(l===void 0&&(l=new Oe(new qt(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Br(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cx),l.material.toneMapped=it.getTransfer(v.colorSpace)!==gt,(u!==v||h!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Oe(new ui(2,2),new hi({name:"BackgroundMaterial",uniforms:Br(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=it.getTransfer(v.colorSpace)!==gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,A){S.getRGB(Ju,pd(n)),t.buffers.color.setClear(Ju.r,Ju.g,Ju.b,A,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:g,addToRenderList:b,dispose:x}}function Qb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,O,V,N,q){let Z=!1,X=h(L,N,V,O);r!==X&&(r=X,l(r.object)),Z=p(L,N,V,q),Z&&g(L,N,V,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(L,O,V,N),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function h(L,O,V,N){let q=N.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let X=L.isInstancedMesh===!0?L.id:0,ne=Z[X];ne===void 0&&(ne={},Z[X]=ne);let H=ne[V.id];H===void 0&&(H={},ne[V.id]=H);let Y=H[q];return Y===void 0&&(Y=f(c()),H[q]=Y),Y}function f(L){let O=[],V=[],N=[];for(let q=0;q<t;q++)O[q]=0,V[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:N,object:L,attributes:{},index:null}}function p(L,O,V,N){let q=r.attributes,Z=O.attributes,X=0,ne=V.getAttributes();for(let H in ne)if(ne[H].location>=0){let j=q[H],Ee=Z[H];if(Ee===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(Ee=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(Ee=L.instanceColor)),j===void 0||j.attribute!==Ee||Ee&&j.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(L,O,V,N){let q={},Z=O.attributes,X=0,ne=V.getAttributes();for(let H in ne)if(ne[H].location>=0){let j=Z[H];j===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let Ee={};Ee.attribute=j,j&&j.data&&(Ee.data=j.data),q[H]=Ee,X++}r.attributes=q,r.attributesNum=X,r.index=N}function b(){let L=r.newAttributes;for(let O=0,V=L.length;O<V;O++)L[O]=0}function m(L){x(L,0)}function x(L,O){let V=r.newAttributes,N=r.enabledAttributes,q=r.attributeDivisors;V[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),q[L]!==O&&(n.vertexAttribDivisor(L,O),q[L]=O)}function S(){let L=r.newAttributes,O=r.enabledAttributes;for(let V=0,N=O.length;V<N;V++)O[V]!==L[V]&&(n.disableVertexAttribArray(V),O[V]=0)}function A(L,O,V,N,q,Z,X){X===!0?n.vertexAttribIPointer(L,O,V,q,Z):n.vertexAttribPointer(L,O,V,N,q,Z)}function v(L,O,V,N){b();let q=N.attributes,Z=V.getAttributes(),X=O.defaultAttributeValues;for(let ne in Z){let H=Z[ne];if(H.location>=0){let Y=q[ne];if(Y===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let j=Y.normalized,Ee=Y.itemSize,Xe=e.get(Y);if(Xe===void 0)continue;let ee=Xe.buffer,ye=Xe.type,Re=Xe.bytesPerElement,Fe=ye===n.INT||ye===n.UNSIGNED_INT||Y.gpuType===hu;if(Y.isInterleavedBufferAttribute){let Me=Y.data,Ze=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Wt=Y.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let He=0;He<H.locationSize;He++)x(H.location+He,Me.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let He=0;He<H.locationSize;He++)m(H.location+He);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let He=0;He<H.locationSize;He++)A(H.location+He,Ee/H.locationSize,ye,j,Ze*Re,(Wt+Ee/H.locationSize*He)*Re,Fe)}else{if(Y.isInstancedBufferAttribute){for(let Me=0;Me<H.locationSize;Me++)x(H.location+Me,Y.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Me=0;Me<H.locationSize;Me++)m(H.location+Me);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Me=0;Me<H.locationSize;Me++)A(H.location+Me,Ee/H.locationSize,ye,j,Ee*Re,Ee/H.locationSize*Me*Re,Fe)}}else if(X!==void 0){let j=X[ne];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(H.location,j);break;case 3:n.vertexAttrib3fv(H.location,j);break;case 4:n.vertexAttrib4fv(H.location,j);break;default:n.vertexAttrib1fv(H.location,j)}}}}S()}function R(){U();for(let L in i){let O=i[L];for(let V in O){let N=O[V];for(let q in N){let Z=N[q];for(let X in Z)u(Z[X].object),delete Z[X];delete N[q]}}delete i[L]}}function C(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let V in O){let N=O[V];for(let q in N){let Z=N[q];for(let X in Z)u(Z[X].object),delete Z[X];delete N[q]}}delete i[L.id]}function y(L){for(let O in i){let V=i[O];for(let N in V){let q=V[N];if(q[L.id]===void 0)continue;let Z=q[L.id];for(let X in Z)u(Z[X].object),delete Z[X];delete q[L.id]}}}function E(L){for(let O in i){let V=i[O],N=L.isInstancedMesh===!0?L.id:0,q=V[N];if(q!==void 0){for(let Z in q){let X=q[Z];for(let ne in X)u(X[ne].object),delete X[ne];delete q[Z]}delete V[N],Object.keys(V).length===0&&delete i[O]}}}function U(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:m,disableUnusedAttributes:S}}function eS(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==di&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Hn&&y!==Yn&&!E&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Le("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:v,maxSamples:R,samples:C}}function nS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $n,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,x=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let S=r?0:i,A=S*4,v=x.clippingState||null;c.value=v,v=u(g,f,A,p);for(let R=0;R!==A;++R)v[R]=t[R];x.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let x=p+b*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<x)&&(m=new Float32Array(x));for(let A=0,v=p;A!==b;++A,v+=4)a.copy(h[A]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function G0(n,e,t){return new vl(n,{minFilter:fi,generateMipmaps:e,type:wi,colorSpace:Pn,depthBuffer:t})}function yl(n,e,t){return new hi({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Un,blending:Lr,depthTest:!1,depthWrite:!1})}function lS(){return yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ux}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cS(){return yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uS(){return yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function V0(){return yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function W0(){return yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===lu||p===cu)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new vl(g.height);return b.fromEquirectangularTexture(n,f),e.set(f,b),f.addEventListener("dispose",l),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===lu||p===cu,b=p===Ur||p===za;if(g||b){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Qu(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let S=f.image;return g&&S&&S.height>0||b&&S&&c(S)?(i===null&&(i=new Qu(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,p){return p===lu?f.mapping=Ur:p===cu&&(f.mapping=za),f}function c(f){let p=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&p++;return p===g}function l(f){let p=f.target;p.removeEventListener("dispose",l);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function fS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yr("WebGLRenderer: "+i+" extension not supported."),s}}}function dS(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(g){let b=g.attributes;for(let m in b)e.update(b[m],n.ARRAY_BUFFER)}function h(g){let b=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let S=b!==null?b.array.length:m.array.length/3-1,A=m.count>=65535?Ho:ko,v=new A(Math.ceil(S/3)*6,1),R=v.array;if(b!==null){let y=b.array;x=b.version;for(let E=0,U=0;E<S;E+=3){let P=y[E+0],L=y[E+1],O=y[E+2];R[U++]=P,R[U++]=L,R[U++]=L,R[U++]=O,R[U++]=O,R[U++]=P}}else{x=m.version;for(let y=0,E=0;y<S;y+=3){let U=y+0,P=y+1,L=y+2;R[E++]=U,R[E++]=P,R[E++]=P,R[E++]=L,R[E++]=L,R[E++]=U}}v.version=x;let C=r.get(g);C&&e.remove(C),r.set(g,v)}function f(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&h(g)}else h(g);return r.get(g)}function p(){for(let g in s){let b=s[g].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function pS(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function l(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let b=0;for(let m=0;m<p;m++)b+=f[m];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function mS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gS(n,e,t){let i=new WeakMap,s=new Mt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let U=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;p===!0&&(A=1),g===!0&&(A=2),b===!0&&(A=3);let v=o.attributes.position.count*A,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let C=new Float32Array(v*R*4*h),y=new Fo(C,v,R,h);y.type=Yn,y.needsUpdate=!0;let E=A*4;for(let P=0;P<h;P++){let L=m[P],O=x[P],V=S[P],N=v*R*4*P;for(let q=0;q<L.count;q++){let Z=q*E;p===!0&&(s.fromBufferAttribute(L,q),C[N+Z+0]=s.x,C[N+Z+1]=s.y,C[N+Z+2]=s.z,C[N+Z+3]=0),g===!0&&(s.fromBufferAttribute(O,q),C[N+Z+4]=s.x,C[N+Z+5]=s.y,C[N+Z+6]=s.z,C[N+Z+7]=0),b===!0&&(s.fromBufferAttribute(V,q),C[N+Z+8]=s.x,C[N+Z+9]=s.y,C[N+Z+10]=s.z,C[N+Z+11]=V.itemSize===4?s.w:1)}}f={count:h,texture:y,size:new Ve(v,R)},i.set(o,f),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function xS(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function vS(n,e,t,i,s,r){let a=new qn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Ct;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));let h=new Yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Oe(u,h),p=new Ir(-1,1,1,-1,0,1),g=null,b=null,m=!1,x,S=null,A=[],v=!1;this.setSize=function(R,C){a.setSize(R,C),o!==null&&o.setSize(R,C),c!==null&&c.setSize(R,C);for(let y=0;y<A.length;y++){let E=A[y];E.setSize&&E.setSize(R,C)}},this.setEffects=function(R){A=R,v=A.length>0&&A[0].isRenderPass===!0;let C=a.width,y=a.height;A.length>0&&o===null&&(o=new qn(C,y,{type:wi,depthBuffer:!1,stencilBuffer:!1}),c=new qn(C,y,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&A.some(U=>U.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new ls(C,y),r===!0&&(l.format=ms,l.type=Fr)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let U=0;U<A.length;U++){let P=A[U];P.setSize&&P.setSize(C,y),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(R,C){if(m||R.toneMapping===Bi&&A.length===0)return!1;if(S=C,C!==null){let y=C.width,E=C.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return v===!1&&R.setRenderTarget(a),x=R.toneMapping,R.toneMapping=Bi,!0},this.hasRenderPass=function(){return v},this.end=function(R,C){R.toneMapping=x,m=!0;let y=a,E=o;for(let U=0;U<A.length;U++){let P=A[U];P.enabled!==!1&&(P.render(R,E,y,C),P.needsSwap!==!1&&(y=E,E=E===o?c:o))}if(g!==R.outputColorSpace||b!==R.toneMapping){g=R.outputColorSpace,b=R.toneMapping,h.defines={},it.getTransfer(g)===gt&&(h.defines.SRGB_TRANSFER="");let U=_S[b];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(S),R.render(f,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function Wa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=X0[s];if(r===void 0&&(r=new Float32Array(s),X0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function th(n,e){let t=$0[e];t===void 0&&(t=new Int32Array(e),$0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function MS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function bS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function SS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function TS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;K0.set(i),n.uniformMatrix2fv(this.addr,!1,K0),rn(t,i)}}function wS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Y0.set(i),n.uniformMatrix3fv(this.addr,!1,Y0),rn(t,i)}}function ES(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;q0.set(i),n.uniformMatrix4fv(this.addr,!1,q0),rn(t,i)}}function AS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function RS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function CS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function IS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function PS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function LS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function NS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function DS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function nh(n){return n.version===0&&(n.compareFunction=od,n.needsUpdate=!0),n}function US(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(dx):r=fx,t.setTexture2D(e||r,s)}function OS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gx,s)}function FS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(px):r=xx,t.setTextureCube(e||r,s)}function BS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mx,s)}function zS(n){switch(n){case 5126:return yS;case 35664:return MS;case 35665:return bS;case 35666:return SS;case 35674:return TS;case 35675:return wS;case 35676:return ES;case 5124:case 35670:return AS;case 35667:case 35671:return RS;case 35668:case 35672:return CS;case 35669:case 35673:return IS;case 5125:return PS;case 36294:return LS;case 36295:return NS;case 36296:return DS;case 35678:case 36198:case 36298:case 36306:case 35682:return US;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return BS}}function kS(n,e){n.uniform1fv(this.addr,e)}function HS(n,e){let t=Wa(e,this.size,2);n.uniform2fv(this.addr,t)}function GS(n,e){let t=Wa(e,this.size,3);n.uniform3fv(this.addr,t)}function VS(n,e){let t=Wa(e,this.size,4);n.uniform4fv(this.addr,t)}function WS(n,e){let t=Wa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function XS(n,e){let t=Wa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $S(n,e){let t=Wa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qS(n,e){n.uniform1iv(this.addr,e)}function YS(n,e){n.uniform2iv(this.addr,e)}function KS(n,e){n.uniform3iv(this.addr,e)}function ZS(n,e){n.uniform4iv(this.addr,e)}function JS(n,e){n.uniform1uiv(this.addr,e)}function jS(n,e){n.uniform2uiv(this.addr,e)}function QS(n,e){n.uniform3uiv(this.addr,e)}function e1(n,e){n.uniform4uiv(this.addr,e)}function t1(n,e,t){let i=this.cache,s=e.length,r=th(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nh(dx):a=fx;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function n1(n,e,t){let i=this.cache,s=e.length,r=th(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gx,r[a])}function i1(n,e,t){let i=this.cache,s=e.length,r=th(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nh(px):a=xx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function s1(n,e,t){let i=this.cache,s=e.length,r=th(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mx,r[a])}function r1(n){switch(n){case 5126:return kS;case 35664:return HS;case 35665:return GS;case 35666:return VS;case 35674:return WS;case 35675:return XS;case 35676:return $S;case 5124:case 35670:return qS;case 35667:case 35671:return YS;case 35668:case 35672:return KS;case 35669:case 35673:return ZS;case 5125:return JS;case 36294:return jS;case 36295:return QS;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}function Z0(n,e){n.seq.push(e),n.map[e.id]=e}function a1(n,e,t){let i=n.name,s=i.length;for(Td.lastIndex=0;;){let r=Td.exec(i),a=Td.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Z0(t,l===void 0?new Ed(o,n,e):new Ad(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Rd(o),Z0(t,h)),t=h}}}function J0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function c1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function u1(n){it._getMatrix(j0,it.workingColorSpace,n);let e=`mat3( ${j0.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Uo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Q0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+c1(n.getShaderSource(e),o)}else return r}function h1(n,e){let t=u1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function d1(n,e){let t=f1[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function p1(){it.getLuminanceCoefficients(ju);let n=ju.x.toFixed(4),e=ju.y.toFixed(4),t=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function g1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function x1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function _l(n){return n!==""}function ex(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Cd(n){return n.replace(_1,v1)}function v1(n,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cd(t)}function nx(n){return n.replace(y1,M1)}function M1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ix(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function S1(n){return b1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function w1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":T1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function A1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":E1[n.combine]||"ENVMAP_BLENDING_NONE"}function R1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=S1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=w1(t),h=A1(t),f=m1(t),p=g1(r),g=s.createProgram(),b,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_l).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_l).join(`
`),m.length>0&&(m+=`
`)):(b=[ix(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),m=[ix(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Bi?d1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,h1("linearToOutputTexel",t.outputColorSpace),p1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_l).join(`
`)),a=Cd(a),a=ex(a,t),a=tx(a,t),o=Cd(o),o=ex(o,t),o=tx(o,t),a=nx(a),o=nx(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=x+b+a,A=x+m+o,v=J0(s,s.VERTEX_SHADER,S),R=J0(s,s.FRAGMENT_SHADER,A);s.attachShader(g,v),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(P){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(v)||"",V=s.getShaderInfoLog(R)||"",N=L.trim(),q=O.trim(),Z=V.trim(),X=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,R);else{let H=Q0(s,v,"vertex"),Y=Q0(s,R,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+H+`
`+Y)}else N!==""?Le("WebGLProgram: Program Info Log:",N):(q===""||Z==="")&&(ne=!1);ne&&(P.diagnostics={runnable:X,programLog:N,vertexShader:{log:q,prefix:b},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(v),s.deleteShader(R),y=new Va(s,g),E=x1(s,g)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,o1)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=R,this}function I1(n){return n===$s||n===hl||n===fl}function P1(n,e,t,i,s,r){let a=new Ta,o=new Id,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,E,U,P,L,O){let V=P.fog,N=L.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||q,Z),ne=f[y.type],H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&Le("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=Y!==void 0?Y.length:0,Ee=0;N.morphAttributes.position!==void 0&&(Ee=1),N.morphAttributes.normal!==void 0&&(Ee=2),N.morphAttributes.color!==void 0&&(Ee=3);let Xe,ee,ye,Re;if(ne){let _e=Hi[ne];Xe=_e.vertexShader,ee=_e.fragmentShader}else{Xe=y.vertexShader,ee=y.fragmentShader;let _e=o.getVertexShaderStage(y),yt=o.getFragmentShaderStage(y);o.update(y,_e,yt),ye=_e.id,Re=yt.id}let Fe=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Ze=L.isInstancedMesh===!0,Wt=L.isBatchedMesh===!0,He=!!y.map,vt=!!y.matcap,Et=!!X,ot=Et&&X.isPMREMTexture===!0,gn=!!y.aoMap,jt=!!y.lightMap,Bn=!!y.bumpMap&&y.wireframe===!1,Dt=!!y.normalMap,Pi=!!y.displacementMap,un=!!y.emissiveMap,ni=!!y.metalnessMap,ii=!!y.roughnessMap,si=y.anisotropy>0,z=y.clearcoat>0,ri=y.diffuseRoughness>0,Pt=y.dispersion>0,Lt=y.retroreflectivity>0,ge=y.iridescence>0,Qt=y.sheen>0,Be=y.transmission>0,Ye=si&&!!y.anisotropyMap,I=z&&!!y.clearcoatMap,T=z&&!!y.clearcoatNormalMap,G=z&&!!y.clearcoatRoughnessMap,se=ri&&!!y.diffuseRoughnessMap,ie=ge&&!!y.iridescenceMap,le=ge&&!!y.iridescenceThicknessMap,de=Qt&&!!y.sheenColorMap,J=Qt&&!!y.sheenRoughnessMap,Q=!!y.specularMap,ue=!!y.specularColorMap,D=!!y.specularIntensityMap,te=Be&&!!y.transmissionMap,K=Be&&!!y.thicknessMap,he=!!y.gradientMap,ae=!!y.alphaMap,ce=y.alphaTest>0,Ne=!!y.alphaHash,et=!!y.extensions,re=Bi;y.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(re=n.toneMapping);let Ue=ot?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Je={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:Xe,fragmentShader:ee,defines:y.defines,customVertexShaderID:ye,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:Wt,batchingColor:Wt&&L._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&L.instanceColor!==null,instancingMorph:Ze&&L.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:He,matcap:vt,envMap:Et,envMapMode:Et&&X.mapping,envMapPMREM:ot,envMapMaxLod:ot?Ue.length-1:null,envMapSize:ot?Ue[0].width:null,aoMap:gn,lightMap:jt,bumpMap:Bn,normalMap:Dt,displacementMap:Pi,emissiveMap:un,normalMapObjectSpace:Dt&&y.normalMapType===E0,normalMapTangentSpace:Dt&&y.normalMapType===ml,packedNormalMap:Dt&&y.normalMapType===ml&&I1(y.normalMap.format),metalnessMap:ni,roughnessMap:ii,anisotropy:si,anisotropyMap:Ye,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:ri,diffuseRoughnessMap:se,dispersion:Pt,retroreflection:Lt,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:le,sheen:Qt,sheenColorMap:de,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ue,specularIntensityMap:D,transmission:Be,transmissionMap:te,thicknessMap:K,gradientMap:he,opaque:y.transparent===!1&&y.blending===Xs&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Ne,combine:y.combine,mapUv:He&&p(y.map.channel),aoMapUv:gn&&p(y.aoMap.channel),lightMapUv:jt&&p(y.lightMap.channel),bumpMapUv:Bn&&p(y.bumpMap.channel),normalMapUv:Dt&&p(y.normalMap.channel),displacementMapUv:Pi&&p(y.displacementMap.channel),emissiveMapUv:un&&p(y.emissiveMap.channel),metalnessMapUv:ni&&p(y.metalnessMap.channel),roughnessMapUv:ii&&p(y.roughnessMap.channel),anisotropyMapUv:Ye&&p(y.anisotropyMap.channel),clearcoatMapUv:I&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(y.sheenRoughnessMap.channel),specularMapUv:Q&&p(y.specularMap.channel),specularColorMapUv:ue&&p(y.specularColorMap.channel),specularIntensityMapUv:D&&p(y.specularIntensityMap.channel),transmissionMapUv:te&&p(y.transmissionMap.channel),thicknessMapUv:K&&p(y.thicknessMap.channel),alphaMapUv:ae&&p(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Dt||si),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(He||ae),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&Dt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:He&&y.map.isVideoTexture===!0&&it.getTransfer(y.map.colorSpace)===gt,decodeVideoTextureEmissive:un&&y.emissiveMap.isVideoTexture===!0&&it.getTransfer(y.emissiveMap.colorSpace)===gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===_n,flipSided:y.side===Un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function b(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)E.push(U),E.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(m(E,y),x(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function m(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function x(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function S(y){let E=f[y.type],U;if(E){let P=Hi[E];U=B0.clone(P.uniforms)}else U=y.uniforms;return U}function A(y,E){let U=u.get(E);return U!==void 0?++U.usedTimes:(U=new R1(n,E,y,s),l.push(U),u.set(E,U)),U}function v(y){if(--y.usedTimes===0){let E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function C(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:S,acquireProgram:A,releaseProgram:v,releaseShaderCache:R,programs:l,dispose:C}}function L1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function N1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,b,m,x){let S=n[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:x},n[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=g,S.materialVariant=a(f),S.groupOrder=b,S.renderOrder=f.renderOrder,S.z=m,S.group=x),e++,S}function c(f,p,g,b,m,x,S){S.reversedDepth===!0&&(m=-m);let A=o(f,p,g,b,m,x);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function l(f,p,g,b,m,x){let S=o(f,p,g,b,m,x);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function u(f,p){t.length>1&&t.sort(f||N1),i.length>1&&i.sort(p||sx),s.length>1&&s.sort(p||sx)}function h(){for(let f=e,p=n.length;f<p;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function D1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new rx,n.set(i,[a])):s>=r.length?(a=new rx,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function U1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new me};break;case"SpotLight":t={position:new F,direction:new F,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function O1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function B1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function z1(n){let e=new U1,t=O1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new $e,a=new $e;function o(l){let u=0,h=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,g=0,b=0,m=0,x=0,S=0,A=0,v=0,R=0,C=0,y=0,E=0,U=0,P=0;l.sort(B1);for(let O=0,V=l.length;O<V;O++){let N=l[O],q=N.color,Z=N.intensity,X=N.distance,ne=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===$s?ne=N.shadow.map.texture:ne=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=q.r*Z,h+=q.g*Z,f+=q.b*Z;else if(N.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(N.sh.coefficients[H],Z);P++}else if(N.isSunLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,j=t.get(N);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=ne;let Ee=Y.getViewportCount();for(let Xe=0;Xe<Ee;Xe++)i.sunShadowMatrix[b+Xe]=Y.getMatrix(Xe),i.sunShadowCascade[b+Xe]=Y._cascadeData[Xe];b+=Ee,g++}i.sun[p]=H,p++}else if(N.isDirectionalLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,j=t.get(N);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=N.shadow.matrix,R++}i.directional[m]=H,m++}else if(N.isSpotLight){let H=e.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(q).multiplyScalar(Z),H.distance=X,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,i.spot[S]=H;let Y=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,Y.updateMatrices(N),N.castShadow&&U++),i.spotLightMatrix[S]=Y.matrix,N.castShadow){let j=t.get(N);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.spotShadow[S]=j,i.spotShadowMap[S]=ne,y++}S++}else if(N.isRectAreaLight){let H=e.get(N);H.color.copy(q).multiplyScalar(Z),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),i.rectArea[A]=H,A++}else if(N.isPointLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let Y=N.shadow,j=t.get(N);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=ne,i.pointShadowMatrix[x]=N.shadow.matrix,C++}i.point[x]=H,x++}else if(N.isHemisphereLight){let H=e.get(N);H.skyColor.copy(N.color).multiplyScalar(Z),H.groundColor.copy(N.groundColor).multiplyScalar(Z),i.hemi[v]=H,v++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let L=i.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==x||L.spotLength!==S||L.rectAreaLength!==A||L.hemiLength!==v||L.numSunShadows!==g||L.numDirectionalShadows!==R||L.numPointShadows!==C||L.numSpotShadows!==y||L.numSpotMaps!==E||L.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=x,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-U,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=P,L.sunLength=p,L.directionalLength=m,L.pointLength=x,L.spotLength=S,L.rectAreaLength=A,L.hemiLength=v,L.numSunShadows=g,L.numDirectionalShadows=R,L.numPointShadows=C,L.numSpotShadows=y,L.numSpotMaps=E,L.numLightProbes=P,i.version=F1++)}function c(l,u){let h=0,f=0,p=0,g=0,b=0,m=0,x=u.matrixWorldInverse;for(let S=0,A=l.length;S<A;S++){let v=l[S];if(v.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(x),h++}else if(v.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),f++}else if(v.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),g++}else if(v.isRectAreaLight){let R=i.rectArea[b];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:i}}function ax(n){let e=new z1(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function k1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ax(n),e.set(s,[o])):r>=a.length?(o=new ax(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function X1(n,e,t){let i=new ks,s=new Ve,r=new Ve,a=new Mt,o=new Kc,c=new Zc,l={},u=t.maxTextureSize,h={[Fi]:Un,[Un]:Fi,[_n]:_n},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:H1,fragmentShader:G1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Oe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let x=this.type;this.render=function(C,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===e0&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=al);let U=n.getRenderTarget(),P=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Lr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=x!==this.type;V&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=C.length;N<q;N++){let Z=C[N],X=Z.shadow;if(X===void 0){Le("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ne=X.getFrameExtents();s.multiply(ne),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,X.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=H,X.map===null||V===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ba){if(Z.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new qn(s.x,s.y,{format:$s,type:wi,minFilter:tn,magFilter:tn,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new ls(s.x,s.y,Yn),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=as,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ht,X.map.depthTexture.magFilter=Ht}else Z.isPointLight?(X.map=new vl(s.x),X.map.depthTexture=new qo(s.x,Ti)):(X.map=new qn(s.x,s.y),X.map.depthTexture=new ls(s.x,s.y,Ti)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=as,this.type===al?(X.map.depthTexture.compareFunction=H?ad:rd,X.map.depthTexture.minFilter=tn,X.map.depthTexture.magFilter=tn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ht,X.map.depthTexture.magFilter=Ht);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Y=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,E);let j=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let Ee=0;Ee<Y;Ee++){let Xe=X.getCamera(Ee);if(Z.isPointLight){let ee=X.camera,ye=X.matrix,Re=Z.distance||ee.far;Re!==ee.far&&(ee.far=Re,ee.updateProjectionMatrix()),xl.setFromMatrixPosition(Z.matrixWorld),ee.position.copy(xl),wd.copy(ee.position),wd.add(V1[Ee]),ee.up.copy(W1[Ee]),ee.lookAt(wd),ee.updateMatrixWorld(),ye.makeTranslation(-xl.x,-xl.y,-xl.z),ox.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ox,ee.coordinateSystem,ee.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(X.map),n.clear());let ee=X.getViewport(Ee);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),O.viewport(a)}i=X.getFrustum(Ee),v(y,E,Xe,Z,j,this.type)}X.isPointLightShadow!==!0&&this.type===Ba&&S(X,E),X.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(U,P,L)};function S(C,y){let E=e.update(b);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new qn(s.x,s.y,{format:$s,type:wi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(y,null,E,f,b,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(y,null,E,p,b,null)}function A(C,y,E,U){let P=null,L=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)P=L;else if(P=E.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=P.uuid,V=y.uuid,N=l[O];N===void 0&&(N={},l[O]=N);let q=N[V];q===void 0&&(q=P.clone(),N[V]=q,y.addEventListener("dispose",R)),P=q}if(P.visible=y.visible,P.wireframe=y.wireframe,U===Ba?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:h[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=E}return P}function v(C,y,E,U,P,L){if(C.visible===!1)return;if(C.layers.test(P)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&L===Ba)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);let N=e.update(C),q=C.material;if(Array.isArray(q)){let Z=N.groups;for(let X=0,ne=Z.length;X<ne;X++){let H=Z[X],Y=q[H.materialIndex];if(Y&&Y.visible){let j=A(C,Y,U,L);C.onBeforeShadow(n,C,y,E,N,j,H),n.renderBufferDirect(E,null,N,j,C,H),C.onAfterShadow(n,C,y,E,N,j,H)}}}else if(q.visible){let Z=A(C,q,U,L);C.onBeforeShadow(n,C,y,E,N,Z,null),n.renderBufferDirect(E,null,N,Z,C,null),C.onAfterShadow(n,C,y,E,N,Z,null)}}let V=C.children;for(let N=0,q=V.length;N<q;N++)v(V[N],y,E,U,P,L)}function R(C){C.target.removeEventListener("dispose",R);for(let E in l){let U=l[E],P=C.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function $1(n,e){function t(){let D=!1,te=new Mt,K=null,he=new Mt(0,0,0,0);return{setMask:function(ae){K!==ae&&!D&&(n.colorMask(ae,ae,ae,ae),K=ae)},setLocked:function(ae){D=ae},setClear:function(ae,ce,Ne,et,re){re===!0&&(ae*=et,ce*=et,Ne*=et),te.set(ae,ce,Ne,et),he.equals(te)===!1&&(n.clearColor(ae,ce,Ne,et),he.copy(te))},reset:function(){D=!1,K=null,he.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,K=null,he=null,ae=null;return{setReversed:function(ce){if(te!==ce){let Ne=e.get("EXT_clip_control");ce?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),te=ce;let et=ae;ae=null,this.setClear(et)}},getReversed:function(){return te},setTest:function(ce){ce?Me(n.DEPTH_TEST):Ze(n.DEPTH_TEST)},setMask:function(ce){K!==ce&&!D&&(n.depthMask(ce),K=ce)},setFunc:function(ce){if(te&&(ce=O0[ce]),he!==ce){switch(ce){case Uc:n.depthFunc(n.NEVER);break;case Oc:n.depthFunc(n.ALWAYS);break;case Fc:n.depthFunc(n.LESS);break;case _a:n.depthFunc(n.LEQUAL);break;case Bc:n.depthFunc(n.EQUAL);break;case zc:n.depthFunc(n.GEQUAL);break;case kc:n.depthFunc(n.GREATER);break;case Hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=ce}},setLocked:function(ce){D=ce},setClear:function(ce){ae!==ce&&(ae=ce,te&&(ce=1-ce),n.clearDepth(ce))},reset:function(){D=!1,K=null,he=null,ae=null,te=!1}}}function s(){let D=!1,te=null,K=null,he=null,ae=null,ce=null,Ne=null,et=null,re=null;return{setTest:function(Ue){D||(Ue?Me(n.STENCIL_TEST):Ze(n.STENCIL_TEST))},setMask:function(Ue){te!==Ue&&!D&&(n.stencilMask(Ue),te=Ue)},setFunc:function(Ue,Je,_e){(K!==Ue||he!==Je||ae!==_e)&&(n.stencilFunc(Ue,Je,_e),K=Ue,he=Je,ae=_e)},setOp:function(Ue,Je,_e){(ce!==Ue||Ne!==Je||et!==_e)&&(n.stencilOp(Ue,Je,_e),ce=Ue,Ne=Je,et=_e)},setLocked:function(Ue){D=Ue},setClear:function(Ue){re!==Ue&&(n.clearStencil(Ue),re=Ue)},reset:function(){D=!1,te=null,K=null,he=null,ae=null,ce=null,Ne=null,et=null,re=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},h={},f={},p=new WeakMap,g=[],b=null,m=!1,x=null,S=null,A=null,v=null,R=null,C=null,y=null,E=new me(0,0,0),U=0,P=!1,L=null,O=null,V=null,N=null,q=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=ne>=1):H.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=ne>=2);let Y=null,j={},Ee=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),ee=new Mt().fromArray(Ee),ye=new Mt().fromArray(Xe);function Re(D,te,K,he){let ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(D,ce),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<K;Ne++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(te+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}let Fe={};Fe[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(_a),Bn(!1),Dt(zf),Me(n.CULL_FACE),gn(Lr);function Me(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ze(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Wt(D,te){return f[D]!==te?(n.bindFramebuffer(D,te),f[D]=te,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function He(D,te){let K=g,he=!1;if(D){K=p.get(te),K===void 0&&(K=[],p.set(te,K));let ae=D.textures;if(K.length!==ae.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ne=ae.length;ce<Ne;ce++)K[ce]=n.COLOR_ATTACHMENT0+ce;K.length=ae.length,he=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,he=!0);he&&n.drawBuffers(K)}function vt(D){return b!==D?(n.useProgram(D),b=D,!0):!1}let Et={[Dr]:n.FUNC_ADD,[n0]:n.FUNC_SUBTRACT,[i0]:n.FUNC_REVERSE_SUBTRACT};Et[s0]=n.MIN,Et[r0]=n.MAX;let ot={[a0]:n.ZERO,[o0]:n.ONE,[l0]:n.SRC_COLOR,[Gf]:n.SRC_ALPHA,[p0]:n.SRC_ALPHA_SATURATE,[f0]:n.DST_COLOR,[u0]:n.DST_ALPHA,[c0]:n.ONE_MINUS_SRC_COLOR,[Vf]:n.ONE_MINUS_SRC_ALPHA,[d0]:n.ONE_MINUS_DST_COLOR,[h0]:n.ONE_MINUS_DST_ALPHA,[m0]:n.CONSTANT_COLOR,[g0]:n.ONE_MINUS_CONSTANT_COLOR,[x0]:n.CONSTANT_ALPHA,[_0]:n.ONE_MINUS_CONSTANT_ALPHA};function gn(D,te,K,he,ae,ce,Ne,et,re,Ue){if(D===Lr){m===!0&&(Ze(n.BLEND),m=!1);return}if(m===!1&&(Me(n.BLEND),m=!0),D!==t0){if(D!==x||Ue!==P){if((S!==Dr||R!==Dr)&&(n.blendEquation(n.FUNC_ADD),S=Dr,R=Dr),Ue)switch(D){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nr:n.blendFunc(n.ONE,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",D);break}else switch(D){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kf:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hf:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",D);break}A=null,v=null,C=null,y=null,E.set(0,0,0),U=0,x=D,P=Ue}return}ae=ae||te,ce=ce||K,Ne=Ne||he,(te!==S||ae!==R)&&(n.blendEquationSeparate(Et[te],Et[ae]),S=te,R=ae),(K!==A||he!==v||ce!==C||Ne!==y)&&(n.blendFuncSeparate(ot[K],ot[he],ot[ce],ot[Ne]),A=K,v=he,C=ce,y=Ne),(et.equals(E)===!1||re!==U)&&(n.blendColor(et.r,et.g,et.b,re),E.copy(et),U=re),x=D,P=!1}function jt(D,te){D.side===_n?Ze(n.CULL_FACE):Me(n.CULL_FACE);let K=D.side===Un;te&&(K=!K),Bn(K),D.blending===Xs&&D.transparent===!1?gn(Lr):gn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),un(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bn(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function Dt(D){D!==jg?(Me(n.CULL_FACE),D!==O&&(D===zf?n.cullFace(n.BACK):D===Qg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ze(n.CULL_FACE),O=D}function Pi(D){D!==V&&(X&&n.lineWidth(D),V=D)}function un(D,te,K){D?(Me(n.POLYGON_OFFSET_FILL),(N!==te||q!==K)&&(N=te,q=K,a.getReversed()&&(te=-te,K=-K),n.polygonOffset(te,K))):Ze(n.POLYGON_OFFSET_FILL)}function ni(D){D?Me(n.SCISSOR_TEST):Ze(n.SCISSOR_TEST)}function ii(D){D===void 0&&(D=n.TEXTURE0+Z-1),Y!==D&&(n.activeTexture(D),Y=D)}function si(D,te,K){K===void 0&&(Y===null?K=n.TEXTURE0+Z-1:K=Y);let he=j[K];he===void 0&&(he={type:void 0,texture:void 0},j[K]=he),(he.type!==D||he.texture!==te)&&(Y!==K&&(n.activeTexture(K),Y=K),n.bindTexture(D,te||Fe[D]),he.type=D,he.texture=te)}function z(){let D=j[Y];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ri(){try{n.compressedTexImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Pt(){try{n.compressedTexImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function ge(){try{n.texSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Ye(){try{n.texStorage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function I(){try{n.texStorage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function T(){try{n.texImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function G(){try{n.texImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function se(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function ie(D,te){h[D]!==te&&(n.pixelStorei(D,te),h[D]=te)}function le(D){ee.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function de(D){ye.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ye.copy(D))}function J(D,te){let K=l.get(te);K===void 0&&(K=new WeakMap,l.set(te,K));let he=K.get(D);he===void 0&&(he=n.getUniformBlockIndex(te,D.name),n.uniformBlockBinding(te,he,he),K.set(D,he))}function Q(D,te,K){let ae=l.get(te).get(D);c[ae]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,K),c[ae]=K)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,j={},f={},c={},p=new WeakMap,g=[],b=null,m=!1,x=null,S=null,A=null,v=null,R=null,C=null,y=null,E=new me(0,0,0),U=0,P=!1,L=null,O=null,V=null,N=null,q=null,ee.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ze,bindFramebuffer:Wt,drawBuffers:He,useProgram:vt,setBlending:gn,setMaterial:jt,setFlipSided:Bn,setCullFace:Dt,setLineWidth:Pi,setPolygonOffset:un,setScissorTest:ni,activeTexture:ii,bindTexture:si,unbindTexture:z,compressedTexImage2D:ri,compressedTexImage3D:Pt,texImage2D:T,texImage3D:G,pixelStorei:ie,getParameter:se,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Ye,texStorage3D:I,texSubImage2D:Lt,texSubImage3D:ge,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Be,scissor:le,viewport:de,reset:ue}}function q1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,u=new WeakMap,h=new Set,f,p=new WeakMap,g=new Set,b=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return m?new OffscreenCanvas(I,T):Ma("canvas")}function S(I,T,G){let se=1,ie=Ye(I);if((ie.width>G||ie.height>G)&&(se=G/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let le=Math.floor(se*ie.width),de=Math.floor(se*ie.height);f===void 0&&(f=x(le,de));let J=T?x(le,de):f;return J.width=le,J.height=de,J.getContext("2d").drawImage(I,0,0,le,de),Le("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+le+"x"+de+")."),J}else return"data"in I&&Le("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function A(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(I,T,G,se,ie,le=!1){if(I!==null){if(n[I]!==void 0)return n[I];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;se&&(de=e.get("EXT_texture_norm16"),de||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),G===n.SHORT&&de&&(J=de.R16_SNORM_EXT)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),T===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),G===n.SHORT&&de&&(J=de.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),G===n.SHORT&&de&&(J=de.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let Q=le?Uo:it.getTransfer(ie);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=Q===gt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),G===n.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(I,T){let G;return I?T===null||T===Ti||T===Fr?G=n.DEPTH24_STENCIL8:T===Yn?G=n.DEPTH32F_STENCIL8:T===Ha&&(G=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===Fr?G=n.DEPTH_COMPONENT24:T===Yn?G=n.DEPTH_COMPONENT32F:T===Ha&&(G=n.DEPTH_COMPONENT16),G}function E(I,T){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==tn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function U(I){let T=new WeakRef(I);i.get(I).__ref=T,g.add(T),b.register(I,T,T)}function P(I){let T=i.get(I).__ref;T!==void 0&&(g.delete(T),b.unregister(T))}function L(I){V(I.target)}function O(I){N(I.target)}function V(I){I.removeEventListener("dispose",L),P(I),Z(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function N(I){I.removeEventListener("dispose",O),P(I),ne(I)}function q(){for(let I of g){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):V(T))}g.clear(),h.clear()}function Z(I){let T=i.get(I);if(T.__webglInit===void 0)return;let G=I.source,se=p.get(G);if(se){let ie=se[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(I),Object.keys(se).length===0&&p.delete(G)}i.remove(I)}function X(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let G=I.source,se=p.get(G);delete se[T.__cacheKey],a.memory.textures--}function ne(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&V(G),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let le=0;le<T.__webglFramebuffer[ie].length;le++)n.deleteFramebuffer(T.__webglFramebuffer[ie][le]);else n.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[ie]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let se=I.textures;for(let ie=0,le=se.length;ie<le;ie++){let de=i.get(se[ie]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(se[ie])}i.remove(I)}let H=0;function Y(){H=0}function j(){return H}function Ee(I){H=I}function Xe(){let I=H;return I>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function ee(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ye(I,T){let G=i.get(I);if(I.isVideoTexture&&Qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let se=I.image;if(se===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(G,I,T);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function Re(I,T){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){jt(G,I,T);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function Fe(I,T){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){jt(G,I,T);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function Me(I,T){let G=i.get(I);if(I.version>0&&G.__version!==I.version){Bn(G,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}let Ze={[bi]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[va]:n.MIRRORED_REPEAT},Wt={[Ht]:n.NEAREST,[uu]:n.NEAREST_MIPMAP_NEAREST,[Or]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[ka]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},He={[R0]:n.NEVER,[od]:n.ALWAYS,[C0]:n.LESS,[rd]:n.LEQUAL,[I0]:n.EQUAL,[ad]:n.GEQUAL,[P0]:n.GREATER,[L0]:n.NOTEQUAL};function vt(I,T){if(T.type===Yn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===tn||T.magFilter===ka||T.magFilter===Or||T.magFilter===fi||T.minFilter===tn||T.minFilter===ka||T.minFilter===Or||T.minFilter===fi)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Ze[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ze[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ze[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Wt[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Wt[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ht||T.minFilter!==Or&&T.minFilter!==fi||T.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Et(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),U(T));let se=T.source,ie=p.get(se);ie===void 0&&(ie={},p.set(se,ie));let le=ee(T);if(le!==I.__cacheKey){ie[le]===void 0&&(ie[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ie[le].usedTimes++;let de=ie[I.__cacheKey];de!==void 0&&(ie[I.__cacheKey].usedTimes--,de.usedTimes===0&&X(T)),I.__cacheKey=le,I.__webglTexture=ie[le].texture}return G}function ot(I,T,G){return Math.floor(Math.floor(I/G)/T)}function gn(I,T,G,se){let le=I.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,se,T.data);else{le.sort((D,te)=>D.start-te.start);let de=0;for(let D=1;D<le.length;D++){let te=le[de],K=le[D],he=te.start+te.count,ae=ot(K.start,T.width,4),ce=ot(te.start,T.width,4);K.start<=he+1&&ae===ce&&ot(K.start+K.count-1,T.width,4)===ae?te.count=Math.max(te.count,K.start+K.count-te.start):(++de,le[de]=K)}le.length=de+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let D=0,te=le.length;D<te;D++){let K=le[D],he=Math.floor(K.start/4),ae=Math.ceil(K.count/4),ce=he%T.width,Ne=Math.floor(he/T.width),et=ae,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,ce,Ne,et,re,G,se,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function jt(I,T,G){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);let ie=Et(I,T),le=T.source;t.bindTexture(se,I.__webglTexture,n.TEXTURE0+G);let de=i.get(le);if(le.version!==de.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let re=it.getPrimaries(it.workingColorSpace),Ue=T.colorSpace===gs?null:it.getPrimaries(T.colorSpace),Je=T.colorSpace===gs||re===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=S(T.image,!1,s.maxTextureSize);Q=Be(T,Q);let ue=r.convert(T.format,T.colorSpace),D=r.convert(T.type),te=C(T.internalFormat,ue,D,T.normalized,T.colorSpace,T.isVideoTexture);vt(se,T);let K,he=T.mipmaps,ae=T.isVideoTexture!==!0,ce=de.__version===void 0||ie===!0,Ne=le.dataReady,et=E(T,Q);if(T.isDepthTexture)te=y(T.format===ms,T.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,te,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,ue,D,null));else if(T.isDataTexture)if(he.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,et,te,he[0].width,he[0].height);for(let re=0,Ue=he.length;re<Ue;re++)K=he[re],ae?Ne&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,ue,D,K.data):t.texImage2D(n.TEXTURE_2D,re,te,K.width,K.height,0,ue,D,K.data);T.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,et,te,Q.width,Q.height),Ne&&gn(T,Q,ue,D)):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,ue,D,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,te,he[0].width,he[0].height,Q.depth);for(let re=0,Ue=he.length;re<Ue;re++)if(K=he[re],T.format!==di)if(ue!==null)if(ae){if(Ne)if(T.layerUpdates.size>0){let Je=xd(K.width,K.height,T.format,T.type);for(let _e of T.layerUpdates){let yt=K.data.subarray(_e*Je/K.data.BYTES_PER_ELEMENT,(_e+1)*Je/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,_e,K.width,K.height,1,ue,yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,Q.depth,ue,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,te,K.width,K.height,Q.depth,0,K.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,Q.depth,ue,D,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,te,K.width,K.height,Q.depth,0,ue,D,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,et,te,he[0].width,he[0].height);for(let re=0,Ue=he.length;re<Ue;re++)K=he[re],T.format!==di?ue!==null?ae?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,ue,K.data):t.compressedTexImage2D(n.TEXTURE_2D,re,te,K.width,K.height,0,K.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ne&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,ue,D,K.data):t.texImage2D(n.TEXTURE_2D,re,te,K.width,K.height,0,ue,D,K.data)}else if(T.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,te,Q.width,Q.height,Q.depth),Ne)if(T.layerUpdates.size>0){let re=xd(Q.width,Q.height,T.format,T.type);for(let Ue of T.layerUpdates){let Je=Q.data.subarray(Ue*re/Q.data.BYTES_PER_ELEMENT,(Ue+1)*re/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,Q.width,Q.height,1,ue,D,Je)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ue,D,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,Q.width,Q.height,Q.depth,0,ue,D,Q.data);else if(T.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,et,te,Q.width,Q.height,Q.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ue,D,Q.data)):t.texImage3D(n.TEXTURE_3D,0,te,Q.width,Q.height,Q.depth,0,ue,D,Q.data);else if(T.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,et,te,Q.width,Q.height);else{let re=Q.width,Ue=Q.height;for(let Je=0;Je<et;Je++)t.texImage2D(n.TEXTURE_2D,Je,te,re,Ue,0,ue,D,null),re>>=1,Ue>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),Q.parentNode!==re){re.appendChild(Q),h.add(T),re.onpaint=Ue=>{let Je=Ue.changedElements;for(let _e of h)Je.includes(_e.image)&&(_e.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let Je=n.RGBA,_e=n.RGBA,yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Je,_e,yt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(ae&&ce){let re=Ye(he[0]);t.texStorage2D(n.TEXTURE_2D,et,te,re.width,re.height)}for(let re=0,Ue=he.length;re<Ue;re++)K=he[re],ae?Ne&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ue,D,K):t.texImage2D(n.TEXTURE_2D,re,te,ue,D,K);T.generateMipmaps=!1}else if(ae){if(ce){let re=Ye(Q);t.texStorage2D(n.TEXTURE_2D,et,te,re.width,re.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,D,Q)}else t.texImage2D(n.TEXTURE_2D,0,te,ue,D,Q);A(T)&&T.mipmapsAutoUpdate===!0&&v(se),de.__version=le.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Bn(I,T,G){if(T.image.length!==6)return;let se=Et(I,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let le=i.get(ie);if(ie.version!==le.__version||se===!0){t.activeTexture(n.TEXTURE0+G);let de=it.getPrimaries(it.workingColorSpace),J=T.colorSpace===gs?null:it.getPrimaries(T.colorSpace),Q=T.colorSpace===gs||de===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ue=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!ue&&!D?te[_e]=S(T.image[_e],!0,s.maxCubemapSize):te[_e]=D?T.image[_e].image:T.image[_e],te[_e]=Be(T,te[_e]);let K=te[0],he=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),ce=C(T.internalFormat,he,ae,T.normalized,T.colorSpace),Ne=T.isVideoTexture!==!0,et=le.__version===void 0||se===!0,re=ie.dataReady,Ue=E(T,K);vt(n.TEXTURE_CUBE_MAP,T);let Je;if(T.isDepthTexture){if(ce=y(T.format===ms,T.type),et)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,K.width,K.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,K.width,K.height,0,he,ae,null)}else if(ue){Ne&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ce,K.width,K.height);for(let _e=0;_e<6;_e++){Je=te[_e].mipmaps;for(let yt=0;yt<Je.length;yt++){let hn=Je[yt];T.format!==di?he!==null?Ne?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt,0,0,hn.width,hn.height,he,hn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt,ce,hn.width,hn.height,0,hn.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt,0,0,hn.width,hn.height,he,ae,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt,ce,hn.width,hn.height,0,he,ae,hn.data)}}}else{if(Je=T.mipmaps,Ne&&et){Je.length>0&&Ue++;let _e=Ye(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){Ne?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,he,ae,te[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,te[_e].width,te[_e].height,0,he,ae,te[_e].data);for(let yt=0;yt<Je.length;yt++){let Is=Je[yt].image[_e].image;Ne?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt+1,0,0,Is.width,Is.height,he,ae,Is.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt+1,ce,Is.width,Is.height,0,he,ae,Is.data)}}else{Ne?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,he,ae,te[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,he,ae,te[_e]);for(let yt=0;yt<Je.length;yt++){let hn=Je[yt];Ne?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt+1,0,0,he,ae,hn.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt+1,ce,he,ae,hn.image[_e])}}}A(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),le.__version=ie.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Dt(I,T,G,se,ie,le){let de=r.convert(G.format,G.colorSpace),J=r.convert(G.type),Q=C(G.internalFormat,de,J,G.normalized,G.colorSpace),ue=i.get(T),D=i.get(G);if(D.__renderTarget=T,!ue.__hasExternalTextures){let te=Math.max(1,T.width>>le),K=Math.max(1,T.height>>le);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,le,Q,te,K,T.depth,0,de,J,null):t.texImage2D(ie,le,Q,te,K,0,de,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ge(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ie,D.__webglTexture,0,Lt(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ie,D.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(I,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let se=T.depthTexture,ie=se&&se.isDepthTexture?se.type:null,le=y(T.stencilBuffer,ie),de=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(T),le,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(T),le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,le,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,I)}else{let se=T.textures;for(let ie=0;ie<se.length;ie++){let le=se[ie],de=r.convert(le.format,le.colorSpace),J=r.convert(le.type),Q=C(le.internalFormat,de,J,le.normalized,le.colorSpace);ge(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(T),Q,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function un(I,T,G){let se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(T.depthTexture);ie.__renderTarget=T;let le=se?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),se?Me(T.depthTexture,0):ye(T.depthTexture,0);let de=ie.__webglTexture,J=Lt(T),Q=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ue=T.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===as)ge(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Q,de,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Q,de,0);else if(T.depthTexture.format===ms)ge(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Q,de,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Q,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ni(I){let T=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=se}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let se=0;se<6;se++)un(T.__webglFramebuffer[se],I,se);else I.texture.mipmaps.length>0?un(T.__webglFramebuffer[0],I,0):un(T.__webglFramebuffer,I,0);else if(G){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),Pi(T.__webglDepthbuffer[se],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,le)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Pi(T.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ii(I,T,G){let se=i.get(I);T!==void 0&&Dt(se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ni(I)}function si(I){let T=I.texture,G=i.get(I),se=i.get(T);I.addEventListener("dispose",O),U(I);let ie=I.textures,le=I.isWebGLCubeRenderTarget===!0,de=ie.length>1;if(de||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,a.memory.textures++),le){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[J][Q]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(de)for(let J=0,Q=ie.length;J<Q;J++){let ue=i.get(ie[J]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ge(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ie.length;J++){let Q=ie[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ue=r.convert(Q.format,Q.colorSpace),D=r.convert(Q.type),te=C(Q.internalFormat,ue,D,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),K=Lt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,te,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Pi(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),vt(n.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Dt(G.__webglFramebuffer[J][Q],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Dt(G.__webglFramebuffer[J],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(de){for(let J=0,Q=ie.length;J<Q;J++){let ue=ie[J],D=i.get(ue),te=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,D.__webglTexture),vt(te,ue),Dt(G.__webglFramebuffer,I,ue,n.COLOR_ATTACHMENT0+J,te,0),A(ue)&&v(te)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),vt(J,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Dt(G.__webglFramebuffer[Q],I,T,n.COLOR_ATTACHMENT0,J,Q);else Dt(G.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,J,0);A(T)?v(J):T.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ni(I)}function z(I){let T=I.textures;for(let G=0,se=T.length;G<se;G++){let ie=T[G];if(A(ie)&&ie.mipmapsAutoUpdate===!0){let le=R(I),de=i.get(ie).__webglTexture;t.bindTexture(le,de),v(le),t.unbindTexture()}}}let ri=[];function Pt(I){if(I.samples>0){if(ge(I)===!1){let T=I.textures,G=I.width,se=I.height,ie=n.COLOR_BUFFER_BIT,le=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(I),J=T.length>1;if(J)for(let ue=0;ue<T.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let D=i.get(T[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,G,se,0,0,G,se,ie,n.NEAREST),c===!0&&(ri.length=0,ri.push(n.COLOR_ATTACHMENT0+ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ri.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ri))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ue=0;ue<T.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let D=i.get(T[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Lt(I){return Math.min(s.maxSamples,I.samples)}function ge(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qt(I){let T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Be(I,T){let G=I.colorSpace,se=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Pn&&G!==gs&&(it.getTransfer(G)===gt?(se!==di||ie!==Hn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",G)),T}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Xe,this.resetTextureUnits=Y,this.getTextureUnits=j,this.setTextureUnits=Ee,this.setTexture2D=ye,this.setTexture2DArray=Re,this.setTexture3D=Fe,this.setTextureCube=Me,this.rebindTextures=ii,this.setupRenderTarget=si,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=ni,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ge,this.dispose=q}function Y1(n,e){function t(i,s=gs){let r,a=it.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===du)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ed)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===td)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jf)return n.BYTE;if(i===Qf)return n.SHORT;if(i===Ha)return n.UNSIGNED_SHORT;if(i===hu)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===nd)return n.ALPHA;if(i===id)return n.RGB;if(i===di)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===pu)return n.RED;if(i===mu)return n.RED_INTEGER;if(i===$s)return n.RG;if(i===gu)return n.RG_INTEGER;if(i===xu)return n.RGBA_INTEGER;if(i===ol||i===ll||i===cl||i===ul)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_u||i===vu||i===yu||i===Mu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bu||i===Su||i===Tu||i===wu||i===Eu||i===hl||i===Au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bu||i===Su)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wu)return r.COMPRESSED_R11_EAC;if(i===Eu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hl)return r.COMPRESSED_RG11_EAC;if(i===Au)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ru||i===Cu||i===Iu||i===Pu||i===Lu||i===Nu||i===Du||i===Uu||i===Ou||i===Fu||i===Bu||i===zu||i===ku||i===Hu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ru)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Iu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Du)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ou)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ku)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hu)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gu||i===Vu||i===Wu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Gu)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xu||i===$u||i===fl||i===qu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function j1(n,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,pd(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,S,A,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),h(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&p(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),b(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?c(m,x,S,A):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Un&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Un&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let S=e.get(x),A=S.envMap,v=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_x),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,S,A){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*S,m.scale.value=A*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function h(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,S){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Un&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function b(m,x){let S=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Q1(n,e,t,i){let s={},r={};function a(S,A){let v=A.program;i.uniformBlockBinding(S,v,s[S.id])}function o(S,A){let v=s[S.id];v===void 0&&(g(S),v=c(S),s[S.id]=v,S.addEventListener("dispose",m));let R=A.program;i.updateUBOMapping(S,R);let C=e.render.frame;r[S.id]!==C&&(l(S),r[S.id]=C)}function c(S){let A=n.createBuffer(),v=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,v,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(S){let A=s[S.id],v=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let C=0,y=v.length;C<y;C++){let E=v[C];if(Array.isArray(E))for(let U=0,P=E.length;U<P;U++)u(E[U],C,U,R);else u(E,C,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,A,v,R){if(f(S,A,v,R)===!0){let C=S.__offset,y=S.value;if(Array.isArray(y)){let E=0;for(let U=0;U<y.length;U++){let P=y[U],L=b(P,!0);h(P,S.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,S.__data)}}function h(S,A,v){typeof S=="number"||typeof S=="boolean"?A[v]=S:S.isMatrix3?(A[v]=S.elements[0],A[v+1]=S.elements[1],A[v+2]=S.elements[2],A[v+3]=0,A[v+4]=S.elements[3],A[v+5]=S.elements[4],A[v+6]=S.elements[5],A[v+7]=0,A[v+8]=S.elements[6],A[v+9]=S.elements[7],A[v+10]=S.elements[8],A[v+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-v),v):S.toArray(A,v)}function f(S,A,v,R){let C=S.value,y=A+"_"+v;if(Array.isArray(C)){R[y]===void 0&&(R[y]=[]);let E=R[y],U=!1;for(let P=0;P<C.length;P++)p(C[P],E,P)===!0&&(U=!0);return U}return p(C,R,y)}function p(S,A,v){if(A[v]===void 0)return typeof S=="number"||typeof S=="boolean"?A[v]=S:ArrayBuffer.isView(S)?A[v]=S.slice():A[v]=S.clone(),!0;{let R=A[v];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function g(S){let A=S.uniforms,v=0,R=16;for(let y=0,E=A.length;y<E;y++){let U=Array.isArray(A[y])?A[y]:[A[y]];for(let P=0,L=U.length;P<L;P++){let O=U[P],V=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(A[y])||Array.isArray(O.value),q=v;for(let X=0,ne=V.length;X<ne;X++){let H=V[X],Y=b(H,N),j=v%R,Ee=j%Y.boundary,Xe=j+Ee;v+=Ee,Xe!==0&&R-Xe<Y.storage&&(v+=R-Xe),X===0&&(q=v),v+=Y.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((v-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let C=v%R;return C>0&&(v+=R-C),S.__size=v,S.__cache={},this}function b(S,A){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(S){let A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:x}}function tT(){return ki===null&&(ki=new Ca(eT,16,16,$s,wi),ki.name="DFG_LUT",ki.minFilter=tn,ki.magFilter=tn,ki.wrapS=oi,ki.wrapT=oi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var _y,vy,yy,My,by,Sy,Ty,wy,Ey,Ay,Ry,Cy,Iy,Py,Ly,Ny,Dy,Uy,Oy,Fy,By,zy,ky,Hy,Gy,Vy,Wy,Xy,$y,qy,Yy,Ky,Zy,Jy,jy,Qy,eM,tM,nM,iM,sM,rM,aM,oM,lM,cM,uM,hM,fM,dM,pM,mM,gM,xM,_M,vM,yM,MM,bM,SM,TM,wM,EM,AM,RM,CM,IM,PM,LM,NM,DM,UM,OM,FM,BM,zM,kM,HM,GM,VM,WM,XM,$M,qM,YM,KM,ZM,JM,jM,QM,eb,tb,nb,ib,sb,rb,ab,ob,lb,cb,ub,hb,fb,db,pb,mb,gb,xb,_b,vb,yb,Mb,bb,Sb,Tb,wb,Eb,Ab,Rb,Cb,Ib,Pb,Lb,Nb,Db,Ub,Ob,Fb,Bb,zb,kb,Hb,Gb,Vb,Wb,Xb,$b,qb,Yb,Kb,Zb,nt,ve,Hi,Ju,Jb,cx,vl,H0,iS,sS,ux,hx,rS,aS,oS,Qu,_S,fx,dx,px,mx,gx,xx,X0,$0,q0,Y0,K0,Ed,Ad,Rd,Td,Va,o1,l1,j0,f1,ju,_1,y1,b1,T1,E1,C1,Id,Pd,F1,H1,G1,V1,W1,ox,xl,wd,K1,Z1,Ld,Nd,J1,_x,eT,ki,eh,ih=bo(()=>{Sd();Sd();_y=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vy=`#ifdef USE_ALPHAHASH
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
#endif`,yy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,My=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,by=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ty=`#ifdef USE_AOMAP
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
#endif`,wy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ey=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ay=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ry=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Py=`#ifdef USE_IRIDESCENCE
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
#endif`,Ly=`#ifdef USE_BUMPMAP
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
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,By=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Hy=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Gy=`vec3 transformedNormal = objectNormal;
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
#endif`,Vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$y=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ky=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,jy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,eM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sM=`#ifdef USE_GRADIENTMAP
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
}`,rM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lM=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,cM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,uM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,mM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gM=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_M=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,yM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,MM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,EM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AM=`#if defined( USE_POINTS_UV )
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
#endif`,RM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,PM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,LM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NM=`#ifdef USE_MORPHTARGETS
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
#endif`,DM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,OM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,FM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kM=`#ifdef USE_NORMALMAP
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
#endif`,HM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$M=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,eb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,tb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,nb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sb=`#ifdef USE_SKINNING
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
#endif`,rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ab=`#ifdef USE_SKINNING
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
#endif`,ob=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ub=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hb=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fb=`#ifdef USE_TRANSMISSION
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,gb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_b=`uniform sampler2D t2D;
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
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`#include <common>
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
}`,Tb=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wb=`#define DISTANCE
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
}`,Eb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cb=`uniform float scale;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Pb=`#include <common>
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Nb=`#define LAMBERT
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
}`,Db=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ub=`#define MATCAP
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
}`,Ob=`#define MATCAP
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
}`,Fb=`#define NORMAL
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
}`,Bb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zb=`#define PHONG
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
}`,kb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Hb=`#define STANDARD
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
}`,Gb=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Vb=`#define TOON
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
}`,Wb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Xb=`uniform float size;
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
}`,$b=`uniform vec3 diffuse;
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
}`,qb=`#include <common>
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
}`,Yb=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Kb=`uniform float rotation;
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
}`,Zb=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:_y,alphahash_pars_fragment:vy,alphamap_fragment:yy,alphamap_pars_fragment:My,alphatest_fragment:by,alphatest_pars_fragment:Sy,aomap_fragment:Ty,aomap_pars_fragment:wy,batching_pars_vertex:Ey,batching_vertex:Ay,begin_vertex:Ry,beginnormal_vertex:Cy,bsdfs:Iy,iridescence_fragment:Py,bumpmap_pars_fragment:Ly,clipping_planes_fragment:Ny,clipping_planes_pars_fragment:Dy,clipping_planes_pars_vertex:Uy,clipping_planes_vertex:Oy,color_fragment:Fy,color_pars_fragment:By,color_pars_vertex:zy,color_vertex:ky,common:Hy,defaultnormal_vertex:Gy,displacementmap_pars_vertex:Vy,displacementmap_vertex:Wy,emissivemap_fragment:Xy,emissivemap_pars_fragment:$y,colorspace_fragment:qy,colorspace_pars_fragment:Yy,envmap_fragment:Ky,envmap_common_pars_fragment:Zy,envmap_pars_fragment:Jy,envmap_pars_vertex:jy,envmap_physical_pars_fragment:cM,envmap_vertex:Qy,fog_vertex:eM,fog_pars_vertex:tM,fog_fragment:nM,fog_pars_fragment:iM,gradientmap_pars_fragment:sM,lightmap_pars_fragment:rM,lights_lambert_fragment:aM,lights_lambert_pars_fragment:oM,lights_pars_begin:lM,lights_toon_fragment:uM,lights_toon_pars_fragment:hM,lights_phong_fragment:fM,lights_phong_pars_fragment:dM,lights_physical_fragment:pM,lights_physical_pars_fragment:mM,lights_fragment_begin:gM,lights_fragment_maps:xM,lights_fragment_end:_M,lightprobes_pars_fragment:vM,logdepthbuf_fragment:yM,logdepthbuf_pars_fragment:MM,logdepthbuf_pars_vertex:bM,logdepthbuf_vertex:SM,map_fragment:TM,map_pars_fragment:wM,map_particle_fragment:EM,map_particle_pars_fragment:AM,metalnessmap_fragment:RM,metalnessmap_pars_fragment:CM,morphinstance_vertex:IM,morphcolor_vertex:PM,morphnormal_vertex:LM,morphtarget_pars_vertex:NM,morphtarget_vertex:DM,normal_fragment_begin:UM,normal_fragment_maps:OM,normal_pars_fragment:FM,normal_pars_vertex:BM,normal_vertex:zM,normalmap_pars_fragment:kM,clearcoat_normal_fragment_begin:HM,clearcoat_normal_fragment_maps:GM,clearcoat_pars_fragment:VM,iridescence_pars_fragment:WM,opaque_fragment:XM,packing:$M,premultiplied_alpha_fragment:qM,project_vertex:YM,dithering_fragment:KM,dithering_pars_fragment:ZM,roughnessmap_fragment:JM,roughnessmap_pars_fragment:jM,shadowmap_pars_fragment:QM,shadowmap_pars_vertex:eb,shadowmap_vertex:tb,shadowmask_pars_fragment:nb,skinbase_vertex:ib,skinning_pars_vertex:sb,skinning_vertex:rb,skinnormal_vertex:ab,specularmap_fragment:ob,specularmap_pars_fragment:lb,tonemapping_fragment:cb,tonemapping_pars_fragment:ub,transmission_fragment:hb,transmission_pars_fragment:fb,uv_pars_fragment:db,uv_pars_vertex:pb,uv_vertex:mb,worldpos_vertex:gb,background_vert:xb,background_frag:_b,backgroundCube_vert:vb,backgroundCube_frag:yb,cube_vert:Mb,cube_frag:bb,depth_vert:Sb,depth_frag:Tb,distance_vert:wb,distance_frag:Eb,equirect_vert:Ab,equirect_frag:Rb,linedashed_vert:Cb,linedashed_frag:Ib,meshbasic_vert:Pb,meshbasic_frag:Lb,meshlambert_vert:Nb,meshlambert_frag:Db,meshmatcap_vert:Ub,meshmatcap_frag:Ob,meshnormal_vert:Fb,meshnormal_frag:Bb,meshphong_vert:zb,meshphong_frag:kb,meshphysical_vert:Hb,meshphysical_frag:Gb,meshtoon_vert:Vb,meshtoon_frag:Wb,points_vert:Xb,points_frag:$b,shadow_vert:qb,shadow_frag:Yb,sprite_vert:Kb,sprite_frag:Zb},ve={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Hi={basic:{uniforms:En([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:En([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:En([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:En([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:En([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new me(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:En([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:En([ve.points,ve.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:En([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:En([ve.common,ve.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:En([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:En([ve.sprite,ve.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:En([ve.common,ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:En([ve.lights,ve.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Hi.physical={uniforms:En([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};Ju={r:0,b:0,g:0},Jb=new $e,cx=new qe;cx.set(-1,0,0,0,1,0,0,0,1);vl=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Lr});r.uniforms.tEquirect.value=t;let a=new Oe(s,r),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=tn),new Oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},H0=256,iS=3,sS=20,ux=256,hx=16,rS=3,aS=new F,oS=new me,Qu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Oa(1,10,null),this._boxMesh=new Oe(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=aS}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(oS));let m=new Oa(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(H0,hd(e))}_fromTexture(e,t){e.mapping===Ur||e.mapping===za?this._setSize(e.image.length===0?H0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=G0(e,!1,!1),i=Math.log2(e)-iS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=G0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ur||e.mapping===za?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lS(),this._integrationMaterial=cS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hx);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-rS)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(ux*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};_S={[Wf]:"LINEAR_TONE_MAPPING",[Xf]:"REINHARD_TONE_MAPPING",[$f]:"CINEON_TONE_MAPPING",[qf]:"ACES_FILMIC_TONE_MAPPING",[Kf]:"AGX_TONE_MAPPING",[Zf]:"NEUTRAL_TONE_MAPPING",[Yf]:"CUSTOM_TONE_MAPPING"};fx=new nn,dx=new ls(1,1),px=new qo(1),mx=new Fo,gx=new Wc,xx=new Xo,X0=[],$0=[],q0=new Float32Array(16),Y0=new Float32Array(9),K0=new Float32Array(4);Ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zS(t.type)}},Ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r1(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Td=/(\w+)(\])?(\[|\.)?/g;Va=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);a1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};o1=37297,l1=0;j0=new qe;f1={[Wf]:"Linear",[Xf]:"Reinhard",[$f]:"Cineon",[qf]:"ACESFilmic",[Kf]:"AgX",[Zf]:"Neutral",[Yf]:"Custom"};ju=new F;_1=/^[ \t]*#include +<([\w\d./]+)>/gm;y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;b1={[al]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};T1={[za]:"ENVMAP_MODE_REFRACTION"};E1={[ou]:"ENVMAP_BLENDING_MULTIPLY",[v0]:"ENVMAP_BLENDING_MIX",[y0]:"ENVMAP_BLENDING_ADD"};C1=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pd(e),t.set(e,i)),i}},Pd=class{constructor(e){this.id=C1++,this.code=e,this.usedTimes=0}};F1=0;H1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,V1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],W1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ox=new $e,xl=new F,wd=new F;K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z1=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hi({vertexShader:K1,fragmentShader:Z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends Si{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new Ld,x={},S=t.getContextAttributes(),A=null,v=null,R=[],C=[],y=new Ve,E=null,U=null,P=new en;P.viewport=new Mt;let L=new en;L.viewport=new Mt;let O=[P,L],V=new iu,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ye=R[ee];return ye===void 0&&(ye=new wa,R[ee]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(ee){let ye=R[ee];return ye===void 0&&(ye=new wa,R[ee]=ye),ye.getGripSpace()},this.getHand=function(ee){let ye=R[ee];return ye===void 0&&(ye=new wa,R[ee]=ye),ye.getHandSpace()};function Z(ee){let ye=C.indexOf(ee.inputSource);if(ye===-1)return;let Re=R[ye];Re!==void 0&&(Re.update(ee.inputSource,ee.frame,l||a),Re.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let ee=0;ee<R.length;ee++){let ye=C[ee];ye!==null&&(C[ee]=null,R[ee].disconnect(ye))}N=null,q=null,m.reset();for(let ee in x)delete x[ee];if(e.setRenderTarget(A),p=null,f=null,h=null,s=null,v=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),U!==null){let ee=U.camera;ee.fov=U.fov,ee.zoom=U.zoom,ee.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Fe=null,Me=null;S.depth&&(Me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=S.stencil?ms:as,Fe=S.stencil?Fr:Ti);let Ze={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new qn(f.textureWidth,f.textureHeight,{format:di,type:Hn,depthTexture:new ls(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new qn(p.framebufferWidth,p.framebufferHeight,{format:di,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(ee){for(let ye=0;ye<ee.removed.length;ye++){let Re=ee.removed[ye],Fe=C.indexOf(Re);Fe>=0&&(C[Fe]=null,R[Fe].disconnect(Re))}for(let ye=0;ye<ee.added.length;ye++){let Re=ee.added[ye],Fe=C.indexOf(Re);if(Fe===-1){for(let Ze=0;Ze<R.length;Ze++)if(Ze>=C.length){C.push(Re),Fe=Ze;break}else if(C[Ze]===null){C[Ze]=Re,Fe=Ze;break}if(Fe===-1)break}let Me=R[Fe];Me&&Me.connect(Re)}}function H(ee,ye){ye===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ye.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ye=ee.near,Re=ee.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),V.near=L.near=P.near=ye,V.far=L.far=P.far=Re,(N!==V.near||q!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,q=V.far),V.layers.mask=ee.layers.mask|6,P.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let Fe=ee.parent,Me=V.cameras;H(V,Fe);for(let Ze=0;Ze<Me.length;Ze++)H(Me[Ze],Fe);V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&ee.isPerspectiveCamera&&(U={camera:ee,fov:ee.fov,zoom:ee.zoom}),Y(ee,V,Fe)};function Y(ee,ye,Re){Re===null?ee.matrix.copy(ye.matrixWorld):(ee.matrix.copy(Re.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ye.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ye.projectionMatrix),ee.projectionMatrixInverse.copy(ye.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Sr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ee){c=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(ee){return x[ee]};let j=null;function Ee(ee,ye){if(u=ye.getViewerPose(l||a),g=ye,u!==null){let Re=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Fe=!1;Re.length!==V.cameras.length&&(V.cameras.length=0,Fe=!0);for(let He=0;He<Re.length;He++){let vt=Re[He],Et=null;if(p!==null)Et=p.getViewport(vt);else{let gn=h.getViewSubImage(f,vt);Et=gn.viewport,He===0&&(e.setRenderTargetTextures(v,gn.colorTexture,gn.depthStencilTexture),e.setRenderTarget(v))}let ot=O[He];ot===void 0&&(ot=new en,ot.layers.enable(He),ot.viewport=new Mt,O[He]=ot),ot.matrix.fromArray(vt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(vt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Et.x,Et.y,Et.width,Et.height),He===0&&(V.matrix.copy(ot.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Fe===!0&&V.cameras.push(ot)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=i.getBinding();let He=h.getDepthInformation(Re[0]);He&&He.isValid&&He.texture&&m.init(He,s.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),h=i.getBinding();for(let He=0;He<Re.length;He++){let vt=Re[He].camera;if(vt){let Et=x[vt];Et||(Et=new Yo,x[vt]=Et);let ot=h.getCameraImage(vt);Et.sourceTexture=ot}}}}for(let Re=0;Re<R.length;Re++){let Fe=C[Re],Me=R[Re];Fe!==null&&Me!==void 0&&Me.update(Fe,ye,l||a)}j&&j(ee,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),g=null}let Xe=new lx;Xe.setAnimationLoop(Ee),this.setAnimationLoop=function(ee){j=ee},this.dispose=function(){}}},J1=new $e,_x=new qe;_x.set(-1,0,0,0,1,0,0,0,1);eT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;eh=class{constructor(e={}){let{canvas:t=N0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Hn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let b=p,m=new Set([xu,gu,mu]),x=new Set([Hn,Ti,Ha,Fr,fu,du]),S=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},R=null,C=null,y=[],E=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,O=null,V=null,N=null,q=null;this._outputColorSpace=Bt;let Z=0,X=0,ne=null,H=-1,Y=null,j=new Mt,Ee=new Mt,Xe=null,ee=new me(0),ye=0,Re=t.width,Fe=t.height,Me=1,Ze=null,Wt=null,He=new Mt(0,0,Re,Fe),vt=new Mt(0,0,Re,Fe),Et=!1,ot=new ks,gn=new Xc,jt=!1,Bn=!1,Dt=new $e,Pi=new F,un=new Mt,ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function si(){return ne===null?Me:1}let z=i;function ri(w,B){return t.getContext(w,B)}let Pt,Lt,ge,Qt,Be,Ye,I,T,G,se,ie,le,de,J,Q,ue,D,te,K,he,ae,ce,Ne;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",_e,!1),z===null){let B="webgl2";if(z=ri(B,w),z===null)throw ri(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(w){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ge("WebGLRenderer: "+w.message),w}function et(){Pt=new fS(z),Pt.init(),ae=new Y1(z,Pt),Lt=new tS(z,Pt,e,ae),ge=new $1(z,Pt),Lt.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),V=z.createFramebuffer(),N=z.createFramebuffer(),q=z.createFramebuffer(),Qt=new mS(z),Be=new L1,Ye=new q1(z,Pt,ge,Be,Lt,ae,Qt),I=new hS(P),T=new xy(z),ce=new Qb(z,T),G=new dS(z,T,Qt,ce),se=new xS(z,G,T,ce,Qt),te=new gS(z,Lt,Ye),Q=new nS(Be),ie=new P1(P,I,Pt,Lt,ce,Q),le=new j1(P,Be),de=new D1,J=new k1(Pt),D=new jb(P,I,ge,se,g,c),ue=new X1(P,se,Lt),Ne=new Q1(z,Qt,Lt,ge),K=new eS(z,Pt,Qt),he=new pS(z,Pt,Qt),Qt.programs=ie.programs,P.capabilities=Lt,P.extensions=Pt,P.properties=Be,P.renderLists=de,P.shadowMap=ue,P.state=ge,P.info=Qt}b!==Hn&&(U=new vS(b,t.width,t.height,o,s,r));let re=new Nd(P,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(w){w!==void 0&&(Me=w,this.setSize(Re,Fe,!1))},this.getSize=function(w){return w.set(Re,Fe)},this.setSize=function(w,B,$=!0){if(re.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,Fe=B,t.width=Math.floor(w*Me),t.height=Math.floor(B*Me),$===!0&&(t.style.width=w+"px",t.style.height=B+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Re*Me,Fe*Me).floor()},this.setDrawingBufferSize=function(w,B,$){Re=w,Fe=B,Me=$,t.width=Math.floor(w*$),t.height=Math.floor(B*$),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(b===Hn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(He)},this.setViewport=function(w,B,$,k){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,B,$,k),ge.viewport(j.copy(He).multiplyScalar(si()).round())},this.getScissor=function(w){return w.copy(vt)},this.setScissor=function(w,B,$,k){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,B,$,k),ge.scissor(Ee.copy(vt).multiplyScalar(si()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(w){ge.setScissorTest(Et=w)},this.setOpaqueSort=function(w){Ze=w},this.setTransparentSort=function(w){Wt=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,$=!0){let k=0;if(w){let W=!1;if(ne!==null){let pe=ne.texture.format;W=m.has(pe)}if(W){let pe=ne.texture.type,Ae=x.has(pe),fe=D.getClearColor(),be=D.getClearAlpha(),Pe=fe.r,Ke=fe.g,lt=fe.b;Ae?(S[0]=Pe,S[1]=Ke,S[2]=lt,S[3]=be,z.clearBufferuiv(z.COLOR,0,S)):(A[0]=Pe,A[1]=Ke,A[2]=lt,A[3]=be,z.clearBufferiv(z.COLOR,0,A))}else k|=z.COLOR_BUFFER_BIT}B&&(k|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&z.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),de.dispose(),J.dispose(),Ye.dispose(),Be.dispose(),I.dispose(),se.dispose(),G.dispose(),ce.dispose(),Ne.dispose(),ie.dispose(),re.dispose(),re.removeEventListener("sessionstart",eg),re.removeEventListener("sessionend",tg),hr.stop()};function Ue(w){w.preventDefault(),Oo("WebGLRenderer: Context Lost."),L=!0}function Je(){Oo("WebGLRenderer: Context Restored."),L=!1;let w=Qt.autoReset,B=ue.enabled,$=ue.autoUpdate,k=ue.needsUpdate,W=ue.type;et(),Qt.autoReset=w,ue.enabled=B,ue.autoUpdate=$,ue.needsUpdate=k,ue.type=W}function _e(w){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function yt(w){let B=w.target;B.removeEventListener("dispose",yt),hn(B)}function hn(w){Is(w),Be.remove(w)}function Is(w){let B=Be.get(w).programs;B!==void 0&&(B.forEach(function($){ie.releaseProgram($)}),w.isShaderMaterial&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,$,k,W,pe){B===null&&(B=ni);let Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,fe=cv(w,B,$,k,W);ge.setMaterial(k,Ae);let be=$.index,Pe=1;if(k.wireframe===!0){if(be=G.getWireframeAttribute($),be===void 0)return;Pe=2}let Ke=$.drawRange,lt=$.attributes.position,Ce=Ke.start*Pe,ct=(Ke.start+Ke.count)*Pe;pe!==null&&(Ce=Math.max(Ce,pe.start*Pe),ct=Math.min(ct,(pe.start+pe.count)*Pe)),be!==null?(Ce=Math.max(Ce,0),ct=Math.min(ct,be.count)):lt!=null&&(Ce=Math.max(Ce,0),ct=Math.min(ct,lt.count));let Xt=ct-Ce;if(Xt<0||Xt===1/0)return;ce.setup(W,k,fe,$,be);let Rt,At=K;if(be!==null&&(Rt=T.get(be),At=he,At.setIndex(Rt)),W.isMesh)k.wireframe===!0?(ge.setLineWidth(k.wireframeLinewidth*si()),At.setMode(z.LINES)):At.setMode(z.TRIANGLES);else if(W.isLine){let bn=k.linewidth;bn===void 0&&(bn=1),ge.setLineWidth(bn*si()),W.isLineSegments?At.setMode(z.LINES):W.isLineLoop?At.setMode(z.LINE_LOOP):At.setMode(z.LINE_STRIP)}else W.isPoints?At.setMode(z.POINTS):W.isSprite&&At.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))At.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let bn=W._multiDrawStarts,Ie=W._multiDrawCounts,Cn=W._multiDrawCount,mt=be?T.get(be).bytesPerElement:1,fr=Be.get(k).currentProgram.getUniforms();for(let Sn=0;Sn<Cn;Sn++)fr.setValue(z,"_gl_DrawID",Sn),At.render(bn[Sn]/mt,Ie[Sn])}else if(W.isInstancedMesh)At.renderInstances(Ce,Xt,W.count);else if($.isInstancedBufferGeometry){let bn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ie=Math.min($.instanceCount,bn);At.renderInstances(Ce,Xt,Ie)}else At.render(Ce,Xt)};function Qm(w,B,$,k){O!==null&&w.isNodeMaterial&&O.setObject(k,w),jt===!0&&Q.setState(w,$,!1),w.transparent===!0&&w.side===_n&&w.forceSinglePass===!1?(w.side=Un,w.needsUpdate=!0,Mo(w,B,k),w.side=Fi,w.needsUpdate=!0,Mo(w,B,k),w.side=_n):Mo(w,B,k)}this.compile=function(w,B,$=null){$===null&&($=w),O!==null&&O.renderStart(w,B,$),C=J.get($),C.init(B),E.push(C),$.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),w!==$&&w.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),C.setupLights(),O!==null&&O.updateLights(C.state.lightsArray),Bn=this.localClippingEnabled,jt=Q.init(this.clippingPlanes,Bn),jt===!0&&Q.setGlobalState(this.clippingPlanes,B),O!==null&&ue.render(C.state.shadowsArray,$,B);let k=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let fe=pe[Ae];Qm(fe,$,B,W),k.add(fe)}else Qm(pe,$,B,W),k.add(pe)}),C=E.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(w,B,$=null){let k=this.compile(w,B,$);return new Promise(W=>{function pe(){if(k.forEach(function(Ae){let be=Be.get(Ae).currentProgram;(be===void 0||be.isReady())&&k.delete(Ae)}),k.size===0){W(w);return}setTimeout(pe,10)}Pt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let nf=null;function ov(w){nf&&nf(w)}function eg(){hr.stop()}function tg(){hr.start()}let hr=new lx;hr.setAnimationLoop(ov),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(w){nf=w,re.setAnimationLoop(w),w===null?hr.stop():hr.start()},re.addEventListener("sessionstart",eg),re.addEventListener("sessionend",tg),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(w,B);let $=re.enabled===!0&&re.isPresenting===!0,k=U!==null&&(ne===null||$)&&U.begin(P,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(B),B=re.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,B,ne),C=J.get(w,E.length),C.init(B),C.state.textureUnits=Ye.getTextureUnits(),E.push(C),Dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?gn.setFromArrayCamera(B):ot.setFromProjectionMatrix(Dt,li,B.reversedDepth),Bn=this.localClippingEnabled,jt=Q.init(this.clippingPlanes,Bn),R=de.get(w,y.length),R.init(),y.push(R),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ae=P.xr.getDepthSensingMesh();Ae!==null&&sf(Ae,B,-1/0,P.sortObjects)}sf(w,B,0,P.sortObjects),R.finish(),O!==null&&O.updateLights(C.state.lightsArray),P.sortObjects===!0&&R.sort(Ze,Wt),ii=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ii&&D.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),jt===!0&&Q.beginShadows();let W=C.state.shadowsArray;if(ue.render(W,w,B),jt===!0&&Q.endShadows(),(k&&U.hasRenderPass())===!1){let Ae=R.opaque,fe=R.transmissive;if(C.setupLights(),B.isArrayCamera){let be=B.cameras;if(fe.length>0)for(let Pe=0,Ke=be.length;Pe<Ke;Pe++){let lt=be[Pe];ig(Ae,fe,w,lt)}ii&&D.render(w);for(let Pe=0,Ke=be.length;Pe<Ke;Pe++){let lt=be[Pe];ng(R,w,lt,lt.viewport)}}else fe.length>0&&ig(Ae,fe,w,B),ii&&D.render(w),ng(R,w,B)}ne!==null&&X===0&&(Ye.updateMultisampleRenderTarget(ne),Ye.updateRenderTargetMipmap(ne)),k&&U.end(P),w.isScene===!0&&w.onAfterRender(P,w,B),ce.resetDefaultState(),H=-1,Y=null,E.pop(),E.length>0?(C=E[E.length-1],Ye.setTextureUnits(C.state.textureUnits),jt===!0&&Q.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,O!==null&&O.renderEnd()};function sf(w,B,$,k){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)C.pushLight(w),w.castShadow&&C.pushShadow(w);else if(w.isSprite){let Ae=B.isArrayCamera?gn:ot;if(!w.frustumCulled||w.intersectsFrustum(Ae)){k&&un.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);let fe=se.update(w),be=w.material;be.visible&&R.push(w,fe,be,$,un.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Ae=B.isArrayCamera?gn:ot;if(!w.frustumCulled||w.intersectsFrustum(Ae)){let fe=se.update(w),be=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),un.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),un.copy(fe.boundingSphere.center)),un.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(be)){let Pe=fe.groups;for(let Ke=0,lt=Pe.length;Ke<lt;Ke++){let Ce=Pe[Ke],ct=be[Ce.materialIndex];ct&&ct.visible&&R.push(w,fe,ct,$,un.z,Ce,B)}}else be.visible&&R.push(w,fe,be,$,un.z,null,B)}}}let pe=w.children;for(let Ae=0,fe=pe.length;Ae<fe;Ae++)sf(pe[Ae],B,$,k)}function ng(w,B,$,k){let{opaque:W,transmissive:pe,transparent:Ae}=w;C.setupLightsView($),jt===!0&&Q.setGlobalState(P.clippingPlanes,$),k&&ge.viewport(j.copy(k)),W.length>0&&ac(W,B,$),pe.length>0&&ac(pe,B,$),Ae.length>0&&ac(Ae,B,$),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ig(w,B,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[k.id]===void 0){let Ce=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[k.id]=new qn(1,1,{generateMipmaps:!0,type:Ce?wi:Hn,minFilter:fi,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let pe=C.state.transmissionRenderTarget[k.id],Ae=k.viewport||j;pe.setSize(Ae.z*P.transmissionResolutionScale,Ae.w*P.transmissionResolutionScale);let fe=P.getRenderTarget(),be=P.getActiveCubeFace(),Pe=P.getActiveMipmapLevel();P.setRenderTarget(pe),P.getClearColor(ee),ye=P.getClearAlpha(),ye<1&&P.setClearColor(16777215,.5),P.clear(),ii&&D.render($);let Ke=P.toneMapping;P.toneMapping=Bi;let lt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),C.setupLightsView(k),jt===!0&&Q.setGlobalState(P.clippingPlanes,k),ac(w,$,k),Ye.updateMultisampleRenderTarget(pe),Ye.updateRenderTargetMipmap(pe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let ct=0,Xt=B.length;ct<Xt;ct++){let Rt=B[ct],{object:At,geometry:bn,material:Ie,group:Cn}=Rt;if(Ie.side===_n&&At.layers.test(k.layers)){let mt=Ie.side;Ie.side=Un,Ie.needsUpdate=!0,sg(At,$,k,bn,Ie,Cn),Ie.side=mt,Ie.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ye.updateMultisampleRenderTarget(pe),Ye.updateRenderTargetMipmap(pe))}P.setRenderTarget(fe,be,Pe),P.setClearColor(ee,ye),lt!==void 0&&(k.viewport=lt),P.toneMapping=Ke}function ac(w,B,$){let k=B.isScene===!0?B.overrideMaterial:null;for(let W=0,pe=w.length;W<pe;W++){let Ae=w[W],{object:fe,geometry:be,group:Pe}=Ae,Ke=Ae.material;Ke.allowOverride===!0&&k!==null&&(Ke=k),fe.layers.test($.layers)&&sg(fe,B,$,be,Ke,Pe)}}function sg(w,B,$,k,W,pe){O!==null&&W.isNodeMaterial&&O.setObject(w,W),w.onBeforeRender(P,B,$,k,W,pe),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(P,B,$,k,w,pe),W.transparent===!0&&W.side===_n&&W.forceSinglePass===!1?(W.side=Un,W.needsUpdate=!0,P.renderBufferDirect($,B,k,W,w,pe),W.side=Fi,W.needsUpdate=!0,P.renderBufferDirect($,B,k,W,w,pe),W.side=_n):P.renderBufferDirect($,B,k,W,w,pe),w.onAfterRender(P,B,$,k,W,pe)}function rg(w){let B=0;for(let $ of w)$.texture!==null&&B++;return B}function Mo(w,B,$){B.isScene!==!0&&(B=ni);let k=Be.get(w),W=C.state.lights,pe=C.state.shadowsArray,Ae=W.state.version,fe=ie.getParameters(w,W.state,pe,B,$,C.state.lightProbeGridArray),be=ie.getProgramCacheKey(fe),Pe=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,k.fog=B.fog;let Ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=I.get(w.envMap||k.environment,Ke),k.envMapRotation=k.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Pe===void 0&&(w.addEventListener("dispose",yt),Pe=new Map,k.programs=Pe,k.programVariants=new Map);let lt=Pe.get(be);if(lt!==void 0){if(k.currentProgram===lt&&k.lightsStateVersion===Ae)return og(w,fe),lt}else fe.uniforms=ie.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,$,fe),w.onBeforeCompile(fe,P),lt=ie.acquireProgram(fe,be),Pe.set(be,lt),k.uniforms=fe.uniforms;let Ce=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=Q.uniform),og(w,fe),k.needsLights=hv(w),k.lightsStateVersion=Ae,k.needsLights&&(Ce.ambientLightColor.value=W.state.ambient,Ce.lightProbe.value=W.state.probe,Ce.sunLights.value=W.state.sun,Ce.sunLightShadows.value=W.state.sunShadow,Ce.directionalLights.value=W.state.directional,Ce.directionalLightShadows.value=W.state.directionalShadow,Ce.spotLights.value=W.state.spot,Ce.spotLightShadows.value=W.state.spotShadow,Ce.rectAreaLights.value=W.state.rectArea,Ce.ltc_1.value=W.state.rectAreaLTC1,Ce.ltc_2.value=W.state.rectAreaLTC2,Ce.pointLights.value=W.state.point,Ce.pointLightShadows.value=W.state.pointShadow,Ce.hemisphereLights.value=W.state.hemi,Ce.sunShadowMatrix.value=W.state.sunShadowMatrix,Ce.sunShadowCascade.value=W.state.sunShadowCascade,Ce.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ce.spotLightMatrix.value=W.state.spotLightMatrix,Ce.spotLightMap.value=W.state.spotLightMap,Ce.pointShadowMatrix.value=W.state.pointShadowMatrix),k.numLightProbeGrids=rg(C.state.lightProbeGridArray),k.currentProgram=lt,k.uniformsList=null,lt}function lv(w,B,$,k,W){let pe=Be.get(w),Ae=pe.currentProgram.id+","+k+","+W,fe=pe.programVariants.get(Ae);return fe===void 0?(fe=Mo(w,B,$),pe.programVariants.set(Ae,fe)):(pe.currentProgram=fe,pe.uniformsList=null,pe.outputColorSpace=k,pe.toneMapping=W),fe}function ag(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Va.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function og(w,B){let $=Be.get(w);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function cv(w,B,$,k,W){B.isScene!==!0&&(B=ni),Ye.resetTextureUnits();let pe=B.fog,Ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?B.environment:null,fe=ne===null?P.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:it.workingColorSpace,be=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Pe=I.get(k.envMap||Ae,be),Ke=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,lt=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ce=!!$.morphAttributes.position,ct=!!$.morphAttributes.normal,Xt=!!$.morphAttributes.color,Rt=Bi;k.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let At=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bn=At!==void 0?At.length:0,Ie=Be.get(k),Cn=C.state.lights;if(jt===!0&&(Bn===!0||w!==Y)){let Ut=w===Y&&k.id===H;Q.setState(k,w,Ut)}let mt=!1,fr=!1;k.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Cn.state.version||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==Pe||k.fog===!0&&Ie.fog!==pe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Q.numPlanes||Ie.numIntersection!==Q.numIntersection)||Ie.vertexAlphas!==Ke||Ie.vertexTangents!==lt||Ie.morphTargets!==Ce||Ie.morphNormals!==ct||Ie.morphColors!==Xt||Ie.morphTargetsCount!==bn||Ie.numLightProbeGrids!==rg(C.state.lightProbeGridArray)?mt=!0:(Ie.outputColorSpace!==fe||Ie.toneMapping!==Rt)&&(fr=!0):(mt=!0,Ie.__version=k.version);let Sn=Ie.currentProgram;(mt===!0||fr===!0)&&(Sn=fr===!0?lv(k,B,W,fe,Rt):Mo(k,B,W),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Sn,Ie));let oc=!1,Ps=!1,dr=!1,dt=Sn.getUniforms(),xn=Ie.uniforms;if(ge.useProgram(Sn.program)&&(oc=!0,Ps=!0,dr=!0),k.id!==H&&(H=k.id,Ps=!0),oc||Y!==w){ge.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(z,"projectionMatrix",w.projectionMatrix),dt.setValue(z,"viewMatrix",w.matrixWorldInverse);let fn=dt.map.cameraPosition;fn!==void 0&&fn.setValue(z,Pi.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&dt.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&dt.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,Ps=!0,dr=!0)}if(Ie.needsLights&&(Cn.state.sunShadowMap.length>0&&dt.setValue(z,"sunShadowMap",Cn.state.sunShadowMap,Ye),Cn.state.directionalShadowMap.length>0&&dt.setValue(z,"directionalShadowMap",Cn.state.directionalShadowMap,Ye),Cn.state.spotShadowMap.length>0&&dt.setValue(z,"spotShadowMap",Cn.state.spotShadowMap,Ye),Cn.state.pointShadowMap.length>0&&dt.setValue(z,"pointShadowMap",Cn.state.pointShadowMap,Ye)),W.isSkinnedMesh){dt.setOptional(z,W,"bindMatrix"),dt.setOptional(z,W,"bindMatrixInverse");let Ut=W.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),dt.setValue(z,"boneTexture",Ut.boneTexture,Ye))}W.isBatchedMesh&&(dt.setOptional(z,W,"batchingTexture"),dt.setValue(z,"batchingTexture",W._matricesTexture,Ye),dt.setOptional(z,W,"batchingIdTexture"),dt.setValue(z,"batchingIdTexture",W._indirectTexture,Ye),dt.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&dt.setValue(z,"batchingColorTexture",W._colorsTexture,Ye));let _i=$.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&te.update(W,$,Sn),(Ps||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,dt.setValue(z,"receiveShadow",W.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&B.environment!==null&&(xn.envMapIntensity.value=B.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=tT()),Ps){if(dt.setValue(z,"toneMappingExposure",P.toneMappingExposure),Ie.needsLights&&uv(xn,dr),pe&&k.fog===!0&&le.refreshFogUniforms(xn,pe),le.refreshMaterialUniforms(xn,k,Me,Fe,C.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Ut=v,fn=0;for(let ji of C.state.lightProbeGridArray)ji.texture!==null&&(Ut.textures[fn]=ji.texture,Ut.min[fn]=ji.boundingBox.min,Ut.max[fn]=ji.boundingBox.max,Ut.resolution[fn]=ji.resolution,fn++);for(let ji in Ut)Ut[ji].length=fn;xn.probesSH.value=Ut.textures,xn.probesMin.value=Ut.min,xn.probesMax.value=Ut.max,xn.probesResolution.value=Ut.resolution}Va.upload(z,ag(Ie),xn,Ye)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Va.upload(z,ag(Ie),xn,Ye),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&dt.setValue(z,"center",W.center),dt.setValue(z,"modelViewMatrix",W.modelViewMatrix),dt.setValue(z,"normalMatrix",W.normalMatrix),dt.setValue(z,"modelMatrix",W.matrixWorld),k.uniformsGroups!==void 0){let Ut=k.uniformsGroups;for(let fn=0,ji=Ut.length;fn<ji;fn++){let cg=Ut[fn];Ne.update(cg,Sn),Ne.bind(cg,Sn)}}return Sn}function uv(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function hv(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,B,$){let k=Be.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Be.get(w.texture).__webglTexture=B,Be.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let $=Be.get(w);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,$=0){ne=w,Z=B,X=$;let k=null,W=!1,pe=!1;if(w){let fe=Be.get(w);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,fe.__webglFramebuffer),j.copy(w.viewport),Ee.copy(w.scissor),Xe=w.scissorTest,ge.viewport(j),ge.scissor(Ee),ge.setScissorTest(Xe),H=-1;return}else if(fe.__webglFramebuffer===void 0)Ye.setupRenderTarget(w);else if(fe.__hasExternalTextures)Ye.rebindTextures(w,Be.get(w.texture).__webglTexture,Be.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ke=w.depthTexture;if(fe.__boundDepthTexture!==Ke){if(Ke!==null&&Be.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(w)}}let be=w.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);let Pe=Be.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pe[B])?k=Pe[B][$]:k=Pe[B],W=!0):w.samples>0&&Ye.useMultisampledRTT(w)===!1?k=Be.get(w).__webglMultisampledFramebuffer:Array.isArray(Pe)?k=Pe[$]:k=Pe,j.copy(w.viewport),Ee.copy(w.scissor),Xe=w.scissorTest}else j.copy(He).multiplyScalar(Me).floor(),Ee.copy(vt).multiplyScalar(Me).floor(),Xe=Et;if($!==0&&(k=V),ge.bindFramebuffer(z.FRAMEBUFFER,k)&&ge.drawBuffers(w,k),ge.viewport(j),ge.scissor(Ee),ge.setScissorTest(Xe),W){let fe=Be.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,fe.__webglTexture,$)}else if(pe){let fe=B;for(let be=0;be<w.textures.length;be++){let Pe=Be.get(w.textures[be]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+be,Pe.__webglTexture,$,fe)}}else if(w!==null&&$!==0){let fe=Be.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fe.__webglTexture,$)}H=-1};function lg(w){let B=Be.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Lt.textureFormatReadable(w.format),B.__typeReadable=Lt.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,$,k,W,pe,Ae,fe=0){if(!(w&&w.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be){ge.bindFramebuffer(z.FRAMEBUFFER,be);try{let Pe=w.textures[fe],Ke=Pe.format,lt=Pe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+fe);let Ce=lg(Pe);if(Ce.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-k&&$>=0&&$<=w.height-W&&z.readPixels(B,$,k,W,ae.convert(Ke),ae.convert(lt),pe)}finally{let Pe=ne!==null?Be.get(ne).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,B,$,k,W,pe,Ae,fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be)if(B>=0&&B<=w.width-k&&$>=0&&$<=w.height-W){ge.bindFramebuffer(z.FRAMEBUFFER,be);let Pe=w.textures[fe],Ke=Pe.format,lt=Pe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+fe);let Ce=lg(Pe);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.bufferData(z.PIXEL_PACK_BUFFER,pe.byteLength,z.STREAM_READ),z.readPixels(B,$,k,W,ae.convert(Ke),ae.convert(lt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Xt=ne!==null?Be.get(ne).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,Xt);let Rt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await U0(z,Rt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ct),z.deleteSync(Rt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,$=0){let k=Math.pow(2,-$),W=Math.floor(w.image.width*k),pe=Math.floor(w.image.height*k),Ae=B!==null?B.x:0,fe=B!==null?B.y:0;Ye.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ae,fe,W,pe),ge.unbindTexture()},this.copyTextureToTexture=function(w,B,$=null,k=null,W=0,pe=0){let Ae,fe,be,Pe,Ke,lt,Ce,ct,Xt,Rt=w.isCompressedTexture?w.mipmaps[pe]:w.image;if($!==null)Ae=$.max.x-$.min.x,fe=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,Pe=$.min.x,Ke=$.min.y,lt=$.isBox3?$.min.z:0;else{let dt=Math.pow(2,-W);Ae=Math.floor(Rt.width*dt),fe=Math.floor(Rt.height*dt),w.isDataArrayTexture?be=Rt.depth:w.isData3DTexture?be=Math.floor(Rt.depth*dt):be=1,Pe=0,Ke=0,lt=0}k!==null?(Ce=k.x,ct=k.y,Xt=k.z):(Ce=0,ct=0,Xt=0);let At=ae.convert(B.format),bn=ae.convert(B.type),Ie;B.isData3DTexture?(Ye.setTexture3D(B,0),Ie=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ye.setTexture2DArray(B,0),Ie=z.TEXTURE_2D_ARRAY):(Ye.setTexture2D(B,0),Ie=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Cn=ge.getParameter(z.UNPACK_ROW_LENGTH),mt=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),fr=ge.getParameter(z.UNPACK_SKIP_PIXELS),Sn=ge.getParameter(z.UNPACK_SKIP_ROWS),oc=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,Rt.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Pe),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,lt);let Ps=w.isDataArrayTexture||w.isData3DTexture,dr=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let dt=Be.get(w),xn=Be.get(B),_i=Be.get(dt.__renderTarget),Ut=Be.get(xn.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,_i.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let fn=0;fn<be;fn++)Ps&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Be.get(w).__webglTexture,W,lt+fn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Be.get(B).__webglTexture,pe,Xt+fn)),z.blitFramebuffer(Pe,Ke,Pe+Ae,Ke+fe,Ce,ct,Ce+Ae,ct+fe,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Be.has(w)){let dt=Be.get(w),xn=Be.get(B);ge.bindFramebuffer(z.READ_FRAMEBUFFER,N),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,q);for(let _i=0;_i<be;_i++)Ps?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dt.__webglTexture,W,lt+_i):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,W),dr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xn.__webglTexture,pe,Xt+_i):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xn.__webglTexture,pe),W!==0?z.blitFramebuffer(Pe,Ke,Pe+Ae,Ke+fe,Ce,ct,Ce+Ae,ct+fe,z.COLOR_BUFFER_BIT,z.NEAREST):dr?z.copyTexSubImage3D(Ie,pe,Ce,ct,Xt+_i,Pe,Ke,Ae,fe):z.copyTexSubImage2D(Ie,pe,Ce,ct,Pe,Ke,Ae,fe);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else dr?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ie,pe,Ce,ct,Xt,Ae,fe,be,At,bn,Rt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ie,pe,Ce,ct,Xt,Ae,fe,be,At,Rt.data):z.texSubImage3D(Ie,pe,Ce,ct,Xt,Ae,fe,be,At,bn,Rt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pe,Ce,ct,Ae,fe,At,bn,Rt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pe,Ce,ct,Rt.width,Rt.height,At,Rt.data):z.texSubImage2D(z.TEXTURE_2D,pe,Ce,ct,Ae,fe,At,bn,Rt);ge.pixelStorei(z.UNPACK_ROW_LENGTH,Cn),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,mt),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,fr),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Sn),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,oc),pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ie),ge.unbindTexture()},this.initRenderTarget=function(w){Be.get(w).__webglFramebuffer===void 0&&Ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ye.setTextureCube(w,0):w.isData3DTexture?Ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ye.setTexture2DArray(w,0):Ye.setTexture2D(w,0),ge.unbindTexture()},this.resetState=function(){Z=0,X=0,ne=null,ge.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}});function pi(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Ct;c.morphTargetsRelative=o;let l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=vx(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let b=0;b<a[u].length;++b)p.push(a[u][b][f]);let g=vx(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function vx(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Nt(a,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let b=u.getComponent(f,g);o.setComponent(f+h,g,b)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Dd(n,e){if(e===sd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ga||e===pl){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ga)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Ud=bo(()=>{ih()});function sh(n){let e=new Map,t=new Map,i=n.clone();return yx(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function yx(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)yx(n.children[i],e.children[i],t)}var Od=bo(()=>{});function sT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Ft(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}function oT(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ar({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fi})),n.DefaultMaterial}function zr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Gi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lT(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function cT(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uT(n){let e,t=n.extensions&&n.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zd(t.attributes):e=n.indices+":"+zd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+zd(n.targets[i]);return e}function zd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function up(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function dT(n,e,t){let i=e.attributes,s=new Ln;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let u=up(Xa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let b=up(Xa[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new zn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Tx(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=cp[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return it.workingColorSpace!==Pn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Gi(n,e),dT(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?lT(n,e.targets,t):n})}var rh,st,kd,Hd,Gd,Vd,Wd,Xd,$d,qd,Yd,Kd,Zd,Jd,jd,Qd,ep,tp,np,ah,ip,wx,Ml,Mx,sp,rp,ap,op,oh,rT,lp,mi,Xa,bx,Sx,Fd,cp,qs,aT,Bd,fT,hp,Ex=bo(()=>{ih();Ud();Od();rh=class extends Oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new ah(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ah(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ip(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ps.extractUrlBase(e);a=ps.resolveURL(l,this.path)}else a=ps.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Da(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===wx){try{a[st.KHR_BINARY_GLTF]=new sp(e)}catch(h){s&&s(h);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new hp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:a[h]=new Hd;break;case st.KHR_DRACO_MESH_COMPRESSION:a[h]=new rp(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[h]=new ap;break;case st.KHR_MESH_QUANTIZATION:a[h]=new op;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kd=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new me(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Pn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Pr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new il(u),l.distance=h;break;case"spot":l=new nl(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},Hd=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,i){let s=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Pn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(r,r)}return Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},$d=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Pn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Bt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(r[0],r[1],r[2],Pn),Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Jd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(r[0],r[1],r[2],Pn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Bt)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},ep=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},tp=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},np=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},ah=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}},ip=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==mi.TRIANGLES&&l.mode!==mi.TRIANGLE_STRIP&&l.mode!==mi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let g of h){let b=new $e,m=new F,x=new pn,S=new F(1,1,1),A=new It(g.geometry,g.material,f);for(let R=0;R<f;R++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,R),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,R),c.SCALE&&S.fromBufferAttribute(c.SCALE,R),A.setMatrixAt(R,b.compose(m,x,S));let v=null;for(let R in c)if(R==="_COLOR_0"){let C=c[R];A.instanceColor=new os(C.array,C.itemSize,C.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(v===null){let y=A.geometry;v=new Ct,v.name=y.name;for(let E in y.attributes)v.setAttribute(E,y.attributes[E]);for(let E in y.morphAttributes)v.morphAttributes[E]=y.morphAttributes[E];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let E of y.groups)v.addGroup(E.start,E.count,E.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),A.geometry=v}let C=c[R];v.setAttribute(R,new os(C.array,C.itemSize,C.normalized))}bt.prototype.copy.call(A,g),this.parser.assignFinalMaterial(A),p.push(A)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},wx="glTF",Ml=12,Mx={JSON:1313821514,BIN:5130562},sp=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ml),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ml,r=new DataView(e,Ml),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Mx.JSON){let l=new Uint8Array(e,Ml+a,o);this.content=i.decode(l)}else if(c===Mx.BIN){let l=Ml+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=cp[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=cp[u]||u.toLowerCase();if(a[u]!==void 0){let f=i.accessors[e.attributes[u]],p=Xa[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let b=p.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}h(p)},o,l,Pn,f)})})}},ap=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},op=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},oh=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(i-t)/u,f=h*h,p=f*h,g=e*l,b=g-l,m=-2*p+3*f,x=p-f,S=1-m,A=x-f+h;for(let v=0;v!==o;v++){let R=a[b+v+o],C=a[b+v+c]*u,y=a[g+v+o],E=a[g+v]*u;r[v]=S*R+A*C+m*y+x*E}return r}},rT=new pn,lp=class extends oh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return rT.fromArray(r).normalize().toArray(r),r}},mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bx={9728:Ht,9729:tn,9984:uu,9985:ka,9986:Or,9987:fi},Sx={33071:oi,33648:va,10497:bi},Fd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},aT={CUBICSPLINE:void 0,LINEAR:br,STEP:Mr},Bd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};fT=new $e,hp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Qo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Da(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return zr(r,o,s),Gi(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(ps.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Fd[s.type],o=Xa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Nt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Fd[s.type],l=Xa[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(p&&p!==h){let x=Math.floor(f/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,A=t.cache.get(S);A||(b=new l(o,x*p,s.count*p/u),A=new Ea(b,p/u),t.cache.add(S,A)),m=new Aa(A,c,f%p/u,g)}else o===null?b=new l(s.count*c):b=new l(o,f,s.count*c),m=new Nt(b,c,g);if(s.sparse!==void 0){let x=Fd.SCALAR,S=Xa[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new S(a[1],A,s.sparse.count*x),C=new l(a[2],v,s.sparse.count*c);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,E=R.length;y<E;y++){let U=R[y];if(m.setX(U,C[y*c]),c>=2&&m.setY(U,C[y*c+1]),c>=3&&m.setZ(U,C[y*c+2]),c>=4&&m.setW(U,C[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=bx[f.magFilter]||tn,u.minFilter=bx[f.minFilter]||fi,u.wrapS=Sx[f.wrapS]||bi,u.wrapT=Sx[f.wrapT]||bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==tn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,g){t.parse(f,p,g)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(p,g){let b=p;t.isImageBitmapLoader===!0&&(b=function(m){let x=new nn(m);x.needsUpdate=!0,p(x)}),t.load(ps.resolveURL(f,r.path),b,void 0,g)})})}let h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),Gi(f,a),f.userData.mimeType=a.mimeType||hT(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Ia,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Hs,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ar}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){let h=s[st.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new me(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Pn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Bt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=_n);let u=r.alphaMode||Bd.OPAQUE;if(u===Bd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Bd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==zt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ve(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==zt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==zt){let h=r.emissiveFactor;o.emissive=new me().setRGB(h[0],h[1],h[2],Pn)}return r.emissiveTexture!==void 0&&a!==zt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&zr(s,h,r),h})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Tx(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=uT(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Tx(new Ct,l,t),l.mode===mi.TRIANGLE_STRIP?f=f.then(p=>Dd(p,pl)):l.mode===mi.TRIANGLE_FAN&&(f=f.then(p=>Dd(p,Ga))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?oT(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let b=u[p],m=a[p],x,S=l[p];if(m.mode===mi.TRIANGLES||m.mode===mi.TRIANGLE_STRIP||m.mode===mi.TRIANGLE_FAN||m.mode===void 0){let A=r.isSkinnedMesh===!0,v=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");A&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=A&&v?new Go(b,S):new Oe(b,S),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===mi.LINES)x=new wr(b,S);else if(m.mode===mi.LINE_STRIP)x=new Tr(b,S);else if(m.mode===mi.LINE_LOOP)x=new Wo(b,S);else if(m.mode===mi.POINTS)x=new Er(b,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&cT(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Gi(x,r),m.extensions&&zr(s,x,m),t.assignFinalMaterial(x),h.push(x)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&zr(s,h[0],r),h[0];let f=new Ot;r.extensions&&zr(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new en(Zu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ir(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Gi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new $e;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Vo(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let p=s.channels[h],g=s.samplers[p.sampler],b=p.target,m=b.node,x=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",S)),l.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],g=h[2],b=h[3],m=h[4],x=[];for(let A=0,v=f.length;A<v;A++){let R=f[A],C=p[A],y=g[A],E=b[A],U=m[A];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let P=i._createAnimationTracks(R,C,y,E,U);if(P)for(let L=0;L<P.length;L++)x.push(P[L])}let S=new Rr(r,void 0,x);return Gi(S,s),S})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,fT)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,g=h[0];u.pivot=new F().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Ra:l.length>1?u=new Ot:l.length===1?u=l[0]:u=new bt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Gi(u,r),r.extensions&&zr(i,u,r),r.matrix!==void 0){let h=new $e;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Ot;i.name&&(r.name=s.createUniqueName(i.name)),Gi(r,i),i.extensions&&zr(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(sh(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,p]of s.associations)(f instanceof Nn||f instanceof nn)&&h.set(f,p);return u.traverse(f=>{let p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}qs[r.path]===qs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(qs[r.path]){case qs.weights:u=hs;break;case qs.rotation:u=fs;break;case qs.translation:case qs.scale:u=Ws;break;default:i.itemSize===1?u=hs:u=Ws;break}let h=s.interpolation!==void 0?aT[s.interpolation]:br,f=this._getArrayFromAccessor(i);for(let p=0,g=c.length;p<g;p++){let b=new u(c[p]+"."+qs[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=up(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof fs?lp:oh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var CE=fv(()=>{ih();Ex();Od();Ud();var t_={value:new F(9999,0,0)},Ih=new URLSearchParams(location.search),pT="proto-h-save-v1";if(Ih.get("reset")==="1")try{localStorage.removeItem(pT)}catch{}var ta=Ih.get("touch")==="1"||Ih.get("touch")!=="0"&&matchMedia("(pointer: coarse)").matches;ta&&document.body.classList.add("touch");var oe=n=>document.getElementById(n),Se=(n,e)=>n+Math.random()*(e-n),Zt=(n,e,t)=>n<e?e:n>t?t:n,Xi=(n,e,t)=>n+(e-n)*t;function xo(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function er(n,e){let t=e-n;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}var Qp="proto-h-save-v4";if(Ih.get("reset")==="1")try{for(let n of["proto-h-save-v2","proto-h-save-v3",Qp])localStorage.removeItem(n)}catch{}var or={knight:{name:"\u9A0E\u58EB",icon:"\u9A0E",color:"#6a8ad0",desc:"\u8FD1\u6230\u3002\u8840\u539A\u9632\u9AD8\uFF08\u53D7\u5230\u50B7\u5BB3 -12%\uFF09\uFF0C\u50B7\u5BB3\u52A0\u6210\uFF0C\u62FF\u528D\u8CBC\u8EAB\u780D\uFF0C\u6700\u7A69\u3002",range:1.25,atk:.9,hp:[40,16],mp:[6,3],hitB:.7,crit:.08,stat:"\u529B\u91CF",ranged:!1,wpn:"dagger"},mage:{name:"\u6CD5\u5E2B",icon:"\u6CD5",color:"#9a5ad8",desc:"\u9060\u7A0B\u9B54\u6CD5\u5F48\uFF08\u5C04\u7A0B 7\uFF09\uFF0C\u5E7E\u4E4E\u7121\u8996\u602A\u7269\u9632\u79A6\u3002\u8840\u5C11\u9B54\u591A\uFF0C\u9760\u6280\u80FD\u7206\u767C\u3002",range:7,atk:1.1,hp:[26,10],mp:[20,8],hitB:.82,crit:.06,stat:"\u667A\u529B",ranged:!0,wpn:"wstaff"},archer:{name:"\u5F13\u7BAD\u624B",icon:"\u5F13",color:"#5aa85a",desc:"\u9060\u7A0B\u5C04\u7BAD\uFF08\u5C04\u7A0B 8\uFF09\u3002\u653B\u901F\u5FEB\u3001\u547D\u4E2D\u8207\u66B4\u64CA\u9AD8\uFF0C\u8840\u91CF\u4E2D\u7B49\u3002",range:8,atk:.8,hp:[32,12],mp:[10,5],hitB:.72,crit:.15,stat:"\u654F\u6377",ranged:!0,wpn:"sbow"}},we={red:{name:"\u7D05\u8272\u85E5\u6C34",kind:"pot",heal:30,price:20,color:"#ff5a5a",desc:"\u56DE\u5FA9 30 \u751F\u547D"},orange:{name:"\u6A59\u8272\u85E5\u6C34",kind:"pot",heal:75,price:60,color:"#ffa040",desc:"\u56DE\u5FA9 75 \u751F\u547D"},blue:{name:"\u85CD\u8272\u85E5\u6C34",kind:"mp",mp:25,price:40,color:"#5a9aff",desc:"\u56DE\u5FA9 25 \u9B54\u529B"},home:{name:"\u56DE\u5BB6\u6372\u8EF8",kind:"scroll",price:30,color:"#f0e0a0",desc:"1 \u79D2\u5F8C\u50B3\u9001\u56DE\u57FA\u5730"},dagger:{name:"\u77ED\u528D",slot:"weapon",cls:"knight",tier:0,dice:6,add:0,hit:0,price:50,color:"#cfd6dc",len:.75,wid:1},long:{name:"\u9577\u528D",slot:"weapon",cls:"knight",tier:1,dice:8,add:1,hit:1,price:300,color:"#e8eef4",len:1,wid:1},broad:{name:"\u95CA\u528D",slot:"weapon",cls:"knight",tier:2,dice:10,add:2,hit:1,price:1200,color:"#bfe8ff",len:1.1,wid:1.7},katana:{name:"\u6B66\u58EB\u5200",slot:"weapon",cls:"knight",tier:3,dice:12,add:3,hit:2,price:4e3,color:"#d9b0ff",len:1.25,wid:.8},moon:{name:"\u9280\u6708\u4E4B\u528D",slot:"weapon",cls:"knight",tier:4,dice:16,add:5,hit:3,price:0,color:"#fff09a",len:1.35,wid:1.3,rare:!0},wstaff:{name:"\u6728\u6756",slot:"weapon",cls:"mage",tier:0,dice:6,add:0,hit:0,price:50,color:"#a0703a"},ostaff:{name:"\u6A61\u6728\u6756",slot:"weapon",cls:"mage",tier:1,dice:8,add:1,hit:1,price:300,color:"#7ad0ff"},cstaff:{name:"\u6C34\u6676\u6756",slot:"weapon",cls:"mage",tier:2,dice:10,add:2,hit:1,price:1200,color:"#b0f0ff"},astaff:{name:"\u9B54\u5C0E\u6756",slot:"weapon",cls:"mage",tier:3,dice:12,add:3,hit:2,price:4e3,color:"#d080ff"},mstaff:{name:"\u9280\u6708\u6CD5\u6756",slot:"weapon",cls:"mage",tier:4,dice:16,add:5,hit:3,price:0,color:"#fff09a",rare:!0},sbow:{name:"\u77ED\u5F13",slot:"weapon",cls:"archer",tier:0,dice:5,add:0,hit:0,price:50,color:"#a0703a"},lbow:{name:"\u9577\u5F13",slot:"weapon",cls:"archer",tier:1,dice:7,add:1,hit:1,price:300,color:"#c89a5a"},cbow:{name:"\u8907\u5408\u5F13",slot:"weapon",cls:"archer",tier:2,dice:9,add:2,hit:1,price:1200,color:"#8ac0e0"},ebow:{name:"\u7CBE\u9748\u5F13",slot:"weapon",cls:"archer",tier:3,dice:11,add:3,hit:2,price:4e3,color:"#9aff9a"},mbow:{name:"\u9280\u6708\u4E4B\u5F13",slot:"weapon",cls:"archer",tier:4,dice:15,add:5,hit:3,price:0,color:"#fff09a",rare:!0},cap:{name:"\u76AE\u5E3D",slot:"helm",tier:1,ac:1,price:80,color:"#9a6a3a"},ironhelm:{name:"\u9435\u76D4",slot:"helm",tier:2,ac:2,price:500,color:"#aab4be"},khelm:{name:"\u9A0E\u58EB\u982D\u76D4",slot:"helm",tier:3,ac:3,hp:10,price:0,color:"#e0e6ee"},cloth:{name:"\u5E03\u8863",slot:"armor",tier:0,ac:1,price:20,color:"#6a8ad0"},leather:{name:"\u76AE\u7532",slot:"armor",tier:1,ac:3,price:200,color:"#9a6a3a"},chain:{name:"\u9396\u5B50\u7532",slot:"armor",tier:2,ac:5,price:900,color:"#9aa4ae"},plate:{name:"\u677F\u7532",slot:"armor",tier:3,ac:7,price:3500,color:"#e0e6ee"},cpants:{name:"\u5E03\u8932",slot:"pants",tier:1,ac:1,price:60,color:"#8a7a5a"},lpants:{name:"\u76AE\u8932",slot:"pants",tier:2,ac:2,price:400,color:"#7a5a3a"},ilegs:{name:"\u9435\u8B77\u817F",slot:"pants",tier:3,ac:3,hp:10,price:0,color:"#c0c8d0"},shoes:{name:"\u5E03\u978B",slot:"boots",tier:1,ac:1,price:60,color:"#8a7a5a"},lboots:{name:"\u76AE\u9774",slot:"boots",tier:2,ac:2,price:400,color:"#7a5a3a"},iboots:{name:"\u9435\u9774",slot:"boots",tier:3,ac:3,hp:10,price:0,color:"#c0c8d0"},lgloves:{name:"\u76AE\u624B\u5957",slot:"gloves",tier:1,ac:1,hit:1,price:150,color:"#9a6a3a"},igloves:{name:"\u9435\u624B\u5957",slot:"gloves",tier:2,ac:2,hit:1,price:700,color:"#aab4be"},pgloves:{name:"\u529B\u91CF\u624B\u5957",slot:"gloves",tier:3,ac:2,dmg:2,hit:2,price:0,color:"#ff9a5a"},bring:{name:"\u9285\u6212\u6307",slot:"ring",tier:1,dmg:1,price:200,color:"#c8803a"},sring:{name:"\u9280\u6212\u6307",slot:"ring",tier:2,dmg:2,hit:1,price:1e3,color:"#e0e6ee"},rring:{name:"\u7D05\u5BF6\u77F3\u6212\u6307",slot:"ring",tier:3,dmg:3,hit:2,price:0,color:"#ff4a5a"},pear:{name:"\u73CD\u73E0\u8033\u74B0",slot:"earring",tier:1,mp:10,price:250,color:"#f0f0ff"},sear:{name:"\u85CD\u5BF6\u8033\u74B0",slot:"earring",tier:2,mp:20,hit:1,price:1100,color:"#5a8aff"},mear:{name:"\u9B54\u529B\u8033\u74B0",slot:"earring",tier:3,mp:35,dmg:1,price:0,color:"#b05aff"},bneck:{name:"\u9AA8\u9805\u934A",slot:"necklace",tier:1,hp:15,price:250,color:"#e8e0c8"},lneck:{name:"\u751F\u547D\u9805\u934A",slot:"necklace",tier:2,hp:35,price:1100,color:"#6dff7a"},dneck:{name:"\u9F8D\u7259\u9805\u934A",slot:"necklace",tier:3,hp:50,dmg:2,price:0,color:"#ffd23a"},tcloak:{name:"\u65C5\u884C\u6597\u7BF7",slot:"cloak",tier:1,ac:1,price:120,color:"#7a5a3a"},ecloak:{name:"\u7CBE\u9748\u6597\u7BF7",slot:"cloak",tier:2,ac:2,hp:15,price:900,color:"#3a8a4a"},mcloak:{name:"\u9280\u6708\u62AB\u98A8",slot:"cloak",tier:3,ac:3,hp:30,price:0,color:"#c0c8ff"}},kl={weapon:"\u6B66\u5668",helm:"\u982D\u76D4",armor:"\u76D4\u7532",pants:"\u8932\u5B50",boots:"\u978B\u5B50",gloves:"\u624B\u5957",ring:"\u6212\u6307",earring:"\u8033\u74B0",necklace:"\u9805\u934A",cloak:"\u62AB\u98A8"},n_=["cap","ironhelm","leather","chain","plate","cpants","lpants","shoes","lboots","lgloves","igloves","bring","sring","pear","sear","bneck","lneck","tcloak","ecloak"],mT=[1,2,3].map(n=>Object.keys(we).filter(e=>we[e].slot&&we[e].slot!=="weapon"&&we[e].tier===n)),oo=[{name:"\u7DA0\u53F2\u840A\u59C6",lv:2,hp:20,ac:0,dmg:[1,3],spd:1.6,atk:1.6,xp:12,gold:[3,9],aggro:!1,r:.5,scale:1,h:.9,pot:["red",.08],gp:.02},{name:"\u6C99\u880D",lv:4,hp:34,ac:2,dmg:[2,5],spd:2.2,atk:1.5,xp:27,gold:[6,15],aggro:!1,r:.5,scale:.85,h:1,pot:["red",.1],gp:.03},{name:"\u9AB7\u9ACF\u5175",lv:8,hp:64,ac:4,dmg:[5,11],spd:2.6,atk:1.4,xp:70,gold:[15,32],aggro:!0,r:.6,scale:1,h:1.8,pot:["orange",.08],gp:.035},{name:"\u6C99\u72FC",lv:11,hp:100,ac:5,dmg:[8,15],spd:3.4,atk:1.2,xp:110,gold:[20,45],aggro:!0,r:.6,scale:1,h:1.1,pot:["orange",.1],gp:.04},{name:"\u5CA9\u77F3\u9B54",lv:15,hp:190,ac:8,dmg:[12,22],spd:2.2,atk:1.8,xp:220,gold:[35,75],aggro:!0,r:.95,scale:1,h:2.3,pot:["orange",.12],gp:.045},{name:"\u9ED1\u66DC\u5CA9\u9B54",lv:20,hp:320,ac:10,dmg:[18,30],spd:2.4,atk:1.7,xp:380,gold:[50,110],aggro:!0,r:1,scale:1.1,h:2.5,pot:["orange",.14],gp:.05},{name:"\u50AD\u5175",lv:5,hp:80,ac:2,dmg:[4,8],spd:3.4,atk:1.3,xp:30,gold:[10,25],aggro:!0,r:.45,scale:1,h:1.7,pot:["red",.1],gp:.02}],Vi={names:["\u53F2\u840A\u59C6\u738B","\u6BD2\u880D\u5973\u738B","\u9AB7\u9ACF\u968A\u9577","\u72FC\u738B","\u5CA9\u77F3\u5DE8\u9B54","\u9ED1\u66DC\u9B54\u738B","\u50AD\u5175\u968A\u9577"],tint:[[1.6,1.25,.35],[1.7,.45,.55],[1.5,.95,.35],[.55,.55,.75],[1.6,.6,.35],[1.2,.4,1.6],[1.4,1.2,.4]],chance:.05,maxPerZone:2,hp:3,dmg:1.3,xp:5,gold:4,lv:3,scale:1.6},Jn={name:"\u5DE8\u50CF\u738B",lv:26,hp:4200,ac:12,dmg:[22,36],spd:2.6,atk:1.7,xp:2500,r:1.5,h:5,respawn:300},pt=13,kt=56,ws=6,vs=pt*kt/2,ys=pt*kt/2,Hl={x:0,z:0,r:0},Ys={x:0,z:0},gT={n:0},i_={7:"\u65B0\u624B\u5E73\u539F",6:"\u880D\u6C99\u4E18",5:"\u9AB7\u9ACF\u8352\u539F",4:"\u72FC\u568E\u5CFD\u8C37",3:"\u5DE8\u77F3\u907A\u8DE1",2:"\u9ED1\u66DC\u6DF1\u6DF5",1:"\u5DE8\u50CF\u738B\u5EA7"},ir={7:1,6:4,5:7,4:11,3:14,2:19,1:24},Ph={7:[0],6:[1,1,0],5:[2],4:[3,3,2],3:[4,3],2:[5,4],1:[5]},xT={7:7,6:8,5:7,4:7,3:6,2:6,1:5},Ax={7:[.9,.1,0],6:[.8,.2,0],5:[.35,.6,.05],4:[.3,.6,.1],3:[0,.6,.4],2:[0,.4,.6],1:[0,.2,.8]},_T={7:["wood","stone","wood"],6:["wood","stone"],5:["stone","wood","iron"],4:["iron","stone"],3:["iron","crystal","stone"],2:["crystal","iron"],1:["crystal"]},em={7:{wood:6,stone:2,gold:10},6:{wood:5,stone:4,gold:15},5:{stone:6,wood:3,iron:2,gold:25},4:{iron:4,stone:4,gold:35},3:{iron:6,crystal:1,gold:50},2:{crystal:3,iron:5,gold:70},1:{crystal:6,gold:100}},vT={7:"wood",6:"stone",5:"stone",4:"iron",3:"iron",2:"crystal",1:"crystal"},Gl={wood:"\u6728\u6750",stone:"\u77F3\u6750",iron:"\u9435\u7926",crystal:"\u9B54\u6676"},Xh={wood:"#d8a060",stone:"#c8c8c0",iron:"#e08a5a",crystal:"#6ad8ff"},yT=.85,Vl=n=>Math.floor((30*Math.pow(n,1.5)+20)*yT),tm=n=>100*(n+1)*(n+1),On=[5,10,20,30],MT={dmg:"\u50B7\u5BB3",def:"\u53D7\u5230\u50B7\u5BB3\u6E1B\u5C11",aspd:"\u653B\u64CA\u901F\u5EA6\u8207\u79FB\u52D5\u901F\u5EA6",eye:"\u547D\u4E2D\u7387\u8207\u66B4\u64CA\u7387\uFF08\u5404\u4E00\u534A\uFF09",evade:"\u9583\u907F\u7387\uFF08\u4E00\u534A\uFF09",hp:"\u6700\u5927\u751F\u547D"},mn={k_bash:{cls:"knight",tier:5,name:"\u91CD\u64CA",t:"single",mult:2.2,mp:5,cd:5,icon:"\u91CD",fx:"#fff27a",vis:"slash"},k_whirl:{cls:"knight",tier:5,name:"\u65CB\u98A8\u65AC",t:"aoe",at:"self",r:3.2,mult:1.4,mp:9,cd:7,icon:"\u65CB",fx:"#ffd27a",vis:"spin"},k_power:{cls:"knight",tier:5,name:"\u653B\u64CA\u5F37\u5316",t:"buff",buff:"dmg",mp:10,cd:3,icon:"\u653B",fx:"#ff9a4a"},k_charge:{cls:"knight",tier:10,name:"\u885D\u92D2\u65AC",t:"single",mult:2.6,mp:8,cd:9,range:7,dash:!0,icon:"\u885D",fx:"#9ad8ff",vis:"slash"},k_quake:{cls:"knight",tier:10,name:"\u9707\u5730\u64CA",t:"aoe",at:"self",r:4,mult:1.6,stun:1.5,mp:14,cd:12,icon:"\u9707",fx:"#d8a060",vis:"quake"},k_iron:{cls:"knight",tier:10,name:"\u92FC\u9435\u610F\u5FD7",t:"buff",buff:"def",mp:12,cd:3,icon:"\u92FC",fx:"#c0c8d0"},k_sever:{cls:"knight",tier:20,name:"\u65B7\u7B4B\u65AC",t:"single",mult:3.2,mp:12,cd:8,slow:3,icon:"\u65B7",fx:"#ff7a7a",vis:"slash"},k_storm:{cls:"knight",tier:20,name:"\u528D\u5203\u98A8\u66B4",t:"aoe",at:"self",r:4.5,mult:2,mp:20,cd:14,icon:"\u66B4",fx:"#bfe8ff",vis:"spin"},k_rage:{cls:"knight",tier:20,name:"\u72C2\u66B4",t:"buff",buff:"aspd",mp:15,cd:3,icon:"\u72C2",fx:"#ff4a2a"},k_judge:{cls:"knight",tier:30,name:"\u5BE9\u5224\u4E4B\u528D",t:"single",mult:4.5,mp:18,cd:10,icon:"\u5BE9",fx:"#fff09a",vis:"pillar"},k_rift:{cls:"knight",tier:30,name:"\u5927\u5730\u5D29\u88C2",t:"aoe",at:"self",r:5.5,mult:2.6,stun:1,mp:28,cd:18,icon:"\u5D29",fx:"#ffa040",vis:"quake"},k_undying:{cls:"knight",tier:30,name:"\u4E0D\u5C48",t:"buff",buff:"hp",mp:18,cd:3,icon:"\u5C48",fx:"#6dff7a"},m_heal:{cls:"mage",tier:5,name:"\u6CBB\u7652\u8853",t:"heal",base:25,per:4,mp:8,cd:2,icon:"\u7652",fx:"#9affb0"},m_fire:{cls:"mage",tier:5,name:"\u706B\u7403\u8853",t:"aoe",at:"target",r:2.5,mult:1.6,mp:10,cd:5,icon:"\u706B",fx:"#ff7a2a",vis:"boom"},m_bolt:{cls:"mage",tier:5,name:"\u96F7\u96FB",t:"aoe",at:"target",r:3.2,mult:1.3,mp:9,cd:4,icon:"\u96F7",fx:"#9ad8ff",vis:"zap"},m_burst:{cls:"mage",tier:10,name:"\u7206\u88C2\u8853",t:"single",mult:3,mp:10,cd:5,icon:"\u7206",fx:"#ff5a2a",vis:"boom1"},m_ice:{cls:"mage",tier:10,name:"\u51B0\u9310\u8853",t:"aoe",at:"target",r:3,mult:1.5,slow:3,mp:12,cd:7,icon:"\u51B0",fx:"#bff0ff",vis:"ice"},m_amp:{cls:"mage",tier:10,name:"\u9B54\u529B\u589E\u5E45",t:"buff",buff:"dmg",mp:14,cd:3,icon:"\u589E",fx:"#c87aff"},m_meteor:{cls:"mage",tier:20,name:"\u9695\u77F3\u8853",t:"aoe",at:"target",r:4,mult:2.4,mp:22,cd:12,icon:"\u9695",fx:"#ff8a2a",vis:"meteor"},m_ray:{cls:"mage",tier:20,name:"\u96F7\u9706\u4E00\u64CA",t:"single",mult:4,mp:16,cd:7,icon:"\u9706",fx:"#9ad8ff",vis:"zap1"},m_bigheal:{cls:"mage",tier:20,name:"\u5927\u6CBB\u7652\u8853",t:"heal",base:70,per:6,mp:20,cd:5,icon:"\u8056",fx:"#fff8a0"},m_hell:{cls:"mage",tier:30,name:"\u5730\u7344\u706B",t:"aoe",at:"target",r:5,mult:3,mp:32,cd:16,icon:"\u7344",fx:"#ff3a1a",vis:"meteor"},m_death:{cls:"mage",tier:30,name:"\u6B7B\u4EA1\u5C04\u7DDA",t:"single",mult:5.5,mp:24,cd:9,icon:"\u6B7B",fx:"#c05aff",vis:"pillar"},m_shield:{cls:"mage",tier:30,name:"\u9B54\u6CD5\u5C4F\u969C",t:"buff",buff:"def",mp:20,cd:3,icon:"\u969C",fx:"#7ab0ff"},a_power:{cls:"archer",tier:5,name:"\u5F37\u529B\u5C04\u64CA",t:"single",mult:2.2,mp:5,cd:5,icon:"\u5F37",fx:"#fff27a",vis:"shot"},a_multi:{cls:"archer",tier:5,name:"\u591A\u91CD\u7BAD",t:"aoe",at:"target",r:3,mult:1.3,mp:9,cd:6,icon:"\u591A",fx:"#d8ffa0",vis:"arrows"},a_eye:{cls:"archer",tier:5,name:"\u9DF9\u773C",t:"buff",buff:"eye",mp:10,cd:3,icon:"\u9DF9",fx:"#ffe27a"},a_pierce:{cls:"archer",tier:10,name:"\u7A7F\u900F\u7BAD",t:"single",mult:3,mp:9,cd:6,icon:"\u7A7F",fx:"#bfe8ff",vis:"shot"},a_rain:{cls:"archer",tier:10,name:"\u7BAD\u96E8",t:"aoe",at:"target",r:4,mult:1.5,mp:13,cd:9,icon:"\u96E8",fx:"#d8ffa0",vis:"arrows"},a_wind:{cls:"archer",tier:10,name:"\u75BE\u98A8",t:"buff",buff:"aspd",mp:12,cd:3,icon:"\u75BE",fx:"#7affea"},a_snipe:{cls:"archer",tier:20,name:"\u72D9\u64CA",t:"single",mult:4,mp:14,cd:8,range:12,icon:"\u72D9",fx:"#ff7a7a",vis:"shot"},a_bomb:{cls:"archer",tier:20,name:"\u7206\u70B8\u7BAD",t:"aoe",at:"target",r:3.5,mult:2.2,mp:18,cd:11,icon:"\u70B8",fx:"#ff8a2a",vis:"boom"},a_evade:{cls:"archer",tier:20,name:"\u8FF4\u907F\u672C\u80FD",t:"buff",buff:"evade",mp:14,cd:3,icon:"\u907F",fx:"#c0ffc0"},a_fatal:{cls:"archer",tier:30,name:"\u81F4\u547D\u4E00\u64CA",t:"single",mult:5.5,mp:22,cd:10,icon:"\u81F4",fx:"#ff3a3a",vis:"pillar"},a_meteor:{cls:"archer",tier:30,name:"\u6D41\u661F\u7BAD\u96E8",t:"aoe",at:"target",r:5.5,mult:2.8,mp:30,cd:16,icon:"\u661F",fx:"#fff09a",vis:"arrows"},a_bless:{cls:"archer",tier:30,name:"\u7CBE\u9748\u795D\u798F",t:"buff",buff:"dmg",mp:18,cd:3,icon:"\u795D",fx:"#9aff9a"}};for(let n in mn)mn[n].id=n;var Wl=n=>6+n*5,Cl=n=>1+.1*(n-1),s_=n=>.2+.02*(n-1),Up=n=>60*(1+.05*(n-1));function nm(n,e=1){return n.t==="single"?`\u55AE\u9AD4 ${Math.round(n.mult*Cl(e)*100)}% \u50B7\u5BB3\uFF0C\u5FC5\u5B9A\u547D\u4E2D${n.dash?"\uFF0C\u885D\u5411 7 \u516C\u5C3A\u5167\u7684\u76EE\u6A19":""}${n.slow?"\uFF0C\u7DE9\u901F "+n.slow+" \u79D2":""}${n.range,""}`:n.t==="aoe"?`${n.at==="self"?"\u4EE5\u81EA\u5DF1\u70BA\u4E2D\u5FC3":"\u4EE5\u76EE\u6A19\u70BA\u4E2D\u5FC3"} ${n.r} \u516C\u5C3A\u7BC4\u570D ${Math.round(n.mult*Cl(e)*100)}% \u50B7\u5BB3${n.stun?"\uFF0C\u6688\u7729 "+n.stun+" \u79D2":""}${n.slow?"\uFF0C\u7DE9\u901F "+n.slow+" \u79D2":""}`:n.t==="heal"?`\u56DE\u5FA9 ${Math.round((n.base+M.lv*n.per)*Cl(e))} \u751F\u547D\uFF08\u96A8\u7B49\u7D1A\u63D0\u5347\uFF09`:`${MT[n.buff]} +${Math.round(s_(e)*100)}%\uFF0C${Math.round(Up(e))} \u79D2`}var im=["red","orange","blue","home"],$h=oe("c"),Xr=new eh({canvas:$h,antialias:!ta,powerPreference:"high-performance"}),Op=Math.min(devicePixelRatio||1,ta?1.5:2),_s=Op;Xr.setPixelRatio(_s);Xr.outputColorSpace=Bt;var We=new zo,sm=15123092;We.background=new me(sm);We.fog=new Bo(sm,34,80);var qi=new en(45,1,.5,200);We.add(new el(16773852,9071172,1.5));var rm=new Pr(16769720,2.2);rm.position.set(18,40,12);We.add(rm);function Ql(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new $o(s);return i&&(r.colorSpace=Bt),r}var Fp=Ql(256,256,(n,e,t)=>{n.fillStyle="#d6ad74",n.fillRect(0,0,e,t);let i=xo(7);for(let s=0;s<6e3;s++){let r=i();n.fillStyle=r<.5?`rgba(120,80,40,${i()*.14})`:`rgba(255,240,210,${i()*.16})`,n.fillRect(i()*e,i()*t,1+i()*2,1+i()*2)}for(let s=0;s<12;s++){n.strokeStyle=`rgba(150,100,55,${.07+i()*.07})`,n.lineWidth=2,n.beginPath();let r=10+i()*(t-20);n.moveTo(0,r);for(let a=0;a<=e;a+=8)n.lineTo(a,r+Math.sin(a/e*Math.PI*4+s)*5);n.stroke()}});Fp.wrapS=Fp.wrapT=bi;Fp.repeat.set(34,34);var r_=Ql(64,64,n=>{let e=n.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(0,0,0,.55)"),e.addColorStop(.6,"rgba(0,0,0,.3)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,64,64)},!1),Rx=Ql(4,128,n=>{let e=n.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,4,128)},!1),w2=Ql(128,16,n=>{let e=n.createLinearGradient(0,0,128,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.75,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,1)"),n.fillStyle=e,n.fillRect(0,0,128,16);let t=n.createLinearGradient(0,0,0,16);n.globalCompositeOperation="destination-in",t.addColorStop(0,"rgba(0,0,0,.2)"),t.addColorStop(.7,"rgba(0,0,0,1)"),t.addColorStop(1,"rgba(0,0,0,.3)"),n.fillStyle=t,n.fillRect(0,0,128,16)},!1),Bp=[],Zs=8,Lh=new Map,a_=(n,e)=>(n+200)*1e3+(e+200);function qa(n){Bp.push(n),n._k=[];let e=Math.floor((n.x-n.r)/Zs),t=Math.floor((n.x+n.r)/Zs),i=Math.floor((n.z-n.r)/Zs),s=Math.floor((n.z+n.r)/Zs);for(let r=e;r<=t;r++)for(let a=i;a<=s;a++){let o=a_(r,a),c=Lh.get(o);c||(c=[],Lh.set(o,c)),c.push(n),n._k.push(o)}return n}function bT(n){let e=Bp.indexOf(n);e>=0&&Bp.splice(e,1);for(let t of n._k||[]){let i=Lh.get(t);if(!i)continue;let s=i.indexOf(n);s>=0&&i.splice(s,1)}n._k=[]}function am(n,e,t,i){let s=Math.floor((n-t)/Zs),r=Math.floor((n+t)/Zs),a=Math.floor((e-t)/Zs),o=Math.floor((e+t)/Zs);for(let c=s;c<=r;c++)for(let l=a;l<=o;l++){let u=Lh.get(a_(c,l));if(u){for(let h of u)if(i(h))return!0}}return!1}function om(n,e,t){return am(n,e,t+4,i=>Math.hypot(i.x-n,i.z-e)<i.r+t)}var Nh=Ql(256,256,(n,e,t)=>{n.fillStyle="#d8d0c0",n.fillRect(0,0,e,t);let i=xo(9);for(let s=0;s<7e3;s++){let r=i();n.fillStyle=r<.5?`rgba(60,50,30,${i()*.13})`:`rgba(255,255,240,${i()*.14})`,n.fillRect(i()*e,i()*t,1+i()*2,1+i()*2)}});Nh.wrapS=Nh.wrapT=bi;Nh.repeat.set(110,110);var Qe=[];for(let n=0;n<pt;n++)for(let e=0;e<pt;e++){let t=n*pt+e,i=Math.max(Math.abs(e-ws),Math.abs(n-ws))+1,s=(e-ws)*kt,r=(n-ws)*kt,a=xo(1e3+t*7),o=i===1?{x:0,z:0}:{x:s+(a()*2-1)*9,z:r+(a()*2-1)*9};Qe.push({id:t,i:e,j:n,ring:i,cx:s,cz:r,lair:o,nodes:[],spawns:null,active:!1,owner:null,gDead:!1,gT:0,seed:a()})}function Vt(n,e){let t=Zt(Math.floor(n/kt+pt/2),0,pt-1),i=Zt(Math.floor(e/kt+pt/2),0,pt-1);return Qe[i*pt+t]}function o_(n,e){return Vt(n,e).id}function l_(n,e){return Vt(n,e).ring}function lm(){return!1}function An(n){return`${i_[n.ring]}\uFF08${String.fromCharCode(65+n.i)}${n.j+1}\uFF09`}function $r(n){let e=[];for(let[t,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let s=n.i+t,r=n.j+i;s>=0&&r>=0&&s<pt&&r<pt&&e.push(Qe[r*pt+s])}return e}var Il={7:[.56,.76,.4],6:[.7,.74,.44],5:[.62,.58,.5],4:[.78,.56,.42],3:[.86,.72,.5],2:[.5,.46,.52],1:[.42,.34,.48]};function ST(n,e){let t=Math.max(Math.abs(n),Math.abs(e))/kt+.5,i=Zt(Math.floor(t)+1,1,7),s=t-Math.floor(t),r=Il[i];s<.06&&i>1?r=Cx(Il[i-1],r,.5+s/.12):s>.94&&i<7&&(r=Cx(r,Il[i+1],(s-.94)/.12));let a=Vt(n,e),o=.95+a.seed*.08;return[r[0]*o,r[1]*o,r[2]*o]}function Cx(n,e,t){return[Xi(n[0],e[0],t),Xi(n[1],e[1],t),Xi(n[2],e[2],t)]}var fp=null;(function(){let e=new ui(vs*2+60,ys*2+60,150,150);e.rotateX(-Math.PI/2);let t=e.attributes.position,i=new Float32Array(t.count*3);for(let L=0;L<t.count;L++){let O=t.getX(L),V=t.getZ(L),N=Math.sin(O*.09)*Math.cos(V*.08)+Math.sin((O-V)*.17)*.5,q=Math.max(0,Math.abs(O)-vs),Z=Math.max(0,Math.abs(V)-ys),X=Zt(Math.hypot(q,Z)/14,0,1);t.setY(L,X*X*(6+N*2));let ne=ST(Zt(O,-vs+.1,vs-.1),Zt(V,-ys+.1,ys-.1)),H=.93+N*.05;i[L*3]=ne[0]*H,i[L*3+1]=ne[1]*H,i[L*3+2]=ne[2]*H}e.setAttribute("color",new Nt(i,3)),e.computeVertexNormals(),We.add(new Oe(e,new je({map:Nh,vertexColors:!0})));let s=[];for(let L=0;L<=pt;L++){let O=(L-pt/2)*kt;s.push(O,.06,-ys,O,.06,ys,-vs,.06,O,vs,.06,O)}let r=new Ct;r.setAttribute("position",new tt(s,3)),We.add(new wr(r,new Hs({color:2759176,transparent:!0,opacity:.35}))),fp=new je({color:4880948,flatShading:!0}),fp.onBeforeCompile=L=>{L.uniforms.uFadeP=t_,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP = (modelMatrix * instanceMatrix * vec4(transformed,1.0)).xyz;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform vec3 uFadeP;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{ vec2 dd = vWP.xz - uFadeP.xz; if (length(dd) < 3.2 && dd.y > -1.2) { vec2 q = floor(gl_FragCoord.xy); if (mod(q.x + q.y, 2.0) < 1.0 || mod(q.y, 2.0) < 1.0) discard; } }`)};let a=new Yt(.18,.25,1.6,6);a.translate(0,.8,0);let o=new Di(1.2,2.6,7);o.translate(0,2.6,0);let c=700,l=new It(a,new je({color:6965802}),c),u=new It(o,fp,c),h=new La(1,0),f=600,p=new It(h,new je({color:10521192,flatShading:!0}),f),g=new Di(1,1,6);g.translate(0,.5,0);let b=400,m=new It(g,new je({color:16777215,flatShading:!0}),b),x=new Yt(.8,.9,1,8);x.translate(0,.5,0);let S=300,A=new It(x,new je({color:13480074,flatShading:!0}),S),v=new bt,R=0,C=0,y=0,E=0,U=new me;for(let L of Qe){let O=xo(5e3+L.id*13),V=(ne,H,Y)=>Math.abs(ne-L.cx)<kt/2-2&&Math.abs(H-L.cz)<kt/2-2&&Math.hypot(ne-L.lair.x,H-L.lair.z)>(L.ring===1?18:7)&&!om(ne,H,Y),N=()=>[L.cx+(O()*2-1)*(kt/2-3),L.cz+(O()*2-1)*(kt/2-3)],q=L.ring>=6?6:L.ring===5?4:0;for(let ne=0;ne<q&&R<c;ne++){let[H,Y]=N(),j=.8+O()*.7;if(!V(H,Y,1.5))continue;let Ee=L.ring===5;v.position.set(H,0,Y),v.rotation.set(0,O()*6,0),v.scale.set(j,j*(Ee?.8:1),j),v.updateMatrix(),l.setMatrixAt(R,v.matrix),u.setMatrixAt(R,v.matrix),u.setColorAt(R,Ee?U.setRGB(.62,.5,.36):L.ring===6?U.setRGB(1.1,1.05,.8):U.setRGB(1,1,1)),R++,qa({x:H,z:Y,r:.5*j})}for(let ne=0;ne<3&&C<f;ne++){let[H,Y]=N(),j=.5+O()*O()*(L.ring<=3?2.6:1.6);V(H,Y,j)&&(v.position.set(H,j*.3,Y),v.rotation.set(O()*3,O()*3,O()*3),v.scale.set(j,j*(.6+O()*.5),j),v.updateMatrix(),p.setMatrixAt(C++,v.matrix),j>1&&qa({x:H,z:Y,r:j*.85}))}if(L.ring===4||L.ring<=2)for(let ne=0;ne<4&&y<b;ne++){let[H,Y]=N(),j=1.1+O()*1.4;V(H,Y,j+1)&&(v.position.set(H,0,Y),v.rotation.set(0,O()*3,0),v.scale.set(j,j*(2.5+O()*2.5),j),v.updateMatrix(),m.setMatrixAt(y,v.matrix),m.setColorAt(y,L.ring===4?U.setRGB(.69,.42,.28):U.setRGB(.32,.24,.42)),y++,qa({x:H,z:Y,r:j*.9}))}if(L.ring===3||L.ring===2)for(let ne=0;ne<3&&E<S;ne++){let[H,Y]=N();V(H,Y,1.5)&&(v.position.set(H,0,Y),v.rotation.set(0,0,(O()-.5)*.3),v.scale.set(1,1+O()*3.5,1),v.updateMatrix(),A.setMatrixAt(E++,v.matrix),qa({x:H,z:Y,r:1}))}if(L.ring>1)for(let ne=0;ne<6&&C<f;ne++){let H=ne/6*Math.PI*2,Y=L.lair.x+Math.cos(H)*3.2,j=L.lair.z+Math.sin(H)*3.2;v.position.set(Y,.15,j),v.rotation.set(O(),O(),O()),v.scale.setScalar(.45),v.updateMatrix(),p.setMatrixAt(C++,v.matrix)}let Z=2+Math.floor((7-L.ring)*.6),X=_T[L.ring];for(let ne=0,H=0;ne<Z&&H<40;H++){let[Y,j]=N();if(!V(Y,j,2)||Math.hypot(Y-L.lair.x,j-L.lair.z)<11)continue;let Ee=X[ne%X.length],Xe=4+(7-L.ring);L.nodes.push({x:Y,z:j,type:Ee,amt:Xe,max:Xe,rt:0,tile:L,r:.9}),ne++}}let P=new Oe(new Yt(7,7.5,.3,24),new je({color:6969978}));P.position.set(Ys.x,.15,Ys.z),We.add(P);for(let L=0;L<10;L++){let O=L/10*Math.PI*2,V=Math.cos(O)*14,N=Math.sin(O)*14;v.position.set(V,0,N),v.rotation.set(0,0,0),v.scale.set(1,L%3===0?1.5:4+L%4,1),v.updateMatrix(),E<S&&A.setMatrixAt(E++,v.matrix),qa({x:V,z:N,r:1})}l.count=u.count=R,p.count=C,m.count=y,A.count=E;for(let L of[l,u,p,m,A])L.frustumCulled=!1,We.add(L);gT.n=R+C+y+E})();var c_=320,lo=new It(new ui(1,1).rotateX(-Math.PI/2),new zt({map:r_,transparent:!0,depthWrite:!1}),c_);lo.frustumCulled=!1;lo.renderOrder=1;We.add(lo);var Dh=0,ke=new bt;function Qa(n,e,t){Dh>=c_||(ke.position.set(n,.04,e),ke.rotation.set(0,0,0),ke.scale.set(t,1,t),ke.updateMatrix(),lo.setMatrixAt(Dh++,ke.matrix))}function xe(n,e,t=0,i=0,s=0,r=1,a=1,o=1,c=0,l=0,u=0){let h=n.clone();h.deleteAttribute("uv"),h.index&&(h=h.toNonIndexed());let f=new $e().compose(new F(t,i,s),new pn().setFromEuler(new ci(c,l,u)),new F(r,a,o));h.applyMatrix4(f);let p=new me(e),g=h.attributes.position.count,b=new Float32Array(g*3);for(let m=0;m<g;m++)b[m*3]=p.r,b[m*3+1]=p.g,b[m*3+2]=p.b;return h.setAttribute("color",new Nt(b,3)),h}var an=new Vs(1,10,8),xt=new qt(1,1,1),ei=new Yt(1,1,1,8),dh=new Di(1,1,8),Ts=new La(1,0);function TT(n){if(n===6)return ev();n===5&&(n=4);let e=[];if(n===0)e.push(xe(an,5949514,0,.42,0,.55,.45,.55)),e.push(xe(an,9105002,-.15,.62,.1,.2,.12,.2)),e.push(xe(an,16777215,.16,.55,.42,.1,.12,.08),xe(an,16777215,-.16,.55,.42,.1,.12,.08)),e.push(xe(an,1118481,.16,.55,.48,.05,.07,.04),xe(an,1118481,-.16,.55,.48,.05,.07,.04));else if(n===3){e.push(xe(xt,10127984,0,.75,0,.5,.45,1.1)),e.push(xe(xt,11575428,0,.95,.65,.4,.38,.45)),e.push(xe(xt,9075296,0,.88,.95,.22,.2,.3)),e.push(xe(xt,1118481,0,.92,1.1,.08,.06,.04)),e.push(xe(an,16726554,.12,1.04,.88,.04,.04,.03),xe(an,16726554,-.12,1.04,.88,.04,.04,.03));for(let t of[-1,1]){e.push(xe(dh,8022608,t*.13,1.22,.6,.07,.2,.07));for(let i of[-.4,.4])e.push(xe(ei,8022608,t*.18,.3,i,.07,.6,.07))}e.push(xe(dh,9075296,0,.9,-.75,.1,.6,.1,-1.1))}if(n===1){e.push(xe(an,12085546,0,.42,0,.45,.3,.6)),e.push(xe(an,13203770,0,.5,.5,.3,.22,.3)),e.push(xe(an,1118481,.12,.62,.72,.06,.06,.06),xe(an,1118481,-.12,.62,.72,.06,.06,.06));for(let t=0;t<4;t++)e.push(xe(an,11033120,0,.55+t*.22,-.5-t*.12+t*t*.06,.2-t*.02,.18,.2));e.push(xe(dh,9048080,0,1.38,-.42,.1,.3,.1,-2.2));for(let t of[-1,1]){e.push(xe(xt,10114336,t*.38,.45,.7,.14,.12,.4,0,t*.4)),e.push(xe(xt,12611626,t*.5,.45,.98,.22,.14,.2,0,t*.3));for(let i=0;i<3;i++)e.push(xe(xt,8013080,t*.45,.22,.2-i*.25,.5,.06,.06,0,0,t*.6))}}else if(n===2){for(let t of[-1,1])e.push(xe(ei,15262415,t*.15,.35,0,.07,.7,.07)),e.push(xe(ei,15262415,t*.3,1,0,.06,.55,.06,0,0,t*.3));e.push(xe(xt,14209208,0,.75,0,.4,.14,.2)),e.push(xe(ei,13682864,0,1.05,0,.22,.5,.16));for(let t=0;t<3;t++)e.push(xe(xt,15788760,0,.9+t*.13,.02,.5,.05,.28));e.push(xe(an,15920348,0,1.55,0,.28,.3,.28)),e.push(xe(an,2228224,.1,1.58,.22,.07,.08,.06),xe(an,2228224,-.1,1.58,.22,.07,.08,.06)),e.push(xe(xt,9079434,.42,1,.35,.06,.08,.9,.3,0,0)),e.push(xe(ei,6965802,-.42,1.05,.1,.32,.06,.32,Math.PI/2,0,0))}else if(n===4){e.push(xe(Ts,8022616,0,1.15,0,.8,.85,.7)),e.push(xe(Ts,9075302,0,2,.15,.38,.36,.38)),e.push(xe(xt,16752672,.14,2.05,.48,.1,.07,.05),xe(xt,16752672,-.14,2.05,.48,.1,.07,.05));for(let t of[-1,1])e.push(xe(Ts,6969930,t*.95,1.3,.1,.35,.45,.35)),e.push(xe(Ts,5917242,t*1.05,.7,.25,.38,.38,.38)),e.push(xe(Ts,6969930,t*.35,.35,0,.3,.4,.3));e.push(xe(xt,16747024,0,1.15,.62,.3,.12,.05))}return pi(e)}var Ii=ta?1800:3e3,Ei=new Float32Array(Ii*3),Js=new Float32Array(Ii*4),Pl=new Float32Array(Ii),Zn=new Float32Array(Ii*3),Ya=new Float32Array(Ii),ph=new Float32Array(Ii),mh=new Float32Array(Ii),gh=new Float32Array(Ii),xh=new Float32Array(Ii),_h=new Float32Array(Ii),Ll=0,js=new Ct;js.setAttribute("position",new Nt(Ei,3).setUsage(gl));js.setAttribute("col",new Nt(Js,4).setUsage(gl));js.setAttribute("size",new Nt(Pl,1).setUsage(gl));var u_=new hi({uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,blending:Nr,vertexShader:`attribute float size; attribute vec4 col; varying vec4 vC; uniform float uScale;
    void main(){ vC=col; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=size*uScale/-mv.z; gl_Position=projectionMatrix*mv; }`,fragmentShader:"varying vec4 vC; void main(){ vec2 d=gl_PointCoord-.5; float r=length(d); float a=smoothstep(.5,.0,r); a*=a; gl_FragColor=vec4(vC.rgb*(1.+ (1.-r*2.)*.6), vC.a*a); }"}),cm=new Er(js,u_);cm.frustumCulled=!1;cm.renderOrder=5;We.add(cm);var eo=new me;function ec(n,e,t,i,s,r,a,o,c,l=0,u=1,h=1){if(Ll>=Ii)return;let f=Ll++;Ei[f*3]=n,Ei[f*3+1]=e,Ei[f*3+2]=t,Zn[f*3]=i,Zn[f*3+1]=s,Zn[f*3+2]=r,Ya[f]=a,ph[f]=a,mh[f]=o,gh[f]=l,xh[f]=u,_h[f]=h,eo.set(c),Js[f*4]=eo.r,Js[f*4+1]=eo.g,Js[f*4+2]=eo.b,Js[f*4+3]=h,Pl[f]=o}function on(n,e,t,i,s,r,a=.5,o=.35,c=10,l=.5){for(let u=0;u<i;u++){let h=Math.random()*6.283,f=Math.random()*2-1+l,p=s*(.4+Math.random()*.8);ec(n,e,t,Math.cos(h)*p,f*p*.8,Math.sin(h)*p,a*(.6+Math.random()*.7),o*(.6+Math.random()*.8),r,c,3)}}function wT(n){for(let e=0;e<Ll;e++){if(Ya[e]-=n,Ya[e]<=0){let s=--Ll;if(e!==s){for(let r=0;r<3;r++)Ei[e*3+r]=Ei[s*3+r],Zn[e*3+r]=Zn[s*3+r];for(let r=0;r<4;r++)Js[e*4+r]=Js[s*4+r];Ya[e]=Ya[s],ph[e]=ph[s],mh[e]=mh[s],gh[e]=gh[s],xh[e]=xh[s],_h[e]=_h[s],Pl[e]=Pl[s]}e--;continue}let t=Math.exp(-xh[e]*n);Zn[e*3]*=t,Zn[e*3+2]*=t,Zn[e*3+1]=Zn[e*3+1]*t-gh[e]*n,Ei[e*3]+=Zn[e*3]*n,Ei[e*3+1]+=Zn[e*3+1]*n,Ei[e*3+2]+=Zn[e*3+2]*n,Ei[e*3+1]<.03&&(Ei[e*3+1]=.03,Zn[e*3+1]*=-.3);let i=Ya[e]/ph[e];Js[e*4+3]=_h[e]*Math.min(1,i*2.2),Pl[e]=mh[e]*(.4+.6*i)}js.setDrawRange(0,Ll),js.attributes.position.needsUpdate=!0,js.attributes.col.needsUpdate=!0,js.attributes.size.needsUpdate=!0}var h_=new Gs(.88,1,64).rotateX(-Math.PI/2),um=new Ko(1,48).rotateX(-Math.PI/2),Ix=new Yt(1,1,1,32,1,!0).translate(0,.5,0),ET=new Vs(1,24,14);function f_(n,e,t,i=32){let s=[],r=[],a=[];for(let c=0;c<=i;c++){let l=c/i,u=-t/2+t*l,h=Math.sin(u),f=Math.cos(u);if(s.push(h*n,0,f*n,h*e,0,f*e),r.push(l,0,l,1),c<i){let p=c*2;a.push(p,p+1,p+2,p+1,p+3,p+2)}}let o=new Ct;return o.setAttribute("position",new tt(s,3)),o.setAttribute("uv",new tt(r,2)),o.setIndex(a),o}var E2=f_(.25,1,Math.PI*1.6),A2=f_(.3,1,Math.PI*.95),zp=new Map,vh=[];function sr(n,e,t=!0){let i=n.uuid+(e?e.uuid:"")+t,s=zp.get(i);s||(s=[],zp.set(i,s));let r=s.pop();return r||(r=new Oe(n,new zt({map:e||null,transparent:!0,depthWrite:!1,side:_n,blending:t?Nr:Xs,fog:!1})),r.userData.key=i,r.frustumCulled=!1,We.add(r)),r.visible=!0,r.position.set(0,0,0),r.rotation.set(0,0,0),r.scale.set(1,1,1),r.renderOrder=3,r}function AT(n){n.visible=!1,zp.get(n.userData.key).push(n)}function _o(n,e,t){let i={t:0,life:n,meshes:e,update:t};return vh.push(i),i}function RT(n){for(let e=vh.length-1;e>=0;e--){let t=vh[e];t.t+=n;let i=Math.min(1,t.t/t.life);t.update(i,t),i>=1&&(t.meshes.forEach(AT),vh.splice(e,1))}}function Kt(n,e,t,i,s,r,a=1,o=.08){let c=sr(h_);c.material.color.set(r),c.position.set(n,o,e),_o(s,[c],l=>{let u=1-Math.pow(1-l,3);c.scale.setScalar(Xi(t,i,u)),c.material.opacity=a*(1-l)})}function dp(n,e,t,i,s,r=.6){let a=sr(um);a.material.color.set(s),a.position.set(n,.07,e),_o(i,[a],o=>{a.scale.setScalar(t*(.6+.4*o)),a.material.opacity=r*(1-o)})}function pp(n,e,t){let i=sr(um,r_,!1);i.material.color.set(2756612),i.position.set(n,.05,e),i.scale.setScalar(t*2.2),i.renderOrder=1,_o(5,[i],s=>{i.material.opacity=.9*(1-s*s)})}function CT(n,e,t,i,s,r){let a=sr(h_),o=sr(um,null,!1);return a.material.color.set(s),o.material.color.set(s),_o(i,[a,o],(c,l)=>{r&&(n=r.x,e=r.z),a.position.set(n,.09,e),o.position.set(n,.08,e),a.scale.setScalar(t),o.scale.setScalar(t*c),a.material.opacity=.9,o.material.opacity=.18+.1*Math.sin(c*30)})}function Es(n,e,t,i,s,r,a=!0,o=.75){let c=sr(Ix,Rx,a),l=sr(Ix,Rx);c.material.color.set(r),l.material.color.set(16777215),c.position.set(n,0,e),l.position.set(n,0,e),_o(s,[c,l],u=>{let h=u<.15?u/.15:1;c.scale.set(t*(.4+.6*h)*(1+u*.4),i*h,t*(.4+.6*h)*(1+u*.4)),l.scale.set(t*.45*(1-u),i*1.1*h,t*.45*(1-u)),c.material.opacity=(1-u*u)*o,l.material.opacity=(1-u)*.45,c.rotation.y+=.2})}function Px(n,e,t,i,s,r,a,o=1,c=!0){let l=sr(ET,null,c);l.material.color.set(a),l.position.set(n,e,t),_o(r,[l],u=>{let h=1-Math.pow(1-u,2.5);l.scale.setScalar(Xi(i,s,h)),l.scale.y*=.7,l.material.opacity=o*(1-u)*(1-u)})}var IT=oe("dmgLayer"),Uh=[];for(let n=0;n<70;n++){let e=document.createElement("div");e.className="dn",IT.appendChild(e),Uh.push({e,t:9,life:1,x:0,y:0,z:0,s:1})}var Lx=0;function Vn(n,e,t,i,s="",r=1){let a=Uh[Lx=(Lx+1)%Uh.length];a.e.className="dn "+s,a.e.textContent=i,a.e.style.display="block",a.x=n+Se(-.3,.3),a.y=e,a.z=t+Se(-.3,.3),a.t=0,a.life=s==="cr"?1:.8,a.s=r,a.vx=Se(-30,30)}var mp=new F;function PT(n){let e=innerWidth,t=innerHeight;for(let i of Uh){if(i.t>=i.life)continue;if(i.t+=n,i.t>=i.life){i.e.style.display="none";continue}mp.set(i.x,i.y,i.z).project(qi);let s=i.t/i.life,r=(mp.x*.5+.5)*e+i.vx*s,a=(-mp.y*.5+.5)*t-40*s-20,o=s<.12?.6+s/.12*.9:1.5-Math.min(.5,(s-.12)*3);i.e.style.transform=`translate(${r|0}px,${a|0}px) translate(-50%,-50%) scale(${(o*i.s).toFixed(2)})`,i.e.style.opacity=s>.7?(1-s)/.3:1}}var yh=0,Mh=0;function cn(n,e=1.6){let t=oe("banner");t.innerHTML=n,t.classList.add("on"),yh=e}function ft(n,e=2){let t=oe("toast");t.textContent=n,t.classList.add("on"),Mh=e}var yn=null,bh=!0,kp=null,gp={};function lr(){if(!yn)try{yn=new(window.AudioContext||window.webkitAudioContext);let n=yn.sampleRate;kp=yn.createBuffer(1,n,n);let e=kp.getChannelData(0);for(let t=0;t<n;t++)e[t]=Math.random()*2-1}catch{yn=null}yn&&yn.state==="suspended"&&yn.resume()}function _t(n,e=1){if(!yn||!bh||_.fast)return;let t=yn.currentTime;if(gp[n]&&t-gp[n]<(n==="hit"?.045:n==="coin"?.05:.02))return;gp[n]=t;let i=yn.createGain();i.connect(yn.destination);let s=(a,o,c,l=1,u=.5)=>{let h=yn.createBufferSource();h.buffer=kp;let f=yn.createBiquadFilter();f.type="lowpass",f.Q.value=l,f.frequency.setValueAtTime(o,t),f.frequency.exponentialRampToValueAtTime(c,t+a);let p=yn.createGain();p.gain.setValueAtTime(u*e,t),p.gain.exponentialRampToValueAtTime(.001,t+a),h.connect(f),f.connect(p),p.connect(i),h.start(t,Math.random()*.5),h.stop(t+a)},r=(a,o,c,l="sine",u=.3,h=0)=>{let f=yn.createOscillator();f.type=l,f.frequency.setValueAtTime(o,t+h),f.frequency.exponentialRampToValueAtTime(c,t+h+a);let p=yn.createGain();p.gain.setValueAtTime(1e-4,t),p.gain.setValueAtTime(u*e,t+h),p.gain.exponentialRampToValueAtTime(.001,t+h+a),f.connect(p),p.connect(i),f.start(t),f.stop(t+h+a+.05)};n==="hit"?(s(.09,3e3,300,1,.35),r(.07,180,60,"square",.08)):n==="swing"?s(.14,1800,500,4,.18):n==="boom"?(s(.8,1400,60,1,.9),r(.6,90,30,"sine",.7)):n==="zap"?(s(.5,6e3,400,6,.5),r(.45,900,120,"sawtooth",.12),r(.5,70,35,"sine",.6)):n==="dash"?s(.25,5e3,600,2,.4):n==="coin"?r(.09,1400,2100,"triangle",.1):n==="lvl"?[523,659,784,1046].forEach((a,o)=>r(.25,a,a,"triangle",.2,o*.08)):n==="hurt"?r(.15,220,90,"square",.12):n==="drop"?(r(.3,600,1500,"triangle",.15),r(.3,900,2200,"sine",.1,.06)):n==="miss"?s(.1,2500,1200,3,.12):n==="heal"?[660,880,1100].forEach((a,o)=>r(.2,a,a*1.02,"sine",.12,o*.06)):n==="drink"?(r(.12,400,700,"sine",.15),r(.12,500,900,"sine",.1,.08)):n==="equip"?(s(.08,4e3,2e3,2,.25),r(.1,1200,900,"square",.05)):n==="die"?r(.9,300,50,"sawtooth",.2):n==="cast"?(r(.18,500,1200,"sine",.12),s(.15,4e3,1500,3,.12)):n==="bow"&&(r(.08,220,160,"triangle",.14),s(.1,3e3,900,2,.15))}var d_=()=>({cls:null,lv:1,exp:0,gold:100,eq:{},bag:[],cons:{red:10,orange:0,blue:3,home:2,reloc:0},skills:{},picks:{},kills:0,deaths:0,eliteKills:0,playT:0}),M=d_();try{let n=JSON.parse(localStorage.getItem(Qp)||localStorage.getItem("proto-h-save-v3")||"null");n&&n.lv&&n.cls&&or[n.cls]&&(M=Object.assign(M,n))}catch{}var xp=0;function wt(){if(M.cls){M.lastSeen=Date.now();try{localStorage.setItem(Qp,JSON.stringify(M,(n,e)=>(n==="obs"||n==="g")&&e&&typeof e=="object"?void 0:e))}catch(n){console.warn("save failed",n)}}}function p_(n){if(M=d_(),M.cls=n,M.eq={weapon:{id:or[n].wpn,enh:0},armor:{id:"cloth",enh:0}},n==="mage"&&(M.cons.blue=8),d.buffs={},d.cds={},d.maxhp=Cs(),d.maxmp=cr(),d.hp=d.maxhp,d.mp=d.maxmp,d.x=Hl.x+6,d.z=Hl.z+2,d.target=d.dest=d.pick=d.npc=null,typeof ar=="function")try{ar()}catch{}typeof Zl=="function"&&Zl(),wt()}var _={t:0,state:"menu",mobs:[],spawns:[],drops:[],proj:[],boss:null,bossT:0,fast:!1,bot:!1,auto:!1,hitstop:0,shake:0,zoom:1.3,freeze:!1,log:[]},d={x:Hl.x+6,z:Hl.z+2,face:Math.PI/2,hp:1,mp:1,maxhp:1,maxmp:1,target:null,dest:null,pick:null,npc:null,atkT:0,swingT:9,swingHit:!0,swingTarget:null,lastHurt:-99,lastAct:-99,dead:!1,moving:!1,buffs:{},cds:{},potCd:0,homeT:0,queued:null};function Jt(){return or[M.cls||"knight"]}function qh(){return we[M.eq.weapon?M.eq.weapon.id:Jt().wpn]}function rr(){return M.eq.weapon&&M.eq.weapon.enh||0}function tc(n){let e=0;for(let t in M.eq){let i=M.eq[t];i&&t!=="weapon"&&(e+=(we[i.id][n]||0)+(n==="ac"&&i.enh?i.enh:0))}return e}function gi(n){let e=d.buffs[n];return e&&e.t>0?e.v:0}function m_(){return 12+Math.floor(M.lv/3)}function g_(){return Math.floor((m_()-10)/2)}function hm(){return M.lv+g_()+qh().hit+rr()+tc("hit")+Gw()}function Xl(){return tc("ac")}function Cs(){let n=Jt();return Math.round((n.hp[0]+n.hp[1]*M.lv+tc("hp")+kw())*(1+gi("hp")))}function cr(){let n=Jt();return n.mp[0]+n.mp[1]*M.lv+tc("mp")+Hw()}function fm(){return Jt().atk/(1+gi("aspd"))}function dm(){return 5*(1+gi("aspd")*.5)}function nc(){let n=qh(),e=n.add+rr()+g_()+tc("dmg")+(M.cls==="knight"?1+Math.floor(M.lv/6):0);return[1+e,n.dice+e]}function x_(n){return M.cls==="mage"?Math.floor(n.ac/6):Math.floor(n.ac/3)}function Yh(){return Jt().crit+gi("eye")*.5}function __(n){return Zt(Jt().hitB+.03*(hm()-n.lv)-.02*n.ac+gi("eye")*.5,.15,.97)}function LT(n){return Zt(.62+.03*(n.lv-M.lv)-.012*Xl()-gi("evade")*.5,.08,.95)}function pm(){return(1-Math.min(.5,Xl()*.02))*(1-gi("def"))*(M.cls==="knight"?.88:1)}function v_(){let[n,e]=nc();return n+Math.floor(Math.random()*(e-n+1))}function y_(n,e){return Object.values(mn).filter(t=>t.cls===n&&t.tier===e)}function Ki(){for(let n of On)if(M.lv>=n&&!M.picks[n])return n;return 0}function Hp(n){return M.skills[n]&&M.skills[n].lv||1}var El=oe("log");function Te(n,e="#fff"){if(_.fast){_.log.push(n),_.log.length>200&&_.log.shift();return}let t=document.createElement("div");for(t.textContent=n,t.style.color=e,El.appendChild(t);El.children.length>7;)El.removeChild(El.firstChild);t._t=performance.now()}var As=new Ot;We.add(As);var $a=null,Oh=null,Ms={},bl=null,Gp=null,Vp=null,Sh=null,Wp=1,Nl=null,mm=new Oe(new Pa(.4,1,4,8),new je({color:4881104}));mm.position.y=.9;As.add(mm);var co=new Ot;We.add(co);var Jr=new Ot;co.add(Jr);var Fh=new je({color:14540253,emissive:2236962}),M_=new Oe(new qt(.09,1.25,.03),Fh);M_.position.y=.78;Jr.add(M_);var gm=new Oe(new Di(.064,.22,4),Fh);gm.position.y=1.51;gm.scale.z=.35;Jr.add(gm);{let n=new Oe(new qt(.4,.07,.1),new je({color:13146682}));n.position.y=.15,Jr.add(n);let e=new Oe(new Yt(.035,.035,.28,6),new je({color:4860436}));Jr.add(e)}var so=new Ot;co.add(so);var Nx=new je({color:6964260}),Xp=new je({color:8048895,emissive:2771594});{let n=new Oe(new Yt(.035,.045,1.7,6),Nx);n.position.y=.45,so.add(n);let e=new Oe(new Na(.13,.03,5,10),Nx);e.position.y=1.35,so.add(e);let t=new Oe(new cs(.11,0),Xp);t.position.y=1.35,so.add(t)}var ro=new Ot;co.add(ro);var Th=new je({color:10514490});{let n=new Oe(new Na(.55,.035,5,18,Math.PI),Th);n.position.y=-.35,ro.add(n);let e=new Oe(new qt(1.1,.012,.012),new zt({color:15658734}));e.position.y=-.35,ro.add(e),ro.rotation.y=Math.PI/2}var b_=new Oe(new Yt(.42,.42,.08,12).rotateX(Math.PI/2),new je({color:9067050}));b_.visible=!1;We.add(b_);var qr=new Oe(new ui(.62,.95),new je({color:3836490,side:_n}));qr.visible=!1;We.add(qr);function ar(){let n=qh(),e=M.cls||"knight";Jr.visible=e==="knight",so.visible=e==="mage",ro.visible=e==="archer",e==="knight"&&(Fh.color.set(n.color),Fh.emissive.set(n.rare?8415760:rr()>=4?2767466:1710618),Jr.scale.set(1.25*(n.wid||1),1.25*(n.len||1),1.25)),e==="mage"&&(Xp.color.set(n.color),Xp.emissive.set(n.rare?8415760:rr()>=4?4860554:1714762),so.scale.setScalar(1+n.tier*.06)),e==="archer"&&(Th.color.set(n.color),Th.emissive&&Th.emissive.set(n.rare?8415760:0),ro.scale.setScalar(1+n.tier*.06)),qr.visible=!!M.eq.cloak,M.eq.cloak&&qr.material.color.set(we[M.eq.cloak.id].color),Nl&&Nl.color.set(M.eq.armor?we[M.eq.armor.id].color:Jt().color),oe("face").style.background=`radial-gradient(circle at 40% 35%,${Jt().color},#1a1a2a)`}function NT(){oe("loadT").textContent="\u8F09\u5165\u89D2\u8272\u6A21\u578B\u2026",new rh().load("./robot.glb",n=>{Sh=n,$a=n.scene;let e=new Ln().setFromObject($a);Wp=1.9/(e.max.y-e.min.y||1),$a.scale.setScalar(Wp),$a.traverse(i=>{i.isMesh&&(i.frustumCulled=!1,i.material&&i.material.name==="Main"&&(Nl||(Nl=i.material.clone()),i.material=Nl)),i.isBone&&i.name==="Palm2R"&&(Gp=i),i.isBone&&i.name==="Palm2L"&&(Vp=i)}),As.remove(mm),As.add($a),Oh=new Fa($a);for(let i of n.animations)Ms[i.name]=Oh.clipAction(i);for(let i of["Punch","Death","Jump"])Ms[i]&&(Ms[i].setLoop(dl),Ms[i].clampWhenFinished=!0);Ms.Punch&&(Ms.Punch.timeScale=1.8),Rs("Idle"),ar(),oe("loadT").textContent="\u5B8C\u6210",window.__robotOk=!0},void 0,n=>{console.warn("robot load failed",n&&n.message),oe("loadT").textContent="\u6A21\u578B\u8F09\u5165\u5931\u6557\uFF0C\u6539\u7528\u7C21\u6613\u5916\u89C0",window.__robotOk=!1})}function Rs(n,e=.12,t=!1){let i=Ms[n];i&&(bl===i&&!t||(i.reset(),i.setEffectiveWeight(1),i.play(),bl&&bl!==i&&bl.crossFadeTo(i,e,!1),bl=i))}function S_(n,e,t){if(!Sh){let o=new Ot,c=new Oe(new Pa(.4*n,n,4,8),new je({color:e}));return c.position.y=n,o.add(c),We.add(o),{model:o,play(){},mixer:null}}let i=sh(Sh.scene);i.scale.setScalar(Wp*n),i.traverse(o=>{o.isMesh&&(o.frustumCulled=!1,o.material=o.material.clone(),o.material.name==="Main"&&o.material.color.set(e),t&&o.material.emissive&&o.material.emissive.set(t))}),We.add(i);let s=new Fa(i),r={};for(let o of Sh.animations)r[o.name]=s.clipAction(o);for(let o of["Punch","Death","Jump"])r[o]&&(r[o].setLoop(dl),r[o].clampWhenFinished=!0);let a={model:i,mixer:s,acts:r,cur:null};return a.play=(o,c)=>{let l=r[o];!l||a.cur===l&&!c||(l.reset().play(),a.cur&&a.cur!==l&&a.cur.crossFadeTo(l,.15,!1),a.cur=l)},a}var DT=[],UT={id:"mage",name:"\u9B54\u6CD5\u5E97",x:0,z:0},$p=70,_p=oo.map((n,e)=>{let t=new It(TT(e),new je({vertexColors:!0}),$p);t.frustumCulled=!1;for(let i=0;i<$p;i++)t.setColorAt(i,new me(1,1,1));return t.count=0,We.add(t),t}),Dl=new It(new cs(.16,0),new zt({color:16722458}),160);Dl.frustumCulled=!1;We.add(Dl);var OT=Vi.tint.map(n=>new me(n[0],n[1],n[2]));function FT(n){let e=0;for(let t of _.mobs)t.alive&&t.elite&&t.sp.zone===n&&e++;return e}function xm(n,e){let t=oo[n.type],i={sp:n,type:n.type,T:t,name:t.name,lv:t.lv,ac:t.ac,x:n.x+Se(-2,2),z:n.z+Se(-2,2),hp:t.hp,maxhp:t.hp,r:t.r,scale:t.scale,alive:!0,dying:0,state:"idle",wanderT:Se(1,4),wx:n.x,wz:n.z,rot:Se(0,6),atkCd:1,wind:0,flash:0,bob:Se(0,6),aggro:t.aggro,y:0,xp:t.xp,dmgMul:1,stun:0,slow:0};return(e||!_.noElite&&n.type<6&&_.state!=="menu"&&Math.random()<Vi.chance&&FT(n.zone)<Vi.maxPerZone)&&(i.elite=!0,i.name=Vi.names[n.type],i.lv+=Vi.lv,i.maxhp=i.hp=t.hp*Vi.hp,i.ac+=2,i.scale*=Vi.scale,i.r*=1.45,i.dmgMul=Vi.dmg,i.xp=t.xp*Vi.xp,_.fast||Te(`\u3010\u7A00\u6709\u3011${i.name} \u51FA\u73FE\u5728${i_[n.zone]||"\u9644\u8FD1"}\uFF01`,"#ffb84a")),n.mob=i,_.mobs.push(i),i}function BT(){let n=S_(2.6,12068890,3803136),e={boss:!0,type:"boss",T:Jn,name:Jn.name,lv:Jn.lv,ac:Jn.ac,x:Ys.x,z:Ys.z,hp:Jn.hp,maxhp:Jn.hp,r:Jn.r,scale:1,alive:!0,dying:0,state:"idle",wanderT:3,wx:Ys.x,wz:Ys.z,rot:0,atkCd:1.5,wind:0,flash:0,slamCd:6,slamT:0,aggro:!0,sp:{x:Ys.x,z:Ys.z,zone:1},o:n,y:0,xp:Jn.xp,dmgMul:1,stun:0,slow:0};return n.model.position.set(e.x,0,e.z),n.play("Idle"),_.mobs.push(e),_.boss=e,Te(`\u3010\u516C\u544A\u3011${Jn.name} \u5728\u5730\u5716\u4E2D\u592E\u7684\u5DE8\u50CF\u738B\u5EA7\u51FA\u73FE\u4E86\uFF01`,"#ff9a6a"),e}function Kh(n){return Math.hypot(n.x-d.x,n.z-d.z)-n.r}function zT(n){d.atkT=fm(),d.swingT=0,d.swingHit=!1,d.swingTarget=n,d.lastAct=_.t,d.face=Math.atan2(n.x-d.x,n.z-d.z),Rs("Punch",.05,!0),_t(M.cls==="mage"?"cast":M.cls==="archer"?"bow":"swing",.6)}function kT(){let n=d.swingTarget;if(!n||!n.alive)return;let e=Jt();if(Kh(n)>e.range+1.2)return;let t=Math.random()<=__(n),i=0,s=!1;if(t){let[,r]=nc();i=v_(),s=Math.random()<Yh(),s&&(i=Math.round(r*1.5)),i=Math.max(1,Math.round(i*(1+gi("dmg")))-x_(n))}e.ranged?HT(n,M.cls==="mage"?"magic":"arrow",()=>Dx(n,t,i,s)):Dx(n,t,i,s)}function Dx(n,e,t,i){if(n.alive){if(!e){_.fast||Vn(n.x,(n.T.h||1.2)*(n.elite?1.5:1)+.4,n.z,"MISS","ms",.9),_t("miss"),T_(n);return}ao(n,t,i)}}function HT(n,e,t){let s={m:n,kind:e,onHit:t,x:d.x+Math.sin(d.face)*.5,y:1.15,z:d.z+Math.cos(d.face)*.5,spd:e==="arrow"?26:18};_.proj.push(s)}function GT(n){for(let e=_.proj.length-1;e>=0;e--){let t=_.proj[e],i=t.m;if(!i.alive){_.proj.splice(e,1);continue}let s=(i.T.h||1)*.55*(i.boss?1:i.scale),r=i.x-t.x,a=s-t.y,o=i.z-t.z,c=Math.hypot(r,a,o),l=t.spd*n;if(c<=l+.2){_.proj.splice(e,1),t.onHit();continue}t.x+=r/c*l,t.y+=a/c*l,t.z+=o/c*l,t.yaw=Math.atan2(r,o),!_.fast&&t.kind==="magic"&&ec(t.x,t.y,t.z,Se(-.3,.3),Se(-.3,.3),Se(-.3,.3),.25,.32,"#9a7aff",0,2,.8)}}function T_(n){n.alive&&n.state!=="return"&&(n.state="chase",n.provoked=!0)}function ao(n,e,t,i,s){if(!n.alive)return;n.hp-=e,n.flash=.1,n.static||T_(n);let r=(n.T.h||1.2)*(n.elite?1.5:1);if(s){!_.fast&&Math.abs(n.x-d.x)<35&&Math.abs(n.z-d.z)<30&&Vn(n.x,r+.3,n.z,String(e),i||"",.8),n.hp<=0&&Ux(n);return}if(_.fast||(Vn(n.x,r+.3,n.z,String(e),t?"cr":i||"",t?1.1:.95),on(n.x,r*.55,n.z,t?10:5,t?6:4,t?"#fff2a0":"#ffd0a0",.3,.25,12)),_t("hit",.7),t?(_.hitstop=.05,_.shake=Math.max(_.shake,.15)):_.hitstop=Math.max(_.hitstop,.025),!n.boss&&!n.elite&&!n.static&&!Jt().ranged){let a=n.x-d.x,o=n.z-d.z,c=Math.hypot(a,o)||1;n.x+=a/c*.12,n.z+=o/c*.12}n.hp<=0&&Ux(n)}function Sl(n,e){let t=Ax[n]||Ax[7],i=Math.random(),s=i<t[0]?1:i<t[0]+t[1]?2:3;if(e&&(s=Math.min(3,s+1)),Math.random()<.3){let a=Math.random()<.6?M.cls||"knight":["knight","mage","archer"][Math.random()*3|0];return Object.keys(we).find(o=>we[o].cls===a&&we[o].tier===s)}let r=mT[s-1];return r[Math.random()*r.length|0]}function Ux(n){if(n.static){n.alive=!1,n.dying=.001,n.hp=0,n.dead=!0,_.mobsDirty=!0,d.target===n&&(d.target=null),Iw(n.ai);return}if(n.hero){n.alive=!1,n.dying=.001,n.hp=0,d.target===n&&(d.target=null),d.swingTarget===n&&(d.swingTarget=null);let e=M.ai[n.ai];e.hero=null,e.heroT=90,n.o&&n.o.play("Death",!0),Kn(n.x,n.z,"gold",30+n.lv*8),Te(`\u4F60\u64CA\u5012\u4E86\u73A9\u5BB6 ${n.name}\uFF08PK\uFF09`,"#ff9a6a"),_.statLog&&_.statLog.push({pk:n.ai,t:_.t});return}if(VT(n),n.guard){let e=n.guard;e.gDead=!0,e.gT=150,Te(`${An(e)} \u7684\u5B88\u8B77\u8005\u5012\u4E0B\u4E86\uFF01${Vh(e)?"\u7AD9\u5230\u5DE2\u7A74\u4E2D\u592E\u63D2\u65D7\u5C31\u80FD\u4F54\u9818":"\uFF08\u8981\u548C\u4F60\u7684\u9818\u5730\u76F8\u9130\u624D\u80FD\u63D2\u65D7\uFF09"}`,"#9affb0"),!_.fast&&Vh(e)&&cn("\u5B88\u8B77\u8005\u5012\u4E0B\uFF01<small>\u7AD9\u5728\u5DE2\u7A74\u4E2D\u592E\u6309\u300C\u63D2\u65D7\u4F54\u9818\u300D</small>",2.2),e.ring<=3&&Math.random()<.12&&(M.cons.reloc=(M.cons.reloc||0)+1,Te("\u7A00\u6709\u6389\u843D\uFF1A\u9077\u57CE\u5377\u8EF8\uFF01","#c8a0ff"))}n.def&&n.def.defs&&n.def.defs.every(e=>!e.alive||e.static)&&(n.def.defDead=!0),!n.aiSol&&!n.wave&&Math.random()<(n.elite?1:.3)?Yl(vT[n.sp.zone]||"wood",n.elite?4:1+(Math.random()<.3?1:0),_.fast):n.aiSol&&Math.random()<.4&&Yl("iron",1,_.fast)}function VT(n){n.alive=!1,n.dying=.001,n.hp=0,M.kills++,d.target===n&&(d.target=null),d.swingTarget===n&&(d.swingTarget=null);let e=Math.round(n.xp*(1+q_("xp")));WT(e),Te(`\u64CA\u5012 ${n.name}\uFF0C\u7372\u5F97 ${e} \u7D93\u9A57`,n.elite?"#ffb84a":"#c8f0ff");let t=n.T;if(n.boss){n.o.play("Death",!0),_t("boom"),_.shake=.8,Kt(n.x,n.z,1,12,1,"#ffcc4a");for(let s=0;s<10;s++)Kn(n.x+Se(-3,3),n.z+Se(-3,3),"gold",Math.round(Se(40,90)));let i={knight:"moon",mage:"mstaff",archer:"mbow"}[M.cls||"knight"];Math.random()<.6?Kn(n.x,n.z,i):Kn(n.x,n.z,Object.keys(we).find(s=>we[s].cls===M.cls&&we[s].tier===3)),Kn(n.x+1,n.z,Sl(2,!0)),Math.random()<.5&&Kn(n.x-1,n.z+1,Sl(2,!0)),Kn(n.x-1,n.z,"orange",0,5),Te(`\u3010\u516C\u544A\u3011${Jn.name} \u88AB\u64CA\u5012\u4E86\uFF01`,"#ffcc4a"),_.bossT=Jn.respawn}else{let i=n.elite?Vi.gold:1;(Math.random()<.85||n.elite)&&Kn(n.x,n.z,"gold",Math.round(Se(t.gold[0],t.gold[1])*i)),Math.random()<t.pot[1]*(n.elite?4:1)&&Kn(n.x+Se(-.6,.6),n.z+Se(-.6,.6),t.pot[0],0,n.elite?3:1),n.elite?(M.eliteKills++,Kn(n.x+Se(-.8,.8),n.z+Se(-.8,.8),Sl(n.sp.zone,!0)),Math.random()<.4&&Kn(n.x+Se(-.8,.8),n.z+Se(-.8,.8),Sl(n.sp.zone,!1)),_.fast||(cn(`\u64CA\u5012 ${n.name}\uFF01`,1.6),Kt(n.x,n.z,.5,4,.6,"#ffb84a"))):Math.random()<t.gp&&Kn(n.x+Se(-.6,.6),n.z+Se(-.6,.6),Sl(n.sp.zone,!1)),_.fast||on(n.x,.5,n.z,10,3,"#d8c8a0",.6,.4,6,.3)}}function WT(n){M.exp+=n;let e=!1,t=Ki();for(;M.exp>=Vl(M.lv);)M.exp-=Vl(M.lv),M.lv++,e=!0;if(e){d.maxhp=Cs(),d.maxmp=cr(),d.hp=d.maxhp,d.mp=d.maxmp;let i=Ki(),s=i&&i!==t;_.fast||(Es(d.x,d.z,1.3,7,1.2,"#ffc21a",!1,.55),Kt(d.x,d.z,.5,4,.8,"#ffe27a"),on(d.x,1,d.z,40,5,"#ffe27a",1,.35,-2,.8),cn(s?`\u7B49\u7D1A\u63D0\u5347\uFF01Lv ${M.lv}<small>\u53EF\u4EE5\u5B78\u7FD2\u65B0\u6280\u80FD\u4E86\uFF01\u5230\u57FA\u5730\u7684\u300C\u9B54\u6CD5\u5E97\u300D\u4E09\u9078\u4E00</small>`:`\u7B49\u7D1A\u63D0\u5347\uFF01Lv ${M.lv}<small>\u751F\u547D ${d.maxhp}\u30FB\u9B54\u529B ${d.maxmp}\u30FB\u547D\u4E2D\u63D0\u5347</small>`,s?3.2:2)),Te(`\u7B49\u7D1A\u63D0\u5347\u5230 ${M.lv}\uFF01`,"#ffe27a"),s&&Te(`\u2605 Lv${i} \u6280\u80FD\u53EF\u4EE5\u5B78\u7FD2\u4E86\uFF1A\u5230\u57FA\u5730\u7684\u9B54\u6CD5\u5E97\u5B78\u7FD2\uFF08\u9084\u6C92\u84CB\u5C31\u5148\u84CB\u9B54\u6CD5\u5E97\uFF09`,"#d8a0ff"),_t("lvl"),wt(),_.statLog&&_.statLog.push({lv:M.lv,t:_.t})}}function Bh(n,e=1){if(d.dead||_.god)return;if(Math.random()>LT(n)){_.fast||Vn(d.x,2.3,d.z,"MISS","ms",.8);return}let t=n.T.dmg[0]+Math.floor(Math.random()*(n.T.dmg[1]-n.T.dmg[0]+1));t=Math.max(1,Math.round(t*n.dmgMul*e*pm())),d.hp-=t,d.lastHurt=_.t,_.fast||(Vn(d.x,2.3,d.z,"-"+t,"pl",.9),oe("vig").style.opacity=Zt(t/d.maxhp*4,.2,.8),wh=.25),_t("hurt",.5),_.shake=Math.max(_.shake,Math.min(.25,t/d.maxhp*1.5)),d.hp<=0&&(d.hp=0,XT(n))}var wh=0;function XT(n){d.dead=!0,d.target=null,d.dest=null,d.pick=null,_.state="dead",M.deaths++,_.auto&&ln(!1,!0);let e=Math.min(M.exp,Math.floor(Vl(M.lv)*.1));M.exp-=e,_.lastLoss=e,Rs("Death",.1,!0),_t("die"),Te(`\u4F60\u88AB ${n.name} \u64CA\u5012\u4E86\uFF0C\u5931\u53BB ${e} \u7D93\u9A57`,"#ff8a8a"),wt(),_.statLog&&_.statLog.push({death:!0,lv:M.lv,t:_.t,by:n.name}),_.fast||setTimeout(()=>{_.state==="dead"&&(oe("deadTxt").innerHTML=`\u88AB <b>${n.name}</b> \u64CA\u5012<br>\u5931\u53BB ${e} \u7D93\u9A57\uFF08\u76EE\u524D ${$l()}%\uFF09`,xi("pDead"))},1400)}function _m(){d.dead=!1;{let n=na();d.x=n.x,d.z=n.z}d.buffs={},d.maxhp=Cs(),d.hp=Math.round(d.maxhp*.7),d.mp=d.maxmp,d.target=d.dest=d.pick=d.npc=null,_.state="play",ti(),Rs("Idle",.1,!0),Jl=!0;for(let n of _.mobs)n.alive&&n.state==="chase"&&(n.state="return")}var $l=()=>(M.exp/Vl(M.lv)*100).toFixed(1);function vm(n){if(_.state!=="play"||d.dead)return!1;if(typeof n=="string")return mn[n]?Yr(n):Yi(n);if(n<4){let e=M.picks[On[n]];return e?Yr(e):(_.fast||ft(M.lv>=On[n]?`\u5230\u57FA\u5730\u7684\u9B54\u6CD5\u5E97\u5B78\u7FD2 Lv${On[n]} \u6280\u80FD`:`Lv${On[n]} \u89E3\u9396\u6280\u80FD`),!1)}return Yi(im[n-4])}function lh(n,e){let t=M.skills[n];if(!(!t||t.lv>=10)){for(t.xp+=e;t.lv<10&&t.xp>=Wl(t.lv);)t.xp-=Wl(t.lv),t.lv++,Te(`${mn[n].name} \u719F\u7DF4\u5EA6\u63D0\u5347\uFF01Lv ${t.lv}`,"#d8a0ff"),_.fast||ft(`${mn[n].name} Lv ${t.lv}`),_t("lvl",.5),_.statLog&&_.statLog.push({sk:n,lv:t.lv,t:_.t});t.lv>=10&&(t.xp=0)}}function vp(n,e,t){let i=v_(),s=Math.random()<Yh();s&&(i=Math.round(nc()[1]*1.5)),i=Math.max(1,Math.round(i*e.mult*t)-x_(n)),ao(n,i,s,"sk"),e.stun&&n.alive&&!n.boss&&(n.stun=e.stun),e.slow&&n.alive&&(n.slow=e.slow)}function yp(n,e,t,i){if(_.fast)return;let s=n.fx;switch(n.vis){case"slash":Kt(e,t,.3,1.8,.3,s),on(e,1,t,16,6,s,.4,.35,8);break;case"spin":Kt(d.x,d.z,.5,i*1.15,.4,s),dp(d.x,d.z,i,.3,s,.3),on(d.x,1,d.z,30,7,s,.5,.35,4,.2);break;case"quake":Kt(d.x,d.z,.5,i*1.2,.45,s),dp(d.x,d.z,i,.35,"#b07a40",.35),on(d.x,.3,d.z,40,7,"#c8a070",.7,.5,8,.4),pp(d.x,d.z,i*.5);break;case"pillar":Es(e,t,1,8,.6,s,!0,.8),Kt(e,t,.3,2.5,.4,s),on(e,1,t,30,7,s,.5,.35,4);break;case"boom":case"boom1":Px(e,1,t,.3,i||1.6,.45,s),pp(e,t,(i||1.5)*.6),on(e,1,t,40,8,s,.6,.45,6,.6);break;case"zap":for(let r=0;r<4;r++)Es(e+Se(-i*.6,i*.6),t+Se(-i*.6,i*.6),.25,9,.35,s,!0,.9);Kt(e,t,.5,i,.35,s);break;case"zap1":Es(e,t,.45,10,.4,s,!0,.95),on(e,1,t,24,6,s,.4,.3,4);break;case"ice":Kt(e,t,.5,i,.45,s),dp(e,t,i,.5,s,.4),on(e,.5,t,30,5,"#ffffff",.6,.3,6,.5);break;case"meteor":Es(e,t,i*.4,12,.5,s,!0,.7),Px(e,.5,t,.5,i*1.1,.6,s),pp(e,t,i*.7),on(e,.5,t,60,10,s,.8,.5,8,.5),_.shake=Math.max(_.shake,.4);break;case"shot":on(e,1,t,18,7,s,.4,.3,6),Kt(e,t,.3,1.5,.3,s);break;case"arrows":for(let r=0;r<10;r++)ec(e+Se(-i,i)*.7,6+Se(0,2),t+Se(-i,i)*.7,0,-22,0,.3,.3,s,0,1,1);Kt(e,t,.5,i,.4,s),on(e,.3,t,20,5,s,.5,.3,6,.3);break;default:Kt(e,t,.3,2,.4,s)}}function Yr(n){let e=mn[n];if(!e||!M.skills[n]||(d.cds[n]||0)>0)return!1;if(d.mp<e.mp)return!_.fast&&!_.auto&&ft("\u9B54\u529B\u4E0D\u8DB3"),!1;let t=Hp(n),i=Jt(),s=Cl(t)*(1+gi("dmg"));if(e.t==="single"||e.t==="aoe"&&e.at==="target"){let r=d.target;if(!r||!r.alive)return!_.fast&&!_.auto&&ft("\u8ACB\u5148\u9078\u64C7\u76EE\u6A19"),!1;let a=e.range||(i.ranged?i.range:2);if(Kh(r)>a)return d.queued=n,!1;if(d.mp-=e.mp,d.cds[n]=e.cd,d.face=Math.atan2(r.x-d.x,r.z-d.z),Rs("Punch",.05,!0),d.swingT=0,d.swingHit=!0,d.atkT=Math.max(d.atkT,.45),d.lastAct=_.t,e.dash){let o=r.x-d.x,c=r.z-d.z,l=Math.hypot(o,c)||1,u=Math.max(0,l-r.r-.8);if(!_.fast)for(let h=0;h<12;h++)ec(d.x+o/l*u*h/12,.8,d.z+c/l*u*h/12,0,1,0,.4,.4,e.fx,0,1,.7);d.x+=o/l*u,d.z+=c/l*u,_t("dash")}if(e.t==="single")yp(e,r.x,r.z),vp(r,e,s);else{let o=r.x,c=r.z;yp(e,o,c,e.r);for(let l of _.mobs)l.alive&&Math.hypot(l.x-o,l.z-c)<e.r+l.r&&vp(l,e,s);_t(e.vis==="zap"?"zap":"boom",.6)}return _.hitstop=.06,_.shake=Math.max(_.shake,.2),lh(n,1),!0}if(e.t==="aoe"){d.mp-=e.mp,d.cds[n]=e.cd,Rs("Jump",.05,!0),d.lockT=.35,d.lastAct=_.t,yp(e,d.x,d.z,e.r);for(let r of _.mobs)r.alive&&Math.hypot(r.x-d.x,r.z-d.z)<e.r+r.r&&vp(r,e,s);return _.shake=Math.max(_.shake,.35),_t("boom",.6),lh(n,1),!0}if(e.t==="heal"){if(d.hp>=d.maxhp)return!1;d.mp-=e.mp,d.cds[n]=e.cd;let r=Math.round((e.base+M.lv*e.per)*Cl(t));return d.hp=Math.min(d.maxhp,d.hp+r),_.fast||(Vn(d.x,2.4,d.z,"+"+r,"hl",1),on(d.x,1,d.z,24,2.5,e.fx,.9,.35,-3,1),Kt(d.x,d.z,.3,1.8,.5,e.fx)),_t("heal"),lh(n,1),!0}if(e.t==="buff")return d.mp-=e.mp,d.cds[n]=e.cd,d.buffs[e.buff]={t:Up(t),v:s_(t),id:n,max:Up(t)},_.fast||(Kt(d.x,d.z,.3,2.2,.5,e.fx),on(d.x,1,d.z,20,3,e.fx,.7,.3,-2,1)),_t("heal"),Te(`${e.name}\uFF1A${nm(e,t)}`,e.fx),lh(n,4),!0}function $T(){let n=na();return Math.hypot(d.x-n.x,d.z-n.z)<10}function Yi(n,e){let t=we[n];if(!t||!(M.cons[n]>0))return!_.fast&&!e&&ft(`\u6C92\u6709${t?t.name:"\u9053\u5177"}\u4E86`),!1;if(t.kind==="pot"||t.kind==="mp")return d.potCd>0||t.kind==="pot"&&d.hp>=d.maxhp||t.kind==="mp"&&d.mp>=d.maxmp?!1:(M.cons[n]--,d.potCd=1,t.kind==="pot"?(d.hp=Math.min(d.maxhp,d.hp+t.heal),_.fast||Vn(d.x,2.4,d.z,"+"+t.heal,"hl",.9)):(d.mp=Math.min(d.maxmp,d.mp+t.mp),_.fast||Vn(d.x,2.4,d.z,"+"+t.mp,"mpn",.9)),_.fast||on(d.x,1,d.z,12,2,t.color,.6,.3,-3,1),_t("drink"),!0);if(t.kind==="scroll")return d.homeT>0||$T()?!1:(M.cons.home--,d.homeT=1,d.target=d.dest=d.pick=null,_.fast||Es(d.x,d.z,1,5,1,"#f0e0a0",!1,.5),Te("\u4F7F\u7528\u56DE\u5BB6\u6372\u8EF8\u2026","#f0e0a0"),!0)}function ln(n,e){if(n&&(d.dead||_.state!=="play"))return!1;if(n&&lm(d.x,d.z))return _.fast||ft("\u5148\u8D70\u5230\u72E9\u7375\u5340\uFF0C\u518D\u958B\u555F\u639B\u6A5F"),!1;_.auto=n,n?(_.autoX=d.x,_.autoZ=d.z,_.autoZone=o_(d.x,d.z),_.autoBan=null,_.autoTgtT=_.t,e||Te(`\u958B\u555F\u639B\u6A5F\uFF1A\u53EA\u6253\u9644\u8FD1\uFF08${Qe[_.autoZone]?An(Qe[_.autoZone]):"\u9019\u4E00\u5E36"}\uFF09\uFF0C\u8840\u91CF < 55% \u81EA\u52D5\u559D\u6C34\uFF0C\u7D05\u6C34\u7528\u5B8C\u81EA\u52D5\u56DE\u57FA\u5730`,"#9affb0")):e||Te("\u639B\u6A5F\u95DC\u9589","#ffd0a0");let t=oe("bAuto");return t&&t.classList.toggle("on",n),!0}function qT(){if(!_.auto||d.dead||d.homeT>0||_.state!=="play")return;let n=d.hp/d.maxhp,e=(M.cons.red||0)+(M.cons.orange||0),t=Object.keys(M.skills).map(r=>mn[r]);if(n<.55){let r=t.find(a=>a.t==="heal"&&(d.cds[a.id]||0)<=0&&d.mp>=a.mp);r&&Yr(r.id)||Yi(M.cons.orange>0&&d.maxhp-d.hp>60||!(M.cons.red>0)?"orange":"red",!0)}if(d.mp/d.maxmp<.3&&Yi("blue",!0),e===0&&n<.45||n<.18){if(ln(!1,!0),Te(e===0?"\u639B\u6A5F\u505C\u6B62\uFF1A\u7D05\u8272\u85E5\u6C34\u7528\u5B8C\uFF0C\u56DE\u57FA\u5730\u88DC\u7D66":"\u639B\u6A5F\u505C\u6B62\uFF1A\u8840\u91CF\u904E\u4F4E\uFF0C\u7DCA\u6025\u56DE\u57FA\u5730","#ff9a7a"),!Yi("home",!0)){d.target=null;let r=na();d.dest=new F(r.x,0,r.z)}_.autoStops=(_.autoStops||0)+1;return}if(!lm(d.x,d.z))for(let r of t)r.t==="buff"&&gi(r.buff)<=0&&d.mp>=r.mp+4&&Yr(r.id);if(d.target&&d.target.alive&&_.t-d.lastAct>8&&_.t-(_.autoTgtT||0)>8&&(_.autoBan=d.target,d.target=null,_.autoTgtT=_.t),d.target&&d.target.alive){let r=d.target;if(d.mp>d.maxmp*.3||d.mp>30){let a=_.mobs.filter(f=>f.alive&&Math.hypot(f.x-r.x,f.z-r.z)<3.5).length,o=_.mobs.filter(f=>f.alive&&Math.hypot(f.x-d.x,f.z-d.z)<4).length,c=t.filter(f=>(f.t==="single"||f.t==="aoe")&&(d.cds[f.id]||0)<=0&&d.mp>=f.mp).sort((f,p)=>p.tier-f.tier),l=c.find(f=>f.t==="aoe"&&((f.at==="self"?o:a)>=2||r.elite)),u=c.find(f=>f.t==="single"),h=l||u||c.find(f=>f.t==="aoe"&&f.at==="target");h&&Kh(r)<=(h.range||(Jt().ranged?Jt().range:2.2))&&Yr(h.id)}return}let i=null,s=1e9;for(let r of _.mobs){if(!r.alive||r.boss||r.static||r===_.autoBan||(r.hero||r.aiSol)&&r.state!=="chase")continue;let a=Math.hypot(r.x-d.x,r.z-d.z);if(r.state==="chase"&&a<9){a-100<s&&(s=a-100,i=r);continue}r.state!=="return"&&(Math.hypot(r.x-_.autoX,r.z-_.autoZ)>26||_.autoZone>=0&&o_(r.x,r.z)!==_.autoZone||_.autoMaxLv&&r.lv>_.autoMaxLv||a<s&&(s=a,i=r))}if(i){d.target!==i&&(_.autoTgtT=_.t),d.target=i,d.dest=null,d.pick=null,d.npc=null;return}Math.hypot(d.x-_.autoX,d.z-_.autoZ)>5&&!d.dest&&(d.dest=new F(_.autoX+Se(-3,3),0,_.autoZ+Se(-3,3)))}var w_=120,Kr=60,YT=pi([xe(ei,16762938,0,.04,0,.18,.05,.18),xe(ei,16767066,.1,.1,.05,.16,.05,.16),xe(ei,15773728,-.06,.15,-.05,.15,.05,.15)]),Ul=new It(YT,new je({vertexColors:!0,emissive:3811328}),w_);Ul.frustumCulled=!1;We.add(Ul);var KT=pi([xe(xt,16777215,0,.18,0,.5,.32,.36),xe(xt,14540253,0,.37,0,.52,.06,.38)]),Gr=new It(KT,new je({vertexColors:!0}),Kr);Gr.frustumCulled=!1;for(let n=0;n<Kr;n++)Gr.setColorAt(n,new me(1,1,1));We.add(Gr);var ZT=pi([xe(an,16777215,0,.2,0,.2,.22,.2),xe(ei,15658734,0,.45,0,.07,.12,.07)]),Vr=new It(ZT,new je({vertexColors:!0}),Kr);Vr.frustumCulled=!1;for(let n=0;n<Kr;n++)Vr.setColorAt(n,new me(1,1,1));We.add(Vr);var JT=oe("lblLayer"),qp=[];for(let n=0;n<24;n++){let e=document.createElement("div");e.className="lbl",JT.appendChild(e),e.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),lr(),e._drop&&Zh(e._drop)}),qp.push(e)}function Kn(n,e,t,i=0,s=1){if(!t)return null;let r={id:t,val:i,n:s,x:n,z:e,y:.1,t:0,vy:4,vx:Se(-1.5,1.5),vz:Se(-1.5,1.5),own:!0};return _.drops.push(r),_.drops.length>100&&_.drops.shift(),t!=="gold"&&!_.fast&&(_t("drop"),we[t].slot&&Te(`${we[t].name} \u6389\u5728\u5730\u4E0A`,we[t].tier>=3||we[t].rare?"#ffb84a":"#ffe9a0")),r}function E_(n){return n.id==="gold"?`\u91D1\u5E63 ${n.val}`:we[n.id].name+(n.n>1?` \xD7${n.n}`:"")}var jr=24;function jT(n){return n.id==="gold"||!we[n.id].slot||M.bag.length<jr}function ym(n){let e=_.drops.indexOf(n);if(!(e<0)){if(n.id==="gold")M.gold+=n.val,Te(`\u64BF\u53D6 \u91D1\u5E63 ${n.val}`,"#ffd84a"),_t("coin");else{let t=we[n.id];if(t.slot){if(M.bag.length>=jr){!_.fast&&!n.fullWarn&&(ft("\u80CC\u5305\u5DF2\u6EFF"),n.fullWarn=!0),n.own=!1,d.pick=null;return}M.bag.push({id:n.id,enh:0}),Te(`\u64BF\u53D6 ${t.name}`,t.rare||t.tier>=3?"#fff09a":"#ffe9a0"),_t("drop"),(t.rare||t.tier>=3)&&!_.fast&&cn(`\u7372\u5F97 ${t.name}\uFF01`,2)}else M.cons[n.id]=(M.cons[n.id]||0)+n.n,Te(`\u64BF\u53D6 ${E_(n)}`,"#ffe9a0"),_t("coin")}_.drops.splice(e,1),d.pick===n&&(d.pick=null),Gt==="pInv"&&rc()}}function QT(n){for(let e=_.drops.length-1;e>=0;e--){let t=_.drops[e];t.t+=n;let i=d.x-t.x,s=d.z-t.z,r=Math.hypot(i,s);if(!d.dead&&d.homeT<=0&&jT(t)&&(t.own&&t.t>.45&&r<14||r<1.3)){if(r<.7){ym(t);continue}let a=Math.min(r,(8+t.t*10)*n);t.x+=i/r*a,t.z+=s/r*a,t.y=.1+Math.min(1,r*.15),t.vy=0;continue}(t.vy!==0||t.y>.1)&&(t.vy-=18*n,t.x+=t.vx*n,t.z+=t.vz*n,t.y+=t.vy*n,t.y<=.1&&(t.y=.1,t.vy=Math.abs(t.vy)>2?-t.vy*.3:0,t.vx*=.5,t.vz*=.5)),t.t>180&&_.drops.splice(e,1)}}function Zh(n){d.dead||_.state!=="play"||(d.pick=n,d.target=null,d.dest=null,d.npc=null)}function ew(){let n=null,e=8;for(let t of _.drops){let i=Math.hypot(t.x-d.x,t.z-d.z);i<e&&(e=i,n=t)}return n&&Zh(n),n}var Qr="#4a8aff";_.units=[];_.tproj=[];var rt=[{n:"\u72C2\u98A8",c:"#e05050"},{n:"\u6708\u5F71",c:"#9a6aff"},{n:"\u9435\u8840",c:"#e0a030"},{n:"\u767D\u72D0",c:"#30c0b0"}];function Mm(n){return n==="p"?Qr:typeof n=="number"&&rt[n]?rt[n].c:null}var De={main:{name:"\u4E3B\u57FA\u5730",r:3.2,hp:[800,1600,3e3],cost:[{},{wood:80,stone:60,gold:300},{stone:150,iron:60,gold:1200}],desc:"\u514D\u8CBB\u3002\u8CC7\u6E90\u5009\u5EAB\u3001\u91CD\u751F\u9EDE\uFF1B\u7B49\u7D1A\u6C7A\u5B9A\u5176\u4ED6\u5EFA\u7BC9\u7684\u7B49\u7D1A\u4E0A\u9650\u3002\u88AB\u6253\u7206\uFF1D\u9019\u4E00\u665A\u9632\u5B88\u5931\u6557\u3002"},wall:{name:"\u570D\u6B04",r:.55,hp:[150,400,900],cost:[{wood:4},{stone:6},{iron:4}],desc:"\u4E00\u7247 4 \u516C\u5C3A\uFF0C\u53EF\u65CB\u8F49\u3002\u602A\u7269\u6703\u5148\u6253\u64CB\u8DEF\u7684\u570D\u6B04\u3002"},tower:{name:"\u9632\u79A6\u5854",r:1.2,hp:[260,600,1300],cost:[{wood:20,stone:10},{wood:30,stone:40,gold:200},{stone:60,iron:30,gold:800}],dmg:[9,15,26],range:11,desc:"\u81EA\u52D5\u5C04\u7BAD\u3002\u53EF\u6D3E\u5F13\u5175\u9032\u99D0\uFF08\u6BCF\u540D +60% \u50B7\u5BB3\uFF0C\u6700\u591A 2 \u540D\uFF09\u3002"},barracks:{name:"\u5175\u71DF",r:3,hp:[400,800,1500],cost:[{wood:40,stone:20,gold:100},{wood:60,stone:60,gold:400},{stone:100,iron:50,gold:1200}],cap:[3,5,7],desc:"\u8A13\u7DF4\u76FE\u5175 / \u5F13\u5175\uFF08Lv2 \u958B\u653E\u69CD\u5175\uFF1B\u9B54\u6CD5\u5E97 Lv2 \u958B\u653E\u6CD5\u5E2B\u5175\uFF1B\u98DF\u5802 Lv2 \u958B\u653E\u6CBB\u7642\u5175\uFF09\u3002\u58EB\u5175\u5F37\u5EA6\u770B\u5C0D\u61C9\u5EFA\u7BC9\u7B49\u7D1A\u3002\u6700\u591A\u5E36 3 \u540D\u96A8\u884C\uFF0C\u9663\u4EA1\u8981\u82B1\u6750\u6599\u91CD\u65B0\u8A13\u7DF4\u3002"},canteen:{name:"\u98DF\u5802",r:2.6,hp:[350,700,1300],cost:[{wood:30,stone:15,gold:120},{wood:50,stone:50,gold:500},{stone:80,iron:40,gold:1500}],regen:[1,2,3],xp:[.05,.1,.15],desc:"\u5E38\u99D0\u589E\u76CA\uFF1A\u6BCF\u79D2\u56DE\u8840\u3001\u6253\u602A\u7D93\u9A57\u52A0\u6210\u3002"},shop:{name:"\u5546\u5E97",r:2.4,hp:[300,600,1100],cost:[{wood:15},{wood:40,stone:20,gold:150},{stone:60,iron:20,gold:600}],desc:"\u85E5\u6C34\u3001\u56DE\u5BB6\u6372\u8EF8\u3001\u9077\u57CE\u5377\u8EF8\u3002Lv2 \u8D77\u8CE3\u6A59\u8272\u85E5\u6C34\u3002\u84CB\u597D\u624D\u80FD\u8CB7\u3002\u9644\u8FD1\u53EF\u4EE5\u8CE3\u88DD\u5099\u3002"},smith:{name:"\u6B66\u5668\u5E97",r:2.6,hp:[350,700,1300],cost:[{wood:30,stone:20,gold:150},{stone:60,iron:20,gold:600},{iron:60,crystal:10,gold:2e3}],desc:"\u6B66\u5668\u8207\u9632\u5177\uFF08\u7B49\u7D1A\u6C7A\u5B9A\u80FD\u8CB7\u5230\u7684\u968E\u7D1A\uFF09\u3001\u6B66\u5668\u5F37\u5316\uFF08\u6BCF\u7D1A\u4E0A\u9650 +3\uFF09\u3002"},magic:{name:"\u9B54\u6CD5\u5E97",r:2.6,hp:[350,700,1300],cost:[{wood:25,stone:15,gold:100},{stone:50,iron:15,gold:600},{iron:40,crystal:15,gold:2e3}],tiers:[[5,10],[5,10,20],[5,10,20,30]],desc:"\u5B78\u6280\u80FD\uFF08\u53D6\u4EE3 v3 \u7684\u9B54\u6CD5\u5E2B NPC\uFF09\u3002Lv1 \u53EF\u5B78 Lv5/10 \u6280\u80FD\uFF0CLv2 \u958B\u653E Lv20\uFF0CLv3 \u958B\u653E Lv30\u3002"}},tw=["main","shop","tower","wall","barracks","magic","canteen","smith"],Fn={shield:{name:"\u76FE\u5175",cost:{wood:10,stone:6,gold:50},hp:130,dmg:[3,6],range:1.7,atk:1.3,spd:4.2,ac:4,sc:"barracks",desc:"\u8840\u539A\u3001\u6E1B\u50B7\uFF0C\u64CB\u5728\u524D\u9762"},bow:{name:"\u5F13\u5175",cost:{wood:15,gold:60},hp:55,dmg:[4,8],range:9,atk:1.5,spd:4.2,sc:"barracks",desc:"\u9060\u7A0B\uFF1B\u53EF\u9032\u99D0\u9632\u79A6\u5854"},spear:{name:"\u69CD\u5175",cost:{wood:10,iron:4,gold:80},hp:95,dmg:[7,11],range:2.2,atk:1.4,spd:4.4,big:1.8,req:["barracks",2],sc:"barracks",desc:"\u5C0D\u5927\u578B\u602A / \u5C0F\u9996\u9818 / \u653B\u57CE\u76EE\u6A19 \xD71.8 \u50B7\u5BB3"},mage:{name:"\u6CD5\u5E2B\u5175",cost:{wood:10,iron:6,gold:120},hp:50,dmg:[6,10],range:8,atk:2.2,spd:4,aoe:2.5,req:["magic",2],sc:"magic",desc:"\u7BC4\u570D\u9B54\u6CD5\uFF08\u534A\u5F91 2.5\uFF09"},healer:{name:"\u6CBB\u7642\u5175",cost:{wood:10,stone:4,gold:100},hp:60,dmg:[0,0],heal:[8,12],range:8,atk:2,spd:4.2,req:["canteen",2],sc:"canteen",desc:"\u6CBB\u7642\u4F60\u548C\u9644\u8FD1\u7684\u58EB\u5175"}},nw=["shield","bow","spear","mage","healer"],zh=3;function Ol(n){let e=Fn[n].req;return!e||uo(e[0])>=e[1]}function A_(n){let e=Fn[n].req;return e?`\u9700\u8981${De[e[0]].name} Lv${e[1]}`:""}function kh(n){let e=Object.assign({},Fn[n].cost);return e.gold=Math.ceil((e.gold||0)/2),e}var ql=1200,Ai=900;function Mn(n){return Object.keys(n).filter(e=>n[e]).map(e=>`${e==="gold"?"\u91D1\u5E63":Gl[e]} ${n[e]}`).join("\u30FB")||"\u514D\u8CBB"}function Ci(n){for(let e in n)if(e==="gold"?M.gold<n[e]:(M.mat[e]||0)<n[e])return!1;return!0}function ic(n){if(_.freeBuild)return!0;if(!Ci(n))return!1;for(let e in n)e==="gold"?M.gold-=n[e]:M.mat[e]-=n[e];return!0}function Yl(n,e,t){M.mat[n]=(M.mat[n]||0)+e,!t&&!_.fast&&(Te(`+${e} ${Gl[n]}`,Xh[n]),Vn(d.x,2.6,d.z,`+${e} ${Gl[n]}`,"mat",.8))}function ut(){return M.blds.find(n=>n.t==="main")}function Al(n,e=1){return M.blds.some(t=>t.t===n&&!t.ruin&&t.lv>=e)}function uo(n){let e=0;for(let t of M.blds)t.t===n&&!t.ruin&&(e=Math.max(e,t.lv));return e}function Rn(n){return De[n.t].hp[n.lv-1]}function R_(n){let e=ut();return n==="main"?3:e?e.lv:0}var vn={stone:new je({color:12103322}),wood:new je({color:9067056}),dark:new je({color:4866104,flatShading:!0}),wall:new je({color:15260864}),win:new je({color:4876938}),gold:new je({color:16764992,emissive:4206592})},Ox={};function Yp(n){return Ox[n]||(Ox[n]=new je({color:n,flatShading:!0}))}function Ka(n,e,t,i,s=vn.wall){let r=new Ot,a=new Oe(new qt(n,e,t),s);a.position.y=e/2,r.add(a);let o=new Oe(new Di(Math.max(n,t)*.78,e*.75,4),Yp(i));o.position.y=e+e*.37,o.rotation.y=Math.PI/4,o.scale.set(n/Math.max(n,t),1,t/Math.max(n,t)),r.add(o);let c=new Oe(new qt(.9,1.5,.1),vn.wood);return c.position.set(0,.75,t/2+.05),r.add(c),r}function C_(n,e=4){let t=new Ot,i=new Oe(new Yt(.06,.06,e,5),vn.wood);i.position.y=e/2,t.add(i);let s=new Oe(new ui(1.1,.7),new je({color:n,side:_n}));return s.position.set(.55,e-.4,0),t.add(s),t}function iw(n){if(n.ruin){let t=new Ot,i=xo(n.id+3),s=n.t==="main"?9:5;for(let a=0;a<s;a++){let o=new Oe(Ts,vn.dark),c=.4+i()*.7;o.scale.set(c,c*.6,c),o.position.set((i()-.5)*De[n.t].r*1.6,c*.3,(i()-.5)*De[n.t].r*1.6),t.add(o)}let r=new Oe(new Yt(De[n.t].r,De[n.t].r,.12,10),vn.dark);return r.position.y=.06,t.add(r),t}let e;if(n.t==="main"){e=Ka(5.5+n.lv*.4,3+n.lv*.5,5.5+n.lv*.4,n.lv>=3?14196768:2775728,vn.stone);let t=C_(Qr,7+n.lv);if(t.position.set(0,0,0),e.add(t),n.lv>=2){let i=new Oe(new Yt(1,1.2,3,8),vn.stone);i.position.set(2.6,4.5,2.6),e.add(i)}}else if(n.t==="barracks"){e=Ka(6,2.4,4,11024938,vn.wood);for(let t=0;t<3;t++){let i=new Oe(new Yt(.04,.04,2.4,4),vn.dark);i.position.set(-2+t*.4,1.2,2.4),i.rotation.z=.15,e.add(i)}}else if(n.t==="canteen"){e=Ka(5,2.4,4,14186538);let t=new Oe(new qt(.6,1.6,.6),vn.stone);t.position.set(1.4,3.6,-.8),e.add(t)}else if(n.t==="shop"){e=Ka(4,2.2,3.4,3836490);let t=new Oe(new qt(3.6,.1,1.4),Yp(3844186));t.position.set(0,2,2.3),t.rotation.x=.3,e.add(t)}else if(n.t==="smith"){e=Ka(4.6,2.4,3.8,5922406,vn.stone);let t=new Oe(new qt(.9,.7,.5),vn.dark);t.position.set(-1.4,.35,2.6),e.add(t)}else if(n.t==="magic"){e=new Ot;let t=new Oe(new Yt(1.8,2.2,5,10),vn.wall);t.position.y=2.5,e.add(t);let i=new Oe(new Di(2.4,2.6,10),Yp(8010440));i.position.y=6.3,e.add(i);let s=new Oe(new Vs(.4,10,8),new je({color:13672703,emissive:6299808}));s.position.y=8,e.add(s)}if(n.lv>=2&&n.t!=="main"){let t=new Oe(new qt(.5,.5,.5),n.lv>=3?vn.gold:vn.stone);t.position.set(0,.25,De[n.t].r+.2),e.add(t)}return e}var jn=null,Qn=null,ch=0,uh=0,sw=[10119738,10526874,6186096],rw=[10514496,11578528,6975616],bm=pi([xe(ei,16777215,0,1.8,0,1,3.6,1),xe(xt,15261904,0,3.8,0,2.6,.4,2.6),xe(xt,14209216,-1.1,4.25,-1.1,.4,.5,.4),xe(xt,14209216,1.1,4.25,-1.1,.4,.5,.4),xe(xt,14209216,-1.1,4.25,1.1,.4,.5,.4),xe(xt,14209216,1.1,4.25,1.1,.4,.5,.4)]),I_=pi([xe(xt,16777215,0,.9,0,4,1.8,.45),xe(xt,13684944,-1.9,1.05,0,.3,2.1,.6),xe(xt,13684944,1.9,1.05,0,.3,2.1,.6)]);function aw(){let n=M.blds.filter(t=>t.t==="wall").length,e=M.blds.filter(t=>t.t==="tower").length;(n>ch||!jn)&&(jn&&(We.remove(jn),jn.dispose()),ch=Math.max(64,ch*2,n+32),jn=new It(I_,new je({vertexColors:!0}),ch),jn.frustumCulled=!1,We.add(jn)),(e>uh||!Qn)&&(Qn&&(We.remove(Qn),Qn.dispose()),uh=Math.max(32,uh*2,e+16),Qn=new It(bm,new je({vertexColors:!0}),uh),Qn.frustumCulled=!1,We.add(Qn))}function ur(){aw();let n=0,e=0,t=new bt,i=new me;for(let s of M.blds)s.t==="wall"?(t.position.set(s.x,0,s.z),t.rotation.set(0,s.rot||0,0),t.scale.set(1,s.ruin?.25:1,1),t.updateMatrix(),jn.setMatrixAt(n,t.matrix),jn.setColorAt(n,i.set(s.ruin?3813416:sw[s.lv-1])),s.ii=n++):s.t==="tower"&&(t.position.set(s.x,0,s.z),t.rotation.set(0,0,0),t.scale.set(1,s.ruin?.2:1,1),t.updateMatrix(),Qn.setMatrixAt(e,t.matrix),Qn.setColorAt(e,i.set(s.ruin?3813416:rw[s.lv-1])),s.ii=e++);jn.count=n,Qn.count=e,jn.instanceMatrix.needsUpdate=Qn.instanceMatrix.needsUpdate=!0,jn.instanceColor&&(jn.instanceColor.needsUpdate=!0),Qn.instanceColor&&(Qn.instanceColor.needsUpdate=!0)}function ow(n){if(n.t==="wall"){let e=Math.cos(n.rot||0),t=Math.sin(n.rot||0);return[-1.5,-.5,.5,1.5].map(i=>({x:n.x+e*i,z:n.z-t*i,r:.55,bld:n}))}return[{x:n.x,z:n.z,r:De[n.t].r,bld:n}]}function vo(n){Jh(n),n.obs=ow(n).map(qa),n.t!=="wall"&&n.t!=="tower"&&(n.g=iw(n),n.g.position.set(n.x,0,n.z),n.g.rotation.y=n.rot||0,We.add(n.g))}function Jh(n){if(n.obs)for(let e of n.obs)bT(e);n.obs=null,n.g&&(We.remove(n.g),n.g=null)}function P_(){for(let n of M.blds)vo(n);ur()}var tr=new Oe(new qt(1,1,1),new zt({color:4259680,transparent:!0,opacity:.45,depthWrite:!1}));tr.visible=!1;We.add(tr);var Zr=new Oe(new Gs(.9,1,40).rotateX(-Math.PI/2),new zt({color:4259680,transparent:!0,opacity:.6,depthWrite:!1}));Zr.visible=!1;We.add(Zr);function lw(n){if(n==="wall")return I_;if(n==="tower")return bm;let e=De[n].r,t=new qt(e*1.8,3,e*1.8);return t.translate(0,1.5,0),t}function ho(n,e){if(_.state!=="play")return;ti();let t=ut();_.place={t:n,rot:0,x:d.x+Math.sin(d.face)*6,z:d.z+Math.cos(d.face)*6,reloc:!!e},n==="main"&&!t&&(_.place.x=d.x,_.place.z=d.z+4),tr.geometry=lw(n),tr.visible=!0,Zr.visible=!0,oe("placeBar").classList.add("on"),oe("placeName").textContent=(e?"\u9077\u57CE\uFF1A":"")+De[n].name+(n==="wall"?"\uFF08\u53EF\u9023\u7E8C\u653E\u7F6E\uFF09":""),d.target=null,d.dest=null,d.npc=null,d.node=null,ea()}function Zi(){_.place=null,tr.visible=!1,Zr.visible=!1,oe("placeBar").classList.remove("on")}function Sm(n,e,t,i,s){if(Math.abs(e)>vs-4||Math.abs(t)>ys-4)return"\u8D85\u51FA\u5730\u5716";let r=Vt(e,t);if(n==="main"&&(!ut()||s)){if(typeof r.owner=="number")return"\u9019\u662F\u5176\u4ED6\u73A9\u5BB6\u7684\u9818\u5730";if(r.ring<=2&&r.owner!=="p")return"\u9019\u88E1\u592A\u5371\u96AA\uFF0C\u4E0D\u80FD\u84CB\u4E3B\u57FA\u5730";if(s&&r.owner!=="p"){let u=Vt(ut().x,ut().z);if(r.ring>u.ring)return"\u9077\u57CE\u53EA\u80FD\u642C\u5230\u81EA\u5DF1\u7684\u9818\u5730\uFF0C\u6216\u66F4\u5167\u5708\u7684\u7A7A\u5730"}if(r.owner!=="p"&&Math.hypot(e-r.lair.x,t-r.lair.z)<22)return"\u96E2\u602A\u7269\u5DE2\u7A74\u592A\u8FD1"}else{if(!ut())return"\u5148\u653E\u4E3B\u57FA\u5730";if(r.owner!=="p")return"\u53EA\u80FD\u84CB\u5728\u81EA\u5DF1\u7684\u9818\u5730\uFF08\u85CD\u8272\u5730\u584A\uFF09"}if(Math.hypot(e-d.x,t-d.z)>45)return"\u592A\u9060\u4E86";let o=s?(u=>u.bld):(()=>!1),c=n==="wall"?.3:De[n].r,l=n==="wall"?[-1.5,0,1.5].map(u=>[e+Math.cos(i)*u,t-Math.sin(i)*u]):[[e,t]];for(let[u,h]of l)if(am(u,h,c+4,f=>!o(f)&&Math.hypot(f.x-u,f.z-h)<f.r+c-(f.bld&&f.bld.t==="wall"&&n==="wall"?.5:0)))return"\u4F4D\u7F6E\u88AB\u64CB\u4F4F\u4E86";return Math.hypot(e-d.x,t-d.z)<c+.2&&n!=="wall"?"\u4F60\u7AD9\u5728\u9019\u500B\u4F4D\u7F6E\u4E0A":""}function ea(){let n=_.place;if(!n)return;let e=n.t==="wall"?1:.5;n.x=Math.round(n.x/e)*e,n.z=Math.round(n.z/e)*e,n.why=Sm(n.t,n.x,n.z,n.rot,n.reloc);let t=!n.why;tr.position.set(n.x,0,n.z),tr.rotation.y=n.rot,tr.material.color.set(t?4259680:16728128),Zr.position.set(n.x,.07,n.z),Zr.scale.setScalar(n.t==="wall"?2.1:De[n.t].r+.3),Zr.material.color.set(t?4259680:16728128);let i=n.reloc?{}:n.t==="main"&&!ut()?{}:De[n.t].cost[0];oe("placeWhy").textContent=n.why||(n.reloc?"\u53EF\u4EE5\u9077\u5230\u9019\u88E1":`\u82B1\u8CBB\uFF1A${Mn(i)}${Ci(i)||_.freeBuild?"":"\uFF08\u4E0D\u5920\uFF09"}`),oe("placeWhy").style.color=t?"#a0ffb0":"#ff9a8a"}function yo(){let n=_.place;if(!n)return!1;if(ea(),n.why)return _.fast||ft(n.why),!1;if(n.reloc)return N_(n.x,n.z),Zi(),!0;let e=n.t==="main"?{}:De[n.t].cost[0];if(!Ci(e)&&!_.freeBuild)return _.fast||ft("\u6750\u6599\u4E0D\u5920\uFF1A"+Mn(e)),!1;let t=L_(n.t,n.x,n.z,n.rot);return t?(n.t!=="wall"?Zi():ea(),t):!1}function L_(n,e,t,i=0,s){let r=n==="main"?{}:De[n].cost[0];if(!s&&!ic(r))return null;let a={id:M.bid++,t:n,lv:1,x:e,z:t,rot:i,hp:De[n].hp[0],ruin:!1,arch:0};if(M.blds.push(a),vo(a),(n==="wall"||n==="tower")&&ur(),n==="main"){let o=Vt(e,t);nr(o,"p",!0),Te("\u4E3B\u57FA\u5730\u84CB\u597D\u4E86\uFF01\u9019\u4E00\u683C\u5730\u584A\u6210\u70BA\u4F60\u7684\u9818\u5730\u3002","#9affb0"),_.fast||(cn("\u4E3B\u57FA\u5730\u5EFA\u7ACB\uFF01<small>\u6309\u300C\u5EFA\u9020\u300D\u84CB\u5546\u5E97\u3001\u9632\u79A6\u5854\uFF1B\u64CA\u6557\u76F8\u9130\u5730\u584A\u7684\u5B88\u8B77\u8005\u5F8C\u63D2\u65D7\u64F4\u5F35\u9818\u5730</small>",3),Es(e,t,3,10,1.2,"#4a8aff",!1,.5)),_.statLog&&_.statLog.push({base:!0,t:_.t})}else _.fast||(Te(`\u84CB\u597D\u4E86 ${De[n].name}`,"#c8f0ff"),Kt(e,t,.5,De[n].r+1.5,.5,"#4a8aff"));return _t("equip"),wt(),_.statLog&&n!=="wall"&&_.statLog.push({build:n,t:_.t}),a}function N_(n,e){let t=ut(),i=n-t.x,s=e-t.z;for(let r of M.blds)Jh(r);for(let r of M.blds)r.x+=i,r.z+=s;M.relocFree>0?M.relocFree--:M.cons.reloc=Math.max(0,(M.cons.reloc||0)-1),P_();for(let r of _.units)r.x+=i,r.z+=s;nr(Vt(n,e),"p",!0),Te("\u9077\u57CE\u5B8C\u6210\uFF01\u6240\u6709\u5EFA\u7BC9\u8DDF\u8457\u4E3B\u57FA\u5730\u4E00\u8D77\u642C\u904E\u4F86\u4E86\u3002","#9affb0"),_.fast||cn("\u9077\u57CE\u5B8C\u6210\uFF01",2),wt()}function Tm(n){if(n.ruin)return!1;let e=Math.min(3,R_(n.t));if(n.lv>=e)return _.fast||ft(n.t==="main"?"\u5DF2\u7D93\u6700\u9AD8\u7D1A":"\u5148\u5347\u7D1A\u4E3B\u57FA\u5730"),!1;let t=De[n.t].cost[n.lv];return ic(t)?(n.lv++,n.hp=Rn(n),vo(n),(n.t==="wall"||n.t==="tower")&&ur(),Te(`${De[n.t].name} \u5347\u5230 Lv${n.lv}`,"#9ad8ff"),_t("lvl"),wt(),!0):(_.fast||ft("\u6750\u6599\u4E0D\u5920\uFF1A"+Mn(t)),!1)}function Kl(n){let e={},t=De[n.t].cost[n.lv-1],i=n.ruin?.4:.15*(1-n.hp/Rn(n));for(let s in t){let r=Math.ceil(t[s]*i);r&&(e[s]=r)}return n.t==="main"&&n.lv===1&&(e.wood=n.ruin?30:Math.ceil(20*(1-n.hp/Rn(n)))),e}function wm(n){let e=Kl(n);return ic(e)?(n.ruin=!1,n.hp=Rn(n),vo(n),(n.t==="wall"||n.t==="tower")&&ur(),Te(`\u4FEE\u597D\u4E86 ${De[n.t].name}`,"#9ad8ff"),wt(),!0):(_.fast||ft("\u6750\u6599\u4E0D\u5920\uFF1A"+Mn(e)),!1)}function cw(n){if(n.ruin=!0,n.hp=0,vo(n),(n.t==="wall"||n.t==="tower")&&ur(),n.t==="tower")for(let e of _.units)e.s.tw===n.id&&(e.s.mode="guard",e.s.tw=null,e.x=n.x+2,e.z=n.z);Te(`${De[n.t].name} \u88AB\u6467\u6BC0\u6210\u5EE2\u589F\uFF01`,"#ff8a7a"),n.t==="main"&&_.raid&&Ew()}function uw(n){n.t!=="main"&&(Jh(n),M.blds.splice(M.blds.indexOf(n),1),(n.t==="wall"||n.t==="tower")&&ur(),wt())}function hw(n){return n&&(n.bld?!n.bld.ruin&&M.blds.includes(n.bld):n.unit?!n.dead:!1)}function fw(n,e){if(n.bld){let t=n.bld;if(t.ruin)return;t.hp-=e,t.hitT=_.t,!_.fast&&Math.hypot(t.x-d.x,t.z-d.z)<35&&Vn(n.x,2.5,n.z,"-"+e,"bd",.75),t.hp<=0&&cw(t)}else n.unit&&(e=Math.max(1,e-(n.ac||0)),n.hp-=e,!_.fast&&Math.hypot(n.x-d.x,n.z-d.z)<35&&Vn(n.x,2,n.z,"-"+e,"bd",.7),n.hp<=0&&(n.dead=!0,n.s.dead=!0,n.s.mode==="follow"&&(n.s.mode="guard"),Te(`${Fn[n.k].name} \u9663\u4EA1\uFF08\u5230\u5175\u71DF\u82B1\u6750\u6599\u91CD\u65B0\u8A13\u7DF4\uFF09`,"#ff9a7a")))}function dw(n){return n._e||(n._e={bld:n,get x(){return n.x},get z(){return n.z},get r(){return n.t==="wall"?1.2:De[n.t].r}})}function pw(n,e){let t=null,i=1e9;for(let r of M.blds){if(r.ruin)continue;let a;if(r.t==="wall"){let o=Math.cos(r.rot||0),c=Math.sin(r.rot||0),l=Zt((n-r.x)*o-(e-r.z)*c,-2,2);a=Math.hypot(n-(r.x+o*l),e-(r.z-c*l))}else a=Math.hypot(n-r.x,e-r.z)-De[r.t].r;a<i&&(i=a,t=r)}if(!t)return null;if(t.t==="wall"){let r=Math.cos(t.rot||0),a=Math.sin(t.rot||0),o=Zt((n-t.x)*r-(e-t.z)*a,-2,2);return{bld:t,x:t.x+r*o,z:t.z-a*o,r:.5,d:i}}let s=dw(t);return{bld:t,x:t.x,z:t.z,r:De[t.t].r,d:i}}function Hh(n){let e=Fn[n],t=Math.max(1,uo(e.sc)),i=1+.45*(t-1);return{hp:Math.round(e.hp*i),dmg:[Math.round(e.dmg[0]*i),Math.round(e.dmg[1]*i)],heal:e.heal?[Math.round(e.heal[0]*i),Math.round(e.heal[1]*i)]:null,ac:Math.round((e.ac||0)*i),range:e.range,atk:e.atk,spd:e.spd}}function D_(){let n=ut();_.units=M.units.map((e,t)=>{let i=Hh(e.k),s=_.units&&_.units[t],r=Object.assign(s&&s.s===e?s:{x:(n?n.x:d.x)+Se(-3,3),z:(n?n.z:d.z)+4+Se(-2,2),hp:i.hp,atkT:0,dead:!!e.dead,tgt:null,retT:0},{unit:!0,k:e.k,s:e,maxhp:i.hp,ac:i.ac,r:.4});return r.hp>r.maxhp&&(r.hp=r.maxhp),r})}function Em(n){let e=De.barracks.cap[uo("barracks")-1]||0;return Al("barracks")?Ol(n)?M.units.length>=e?(_.fast||ft(`\u5175\u71DF Lv${uo("barracks")} \u6700\u591A ${e} \u540D\u58EB\u5175`),!1):ic(Fn[n].cost)?(M.units.push({k:n,mode:"guard",tw:null}),D_(),Te(`\u8A13\u7DF4\u4E86\u4E00\u540D ${Fn[n].name}`,"#c8f0ff"),wt(),!0):(_.fast||ft("\u4E0D\u5920\uFF1A"+Mn(Fn[n].cost)),!1):(_.fast||ft(A_(n)),!1):!1}function Am(n){let e=_.units[n];if(!e||!e.dead)return!1;let t=M.blds.find(s=>s.t==="barracks"&&!s.ruin);if(!t)return _.fast||ft("\u9700\u8981\u5175\u71DF"),!1;let i=kh(e.k);return ic(i)?(e.dead=!1,e.s.dead=!1,e.hp=e.maxhp,e.x=t.x+3,e.z=t.z,e.s.mode=e.s.mode==="tower"?"guard":e.s.mode,Te(`${Fn[e.k].name} \u91CD\u65B0\u6B78\u968A`,"#c8f0ff"),wt(),!0):(_.fast||ft("\u4E0D\u5920\uFF1A"+Mn(i)),!1)}function Fl(n){let e=0;for(let t of _.units)t.s.mode!=="tower"&&(t.s.mode=n==="follow"&&e<zh&&!t.dead?(e++,"follow"):"guard");return wt(),e}function U_(n){let e=_.units[n];return!e||e.s.mode==="tower"?!1:e.s.mode==="follow"?(e.s.mode="guard",wt(),!0):_.units.filter(t=>t.s.mode==="follow").length>=zh?(_.fast||ft(`\u6700\u591A\u5E36 ${zh} \u540D\u58EB\u5175\u96A8\u884C`),!1):(e.s.mode="follow",wt(),!0)}function Rm(n){let e=M.blds.find(s=>s.id===n);if(!e||e.ruin)return!1;if(_.units.filter(s=>s.s.tw===n).length>=2)return _.fast||ft("\u9019\u5EA7\u5854\u5DF2\u7D93\u6709 2 \u540D\u5F13\u5175"),!1;let i=_.units.find(s=>s.k==="bow"&&s.s.mode!=="tower"&&!s.dead);return i?(i.s.mode="tower",i.s.tw=n,wt(),!0):(_.fast||ft("\u6C92\u6709\u53EF\u6D3E\u99D0\u7684\u5F13\u5175\uFF08\u5175\u71DF\u8A13\u7DF4\u5F13\u5175\uFF09"),!1)}function mw(n){for(let e of _.units)if(e.s.tw===n){e.s.mode="guard",e.s.tw=null;let t=M.blds.find(i=>i.id===n);t&&(e.x=t.x+2,e.z=t.z)}wt()}function Gh(n){return n.alive&&!n.static&&(n.raid||n.aiSol||n.state==="chase"||n.hero&&n.state==="chase")}function gw(n){let e=ut();for(let t of _.units){if(t.dead)continue;if(t.k==="healer"&&(t.atkT-=n,t.atkT<=0)){t.atkT=Fn.healer.atk;let h=Hh("healer"),f=null,p=.95;!d.dead&&Math.hypot(d.x-t.x,d.z-t.z)<h.range&&d.hp/d.maxhp<p&&(f="P",p=d.hp/d.maxhp);for(let g of _.units)!g.dead&&g!==t&&g.s.mode!=="tower"&&g.hp/g.maxhp<p&&Math.hypot(g.x-t.x,g.z-t.z)<h.range&&(f=g,p=g.hp/g.maxhp);if(f){let g=h.heal[0]+Math.floor(Math.random()*(h.heal[1]-h.heal[0]+1));t.swing=.3,f==="P"?(d.hp=Math.min(d.maxhp,d.hp+g),_.fast||Vn(d.x,2.4,d.z,"+"+g,"hl",.8)):(f.hp=Math.min(f.maxhp,f.hp+g),_.fast||Vn(f.x,2,f.z,"+"+g,"hl",.7))}else t.atkT=.5}if(t.s.mode==="tower"){let h=M.blds.find(f=>f.id===t.s.tw);if(!h||h.ruin)t.s.mode="guard",t.s.tw=null;else{t.x=h.x,t.z=h.z;continue}}let i=Hh(t.k);t.atkT-=n,t.retT-=n,t.hp=Math.min(t.maxhp,t.hp+n*.8);let s=t.s.mode==="follow",r=s?d.x:e?e.x:d.x,a=s?d.z:e?e.z:d.z;if(t.retT<=0){t.retT=.5;let h=null,f=1e9,p=s?10:16;for(let g of _.mobs){if(!Gh(g)&&!(s&&d.target===g)||Math.abs(g.x-r)>p||Math.abs(g.z-a)>p)continue;let b=Math.hypot(g.x-t.x,g.z-t.z);Math.hypot(g.x-r,g.z-a)<p&&b<f&&(f=b,h=g)}t.tgt=h}let o=t.k!=="healer"&&t.tgt&&t.tgt.alive?t.tgt:null,c,l,u;if(o){if(c=o.x,l=o.z,u=i.range+o.r*.8,Math.hypot(o.x-t.x,o.z-t.z)<=u+.3){if(t.face=Math.atan2(o.x-t.x,o.z-t.z),t.atkT<=0){t.atkT=i.atk,t.swing=.25;let f=i.dmg[0]+Math.floor(Math.random()*(i.dmg[1]-i.dmg[0]+1))-Math.floor(o.ac/3),p=Fn[t.k];if(p.big&&(o.elite||o.boss||o.static||o.r>=.9)&&(f=Math.round(f*p.big)),t.k==="bow")O_(t.x,1.3,t.z,o,Math.max(1,f));else if(p.aoe){let g=o.x,b=o.z;_.fast||Kt(g,b,.3,p.aoe,.35,"#b080ff");for(let m of _.mobs)m!==o&&Gh(m)&&Math.hypot(m.x-g,m.z-b)<p.aoe+m.r&&ao(m,Math.max(1,Math.round(f*.7)),!1,"un",!0);ao(o,Math.max(1,f),!1,"un",!0)}else ao(o,Math.max(1,f),!1,"un",!0);o.alive&&!o.tgt&&!(o.state==="chase"&&Math.hypot(d.x-o.x,d.z-o.z)<6)&&(o.tgt=t,o.state="chase")}c=null}}else{let h=_.units.indexOf(t),f=h*2.1;c=r+Math.cos(f)*(s?2.2:5),l=a+Math.sin(f)*(s?2.2:5),u=.5}if(t.moving=!1,c!=null){let h=c-t.x,f=l-t.z,p=Math.hypot(h,f);if(p>u){let g=Math.min(p-u*.5,i.spd*(s&&p>12?1.6:1)*n);t.x+=h/p*g,t.z+=f/p*g,t.face=Math.atan2(h,f),t.moving=!0,go(t,.4,h/p,f/p)}s&&p>60&&(t.x=d.x+Se(-2,2),t.z=d.z+Se(-2,2))}t.swing=Math.max(0,(t.swing||0)-n)}}_.tproj=[];function O_(n,e,t,i,s){_.tproj.push({x:n,y:e,z:t,m:i,d:s})}function xw(n){for(let e of M.blds){if(e.t!=="tower"||e.ruin||(e.cd=(e.cd||0)-n,e.cd>0))continue;let t=null,i=De.tower.range;for(let s of _.mobs){if(!s.alive||s.static||!Gh(s)&&!s.aggro||s.hero&&!Gh(s)||Math.abs(s.x-e.x)>i||Math.abs(s.z-e.z)>i)continue;let r=Math.hypot(s.x-e.x,s.z-e.z);r<i&&(i=r,t=s)}if(t){let s=_.units.filter(a=>a.s.tw===e.id&&!a.dead).length,r=Math.round(De.tower.dmg[e.lv-1]*(1+.6*s)*Se(.85,1.15))-Math.floor(t.ac/4);O_(e.x,4.6,e.z,t,Math.max(1,r)),e.cd=1.2}else e.cd=.3}for(let e=_.tproj.length-1;e>=0;e--){let t=_.tproj[e],i=t.m;if(!i.alive){_.tproj.splice(e,1);continue}let s=(i.T.h||1)*.5,r=i.x-t.x,a=s-t.y,o=i.z-t.z,c=Math.hypot(r,a,o),l=30*n;if(c<=l+.2){_.tproj.splice(e,1),ao(i,t.d,!1,"tw",!0);continue}t.x+=r/c*l,t.y+=a/c*l,t.z+=o/c*l,t.yaw=Math.atan2(r,o)}}function nr(n,e,t){let i=n.owner;if(n.owner=e,e==null?delete M.tiles[n.id]:M.tiles[n.id]=e,typeof i=="number"&&M.ai[i]){let s=M.ai[i];s.tiles=s.tiles.filter(r=>r!==n.id)}if(typeof e=="number"){let s=M.ai[e];s.tiles.includes(n.id)||s.tiles.push(n.id)}B_(n,!0),n.defDead=!1,n.defs=null,t||wt()}function F_(){for(let n of Qe)n.owner=null;for(let n in M.tiles)Qe[n].owner=M.tiles[n];M.ai.forEach((n,e)=>{n.tiles=Object.keys(M.tiles).filter(t=>M.tiles[t]===e).map(Number)})}function _w(n){let e=xo(9e3+n.id*3),t=Ph[n.ring];n.spawns=[],n.ring>1&&n.spawns.push({type:t[0],x:n.lair.x,z:n.lair.z,guard:!0,tile:n,zone:n.ring,mob:null,timer:0});for(let i=0;i<xT[n.ring];i++){let s,r;for(let a=0;a<20;a++){let o=e()*6.28,c=6+e()*12;if(s=n.lair.x+Math.cos(o)*c,r=n.lair.z+Math.sin(o)*c,!om(s,r,1.2))break}n.spawns.push({type:t[i%t.length],x:s,z:r,tile:n,zone:n.ring,mob:null,timer:e()*2})}}function B_(n,e){n.active=!1;for(let t of _.mobs)t.sp&&t.sp.tile===n&&t.alive&&(e||t.state==="idle")&&!t.raid&&(t.alive=!1,t.dead=!0,_.mobsDirty=!0,d.target===t&&(d.target=null));if(n.spawns)for(let t of n.spawns)t.mob&&t.mob.dead&&(t.mob=null)}var Mp=0;function vw(n){if(Mp-=n,Mp>0)return;Mp=.5;let e=Vt(d.x,d.z);for(let t of Qe){let i=Math.abs(t.i-e.i)<=1&&Math.abs(t.j-e.j)<=1,s=Math.hypot(d.x-t.lair.x,d.z-t.lair.z);if(t.owner===null)if(i&&s<78){if(t.spawns||_w(t),!t.active){t.active=!0;for(let r of t.spawns)!r.mob&&r.timer<=0&&(r.timer=.1)}}else t.active&&s>95&&B_(t);else if(typeof t.owner=="number"&&(i&&s<70&&!t.defs&&!t.defDead&&Cw(t),t.defs&&s>95)){for(let r of t.defs)r.alive&&(r.alive=!1,r.dead=!0,_.mobsDirty=!0);t.defs=null}}for(let t of Qe)t.gDead&&(t.gT-=.5,t.gT<=0&&(t.gDead=!1))}function yw(n){for(let t of Qe)if(!(!t.active||!t.spawns)){for(let i of t.spawns)if(!(i.mob&&(i.mob.alive||!i.mob.dead&&i.mob.dying<2))&&(i.mob&&(i.mob=null),!(i.guard&&t.gDead)&&(i.timer-=n,i.timer<=0))){i.timer=(i.guard?150:15+(7-t.ring)*4)*Se(.8,1.2);let s=xm(i,!!i.guard);i.guard&&(s.guard=t,s.name="\u5B88\u8B77\u8005\u30FB"+s.name,s.maxhp=s.hp=Math.round(s.hp*1.3))}}Qe[ws*pt+ws].active&&!_.boss&&(_.bossT-=n,_.bossT<=0&&BT())}function Cm(n,e,t,i={}){let s={type:n,x:e,z:t,zone:i.ring||l_(e,t),tile:i.tile||null,mob:null},r=xm(s,!!i.elite);return Object.assign(r,i.set||{}),r}function z_(n){let e=n.tile,t=2+Math.floor((7-e.ring)/2);n.amt--,Yl(n.type,t),_.fast||(on(n.x,.8,n.z,10,3,Xh[n.type],.5,.3,8),_t("hit",.5)),n.amt<=0&&(n.rt=90,_.depleted.push(n),d.node===n&&(d.node=null))}_.depleted=[];function Mw(n){for(let e=_.depleted.length-1;e>=0;e--){let t=_.depleted[e];t.rt-=n,t.rt<=0&&(t.amt=t.max,_.depleted.splice(e,1))}}function Vh(n){return $r(n).some(e=>e.owner==="p")}function Im(n){return!n||n.owner==="p"||!ut()||_.cap?"":Vh(n)?n.owner===null?n.ring===1?_.boss&&_.boss.alive?"\u5148\u64CA\u6557\u5DE8\u50CF":"":n.gDead?"":"\u5148\u64CA\u6557\u9019\u683C\u7684\u5B88\u8B77\u8005":typeof n.owner=="number"?M.ai[n.owner].base===n.id?"\u4E3B\u57FA\u5730\u683C\u8981\u5148\u6253\u7206\u5C0D\u65B9\u4E3B\u57FA\u5730":n.defDead?"":`\u5148\u64CA\u6557 ${rt[n.owner].n} \u7684\u5B88\u8ECD`:"":"\u5FC5\u9808\u548C\u4F60\u7684\u9818\u5730\u76F8\u9130"}function k_(){let n=Vt(d.x,d.z);return Math.hypot(d.x-n.lair.x,d.z-n.lair.z)<7&&n.owner!=="p"?n:null}function Pm(n){if(n=n||k_(),!n)return!1;let e=Im(n);return e?(_.fast||ft(e),!1):(_.cap={t:n,prog:0,need:25+(7-n.ring)*5,waveT:5,wave:0},Te(`\u958B\u59CB\u4F54\u9818 ${An(n)}\uFF1A\u5B88\u4F4F\u65D7\u5B50\u76F4\u5230\u9032\u5EA6\u6EFF\uFF01`,"#9affb0"),_.fast||cn("\u63D2\u65D7\uFF01<small>\u5F85\u5728\u65D7\u5B50\u9644\u8FD1\u64CB\u4F4F\u602A\u7269\uFF0C\u9032\u5EA6\u689D\u6EFF\u4E86\u5C31\u4F54\u9818</small>",2.2),!0)}function bw(n){let e=_.cap;if(!e)return;let t=e.t;if(d.dead){Te("\u4F54\u9818\u5931\u6557\uFF08\u4F60\u5012\u4E0B\u4E86\uFF09","#ff9a7a"),_.cap=null;return}let i=Math.hypot(d.x-t.lair.x,d.z-t.lair.z),s=0;for(let r of _.mobs)r.alive&&!r.static&&Math.hypot(r.x-t.lair.x,r.z-t.lair.z)<9&&(r.wave||r.state==="chase")&&s++;if(e.en=s,i<9)e.prog+=n*(s>=2?.35:1);else if(e.prog-=n*.6,e.prog<=0&&_.t-(e.t0||(e.t0=_.t))>3){Te("\u96E2\u958B\u65D7\u5B50\u592A\u4E45\uFF0C\u4F54\u9818\u5931\u6557","#ff9a7a"),_.fast||ft("\u4F54\u9818\u5931\u6557"),_.cap=null;return}if(e.waveT-=n,e.waveT<=0){e.waveT=9,e.wave++;let r=2+e.wave%2,a=typeof t.owner=="number"?t.owner:-1;for(let o=0;o<r;o++){let c=Se(0,6.28),l=t.lair.x+Math.cos(c)*15,u=t.lair.z+Math.sin(c)*15,h=a>=0?sc(a,l,u):Cm(Ph[t.ring][o%Ph[t.ring].length],l,u,{ring:t.ring});h.wave=!0,h.raid=!0,h.state="chase"}_.fast||Te(`\u7B2C ${e.wave} \u6CE2\u6575\u4EBA\u4F86\u4E86\uFF01`,"#ffb070")}if(e.prog>=e.need){let r=t.owner;nr(t,"p"),_.cap=null,Te(`\u4F54\u9818\u6210\u529F\uFF1A${An(t)} \u6210\u70BA\u4F60\u7684\u9818\u5730\uFF01`,"#9affb0"),_.fast||(cn(`\u4F54\u9818\u6210\u529F\uFF01<small>${An(t)}\u30FB\u6BCF\u5206\u9418\u7522\u51FA ${Mn(em[t.ring])}</small>`,2.6),Es(t.lair.x,t.lair.z,2,10,1.2,Qr,!1,.5)),typeof r=="number"&&Te(`\u4F60\u5F9E ${rt[r].n} \u624B\u4E2D\u6436\u4E0B\u4E86\u9019\u584A\u5730`,"#ffd080"),_.statLog&&_.statLog.push({cap:t.id,ring:t.ring,t:_.t}),M.caps=(M.caps||0)+1}}function Lm(){let n={wood:0,stone:0,iron:0,crystal:0,gold:0},e=ut();if(!e||e.ruin)return n;for(let t in M.tiles)if(M.tiles[t]==="p"){let i=em[Qe[t].ring];for(let s in i)n[s]+=i[s]}return n}var bp=0;function Sw(n){if(bp+=n,bp<60)return;bp-=60;let e=Lm(),t=!1;for(let i in e)e[i]&&(t=!0,i==="gold"?M.gold+=e[i]:M.mat[i]=(M.mat[i]||0)+e[i]);t&&!_.fast&&Te(`\u9818\u5730\u7522\u51FA\uFF1A${Mn(e)}`,"#c8e0a0")}function H_(){let n=Date.now(),e=Math.min(8*3600,Math.max(0,(n-(M.lastSeen||n))/1e3));if(M.lastSeen=n,e<60||!ut())return null;let t=Lm(),i={};for(let a in t){let o=Math.floor(t[a]/60*e*.5);o>0&&(i[a]=o,a==="gold"?M.gold+=o:M.mat[a]=(M.mat[a]||0)+o)}let s=Math.floor(e/3600),r=Math.floor(e%3600/60);return oe("offTxt").innerHTML=`\u4F60\u96E2\u958B\u4E86 <b>${s?s+" \u5C0F\u6642 ":""}${r} \u5206\u9418</b>${e>=8*3600?"\uFF08\u6700\u591A\u8A08\u7B97 8 \u5C0F\u6642\uFF09":""}<br>\u9818\u5730 ${Object.values(M.tiles).filter(a=>a==="p").length} \u683C\u5728\u4F60\u96E2\u7DDA\u6642\u7E7C\u7E8C\u751F\u7522\uFF08\u7DDA\u4E0A\u7684 50%\uFF09\uFF1A<br><b style="color:#ffe9a0">${Mn(i)}</b><br><small>\u96E2\u7DDA\u671F\u9593\u4E0D\u6703\u6709\u591C\u8972\uFF0C\u6642\u9593\u4E5F\u4E0D\u6703\u524D\u9032\u3002</small>`,_.fast||xi("pOff"),wt(),i}function Fx(){return M.dayT>=Ai}function Nm(){let n=M.dayT,e;return n<Ai?e=6+n/60:e=21+(n-Ai)/(ql-Ai)*9,e%=24,`${String(Math.floor(e)).padStart(2,"0")}:${String(Math.floor(e%1*60)).padStart(2,"0")}`}function Tw(n){let e=M.dayT;M.dayT+=n,M.day%7===0&&e<Ai-120&&M.dayT>=Ai-120&&(Te("\u3010\u8B66\u544A\u3011\u4ECA\u665A\u662F\u7B2C 7 \u5929\u7684\u5927\u578B\u8972\u64CA\uFF01\u5F37\u70C8\u5EFA\u8B70\u56DE\u57FA\u5730\u9632\u5B88\u3002","#ff6a5a"),_.fast||cn("\u26A0 \u5927\u578B\u8972\u64CA 2 \u5206\u9418\u5F8C\u4F86\u81E8<small>\u7B2C 7 \u5929\u7684\u591C\u665A\u602A\u7269\u6703\u5927\u8209\u9032\u653B\uFF0C\u5EFA\u8B70\u56DE\u57FA\u5730</small>",4)),e<Ai&&M.dayT>=Ai&&G_(),M.dayT>=ql&&(M.dayT-=ql,M.day++,Aw())}function G_(){Te(`\u7B2C ${M.day} \u5929\u30FB\u591C\u665A\u4F86\u81E8`,"#a0b0ff");let n=ut();if(!n||n.ruin)return;let e=M.day%7===0,t=Vt(n.x,n.z),i=Math.min(5,Ph[t.ring][0]+Math.floor(M.day/2)),s=(4+2*M.day)*(e?2:1),r=Se(0,6.28),a=[];for(let l=0;l<s;l++){let u=r+Se(-.5,.5),h=34+Se(0,6),f=l%3===2?Math.min(5,i+1):i;a.push(Cm(f,n.x+Math.cos(u)*h,n.z+Math.sin(u)*h,{ring:t.ring,elite:e&&l<2,set:{raid:!0,state:"chase",aggro:!0}}))}let o=null;_.raid={day:M.day,big:e,ai:o,n:a.length,t0:_.t,done:!1};let c=e?`\u26A0 \u7B2C ${M.day} \u5929\u5927\u578B\u8972\u64CA\uFF01${s} \u96BB\u602A\u7269${o!=null?`\u8207 ${rt[o].n} \u7684\u90E8\u968A`:""}\u6B63\u5728\u653B\u6253\u4F60\u7684\u57FA\u5730`:`\u591C\u8972\uFF1A${s} \u96BB\u602A\u7269${o!=null?`\u548C ${rt[o].n} \u7684\u50AD\u5175`:""}\u6B63\u5F80\u4F60\u7684\u57FA\u5730\u524D\u9032`;Te(c,"#ff8a6a"),_.fast||(cn(c+"<small>\u9632\u79A6\u5854\u548C\u58EB\u5175\u6703\u5148\u64CB\u8457\uFF1B\u8981\u4E0D\u8981\u56DE\u53BB\u5E6B\u5FD9\u7531\u4F60\u6C7A\u5B9A</small>",3.5),_t("boom",.5)),_.statLog&&_.statLog.push({raid:M.day,n:a.length,big:e,t:_.t})}function fo(){return _.mobs.filter(n=>n.alive&&n.raid&&!n.wave)}function ww(n){let e=_.raid;if(!(!e||e.done)&&fo().length===0){e.done=!0;let t=40*e.day*(e.big?3:1);M.gold+=t,M.base.losses=0,Te(`\u64CB\u4E0B\u591C\u8972\uFF01\u7372\u5F97 ${t} \u91D1\u5E63`,"#9affb0"),_.fast||cn(`\u5B88\u4F4F\u4E86\uFF01<small>\u734E\u52F5 ${t} \u91D1\u5E63</small>`,2),_.statLog&&_.statLog.push({raidWin:e.day,t:_.t}),_.raid=null}}function Ew(){let n=_.raid;if(!n||n.done)return;n.done=!0,M.base.losses=(M.base.losses||0)+1;let e=0;if(M.base.losses>=2){for(let t of M.blds)t.lv>1&&(t.ruin||t.hp<Rn(t))&&(t.lv--,e++,t.hp=Math.min(t.hp,Rn(t)),vo(t));ur(),M.base.losses=0}Te(`\u9632\u5B88\u5931\u6557\uFF1A\u4E3B\u57FA\u5730\u88AB\u6467\u6BC0\u4E86\u3002${e?`\u9023\u7E8C\u5931\u6557\uFF0C${e} \u68DF\u53D7\u640D\u5EFA\u7BC9\u964D\u7D1A\u3002`:"\u518D\u5931\u6557\u4E00\u6B21\uFF0C\u53D7\u640D\u5EFA\u7BC9\u6703\u964D\u7D1A\u3002"}\uFF08\u4E0D\u6703\u6263\u89D2\u8272\u7D93\u9A57\uFF09`,"#ff6a5a"),_.fast||cn("\u9632\u5B88\u5931\u6557<small>\u4E3B\u57FA\u5730\u8B8A\u6210\u5EE2\u589F\uFF1A\u9EDE\u5B83\u4FEE\u5FA9\uFF08\u6BD4\u91CD\u84CB\u4FBF\u5B9C\uFF09</small>",3);for(let t of fo())t.raid=!1,t.state="return",t.sp.x=t.x+Se(-30,30),t.sp.z=t.z+Se(-30,30),t.flee=!0;_.statLog&&_.statLog.push({raidLoss:n.day,t:_.t}),_.raid=null,wt()}function Aw(){if(Te(`\u7B2C ${M.day} \u5929\u30FB\u5929\u4EAE\u4E86`,"#ffe9a0"),_.raid&&!_.raid.done){let n=fo().length;for(let e of fo())e.alive=!1,e.dead=!0,_.mobsDirty=!0;Te(`\u6490\u5230\u5929\u4EAE\uFF0C\u5269\u4E0B ${n} \u96BB\u602A\u7269\u64A4\u9000\u4E86`,"#c8f0ff"),M.base.losses=0,_.raid=null}}function Rw(n){let e=Qe.filter(s=>s.ring===7).sort((s,r)=>Math.atan2(s.cz,s.cx)-Math.atan2(r.cz,r.cx)),t=Math.random()*48|0;M.ai=rt.slice(0,4).map((s,r)=>{let a=e[(t+r*12)%e.length];return{lv:1,age:0,sp:.85+Math.random()*.3,base:a.id,alive:!0,rebuildT:0,nextExp:80+r*25,heroT:0,tiles:[a.id],bhp:0}});for(let s=0;s<M.ai.length;s++)M.tiles[M.ai[s].base]=s;let i=e.filter(s=>M.ai.every(r=>{let a=Qe[r.base];return Math.max(Math.abs(a.i-s.i),Math.abs(a.j-s.j))>=4}));return(i.length?i:e)[Math.random()*(i.length||e.length)|0]}function Bx(n){return 500+n.lv*80}var Sp=[];function Dm(){for(let n of Sp)We.remove(n);Sp.length=0,M.ai.forEach((n,e)=>{let t=Qe[n.base],i=new Ot;if(n.alive){let s=Ka(6,3.2,6,new me(rt[e].c).getHex(),vn.stone);i.add(s);for(let a of[-1,1]){let o=new Oe(bm,new je({vertexColors:!0,color:11578528}));o.position.set(a*6,0,5),i.add(o)}let r=C_(rt[e].c,8);i.add(r)}else{let s=new Oe(new Yt(3,3,.2,10),vn.dark);i.add(s)}i.position.set(t.cx,0,t.cz),We.add(i),Sp.push(i)})}function sc(n,e,t){let i=M.ai[n],s=Math.max(3,i.lv),r=Cm(6,e,t,{set:{aiSol:!0,ai:n,lv:s,name:`${rt[n].n}\u7684\u50AD\u5175`,tint:new me(rt[n].c),aggro:!0}});return r.maxhp=r.hp=50+s*11,r.ac=Math.floor(s/3),r.T=Object.assign({},oo[6],{dmg:[2+Math.floor(s*.5),5+s],h:1.7}),r.xp=s*6,r}function Cw(n){let e=n.owner;n.defs=[];let t=M.ai[e].base===n.id,i=t?3:2;for(let s=0;s<i;s++){let r=s/i*6.28,a=sc(e,n.lair.x+Math.cos(r)*3,n.lair.z+Math.sin(r)*3);a.state="idle",a.def=n,a.sp.x=a.x,a.sp.z=a.z,n.defs.push(a)}if(t&&M.ai[e].alive){let s=M.ai[e],r={static:!0,type:"aibase",ai:e,T:{name:`${rt[e].n} \u7684\u4E3B\u57FA\u5730`,h:5,dmg:[0,0],gold:[0,0]},name:`${rt[e].n} \u7684\u4E3B\u57FA\u5730`,lv:s.lv,ac:4,x:n.cx,z:n.cz,hp:s.bhp>0?s.bhp:Bx(s),maxhp:Bx(s),r:3.3,scale:1,alive:!0,dying:0,state:"idle",sp:{x:n.cx,z:n.cz,zone:n.ring},xp:0,dmgMul:0,stun:0,slow:0,flash:0,rot:0,bob:0,aggro:!1};_.mobs.push(r),n.defs.push(r)}}function Iw(n){let e=M.ai[n];e.alive=!1,e.rebuildT=240,e.bhp=0;let t=[e.base,...e.tiles.filter(s=>s!==e.base).sort(()=>Math.random()-.5).slice(0,2)];for(let s of t)nr(Qe[s],null,!0);let i=200+e.lv*30;M.gold+=i,Yl("stone",20,!0),Yl("iron",8,!0),Te(`\u4F60\u653B\u7834\u4E86 ${rt[n].n} \u7684\u4E3B\u57FA\u5730\uFF01\u6436\u5230 ${i} \u91D1\u5E63\u3001\u77F3\u6750 20\u3001\u9435\u7926 8\uFF1B\u5C0D\u65B9\u5931\u53BB ${t.length} \u683C\u9818\u5730`,"#ffd080"),_.fast||cn(`\u653B\u7834 ${rt[n].n} \u7684\u4E3B\u57FA\u5730\uFF01`,2.5),Dm(),wt()}function Pw(n){return{hp:70+n.lv*24,dmg:[2+Math.floor(n.lv*.8),5+Math.floor(n.lv*1.4)],ac:Math.floor(n.lv/2)}}var Kp=45;function zx(n){let e=Vt(d.x,d.z);return e.owner===n.ai?!0:e.owner!=="p"?$r(e).some(t=>t.owner===n.ai)&&$r(e).some(t=>t.owner==="p"):$r(e).some(t=>t.owner===n.ai)}function V_(n){if(M.aiAtk||!ut()||ut().ruin||_.raid&&!_.raid.done||!M.ai[n]||!M.ai[n].alive)return!1;M.aiAtk={ai:n,left:Kp},M.aiAtkCd=M.playT+600;let e=`\u2694 ${rt[n].n}\uFF08Lv${M.ai[n].lv}\uFF09\u7684\u90E8\u968A\u6B63\u5F80\u4F60\u7684\u57FA\u5730\u524D\u9032\uFF0C\u7D04 ${Kp} \u79D2\u5F8C\u62B5\u9054\uFF01`;return Te(e,"#ff6a5a"),_.fast||(cn(e+"<small>\u9632\u79A6\u5854\u548C\u58EB\u5175\u6703\u5148\u64CB\u8457\uFF1B\u8981\u4E0D\u8981\u56DE\u53BB\u5E6B\u5FD9\u7531\u4F60\u6C7A\u5B9A</small>",3.5),_t("boom",.4)),_.statLog&&_.statLog.push({declare:n,t:_.t}),!0}function Lw(n){let e=M.aiAtk;if(!e||(e.left-=n,e.left>0))return;M.aiAtk=null;let t=ut();if(!t||t.ruin)return;let i=M.ai[e.ai];if(!i||!i.alive)return;let s=3+Math.floor(i.lv/4),r=Se(0,6.28);for(let o=0;o<s;o++){let c=r+Se(-.4,.4),l=sc(e.ai,t.x+Math.cos(c)*34,t.z+Math.sin(c)*34);l.raid=!0,l.state="chase"}_.raid&&!_.raid.done?(_.raid.ai=e.ai,_.raid.n+=s,_.raid.pvp=!0):_.raid={day:M.day,big:!1,ai:e.ai,n:s,t0:_.t,done:!1,pvp:!0};let a=`${rt[e.ai].n} \u7684\u90E8\u968A\uFF08${s} \u540D\u50AD\u5175\uFF09\u958B\u59CB\u653B\u6253\u4F60\u7684\u57FA\u5730\uFF01`;Te(a,"#ff6a5a"),_.fast||cn(a,2.5),_.statLog&&_.statLog.push({aiRaid:e.ai,n:s,t:_.t})}function W_(n){let e=M.ai[n],t=Pw(e),i=Qe[e.tiles[Math.random()*e.tiles.length|0]??e.base],s=S_(1,new me(rt[n].c).getHex()),r={name:rt[n].n,h:2,dmg:t.dmg,spd:3.3,atk:1.15,gold:[20+e.lv*8,40+e.lv*12],pot:["red",0],gp:0},a={hero:!0,ai:n,type:"hero",T:r,name:rt[n].n,lv:e.lv,ac:t.ac,x:i.lair.x+Se(-6,6),z:i.lair.z+Se(-6,6),hp:t.hp,maxhp:t.hp,r:.5,scale:1,alive:!0,dying:0,state:"idle",wanderT:1,wx:i.lair.x,wz:i.lair.z,rot:0,atkCd:1,wind:0,flash:0,aggro:!1,sp:{x:i.lair.x,z:i.lair.z,zone:i.ring},o:s,y:0,xp:0,dmgMul:1,stun:0,slow:0,pkT:0};return s.model.position.set(a.x,0,a.z),s.play("Idle"),_.mobs.push(a),e.hero=a,a}function Nw(n,e,t){n.o.mixer&&n.o.mixer.update(e);let i=M.ai[n.ai],s=zx(n);if(n.state==="idle"){n.pkT-=e,t<9&&!d.dead&&n.pkT<=0&&(n.pkT=2.5,s&&Math.random()<.35&&(n.state="chase",Te(`${n.name} \u5728\u722D\u596A\u4E2D\u7684\u5730\u584A\u5411\u4F60\u51FA\u624B\u4E86\uFF01`,"#ff6a5a"))),n.wanderT-=e,n.wanderT<=0&&(n.wanderT=Se(3,7),n.wx=n.sp.x+Se(-12,12),n.wz=n.sp.z+Se(-12,12));let o=n.wx-n.x,c=n.wz-n.z,l=Math.hypot(o,c);if(l>.5){let u=n.T.spd*.5*e;n.x+=o/l*u,n.z+=c/l*u,n.rot=Math.atan2(o,c),n.o.play("Walking")}else n.o.play("Idle");go(n,.45);return}if(n.state==="return"){let o=n.sp.x-n.x,c=n.sp.z-n.z,l=Math.hypot(o,c);n.hp=Math.min(n.maxhp,n.hp+n.maxhp*.1*e),l<2?n.state="idle":(n.x+=o/l*n.T.spd*1.3*e,n.z+=c/l*n.T.spd*1.3*e,n.rot=Math.atan2(o,c),n.o.play("Running"));return}if(d.dead||t>18||!zx(n)&&!n.provoked){n.state="return",n.provoked=!1;return}let r=d.x-n.x,a=d.z-n.z;if(n.rot=Math.atan2(r,a),n.wind>0){n.wind-=e,n.wind<=0&&t<2.4&&Bh(n);return}if(n.hp<n.maxhp*.25&&Math.random()<e*.5){n.state="return",Te(`${n.name} \u9003\u8DD1\u4E86`,"#ffd0a0");return}t>1.6?(n.x+=r/t*n.T.spd*e,n.z+=a/t*n.T.spd*e,n.o.play("Running"),go(n,.45,r/t,a/t)):(n.atkCd-=e,n.atkCd<=0&&(n.atkCd=n.T.atk,n.wind=.3,n.o.play("Punch",!0)))}var hh=0;function Dw(n){if(hh+=n,hh<1)return;let e=hh;hh=0,M.ai.forEach((i,s)=>{if(i.age+=e,i.lv=Math.min(30,1+Math.floor(Math.sqrt(i.age*i.sp/12))),!i.alive){if(i.rebuildT-=e,i.rebuildT<=0){let c=Qe.filter(u=>u.ring>=6&&u.owner===null&&$r(u).every(h=>h.owner!=="p")),l=c[Math.random()*c.length|0];l&&(i.alive=!0,i.base=l.id,nr(l,s,!0),Te(`${rt[s].n} \u5728 ${An(l)} \u91CD\u5EFA\u4E86\u4E3B\u57FA\u5730`,"#ffd0a0"),Dm())}return}if(i.hero&&(i.hero.dead||!i.hero.alive)&&(i.hero=null),i.heroT-=e,!i.hero&&i.heroT<=0){let c=Qe[i.base];(Math.hypot(d.x-c.cx,d.z-c.cz)<160||i.tiles.some(l=>Math.hypot(d.x-Qe[l].cx,d.z-Qe[l].cz)<70))&&W_(s)}if(i.hero&&i.hero.alive&&Math.hypot(i.hero.x-d.x,i.hero.z-d.z)>120){let c=i.hero;c.alive=!1,c.dead=!0,We.remove(c.o.model),i.hero=null,_.mobsDirty=!0}if(i.nextExp-=e,i.nextExp>0||(i.nextExp=Se(240,330),M.day>=2&&!M.aiAtk&&M.playT>(M.aiAtkCd||0)&&Math.random()<.3&&V_(s)))return;if(M.day>=2&&!_.aiCap&&Math.random()<.25){let c=Qe.filter(l=>l.owner==="p"&&$r(l).some(u=>u.owner===s)&&!(ut()&&Vt(ut().x,ut().z)===l));if(c.length){let l=c[Math.random()*c.length|0];_.aiCap={t:l,ai:s,left:75,sols:[]},Te(`\u3010\u8B66\u544A\u3011${rt[s].n} \u6B63\u5728\u6436\u596A\u4F60\u7684\u9818\u5730 ${An(l)}\uFF0175 \u79D2\u5167\u64CA\u6557\u4ED6\u5011\u63D2\u7684\u65D7\u5175`,"#ff6a5a"),_.fast||cn(`${rt[s].n} \u4F86\u6436\u5730\u76E4\u4E86\uFF01<small>${An(l)}\u30FB75 \u79D2\u5167\u8D95\u53BB\u64CA\u6557\u65D7\u5175</small>`,3);return}}let r=[];for(let c of i.tiles)for(let l of $r(Qe[c]))l.owner===null&&ir[l.ring]<=i.lv&&!r.includes(l)&&!(_.cap&&_.cap.t===l)&&r.push(l);if(!r.length||i.tiles.length>=Math.min(20,4+M.day*2))return;r.sort((c,l)=>l.ring-c.ring+Math.random()*1.5-.75);let a=r[0];nr(a,s,!0),_.statLog&&_.statLog.push({ai:s,tile:a.id,n:i.tiles.length,t:_.t});let o=Qe.some(c=>c.owner==="p"&&Math.max(Math.abs(c.i-a.i),Math.abs(c.j-a.j))<=2);Te(`\u3010\u9818\u5730\u3011${rt[s].n}\uFF08Lv${i.lv}\uFF09\u4F54\u9818\u4E86 ${An(a)}${o?"\u2014\u2014\u5C31\u5728\u4F60\u9644\u8FD1\uFF01":""}`,o?"#ffb070":"#c8b8a0")});let t=_.aiCap;if(t){t.left-=e;let i=t.t;if(Math.hypot(d.x-i.lair.x,d.z-i.lair.z)<70&&!t.sols.length&&!t.spawned){t.spawned=!0;for(let r=0;r<3;r++){let a=sc(t.ai,i.lair.x+Se(-3,3),i.lair.z+Se(-3,3));a.state="idle",a.sp.x=a.x,a.sp.z=a.z,t.sols.push(a)}}if(t.spawned&&t.sols.every(r=>!r.alive))Te(`\u64CA\u9000\u4E86 ${rt[t.ai].n}\uFF0C\u5B88\u4F4F\u4E86 ${An(i)}\uFF01`,"#9affb0"),_.fast||cn("\u5B88\u4F4F\u9818\u5730\uFF01",1.8),_.aiCap=null,M.gold+=80;else if(t.left<=0){i.owner==="p"&&(nr(i,t.ai),Te(`${An(i)} \u88AB ${rt[t.ai].n} \u6436\u8D70\u4E86`,"#ff8a7a"));for(let r of t.sols)r.alive&&(r.def=i);_.aiCap=null}}}function Um(){M.mat={wood:20,stone:6,iron:0,crystal:0},M.blds=[],M.bid=1,M.units=[],M.tiles={},M.base={losses:0},M.day=1,M.dayT=30,M.relocFree=1,M.caps=0;let n=Rw(),e=n.cx,t=n.cz;for(let i=0;i<60;i++){let s=n.cx+Se(-24,24),r=n.cz+Se(-24,24);if(Math.hypot(s-n.lair.x,r-n.lair.z)>25&&!om(s,r,4)){e=s,t=r;break}}M.spawn={x:e,z:t},F_()}function X_(){(!M.ai||!M.ai.length)&&Um();for(let t of Qe)t.spawns=null,t.active=!1,t.gDead=!1,t.defs=null,t.defDead=!1;for(let t of _.mobs)t.o&&We.remove(t.o.model);_.mobs=[],_.boss=null,_.raid=null,_.cap=null,_.aiCap=null;for(let t of M.blds)Jh(t);F_(),P_(),D_(),Dm();let n=ut(),e=n?{x:n.x+4,z:n.z+4}:M.spawn;d.x=e.x,d.z=e.z,Jl=!0}function na(){let n=ut();return n?{x:n.x+4,z:n.z+De.main.r+2}:M.spawn}function $_(){return M.blds.some(n=>(n.t==="shop"||n.t==="smith")&&!n.ruin&&Math.hypot(n.x-d.x,n.z-d.z)<16)}function q_(n){let e=uo("canteen");return e?De.canteen[n][e-1]:0}function Uw(n){if(Tw(n),Lw(n),vw(n),Mw(n),gw(n),xw(n),bw(n),ww(n),Dw(n),Sw(n),!_.raid)for(let e of M.blds)!e.ruin&&e.hp<Rn(e)&&_.t-(e.hitT||-99)>10&&(e.hp=Math.min(Rn(e),e.hp+Rn(e)*.01*n))}var Gt=null;function xi(n){oe("ov").classList.add("show"),document.querySelectorAll(".pn").forEach(e=>e.classList.toggle("on",e.id===n)),Gt=n,n==="pInv"&&rc()}function ti(){oe("ov").classList.remove("show"),Gt=null}oe("ov").addEventListener("pointerdown",n=>{n.target===oe("ov")&&Gt!=="pDead"&&Gt!=="pStart"&&ti()});document.querySelectorAll(".pClose").forEach(n=>n.onclick=()=>ti());function Y_(n,e=0){let t=we[n];if(t.slot==="weapon")return`${or[t.cls].name}\u7528\u30FB\u50B7\u5BB3 ${1+t.add+e}~${t.dice+t.add+e}\u30FB\u547D\u4E2D +${t.hit+e}`;if(t.slot){let i=[];return t.ac&&i.push(`\u9632\u79A6 ${t.ac+e}`),t.hp&&i.push(`\u751F\u547D +${t.hp}`),t.mp&&i.push(`\u9B54\u529B +${t.mp}`),t.dmg&&i.push(`\u50B7\u5BB3 +${t.dmg}`),t.hit&&i.push(`\u547D\u4E2D +${t.hit}`),i.join("\u30FB")}return t.desc}function Ji(n){return we[n.id].name+(n.enh?` +${n.enh}`:"")}function to(n){if(!n)return-1;let e=we[n.id];return e.slot==="weapon"?e.cls===M.cls?(e.dice/2+e.add+e.hit+(n.enh||0)*2)*10:-2:(e.ac||0)*3+(e.hp||0)/5+(e.mp||0)/(M.cls==="mage"?4:10)+(e.dmg||0)*3.5+(e.hit||0)*2+(n.enh||0)*3}function K_(n){return n.t==="single"?"\u55AE\u9AD4":n.t==="aoe"?"\u7BC4\u570D":n.t==="heal"?"\u6CBB\u7642":"\u589E\u76CA"}var Zp=["#8a8278","#e0e0e0","#4a9aff","#c070ff","#ffc040"],Ow=["\u666E\u901A","\u4E00\u822C","\u7CBE\u826F","\u7A00\u6709","\u50B3\u8AAA"];function Om(n){let e=we[n.id||n];return e.rare?4:e.tier||0}function Fm(n){let e=we[n];return e.slot==="weapon"?e.cls==="mage"?"staff":e.cls==="archer"?"bow":"sword":e.slot?e.slot:e.kind==="scroll"?"scroll":"pot"}function Jp(n,e){let t=new me(n);return t.multiplyScalar(e),"#"+t.getHexString()}function Fw(n,e,t){n.lineJoin="round",n.lineCap="round",n.strokeStyle="#140c06",n.lineWidth=3;let i=(o,c)=>{n.beginPath(),o.forEach(([l,u],h)=>h?n.lineTo(l,u):n.moveTo(l,u)),n.closePath(),n.fillStyle=c,n.fill(),n.stroke()},s=(o,c,l,u)=>{n.beginPath(),n.arc(o,c,l,0,7),n.fillStyle=u,n.fill(),n.stroke()},r="rgba(255,255,255,.55)",a=Jp(t,.6);switch(e){case"sword":i([[46,6],[57,7],[57,18],[26,46],[18,38]],t),n.strokeStyle=r,n.lineWidth=2,n.beginPath(),n.moveTo(52,12),n.lineTo(24,40),n.stroke(),n.strokeStyle="#140c06",n.lineWidth=3,i([[12,34],[18,28],[36,46],[30,52]],"#c8a050"),i([[19,43],[23,47],[12,58],[8,54]],"#6a4424"),s(9,57,3.5,"#c8a050");break;case"staff":n.lineWidth=7,n.strokeStyle="#140c06",n.beginPath(),n.moveTo(12,58),n.lineTo(42,20),n.stroke(),n.lineWidth=4,n.strokeStyle="#8a5a2a",n.stroke(),n.lineWidth=3,n.strokeStyle="#140c06",i([[36,18],[40,10],[48,22],[42,26]],"#c8a050"),s(47,14,9,t),s(44,11,3,r);break;case"bow":n.lineWidth=8,n.strokeStyle="#140c06",n.beginPath(),n.arc(14,32,30,-1.05,1.05),n.stroke(),n.lineWidth=5,n.strokeStyle=t,n.stroke(),n.lineWidth=1.5,n.strokeStyle="#f0e8d0",n.beginPath(),n.moveTo(29,6),n.lineTo(29,58),n.stroke(),n.lineWidth=3,n.strokeStyle="#140c06",n.beginPath(),n.moveTo(10,32),n.lineTo(56,32),n.stroke(),i([[56,32],[48,27],[48,37]],"#d0d8e0");break;case"helm":n.beginPath(),n.moveTo(10,46),n.arc(32,36,22,Math.PI,0),n.lineTo(54,50),n.lineTo(10,50),n.closePath(),n.fillStyle=t,n.fill(),n.stroke(),i([[20,36],[44,36],[44,41],[20,41]],"#1a1410"),i([[30,14],[34,14],[34,4],[30,4]],"#c84030"),n.strokeStyle=r,n.lineWidth=2,n.beginPath(),n.arc(32,36,16,3.6,4.4),n.stroke();break;case"armor":i([[18,12],[26,8],[32,14],[38,8],[46,12],[56,22],[47,28],[47,57],[17,57],[17,28],[8,22]],t),n.strokeStyle=a,n.lineWidth=2,n.beginPath(),n.moveTo(32,16),n.lineTo(32,56),n.moveTo(18,38),n.lineTo(46,38),n.stroke();break;case"pants":i([[16,8],[48,8],[52,58],[37,58],[32,26],[27,58],[12,58]],t),i([[16,8],[48,8],[48,14],[16,14]],a);break;case"boots":i([[16,8],[32,8],[32,38],[52,44],[54,57],[16,57]],t),i([[14,52],[55,52],[55,58],[14,58]],a);break;case"gloves":i([[18,58],[16,30],[9,24],[13,18],[21,25],[21,9],[27,8],[28,24],[30,6],[36,6],[36,24],[39,9],[45,10],[44,26],[48,14],[53,16],[49,40],[46,58]],t),i([[17,50],[47,50],[46,58],[18,58]],a);break;case"ring":n.lineWidth=10,n.strokeStyle="#140c06",n.beginPath(),n.arc(32,38,15,0,7),n.stroke(),n.lineWidth=6,n.strokeStyle="#d8b050",n.stroke(),n.lineWidth=3,n.strokeStyle="#140c06",i([[32,8],[42,18],[32,28],[22,18]],t),n.fillStyle=r,n.fillRect(28,14,4,4);break;case"earring":n.lineWidth=4,n.strokeStyle="#d8b050",n.beginPath(),n.arc(32,16,8,Math.PI*.9,Math.PI*2.1),n.stroke(),n.lineWidth=3,n.strokeStyle="#140c06",i([[32,26],[42,40],[32,58],[22,40]],t),s(32,26,4,"#d8b050");break;case"necklace":n.lineWidth=4,n.strokeStyle="#d8b050",n.beginPath(),n.arc(32,14,22,.25,Math.PI-.25),n.stroke(),n.lineWidth=3,n.strokeStyle="#140c06",i([[32,34],[42,44],[32,58],[22,44]],t),s(32,34,4,"#d8b050");break;case"cloak":i([[22,8],[42,8],[54,57],[32,51],[10,57]],t),n.strokeStyle=a,n.lineWidth=2,n.beginPath(),n.moveTo(26,14),n.lineTo(20,52),n.moveTo(38,14),n.lineTo(44,52),n.stroke(),n.strokeStyle="#140c06",n.lineWidth=3,s(32,10,4.5,"#d8b050");break;case"pot":i([[27,8],[37,8],[37,20],[27,20]],"#c8a070"),n.beginPath(),n.moveTo(26,18),n.lineTo(38,18),n.lineTo(38,24),n.arc(32,40,17,-1.2,Math.PI+1.2),n.closePath(),n.fillStyle="#e8f0f8",n.fill(),n.stroke(),n.beginPath(),n.arc(32,40,14,.15,Math.PI-.15),n.closePath(),n.fillStyle=t,n.fill(),s(25,34,3,r);break;case"scroll":i([[14,16],[50,16],[50,48],[14,48]],t),s(14,32,6,"#c8a070"),s(50,32,6,"#c8a070"),n.strokeStyle="#8a6a3a",n.lineWidth=2;for(let o of[24,31,38])n.beginPath(),n.moveTo(22,o),n.lineTo(42,o),n.stroke();break}}var Tp={};function Bm(n,e,t){let i=n+e+t;if(Tp[i])return Tp[i];let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");if(t>=2){let a=r.createRadialGradient(32,32,2,32,32,34);a.addColorStop(0,Zp[t]+"66"),a.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)}return Fw(r,n,e),Tp[i]=s.toDataURL()}function po(n){let e=we[n];return Bm(Fm(n),e.color,Om(n))}var Bw={weapon:"sword",helm:"helm",armor:"armor",pants:"pants",boots:"boots",gloves:"gloves",ring:"ring",earring:"earring",necklace:"necklace",cloak:"cloak"};function zw(n){return Bm(n==="weapon"?Fm(Jt().wpn):Bw[n],"#6a6050",0)}var kx={STR:"\u529B\u91CF",DEX:"\u654F\u6377",INT:"\u667A\u529B",CON:"\u9AD4\u8CEA"},zm={knight:"STR",mage:"INT",archer:"DEX"};function jh(){let n=M.lv,e=M.cls||"knight",t={STR:9+Math.floor(n/6),DEX:9+Math.floor(n/6),INT:9+Math.floor(n/6),CON:10+Math.floor(n/5)};return t[zm[e]]=m_(),e==="knight"&&(t.CON+=2),t}function Hx(n){let e=zm[M.cls||"knight"];return n===e?"\u4E3B\u5C6C\u6027\uFF1A\u6BCF 2 \u9EDE +1 \u50B7\u5BB3\u8207\u547D\u4E2D":n==="CON"?"\u6BCF\u9EDE +2 \u6700\u5927\u751F\u547D":n==="DEX"?"\u6BCF 4 \u9EDE +1 \u547D\u4E2D":n==="INT"?"\u6BCF\u9EDE +1 \u6700\u5927\u9B54\u529B":"\u9A0E\u58EB\u4EE5\u5916\u7121\u6548\u679C"}function kw(){return(jh().CON-10)*2}function Hw(){return M.cls==="mage"?0:jh().INT-9}function Gw(){return M.cls==="archer"?0:Math.floor((jh().DEX-9)/4)}function km(){let n=d.buffs;d.buffs={};try{let[e,t]=nc(),s=(e+t)/2*(1+Yh()*.5)/fm(),r=0;for(let a in M.skills)r+=(M.skills[a].lv+4)*(On.indexOf(mn[a].tier)+1)*12;return Math.round(s*40+Cs()/pm()*1.5+cr()*.6+hm()*6+r)}finally{d.buffs=n}}var Tl=0,wp=0;function Vw(n,e){if(wp-=n,wp>0&&!e||(wp=.3,!M.cls))return;let t=km();if(Tl&&t>Tl&&_.state==="play"&&!_.fast){let i=oe("cpUp");i.textContent="+"+(t-Tl).toLocaleString(),i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}t!==Tl&&(Tl=t,St("cpV","text",t.toLocaleString()))}function Ww(n){if(!n)return;let e=n.getContext("2d");n.width=240,n.height=300,e.setTransform(2,0,0,2,0,0);let t=f=>M.eq[f]?we[M.eq[f].id].color:null,i=Jt().color;e.lineJoin="round",e.strokeStyle="#140c06",e.lineWidth=2;let s=(f,p)=>{e.beginPath(),f.forEach(([g,b],m)=>m?e.lineTo(g,b):e.moveTo(g,b)),e.closePath(),e.fillStyle=p,e.fill(),e.stroke()},r=e.createRadialGradient(60,80,5,60,80,70);r.addColorStop(0,"rgba(232,200,112,.22)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=r,e.fillRect(0,0,120,150),e.fillStyle="rgba(0,0,0,.35)",e.beginPath(),e.ellipse(60,142,30,5,0,0,7),e.fill(),t("cloak")&&s([[44,40],[76,40],[90,128],[60,122],[30,128]],Jp(t("cloak"),.85));let a=t("pants")||"#3a3a4a",o=t("boots")||"#4a3626";s([[46,86],[59,86],[57,126],[45,126]],a),s([[61,86],[74,86],[75,126],[63,126]],a),s([[43,122],[57,122],[58,140],[38,140]],o),s([[63,122],[77,122],[82,140],[62,140]],o);let c=t("armor")||i;s([[42,42],[78,42],[80,90],[40,90]],c),e.strokeStyle=Jp(c,.6),e.beginPath(),e.moveTo(60,46),e.lineTo(60,88),e.stroke(),e.strokeStyle="#140c06",s([[34,44],[42,42],[42,78],[34,78]],c),s([[78,42],[86,44],[86,78],[78,78]],c);let l=t("gloves")||"#e8c8a0";e.fillStyle=l,e.beginPath(),e.arc(38,82,6,0,7),e.fill(),e.stroke(),e.beginPath(),e.arc(82,82,6,0,7),e.fill(),e.stroke(),e.fillStyle="#e8c8a0",e.beginPath(),e.arc(60,28,13,0,7),e.fill(),e.stroke(),e.fillStyle="#140c06",e.fillRect(54,27,3,3),e.fillRect(63,27,3,3),t("helm")&&(e.beginPath(),e.moveTo(46,30),e.arc(60,28,15,Math.PI*1.02,-.02),e.lineTo(74,32),e.lineTo(46,32),e.closePath(),e.fillStyle=t("helm"),e.fill(),e.stroke()),t("necklace")&&(e.fillStyle=t("necklace"),e.beginPath(),e.arc(60,48,3.5,0,7),e.fill(),e.stroke()),t("earring")&&(e.fillStyle=t("earring"),e.beginPath(),e.arc(47,36,2.2,0,7),e.fill()),t("ring")&&(e.fillStyle=t("ring"),e.beginPath(),e.arc(82,82,2.5,0,7),e.fill());let u=qh().color,h=Fm(M.eq.weapon?M.eq.weapon.id:Jt().wpn);h==="sword"?(s([[86,78],[90,78],[92,20],[88,14],[84,20]],u),s([[80,76],[96,76],[96,80],[80,80]],"#c8a050")):h==="staff"?(e.lineWidth=4,e.strokeStyle="#8a5a2a",e.beginPath(),e.moveTo(88,138),e.lineTo(88,18),e.stroke(),e.lineWidth=2,e.strokeStyle="#140c06",e.fillStyle=u,e.beginPath(),e.arc(88,16,6,0,7),e.fill(),e.stroke()):(e.lineWidth=4,e.strokeStyle=u,e.beginPath(),e.arc(78,80,30,-1.1,1.1),e.stroke(),e.lineWidth=1,e.strokeStyle="#f0e8d0",e.beginPath(),e.moveTo(91,53),e.lineTo(91,107),e.stroke())}var Xw=["helm","necklace","armor","cloak","pants"],$w=["weapon","earring","gloves","ring","boots"],ht=null;function Qs(n){let e=we[n.id];return e.cls&&e.cls!==M.cls?!1:to(n)>to(M.eq[e.slot])}function jp(n,e,t={}){let i=t.sel?" sel":"";if(!n)return`<button class="cell empty${t.ghost?" ghost":""}${i}" ${e}>${t.ghost?`<img src="${t.ghost}" alt="">`:""}</button>`;let s=we[n.id],r=s.cls&&s.cls!==M.cls;return`<button class="cell t${Om(n)}${i}" ${e} title="${Ji(n)}"><img src="${po(n.id)}" alt="">${n.enh?`<i class="en">+${n.enh}</i>`:""}${t.up?'<b class="up">\u25B2</b>':""}${r?'<i class="lk">\u8077\u696D</i>':""}</button>`}function qw(n,e){let t=we[n.id],i=e?we[e.id]:{},s=e&&e.enh||0,r=n.enh||0,a=[],o=(c,l,u)=>{let h=l-u;h&&a.push(`<span class="${h>0?"up":"dn2"}">${c} ${h>0?"+":""}${h}</span>`)};return t.slot==="weapon"?(o("\u5E73\u5747\u50B7\u5BB3",(t.dice+1)/2+t.add+r,e?(i.dice+1)/2+i.add+s:0),o("\u547D\u4E2D",t.hit+r,e?i.hit+s:0)):(o("\u9632\u79A6",(t.ac||0)+(t.ac?r:0),(i.ac||0)+(i.ac?s:0)),o("\u751F\u547D",t.hp||0,i.hp||0),o("\u9B54\u529B",t.mp||0,i.mp||0),o("\u50B7\u5BB3",t.dmg||0,i.dmg||0),o("\u547D\u4E2D",t.hit||0,i.hit||0)),a.join("\u3000")||'<span style="opacity:.6">\u6578\u503C\u76F8\u540C</span>'}function Yw(){let n=$_();if(!ht)return`<div class="ihint">\u9EDE\u4E00\u4E0B\u683C\u5B50\u67E5\u770B\u7269\u54C1\u3002<b class="up">\u25B2</b> \u7DA0\u8272\u7BAD\u982D\uFF1D\u6BD4\u8EAB\u4E0A\u7A7F\u7684\u66F4\u597D\u3002${n?"\u5728\u81EA\u5DF1\u7684\u5546\u5E97\uFF0F\u6B66\u5668\u5E97\u9644\u8FD1\u53EF\u4EE5\u76F4\u63A5\u8CE3\u51FA\u3002":""}</div>`;if(ht.t==="con"){let a=we[ht.k],o=M.cons[ht.k]||0;return`<div class="ihead"><img src="${po(ht.k)}"><div><b style="color:${a.color}">${a.name}</b> \xD7${o}<br><small>${a.desc}</small></div></div><div class="ibtn"><button class="bb s" data-use="${ht.k}" ${o?"":"disabled"}>\u4F7F\u7528</button></div>`}let e=ht.t==="bag"?M.bag[ht.i]:M.eq[ht.k];if(!e)return`<div class="ihint">${ht.t==="eq"?`${kl[ht.k]}\uFF1A\u76EE\u524D\u6C92\u6709\u88DD\u5099\u3002\u80CC\u5305\u88E1\u9019\u500B\u90E8\u4F4D\u7684\u88DD\u5099\u6703\u986F\u793A\u5728\u4E0B\u9762\u3002`:""}</div>`+Gx(ht.k);let t=we[e.id],i=Om(e),s=t.cls&&t.cls!==M.cls,r=`<div class="ihead"><img src="${po(e.id)}" class="t${i}"><div><b style="color:${Zp[i]}">${Ji(e)}</b> <small style="color:${Zp[i]}">${Ow[i]}</small><br><small>${kl[t.slot]}\u30FB${Y_(e.id,e.enh)}</small>${s?`<br><small style="color:#ff9a7a">${or[t.cls].name}\u5C08\u7528</small>`:""}</div></div>`;if(ht.t==="bag"){let a=M.eq[t.slot];s||(r+=`<div class="icmp">\u548C\u8EAB\u4E0A\u7684${a?`\u300C${Ji(a)}\u300D`:"\uFF08\u7A7A\uFF09"}\u6BD4\u8F03\uFF1A${qw(e,a)}</div>`),r+=`<div class="ibtn">${s?"":`<button class="bb s" data-eq="${ht.i}">\u88DD\u5099</button>`}${n?`<button class="bb s alt" data-sell="${ht.i}">\u8CE3\u51FA ${Hm(e.id)} \u91D1</button>`:'<small style="opacity:.6">\u5546\u5E97\u9644\u8FD1\u624D\u80FD\u8CE3</small>'}</div>`}else r+=`<div class="ibtn">${ht.k==="weapon"?'<small style="opacity:.6">\u6B66\u5668\u4E0D\u80FD\u7A7A\u624B\uFF0C\u8ACB\u76F4\u63A5\u63DB\u4E0A\u5225\u628A</small>':`<button class="bb s alt" data-uneq="${ht.k}">\u5378\u4E0B</button>`}</div>`+Gx(ht.k);return r}function Gx(n){let e=M.bag.map((t,i)=>[t,i]).filter(([t])=>we[t.id].slot===n);return e.length?`<div class="sub">\u80CC\u5305\u88E1\u53EF\u63DB\u7684${kl[n]}</div><div class="cands">`+e.map(([t,i])=>jp(t,`data-bag="${i}"`,{up:Qs(t)})).join("")+"</div>":""}function Kw(n){let e=M.eq[n];return!e||n==="weapon"?!1:M.bag.length>=jr?(_.fast||ft("\u80CC\u5305\u5DF2\u6EFF"),!1):(M.bag.push(e),delete M.eq[n],d.maxhp=Cs(),d.maxmp=cr(),d.hp=Math.min(d.hp,d.maxhp),d.mp=Math.min(d.mp,d.maxmp),ar(),Te(`\u5378\u4E0B ${Ji(e)}`,"#c8f0ff"),_t("equip"),wt(),!0)}function Eh(){let n=!0,e=0,t=0;for(;n&&e++<30;){n=!1;for(let i=M.bag.length-1;i>=0;i--)if(Qs(M.bag[i])){Gm(i),n=!0,t++;break}}return t}function rc(){let n=Jt(),[e,t]=nc(),i=jh(),s=km(),r=$_(),a=m=>`<div class="eslot">${jp(M.eq[m],`data-es="${m}"`,{ghost:zw(m),sel:ht&&ht.t==="eq"&&ht.k===m})}<small>${kl[m]}</small></div>`,o='<div class="invWrap"><div class="invCol">';o+=`<div class="sec sDoll"><div class="sub">\u88DD\u5099\uFF08\u9EDE\u6B04\u4F4D\u67E5\u770B / \u66F4\u63DB\uFF09</div><div class="doll"><div class="dcol">${Xw.map(a).join("")}</div><div class="dmid"><canvas id="dollC"></canvas><div class="cpBox">\u6230\u529B ${s.toLocaleString()}</div><small>${n.name} Lv ${M.lv}\u30FB\u9632\u79A6 ${Xl()}\u30FB\u653B\u64CA ${e}~${t}</small></div><div class="dcol">${$w.map(a).join("")}</div></div></div>`;let c={lv:M.lv,ac:Math.round(M.lv/2)};o+=`<div class="sec sStats"><div class="sub">\u57FA\u672C\u5C6C\u6027</div><div class="attrG">${Object.keys(kx).map(m=>`<div class="at${m===zm[M.cls]?" main":""}" title="${Hx(m)}">${kx[m]}<b>${i[m]}</b><small>${Hx(m)}</small></div>`).join("")}</div>`,o+=`<div class="sub">\u6230\u9B25\u6578\u503C</div><div class="statG"><span>\u751F\u547D <b>${d.maxhp}</b></span><span>\u9B54\u529B <b>${d.maxmp}</b></span><span>\u653B\u64CA <b>${e}~${t}</b></span><span>\u547D\u4E2D <b>+${hm()}</b> <small>(\u540C\u7D1A\u7D04 ${Math.round(__(c)*100)}%)</small></span><span>\u66B4\u64CA\u7387 <b>${Math.round(Yh()*100)}%</b></span><span>\u9632\u79A6 AC <b>${Xl()}</b> <small>(\u53D7\u50B7 -${Math.round((1-pm())*100)}%)</small></span><span>\u653B\u901F <b>${(1/fm()).toFixed(2)}</b> \u6B21/\u79D2</span><span>\u79FB\u52D5 <b>${dm().toFixed(1)}</b> \u7C73/\u79D2</span><span>\u5C04\u7A0B <b>${n.ranged?n.range+" \u7C73":"\u8FD1\u6230"}</b></span><span>\u91D1\u5E63 <b>${M.gold}</b></span><span>\u64CA\u5012 <b>${M.kills}</b></span><span>\u5C0F\u9996\u9818 <b>${M.eliteKills}</b></span></div></div>`,o+='<div class="sec sSkill"><div class="sub">\u6280\u80FD\uFF08\u8D8A\u7528\u8D8A\u719F\u7DF4\uFF0C\u6700\u9AD8 Lv10\uFF09</div>';let l=!1;for(let m of On){let x=M.picks[m];if(!x)continue;l=!0;let S=mn[x],A=M.skills[x],v=A.lv>=10?100:A.xp/Wl(A.lv)*100;o+=`<div class="row"><span><b style="color:${S.fx}">${S.icon}</b> ${S.name} <b>Lv ${A.lv}</b> <small>${K_(S)}\u30FBMP ${S.mp}</small><br><small>${nm(S,A.lv)}</small><i class="skp"><i style="width:${v.toFixed(0)}%"></i></i><small>\u719F\u7DF4\u5EA6 ${A.lv>=10?"MAX":`${A.xp} / ${Wl(A.lv)}`}</small></span></div>`}l||(o+='<div class="row"><span style="opacity:.7">\u9084\u6C92\u6709\u6280\u80FD\u3002Lv5 \u8D77\u5230\u57FA\u5730\u7684\u300C\u9B54\u6CD5\u5E97\u300D\u4E09\u9078\u4E00\u3002</span></div>'),o+='</div></div><div class="invCol">';let u=M.bag.filter(Qs).length;o+=`<div class="sec sBag"><div class="sub bagH"><span>\u80CC\u5305 ${M.bag.length}/${jr}</span>${u?`<button class="bb s" id="bBest">\u4E00\u9375\u7A7F\u6700\u597D\uFF08${u}\uFF09</button>`:""}${r&&M.bag.some(m=>!Qs(m))?'<button class="bb s alt" id="bSellAll">\u8CE3\u6389\u6C92\u6709\u25B2\u7684</button>':""}</div>`,o+='<div class="bagG">'+im.map(m=>`<button class="cell t0 con${ht&&ht.t==="con"&&ht.k===m?" sel":""}" data-con="${m}" title="${we[m].name}"><img src="${po(m)}" alt=""><i class="cn">${M.cons[m]||0}</i></button>`).join("")+"</div>",o+='<div class="bagG">';for(let m=0;m<jr;m++){let x=M.bag[m];o+=jp(x,x?`data-bag="${m}"`:"disabled",{up:x&&Qs(x),sel:ht&&ht.t==="bag"&&ht.i===m})}o+="</div></div>",o+=`<div class="sec sInfo"><div id="invInfo">${Yw()}</div></div>`,o+="</div></div>";let h=oe("invBody"),f=h.parentElement.scrollTop;h.innerHTML=o,h.parentElement.scrollTop=f,Ww(oe("dollC"));let p=()=>rc();h.querySelectorAll("[data-es]").forEach(m=>m.onclick=()=>{ht={t:"eq",k:m.dataset.es},p()}),h.querySelectorAll("[data-bag]").forEach(m=>m.onclick=()=>{ht={t:"bag",i:+m.dataset.bag},p()}),h.querySelectorAll("[data-con]").forEach(m=>m.onclick=()=>{ht={t:"con",k:m.dataset.con},p()}),h.querySelectorAll("[data-eq]").forEach(m=>m.onclick=()=>{let x=+m.dataset.eq,S=we[M.bag[x].id].slot;Gm(x)&&(ht={t:"eq",k:S},p())}),h.querySelectorAll("[data-sell]").forEach(m=>m.onclick=()=>{Wh(+m.dataset.sell),ht=null,p()}),h.querySelectorAll("[data-uneq]").forEach(m=>m.onclick=()=>{Kw(m.dataset.uneq)&&p()}),h.querySelectorAll("[data-use]").forEach(m=>m.onclick=()=>{Yi(m.dataset.use),p()});let g=oe("bBest");g&&(g.onclick=()=>{let m=Eh();Te(`\u4E00\u9375\u7A7F\u6700\u597D\uFF1A\u63DB\u4E0A ${m} \u4EF6`,"#a0ffa0"),ht=null,p()});let b=oe("bSellAll");b&&(b.onclick=()=>{for(let m=M.bag.length-1;m>=0;m--)Qs(M.bag[m])||Wh(m);ht=null,p()})}function Hm(n){let e=we[n];return Math.max(5,Math.floor((e.price||[0,300,1200,3e3,6e3][e.tier||0])*.35))}function Gm(n){let e=M.bag[n];if(!e)return!1;let t=we[e.id];if(t.cls&&t.cls!==M.cls)return _.fast||ft(`${or[t.cls].name}\u624D\u80FD\u4F7F\u7528`),!1;let i=M.eq[t.slot];return M.eq[t.slot]=e,M.bag.splice(n,1),i&&M.bag.push(i),d.maxhp=Cs(),d.maxmp=cr(),d.hp=Math.min(d.hp,d.maxhp),d.mp=Math.min(d.mp,d.maxmp),ar(),Te(`\u88DD\u5099 ${Ji(e)}`,"#c8f0ff"),_t("equip"),wt(),Gt==="pInv"&&rc(),!0}function Wh(n){let e=M.bag[n];if(!e)return;let t=Hm(e.id);M.gold+=t,M.bag.splice(n,1),Te(`\u8CE3\u51FA ${Ji(e)}\uFF0C\u7372\u5F97 ${t} \u91D1\u5E63`,"#ffd84a"),_t("coin"),wt()}function kr(n,e=1){let t=we[n],i=t.price*e;if(M.gold<i)return _.fast||ft("\u91D1\u5E63\u4E0D\u8DB3"),!1;if(t.slot){if(M.bag.length>=jr)return _.fast||ft("\u80CC\u5305\u5DF2\u6EFF"),!1;M.bag.push({id:n,enh:0})}else M.cons[n]=(M.cons[n]||0)+e;return M.gold-=i,Te(`\u8CFC\u8CB7 ${t.name}${e>1?" \xD7"+e:""}\uFF08-${i} \u91D1\u5E63\uFF09`,"#ffd84a"),_t("coin"),wt(),!0}function Z_(){let n=rr();if(n>=9)return ft("\u5DF2\u7D93\u5F37\u5316\u5230\u6700\u9AD8"),!1;let e=tm(n);return M.gold<e?(_.fast||ft("\u91D1\u5E63\u4E0D\u8DB3"),!1):(M.gold-=e,M.eq.weapon.enh=n+1,ar(),Te(`${we[M.eq.weapon.id].name} \u5F37\u5316\u6210\u529F\uFF01+${n+1}`,"#9ad8ff"),_t("lvl"),_.fast||on(d.x,1.2,d.z,30,4,"#9ad8ff",.8,.35,-2,1),wt(),!0)}function Vm(n){let e=mn[n];return!e||e.cls!==M.cls||M.lv<e.tier||M.picks[e.tier]?!1:!_.freeBuild&&!qm(e.tier)?(_.fast||ft("\u9B54\u6CD5\u5E97\u7B49\u7D1A\u4E0D\u8DB3"),!1):(M.picks[e.tier]=n,M.skills[n]={lv:1,xp:0},Zl(),wt(),Te(`\u5B78\u6703\u4E86 ${e.name}\uFF01\uFF08\u5FEB\u6377\u9375 ${On.indexOf(e.tier)+1}\uFF09`,"#d8a0ff"),_t("lvl"),_.fast||(cn(`\u5B78\u6703 ${e.name}\uFF01<small>\u5FEB\u6377\u9375 ${On.indexOf(e.tier)+1}\u30FB\u8D8A\u7528\u8D8A\u719F\u7DF4</small>`,2.2),Es(d.x,d.z,1.1,6,1,"#c87aff",!1,.5)),_.statLog&&_.statLog.push({learn:n,lv:M.lv,t:_.t}),!0)}var Wm=[];for(let n=0;n<8;n++){let e=document.createElement("button");e.className="hk",e.innerHTML=`<span class="ic"></span><span class="kn">${n+1}</span><span class="cnt"></span><span class="nm"></span><i class="cdw"></i><i class="skb"><i></i></i>`,e.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),lr(),vm(n),e.classList.add("press"),setTimeout(()=>e.classList.remove("press"),120)}),oe("hotbar").appendChild(e),Wm.push({b:e,i:n,ic:e.querySelector(".ic"),nm:e.querySelector(".nm"),cnt:e.querySelector(".cnt"),cdw:e.querySelector(".cdw"),skb:e.querySelector(".skb i")})}function Zl(){for(let n of Wm)if(n.i<4){let e=M.picks[On[n.i]],t=e?mn[e]:null;n.sk=t,n.it=null,n.ic.textContent=t?t.icon:"\u9396",n.ic.style.color=t?t.fx:"#8a7a6a",n.nm.textContent=t?t.name:`Lv${On[n.i]}`,n.b.classList.toggle("locked",!t),n.b.classList.toggle("learn",!t&&M.lv>=On[n.i])}else{let e=im[n.i-4],t=we[e];n.it=e,n.sk=null,n.ic.textContent=e==="home"?"\u6372":t.name[0],n.ic.style.color=t.color,n.nm.textContent=t.name.replace("\u85E5\u6C34","").replace("\u6372\u8EF8","\u6372")}}function Xm(){let n=ut(),e=`<div class="stats">${n?`\u6750\u6599\uFF1A${Qh()}\u3000\u91D1\u5E63 ${M.gold}`:"\u5148\u653E\u4E0B<b>\u4E3B\u57FA\u5730</b>\uFF08\u514D\u8CBB\uFF09\u3002\u4E0D\u80FD\u653E\u5728\u602A\u7269\u5DE2\u7A74\u9644\u8FD1\uFF08\u5730\u584A\u4E2D\u592E\u7684\u77F3\u5708\uFF09\uFF0C\u653E\u597D\u7684\u90A3\u4E00\u683C\u6703\u8B8A\u6210\u4F60\u7684\u9818\u5730\u3002"}</div>`;e+=`<div class="ihint" style="margin:6px 0">${ta?"\u9EDE\u5730\u9762\u9078\u4F4D\u7F6E \u2192 \u6309\u300C\u78BA\u8A8D\u300D\u653E\u7F6E\uFF1B\u570D\u6B04\u53EF\u4EE5\u9023\u7E8C\u653E\u3001\u53EF\u65CB\u8F49\u3002":"\u6ED1\u9F20\u79FB\u52D5\u9078\u4F4D\u7F6E\u3001\u5DE6\u9375\u653E\u7F6E\u3001R \u65CB\u8F49\u3001\u53F3\u9375\u6216 Esc \u53D6\u6D88\u3002\u570D\u6B04\u53EF\u4EE5\u9023\u7E8C\u653E\u3002"}\u53EA\u80FD\u84CB\u5728\u85CD\u8272\u7684\u81EA\u5DF1\u9818\u5730\u5167\u3002</div>`;for(let i of tw){if(i==="main"&&n||i!=="main"&&!n)continue;let s=De[i],r=i==="main"?{}:s.cost[0],a=M.blds.filter(o=>o.t===i).length;e+=`<div class="row"><span><b>${s.name}</b>${a?` <small>\u5DF2\u84CB ${a}</small>`:""}<br><small>${s.desc}</small><br><small style="color:${Ci(r)?"#a0ffb0":"#ff9a8a"}">${Mn(r)}</small></span><span><button class="bb s" data-bt="${i}" ${Ci(r)?"":"disabled"}>\u5EFA\u9020</button></span></div>`}n&&(e+=`<div class="row"><span><b>\u9077\u57CE</b> <small>\u514D\u8CBB\u6B21\u6578 ${M.relocFree}\u30FB\u9077\u57CE\u5377\u8EF8 ${M.cons.reloc||0}</small><br><small>\u628A\u4E3B\u57FA\u5730\uFF08\u548C\u6240\u6709\u5EFA\u7BC9\uFF09\u642C\u5230\u81EA\u5DF1\u7684\u9818\u5730\u6216\u66F4\u5167\u5708\u7684\u7A7A\u5730</small></span><span><button class="bb s alt" id="bReloc" ${M.relocFree>0||M.cons.reloc>0?"":"disabled"}>\u9077\u57CE</button></span></div>`),oe("buildBody").innerHTML=e,oe("buildBody").querySelectorAll("[data-bt]").forEach(i=>i.onclick=()=>ho(i.dataset.bt));let t=oe("bReloc");t&&(t.onclick=()=>ho("main",!0))}function Qh(){return["wood","stone","iron","crystal"].map(n=>`<span style="color:${Xh[n]}">${Gl[n][0]} ${M.mat[n]||0}</span>`).join(" ")}var J_=null;function j_(n){if(n.t==="shop"&&!n.ruin)return Wr({id:"pot",name:`\u5546\u5E97 Lv${n.lv}`,bld:n});if(n.t==="smith"&&!n.ruin)return Wr({id:"gear",name:`\u6B66\u5668\u5E97 Lv${n.lv}`,bld:n});if(n.t==="magic"&&!n.ruin)return $m(n);J_=n,Hr(),xi("pBld")}function Zw(n){let e=De[n.t],t=Math.min(3,R_(n.t)),i=`<div class="stats"><b>${e.name} Lv${n.lv}</b>${n.ruin?' <b style="color:#ff8a7a">\uFF08\u5EE2\u589F\uFF09</b>':""}\u3000\u8010\u4E45 ${Math.ceil(n.hp)} / ${Rn(n)}<br><small>${e.desc}</small></div>`;if(n.ruin){let s=Kl(n);return i+=`<div class="row"><span>\u4FEE\u5FA9\u5EE2\u589F\uFF08\u7D04\u91CD\u84CB\u7684 40%\uFF09<br><small>${Mn(s)}</small></span><span><button class="bb s" data-act="repair">\u4FEE\u5FA9</button></span></div>`,i}if(n.hp<Rn(n)){let s=Kl(n);i+=`<div class="row"><span>\u4FEE\u7406<br><small>${Mn(s)}\uFF08\u767D\u5929\u4E5F\u6703\u6162\u6162\u81EA\u5DF1\u56DE\u5FA9\uFF09</small></span><span><button class="bb s alt" data-act="repair">\u4FEE\u7406</button></span></div>`}if(n.lv<3){let s=e.cost[n.lv];i+=`<div class="row"><span>\u5347\u7D1A\u5230 Lv${n.lv+1}${n.lv>=t?`<br><small style="color:#ff9a8a">\u9700\u8981\u4E3B\u57FA\u5730 Lv${n.lv+1}</small>`:`<br><small>${Mn(s)}</small>`}</span><span><button class="bb s" data-act="up" ${n.lv>=t||!Ci(s)?"disabled":""}>\u5347\u7D1A</button></span></div>`}return i}function Hr(){let n=J_;if(!n)return;let e=Zw(n);if(!n.ruin){if(n.t==="main"){let i=Lm();e+=`<div class="sub">\u5009\u5EAB</div><div class="row"><span>${Qh()}\u3000\u91D1\u5E63 ${M.gold}</span></div><div class="sub">\u9818\u5730\u7522\u51FA\uFF08\u6BCF\u5206\u9418\uFF09</div><div class="row"><span>${Mn(i)}<br><small>\u9818\u5730 ${Object.values(M.tiles).filter(s=>s==="p").length} \u683C\u30FB\u96E2\u7DDA\u6642\u4EE5 50% \u7E7C\u7E8C\u751F\u7522\uFF08\u6700\u591A 8 \u5C0F\u6642\uFF09</small></span></div>`,e+=`<div class="sub">\u9632\u5B88\u7D00\u9304</div><div class="row"><span>\u7B2C ${M.day} \u5929 ${Nm()}\u30FB\u9023\u7E8C\u5931\u6557 ${M.base.losses||0} \u6B21\uFF082 \u6B21\u6703\u8B93\u53D7\u640D\u5EFA\u7BC9\u964D\u7D1A\uFF09<br><small>\u6BCF 7 \u5929\u6709\u4E00\u6B21\u5927\u578B\u8972\u64CA</small></span></div>`}if(n.t==="barracks"){let i=De.barracks.cap[n.lv-1],s=_.units.filter(r=>r.s.mode==="follow").length;e+=`<div class="sub">\u8A13\u7DF4\u58EB\u5175 ${M.units.length} / ${i}</div>`;for(let r of nw){let a=Hh(r),o=Fn[r],c=Ol(r);e+=`<div class="row${c?"":" dim"}"><span><b>${o.name}</b> <small>\u751F\u547D ${a.hp}\u30FB${o.heal?`\u6CBB\u7642 ${a.heal[0]}~${a.heal[1]}`:`\u50B7\u5BB3 ${a.dmg[0]}~${a.dmg[1]}`}${a.ac?"\u30FB\u6E1B\u50B7 "+a.ac:""}</small><br><small>${o.desc}\u30FB${c?Mn(o.cost):`<b style="color:#ff9a8a">${A_(r)}</b>`}</small></span><span><button class="bb s" data-train="${r}" ${!c||M.units.length>=i||!Ci(o.cost)?"disabled":""}>\u8A13\u7DF4</button></span></div>`}_.units.length&&(e+=`<div class="sub">\u6211\u7684\u58EB\u5175\uFF08\u96A8\u884C ${s} / ${zh}\uFF09</div>`),_.units.forEach((r,a)=>{let o=Fn[r.k];e+=`<div class="row"><span>${o.name} ${r.dead?`<small style="color:#ff9a8a">\u9663\u4EA1\u30FB\u91CD\u65B0\u8A13\u7DF4 ${Mn(kh(r.k))}</small>`:`<small>${Math.ceil(r.hp)}/${r.maxhp}\u30FB${r.s.mode==="tower"?"\u99D0\u5B88\u9632\u79A6\u5854":r.s.mode==="follow"?"\u96A8\u884C\u4E2D":"\u5B88\u5BB6"}</small>`}</span><span>${r.dead?`<button class="bb s" data-re="${a}" ${Ci(kh(r.k))?"":"disabled"}>\u91CD\u65B0\u8A13\u7DF4</button>`:r.s.mode==="tower"?"":`<button class="bb s ${r.s.mode==="follow"?"":"alt"}" data-fol="${a}">${r.s.mode==="follow"?"\u7559\u5B88":"\u96A8\u884C"}</button>`}</span></div>`}),M.units.length&&(e+='<div class="row"><span><small>\u63D2\u65D7\u4F54\u9818\u6642\u5E36 3 \u540D\u58EB\u5175\u6700\u6709\u7528\uFF1B\u5F13\u5175\u53EF\u4EE5\u9032\u99D0\u9632\u79A6\u5854</small></span><span><button class="bb s alt" data-mode="guard">\u5168\u90E8\u5B88\u5BB6</button><button class="bb s" data-mode="follow">\u5E36 3 \u540D\u96A8\u884C</button></span></div>')}if(n.t==="tower"){let i=_.units.filter(s=>s.s.tw===n.id).length;e+=`<div class="sub">\u99D0\u5B88\u5F13\u5175 ${i} / 2</div><div class="row"><span>\u50B7\u5BB3 ${Math.round(De.tower.dmg[n.lv-1]*(1+.6*i))}\uFF0F\u767C\u30FB\u5C04\u7A0B ${De.tower.range}</span><span><button class="bb s" data-act="gar" ${i>=2?"disabled":""}>\u6D3E\u5F13\u5175</button>${i?'<button class="bb s alt" data-act="ungar">\u64A4\u51FA</button>':""}</span></div>`}n.t==="canteen"&&(e+=`<div class="row"><span>\u76EE\u524D\u6548\u679C\uFF1A\u6BCF\u79D2\u56DE\u8840 +${De.canteen.regen[n.lv-1]}\u30FB\u6253\u602A\u7D93\u9A57 +${Math.round(De.canteen.xp[n.lv-1]*100)}%</span></div>`)}n.t!=="main"&&(e+='<div class="row"><span><small>\u62C6\u9664\uFF08\u4E0D\u9000\u6750\u6599\uFF09</small></span><span><button class="bb s alt" data-act="del">\u62C6\u9664</button></span></div>'),oe("bldTitle").textContent=De[n.t].name,oe("bldBody").innerHTML=e;let t=i=>oe("bldBody").querySelectorAll(i);t("[data-act]").forEach(i=>i.onclick=()=>{let s=i.dataset.act;if(s==="repair"&&wm(n),s==="up"&&Tm(n),s==="gar"&&Rm(n.id),s==="ungar"&&mw(n.id),s==="del"){uw(n),ti();return}Hr()}),t("[data-train]").forEach(i=>i.onclick=()=>{Em(i.dataset.train),Hr()}),t("[data-re]").forEach(i=>i.onclick=()=>{Am(+i.dataset.re),Hr()}),t("[data-fol]").forEach(i=>i.onclick=()=>{U_(+i.dataset.fol),Hr()}),t("[data-mode]").forEach(i=>i.onclick=()=>{Fl(i.dataset.mode),Hr()})}function Wr(n){let e=n.bld,t=e?e.lv:1,i=n.id==="pot";oe("shopTitle").textContent=n.name;let s=`<div class="stats">\u91D1\u5E63 <b>${M.gold}</b>\u3000${Qh()}</div>`,r;i?r=["red","blue","home"].concat(t>=2?["orange"]:[]):r=Object.keys(we).filter(l=>we[l].cls===M.cls&&we[l].tier>=1&&we[l].tier<=t&&we[l].price).concat(n_.filter(l=>we[l].tier<=t)),i||(s+='<div class="sub">\u6B66\u5668</div>');let a="weapon";for(let l of r){let u=we[l];!i&&u.slot!==a&&u.slot!=="weapon"&&(a==="weapon"&&(s+='<div class="sub">\u9632\u5177\u8207\u98FE\u54C1</div>'),a=u.slot),s+=`<div class="row"><span><img class="sic" src="${po(l)}">${u.name} <small>${u.price} \u91D1</small><br><small>${u.slot?kl[u.slot]+"\u30FB":""}${Y_(l)}</small></span><span>`+(i?`<button class="bb s" data-buy="${l}" data-n="1">\u8CB71</button><button class="bb s" data-buy="${l}" data-n="10">\u8CB710</button>`:`<button class="bb s" data-buy="${l}" data-n="1">\u8CFC\u8CB7</button>`)+"</span></div>"}if(i&&(s+=`<div class="row"><span><img class="sic" src="${Bm("scroll","#c8a0ff",3)}"><b>\u9077\u57CE\u5377\u8EF8</b> <small style="color:#ffb060">\u4ED8\u8CBB\u9053\u5177(\u6E2C\u8A66)\u30FB\u6E2C\u8A66\u671F\u9593\u514D\u8CBB</small><br><small>\u628A\u4E3B\u57FA\u5730\u8207\u6240\u6709\u5EFA\u7BC9\u642C\u5230\u81EA\u5DF1\u7684\u9818\u5730\u6216\u66F4\u5167\u5708\u7684\u7A7A\u5730\u3002\u6301\u6709 ${M.cons.reloc||0}</small></span><span><button class="bb s" id="bBuyReloc">\u9818\u53D6</button></span></div>`),!i){let l=rr(),u=t*3;s+=`<div class="sub">\u6B66\u5668\u5F37\u5316\uFF08\u6B66\u5668\u5E97 Lv${t} \u4E0A\u9650 +${u}\uFF09</div><div class="row"><span>${Ji(M.eq.weapon)} \u2192 +${l+1}<br><small>\u6BCF\u6B21 +1 \u50B7\u5BB3\u3001+1 \u547D\u4E2D\uFF08\u5FC5\u5B9A\u6210\u529F\uFF09</small></span><span><button class="bb s" id="bEnh" ${l>=u?"disabled":""}>${tm(l)} \u91D1</button></span></div>`,s+='<div class="ihint">\u5347\u7D1A\u6B66\u5668\u5E97\u53EF\u4EE5\u8CB7\u5230\u66F4\u9AD8\u968E\u7684\u88DD\u5099\u3002</div>'}M.bag.length&&(s+='<div class="sub">\u8CE3\u51FA\u80CC\u5305\u88DD\u5099</div>',M.bag.forEach((l,u)=>{s+=`<div class="row"><span><img class="sic" src="${po(l.id)}">${Ji(l)}${Qs(l)?' <b class="up">\u25B2</b>':""}</span><span><button class="bb s alt" data-sell="${u}">\u8CE3 ${Hm(l.id)}</button></span></div>`})),oe("shopBody").innerHTML=s,xi("pShop"),oe("shopBody").querySelectorAll("[data-buy]").forEach(l=>l.onclick=()=>{kr(l.dataset.buy,+l.dataset.n),Wr(n)}),oe("shopBody").querySelectorAll("[data-sell]").forEach(l=>l.onclick=()=>{Wh(+l.dataset.sell),Wr(n)});let o=oe("bEnh");o&&(o.onclick=()=>{Z_(),Wr(n)});let c=oe("bBuyReloc");c&&(c.onclick=()=>{M.cons.reloc=(M.cons.reloc||0)+1,Te("\u9818\u53D6 \u9077\u57CE\u5377\u8EF8 \xD71\uFF08\u4ED8\u8CBB\u9053\u5177\u6E2C\u8A66\u30FB\u514D\u8CBB\uFF09","#c8a0ff"),wt(),Wr(n)})}function $m(n){n=n||M.blds.find(s=>s.t==="magic"&&!s.ruin);let e=n?n.lv:0,t=e?De.magic.tiers[e-1]:[];oe("shopTitle").textContent=`\u9B54\u6CD5\u5E97 Lv${e}`;let i='<div class="stats">\u6BCF\u5230 <b>Lv5\uFF0F10\uFF0F20\uFF0F30</b> \u53EF\u4EE5\u5B78\u4E00\u500B\u65B0\u6280\u80FD\uFF0C<b>\u4E09\u9078\u4E00</b>\u3002\u9B54\u6CD5\u5E97 Lv1 \u958B\u653E Lv5/10 \u6280\u80FD\uFF0CLv2 \u958B\u653E Lv20\uFF0CLv3 \u958B\u653E Lv30\u3002<br>\u6280\u80FD\u8D8A\u5E38\u7528\u8D8A\u719F\u7DF4\uFF08\u6700\u9AD8 Lv10\uFF09\u3002</div>';for(let s of On){let r=M.picks[s],a=t.includes(s),o=M.lv>=s&&!r&&a;i+=`<div class="sub">Lv${s} \u6280\u80FD${M.lv<s?"\uFF08\u7B49\u7D1A\u4E0D\u8DB3\uFF09":r?"":a?"\u30FB\u8ACB\u9078\u4E00\u500B \u2605":"\uFF08\u9B54\u6CD5\u5E97\u7B49\u7D1A\u4E0D\u8DB3\uFF09"}</div>`;for(let c of y_(M.cls,s)){let l=r===c.id;i+=`<div class="row${r&&!l||M.lv<s?" dim":""}"><span><b style="color:${c.fx}">${c.icon}</b> ${c.name} <small>${K_(c)}\u30FBMP ${c.mp}\u30FB\u51B7\u537B ${c.cd} \u79D2</small><br><small>${nm(c,l?Hp(c.id):1)}</small></span><span>${o?`<button class="bb s" data-learn="${c.id}">\u5B78\u7FD2</button>`:l?`<b class="up">Lv ${Hp(c.id)}</b>`:""}</span></div>`}}oe("shopBody").innerHTML=i,xi("pShop"),oe("shopBody").querySelectorAll("[data-learn]").forEach(s=>s.onclick=()=>{Vm(s.dataset.learn),$m(n)})}function qm(n){let e=uo("magic");return e&&De.magic.tiers[e-1].includes(n)}var Za=null;function Ym(){_.state!=="play"&&_.state!=="dead"||(xi("pMap"),Km())}function Km(){let n=oe("bigMap"),e=Math.floor(Math.min(innerWidth*.92-20,innerHeight-150,620));n.style.width=n.style.height=e+"px";let t=Math.min(2,devicePixelRatio||1);n.width=n.height=e*t;let i=n.getContext("2d");i.setTransform(t,0,0,t,0,0);let s=e/pt;for(let l of Qe){let u=l.i*s,h=l.j*s,f=Il[l.ring];i.fillStyle=`rgb(${f[0]*200|0},${f[1]*200|0},${f[2]*200|0})`,i.fillRect(u,h,s,s);let p=Mm(l.owner);p&&(i.fillStyle=p+"99",i.fillRect(u+1,h+1,s-2,s-2)),i.strokeStyle="rgba(0,0,0,.35)",i.lineWidth=1,i.strokeRect(u+.5,h+.5,s-1,s-1),i.fillStyle="rgba(0,0,0,.55)",i.font=`${Math.max(8,s*.22)}px sans-serif`,i.textAlign="left",i.fillText(String(l.ring),u+2,h+s*.26),l.owner===null&&!l.gDead&&l.ring>1&&(i.fillStyle="#8a1a1a",i.beginPath(),i.arc(u+s*.5+(l.lair.x-l.cx)/kt*s,h+s*.5+(l.lair.z-l.cz)/kt*s,Math.max(2,s*.07),0,7),i.fill())}i.strokeStyle="rgba(40,20,0,.6)",i.lineWidth=2;for(let l=1;l<=6;l++){let u=(ws-l+1)*s-s,h=(2*l-1)*s+2*s;i.strokeRect((ws-l)*s,(ws-l)*s,(2*l+1)*s,(2*l+1)*s)}i.textAlign="center",i.font=`bold ${Math.max(9,s*.24)}px sans-serif`,M.ai.forEach((l,u)=>{if(!l.alive)return;let h=Qe[l.base],f=(h.i+.5)*s,p=(h.j+.5)*s;Vx(i,f,p,s*.28,rt[u].c),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=3,i.strokeText(`${rt[u].n} Lv${l.lv}`,f,p+s*.48),i.fillText(`${rt[u].n} Lv${l.lv}`,f,p+s*.48)});let r=ut(),a=l=>(l/kt+pt/2)*s;if(r&&(Vx(i,a(r.x),a(r.z),s*.3,Qr),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=3,i.strokeText("\u6211\u7684\u57FA\u5730",a(r.x),a(r.z)+s*.48),i.fillText("\u6211\u7684\u57FA\u5730",a(r.x),a(r.z)+s*.48)),_.cap){let l=_.cap.t;i.fillStyle="#fff",i.fillText("\u2691",(l.i+.5)*s,(l.j+.6)*s)}if(M.aiAtk&&r){let l=Qe[M.ai[M.aiAtk.ai].base],u=1-M.aiAtk.left/Kp,h=(l.i+.5)*s,f=(l.j+.5)*s,p=a(r.x),g=a(r.z);i.strokeStyle="#ff3030",i.setLineDash([6,4]),i.lineWidth=2,i.beginPath(),i.moveTo(h,f),i.lineTo(p,g),i.stroke(),i.setLineDash([]),i.fillStyle="#ff3030",i.beginPath(),i.arc(h+(p-h)*u,f+(g-f)*u,5,0,7),i.fill()}if(_.aiCap&&Math.floor(_.t*3)%2){let l=_.aiCap.t;i.strokeStyle="#ff3030",i.lineWidth=3,i.strokeRect(l.i*s+2,l.j*s+2,s-4,s-4)}i.save(),i.translate(a(d.x),a(d.z)),i.rotate(-d.face+Math.PI),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-7),i.lineTo(5,6),i.lineTo(-5,6),i.closePath(),i.fill(),i.stroke(),i.restore(),Za&&(i.strokeStyle="#fff",i.lineWidth=2,i.strokeRect(Za.i*s+1,Za.j*s+1,s-2,s-2));let o=Object.values(M.tiles).filter(l=>l==="p").length,c=`<span class="lgi" style="background:${Qr}"></span>\u4F60 ${o} \u683C\u3000`+M.ai.map((l,u)=>`<span class="lgi" style="background:${rt[u].c}"></span>${rt[u].n} Lv${l.lv} ${l.tiles.length} \u683C${l.alive?"":"\uFF08\u91CD\u5EFA\u4E2D\uFF09"}`).join("\u3000");if(c+=`<br><small>\u6578\u5B57\uFF1D\u7B2C\u5E7E\u74B0\uFF087 \u6700\u5916\u5708\u6700\u7C21\u55AE\uFF0C1 \u662F\u4E2D\u5FC3\u7684\u5DE8\u50CF\u738B\u5EA7\uFF09\u30FB\u7D05\u9EDE\uFF1D\u5B88\u8B77\u8005\u9084\u5728${M.aiAtk?`\u30FB<b style="color:#ff8a7a">${rt[M.aiAtk.ai].n} \u884C\u8ECD\u4E2D ${Math.ceil(M.aiAtk.left)} \u79D2</b>`:""}</small>`,Za){let l=Za;c+=`<div class="row" style="margin-top:6px"><span><b>${An(l)}</b> \u7B2C ${l.ring} \u74B0\u30FB\u5EFA\u8B70 Lv${ir[l.ring]}+<br><small>\u64C1\u6709\u8005\uFF1A${l.owner==="p"?"\u4F60":typeof l.owner=="number"?rt[l.owner].n:"\u7121\uFF08\u602A\u7269\uFF09"}\u30FB\u7522\u51FA/\u5206\uFF1A${Mn(em[l.ring])}\u30FB\u8CC7\u6E90\u9EDE ${l.nodes.length} \u500B\uFF08${[...new Set(l.nodes.map(u=>Gl[u.type]))].join("\u3001")}\uFF09</small></span></div>`}oe("mapLegend").innerHTML=c}function Vx(n,e,t,i,s){n.fillStyle=s,n.strokeStyle="#000",n.lineWidth=1.5,n.beginPath();for(let r=0;r<10;r++){let a=r*Math.PI/5-Math.PI/2,o=r%2?i*.45:i;n.lineTo(e+Math.cos(a)*o,t+Math.sin(a)*o)}n.closePath(),n.fill(),n.stroke()}oe("bigMap").addEventListener("pointerdown",n=>{let e=oe("bigMap").getBoundingClientRect(),t=Math.floor((n.clientX-e.left)/e.width*pt),i=Math.floor((n.clientY-e.top)/e.height*pt);Za=Qe[Zt(i,0,pt-1)*pt+Zt(t,0,pt-1)],Km()});var Q_=oe("mm"),ze=Q_.getContext("2d"),Ep=0,Jw=Qe.map(n=>{let e=Il[n.ring];return`rgb(${e[0]*210|0},${e[1]*210|0},${e[2]*210|0})`});function jw(){if(!M.blds)return;let n=Q_.width,e=70,t=n/(e*2),i=a=>(a-d.x+e)*t,s=a=>(a-d.z+e)*t;ze.fillStyle="#20180c",ze.fillRect(0,0,n,n);for(let a of Qe){if(Math.abs(a.cx-d.x)>e+kt||Math.abs(a.cz-d.z)>e+kt)continue;let o=i(a.cx-kt/2),c=s(a.cz-kt/2),l=kt*t;ze.fillStyle=Jw[a.id],ze.fillRect(o,c,l,l);let u=Mm(a.owner);u&&(ze.fillStyle=u+"66",ze.fillRect(o,c,l,l)),ze.strokeStyle="rgba(0,0,0,.4)",ze.strokeRect(o,c,l,l),a.owner===null&&!a.gDead&&a.ring>1&&(ze.strokeStyle="#8a1a1a",ze.lineWidth=2,ze.beginPath(),ze.arc(i(a.lair.x),s(a.lair.z),4,0,7),ze.stroke(),ze.lineWidth=1)}for(let a of M.blds){if(Math.abs(a.x-d.x)>e||Math.abs(a.z-d.z)>e)continue;ze.fillStyle=a.ruin?"#3a3028":a.t==="main"?"#4a8aff":a.t==="wall"?"#c8b088":"#a8c8ff";let o=a.t==="main"?7:a.t==="wall"?2:4;ze.fillRect(i(a.x)-o/2,s(a.z)-o/2,o,o)}for(let a of _.mobs)if(a.alive&&Math.abs(a.x-d.x)<e&&Math.abs(a.z-d.z)<e)if(a.hero||a.aiSol||a.static){ze.fillStyle=rt[a.ai].c;let o=a.static?8:a.hero?5:3;ze.fillRect(i(a.x)-o/2,s(a.z)-o/2,o,o)}else a.boss?(ze.fillStyle="#ff2a1a",ze.beginPath(),ze.arc(i(a.x),s(a.z),5,0,7),ze.fill()):a.elite?(ze.fillStyle="#ffb020",ze.fillRect(i(a.x)-2.5,s(a.z)-2.5,5,5)):(ze.fillStyle=a.raid?"#ff40ff":a.aggro?"#e0302a":"#e8d040",ze.fillRect(i(a.x)-1.5,s(a.z)-1.5,3,3));for(let a of _.units)!a.dead&&a.s.mode!=="tower"&&(ze.fillStyle="#80c0ff",ze.fillRect(i(a.x)-1.5,s(a.z)-1.5,3,3));for(let a of ef())a.amt>0&&(ze.fillStyle=Xh[a.type],ze.fillRect(i(a.x)-1.5,s(a.z)-1.5,3,3));let r=ut();if(r&&(Math.abs(r.x-d.x)>e||Math.abs(r.z-d.z)>e)){let a=Math.atan2(r.z-d.z,r.x-d.x),o=n/2+Math.cos(a)*(n/2-8),c=n/2+Math.sin(a)*(n/2-8);ze.fillStyle=Qr,ze.strokeStyle="#fff",ze.beginPath(),ze.arc(o,c,5,0,7),ze.fill(),ze.stroke()}ze.save(),ze.translate(n/2,n/2),ze.rotate(-d.face+Math.PI),ze.fillStyle="#fff",ze.strokeStyle="#000",ze.lineWidth=1,ze.beginPath(),ze.moveTo(0,-6),ze.lineTo(4,5),ze.lineTo(-4,5),ze.closePath(),ze.fill(),ze.stroke(),ze.restore()}function ef(){let n=Vt(d.x,d.z),e=[];for(let t=-1;t<=1;t++)for(let i=-1;i<=1;i++){let s=n.i+i,r=n.j+t;if(!(s<0||r<0||s>=pt||r>=pt))for(let a of Qe[r*pt+s].nodes)e.push(a)}return e}var Wx={wood:pi([xe(ei,8015912,0,.35,0,.5,.7,.5),xe(ei,10119736,.5,.2,.4,.22,1.3,.22,1.57,0,.3),xe(ei,10119736,-.4,.2,.5,.2,1.2,.2,1.57,0,-.5),xe(dh,4880948,0,1.2,0,.5,.8,.5)]),stone:pi([xe(Ts,11053216,0,.5,0,.9,.7,.9),xe(Ts,10000528,.7,.3,.3,.5,.45,.5)]),iron:pi([xe(Ts,5918800,0,.5,0,.9,.75,.9),xe(xt,14711354,.3,.8,.5,.25,.25,.25,.5,.5,0),xe(xt,14711354,-.4,.6,.3,.2,.2,.2,.2,.8,0)]),crystal:pi([xe(new cs(1,0),7002367,0,.9,0,.35,.9,.35),xe(new cs(1,0),9103615,.4,.5,.2,.22,.55,.22,0,0,.4),xe(new cs(1,0),5947632,-.35,.45,-.1,.2,.5,.2,0,0,-.4)])},Rl={};for(let n in Wx){let e=new It(Wx[n],new je({vertexColors:!0,emissive:n==="crystal"?1060928:0}),120);e.frustumCulled=!1,e.count=0,We.add(e),Rl[n]=e}function ev(){return pi([xe(xt,3816008,-.13,.35,0,.16,.7,.2),xe(xt,3816008,.13,.35,0,.16,.7,.2),xe(xt,15263984,0,1,0,.55,.65,.32),xe(an,15255712,0,1.55,0,.2,.22,.2),xe(an,12633292,0,1.66,0,.23,.15,.23),xe(xt,14212320,.42,1,.25,.06,.9,.06,.9,0,0),xe(xt,11567184,-.36,1,.12,.08,.5,.4)])}var bs=new It(ev(),new je({vertexColors:!0}),64);bs.frustumCulled=!1;bs.count=0;We.add(bs);var Qw={shield:new me(.6,.8,1.3),bow:new me(.7,1.15,.7),spear:new me(1.25,.85,.5),mage:new me(1,.7,1.35),healer:new me(1.3,1.25,1)},Ss=new It(new ui(kt-1.5,kt-1.5).rotateX(-Math.PI/2),new zt({transparent:!0,opacity:.16,depthWrite:!1}),pt*pt);Ss.frustumCulled=!1;Ss.renderOrder=1;We.add(Ss);var no=new It(new Yt(.07,.07,4.5,5).translate(0,2.25,0),new je({color:6964260}),pt*pt+4);no.frustumCulled=!1;We.add(no);var Wi=new It(new ui(1.3,.8).translate(.65,3.9,0),new je({side:_n}),pt*pt+4);Wi.frustumCulled=!1;We.add(Wi);var Xx="";function eE(){let n=new bt,e=new me,t=0,i=0;for(let s of Qe){let r=Mm(s.owner);if(!r)continue;n.position.set(s.cx,.07,s.cz),n.rotation.set(0,0,0),n.scale.set(1,1,1),n.updateMatrix(),Ss.setMatrixAt(t,n.matrix),Ss.setColorAt(t++,e.set(r)),typeof s.owner=="number"&&M.ai[s.owner]&&M.ai[s.owner].base===s.id||(n.position.set(s.lair.x,0,s.lair.z),n.updateMatrix(),no.setMatrixAt(i,n.matrix),Wi.setMatrixAt(i,n.matrix),Wi.setColorAt(i++,e.set(r)))}if(_.cap){let s=_.cap.t;n.position.set(s.lair.x,-4.5*(1-_.cap.prog/_.cap.need)*.7,s.lair.z),n.updateMatrix(),no.setMatrixAt(i,n.matrix),Wi.setMatrixAt(i,n.matrix),Wi.setColorAt(i++,e.set(Qr))}Ss.count=t,no.count=Wi.count=i,Ss.instanceMatrix.needsUpdate=no.instanceMatrix.needsUpdate=Wi.instanceMatrix.needsUpdate=!0,Ss.instanceColor&&(Ss.instanceColor.needsUpdate=!0),Wi.instanceColor&&(Wi.instanceColor.needsUpdate=!0)}var $x=We.children.find(n=>n.isHemisphereLight),tE=new me(sm),nE=new me(1844288),Ap=new me;function iE(){let n=M.dayT||0;return n<Ai-60?0:n<Ai?(n-(Ai-60))/60:n>ql-60?(ql-n)/60:1}function sE(n){if(!M.blds)return;let e=iE();Ap.copy(tE).lerp(nE,e*.85),We.background.copy(Ap),We.fog.color.copy(Ap),$x&&($x.intensity=1.5-e*.85),rm.intensity=2.2-e*1.75;let t=Qe.map(r=>r.owner??"-").join(",")+(_.cap?Math.round(_.cap.prog):"");t!==Xx&&(Xx=t,eE());let i={wood:0,stone:0,iron:0,crystal:0};for(let r of ef()){if(r.amt<=0||Math.abs(r.x-d.x)>45||Math.abs(r.z-d.z)>40)continue;let a=i[r.type]++;if(a>=120)continue;let o=.7+.3*r.amt/r.max;ke.position.set(r.x,0,r.z),ke.rotation.set(0,r.x*3,0),ke.scale.setScalar(o*(d.node===r?1+Math.sin(_.t*10)*.05:1)),ke.updateMatrix(),Rl[r.type].setMatrixAt(a,ke.matrix),Qa(r.x,r.z,1.4)}for(let r in Rl)Rl[r].count=Math.min(120,i[r]),Rl[r].instanceMatrix.needsUpdate=!0;let s=0;for(let r of _.units){if(r.dead||r.s.mode==="tower"||s>=64||Math.abs(r.x-d.x)>45||Math.abs(r.z-d.z)>40)continue;let a=r.moving?Math.abs(Math.sin(_.t*10+s))*.06:0;ke.position.set(r.x,a,r.z),ke.rotation.set(r.swing>0?.3:0,r.face||0,0,"YXZ"),ke.scale.setScalar(1),ke.updateMatrix(),bs.setMatrixAt(s,ke.matrix),bs.setColorAt(s++,Qw[r.k]),Qa(r.x,r.z,.9)}bs.count=s,bs.instanceMatrix.needsUpdate=!0,bs.instanceColor&&(bs.instanceColor.needsUpdate=!0)}var Ja=[];for(let n=0;n<10;n++){let e=document.createElement("div");e.className="blbl",e.innerHTML='<span></span><i class="bh"><i></i></i>',oe("lblLayer").appendChild(e),Ja.push(e)}var Rp=0,$i=null;function rE(n){if(!M.mat||!M.blds)return;St("dayT","html",`${Fx()?"\u{1F319}":"\u2600"} \u7B2C ${M.day} \u5929 ${Nm()}${Fx()?" \u591C\u665A":""}`),St("matT","html",Qh());let e=0,t=M.blds.filter(c=>(c.t!=="wall"||c.hp<Rn(c)||c.ruin)&&Math.abs(c.x-d.x)<34&&Math.abs(c.z-d.z)<30).sort((c,l)=>Math.hypot(c.x-d.x,c.z-d.z)-Math.hypot(l.x-d.x,l.z-d.z));for(let c of t){if(e>=Ja.length)break;let[l,u,h]=Ri(c.x,c.t==="wall"?2.4:c.t==="tower"?5.4:c.t==="magic"?9:5.5,c.z);if(h>1)continue;let f=Ja[e++],p=c.t==="wall"?"":`${De[c.t].name} Lv${c.lv}${c.ruin?"\uFF08\u5EE2\u589F\uFF09":""}`;f._t!==p&&(f._t=p,f.firstChild.textContent=p);let g=c.ruin?0:c.hp/Rn(c);f.lastChild.style.display=g<.999?"block":"none",f.lastChild.firstChild.style.width=(g*100).toFixed(0)+"%",f.style.display="block",f.style.transform=`translate(${l|0}px,${u|0}px) translate(-50%,-100%)`}for(;e<Ja.length;e++)Ja[e].style.display!=="none"&&(Ja[e].style.display="none");let i=_.cap;St("capBox","display",i?"block":"none"),i&&(St("capT","text",`\u4F54\u9818 ${An(i.t)}\u3000${Math.floor(i.prog/i.need*100)}%${i.en>=2?"\u3000\u6575\u4EBA\u592A\u591A\uFF0C\u9032\u5EA6\u8B8A\u6162\uFF01":""}${Math.hypot(d.x-i.t.lair.x,d.z-i.t.lair.z)>9?"\u3000\u56DE\u5230\u65D7\u5B50\u65C1\u908A\uFF01":""}`),St("capF","width",(i.prog/i.need*100).toFixed(1)+"%"));let s="",r=ut();if(_.raid&&!_.raid.done&&r){let c=fo().length;s=`${_.raid.big?"\u26A0 \u5927\u578B\u8972\u64CA":"\u591C\u8972"}\uFF1A\u57FA\u5730\u6B63\u88AB ${c} \u500B\u6575\u4EBA\u653B\u64CA\u30FB\u4E3B\u57FA\u5730 ${Math.ceil(r.hp)}/${Rn(r)}`}else M.aiAtk?s=`\u2694 ${rt[M.aiAtk.ai].n} \u7684\u90E8\u968A\u6B63\u5728\u884C\u8ECD\uFF1A${Math.floor(M.aiAtk.left/60)}:${String(Math.floor(M.aiAtk.left%60)).padStart(2,"0")} \u5F8C\u62B5\u9054\u4F60\u7684\u57FA\u5730`:_.aiCap&&(s=`${rt[_.aiCap.ai].n} \u6B63\u5728\u6436\u596A ${An(_.aiCap.t)}\uFF08\u5269 ${Math.ceil(_.aiCap.left)} \u79D2\uFF09`);St("alertT","text",s),St("alertBox","display",s?"block":"none");let a=r&&Math.hypot(d.x-r.x,d.z-r.z)>30;if(St("bAlert","display",(_.raid||M.aiAtk)&&a?"inline-block":"none"),Rp-=n,Rp<=0){Rp=.25;let c=k_(),l=null;if(_.place)l=null;else if(!ut())l={t:"\u653E\u4E3B\u57FA\u5730",f:()=>ho("main")};else if(c&&!_.cap){let u=Im(c);l=u?{t:u,dis:!0}:{t:"\u63D2\u65D7\u4F54\u9818",f:()=>Pm(c)}}$i=l,St("bAct","display",l?"block":"none"),l&&(St("bAct","text",l.t),oe("bAct").classList.toggle("dis",!!l.dis))}let o="";ut()?Al("shop")?M.caps?Al("tower")?Al("barracks")?Ki()&&!Al("magic")&&(o="\u2465 \u84CB\u9B54\u6CD5\u5E97\u5B78\u6280\u80FD"):o="\u2464 \u84CB\u5175\u71DF\u8A13\u7DF4\u58EB\u5175":o="\u2463 \u591C\u665A\u6703\u6709\u602A\u7269\u4F86\u8972\uFF1A\u84CB\u9632\u79A6\u5854":o="\u2462 \u64CA\u6557\u76F8\u9130\u5730\u584A\u7684\u5B88\u8B77\u8005\uFF08\u5DE2\u7A74\u77F3\u5708\uFF09\u2192 \u63D2\u65D7\u4F54\u9818":o="\u2461 \u6536\u96C6\u6728\u6750\uFF08\u9EDE\u6A39\u6A01\uFF09\u2192 \u84CB\u5546\u5E97":o="\u2460 \u6309\u300C\u5EFA\u9020\u300D\u653E\u4E0B\u4E3B\u57FA\u5730\uFF08\u514D\u8CBB\uFF09",St("goalT","text",o),St("goalT","display",o?"block":"none")}var mo={},qx=new rl,aE=new $n(new F(0,1,0),0),Yx=new Ve;function tf(n,e,t){return Yx.set(n/innerWidth*2-1,-(e/innerHeight)*2+1),qx.setFromCamera(Yx,qi),qx.ray.intersectPlane(aE,t)}var fh=new F;function Ri(n,e,t){return fh.set(n,e,t).project(qi),[(fh.x*.5+.5)*innerWidth,(-fh.y*.5+.5)*innerHeight,fh.z]}function oE(){let n=Ri(d.x,0,d.z),e=Ri(d.x+1,0,d.z);return Math.abs(e[0]-n[0])||30}function tv(n,e){let t=oE(),i=null,s=1e9;for(let r of M.blds){if(Math.abs(r.x-d.x)>40||Math.abs(r.z-d.z)>40||r.t==="wall"&&!r.ruin&&r.hp>=Rn(r))continue;let[a,o]=Ri(r.x,r.t==="wall"?1:1.6,r.z),c=Math.hypot(a-n,o-e);c<Math.max(30,(r.t==="wall"?1.4:De[r.t].r)*t)&&c<s&&(s=c,i={bld:r})}for(let r of ef()){if(r.amt<=0)continue;let[a,o]=Ri(r.x,.6,r.z),c=Math.hypot(a-n,o-e);c<Math.max(28,t*1.1)&&c<s&&(s=c,i={node:r})}for(let r of _.mobs){if(!r.alive||Math.abs(r.x-d.x)>40||Math.abs(r.z-d.z)>40)continue;let a=(r.T.h||1.2)*.5*(r.boss||r.static?1:r.scale),[o,c]=Ri(r.x,a,r.z),l=Math.max(30,(r.r+.5)*t*(r.boss?1.6:1.1)),u=Math.hypot(o-n,c-e);u<l&&u<s&&(s=u,i={mob:r})}if(!i)for(let r of _.drops){let[a,o]=Ri(r.x,.3,r.z),c=Math.hypot(a-n,o-e);c<Math.max(24,t*.6)&&c<s&&(s=c,i={drop:r})}return i}function Ah(){_.auto&&(ln(!1,!0),_.fast||ft("\u624B\u52D5\u79FB\u52D5\uFF0C\u639B\u6A5F\u5DF2\u95DC\u9589"))}function nv(n,e,t){if(_.state!=="play"||d.dead||d.homeT>0)return;if(!t){let s=tv(n,e);if(s&&s.mob)return d.node=null,d.target=s.mob,d.dest=null,d.pick=null,d.npc=null,d.queued=null,_.autoTgtT=_.t,_.fast||Kt(s.mob.x,s.mob.z,s.mob.r+.9,s.mob.r+.4,.25,s.mob.aggro?"#ff5a3a":"#ffe27a"),"mob";if(s&&s.drop)return Zh(s.drop),"drop";if(s&&s.bld){let r=s.bld;return d.npc={bld:r,x:r.x,z:r.z,stop:r.t==="wall"?1.6:De[r.t].r+1.4},d.target=null,d.dest=null,d.pick=null,d.node=null,Ah(),"npc"}if(s&&s.node)return d.node=s.node,d.target=null,d.dest=null,d.pick=null,d.npc=null,Ah(),"node"}let i=tf(n,e,new F);if(i)return d.dest=i,d.target=null,d.pick=null,d.npc=null,d.node=null,d.queued=null,d.swingTarget=null,Ah(),!t&&!_.fast&&Kt(i.x,i.z,.8,.2,.3,"#ffffff",.8),"ground"}var Gn=null;$h.addEventListener("pointerdown",n=>{if(lr(),_.place){if(n.button===2){Zi();return}let e=tf(n.clientX,n.clientY,new F);e&&(_.place.x=e.x,_.place.z=e.z,ea(),n.pointerType==="mouse"&&yo());return}n.button!==0&&n.pointerType==="mouse"||Gn||(Gn={id:n.pointerId,t:performance.now(),x:n.clientX,y:n.clientY,kind:nv(n.clientX,n.clientY,!1)})});addEventListener("pointermove",n=>{if(_.place&&n.pointerType==="mouse"&&!(n.target.closest&&n.target.closest("button,.pn,#placeBar,#ov.show"))){let e=tf(n.clientX,n.clientY,new F);e&&(_.place.x=e.x,_.place.z=e.z,ea())}!Gn||n.pointerId!==Gn.id||(Gn.x=n.clientX,Gn.y=n.clientY)});var iv=n=>{Gn&&n.pointerId===Gn.id&&(Gn=null)};addEventListener("pointerup",iv);addEventListener("pointercancel",iv);$h.addEventListener("contextmenu",n=>n.preventDefault());$h.addEventListener("wheel",n=>{_.zoom=Zt(_.zoom*(n.deltaY>0?1.1:.9),.7,2),n.preventDefault()},{passive:!1});var Rh={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};addEventListener("keydown",n=>{if(mo[n.code]=!0,lr(),Rh[n.code]&&n.preventDefault(),n.repeat)return;let e=n.code;if(e==="KeyI"){Gt==="pInv"?ti():!Gt&&_.state==="play"&&xi("pInv");return}if(e==="KeyB"){Gt==="pBuild"?ti():!Gt&&_.state==="play"&&(Zi(),Xm(),xi("pBuild"));return}if(e==="KeyM"){Gt==="pMap"?ti():Gt||Ym();return}if(_.place){if(e==="Escape"){Zi();return}if(e==="KeyR"){_.place.rot=(_.place.rot+Math.PI/4)%(Math.PI*2),ea();return}if(e==="Enter"){yo();return}}if(e==="KeyE"&&!Gt&&$i&&$i.f){$i.f();return}if(e==="Escape"){Gt&&Gt!=="pDead"&&Gt!=="pStart"?ti():d.target=null;return}if(_.state!=="play"||Gt)return;let t=+e.replace("Digit","");e.startsWith("Digit")&&t>=1&&t<=8&&vm(t-1),(e==="Space"||e==="KeyZ")&&(n.preventDefault(),ew()),(e==="KeyH"||e==="KeyF")&&ln(!_.auto),(e==="Equal"||e==="NumpadAdd")&&(_.zoom=Zt(_.zoom*.9,.7,2)),(e==="Minus"||e==="NumpadSubtract")&&(_.zoom=Zt(_.zoom*1.1,.7,2))});addEventListener("keyup",n=>{mo[n.code]=!1});addEventListener("blur",()=>{for(let n in mo)mo[n]=!1});function lE(){let n=0,e=0;for(let t in Rh)mo[t]&&(n+=Rh[t][0],e+=Rh[t][1]);return[n,e]}oe("bFs").addEventListener("click",()=>{let n=document,e=n.documentElement;if(n.fullscreenElement||n.webkitFullscreenElement){(n.exitFullscreen||n.webkitExitFullscreen).call(n);return}let t=e.requestFullscreen||e.webkitRequestFullscreen;if(t)try{let i=t.call(e,{navigationUI:"hide"});i&&i.catch&&i.catch(()=>ft("\u9019\u500B\u700F\u89BD\u5668\u4E0D\u652F\u63F4\u5168\u87A2\u5E55"))}catch{ft("\u9019\u500B\u700F\u89BD\u5668\u4E0D\u652F\u63F4\u5168\u87A2\u5E55")}else ft("iPhone \u8ACB\u6309\u300C\u5206\u4EAB\u300D\u2192\u300C\u52A0\u5165\u4E3B\u756B\u9762\u300D\u4F86\u5168\u87A2\u5E55\u904A\u73A9",3)});var sv=()=>{oe("bFs").textContent=document.fullscreenElement||document.webkitFullscreenElement?"\u96E2\u958B\u5168\u87A2\u5E55":"\u5168\u87A2\u5E55",setTimeout(jl,100)};document.addEventListener("fullscreenchange",sv);document.addEventListener("webkitfullscreenchange",sv);oe("bSnd").addEventListener("click",()=>{bh=!bh,oe("bSnd").textContent=bh?"\u97F3\u6548\u958B":"\u97F3\u6548\u95DC",lr()});oe("bInv").addEventListener("click",()=>{_.state==="play"&&xi("pInv")});oe("bAuto").addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),lr(),ln(!_.auto)});oe("bZin").addEventListener("click",()=>_.zoom=Zt(_.zoom*.87,.7,2));oe("bZout").addEventListener("click",()=>_.zoom=Zt(_.zoom*1.15,.7,2));oe("bRespawn").onclick=()=>_m();oe("bBuild").addEventListener("click",()=>{_.state==="play"&&(Zi(),Xm(),xi("pBuild"))});oe("bMap").addEventListener("click",()=>Ym());oe("bAct").addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),lr(),$i&&$i.f?$i.f():$i&&ft($i.t)});oe("bRot").addEventListener("click",()=>{_.place&&(_.place.rot=(_.place.rot+Math.PI/4)%(Math.PI*2),ea())});oe("bOk").addEventListener("click",()=>yo());oe("bCancel").addEventListener("click",()=>Zi());oe("bAlert").addEventListener("click",()=>{if(!Yi("home",!0)){let n=na();d.dest=new F(n.x,0,n.z),d.target=null}});oe("bOffOk").onclick=()=>ti();function Zm(){lr(),ti(),_.state="play",Zl(),ar(),d.maxhp=Cs(),d.maxmp=cr(),d.hp<=1&&(d.hp=d.maxhp,d.mp=d.maxmp),(!M.ai||!M.ai.length||!M.blds)&&Um(),X_(),H_(),_.bossT=4,Te(`\u6B61\u8FCE\u4F86\u5230\u9280\u6708\u5927\u9678\uFF0C${Jt().name}\uFF01`+(ta?"\u9EDE\u602A\u7269\u653B\u64CA\uFF0C\u9EDE\u5730\u9762\u79FB\u52D5\u3002":"WASD \u79FB\u52D5\uFF0C\u5DE6\u9375\u9EDE\u602A\u7269\u653B\u64CA\u3002")+"\u6389\u843D\u7269\u6703\u81EA\u52D5\u64BF\u8D77\u3002","#ffe9b0"),Te("\u9019\u88E1\u6C92\u6709\u4E3B\u57CE\uFF1A\u4F60\u5728\u6700\u5916\u5708\uFF08\u7B2C 7 \u74B0\uFF09\u3002\u5148\u653E\u4E0B\u4E3B\u57FA\u5730\uFF0C\u518D\u4E00\u683C\u4E00\u683C\u5F80\u4E2D\u5FC3\u64F4\u5F35\u2014\u2014\u8D8A\u5167\u5708\u8CC7\u6E90\u8D8A\u597D\u3001\u602A\u7269\u8D8A\u5F37\u3002","#ffe9b0"),ut()||(Te("\u6309\u300C\u5EFA\u9020\u300D\uFF08B\uFF09\u653E\u4E0B\u514D\u8CBB\u7684\u4E3B\u57FA\u5730\u3002","#9affb0"),_.fast||cn("\u5148\u653E\u4E0B\u4E3B\u57FA\u5730<small>\u6309\u300C\u5EFA\u9020\u300D\u2192 \u4E3B\u57FA\u5730\uFF08\u514D\u8CBB\uFF09\uFF0C\u907F\u958B\u602A\u7269\u5DE2\u7A74</small>",3.5)),Ki()&&Te(`\u2605 \u4F60\u6709 Lv${Ki()} \u6280\u80FD\u53EF\u4EE5\u5B78\uFF1A\u5230\u57FA\u5730\u7684\u9B54\u6CD5\u5E97`,"#d8a0ff")}function cE(){let n=!!M.cls;oe("saveTxt").innerHTML=n?`\u5B58\u6A94\uFF1A${Jt().name} Lv ${M.lv}\uFF08${$l()}%\uFF09\u30FB${Ji(M.eq.weapon)}\u30FB\u91D1\u5E63 ${M.gold}`:"",oe("bStart").style.display=n?"":"none",oe("bNew").style.display=n?"":"none",oe("clsPick").style.display=n?"none":"",oe("clsGrid").innerHTML=Object.entries(or).map(([e,t])=>`<button class="clsCard" data-cls="${e}"><b style="background:${t.color}">${t.icon}</b><span><strong>${t.name}</strong><small>${t.desc}</small><small class="st">\u751F\u547D ${t.hp[0]+t.hp[1]}\u30FB\u9B54\u529B ${t.mp[0]+t.mp[1]}\u30FB${t.ranged?"\u5C04\u7A0B "+t.range:"\u8FD1\u6230"}</small></span></button>`).join(""),oe("clsGrid").querySelectorAll("[data-cls]").forEach(e=>e.onclick=()=>{p_(e.dataset.cls),Zm()})}oe("bStart").onclick=()=>Zm();oe("bNew").onclick=()=>{oe("clsPick").style.display="",oe("bNew").style.display="none",oe("bStart").style.display="none",oe("saveTxt").innerHTML='<span style="color:#ff9a7a">\u5EFA\u7ACB\u65B0\u89D2\u8272\u6703\u8986\u84CB\u76EE\u524D\u7684\u5B58\u6A94\u3002</span>'};oe("ctlTxt").innerHTML=ta?"<b>\u64CD\u4F5C\uFF08\u624B\u6A5F\uFF09</b><br>\u9EDE\u602A\u7269\uFF1A\u8D70\u904E\u53BB\u81EA\u52D5\u653B\u64CA\u30FB\u9EDE\u5730\u9762\uFF1A\u79FB\u52D5\uFF08\u6309\u4F4F\u4E00\u76F4\u8D70\uFF09\u30FB\u9EDE\u6A39\u6A01/\u77F3\u982D\uFF1A\u63A1\u96C6<br>\u300C\u5EFA\u9020\u300D\u84CB\u57FA\u5730\u30FB\u300C\u5730\u5716\u300D\u770B\u9818\u5730\u30FB\u300C\u639B\u6A5F\u300D\uFF1A\u81EA\u52D5\u6253\u9644\u8FD1\u7684\u602A<br>\u5FEB\u6377\u5217 1\uFF5E4 \u6280\u80FD\uFF08\u5728\u9B54\u6CD5\u5E97\u5B78\uFF09\u30FB5\uFF5E8 \u85E5\u6C34\u6372\u8EF8":"<b>\u64CD\u4F5C\uFF08\u96FB\u8166\uFF09</b><br>WASD\uFF0F\u65B9\u5411\u9375\uFF1A\u79FB\u52D5\u30FB\u5DE6\u9375\u9EDE\u602A\u7269\uFF1A\u653B\u64CA\u30FB\u9EDE\u6A39\u6A01/\u77F3\u982D\uFF1A\u63A1\u96C6<br>B\uFF1A\u5EFA\u9020\u30FBM\uFF1A\u5927\u5730\u5716\u30FBE\uFF1A\u63D2\u65D7\u4F54\u9818\u30FBH\uFF1A\u639B\u6A5F\u30FBI\uFF1A\u89D2\u8272\u8207\u80CC\u5305<br>1\uFF5E4 \u6280\u80FD\u30FB5\uFF5E8 \u85E5\u6C34\u6372\u8EF8\u30FB\u6EFE\u8F2A\uFF1A\u7E2E\u653E";function go(n,e,t=0,i=0){am(n.x,n.z,e+4,s=>{let r=n.x-s.x,a=n.z-s.z;if(Math.abs(r)>e+s.r||Math.abs(a)>e+s.r)return;let o=r*r+a*a,c=e+s.r;if(o<c*c){let l=Math.sqrt(o)||.01,u=r/l,h=a/l;if(n.x=s.x+u*c,n.z=s.z+h*c,t||i){let f=-h,p=u;f*t+p*i<0&&(f=-f,p=-p);let g=-(u*t+h*i);g>0&&(n.x+=f*g*.08,n.z+=p*g*.08)}}})}function wl(n,e,t,i=.2){let s=n-d.x,r=e-d.z,a=Math.hypot(s,r);if(a<=i)return d.stuck=0,!0;let o=s/a,c=r/a;if(d.detourT>0){d.detourT-=t;let p=-c*d.detourS,g=o*d.detourS;o=o*.25+p,c=c*.25+g;let b=Math.hypot(o,c);o/=b,c/=b}let l=dm()*t,u=Math.min(l,a-i*.5),h=d.x,f=d.z;return d.x+=o*u,d.z+=c*u,d.moving=!0,d.face+=er(d.face,Math.atan2(o,c))*Math.min(1,t*14),go(d,.45,o,c),Math.hypot(d.x-h,d.z-f)<u*.35?(d.stuck=(d.stuck||0)+t,d.stuck>.4&&(d.stuck=0,d.detourT=.8,d.detourS=Math.random()<.5?1:-1)):d.stuck=Math.max(0,(d.stuck||0)-t*.5),!1}function Jm(n){if(_.t+=n,(_.state==="play"||_.state==="dead")&&(M.playT+=n),RT(n),!(_.state!=="play"&&_.state!=="dead")){for(let e in d.cds)d.cds[e]=Math.max(0,d.cds[e]-n);for(let e in d.buffs){let t=d.buffs[e];t.t-=n,t.t<=0&&(delete d.buffs[e],_.fast||Te(`${mn[t.id].name} \u6548\u679C\u7D50\u675F`,"#aaa"))}if(d.maxhp=Cs(),d.maxmp=cr(),d.hp>d.maxhp&&(d.hp=d.maxhp),d.mp>d.maxmp&&(d.mp=d.maxmp),d.potCd-=n,d.atkT-=n,d.swingT+=n,d.lockT=(d.lockT||0)-n,d.moving=!1,!d.dead){_.auto&&qT();let[e,t]=_.fast?_.simKey||[0,0]:lE();if(d.homeT>0){if(d.homeT-=n,d.homeT<=0){let a=na();d.x=a.x,d.z=a.z,Jl=!0;for(let o of _.mobs)o.alive&&o.state==="chase"&&(o.state="return");_.fast||Kt(d.x,d.z,.3,3,.6,"#f0e0a0"),Te("\u56DE\u5230\u4E86\u57FA\u5730","#f0e0a0")}}else if(!(d.lockT>0)){if(e||t){Ah(),d.target=null,d.dest=null,d.pick=null,d.npc=null,d.node=null,d.queued=null;let a=Math.hypot(e,t),o=dm()*n;d.x+=e/a*o,d.z+=t/a*o,d.moving=!0,d.face+=er(d.face,Math.atan2(e,t))*Math.min(1,n*14),go(d,.45,e/a,t/a)}else if(Gn&&Gn.kind==="ground"&&performance.now()-Gn.t>180&&!_.fast){let a=tf(Gn.x,Gn.y,new F);a&&(d.dest=a,d.target=null)}}if(d.homeT<=0&&d.lockT<=0&&!(e||t))if(d.target){let a=d.target;if(!a.alive)d.target=null;else{let o=Kh(a),c=Jt(),l=c.range;if(d.queued){let h=mn[d.queued].range||(c.ranged?c.range:2);if(o<=h){let f=d.queued;d.queued=null,Yr(f)}}o>l?d.swingT>.35&&wl(a.x,a.z,n,a.r+l*(c.ranged?.9:.8)):(d.face+=er(d.face,Math.atan2(a.x-d.x,a.z-d.z))*Math.min(1,n*16),d.atkT<=0&&zT(a))}}else if(d.pick)_.drops.indexOf(d.pick)<0?d.pick=null:wl(d.pick.x,d.pick.z,n,.6)&&ym(d.pick);else if(d.npc){if(wl(d.npc.x,d.npc.z,n,d.npc.stop||2.2)){let a=d.npc;d.npc=null,d.face=Math.atan2(a.x-d.x,a.z-d.z),_.fast?_.bot&&av(a):a.bld&&j_(a.bld)}}else if(d.node){let a=d.node;a.amt<=0?d.node=null:wl(a.x,a.z,n,1.7)&&(d.face+=er(d.face,Math.atan2(a.x-d.x,a.z-d.z))*Math.min(1,n*14),d.gatherT=(d.gatherT||0)-n,d.gatherT<=0&&(d.gatherT=1,Rs("Punch",.05,!0),d.swingT=0,d.swingHit=!0,d.lastAct=_.t,z_(a)))}else d.dest&&wl(d.dest.x,d.dest.z,n,.25)&&(d.dest=null);!d.swingHit&&d.swingT>=.24&&(d.swingHit=!0,kT()),d.x=Zt(d.x,-vs,vs),d.z=Zt(d.z,-ys,ys);let i=_.t-d.lastHurt>5&&_.t-d.lastAct>3,s=i?d.moving?.012:.03:.002;d.hp=Math.min(d.maxhp,d.hp+d.maxhp*s*n+q_("regen")*n);let r=M.cls==="mage"?1.6:1;d.mp=Math.min(d.maxmp,d.mp+d.maxmp*(i&&!d.moving?.025:.008)*r*n)}GT(n),hE(n),yw(n),Uw(n),QT(n),xp+=n,xp>5&&(xp=0,wt())}}function uE(n){return Math.max(1,Math.round((n.T.dmg[0]+Math.floor(Math.random()*(n.T.dmg[1]-n.T.dmg[0]+1)))*n.dmgMul))}function hE(n){let e=_.mobsDirty;_.mobsDirty=!1;for(let i of _.mobs){if(i.dead){e=!0;continue}if(!i.alive){i.dying+=n,i.o?(i.o.mixer&&i.o.mixer.update(n),i.dying>4&&(We.remove(i.o.model),i.dead=!0,e=!0,i.boss&&(_.boss=null))):i.dying>2.5&&(i.dead=!0,e=!0);continue}if(i.static)continue;if(i.flash-=n,i.slow=Math.max(0,i.slow-n),i.stun>0){i.stun-=n,i.walking=!1,i.wind=0;continue}let s=i.slow>0?.5:1,r=d.x-i.x,a=d.z-i.z,o=Math.hypot(r,a)||.01;if((Math.abs(r)>60||Math.abs(a)>60)&&i.state==="idle"&&!i.raid)continue;let l=Math.hypot(i.x-i.sp.x,i.z-i.sp.z);if(i.boss){fE(i,n,r,a,o,l,d.dead);continue}if(i.hero){Nw(i,n,o);continue}if(i.raid&&!i.wave&&(i.retT=(i.retT||0)-n,i.retT<=0))if(i.retT=1,!d.dead&&o<7)i.tgt=null;else{let S=pw(i.x,i.z),A=S?S.d:1e9;for(let v of _.units)if(!v.dead&&v.s.mode!=="tower"){let R=Math.hypot(v.x-i.x,v.z-i.z);R<A&&R<8&&(A=R,S=v)}i.tgt=S}let u=i.tgt&&hw(i.tgt)?i.tgt:i.tgt=null;u&&!i.raid&&o<5&&!d.dead&&(u=i.tgt=null);let h=u?u.x:d.x,f=u?u.z:d.z,p=u?u.r||.4:.45,g=h-i.x,b=f-i.z,m=Math.hypot(g,b)||.01;if(i.state==="idle"){i.aggro&&!d.dead&&o<7&&!i.flee&&(i.state="chase",_.fast||Vn(i.x,(i.T.h||1)+.6,i.z,"!","ag",1)),i.wanderT-=n,i.wanderT<=0&&(i.wanderT=Se(2,6),i.wx=i.sp.x+Se(-5,5),i.wz=i.sp.z+Se(-5,5));let S=i.wx-i.x,A=i.wz-i.z,v=Math.hypot(S,A);if(v>.3){let R=i.T.spd*.35*n;i.x+=S/v*R,i.z+=A/v*R,i.rot+=er(i.rot,Math.atan2(S,A))*Math.min(1,n*5),i.walking=!0}else i.walking=!1}else if(i.state==="chase"){if(!i.raid&&(l>(i.elite?26:22)||d.dead&&!u)){i.state="return",i.provoked=!1,i.tgt=null;continue}if(i.raid&&!u&&d.dead){if(i.wave){i.alive=!1,i.dead=!0,e=!0;continue}i.retT=0;continue}i.walking=!1;let S=i.r+p+.5+(i.elite?.2:0);if(i.wind>0)i.wind-=n,i.wind<=0&&m<S+.7&&(u?fw(u,uE(i)*(u.bld?2:1)):Bh(i));else if(m>S){let A=i.T.spd*s*n;i.x+=g/m*A,i.z+=b/m*A,i.walking=!0}else i.atkCd-=n,i.atkCd<=0&&(i.wind=.35,i.atkCd=i.T.atk*Se(.9,1.1));i.rot+=er(i.rot,Math.atan2(g,b))*Math.min(1,n*8)}else if(i.state==="return"){let S=i.sp.x-i.x,A=i.sp.z-i.z,v=Math.hypot(S,A);if(i.hp=Math.min(i.maxhp,i.hp+i.maxhp*.25*n),v<1){if(i.flee){i.alive=!1,i.dead=!0,e=!0;continue}i.state="idle",i.hp=i.maxhp}else{let R=i.T.spd*1.4*n;i.x+=S/v*R,i.z+=A/v*R,i.rot+=er(i.rot,Math.atan2(S,A))*Math.min(1,n*8),i.walking=!0}}let x=i.state==="chase";go(i,i.r*.8,x?g/m:0,x?b/m:0)}let t=_.mobs.filter(i=>i.alive&&!i.static&&i.state==="chase"&&Math.abs(i.x-d.x)<60&&Math.abs(i.z-d.z)<60);for(let i=0;i<t.length;i++){let s=t[i];for(let l=i+1;l<t.length;l++){let u=t[l],h=u.x-s.x,f=u.z-s.z,p=s.r+u.r;if(Math.abs(h)>p||Math.abs(f)>p)continue;let g=h*h+f*f;if(g<p*p){let b=Math.sqrt(g)||.01,m=(p-b)*.5,x=s.boss?.05:u.boss?.95:.5;s.x-=h/b*m*2*(1-x),s.z-=f/b*m*2*(1-x),u.x+=h/b*m*2*x,u.z+=f/b*m*2*x}}let r=s.x-d.x,a=s.z-d.z,o=s.r+.45,c=r*r+a*a;if(c<o*o){let l=Math.sqrt(c)||.01;s.boss?(d.x=s.x-r/l*o,d.z=s.z-a/l*o):(s.x=d.x+r/l*o,s.z=d.z+a/l*o)}}e&&(_.mobs=_.mobs.filter(i=>!i.dead))}function fE(n,e,t,i,s,r,a){if(n.o.mixer&&n.o.mixer.update(e),n.state==="idle"){!a&&s<10&&(n.state="chase",Te(`${Jn.name} \u767C\u73FE\u4E86\u4F60\uFF01`,"#ff9a6a")),n.o.play("Idle");return}if(n.state==="return"){let o=n.sp.x-n.x,c=n.sp.z-n.z,l=Math.hypot(o,c);n.hp=Math.min(n.maxhp,n.hp+n.maxhp*.1*e),l<1?(n.state="idle",n.hp=n.maxhp):(n.x+=o/l*n.T.spd*1.5*e,n.z+=c/l*n.T.spd*1.5*e,n.rot=Math.atan2(o,c),n.o.play("Walking"));return}if(a||r>26||d.dead){n.state="return";return}if(n.slamCd-=e,n.slamT>0){n.slamT-=e,n.slamT<=0&&(s<5+.5&&Bh(n,1.6),_.fast||(Kt(n.x,n.z,1,5*1.2,.6,"#ff5a2a"),on(n.x,.5,n.z,60,11,"#c8a070",.9,.6,8,.5)),_.shake=Math.max(_.shake,.6),_t("boom"),n.o.play("Idle"));return}if(n.wind>0){n.wind-=e,n.wind<=0&&s<n.r+2.4&&Bh(n);return}if(n.rot+=er(n.rot,Math.atan2(t,i))*Math.min(1,e*4),n.slamCd<=0&&s<7){n.slamCd=Se(7,9),n.slamT=1.3,_.fast||CT(n.x,n.z,5,1.3,"#ff2a1a"),n.o.play("Jump",!0);return}s>n.r+1.6?(n.x+=t/s*n.T.spd*e,n.z+=i/s*n.T.spd*e,n.o.play("Walking")):(n.atkCd-=e,n.atkCd<=0&&(n.atkCd=Jn.atk,n.wind=.55,n.o.play("Punch",!0)))}var xs=new F,Jl=!0,dE=new me(3,3,3),pE=new me(1,1,1),mE={5:new me(.75,.55,1.3)},gE=new F(0,1,0),Cp=new F,Kx=new F,Zx=new F,Ks=new Oe(new Gs(.85,1,40).rotateX(-Math.PI/2),new zt({color:16726570,transparent:!0,depthWrite:!1}));Ks.renderOrder=2;We.add(Ks);var Bl=120,io=new It(new qt(.04,.04,.75),new zt({color:16773320}),Bl);io.frustumCulled=!1;We.add(io);var zl=new It(new Vs(.2,10,8),new zt({color:11569919,transparent:!0,opacity:.9,blending:Nr,depthWrite:!1}),Bl);zl.frustumCulled=!1;We.add(zl);var Ch=new Oe(new Gs(.25,.35,24).rotateX(-Math.PI/2),new zt({color:16777215,transparent:!0,opacity:.6,depthWrite:!1}));We.add(Ch);function xE(n,e){As.position.set(d.x,0,d.z),As.rotation.y=d.face,Oh&&(d.dead||d.swingT<.45||d.lockT>0||(d.moving?Rs(gi("aspd")>0?"Running":"Walking"):Rs("Idle")),Ms.Running&&(Ms.Running.timeScale=1.1),Oh.update(n)),Gp?Gp.getWorldPosition(Cp):Cp.set(d.x+Math.cos(d.face)*.45,1,d.z-Math.sin(d.face)*.45);let t,i,s=M.cls||"knight";if(s==="archer")d.swingT<.45?(t=d.face,i=1.57):(t=d.face+.4,i=d.moving?2.4:2.2);else if(s==="mage")if(d.swingT<.35){let v=Math.min(1,d.swingT/.24);t=d.face,i=Xi(.2,1.3,v)}else t=d.face+.3,i=.25;else if(d.swingT<.3){let v=Math.min(1,d.swingT/.24);t=d.face+Xi(.9,-.4,v),i=Xi(.4,1.9,v)}else t=d.face+.5,i=d.moving?2.3:2;Zx.set(Math.sin(i)*Math.sin(t),Math.cos(i),Math.sin(i)*Math.cos(t)),co.position.copy(Cp),co.quaternion.setFromUnitVectors(gE,Zx),Vp?Vp.getWorldPosition(Kx):Kx.set(d.x-Math.cos(d.face)*.45,1,d.z+Math.sin(d.face)*.45),qr.visible&&(qr.position.set(d.x-Math.sin(d.face)*.3,1.05,d.z-Math.cos(d.face)*.3),qr.rotation.set(d.moving?.25:.08,d.face,0,"YXZ")),Dh=0,Qa(d.x,d.z,1.3);let r=oo.map(()=>0),a=0;for(let v of _.mobs){if(Math.abs(v.x-d.x)>45||Math.abs(v.z-d.z)>40||v.static)continue;if(v.o){v.o.model.position.set(v.x,v.alive?0:-Math.max(0,v.dying-3)*2,v.z),v.o.model.rotation.y=v.rot;let V=v.flash>0?16738874:v.boss?3803136:0;v._em!==V&&(v._em=V,v.o.model.traverse(N=>{N.isMesh&&N.material.emissive&&N.material.emissive.set(V)})),Qa(v.x,v.z,v.boss?4:1.2);continue}let R=r[v.type];if(R>=$p)continue;r[v.type]++;let C=0,y=0,E=0,U=1,P=0,L=0;v.alive?(v.bob+=e*(v.walking?9:2.5),v.type===0?U=1+Math.sin(v.bob)*.12:C=v.walking?Math.abs(Math.sin(v.bob))*.08:0,v.wind>0&&(E=Math.sin((1-v.wind/.35)*Math.PI)*.45)):(P=Math.min(Math.PI/2,v.dying*5),L=v.dying>1.2?-(v.dying-1.2)*.8:0,v.type===0&&(U=Math.max(.05,1-v.dying),P=0));let O=v.scale;ke.position.set(v.x+Math.sin(v.rot)*E,L+C,v.z+Math.cos(v.rot)*E),ke.rotation.set(v.alive?y+E*.4:-P,v.rot,0,"YXZ"),ke.scale.set(O,O*U,O),ke.updateMatrix(),_p[v.type].setMatrixAt(R,ke.matrix),_p[v.type].setColorAt(R,v.flash>0?dE:v.elite?OT[v.type]:v.tint||mE[v.type]||pE),(v.alive||v.dying<1)&&Qa(v.x,v.z,v.r*2.2),v.alive&&(v.aggro||v.elite)&&a<160&&(ke.position.set(v.x,(v.T.h||1)*O+.55+Math.sin(_.t*4+v.bob)*.06,v.z),ke.rotation.set(0,_.t*2,0),ke.scale.setScalar(v.state==="chase"?1.3:.9),ke.updateMatrix(),Dl.setMatrixAt(a++,ke.matrix))}for(let v=0;v<oo.length;v++){let R=_p[v];R.count=r[v],R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0)}Dl.count=a,Dl.instanceMatrix.needsUpdate=!0;let o=0,c=0,l=0,u=[];for(let v of _.drops)if(!(Math.abs(v.x-d.x)>40||Math.abs(v.z-d.z)>35)){if(v.id==="gold")o<w_&&(ke.position.set(v.x,v.y-.08,v.z),ke.rotation.set(0,v.t*.5,0),ke.scale.setScalar(1),ke.updateMatrix(),Ul.setMatrixAt(o++,ke.matrix));else{let R=we[v.id],C=R.slot?Gr:Vr,y=R.slot?c++:l++;y<Kr&&(ke.position.set(v.x,v.y-.08+(R.rare?Math.sin(_.t*3)*.08:0),v.z),ke.rotation.set(0,v.t*.6,0),ke.scale.setScalar(R.slot?1:1.1),ke.updateMatrix(),C.setMatrixAt(y,ke.matrix),eo.set(R.color),C.setColorAt(y,eo))}Qa(v.x,v.z,.6),u.push(v)}Ul.count=o,Gr.count=Math.min(c,Kr),Vr.count=Math.min(l,Kr),Ul.instanceMatrix.needsUpdate=!0,Gr.instanceMatrix.needsUpdate=!0,Vr.instanceMatrix.needsUpdate=!0,Gr.instanceColor.needsUpdate=!0,Vr.instanceColor.needsUpdate=!0,u.sort((v,R)=>Math.hypot(v.x-d.x,v.z-d.z)-Math.hypot(R.x-d.x,R.z-d.z));for(let v=0;v<qp.length;v++){let R=qp[v],C=u[v];if(!C){R._drop!==null&&(R.style.display="none",R._drop=null);continue}let[y,E,U]=Ri(C.x,.55,C.z);if(U>1){R.style.display="none";continue}if(R._drop!==C){R._drop=C,R.textContent=E_(C);let P=we[C.id];R.className="lbl"+(C.id==="gold"?" gold":P.slot?P.rare?" rare":" gear":"")}R.style.display="block",R.style.transform=`translate(${y|0}px,${E|0}px) translate(-50%,-100%)`}lo.count=Dh,lo.instanceMatrix.needsUpdate=!0;let h=d.target&&d.target.alive?d.target:null;Ks.visible=!!h,h&&(Ks.position.set(h.x,.06,h.z),Ks.scale.setScalar(h.r+.45),Ks.rotation.y+=e*2,Ks.material.color.set(h.aggro?16726570:16767050),Ks.material.opacity=.75+Math.sin(_.t*8)*.2),Ch.visible=!!d.dest,d.dest&&(Ch.position.set(d.dest.x,.06,d.dest.z),Ch.scale.setScalar(1+Math.sin(_.t*8)*.15)),gi("aspd")>0&&Math.random()<.3&&ec(d.x+Se(-.4,.4),.2,d.z+Se(-.4,.4),0,1.5,0,.6,.25,"#7affea",0,1,.7);let f=0,p=0;for(let v of _.proj)v.kind==="arrow"?f<Bl&&(ke.position.set(v.x,v.y,v.z),ke.rotation.set(0,v.yaw||0,0),ke.scale.setScalar(1),ke.updateMatrix(),io.setMatrixAt(f++,ke.matrix)):p<Bl&&(ke.position.set(v.x,v.y,v.z),ke.rotation.set(0,0,0),ke.scale.setScalar(1+Math.sin(_.t*30)*.15),ke.updateMatrix(),zl.setMatrixAt(p++,ke.matrix));for(let v of _.tproj){if(f>=Bl)break;Math.abs(v.x-d.x)>45||Math.abs(v.z-d.z)>40||(ke.position.set(v.x,v.y,v.z),ke.rotation.set(0,v.yaw||0,0),ke.scale.setScalar(1.2),ke.updateMatrix(),io.setMatrixAt(f++,ke.matrix))}io.count=f,zl.count=p,io.instanceMatrix.needsUpdate=!0,zl.instanceMatrix.needsUpdate=!0,sE(e),wT(e);let g=innerHeight>innerWidth,b=_.zoom*(g?1.35:1),m=0,x=13*b,S=10*b;Jl&&(xs.set(d.x,0,d.z),Jl=!1),xs.x=Xi(xs.x,d.x,Math.min(1,e*8)),xs.z=Xi(xs.z,d.z,Math.min(1,e*8)),_.shake=Math.max(0,_.shake-e*2);let A=_.shake*_.shake*.6;qi.position.set(xs.x+m+Se(-A,A),x+Se(-A,A),xs.z+S+Se(-A,A)),qi.lookAt(xs.x,.8,xs.z),t_.value.set(As.position.x,0,As.position.z)}var Jx={};function St(n,e,t){if(Jx[n+e]===t)return;Jx[n+e]=t;let i=oe(n);e==="text"?i.textContent=t:e==="html"?i.innerHTML=t:i.style[e]=t}var ja=[];for(let n=0;n<8;n++){let e=document.createElement("div");e.className="elbl",oe("lblLayer").appendChild(e),ja.push(e)}var Ip=oe("tgtLbl");function _E(n){Vw(n),St("lvT","text","Lv "+M.lv),St("hpF","width",(d.hp/d.maxhp*100).toFixed(1)+"%"),St("hpT","text",`${Math.ceil(d.hp)} / ${d.maxhp}`),St("mpF","width",(d.mp/d.maxmp*100).toFixed(1)+"%"),St("mpT","text",`${Math.floor(d.mp)} / ${d.maxmp}`),St("expT","text",`EXP ${$l()}%`),St("expF","width",$l()+"%"),St("goldT","text",`\u91D1\u5E63 ${M.gold}`);let e="";for(let r in d.buffs){let a=d.buffs[r];e+=`<span class="buff" style="background:${mn[a.id].fx}66">${mn[a.id].icon} ${Math.ceil(a.t)}</span>`}_.auto&&(e+='<span class="buff auto">\u639B\u6A5F\u4E2D</span>'),Ki()&&(e+='<span class="buff learn">\u2605\u53EF\u5B78\u6280\u80FD</span>'),St("buffs","html",e);{let r=Vt(d.x,d.z);St("zoneT","text",`${An(r)}\u30FB\u7B2C${r.ring}\u74B0 Lv${ir[r.ring]}+${r.owner==="p"?"\u30FB\u4F60\u7684\u9818\u5730":typeof r.owner=="number"?"\u30FB"+rt[r.owner].n+"\u7684\u9818\u5730":""}`)}let t=d.target&&d.target.alive?d.target:null;if(t){St("tgt","display","block"),St("tgtName","html",`<span style="color:${t.elite?"#ffb84a":t.aggro?"#ff8a7a":"#ffe9a0"}">${t.elite?"\u2605":""}${t.name}</span> Lv ${t.lv}`),St("tgtF","width",(t.hp/t.maxhp*100).toFixed(1)+"%");let[r,a,o]=Ri(t.x,(t.T.h||1.2)*(t.boss?1:t.scale)+((t.aggro||t.elite)&&!t.boss?1:.5),t.z);Ip.style.display=o<1?"block":"none",Ip.style.transform=`translate(${r|0}px,${a|0}px) translate(-50%,-100%)`,St("tgtLblN","text",`${t.elite?"\u2605":""}${t.name} Lv${t.lv}`),St("tgtLblF","width",(t.hp/t.maxhp*100).toFixed(1)+"%")}else St("tgt","display","none"),Ip.style.display="none";let i=0;for(let r of _.mobs){if(i>=ja.length)break;if(!r.alive||!(r.elite||r.hero||r.static)||r===t||Math.abs(r.x-d.x)>30||Math.abs(r.z-d.z)>26)continue;let[a,o,c]=Ri(r.x,(r.T.h||1)*(r.static?1.6:r.scale)+.9,r.z);if(c>1)continue;let l=ja[i++],u=r.hero?`${r.red?"\u{1F534}":""}${r.name} Lv${r.lv}`:r.static?`${r.name}`:`\u2605${r.name} Lv${r.lv}`;l.textContent!==u&&(l.textContent=u,l.style.color=r.hero||r.static?rt[r.ai].c:""),l.style.display="block",l.style.transform=`translate(${a|0}px,${o|0}px) translate(-50%,-100%)`}for(;i<ja.length;i++)ja[i].style.display!=="none"&&(ja[i].style.display="none");for(let r of Wm){let a=0,o=1,c="",l=0;if(r.sk){a=d.cds[r.sk.id]||0,o=r.sk.cd,r.b.classList.toggle("nomp",d.mp<r.sk.mp);let h=M.skills[r.sk.id];c="Lv"+h.lv,l=h.lv>=10?100:h.xp/Wl(h.lv)*100}else r.it?(c=String(M.cons[r.it]||0),we[r.it].kind!=="scroll"&&(a=Math.max(0,d.potCd),o=1),r.b.classList.toggle("nomp",!(M.cons[r.it]>0))):r.b.classList.toggle("learn",M.lv>=On[r.i]);r.cdw.style.setProperty("--p",(a/o*100).toFixed(1)+"%"),r.cnt.textContent!==c&&(r.cnt.textContent=c);let u=l.toFixed(0)+"%";r.skb.style.width!==u&&(r.skb.style.width=u)}Ep-=n,Ep<=0&&(Ep=.2,jw(),Gt==="pMap"&&Km(),Gt==="pBld"&&Math.floor(_.t)%2===0&&Hr()),rE(n),yh>0&&(yh-=n,yh<=0&&oe("banner").classList.remove("on")),Mh>0&&(Mh-=n,Mh<=0&&oe("toast").classList.remove("on")),wh>0&&(wh-=n,wh<=0&&(oe("vig").style.opacity=d.hp/d.maxhp<.3&&!d.dead?.35:0));let s=performance.now();for(let r of El.children){let a=(s-r._t)/1e3;r.style.opacity=a>12?.35:1}}function jl(){let n=innerWidth,e=innerHeight;Xr.setSize(n,e,!1),qi.aspect=n/e,qi.fov=e>n?52:42,qi.updateProjectionMatrix(),u_.uniforms.uScale.value=e*Xr.getPixelRatio()/(2*Math.tan(qi.fov*Math.PI/360))}addEventListener("resize",jl);jl();var jx=performance.now(),Pp=0,Lp=0,Np=0;function rv(n){requestAnimationFrame(rv);let e=Math.min(.05,(n-jx)/1e3);if(jx=n,Pp+=e,Lp++,Np+=e,Np>2){let i=Pp/Lp;i>1/40&&_s>.75?(_s=Math.max(.75,_s-.25),Xr.setPixelRatio(_s),jl()):i<1/58&&_s<Op&&(_s=Math.min(Op,_s+.25),Xr.setPixelRatio(_s),jl()),Pp=Lp=Np=0}let t=e;_.hitstop>0&&(_.hitstop-=e,t=e*.1),_.freeze&&(t=0,e=0),_.bot&&_.state==="play"&&jm(),_.freeze||Jm(t),xE(t,e),_E(e),PT(e),Xr.render(We,qi)}var vE={knight:[1,0,2,1],mage:[1,0,0,0],archer:[1,0,2,1]},Qx=["shop","tower","barracks","magic","tower","smith","canteen","tower","tower"];function e_(n){_.statLog&&_.statLog.push({bot:n,t:_.t})}function yE(n){let e=ut();if(!e)return null;let t=n==="tower"?9:De.main.r+De[n].r+2.5;for(let i=t;i<26;i+=1.5)for(let s=0;s<16;s++){let r=s/16*6.283+i*.37,a=Math.round((e.x+Math.cos(r)*i)*2)/2,o=Math.round((e.z+Math.sin(r)*i)*2)/2;if(!Sm(n,a,o,0,!1))return{x:a,z:o}}return null}function ME(n){let e=yE(n);if(!e)return!1;ho(n),_.place.x=e.x,_.place.z=e.z;let t=yo();return Zi(),!!t}function bE(){let n=ut();if(!n)return null;if(n.ruin)return{t:"repair",b:n,c:Kl(n)};let e=M.blds.find(t=>t.ruin||t.hp<Rn(t)*.5&&!_.raid);if(e)return{t:"repair",b:e,c:Kl(e)};for(let t of Qx){let i=Qx.filter(r=>r===t).length,s=M.blds.filter(r=>r.t===t).length;if(s<i){if(t==="magic"&&M.lv<4||(t==="canteen"||t==="smith")&&M.caps<1||t==="tower"&&s>=2&&M.caps<2)continue;return{t:"build",b:t,c:De[t].cost[0]}}}if(n.lv<2)return{t:"up",b:n,c:De.main.cost[1]};for(let t of["tower","barracks","shop","magic"]){let i=M.blds.find(s=>s.t===t&&s.lv<n.lv&&!s.ruin);if(i)return{t:"up",b:i,c:De[t].cost[i.lv]}}return n.lv<3&&M.caps>=4?{t:"up",b:n,c:De.main.cost[2]}:null}function SE(n){for(let e in n)if(e!=="gold"&&(M.mat[e]||0)<n[e])return e;return null}function TE(n){let e=ut(),t=null,i=1e9,s=Qe.filter(r=>Math.max(Math.abs(r.i-Vt(d.x,d.z).i),Math.abs(r.j-Vt(d.x,d.z).j))<=1&&r.owner!==null&&r.owner==="p"||r.owner===null&&r.ring>=6&&Math.max(Math.abs(r.i-Vt(d.x,d.z).i),Math.abs(r.j-Vt(d.x,d.z).j))<=1);for(let r of s)for(let a of r.nodes)if(a.type===n&&a.amt>0){let o=Math.hypot(a.x-d.x,a.z-d.z)+(r.owner==="p"?0:25);o<i&&(i=o,t=a)}return t?(_.auto&&ln(!1,!0),d.node=t,d.target=null,d.dest=null,!0):!1}function Dp(){let n=na();return Math.hypot(d.x-n.x,d.z-n.z)<14?!0:(_.auto&&ln(!1,!0),Math.hypot(d.x-n.x,d.z-n.z)>60&&!_.cap&&Yi("home",!0)||(!d.dest||Math.hypot(d.dest.x-n.x,d.dest.z-n.z)>3)&&(d.target=null,d.node=null,d.dest=new F(n.x,0,n.z)),!1)}function wE(n){return Math.hypot(d.x-n.x,d.z-n.z)<De[n.t].r+2?(av({bld:n}),!0):(d.npc||(_.auto&&ln(!1,!0),d.npc={bld:n,x:n.x,z:n.z,stop:De[n.t].r+1.4},d.target=null,d.dest=null,d.node=null),!1)}function av(n){let e=n.bld;if(!(!e||e.ruin)){if(e.t==="shop"||e.t==="smith"){Eh();for(let t=M.bag.length-1;t>=0;t--)Qs(M.bag[t])||Wh(t)}if(e.t==="shop"){let t=M.lv>=8&&e.lv>=2?"orange":"red",i=M.lv>=8?15:20,s=M.cons[t]||0;if(s<i){let a=Math.min(i-s,Math.floor((M.gold-60)/we[t].price));a>0&&kr(t,a)}(M.cons.home||0)<3&&M.gold>60&&kr("home",3-(M.cons.home||0));let r=M.cls==="mage"?15:5;(M.cons.blue||0)<r&&M.gold>200&&kr("blue",Math.min(r-(M.cons.blue||0),Math.floor((M.gold-100)/40))),_.botShopT=_.t}if(e.t==="smith"){let t=Object.keys(we).filter(i=>we[i].cls===M.cls&&we[i].price&&we[i].tier>=1&&we[i].tier<=e.lv).sort((i,s)=>we[s].tier-we[i].tier);for(let i of t)if(to({id:i})>to(M.eq.weapon)&&M.gold-we[i].price>=150){kr(i),Eh();break}for(let i of["armor","helm","pants","boots","gloves","cloak","necklace","ring","earring"]){let s=n_.filter(r=>we[r].slot===i&&we[r].tier<=e.lv).sort((r,a)=>we[a].price-we[r].price);for(let r of s)if(to({id:r})>to(M.eq[i])&&M.gold-we[r].price>=250){kr(r),Eh();break}}M.gold>tm(rr())+600&&rr()<Math.min(6,e.lv*3)&&Z_(),_.botSmithT=_.t}if(e.t==="magic"){let t=Ki();if(t&&qm(t)){let i=y_(M.cls,t);Vm(i[(_.botPick||vE[M.cls])[On.indexOf(t)]].id),_.botTrips=(_.botTrips||0)+1}}if(e.t==="barracks"){_.units.forEach((i,s)=>{i.dead&&Am(s)});let t=De.barracks.cap[e.lv-1];for(;M.units.length<t;){let i=r=>M.units.filter(a=>a.k===r).length,s=i("bow")<i("shield")?"bow":"shield";if(Ol("healer")&&!i("healer")?s="healer":Ol("spear")&&i("spear")<2&&i("shield")>=1?s="spear":Ol("mage")&&!i("mage")&&(s="mage"),!Em(s))break}for(let i of M.blds.filter(s=>s.t==="tower"&&!s.ruin))Rm(i.id)}}}function EE(){if(!(M.lv>=3+2*(M.caps||0)||_.botCapEager))return null;let e=null,t=1e9,i=ut();if(!i)return null;let s=Vt(i.x,i.z);for(let r of Qe){if(r.owner==="p"||typeof r.owner=="number"||!Vh(r)||r.ring===1||ir[r.ring]>M.lv)continue;let a=(7-r.ring)*3+Math.max(Math.abs(r.i-s.i),Math.abs(r.j-s.j))-(7-r.ring)*(M.lv>=ir[r.ring]+3?4:0);a<t&&(t=a,e=r)}return e}function AE(){let n=null,e=1e9,t=Vt(d.x,d.z);for(let i of Qe){if(i.owner!==null||i.ring===1)continue;let s=ir[i.ring];if(s>M.lv+1)continue;let r=Math.max(Math.abs(i.i-t.i),Math.abs(i.j-t.j));if(r>3)continue;let a=r*2-s*.8-(Qe.some(o=>o.owner==="p"&&Math.max(Math.abs(o.i-i.i),Math.abs(o.j-i.j))<=1)?2:0);a<e&&(e=a,n=i)}return n}function jm(){if(d.dead||d.homeT>0)return;Gt&&Gt!=="pDead"&&ti();let n=ut();if(!n){ho("main");for(let p=0;p<40&&_.place&&(_.place.x=d.x+Se(-8,8),_.place.z=d.z+4+Se(-8,8),!yo());p++);Zi(),e_("base");return}d.hp/d.maxhp<.5&&Yi(M.cons.orange>0?"orange":"red",!0);let t=_.mobs.filter(p=>p.alive&&!p.static&&p.state==="chase"&&Math.hypot(p.x-d.x,p.z-d.z)<7);if(_.raid&&!_.raid.done&&(_.raid.big||_.raid.pvp||_.botDefend!==!1)||M.aiAtk&&M.aiAtk.left<60){if(_.botJob=null,_.botEsc&&(_.botEsc=!1,Fl("guard")),Dp()||Math.hypot(d.x-n.x,d.z-n.z)<30){let p=fo().filter(g=>Math.hypot(g.x-n.x,g.z-n.z)<30).sort((g,b)=>Math.hypot(g.x-d.x,g.z-d.z)-Math.hypot(b.x-d.x,b.z-d.z));p.length&&(!d.target||!d.target.alive)&&(d.target=p[0],d.dest=null,d.node=null)}return}if(_.cap){_.botEsc||(_.botEsc=!0,Fl("follow"));let p=_.cap.t.lair;_.auto&&ln(!1,!0);let g=_.mobs.filter(b=>b.alive&&!b.static&&(b.wave||b.state==="chase")&&Math.hypot(b.x-p.x,b.z-p.z)<12).sort((b,m)=>Math.hypot(b.x-d.x,b.z-d.z)-Math.hypot(m.x-d.x,m.z-d.z));g.length?(!d.target||!d.target.alive)&&(d.target=g[0]):Math.hypot(d.x-p.x,d.z-p.z)>4&&!d.dest&&(d.dest=new F(p.x+Se(-2,2),0,p.z+Se(-2,2)));return}if(_.aiCap&&M.lv>=ir[_.aiCap.t.ring]&&!_.cap){let p=_.aiCap.t.lair,g=_.aiCap.sols.find(b=>b.alive);if(g){_.auto&&ln(!1,!0),d.target=g;return}if(Math.hypot(d.x-p.x,d.z-p.z)>8){_.auto&&ln(!1,!0),(!d.dest||Math.hypot(d.dest.x-p.x,d.dest.z-p.z)>6)&&(d.dest=new F(p.x,0,p.z));return}}if(_.botEsc&&!_.cap&&(_.botEsc=!1,Fl("guard")),t.length){(!d.target||!d.target.alive)&&(d.target=t[0],d.node=null,d.npc=null);return}if(d.target&&d.target.alive)return;let i=(M.cons.red||0)+(M.cons.orange||0),s=M.blds.find(p=>p.t==="shop"&&!p.ruin),r=M.blds.find(p=>p.t==="magic"&&!p.ruin),a=M.blds.find(p=>p.t==="smith"&&!p.ruin),o=M.blds.find(p=>p.t==="barracks"&&!p.ruin),c=null;if(s&&(i<6||M.bag.length>=jr-2)&&M.gold>80?c=s:r&&Ki()&&qm(Ki())?c=r:a&&_.t-(_.botSmithT||-999)>240&&M.gold>600?c=a:o&&(M.units.length<De.barracks.cap[o.lv-1]&&Ci(Fn.shield.cost)||_.units.some(p=>p.dead&&Ci(kh(p.k))))&&M.gold>150&&(c=o),c){Dp()&&wE(c);return}if(d.npc)return;let l=bE();if(l){let p=SE(l.c);if(!p&&Ci(l.c)){Dp()&&(l.t==="build"?ME(l.b)&&e_("build "+l.b):l.t==="up"?Tm(l.b):wm(l.b));return}if(p&&(p==="wood"||p==="stone")&&(M.blds.length<3||_.t%240<45)&&(_.auto&&ln(!1,!0),d.node&&d.node.amt>0||TE(p)))return}if(d.node&&d.node.amt>0)return;let u=EE();if(u){let p=u.lair,g=Math.hypot(d.x-p.x,d.z-p.z);if(g>10){_.auto&&ln(!1,!0),(!d.dest||Math.hypot(d.dest.x-p.x,d.dest.z-p.z)>6)&&(d.dest=new F(p.x,0,p.z));return}if(u.gDead||u.ring===1){if(_.auto&&ln(!1,!0),g>5){d.dest=new F(p.x,0,p.z);return}Pm(u);return}let b=_.mobs.find(m=>m.alive&&m.guard===u);if(b){_.auto&&ln(!1,!0),d.target=b;return}_.auto||ln(!0,!0);return}if(_.auto){let p=Qe[_.autoZone];if(!p||p.owner!==null||ir[p.ring]>M.lv+1)ln(!1,!0);else return}let h=AE();if(!h)return;let f=h.lair;if(Math.hypot(d.x-f.x,d.z-f.z)>12){(!d.dest||Math.hypot(d.dest.x-f.x,d.dest.z-f.z)>8)&&(d.dest=new F(f.x+Se(-4,4),0,f.z+Se(-4,4)));return}d.dest=null,ln(!0,!0)}function RE(n,e={}){_.fast=!0,_.bot=!e.idle;let t=1/30,i=0;for(;i*t<n;){if(_.state==="dead"){if(e.stopOnDeath)break;_m()}_.bot&&_.state==="play"&&jm(),Jm(t),i++}_.fast=!1;let s=Object.values(M.tiles).filter(r=>r==="p").length;return{t:+(i*t).toFixed(1),cls:M.cls,lv:M.lv,exp:$l(),hp:Math.round(d.hp),maxhp:d.maxhp,gold:M.gold,wpn:Ji(M.eq.weapon),ac:Xl(),deaths:M.deaths,kills:M.kills,elites:M.eliteKills,x:Math.round(d.x),z:Math.round(d.z),cp:km(),state:_.state,skills:Object.keys(M.skills).map(r=>mn[r].name+" Lv"+M.skills[r].lv).join(", "),eq:Object.keys(M.eq).filter(r=>M.eq[r]).length,day:M.day,clock:Nm(),mine:s,caps:M.caps,mat:Object.assign({},M.mat),blds:M.blds.map(r=>r.t+r.lv+(r.ruin?"R":"")).join(","),units:M.units.length,ai:M.ai.map(r=>`${r.lv}/${r.tiles.length}${r.alive?"":"X"}`).join(" "),losses:M.base.losses}}d.maxhp=Cs();d.maxmp=cr();d.hp=d.maxhp;d.mp=d.maxmp;_.bossT=4;Zl();try{ar()}catch{}cE();xi("pStart");window.PH={TILES:Qe,BLD:De,AIS:rt,mainB:ut,placeBuilding:L_,startPlace:ho,confirmPlace:yo,endPlace:Zi,validPlace:Sm,startCapture:Pm,capturable:Im,trainUnit:Em,garrison:Rm,upgradeBld:Tm,repairBld:wm,newFrontier:Um,loadFrontier:X_,offlineCheck:H_,homePos:na,tileAt:Vt,tileName:An,openMap:Ym,openBld:j_,renderBuild:Xm,nodeHit:z_,nearNodes:ef,claimTile:nr,spawnAISol:sc,spawnHero:W_,nightStart:G_,relocateBase:N_,ringAt:l_,declareAIAttack:V_,retrainUnit:Am,toggleFollow:U_,setUnitMode:Fl,UNIT:Fn,refreshInst:ur,get ctxAct(){return $i},player:As,dropItem:Kn,pickup:ym,G:_,P:d,get S(){return M},ITEMS:we,SK:mn,CLASSES:or,step:Jm,sim:RE,respawn:_m,useSlot:vm,useSkill:Yr,useItem:Yi,clickAt:nv,pickAt:tv,toScreen:Ri,setPick:Zh,showPanel:xi,hidePanel:ti,openShop:Wr,openMage:$m,NPCS:DT,MAGE:UT,equip:Gm,buy:kr,botAct:jm,xpNeed:Vl,save:wt,inTown:lm,TOWN:Hl,MOBS:oo,newChar:p_,startGame:Zm,learnSkill:Vm,setAuto:ln,spawnMob:xm,pendingTier:Ki,renderInv:rc,keys:mo,setBot:n=>{_.bot=n}};NT();requestAnimationFrame(rv)});export default CE();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
